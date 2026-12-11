// Zangenangriff-Albtraum "Fest verwüstet" (Bauvorlage docs/design/elemente/Karte-Zangenangriff-Erntefest-Albtraum.md): Mondnacht-Fassung
// der Szene Erntefest, Quelle docs/design/export/zangenangriff/zangenangriff-b-albtraum-scene.svg und -motion.json. Reines Datenmodul.
export const FORK_NM_SCENE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-340 -10 1580 680" width="1580" height="680">
<rect x="-700" y="-320" width="2300" height="1320" fill="#232d63"/>
<path d="M-700 1000L-700 425L-675 413.1L-650 398.7L-625 383.9L-600 370.5L-575 360.1L-550 353.6L-525 351.3L-500 352.6L-475 356.2L-450 360.7L-425 364.2L-400 365.6L-375 363.8L-350 359L-325 351.7L-300 343.2L-275 335.3L-250 329.6L-225 327.8L-200 330.6L-175 338.3L-150 350.2L-125 365L-100 380.8L-75 395.7L-50 407.8L-25 416L0 419.5L25 418.6L50 414.3L75 408.1L100 401.6L125 396.5L150 394.1L175 394.7L200 398.1L225 403.6L250 409.4L275 414.1L300 415.9L325 413.7L350 407L375 396L400 382L425 366.4L450 351.2L475 338.4L500 329.5L525 325.4L550 326.2L575 331.3L600 339.4L625 348.6L650 357.3L675 363.9L700 367.5L725 367.8L750 365.5L775 361.7L800 357.9L825 355.8L850 356.8L875 361.7L900 370.6L925 382.9L950 397L975 411.3L1000 423.7L1025 432.6L1050 436.8L1075 435.8L1100 429.9L1125 420.4L1150 408.8L1175 397L1200 386.7L1225 379.3L1250 375.4L1275 374.9L1300 376.9L1325 380.2L1350 382.9L1375 383.7L1400 381.3L1425 375.3L1450 366L1475 354.4L1500 342L1525 330.8L1550 322.6L1575 318.7L1600 319.9L1600 1000Z" fill="#222b5f" opacity="0.35"/>
<path d="M-700 1000L-700 439L-675 427.1L-650 412.7L-625 397.9L-600 384.5L-575 374.1L-550 367.6L-525 365.3L-500 366.6L-475 370.2L-450 374.7L-425 378.2L-400 379.6L-375 377.8L-350 373L-325 365.7L-300 357.2L-275 349.3L-250 343.6L-225 341.8L-200 344.6L-175 352.3L-150 364.2L-125 379L-100 394.8L-75 409.7L-50 421.8L-25 430L0 433.5L25 432.6L50 428.3L75 422.1L100 415.6L125 410.5L150 408.1L175 408.7L200 412.1L225 417.6L250 423.4L275 428.1L300 429.9L325 427.7L350 421L375 410L400 396L425 380.4L450 365.2L475 352.4L500 343.5L525 339.4L550 340.2L575 345.3L600 353.4L625 362.6L650 371.3L675 377.9L700 381.5L725 381.8L750 379.5L775 375.7L800 371.9L825 369.8L850 370.8L875 375.7L900 384.6L925 396.9L950 411L975 425.3L1000 437.7L1025 446.6L1050 450.8L1075 449.8L1100 443.9L1125 434.4L1150 422.8L1175 411L1200 400.7L1225 393.3L1250 389.4L1275 388.9L1300 390.9L1325 394.2L1350 396.9L1375 397.7L1400 395.3L1425 389.3L1450 380L1475 368.4L1500 356L1525 344.8L1550 336.6L1575 332.7L1600 333.9L1600 1000Z" fill="#222b5f" opacity="0.55"/>
<path d="M-700 1000L-700 453L-675 441.1L-650 426.7L-625 411.9L-600 398.5L-575 388.1L-550 381.6L-525 379.3L-500 380.6L-475 384.2L-450 388.7L-425 392.2L-400 393.6L-375 391.8L-350 387L-325 379.7L-300 371.2L-275 363.3L-250 357.6L-225 355.8L-200 358.6L-175 366.3L-150 378.2L-125 393L-100 408.8L-75 423.7L-50 435.8L-25 444L0 447.5L25 446.6L50 442.3L75 436.1L100 429.6L125 424.5L150 422.1L175 422.7L200 426.1L225 431.6L250 437.4L275 442.1L300 443.9L325 441.7L350 435L375 424L400 410L425 394.4L450 379.2L475 366.4L500 357.5L525 353.4L550 354.2L575 359.3L600 367.4L625 376.6L650 385.3L675 391.9L700 395.5L725 395.8L750 393.5L775 389.7L800 385.9L825 383.8L850 384.8L875 389.7L900 398.6L925 410.9L950 425L975 439.3L1000 451.7L1025 460.6L1050 464.8L1075 463.8L1100 457.9L1125 448.4L1150 436.8L1175 425L1200 414.7L1225 407.3L1250 403.4L1275 402.9L1300 404.9L1325 408.2L1350 410.9L1375 411.7L1400 409.3L1425 403.3L1450 394L1475 382.4L1500 370L1525 358.8L1550 350.6L1575 346.7L1600 347.9L1600 1000Z" fill="#1e2757" opacity="1"/>
<ellipse cx="-673.1" cy="-238.2" rx="147.5" ry="55" fill="#34417f" opacity="0.3521445268532261"/>
<ellipse cx="232.7" cy="295.4" rx="66.4" ry="47.7" fill="#222b5f" opacity="0.3729822089895606"/>
<ellipse cx="-107" cy="-114.1" rx="124" ry="45.9" fill="#1d2655" opacity="0.31971372601110487"/>
<ellipse cx="146.3" cy="67.1" rx="98.8" ry="34.8" fill="#222b5f" opacity="0.39779461044818165"/>
<ellipse cx="-130.7" cy="838.7" rx="61" ry="27.2" fill="#161d48" opacity="0.3"/>
<ellipse cx="-30.8" cy="403.2" rx="123.8" ry="23.7" fill="#222b5f" opacity="0.3912940707989037"/>
<ellipse cx="573.5" cy="500.5" rx="114.8" ry="68.3" fill="#2b3670" opacity="0.3"/>
<ellipse cx="1418.8" cy="772.5" rx="44.4" ry="28.7" fill="#2b3670" opacity="0.3"/>
<ellipse cx="278.2" cy="-293.4" rx="49.7" ry="58.4" fill="#34417f" opacity="0.3368969305185601"/>
<ellipse cx="281.4" cy="298.6" rx="144.1" ry="55.2" fill="#34417f" opacity="0.36882974675390867"/>
<ellipse cx="60.5" cy="150.4" rx="55.3" ry="26.7" fill="#222b5f" opacity="0.39130348681937904"/>
<ellipse cx="41.6" cy="-68.7" rx="109.5" ry="36.8" fill="#1d2655" opacity="0.3043631334090605"/>
<ellipse cx="873.8" cy="896.2" rx="100.3" ry="61.3" fill="#2b3670" opacity="0.3"/>
<ellipse cx="1415.7" cy="-165.5" rx="98.3" ry="52.5" fill="#222b5f" opacity="0.3891064909053966"/>
<ellipse cx="1509.1" cy="786.1" rx="105.4" ry="68.2" fill="#232d63" opacity="0.3"/>
<ellipse cx="561.7" cy="760.4" rx="40.6" ry="45.8" fill="#2b3670" opacity="0.3"/>
<ellipse cx="965.8" cy="405.3" rx="123.1" ry="68.8" fill="#34417f" opacity="0.3557553323917091"/>
<ellipse cx="1193.3" cy="247.6" rx="110.7" ry="56.9" fill="#34417f" opacity="0.35516967086587103"/>
<ellipse cx="18.5" cy="-7.4" rx="41" ry="21.2" fill="#222b5f" opacity="0.39433969075325875"/>
<ellipse cx="1216.7" cy="512.4" rx="41.6" ry="50.9" fill="#2b3670" opacity="0.3"/>
<ellipse cx="948.8" cy="993.2" rx="70.6" ry="69.3" fill="#2b3670" opacity="0.3"/>
<ellipse cx="1151.3" cy="504.2" rx="131.3" ry="27" fill="#232d63" opacity="0.3"/>
<ellipse cx="465.9" cy="428.3" rx="57.7" ry="39.8" fill="#161d48" opacity="0.3"/>
<ellipse cx="1171.1" cy="817.3" rx="121" ry="52.9" fill="#232d63" opacity="0.3"/>
<ellipse cx="701.4" cy="652.1" rx="145.1" ry="44.5" fill="#161d48" opacity="0.3"/>
<ellipse cx="643.2" cy="730.3" rx="133.9" ry="29.5" fill="#2b3670" opacity="0.3"/>
<ellipse cx="398.7" cy="373.9" rx="59.8" ry="32.5" fill="#34417f" opacity="0.34389641203451904"/>
<ellipse cx="398.3" cy="-94.5" rx="40.4" ry="28.7" fill="#1d2655" opacity="0.30241054338403045"/>
<ellipse cx="-453.4" cy="836.7" rx="148.1" ry="23" fill="#161d48" opacity="0.3"/>
<ellipse cx="231.6" cy="338.7" rx="120.6" ry="38.4" fill="#34417f" opacity="0.33600158491171894"/>
<ellipse cx="1120.5" cy="618.2" rx="128" ry="46.5" fill="#232d63" opacity="0.3"/>
<ellipse cx="248" cy="422.7" rx="72.2" ry="46.4" fill="#222b5f" opacity="0.37764834591653196"/>
<ellipse cx="-516" cy="12.9" rx="131" ry="61.4" fill="#222b5f" opacity="0.377467074431479"/>
<ellipse cx="288.6" cy="151.1" rx="141.2" ry="32.6" fill="#34417f" opacity="0.33614102748688307"/>
<ellipse cx="397" cy="776" rx="84.4" ry="68.7" fill="#2b3670" opacity="0.3"/>
<ellipse cx="303.5" cy="126.9" rx="99.1" ry="34.7" fill="#222b5f" opacity="0.3884190506534651"/>
<ellipse cx="616.2" cy="981.6" rx="132.5" ry="44.8" fill="#2b3670" opacity="0.3"/>
<ellipse cx="904.6" cy="909" rx="100.6" ry="52.9" fill="#161d48" opacity="0.3"/>
<ellipse cx="894.6" cy="195.9" rx="107.1" ry="62.8" fill="#34417f" opacity="0.33838182254694404"/>
<ellipse cx="-20.6" cy="-200.5" rx="115.2" ry="56.6" fill="#222b5f" opacity="0.396462980331853"/>
<ellipse cx="30.1" cy="22.7" rx="47.4" ry="56" fill="#222b5f" opacity="0.3926186028169468"/>
<ellipse cx="1103.6" cy="774" rx="145.9" ry="31.3" fill="#232d63" opacity="0.3"/>
<ellipse cx="-50" cy="390.7" rx="83" ry="55.7" fill="#222b5f" opacity="0.3760102559113875"/>
<ellipse cx="734.6" cy="637.7" rx="108.4" ry="49.7" fill="#161d48" opacity="0.3"/>
<ellipse cx="1213.5" cy="317" rx="55.4" ry="56.1" fill="#34417f" opacity="0.3463896145578474"/>
<ellipse cx="586.9" cy="407.7" rx="137.7" ry="67.7" fill="#161d48" opacity="0.3"/>
<ellipse cx="-466" cy="58.7" rx="97.6" ry="39.6" fill="#222b5f" opacity="0.3910057526547462"/>
<ellipse cx="1271.7" cy="379.7" rx="139.9" ry="33.9" fill="#34417f" opacity="0.34931233047973365"/>
<ellipse cx="1429.7" cy="572.2" rx="127.5" ry="36.7" fill="#232d63" opacity="0.3"/>
<ellipse cx="1530.1" cy="792.5" rx="40.3" ry="28.4" fill="#232d63" opacity="0.3"/>
<ellipse cx="-459.6" cy="-211.1" rx="140.3" ry="33.6" fill="#34417f" opacity="0.3589304193854332"/>
<ellipse cx="-97" cy="728" rx="119.2" ry="22.9" fill="#2b3670" opacity="0.3"/>
<ellipse cx="1552.9" cy="-211.3" rx="49.4" ry="39.1" fill="#222b5f" opacity="0.3789224395295605"/>
<ellipse cx="890" cy="39" rx="94.7" ry="25.3" fill="#34417f" opacity="0.34826820795424285"/>
<ellipse cx="305.4" cy="398.4" rx="58.5" ry="58.6" fill="#34417f" opacity="0.3303205947158858"/>
<ellipse cx="891.2" cy="778.9" rx="44.1" ry="29.1" fill="#232d63" opacity="0.3"/>
<ellipse cx="1353.7" cy="52.1" rx="132.4" ry="52.2" fill="#34417f" opacity="0.33224226529709994"/>
<ellipse cx="-482" cy="-179.1" rx="148.7" ry="54.7" fill="#1d2655" opacity="0.3257765303598717"/>
<ellipse cx="491.3" cy="-226.5" rx="96.8" ry="41.3" fill="#222b5f" opacity="0.37791990002151576"/>
<ellipse cx="-326.8" cy="658.3" rx="58.8" ry="31.9" fill="#161d48" opacity="0.3"/>
<ellipse cx="1324.9" cy="-279.3" rx="43.7" ry="67" fill="#222b5f" opacity="0.3921081417473033"/>
<ellipse cx="412.6" cy="439.9" rx="117.6" ry="28.5" fill="#2b3670" opacity="0.3"/>
<ellipse cx="-528.7" cy="465.8" rx="119.4" ry="62.3" fill="#161d48" opacity="0.3"/>
<ellipse cx="611.4" cy="168.9" rx="46.1" ry="66" fill="#1d2655" opacity="0.3272810658207163"/>
<ellipse cx="-343" cy="54.2" rx="78.2" ry="59.7" fill="#222b5f" opacity="0.3823612926527858"/>
<ellipse cx="1291.9" cy="701.1" rx="117.8" ry="63.2" fill="#2b3670" opacity="0.3"/>
<ellipse cx="914.7" cy="588.2" rx="74" ry="40.2" fill="#2b3670" opacity="0.3"/>
<ellipse cx="53" cy="-0.9" rx="94.6" ry="49.9" fill="#34417f" opacity="0.36751705296337606"/>
<ellipse cx="281" cy="618.8" rx="66.6" ry="56.9" fill="#2b3670" opacity="0.3"/>
<ellipse cx="312.4" cy="197" rx="129.7" ry="26.2" fill="#34417f" opacity="0.35538960944395515"/>
<ellipse cx="542.5" cy="550.5" rx="109" ry="23.9" fill="#2b3670" opacity="0.3"/>
<ellipse cx="1474.1" cy="620.3" rx="96.3" ry="54.8" fill="#2b3670" opacity="0.3"/>
<ellipse cx="1544" cy="-236.8" rx="123.9" ry="42.3" fill="#1d2655" opacity="0.32245129451621324"/>
<ellipse cx="432.1" cy="-22.4" rx="134" ry="70" fill="#34417f" opacity="0.35345711780246347"/>
<ellipse cx="1472.9" cy="-100.2" rx="93" ry="28.7" fill="#1d2655" opacity="0.3042762495577335"/>
<ellipse cx="913.3" cy="686.5" rx="63.8" ry="20.3" fill="#2b3670" opacity="0.3"/>
<ellipse cx="829.3" cy="91.8" rx="99" ry="67" fill="#1d2655" opacity="0.3293961135903373"/>
<ellipse cx="567.6" cy="597.6" rx="73" ry="25.2" fill="#2b3670" opacity="0.3"/>
<ellipse cx="-426.2" cy="401.8" rx="89.9" ry="53.6" fill="#232d63" opacity="0.3"/>
<ellipse cx="1004.8" cy="439" rx="125.5" ry="46.4" fill="#222b5f" opacity="0.37526419665664434"/>
<ellipse cx="711.5" cy="491.8" rx="105.9" ry="53.8" fill="#232d63" opacity="0.3"/>
<ellipse cx="960.9" cy="837" rx="134.5" ry="53.7" fill="#2b3670" opacity="0.3"/>
<ellipse cx="-354.5" cy="16.6" rx="149.4" ry="30.2" fill="#222b5f" opacity="0.3905940837692469"/>
<ellipse cx="-613.2" cy="666.2" rx="97.1" ry="61.2" fill="#161d48" opacity="0.3"/>
<ellipse cx="-279" cy="111.9" rx="117.1" ry="52.3" fill="#34417f" opacity="0.332819223520346"/>
<ellipse cx="-452" cy="90.9" rx="143.2" ry="24.7" fill="#1d2655" opacity="0.3151180414948612"/>
<ellipse cx="-117.6" cy="647.3" rx="40.1" ry="55.7" fill="#161d48" opacity="0.3"/>
<ellipse cx="1545.5" cy="350.3" rx="146.9" ry="50.4" fill="#2b3670" opacity="0.3"/>
<ellipse cx="1071.4" cy="42.9" rx="80.4" ry="53.1" fill="#222b5f" opacity="0.3765009518712759"/>
<ellipse cx="540.9" cy="654.9" rx="81.8" ry="50.7" fill="#161d48" opacity="0.3"/>
<ellipse cx="-553.7" cy="206.3" rx="64.8" ry="58.1" fill="#1d2655" opacity="0.3162977376254275"/>
<ellipse cx="45.5" cy="-191.2" rx="76.8" ry="66.7" fill="#222b5f" opacity="0.38880954775959253"/>
<ellipse cx="642.8" cy="643.3" rx="134.9" ry="20.8" fill="#161d48" opacity="0.3"/>
<ellipse cx="-223.3" cy="225.1" rx="90.7" ry="27.6" fill="#34417f" opacity="0.34563291440717875"/>
<ellipse cx="150.1" cy="-308.1" rx="40.7" ry="51.7" fill="#34417f" opacity="0.34256977047771214"/>
<ellipse cx="-7.2" cy="-263.2" rx="88.2" ry="58.6" fill="#222b5f" opacity="0.38652375068049877"/>
<ellipse cx="545.6" cy="628.9" rx="148.4" ry="68.1" fill="#2b3670" opacity="0.3"/>
<ellipse cx="1290.4" cy="758.1" rx="127.8" ry="66.8" fill="#2b3670" opacity="0.3"/>
<ellipse cx="923.3" cy="103.5" rx="73.3" ry="59.8" fill="#34417f" opacity="0.33407181249931456"/>
<ellipse cx="1052.7" cy="-238.7" rx="103.3" ry="48.9" fill="#1d2655" opacity="0.32399031580425797"/>
<ellipse cx="355" cy="555.2" rx="139.5" ry="35" fill="#161d48" opacity="0.3"/>
<ellipse cx="622.7" cy="314.4" rx="44.8" ry="22.5" fill="#34417f" opacity="0.34022464756853876"/>
<ellipse cx="-278.9" cy="574.1" rx="120.7" ry="59.9" fill="#232d63" opacity="0.3"/>
<ellipse cx="1096.3" cy="344.5" rx="142.2" ry="65.5" fill="#34417f" opacity="0.3528135278262198"/>
<ellipse cx="1474.9" cy="899.6" rx="77.2" ry="65.5" fill="#232d63" opacity="0.3"/>
<ellipse cx="438.6" cy="207.4" rx="70.9" ry="44.8" fill="#222b5f" opacity="0.39584901451598853"/>
<ellipse cx="986.5" cy="135" rx="123.7" ry="57.5" fill="#34417f" opacity="0.36333450563251973"/>
<ellipse cx="958.9" cy="498.9" rx="130.3" ry="24.2" fill="#232d63" opacity="0.3"/>
<ellipse cx="1411.3" cy="-84" rx="84.6" ry="57" fill="#222b5f" opacity="0.3777407004265115"/>
<ellipse cx="475" cy="241.2" rx="143.8" ry="69.5" fill="#1d2655" opacity="0.31506278340239074"/>
<ellipse cx="813.1" cy="-9.8" rx="102.7" ry="43.5" fill="#34417f" opacity="0.3544406797504053"/>
<ellipse cx="238.6" cy="574.9" rx="106.8" ry="61.9" fill="#161d48" opacity="0.3"/>
<ellipse cx="-255.5" cy="816.2" rx="48" ry="60.8" fill="#2b3670" opacity="0.3"/>
<ellipse cx="776.2" cy="136.5" rx="129.1" ry="31" fill="#1d2655" opacity="0.31465721945278347"/>
<ellipse cx="375.3" cy="482.1" rx="51.2" ry="68.6" fill="#161d48" opacity="0.3"/>
<ellipse cx="737.7" cy="357.8" rx="59" ry="60.2" fill="#222b5f" opacity="0.39292802254203707"/>
<ellipse cx="846.7" cy="-277.4" rx="60.3" ry="49.4" fill="#1d2655" opacity="0.32252534076105804"/>
<ellipse cx="1.5" cy="254.1" rx="58.6" ry="25.2" fill="#34417f" opacity="0.34783875597640873"/>
<ellipse cx="883.3" cy="930.3" rx="111.9" ry="53" fill="#2b3670" opacity="0.3"/>
<ellipse cx="111.7" cy="-205.8" rx="75.5" ry="48.6" fill="#34417f" opacity="0.36197597461286934"/>
<ellipse cx="1358.4" cy="-222.1" rx="40.2" ry="13" fill="#33265f" opacity="0.13"/>
<ellipse cx="425.2" cy="617.9" rx="67.3" ry="13.2" fill="#33265f" opacity="0.13"/>
<ellipse cx="1070.1" cy="938.9" rx="48" ry="24.3" fill="#33265f" opacity="0.13"/>
<ellipse cx="1224.1" cy="292.1" rx="32.1" ry="15.4" fill="#33265f" opacity="0.13"/>
<ellipse cx="1161" cy="-129.2" rx="44.7" ry="23.1" fill="#33265f" opacity="0.13"/>
<ellipse cx="858.7" cy="222.1" rx="50.4" ry="22.9" fill="#33265f" opacity="0.13"/>
<ellipse cx="905.7" cy="557" rx="41.5" ry="14.6" fill="#33265f" opacity="0.13"/>
<ellipse cx="1481.7" cy="772.1" rx="44.8" ry="18.9" fill="#33265f" opacity="0.13"/>
<ellipse cx="727.2" cy="780.3" rx="33.9" ry="12.8" fill="#33265f" opacity="0.13"/>
<ellipse cx="-97.4" cy="852" rx="63.1" ry="25.5" fill="#33265f" opacity="0.13"/>
<ellipse cx="1114.2" cy="281.1" rx="43.1" ry="17.2" fill="#33265f" opacity="0.13"/>
<ellipse cx="-487.7" cy="306.5" rx="37.8" ry="13.6" fill="#33265f" opacity="0.13"/>
<ellipse cx="68.6" cy="381.9" rx="40.4" ry="20.9" fill="#33265f" opacity="0.13"/>
<ellipse cx="1474.9" cy="997.6" rx="33" ry="25" fill="#33265f" opacity="0.13"/>
<ellipse cx="550" cy="245" rx="118" ry="62" fill="#2d3976" opacity="0.5"/>
<ellipse cx="550" cy="245" rx="82.6" ry="43.4" fill="#37447f" opacity="0.4"/>
<ellipse cx="378" cy="342" rx="72" ry="34" fill="#2d3976" opacity="0.5"/>
<ellipse cx="378" cy="342" rx="50.4" ry="23.8" fill="#37447f" opacity="0.4"/>
<ellipse cx="590" cy="480" rx="92" ry="46" fill="#2d3976" opacity="0.5"/>
<ellipse cx="590" cy="480" rx="64.4" ry="32.2" fill="#37447f" opacity="0.4"/>
<ellipse cx="838" cy="520" rx="70" ry="54" fill="#2d3976" opacity="0.5"/>
<ellipse cx="838" cy="520" rx="49" ry="37.8" fill="#37447f" opacity="0.4"/>
<path d="M-420 -20 L66 -20 Q52 20 62 52 Q48 100 60 150 Q44 196 62 240 Q50 290 64 322 Q58 346 30 356 Q-60 346 -200 358 L-420 350 Z" fill="#34417f" stroke="#141b42" stroke-width="2" stroke-linejoin="round"/>
<path d="M-420 -8 Q-200 -0.27083511371165514 62 -6.658912821440026" fill="none" stroke="#1d2655" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M-420 7 Q-200 14.133136125281453 62 8.147158455103636" fill="none" stroke="#1d2655" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M-420 22 Q-200 29.906836030073464 62 24.675967264454812" fill="none" stroke="#1d2655" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M-420 37 Q-200 46.48033571150154 62 38.0373996864073" fill="none" stroke="#1d2655" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M-420 52 Q-200 59.771376435644925 62 54.32897130283527" fill="none" stroke="#1d2655" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M-420 67 Q-200 73.755435410887 62 68.02062387228943" fill="none" stroke="#1d2655" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M-420 82 Q-200 90.45301339682192 62 83.0202368539758" fill="none" stroke="#1d2655" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M-420 97 Q-200 103.38779287412763 62 99.74817344872281" fill="none" stroke="#1d2655" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M-420 112 Q-200 118.8256311872974 62 113.66299082897604" fill="none" stroke="#1d2655" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M-420 127 Q-200 136.29327339772135 62 127.15452846162952" fill="none" stroke="#1d2655" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M-420 142 Q-200 149.954708956182 62 142.69296301109716" fill="none" stroke="#1d2655" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M-420 157 Q-200 165.19869252014905 62 158.3970921470318" fill="none" stroke="#1d2655" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M-420 172 Q-200 178.39129600580782 62 174.00640568183735" fill="none" stroke="#1d2655" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M-420 187 Q-200 196.21812422480434 62 189.69502890808508" fill="none" stroke="#1d2655" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M-420 202 Q-200 210.59536835737526 62 203.76728226453997" fill="none" stroke="#1d2655" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M-420 217 Q-200 223.73405434563756 62 217.99785791360773" fill="none" stroke="#1d2655" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M-420 232 Q-200 239.5269289975986 62 232.93446697900072" fill="none" stroke="#1d2655" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M-420 247 Q-200 255.54235798306763 62 248.2758820480667" fill="none" stroke="#1d2655" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M-420 262 Q-200 269.5545187462121 62 264.7818379784003" fill="none" stroke="#1d2655" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M-420 277 Q-200 285.3276939019561 62 279.2600432264153" fill="none" stroke="#1d2655" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M-420 292 Q-200 299.2576385522261 62 294.59427779214457" fill="none" stroke="#1d2655" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M-420 307 Q-200 316.6858190409839 62 309.38443234586157" fill="none" stroke="#1d2655" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M-420 322 Q-200 330.56178603693843 62 322.38328974624164" fill="none" stroke="#1d2655" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M-420 337 Q-200 344.8856878997758 62 337.17890717391856" fill="none" stroke="#1d2655" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M-409 4.9 q-0.2 -7 -0.3 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-409.3" cy="-8.1" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-383.1 3.1 q-0.4 -7 -0.9 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-383.9" cy="-9.9" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-357.8 5.4 q-0.7 -7 -1.4 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-359.2" cy="-7.6" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-335.6 2.5 q-0.4 -7 -0.9 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-336.5" cy="-10.5" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-310.6 5 q-0.3 -7 -0.7 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-311.3" cy="-8" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-283.8 2.9 q0.6 -7 1.2 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-282.6" cy="-10.1" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-256.9 3 q-0.4 -7 -0.8 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-257.7" cy="-10" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-234.9 2.3 q0.4 -7 0.8 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-234.1" cy="-10.7" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-208.8 4.9 q-0.1 -7 -0.3 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-209" cy="-8.1" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-185.2 2.9 q0 -7 -0.1 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-185.3" cy="-10.1" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-159.3 3 q-0.2 -7 -0.4 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-159.6" cy="-10" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-136.4 4.2 q-0.2 -7 -0.3 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-136.8" cy="-8.8" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-114.2 4.2 q0.6 -7 1.2 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-113" cy="-8.8" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-90.4 3.7 q0.3 -7 0.7 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-89.7" cy="-9.3" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-66.7 2.8 q0.3 -7 0.6 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-66.1" cy="-10.2" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-40.5 4.3 q0.7 -7 1.3 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-39.2" cy="-8.7" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-16.2 2.2 q0.3 -7 0.6 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-15.7" cy="-10.8" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M5.8 4.7 q-0.7 -7 -1.4 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="4.4" cy="-8.3" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M31.3 4.6 q-0.4 -7 -0.7 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="30.6" cy="-8.4" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-401.5 20.9 q0.1 -7 0.3 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-401.3" cy="7.9" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-377.3 21.9 q0.2 -7 0.4 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-376.9" cy="8.9" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-350.7 20.1 q0.4 -7 0.7 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-350" cy="7.1" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-326.7 23 q0.2 -7 0.3 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-326.4" cy="10" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-300.7 22.3 q0.2 -7 0.5 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-300.2" cy="9.3" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-274.5 21.9 q0.5 -7 1.1 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-273.5" cy="8.9" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-250.5 20.2 q-0.5 -7 -0.9 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-251.4" cy="7.2" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-227.3 22.6 q-0.6 -7 -1.3 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-228.5" cy="9.6" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-201.6 21.6 q0.7 -7 1.4 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-200.2" cy="8.6" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-178.1 22.4 q-0.1 -7 -0.2 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-178.3" cy="9.4" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-155.6 21.3 q0.1 -7 0.2 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-155.4" cy="8.3" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-132.5 21.7 q-0.6 -7 -1.3 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-133.8" cy="8.7" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-109.6 23.5 q0.7 -7 1.4 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-108.1" cy="10.5" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-84.5 23.6 q-0.1 -7 -0.2 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-84.6" cy="10.6" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-59.8 21.2 q-0.2 -7 -0.3 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-60.1" cy="8.2" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-37.1 21.2 q0.3 -7 0.5 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-36.6" cy="8.2" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-12.7 22.4 q-0.7 -7 -1.4 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-14.1" cy="9.4" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M13.4 22.8 q-0.1 -7 -0.2 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="13.2" cy="9.8" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M39.6 22.4 q0.4 -7 0.8 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="40.4" cy="9.4" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-407.3 39.4 q0 -7 0.1 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-407.2" cy="26.4" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-381.5 41.5 q-0.4 -7 -0.9 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-382.3" cy="28.5" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-356.5 40.9 q0.2 -7 0.5 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-356.1" cy="27.9" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-331 39.2 q0.3 -7 0.7 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-330.4" cy="26.2" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-305.2 38.8 q0.2 -7 0.4 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-304.8" cy="25.8" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-278.7 40.8 q0.4 -7 0.8 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-278" cy="27.8" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-254.2 41.8 q0.1 -7 0.2 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-254" cy="28.8" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-231.7 41 q0.5 -7 1.1 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-230.6" cy="28" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-208.8 41.8 q-0.5 -7 -1.1 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-209.8" cy="28.8" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-183.7 40.3 q0.5 -7 1 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-182.7" cy="27.3" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-158.8 40.3 q-0.6 -7 -1.1 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-160" cy="27.3" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-132.6 39.4 q0 -7 0 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-132.6" cy="26.4" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-106.1 41.2 q0.1 -7 0.2 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-105.9" cy="28.2" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-81.9 40.2 q0.2 -7 0.4 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-81.5" cy="27.2" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-59.2 40.2 q0.4 -7 0.8 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-58.4" cy="27.2" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-33.2 40.7 q0.4 -7 0.8 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-32.4" cy="27.7" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-8.2 38.7 q-0.1 -7 -0.1 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-8.3" cy="25.7" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M14.7 39.7 q-0.1 -7 -0.3 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="14.4" cy="26.7" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M37.8 41.2 q0.2 -7 0.4 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="38.2" cy="28.2" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-407.6 56.4 q0.6 -7 1.2 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-406.4" cy="43.4" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-382.5 58.3 q0.6 -7 1.1 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-381.4" cy="45.3" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-358.1 57.6 q-0.3 -7 -0.6 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-358.7" cy="44.6" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-335.7 59.5 q0.2 -7 0.4 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-335.3" cy="46.5" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-311.4 56.5 q-0.7 -7 -1.4 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-312.8" cy="43.5" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-287.8 56 q-0.6 -7 -1.3 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-289.1" cy="43" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-263.7 56.8 q0 -7 0 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-263.7" cy="43.8" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-239.9 57.5 q-0.6 -7 -1.3 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-241.2" cy="44.5" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-217.3 56.9 q-0.7 -7 -1.3 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-218.7" cy="43.9" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-190.4 58.2 q0.3 -7 0.5 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-189.9" cy="45.2" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-166.2 59 q0.2 -7 0.3 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-165.9" cy="46" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-142.1 57.2 q-0.6 -7 -1.1 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-143.2" cy="44.2" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-115.4 59.1 q-0.6 -7 -1.2 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-116.6" cy="46.1" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-90.9 57.5 q0.1 -7 0.2 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-90.7" cy="44.5" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-65.4 58.8 q0.1 -7 0.1 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-65.2" cy="45.8" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-42.1 59.1 q-0.6 -7 -1.1 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-43.2" cy="46.1" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-17.1 59.7 q-0.2 -7 -0.3 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-17.4" cy="46.7" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M9 60 q0.6 -7 1.1 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="10.1" cy="47" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M34.4 56.2 q0.3 -7 0.5 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="34.9" cy="43.2" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-402.5 76.5 q0.3 -7 0.6 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-402" cy="63.5" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-378.3 77.1 q-0.1 -7 -0.2 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-378.6" cy="64.1" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-354.4 75.7 q-0.7 -7 -1.5 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-355.9" cy="62.7" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-331.8 74.2 q0 -7 0.1 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-331.7" cy="61.2" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-309.2 77.2 q0.1 -7 0.2 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-309" cy="64.2" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-284.6 77.1 q-0.5 -7 -1 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-285.7" cy="64.1" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-259.3 74.9 q-0.3 -7 -0.6 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-260" cy="61.9" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-234.8 74.7 q0.7 -7 1.5 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-233.3" cy="61.7" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-209.7 76 q-0.1 -7 -0.2 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-209.9" cy="63" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-186.7 75.4 q-0.7 -7 -1.4 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-188.1" cy="62.4" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-164.2 75.9 q0.1 -7 0.2 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-164.1" cy="62.9" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-138.6 74.6 q-0.3 -7 -0.6 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-139.2" cy="61.6" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-114.6 74.7 q0.5 -7 1 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-113.5" cy="61.7" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-90.1 76.1 q-0.1 -7 -0.2 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-90.3" cy="63.1" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-66.8 76.4 q0.2 -7 0.4 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-66.4" cy="63.4" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-41.2 76.1 q-0.5 -7 -1.1 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-42.2" cy="63.1" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-18.3 77.5 q-0.5 -7 -1 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-19.2" cy="64.5" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M7.7 74.4 q-0.6 -7 -1.3 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="6.4" cy="61.4" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M31.5 77.1 q0.2 -7 0.4 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="31.8" cy="64.1" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-401.6 93.1 q-0.2 -7 -0.4 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-402" cy="80.1" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-378.7 93.3 q0 -7 0 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-378.7" cy="80.3" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-354 92.3 q-0.5 -7 -1 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-354.9" cy="79.3" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-327.3 94.8 q-0.5 -7 -0.9 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-328.2" cy="81.8" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-303.6 92.8 q-0.6 -7 -1.3 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-304.9" cy="79.8" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-280.3 95.6 q0.5 -7 0.9 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-279.4" cy="82.6" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-253.8 95.3 q-0.7 -7 -1.4 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-255.2" cy="82.3" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-231.6 93.6 q0.4 -7 0.8 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-230.8" cy="80.6" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-205.2 94.7 q-0.6 -7 -1.1 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-206.3" cy="81.7" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-179.4 92.2 q-0.5 -7 -1.1 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-180.5" cy="79.2" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-154.6 94.4 q-0.5 -7 -1 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-155.6" cy="81.4" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-127.8 95.4 q0.6 -7 1.3 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-126.5" cy="82.4" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-104.3 93.2 q0.7 -7 1.4 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-102.9" cy="80.2" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-78.5 92.7 q-0.4 -7 -0.8 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-79.3" cy="79.7" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-54.2 95.2 q0 -7 -0.1 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-54.3" cy="82.2" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-29.4 94.1 q0 -7 -0.1 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-29.5" cy="81.1" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-6.2 93.8 q0.3 -7 0.6 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-5.7" cy="80.8" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M18.5 94.4 q-0.7 -7 -1.4 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="17.1" cy="81.4" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M45.1 93.6 q0.5 -7 1.1 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="46.2" cy="80.6" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-404.5 183.2 q-0.5 -7 -1 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-405.5" cy="170.2" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-377.5 184.9 q0.4 -7 0.7 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-376.8" cy="171.9" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-353.8 182.9 q0.2 -7 0.4 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-353.4" cy="169.9" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-331.6 185.9 q-0.5 -7 -1 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-332.6" cy="172.9" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-306.4 182.6 q-0.6 -7 -1.2 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-307.7" cy="169.6" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-281.5 185.1 q0 -7 -0.1 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-281.6" cy="172.1" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-256.3 183.1 q-0.1 -7 -0.3 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-256.6" cy="170.1" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-230 182.3 q0.2 -7 0.3 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-229.6" cy="169.3" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-204.5 183.5 q0.3 -7 0.6 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-204" cy="170.5" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-178.6 183 q0.6 -7 1.2 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-177.4" cy="170" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-152.4 182 q0.4 -7 0.9 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-151.5" cy="169" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-126 182 q0.3 -7 0.6 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-125.3" cy="169" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-102.5 185.2 q0.6 -7 1.3 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-101.2" cy="172.2" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-80.1 184.7 q0.5 -7 1.1 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-79" cy="171.7" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-55 183 q0.2 -7 0.5 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-54.5" cy="170" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-28.6 185.1 q0.4 -7 0.9 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-27.7" cy="172.1" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-4.3 185.1 q0.2 -7 0.5 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-3.9" cy="172.1" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M20.8 184.4 q0.6 -7 1.2 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="22" cy="171.4" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M44.2 185.2 q0 -7 0 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="44.2" cy="172.2" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-404.9 202.1 q0.4 -7 0.7 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-404.2" cy="189.1" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-379.7 203.6 q-0.6 -7 -1.3 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-380.9" cy="190.6" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-357.4 201.2 q-0.2 -7 -0.4 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-357.9" cy="188.2" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-331.2 201.7 q-0.1 -7 -0.2 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-331.4" cy="188.7" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-306.2 200.6 q-0.5 -7 -1 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-307.3" cy="187.6" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-283.7 203.5 q-0.2 -7 -0.4 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-284.1" cy="190.5" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-260.8 200.6 q-0.3 -7 -0.5 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-261.3" cy="187.6" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-235 202.8 q-0.2 -7 -0.5 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-235.4" cy="189.8" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-211.3 202.1 q-0.6 -7 -1.2 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-212.4" cy="189.1" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-187.7 200.1 q-0.5 -7 -0.9 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-188.7" cy="187.1" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-162.8 201.4 q0.3 -7 0.5 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-162.3" cy="188.4" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-138.2 200.1 q0.2 -7 0.3 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-137.8" cy="187.1" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-114.3 200.5 q0.6 -7 1.1 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-113.1" cy="187.5" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-89.1 201.6 q0.4 -7 0.8 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-88.3" cy="188.6" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-63.7 200.6 q0 -7 0 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-63.7" cy="187.6" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-38.7 201.6 q-0.6 -7 -1.2 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-40" cy="188.6" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-12 201.9 q-0.1 -7 -0.2 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-12.2" cy="188.9" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M14.8 202.3 q-0.3 -7 -0.6 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="14.2" cy="189.3" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M40 203.2 q0.7 -7 1.3 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="41.4" cy="190.2" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-400.4 220.1 q0 -7 0.1 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-400.3" cy="207.1" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-378.3 220.9 q-0.2 -7 -0.4 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-378.8" cy="207.9" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-353.9 220.5 q-0.1 -7 -0.2 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-354.1" cy="207.5" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-331.8 219.3 q0.5 -7 1.1 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-330.7" cy="206.3" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-308.8 219.1 q-0.2 -7 -0.4 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-309.2" cy="206.1" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-284.7 220.9 q-0.6 -7 -1.2 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-285.9" cy="207.9" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-259.6 218.4 q0.6 -7 1.3 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-258.3" cy="205.4" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-235.7 219.2 q0 -7 0 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-235.8" cy="206.2" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-211.1 220.1 q-0.1 -7 -0.3 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-211.4" cy="207.1" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-186.1 219.5 q0.5 -7 1.1 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-185.1" cy="206.5" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-162.9 220.4 q0.4 -7 0.9 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-162" cy="207.4" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-137.6 218.8 q0.3 -7 0.6 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-137" cy="205.8" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-113.6 221.7 q0.3 -7 0.6 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-112.9" cy="208.7" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-88.8 219.3 q-0.4 -7 -0.8 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-89.6" cy="206.3" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-65.3 218.7 q0.4 -7 0.9 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-64.5" cy="205.7" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-41.1 220 q0.4 -7 0.9 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-40.2" cy="207" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-14.6 221.7 q-0.4 -7 -0.8 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-15.3" cy="208.7" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M8.2 219.5 q0.6 -7 1.2 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="9.4" cy="206.5" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M34.7 218.9 q-0.2 -7 -0.5 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="34.3" cy="205.9" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-401 238.9 q-0.6 -7 -1.3 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-402.3" cy="225.9" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-375.6 237.8 q-0.4 -7 -0.9 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-376.5" cy="224.8" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-349.8 239 q0.1 -7 0.3 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-349.5" cy="226" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-326.4 236.8 q-0.7 -7 -1.3 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-327.7" cy="223.8" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-300.2 236.8 q0.7 -7 1.3 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-298.9" cy="223.8" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-275.8 236.8 q-0.3 -7 -0.6 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-276.4" cy="223.8" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-253.1 236 q-0.7 -7 -1.3 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-254.4" cy="223" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-227.4 240 q0.6 -7 1.1 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-226.3" cy="227" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-200.5 236.4 q-0.3 -7 -0.7 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-201.2" cy="223.4" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-176.3 239.8 q-0.4 -7 -0.7 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-177.1" cy="226.8" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-153.7 237.6 q-0.2 -7 -0.4 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-154.1" cy="224.6" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-126.9 238.9 q0.6 -7 1.3 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-125.7" cy="225.9" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-101 239.3 q0.7 -7 1.5 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-99.5" cy="226.3" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-76.8 238.8 q-0.7 -7 -1.4 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-78.2" cy="225.8" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-53.9 236.1 q-0.6 -7 -1.2 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-55.1" cy="223.1" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-28.5 238.7 q-0.5 -7 -1 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-29.5" cy="225.7" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-4.5 239.4 q0.3 -7 0.5 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-4" cy="226.4" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M20.7 239.8 q0.3 -7 0.7 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="21.4" cy="226.8" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M43.4 239.2 q0 -7 -0.1 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="43.3" cy="226.2" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-401.7 255.5 q0.7 -7 1.5 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-400.3" cy="242.5" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-379.1 255.8 q0.4 -7 0.9 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-378.2" cy="242.8" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-355.5 257.6 q-0.1 -7 -0.1 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-355.6" cy="244.6" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-328.9 257.1 q-0.1 -7 -0.1 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-329" cy="244.1" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-303.2 257.1 q-0.4 -7 -0.8 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-303.9" cy="244.1" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-278 254 q0.5 -7 0.9 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-277.1" cy="241" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-254.7 254.4 q0.2 -7 0.3 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-254.3" cy="241.4" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-228.2 257.6 q0.1 -7 0.1 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-228" cy="244.6" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-204.6 257.1 q0.1 -7 0.3 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-204.3" cy="244.1" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-181.3 257.3 q0.3 -7 0.5 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-180.8" cy="244.3" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-156.7 254.1 q0.4 -7 0.8 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-155.9" cy="241.1" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-131.9 257.6 q0.1 -7 0.3 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-131.6" cy="244.6" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-107.3 257.7 q-0.3 -7 -0.6 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-107.8" cy="244.7" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-80.3 257.3 q0 -7 0 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-80.3" cy="244.3" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-57.4 257.2 q-0.1 -7 -0.2 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-57.6" cy="244.2" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-34.2 254.9 q-0.4 -7 -0.8 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-35" cy="241.9" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-7.2 254.6 q0.7 -7 1.3 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-5.9" cy="241.6" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M15.5 254.3 q0.4 -7 0.8 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="16.3" cy="241.3" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M40.2 254.7 q0.2 -7 0.4 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="40.6" cy="241.7" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-407.2 273.9 q0.4 -7 0.8 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-406.5" cy="260.9" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-380.3 275.6 q-0.4 -7 -0.8 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-381.1" cy="262.6" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-355.5 274.8 q0.1 -7 0.2 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-355.2" cy="261.8" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-331.6 274.5 q-0.5 -7 -0.9 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-332.5" cy="261.5" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-308.6 274.1 q-0.1 -7 -0.3 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-308.8" cy="261.1" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-284.6 275.6 q0 -7 0.1 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-284.6" cy="262.6" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-258.6 272.7 q0.1 -7 0.1 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-258.5" cy="259.7" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-236.3 272.3 q-0.7 -7 -1.5 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-237.8" cy="259.3" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-211 275.5 q0.4 -7 0.8 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-210.2" cy="262.5" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-185.6 273.4 q0.7 -7 1.4 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-184.1" cy="260.4" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-159.2 275.2 q-0.6 -7 -1.3 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-160.5" cy="262.2" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-133 272.9 q-0.3 -7 -0.7 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-133.6" cy="259.9" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-106 275.1 q-0.6 -7 -1.2 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-107.2" cy="262.1" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-82.3 274.3 q0.4 -7 0.8 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-81.5" cy="261.3" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-59.2 273.5 q0 -7 -0.1 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-59.3" cy="260.5" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-34.8 273.7 q-0.1 -7 -0.1 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-34.9" cy="260.7" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-10.6 273.6 q0.6 -7 1.3 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-9.3" cy="260.6" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M12.8 272.7 q0.2 -7 0.4 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="13.2" cy="259.7" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M36.4 272.8 q0.4 -7 0.7 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="37.1" cy="259.8" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-406.3 293.8 q-0.1 -7 -0.2 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-406.5" cy="280.8" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-381.3 290.8 q0.2 -7 0.4 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-380.8" cy="277.8" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-358.6 293.1 q-0.4 -7 -0.9 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-359.5" cy="280.1" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-332.3 292.6 q-0.5 -7 -1.1 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-333.3" cy="279.6" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-307.2 290.4 q0.4 -7 0.7 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-306.5" cy="277.4" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-281.1 293.6 q-0.5 -7 -0.9 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-282" cy="280.6" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-254.2 291.6 q0.2 -7 0.4 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-253.7" cy="278.6" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-230.6 293.9 q0.5 -7 1 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-229.6" cy="280.9" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-207.6 293.2 q-0.4 -7 -0.8 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-208.4" cy="280.2" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-181.7 294 q0 -7 0 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-181.7" cy="281" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-157.3 293.7 q0.4 -7 0.9 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-156.5" cy="280.7" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-132.5 290.2 q-0.4 -7 -0.9 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-133.4" cy="277.2" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-105.6 291.3 q-0.7 -7 -1.3 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-106.9" cy="278.3" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-79.2 292.2 q-0.6 -7 -1.1 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-80.3" cy="279.2" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-52.2 292.7 q0.3 -7 0.6 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-51.6" cy="279.7" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-28.8 290.9 q0.3 -7 0.6 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-28.2" cy="277.9" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-5 290.6 q0.5 -7 1.1 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-3.9" cy="277.6" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M21.9 290.1 q0.1 -7 0.2 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="22.2" cy="277.1" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M44.6 293.3 q0.3 -7 0.6 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="45.2" cy="280.3" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-400.2 310.9 q0.2 -7 0.4 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-399.9" cy="297.9" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-374.9 309.2 q0 -7 0 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-374.9" cy="296.2" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-352 308.8 q0.2 -7 0.4 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-351.7" cy="295.8" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-328 311.5 q-0.1 -7 -0.3 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-328.3" cy="298.5" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-302.9 311.1 q0.1 -7 0.1 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-302.8" cy="298.1" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-280.6 310.3 q0.1 -7 0.3 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-280.3" cy="297.3" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-253.8 309.5 q0.1 -7 0.2 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-253.6" cy="296.5" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-231.7 309.8 q0.6 -7 1.2 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-230.5" cy="296.8" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-207.2 310.8 q0.4 -7 0.8 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-206.3" cy="297.8" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-182.9 309.2 q0.6 -7 1.2 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-181.7" cy="296.2" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-157.7 308.4 q0.4 -7 0.7 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-157" cy="295.4" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-131.7 309.4 q-0.4 -7 -0.8 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-132.5" cy="296.4" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-107.9 311.6 q0.6 -7 1.3 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-106.7" cy="298.6" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-83.5 310.6 q0.5 -7 0.9 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-82.6" cy="297.6" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-60.8 308.4 q0 -7 0 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-60.8" cy="295.4" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-33.9 311.2 q0.3 -7 0.6 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-33.3" cy="298.2" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-10 309 q-0.3 -7 -0.5 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-10.6" cy="296" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M16.6 308.2 q-0.3 -7 -0.5 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="16.1" cy="295.2" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M39.1 308.9 q0.2 -7 0.3 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="39.4" cy="295.9" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-400.2 327.8 q-0.5 -7 -0.9 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-401.1" cy="314.8" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-377.1 327.3 q-0.2 -7 -0.4 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-377.5" cy="314.3" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-355 329.9 q0.6 -7 1.2 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-353.8" cy="316.9" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-331.7 326.1 q0.6 -7 1.2 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-330.4" cy="313.1" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-307.7 330 q0.4 -7 0.8 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-306.9" cy="317" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-284.4 330 q0.2 -7 0.4 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-284" cy="317" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-258.4 327.6 q0.1 -7 0.2 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-258.2" cy="314.6" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-232.3 326.8 q0.4 -7 0.9 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-231.4" cy="313.8" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-209.4 328 q0.3 -7 0.6 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-208.8" cy="315" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-186.6 327 q-0.1 -7 -0.1 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-186.7" cy="314" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-162.8 326.7 q-0.1 -7 -0.1 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-162.9" cy="313.7" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-137.7 326.9 q0.1 -7 0.1 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-137.6" cy="313.9" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-110.8 329.6 q-0.2 -7 -0.4 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-111.2" cy="316.6" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-85.2 329.4 q0.7 -7 1.4 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-83.9" cy="316.4" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-59.6 328.2 q0.1 -7 0.3 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-59.3" cy="315.2" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-36.2 328.9 q-0.5 -7 -1.1 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-37.2" cy="315.9" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-10.7 327.6 q-0.2 -7 -0.4 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-11.1" cy="314.6" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M13.1 327.6 q-0.1 -7 -0.2 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="13" cy="314.6" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M39.5 328.2 q0 -7 0 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="39.5" cy="315.2" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-409.5 346 q-0.5 -7 -0.9 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-410.4" cy="333" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-387.1 346.4 q0.1 -7 0.2 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-386.9" cy="333.4" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-364.6 346.1 q-0.7 -7 -1.5 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-366.1" cy="333.1" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-339.9 344.1 q0.6 -7 1.2 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-338.7" cy="331.1" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-315 347.9 q0.7 -7 1.4 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-313.6" cy="334.9" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-290.7 347 q-0.4 -7 -0.8 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-291.5" cy="334" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-267.4 344.5 q0.1 -7 0.2 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-267.2" cy="331.5" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-242.5 345.8 q-0.3 -7 -0.6 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-243.1" cy="332.8" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-219.1 346 q0.2 -7 0.4 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-218.7" cy="333" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-192.7 346 q-0.5 -7 -1 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-193.7" cy="333" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-166.6 344.1 q-0.4 -7 -0.8 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-167.4" cy="331.1" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-142.2 345.2 q-0.7 -7 -1.4 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-143.5" cy="332.2" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-116.4 347.3 q-0.2 -7 -0.4 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-116.8" cy="334.3" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-90.7 344.5 q0.2 -7 0.4 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-90.3" cy="331.5" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-67.3 344.4 q0.5 -7 0.9 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-66.3" cy="331.4" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-43.7 344.9 q0 -7 0.1 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-43.6" cy="331.9" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-18.3 345.1 q-0.5 -7 -1 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-19.3" cy="332.1" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M8.5 347 q-0.1 -7 -0.1 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="8.4" cy="334" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M32.6 346.8 q0.3 -7 0.7 -12" fill="none" stroke="#141b42" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="33.3" cy="333.8" rx="1.9" ry="4.2" fill="#6773ae" stroke="rgba(43,26,16,.55)" stroke-width="0.8"/>
<path d="M-420 352 Q-200 344 -60 356 Q20 350 52 336 Q40 380 58 420 Q40 470 56 520 Q44 570 60 620 Q50 650 58 680 L-420 680 Z" fill="#2a3068" opacity="0.55"/>
<path d="M-420 352 Q-200 344 -60 356 Q20 350 40 340 Q28 390 44 430 Q26 480 42 530 Q30 580 46 630 L40 680 L-420 680 Z" fill="#262c62" opacity="0.8"/>
<ellipse cx="-339.6" cy="450.9" rx="57.6" ry="31.6" fill="#262d63" opacity="0.4"/>
<ellipse cx="16.8" cy="517.7" rx="56.7" ry="31.9" fill="#262d63" opacity="0.4"/>
<ellipse cx="-160.9" cy="532.7" rx="87.4" ry="30.1" fill="#262d63" opacity="0.4"/>
<ellipse cx="12" cy="450.1" rx="68.3" ry="29.8" fill="#161d48" opacity="0.4"/>
<ellipse cx="-28.4" cy="398.7" rx="55.3" ry="24.3" fill="#161d48" opacity="0.4"/>
<ellipse cx="-186.4" cy="410.5" rx="86.7" ry="18.6" fill="#262d63" opacity="0.4"/>
<ellipse cx="42.8" cy="441.7" rx="52.8" ry="28.6" fill="#161d48" opacity="0.4"/>
<ellipse cx="-246.7" cy="609" rx="32.6" ry="25.1" fill="#262d63" opacity="0.4"/>
<ellipse cx="-322.3" cy="535.1" rx="82.5" ry="30.4" fill="#262d63" opacity="0.4"/>
<ellipse cx="-192.5" cy="619.2" rx="40" ry="27.4" fill="#161d48" opacity="0.4"/>
<ellipse cx="-59.9" cy="672.8" rx="39.6" ry="31.7" fill="#161d48" opacity="0.4"/>
<ellipse cx="27.9" cy="385.5" rx="53.1" ry="27.9" fill="#161d48" opacity="0.4"/>
<ellipse cx="-273.5" cy="514.4" rx="37.1" ry="29.9" fill="#161d48" opacity="0.4"/>
<ellipse cx="-137.7" cy="530.5" rx="38.1" ry="28" fill="#161d48" opacity="0.4"/>
<ellipse cx="-378.5" cy="516.5" rx="61.6" ry="28.1" fill="#262d63" opacity="0.4"/>
<ellipse cx="51.1" cy="563.2" rx="54.3" ry="29.2" fill="#161d48" opacity="0.4"/>
<ellipse cx="-24" cy="648" rx="55.5" ry="21" fill="#161d48" opacity="0.4"/>
<ellipse cx="-382.2" cy="392.6" rx="57.2" ry="30" fill="#161d48" opacity="0.4"/>
<ellipse cx="-386.8" cy="565.1" rx="58.4" ry="28.5" fill="#262d63" opacity="0.4"/>
<ellipse cx="-196.4" cy="406.8" rx="30.8" ry="19.6" fill="#161d48" opacity="0.4"/>
<ellipse cx="-172.4" cy="644.7" rx="45.8" ry="17.2" fill="#161d48" opacity="0.4"/>
<ellipse cx="-231.9" cy="548.3" rx="79.4" ry="24.4" fill="#262d63" opacity="0.4"/>
<ellipse cx="-232.6" cy="455.2" rx="79.6" ry="17.2" fill="#262d63" opacity="0.4"/>
<ellipse cx="-259.6" cy="599.9" rx="72.8" ry="24.8" fill="#161d48" opacity="0.4"/>
<ellipse cx="-185.4" cy="593" rx="64.3" ry="24.9" fill="#161d48" opacity="0.4"/>
<ellipse cx="-115.2" cy="544.4" rx="35.7" ry="33.3" fill="#161d48" opacity="0.4"/>
<path d="M-37.6 450.6 q1.3 -5.2 2.3 -6.1 M-36.6 450.6 q2.6 -3.5 5.2 -4 M-38.2 450.6 q-2.1 -3.1 -4.4 -3.5" fill="none" stroke="#262d63" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-263.8 489.7 q1.9 -7.6 3.3 -8.9 M-262.8 489.7 q3.8 -5.1 7.6 -5.9 M-264.4 489.7 q-3.1 -4.6 -6.4 -5.1" fill="none" stroke="#262d63" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-49.6 602.9 q1.5 -5.8 2.5 -6.8 M-48.6 602.9 q2.9 -3.9 5.8 -4.5 M-50.2 602.9 q-2.3 -3.5 -4.9 -3.9" fill="none" stroke="#262d63" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-371.5 602.9 q1.5 -5.8 2.5 -6.8 M-370.5 602.9 q2.9 -3.9 5.8 -4.5 M-372.1 602.9 q-2.3 -3.5 -4.9 -3.9" fill="none" stroke="#262d63" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-139.3 622.3 q1.8 -7.2 3.1 -8.4 M-138.3 622.3 q3.6 -4.8 7.2 -5.5 M-139.9 622.3 q-2.9 -4.3 -6 -4.8" fill="none" stroke="#262d63" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-177.5 442 q1.2 -5 2.2 -5.8 M-176.5 442 q2.5 -3.3 5 -3.8 M-178.1 442 q-2 -3 -4.1 -3.3" fill="none" stroke="#262d63" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-7.7 366 q1.4 -5.5 2.4 -6.4 M-6.7 366 q2.7 -3.7 5.5 -4.2 M-8.3 366 q-2.2 -3.3 -4.6 -3.7" fill="none" stroke="#262d63" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-255.9 593.7 q1.5 -5.8 2.5 -6.8 M-254.9 593.7 q2.9 -3.9 5.8 -4.5 M-256.5 593.7 q-2.3 -3.5 -4.9 -3.9" fill="none" stroke="#262d63" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-251.8 461.1 q1.4 -5.6 2.4 -6.5 M-250.8 461.1 q2.8 -3.7 5.6 -4.3 M-252.4 461.1 q-2.2 -3.4 -4.7 -3.7" fill="none" stroke="#262d63" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M43.3 466.7 q1.3 -5 2.2 -5.8 M44.3 466.7 q2.5 -3.3 5 -3.8 M42.7 466.7 q-2 -3 -4.2 -3.3" fill="none" stroke="#262d63" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M50.5 385 q1.3 -5 2.2 -5.9 M51.5 385 q2.5 -3.4 5 -3.9 M49.9 385 q-2 -3 -4.2 -3.4" fill="none" stroke="#262d63" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-249.4 637.3 q1.6 -6.4 2.8 -7.5 M-248.4 637.3 q3.2 -4.3 6.4 -4.9 M-250 637.3 q-2.6 -3.8 -5.3 -4.3" fill="none" stroke="#262d63" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-199.7 633.3 q1.6 -6.4 2.8 -7.5 M-198.7 633.3 q3.2 -4.3 6.4 -4.9 M-200.3 633.3 q-2.6 -3.8 -5.3 -4.3" fill="none" stroke="#262d63" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-117 607.7 q1.9 -7.8 3.4 -9.1 M-116 607.7 q3.9 -5.2 7.8 -6 M-117.6 607.7 q-3.1 -4.7 -6.5 -5.2" fill="none" stroke="#262d63" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-232.9 490.3 q1.8 -7.4 3.2 -8.6 M-231.9 490.3 q3.7 -4.9 7.4 -5.6 M-233.5 490.3 q-2.9 -4.4 -6.1 -4.9" fill="none" stroke="#262d63" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-49.8 381.9 q1.6 -6.5 2.8 -7.6 M-48.8 381.9 q3.3 -4.3 6.5 -5 M-50.4 381.9 q-2.6 -3.9 -5.4 -4.3" fill="none" stroke="#262d63" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-16.5 413.8 q1.3 -5.1 2.2 -6 M-15.5 413.8 q2.6 -3.4 5.1 -3.9 M-17.1 413.8 q-2 -3.1 -4.3 -3.4" fill="none" stroke="#262d63" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-359 612.6 q1.9 -7.5 3.2 -8.7 M-358 612.6 q3.7 -5 7.5 -5.7 M-359.6 612.6 q-3 -4.5 -6.2 -5" fill="none" stroke="#262d63" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-335.8 649 q1.7 -7 3 -8.1 M-334.8 649 q3.5 -4.6 7 -5.3 M-336.4 649 q-2.8 -4.2 -5.8 -4.6" fill="none" stroke="#262d63" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-129.7 451.4 q1.2 -4.8 2.1 -5.7 M-128.7 451.4 q2.4 -3.2 4.8 -3.7 M-130.3 451.4 q-1.9 -2.9 -4 -3.2" fill="none" stroke="#262d63" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-375 593.7 q1.2 -5 2.1 -5.8 M-374 593.7 q2.5 -3.3 5 -3.8 M-375.6 593.7 q-2 -3 -4.1 -3.3" fill="none" stroke="#262d63" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-275.4 452 q1.4 -5.7 2.5 -6.6 M-274.4 452 q2.8 -3.8 5.7 -4.4 M-276 452 q-2.3 -3.4 -4.7 -3.8" fill="none" stroke="#262d63" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-337.9 654.4 q1.5 -6.1 2.6 -7.1 M-336.9 654.4 q3.1 -4.1 6.1 -4.7 M-338.5 654.4 q-2.4 -3.7 -5.1 -4.1" fill="none" stroke="#262d63" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-215.2 467.3 q1.4 -5.7 2.5 -6.6 M-214.2 467.3 q2.8 -3.8 5.7 -4.3 M-215.8 467.3 q-2.3 -3.4 -4.7 -3.8" fill="none" stroke="#262d63" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-195.6 604.1 q1.8 -7.1 3.1 -8.3 M-194.6 604.1 q3.6 -4.8 7.1 -5.5 M-196.2 604.1 q-2.9 -4.3 -6 -4.8" fill="none" stroke="#262d63" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-21.6 449.6 q1.7 -7 3 -8.1 M-20.6 449.6 q3.5 -4.6 7 -5.3 M-22.2 449.6 q-2.8 -4.2 -5.8 -4.6" fill="none" stroke="#262d63" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-88.1 609.4 q1.8 -7.3 3.2 -8.5 M-87.1 609.4 q3.6 -4.9 7.3 -5.6 M-88.7 609.4 q-2.9 -4.4 -6.1 -4.9" fill="none" stroke="#262d63" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-252.3 632.8 q1.5 -5.9 2.6 -6.9 M-251.3 632.8 q3 -4 5.9 -4.5 M-252.9 632.8 q-2.4 -3.6 -4.9 -4" fill="none" stroke="#262d63" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-384.2 607.8 q1.9 -7.6 3.3 -8.8 M-383.2 607.8 q3.8 -5.1 7.6 -5.8 M-384.8 607.8 q-3 -4.6 -6.3 -5.1" fill="none" stroke="#262d63" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-237.7 634.2 q1.7 -6.9 3 -8.1 M-236.7 634.2 q3.5 -4.6 6.9 -5.3 M-238.3 634.2 q-2.8 -4.1 -5.8 -4.6" fill="none" stroke="#262d63" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M32.6 459.9 q1.8 -7.3 3.2 -8.5 M33.6 459.9 q3.7 -4.9 7.3 -5.6 M32 459.9 q-2.9 -4.4 -6.1 -4.9" fill="none" stroke="#262d63" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-700 174L-692 174.7L-684 174.8L-675.9 174.2L-667.9 173.2L-659.9 172.3L-651.9 171.9L-643.9 172.1L-635.9 172.6L-627.8 172.9L-619.8 172.7L-611.8 172.2L-603.8 171.6L-595.8 171.5L-587.8 172L-579.7 173.1L-571.7 174.1L-563.7 174.7L-555.7 174.7L-547.7 174.2L-539.7 173.7L-531.6 173.6L-523.6 174L-515.6 174.4L-507.6 174.6L-499.6 174L-491.6 172.9L-483.5 171.7L-475.5 170.8L-467.5 170.5L-459.5 170.7L-451.5 171.1L-443.5 171.2L-435.4 170.9L-427.4 170.3L-419.4 169.9L-411.4 170.1L-403.4 171L-395.4 172.2L-387.3 173.2L-379.3 173.6L-371.3 173.4L-363.3 173L-355.3 172.7L-347.3 172.9L-339.2 173.5L-331.2 174L-323.2 174.1L-315.2 173.5L-307.2 172.5L-299.2 171.6L-291.1 171.1L-283.1 171.4L-275.1 172L-267.1 172.6L-259.1 172.8L-251.1 172.5L-243 172.1L-235 172L-227 172.6L-219 173.6L-211 174.7L-202.9 175.4L-194.9 175.3L-186.9 174.8L-178.9 174.1L-170.9 173.7L-162.9 173.8L-154.8 174.1L-146.8 174.2L-138.8 173.7L-130.8 172.7L-122.8 171.4L-114.8 170.4L-106.7 170.1L-98.7 170.5L-90.7 171L-82.7 171.4L-74.7 171.4L-66.7 171L-58.6 170.6L-50.6 170.7L-42.6 171.5L-34.6 172.6L-26.6 173.6L-18.6 174L-10.5 173.7L-2.5 173L5.5 172.5L13.5 172.4L21.5 172.7L29.5 173.1L37.6 173.2L45.6 172.8L53.6 171.9L61.6 171L69.6 170.6L77.6 170.8L85.7 171.6L93.7 172.5L101.7 173L109.7 173L117.7 172.7L125.7 172.6L133.8 173.1L141.8 174L149.8 175.1L157.8 175.7L165.8 175.7L173.8 175L181.9 174.1L189.9 173.5L197.9 173.3L205.9 173.5L213.9 173.6L221.9 173.3L230 172.4L238 171.3L245.4 170.4L248.8 170.3L250.1 170.7L250 171.2L248.9 171.1L246.9 171.2L246.5 170.8L246.3 171.7L246.3 174.7L246.7 182L247.8 190L248.7 198L248.8 206L247.9 214L246.8 222L246.4 230L246.7 238L247.1 246.6L247.6 254.9L249.1 264L252.5 273.1L261.2 278.8L268.9 284.1L277.1 287.7L285.5 289.9L293.4 291.2L302 292.3L310 293.2L318 293.5L326 293.4L334 293.2L342 293.4L350 294L358 294.9L366 295.7L374 295.9L382 295.3L390 294.3L398 293.4L406 292.8L414 292.8L422 293L430 293.1L438 292.6L445.4 291.7L448.7 291.1L450 290.9L450.2 290.8L449.4 290.6L446.9 291.2L447.3 290.6L447.7 291.5L447.6 294.6L447.1 302L447.1 310L447.8 318L448.6 326L448.7 334L447.7 342L446.4 350L445.8 355L491.7 355L492.5 350L493.6 342L494 334L493.3 326L492.4 318L492.1 310L492.5 302L492.9 293.4L492.2 285.2L489.6 276.5L485 268.4L480.8 259.2L473.2 252.4L464.3 248L455.1 246L446.7 245.9L438 246.8L430 247.6L422 247.9L414 247.8L406 247.6L398 247.7L390 248.3L382 249.4L374 250.3L366 250.7L358 250.3L350 249.5L342 248.6L334 248.1L326 248.1L318 248.3L310 248.3L302 247.8L294.6 246.8L291.8 245.8L291.3 245L292.3 245.1L293.6 246.4L291.9 249.5L292.6 249.5L292.6 248.5L292.2 245.4L291.7 238L291.8 230L292.7 222L293.8 214L294.1 206L293.4 198L292.2 190L291.4 182L291.5 173.4L291.3 165.3L289.4 156.5L285.4 148.1L280.4 139.6L272.8 133L264.2 128.4L255.1 125.7L246.7 125L238 125.4L230 126.4L221.9 127.5L213.9 128.3L205.9 128.5L197.9 128.3L189.9 128.1L181.9 128.4L173.8 129.2L165.8 130.1L157.8 130.6L149.8 130.5L141.8 129.7L133.8 128.6L125.7 127.7L117.7 127.4L109.7 127.6L101.7 127.8L93.7 127.7L85.7 127.1L77.6 126.1L69.6 125.4L61.6 125.3L53.6 125.8L45.6 126.8L37.6 127.6L29.5 127.9L21.5 127.7L13.5 127.3L5.5 127L-2.5 127.3L-10.5 128L-18.6 128.6L-26.6 128.7L-34.6 128.2L-42.6 127.2L-50.6 126.1L-58.6 125.5L-66.7 125.5L-74.7 126L-82.7 126.3L-90.7 126.3L-98.7 125.8L-106.7 125.2L-114.8 125L-122.8 125.5L-130.8 126.5L-138.8 127.8L-146.8 128.7L-154.8 129L-162.9 128.8L-170.9 128.5L-178.9 128.6L-186.9 129.1L-194.9 129.8L-202.9 130.3L-211 130.1L-219 129.3L-227 128.2L-235 127.2L-243 126.8L-251.1 127L-259.1 127.4L-267.1 127.5L-275.1 127.2L-283.1 126.5L-291.1 125.9L-299.2 125.8L-307.2 126.4L-315.2 127.4L-323.2 128.3L-331.2 128.8L-339.2 128.6L-347.3 128L-355.3 127.5L-363.3 127.5L-371.3 127.8L-379.3 128.3L-387.3 128.4L-395.4 127.8L-403.4 126.7L-411.4 125.6L-419.4 124.9L-427.4 124.8L-435.4 125.3L-443.5 125.9L-451.5 126.1L-459.5 125.9L-467.5 125.5L-475.5 125.3L-483.5 125.7L-491.6 126.8L-499.6 128.1L-507.6 129.1L-515.6 129.4L-523.6 129.2L-531.6 128.7L-539.7 128.5L-547.7 128.7L-555.7 129.2L-563.7 129.6L-571.7 129.5L-579.7 128.8L-587.8 127.7L-595.8 126.7L-603.8 126.3L-611.8 126.5L-619.8 127.1L-627.8 127.6L-635.9 127.6L-643.9 127.2L-651.9 126.7L-659.9 126.6L-667.9 127.1L-675.9 128.1L-684 129L-692 129.5L-700 129.3Z" fill="#2b1a10"/>
<path d="M-700 575.4L-692 575.2L-684 574.5L-675.9 573.9L-667.9 573.7L-659.9 573.9L-651.9 574.1L-643.9 574.1L-635.9 573.4L-627.8 572.2L-619.8 571L-611.8 570.2L-603.8 570.2L-595.8 570.7L-587.7 571.2L-579.7 571.5L-571.7 571.2L-563.7 570.8L-555.7 570.6L-547.6 570.9L-539.6 571.9L-531.6 573L-523.6 573.8L-515.6 573.9L-507.6 573.5L-499.5 572.8L-491.5 572.4L-483.5 572.5L-475.5 572.9L-467.5 573.2L-459.4 573.1L-451.4 572.5L-443.4 571.5L-435.4 570.7L-427.4 570.6L-419.4 571.1L-411.3 572L-403.3 572.7L-395.3 573L-387.3 572.9L-379.3 572.6L-371.2 572.7L-363.2 573.4L-355.2 574.4L-347.2 575.4L-339.2 575.8L-331.1 575.5L-323.1 574.7L-315.1 573.9L-307.1 573.4L-299.1 573.4L-291.1 573.6L-283 573.6L-275 573L-267 572L-259 570.9L-251 570.2L-242.9 570.2L-234.9 570.8L-226.9 571.5L-218.9 572L-210.9 572L-202.9 571.6L-194.8 571.4L-186.8 571.6L-178.8 572.3L-170.8 573.3L-162.8 574L-154.7 574L-146.7 573.5L-138.7 572.6L-130.7 571.9L-122.7 571.7L-114.6 572L-106.6 572.3L-98.6 572.4L-90.6 571.9L-82.6 571.1L-74.6 570.4L-66.5 570.3L-58.5 570.9L-50.5 571.9L-42.5 572.9L-34.5 573.5L-26.4 573.5L-18.4 573.3L-10.4 573.3L-2.4 573.7L5.6 574.6L13.6 575.5L21.7 575.9L29.7 575.5L37.7 574.6L45.7 573.6L53.7 572.9L61.8 572.8L69.8 573L77.8 573.1L85.8 572.8L93.8 572L101.9 571L109.9 570.4L117.9 570.4L125.9 571.1L133.9 572L141.9 572.7L150 572.9L158 572.6L166.6 572.2L174.7 571.5L183.5 569.5L192.1 565.7L199.7 559.7L205.6 552L209.5 543.5L211.6 534.8L212.4 526.6L212.9 518L212.6 510L211.6 502L210.6 494L210.4 486L211.2 478L212.4 470L213.1 462L213 454.6L212.9 451.6L213.1 450.7L213 451.1L212.2 452.2L211.2 453L210.7 453.2L211.6 452.9L214.6 452.8L222 453L230 453.1L238 452.6L246 451.7L254 450.8L262 450.3L270 450.6L278 451.3L286 452.3L294 452.8L302 452.8L310 452.5L318 452.1L326 452.2L334 452.8L342 453.5L350 454L358 453.8L366 453L374 451.9L382 451.1L390 450.9L398 451.1L406 451.6L414 451.7L422 451.3L430 450.7L438 450.2L446.6 450.3L454.6 450.2L463.2 448.6L471.7 445L479.2 439.2L484.8 431.6L488.3 423.1L489.8 414.5L490.2 406.6L490.7 398L491.5 390L491.7 382L491.2 374L490.9 366L491.3 358L492.5 350L493.3 345L447.2 345L446.4 350L445.6 358L445.7 366L446.3 374L446.3 382L445.7 390L445 398L445.1 405.3L445.6 408.2L446.1 409L446.9 408.8L447.9 407.9L448.9 407.1L449.2 406.6L448.3 406.2L445.3 405.7L438 405L430 405L422 405.6L414 406.2L406 406.4L398 406.2L390 405.7L382 405.6L374 406L366 406.9L358 408L350 408.7L342 408.7L334 408.2L326 407.5L318 407L310 407.1L302 407.5L294 407.8L286 407.7L278 407L270 406.1L262 405.4L254 405.3L246 405.9L238 406.8L230 407.6L222 407.9L213.4 407.8L205.2 408.2L196.4 410.2L187.8 414.1L180.1 420.1L174.1 427.8L170.3 436.4L168.4 445.2L167.9 453.4L167.6 462L166.6 470L165.5 478L165.3 486L166.1 494L167.2 502L167.8 510L167.6 518L167.1 525.4L166.9 528.4L166.8 529.3L167.2 529L168.1 528.1L169.1 527.3L169.3 527L168.4 527L165.4 527L158 527.2L150 527.6L141.9 527.8L133.9 527.6L125.9 526.8L117.9 525.8L109.9 525.3L101.9 525.4L93.8 526.1L85.8 527L77.8 527.7L69.8 527.9L61.8 527.7L53.7 527.6L45.7 527.8L37.7 528.6L29.7 529.7L21.7 530.5L13.6 530.6L5.6 530.1L-2.4 529.2L-10.4 528.4L-18.4 528L-26.4 528.1L-34.5 528.3L-42.5 528.2L-50.5 527.5L-58.5 526.4L-66.5 525.4L-74.6 524.9L-82.6 525.2L-90.6 525.9L-98.6 526.7L-106.6 527.1L-114.6 526.9L-122.7 526.5L-130.7 526.4L-138.7 526.7L-146.7 527.5L-154.7 528.4L-162.8 528.9L-170.8 528.7L-178.8 527.9L-186.8 527L-194.8 526.4L-202.9 526.3L-210.9 526.7L-218.9 527L-226.9 526.9L-234.9 526.3L-242.9 525.5L-251 525L-259 525.2L-267 526L-275 527.1L-283 528L-291.1 528.5L-299.1 528.4L-307.1 528.2L-315.1 528.3L-323.1 528.8L-331.1 529.7L-339.2 530.5L-347.2 530.6L-355.2 530L-363.2 529L-371.2 528L-379.3 527.5L-387.3 527.5L-395.3 527.7L-403.3 527.8L-411.3 527.3L-419.4 526.5L-427.4 525.6L-435.4 525.2L-443.4 525.5L-451.4 526.4L-459.4 527.3L-467.5 527.9L-475.5 527.9L-483.5 527.4L-491.5 527.1L-499.5 527.2L-507.6 527.7L-515.6 528.4L-523.6 528.8L-531.6 528.5L-539.6 527.6L-547.6 526.5L-555.7 525.7L-563.7 525.5L-571.7 525.8L-579.7 526.2L-587.7 526.3L-595.8 526L-603.8 525.4L-611.8 525L-619.8 525.2L-627.8 526.1L-635.9 527.3L-643.9 528.4L-651.9 529L-659.9 528.9L-667.9 528.6L-675.9 528.5L-684 528.8L-692 529.5L-700 530.1Z" fill="#2b1a10"/>
<path d="M465 373.1L470 372.5L478 371.5L486 370.9L494 371L502 371.4L510 371.7L518 371.6L526 371L534 370.4L542 370.2L550 370.7L558 371.7L566 372.9L574 373.8L582 374.1L590 373.9L598 373.7L606 373.8L614 374.3L622 375.1L630 375.6L638 375.5L646.7 374.7L655 373.3L663.9 370.7L672.6 366.5L680.4 360.4L686.7 352.7L691.1 344L694 335.1L695.3 326.7L695.6 318L694.9 310L694 302L693.7 294L693.9 286L694.1 278L693.4 270L692 262L690.7 254L690.2 246L690.7 238L691.5 230L691.7 222L691.2 214L690.9 206L691.3 198L692.5 190L693.6 182L694 174.7L693.8 171.7L693.5 170.8L693 171.1L692.1 172.1L691.1 172.9L690.7 173.2L691.7 173.4L694.7 173.7L702 174L710 173.6L718 172.7L726 171.7L734 171L742 170.9L750 171.2L758 171.6L765.4 171.6L768.6 171.5L769.9 171.3L770.1 170.8L769.7 170.3L766 171.8L766.7 170.8L767.9 171.5L768.7 174.6L768.8 182L768.5 190L768.5 198L769.3 206L770.1 214L770.3 222L769.4 230L768 238L767 246L767 254L767.4 262L767.5 270L766.9 278L766 286L765.8 294L766.5 302L767.8 310L768.6 318L768.5 326L767.8 334L767.4 342L767.7 350L768.3 358L768.4 366L767.4 374L766 382L765 390L765 398L765.6 406L766.1 414L765.8 422L765.3 430L765.3 438L766.3 446L767.9 454L769.1 462L769.3 470L768.8 478L768.5 486L768.8 494L769.5 502L769.7 510L769 518L767.6 526.6L767.3 534.9L769.1 544L773.2 552.7L780.6 559.4L788 565.7L796.4 569.9L805.2 572.1L813.4 572.6L821.7 572.1L829.5 571.7L837.2 571.6L844.9 572.1L852.7 573L860.4 573.9L868.1 574.5L875.9 574.4L883.6 573.8L891.3 573.1L899.1 572.6L906.8 572.7L914.5 573L922.3 573.2L930 572.9L930 527.1L922.3 527.8L914.5 528L906.8 527.7L899.1 527.5L891.3 527.6L883.6 528.1L875.9 528.8L868.1 529.4L860.4 529.3L852.7 528.7L844.9 527.7L837.2 526.9L829.5 526.5L821.7 526.7L814.6 527.2L811.6 527.3L810.6 527.3L811 527.3L812.3 527.7L811.9 529.5L812.3 529.6L812.8 528.4L813.7 525.3L814.8 518L815 510L814.4 502L813.8 494L813.9 486L814.4 478L814.5 470L813.7 462L812.1 454L810.8 446L810.4 438L810.9 430L811.3 422L811.1 414L810.5 406L810.1 398L810.8 390L812.1 382L813.4 374L813.7 366L813.1 358L812.6 350L812.7 342L813.3 334L813.8 326L813.3 318L812.1 310L811 302L810.9 294L811.6 286L812.5 278L812.7 270L812.4 262L812.1 254L812.8 246L814.1 238L815.3 230L815.6 222L814.9 214L814 206L813.7 198L813.9 190L814.1 182L813.4 173.4L811.8 165.2L808.7 156.8L804.2 148.8L801.5 138.5L793.5 131.9L784.4 127.9L775.1 126.2L766.7 126L758 126.4L750 126.3L742 125.8L734 125.6L726 125.8L718 126.6L710 127.7L702 128.6L693.4 128.8L685.3 129.2L676.6 130.9L668.1 134.6L660.6 140.6L654.8 148.2L651.1 156.7L649.4 165.4L648.7 173.4L647.7 182L646.4 190L645.6 198L645.7 206L646.3 214L646.3 222L645.7 230L645 238L645.1 246L646.2 254L647.7 262L648.7 270L648.8 278L648.5 286L648.5 294L649.3 302L650.1 310L650.3 318L649.4 325.4L648.3 328.6L647.4 329.5L647.3 329L647.9 327.9L648.9 327.1L649.4 327.1L648.5 327.7L645.4 328.6L638 329.6L630 330.3L622 330.3L614 329.6L606 328.9L598 328.5L590 328.5L582 328.8L574 328.9L566 328.4L558 327.4L550 326.2L542 325.2L534 324.9L526 325.3L518 325.9L510 326.3L502 326.3L494 326L486 325.6L478 325.7L470 326.4L465 327Z" fill="#2b1a10"/>
<path d="M-700 170.9L-692 171.6L-684 171.7L-675.9 171.1L-667.9 170.1L-659.9 169.2L-651.9 168.8L-643.9 169L-635.9 169.5L-627.8 169.8L-619.8 169.6L-611.8 169.1L-603.8 168.5L-595.8 168.4L-587.8 168.9L-579.7 170L-571.7 171L-563.7 171.6L-555.7 171.6L-547.7 171.1L-539.7 170.6L-531.6 170.5L-523.6 170.9L-515.6 171.3L-507.6 171.5L-499.6 170.9L-491.6 169.8L-483.5 168.6L-475.5 167.7L-467.5 167.4L-459.5 167.6L-451.5 168L-443.5 168.1L-435.4 167.8L-427.4 167.2L-419.4 166.8L-411.4 167L-403.4 167.9L-395.4 169.1L-387.3 170.1L-379.3 170.5L-371.3 170.3L-363.3 169.9L-355.3 169.6L-347.3 169.8L-339.2 170.4L-331.2 170.9L-323.2 171L-315.2 170.4L-307.2 169.4L-299.2 168.5L-291.1 168L-283.1 168.3L-275.1 168.9L-267.1 169.5L-259.1 169.7L-251.1 169.4L-243 169L-235 168.9L-227 169.5L-219 170.5L-211 171.6L-202.9 172.3L-194.9 172.2L-186.9 171.7L-178.9 171L-170.9 170.6L-162.9 170.7L-154.8 171L-146.8 171.1L-138.8 170.6L-130.8 169.6L-122.8 168.3L-114.8 167.3L-106.7 167L-98.7 167.4L-90.7 167.9L-82.7 168.3L-74.7 168.3L-66.7 167.9L-58.6 167.5L-50.6 167.6L-42.6 168.4L-34.6 169.5L-26.6 170.5L-18.6 170.9L-10.5 170.6L-2.5 169.9L5.5 169.4L13.5 169.3L21.5 169.6L29.5 170L37.6 170.1L45.6 169.7L53.6 168.8L61.6 167.9L69.6 167.5L77.6 167.7L85.7 168.5L93.7 169.4L101.7 169.9L109.7 169.9L117.7 169.6L125.7 169.5L133.8 170L141.8 170.9L149.8 172L157.8 172.6L165.8 172.6L173.8 171.9L181.9 171L189.9 170.4L197.9 170.2L205.9 170.4L213.9 170.5L221.9 170.2L230 169.3L238 168.2L245.5 167.3L249.2 167.2L251.1 167.7L251.6 168.5L251.1 168.9L249.6 169.6L249.5 169.8L249.4 171.3L249.4 174.6L249.8 182L250.9 190L251.8 198L251.9 206L251 214L249.9 222L249.5 230L249.8 238L250.2 246.5L250.6 254.4L252.1 263L255.2 271.5L263.4 276.6L270.5 281.5L278.1 284.8L285.9 286.9L293.5 288.1L302 289.2L310 290.1L318 290.4L326 290.3L334 290.1L342 290.3L350 290.9L358 291.8L366 292.6L374 292.8L382 292.2L390 291.2L398 290.3L406 289.7L414 289.7L422 289.9L430 290L438 289.5L445.5 288.6L449.1 288.1L451 288L451.8 288.1L451.6 288.4L449.6 289.6L450.2 289.6L450.7 291.1L450.7 294.5L450.2 302L450.2 310L450.9 318L451.7 326L451.8 334L450.8 342L449.5 350L448.9 355L488.6 355L489.4 350L490.5 342L490.9 334L490.2 326L489.3 318L489 310L489.4 302L489.8 293.5L489.1 285.6L486.6 277.5L482.3 270L478.6 261.4L471.6 255.1L463.4 250.9L454.7 249L446.6 249L438 249.9L430 250.7L422 251L414 250.9L406 250.7L398 250.8L390 251.4L382 252.5L374 253.4L366 253.8L358 253.4L350 252.6L342 251.7L334 251.2L326 251.2L318 251.4L310 251.4L302 250.9L294.6 249.9L291.3 248.9L290.3 248L290.7 247.8L291.4 248.6L289.3 251.1L289.6 250.5L289.5 248.9L289.1 245.5L288.6 238L288.7 230L289.6 222L290.7 214L291 206L290.3 198L289.1 190L288.3 182L288.4 173.5L288.2 165.7L286.5 157.5L282.7 149.7L278.2 141.8L271.2 135.7L263.2 131.3L254.7 128.8L246.6 128.1L238 128.5L230 129.5L221.9 130.6L213.9 131.4L205.9 131.6L197.9 131.4L189.9 131.2L181.9 131.5L173.8 132.3L165.8 133.2L157.8 133.7L149.8 133.6L141.8 132.8L133.8 131.7L125.7 130.8L117.7 130.5L109.7 130.7L101.7 130.9L93.7 130.8L85.7 130.2L77.6 129.2L69.6 128.5L61.6 128.4L53.6 128.9L45.6 129.9L37.6 130.7L29.5 131L21.5 130.8L13.5 130.4L5.5 130.1L-2.5 130.4L-10.5 131.1L-18.6 131.7L-26.6 131.8L-34.6 131.3L-42.6 130.3L-50.6 129.2L-58.6 128.6L-66.7 128.6L-74.7 129.1L-82.7 129.4L-90.7 129.4L-98.7 128.9L-106.7 128.3L-114.8 128.1L-122.8 128.6L-130.8 129.6L-138.8 130.9L-146.8 131.8L-154.8 132.1L-162.9 131.9L-170.9 131.6L-178.9 131.7L-186.9 132.2L-194.9 132.9L-202.9 133.4L-211 133.2L-219 132.4L-227 131.3L-235 130.3L-243 129.9L-251.1 130.1L-259.1 130.5L-267.1 130.6L-275.1 130.3L-283.1 129.6L-291.1 129L-299.2 128.9L-307.2 129.5L-315.2 130.5L-323.2 131.4L-331.2 131.9L-339.2 131.7L-347.3 131.1L-355.3 130.6L-363.3 130.6L-371.3 130.9L-379.3 131.4L-387.3 131.5L-395.4 130.9L-403.4 129.8L-411.4 128.7L-419.4 128L-427.4 127.9L-435.4 128.4L-443.5 129L-451.5 129.2L-459.5 129L-467.5 128.6L-475.5 128.4L-483.5 128.8L-491.6 129.9L-499.6 131.2L-507.6 132.2L-515.6 132.5L-523.6 132.3L-531.6 131.8L-539.7 131.6L-547.7 131.8L-555.7 132.3L-563.7 132.7L-571.7 132.6L-579.7 131.9L-587.8 130.8L-595.8 129.8L-603.8 129.4L-611.8 129.6L-619.8 130.2L-627.8 130.7L-635.9 130.7L-643.9 130.3L-651.9 129.8L-659.9 129.7L-667.9 130.2L-675.9 131.2L-684 132.1L-692 132.6L-700 132.4Z" fill="#2c2a45"/>
<path d="M-700 572.3L-692 572.1L-684 571.4L-675.9 570.8L-667.9 570.6L-659.9 570.8L-651.9 571L-643.9 571L-635.9 570.3L-627.8 569.1L-619.8 567.9L-611.8 567.1L-603.8 567.1L-595.8 567.6L-587.7 568.1L-579.7 568.4L-571.7 568.1L-563.7 567.7L-555.7 567.5L-547.6 567.8L-539.6 568.8L-531.6 569.9L-523.6 570.7L-515.6 570.8L-507.6 570.4L-499.5 569.7L-491.5 569.3L-483.5 569.4L-475.5 569.8L-467.5 570.1L-459.4 570L-451.4 569.4L-443.4 568.4L-435.4 567.6L-427.4 567.5L-419.4 568L-411.3 568.9L-403.3 569.6L-395.3 569.9L-387.3 569.8L-379.3 569.5L-371.2 569.6L-363.2 570.3L-355.2 571.3L-347.2 572.3L-339.2 572.7L-331.1 572.4L-323.1 571.6L-315.1 570.8L-307.1 570.3L-299.1 570.3L-291.1 570.5L-283 570.5L-275 569.9L-267 568.9L-259 567.8L-251 567.1L-242.9 567.1L-234.9 567.7L-226.9 568.4L-218.9 568.9L-210.9 568.9L-202.9 568.5L-194.8 568.3L-186.8 568.5L-178.8 569.2L-170.8 570.2L-162.8 570.9L-154.7 570.9L-146.7 570.4L-138.7 569.5L-130.7 568.8L-122.7 568.6L-114.6 568.9L-106.6 569.2L-98.6 569.3L-90.6 568.8L-82.6 568L-74.6 567.3L-66.5 567.2L-58.5 567.8L-50.5 568.8L-42.5 569.8L-34.5 570.4L-26.4 570.4L-18.4 570.2L-10.4 570.2L-2.4 570.6L5.6 571.5L13.6 572.4L21.7 572.8L29.7 572.4L37.7 571.5L45.7 570.5L53.7 569.8L61.8 569.7L69.8 569.9L77.8 570L85.8 569.7L93.8 568.9L101.9 567.9L109.9 567.3L117.9 567.3L125.9 568L133.9 568.9L141.9 569.6L150 569.8L158 569.5L166.5 569.1L174.3 568.4L182.5 566.6L190.5 563L197.5 557.5L203 550.4L206.5 542.5L208.5 534.3L209.3 526.5L209.8 518L209.5 510L208.5 502L207.5 494L207.3 486L208.1 478L209.3 470L210 462L209.9 454.5L209.9 451.2L210.2 449.7L210.3 449.5L210 450L209.6 450.4L209.7 450.2L211.2 449.8L214.5 449.7L222 449.9L230 450L238 449.5L246 448.6L254 447.7L262 447.2L270 447.5L278 448.2L286 449.2L294 449.7L302 449.7L310 449.4L318 449L326 449.1L334 449.7L342 450.4L350 450.9L358 450.7L366 449.9L374 448.8L382 448L390 447.8L398 448L406 448.5L414 448.6L422 448.2L430 447.6L438 447.1L446.5 447.2L454.1 447.1L462.2 445.7L470.1 442.4L477 437L482.2 430L485.3 422.1L486.7 414.1L487.1 406.5L487.6 398L488.4 390L488.6 382L488.1 374L487.8 366L488.2 358L489.4 350L490.2 345L450.3 345L449.5 350L448.7 358L448.8 366L449.4 374L449.4 382L448.8 390L448.1 398L448.2 405.4L448.7 408.6L449.1 410L449.5 410.4L450.1 410.1L450.5 409.7L450.2 409.5L448.7 409.3L445.4 408.8L438 408.1L430 408.1L422 408.7L414 409.3L406 409.5L398 409.3L390 408.8L382 408.7L374 409.1L366 410L358 411.1L350 411.8L342 411.8L334 411.3L326 410.6L318 410.1L310 410.2L302 410.6L294 410.9L286 410.8L278 410.1L270 409.2L262 408.5L254 408.4L246 409L238 409.9L230 410.7L222 411L213.5 410.9L205.6 411.3L197.4 413.2L189.4 416.8L182.3 422.3L176.8 429.4L173.2 437.4L171.4 445.7L171 453.5L170.7 462L169.7 470L168.6 478L168.4 486L169.2 494L170.3 502L170.9 510L170.7 518L170.2 525.5L169.9 528.8L169.8 530.3L169.9 530.6L170.3 530.3L170.6 530L170.3 530L168.8 530.1L165.5 530.1L158 530.3L150 530.7L141.9 530.9L133.9 530.7L125.9 529.9L117.9 528.9L109.9 528.4L101.9 528.5L93.8 529.2L85.8 530.1L77.8 530.8L69.8 531L61.8 530.8L53.7 530.7L45.7 530.9L37.7 531.7L29.7 532.8L21.7 533.6L13.6 533.7L5.6 533.2L-2.4 532.3L-10.4 531.5L-18.4 531.1L-26.4 531.2L-34.5 531.4L-42.5 531.3L-50.5 530.6L-58.5 529.5L-66.5 528.5L-74.6 528L-82.6 528.3L-90.6 529L-98.6 529.8L-106.6 530.2L-114.6 530L-122.7 529.6L-130.7 529.5L-138.7 529.8L-146.7 530.6L-154.7 531.5L-162.8 532L-170.8 531.8L-178.8 531L-186.8 530.1L-194.8 529.5L-202.9 529.4L-210.9 529.8L-218.9 530.1L-226.9 530L-234.9 529.4L-242.9 528.6L-251 528.1L-259 528.3L-267 529.1L-275 530.2L-283 531.1L-291.1 531.6L-299.1 531.5L-307.1 531.3L-315.1 531.4L-323.1 531.9L-331.1 532.8L-339.2 533.6L-347.2 533.7L-355.2 533.1L-363.2 532.1L-371.2 531.1L-379.3 530.6L-387.3 530.6L-395.3 530.8L-403.3 530.9L-411.3 530.4L-419.4 529.6L-427.4 528.7L-435.4 528.3L-443.4 528.6L-451.4 529.5L-459.4 530.4L-467.5 531L-475.5 531L-483.5 530.5L-491.5 530.2L-499.5 530.3L-507.6 530.8L-515.6 531.5L-523.6 531.9L-531.6 531.6L-539.6 530.7L-547.6 529.6L-555.7 528.8L-563.7 528.6L-571.7 528.9L-579.7 529.3L-587.7 529.4L-595.8 529.1L-603.8 528.5L-611.8 528.1L-619.8 528.3L-627.8 529.2L-635.9 530.4L-643.9 531.5L-651.9 532.1L-659.9 532L-667.9 531.7L-675.9 531.6L-684 531.9L-692 532.6L-700 533.2Z" fill="#2c2a45"/>
<path d="M465 370L470 369.4L478 368.4L486 367.8L494 367.9L502 368.3L510 368.6L518 368.5L526 367.9L534 367.3L542 367.1L550 367.6L558 368.6L566 369.8L574 370.7L582 371L590 370.8L598 370.6L606 370.7L614 371.2L622 372L630 372.5L638 372.4L646.6 371.6L654.6 370.3L662.9 367.8L671 363.9L678.2 358.2L684 351.1L688.2 343.1L690.9 334.7L692.2 326.6L692.5 318L691.8 310L690.9 302L690.6 294L690.8 286L691 278L690.3 270L688.9 262L687.6 254L687.1 246L687.6 238L688.4 230L688.6 222L688.1 214L687.8 206L688.2 198L689.4 190L690.5 182L690.9 174.6L690.7 171.3L690.6 169.9L690.3 169.5L689.9 169.9L689.5 170.2L689.8 170.3L691.2 170.3L694.6 170.6L702 170.9L710 170.5L718 169.6L726 168.6L734 167.9L742 167.8L750 168.1L758 168.5L765.5 168.5L769 168.4L770.9 168.3L771.7 168.2L771.9 168.1L768.7 170.2L769.6 169.8L771 171L771.8 174.5L771.9 182L771.6 190L771.6 198L772.4 206L773.2 214L773.4 222L772.5 230L771.1 238L770.1 246L770.1 254L770.5 262L770.6 270L770 278L769.1 286L768.9 294L769.6 302L770.9 310L771.7 318L771.6 326L770.9 334L770.5 342L770.8 350L771.4 358L771.5 366L770.5 374L769.1 382L768.1 390L768.1 398L768.7 406L769.2 414L768.9 422L768.4 430L768.4 438L769.4 446L771 454L772.2 462L772.4 470L771.9 478L771.6 486L771.9 494L772.6 502L772.8 510L772.1 518L770.7 526.5L770.4 534.5L772 543L775.9 551.1L782.8 557.2L789.6 563L797.3 567L805.6 569.1L813.5 569.5L821.7 569L829.5 568.6L837.2 568.5L844.9 569L852.7 569.9L860.4 570.8L868.1 571.4L875.9 571.3L883.6 570.7L891.3 570L899.1 569.5L906.8 569.6L914.5 569.9L922.3 570.1L930 569.8L930 530.2L922.3 530.9L914.5 531.1L906.8 530.8L899.1 530.6L891.3 530.7L883.6 531.2L875.9 531.9L868.1 532.5L860.4 532.4L852.7 531.8L844.9 530.8L837.2 530L829.5 529.6L821.7 529.8L814.6 530.3L811.1 530.4L809.6 530.2L809.4 529.9L810.1 529.9L809.2 531.1L809.3 530.6L809.8 528.9L810.6 525.4L811.7 518L811.9 510L811.3 502L810.7 494L810.8 486L811.3 478L811.4 470L810.6 462L809 454L807.7 446L807.3 438L807.8 430L808.2 422L808 414L807.4 406L807 398L807.7 390L809 382L810.3 374L810.6 366L810 358L809.5 350L809.6 342L810.2 334L810.7 326L810.2 318L809 310L807.9 302L807.8 294L808.5 286L809.4 278L809.6 270L809.3 262L809 254L809.7 246L811 238L812.2 230L812.5 222L811.8 214L810.9 206L810.6 198L810.8 190L811 182L810.3 173.4L808.8 165.6L805.8 157.7L801.5 150.4L799.4 140.6L791.9 134.5L783.4 130.8L774.6 129.3L766.6 129.1L758 129.5L750 129.4L742 128.9L734 128.7L726 128.9L718 129.7L710 130.8L702 131.7L693.5 131.9L685.8 132.2L677.6 133.9L669.7 137.3L662.7 142.7L657.4 149.8L654.1 157.7L652.4 165.8L651.8 173.5L650.8 182L649.5 190L648.7 198L648.8 206L649.4 214L649.4 222L648.8 230L648.1 238L648.2 246L649.3 254L650.8 262L651.8 270L651.9 278L651.6 286L651.6 294L652.4 302L653.2 310L653.4 318L652.5 325.5L651.4 329L650.4 330.5L649.9 330.6L650.1 330.1L650.5 329.8L650.3 330L648.9 330.8L645.5 331.6L638 332.7L630 333.4L622 333.4L614 332.7L606 332L598 331.6L590 331.6L582 331.9L574 332L566 331.5L558 330.5L550 329.3L542 328.3L534 328L526 328.4L518 329L510 329.4L502 329.4L494 329.1L486 328.7L478 328.8L470 329.5L465 330.1Z" fill="#2c2a45"/>
<path d="M-700 167.8L-692 168.5L-684 168.6L-675.9 168L-667.9 167L-659.9 166.1L-651.9 165.7L-643.9 165.9L-635.9 166.4L-627.8 166.7L-619.8 166.5L-611.8 166L-603.8 165.4L-595.8 165.3L-587.8 165.8L-579.7 166.9L-571.7 167.9L-563.7 168.5L-555.7 168.5L-547.7 168L-539.7 167.5L-531.6 167.4L-523.6 167.8L-515.6 168.2L-507.6 168.4L-499.6 167.8L-491.6 166.7L-483.5 165.5L-475.5 164.6L-467.5 164.3L-459.5 164.5L-451.5 164.9L-443.5 165L-435.4 164.7L-427.4 164.1L-419.4 163.7L-411.4 163.9L-403.4 164.8L-395.4 166L-387.3 167L-379.3 167.4L-371.3 167.2L-363.3 166.8L-355.3 166.5L-347.3 166.7L-339.2 167.3L-331.2 167.8L-323.2 167.9L-315.2 167.3L-307.2 166.3L-299.2 165.4L-291.1 164.9L-283.1 165.2L-275.1 165.8L-267.1 166.4L-259.1 166.6L-251.1 166.3L-243 165.9L-235 165.8L-227 166.4L-219 167.4L-211 168.5L-202.9 169.2L-194.9 169.1L-186.9 168.6L-178.9 167.9L-170.9 167.5L-162.9 167.6L-154.8 167.9L-146.8 168L-138.8 167.5L-130.8 166.5L-122.8 165.2L-114.8 164.2L-106.7 163.9L-98.7 164.3L-90.7 164.8L-82.7 165.2L-74.7 165.2L-66.7 164.8L-58.6 164.4L-50.6 164.5L-42.6 165.3L-34.6 166.4L-26.6 167.4L-18.6 167.8L-10.5 167.5L-2.5 166.8L5.5 166.3L13.5 166.2L21.5 166.5L29.5 166.9L37.6 167L45.6 166.6L53.6 165.7L61.6 164.8L69.6 164.4L77.6 164.6L85.7 165.4L93.7 166.3L101.7 166.8L109.7 166.8L117.7 166.5L125.7 166.4L133.8 166.9L141.8 167.8L149.8 168.9L157.8 169.5L165.8 169.5L173.8 168.8L181.9 167.9L189.9 167.3L197.9 167.1L205.9 167.3L213.9 167.4L221.9 167.1L230 166.2L238 165.1L245.6 164.2L249.7 164.1L252.1 164.8L253.1 165.8L253.3 166.7L252.2 168L252.4 168.9L252.5 170.8L252.5 174.5L252.9 182L254 190L254.9 198L255 206L254.1 214L253 222L252.6 230L252.9 238L253.3 246.5L253.7 254L255 262L257.9 269.9L265.6 274.4L272.1 278.8L279.1 281.8L286.3 283.8L293.6 285L302 286.1L310 287L318 287.3L326 287.2L334 287L342 287.2L350 287.8L358 288.7L366 289.5L374 289.7L382 289.1L390 288.1L398 287.2L406 286.6L414 286.6L422 286.8L430 286.9L438 286.4L445.6 285.5L449.5 285L452 285L453.4 285.5L453.8 286.2L452.3 288L453.2 288.6L453.8 290.6L453.8 294.4L453.3 302L453.3 310L454 318L454.8 326L454.9 334L453.9 342L452.6 350L452 355L485.5 355L486.3 350L487.4 342L487.8 334L487.1 326L486.2 318L485.9 310L486.3 302L486.7 293.5L486 286L483.7 278.4L479.7 271.6L476.4 263.6L470 257.7L462.4 253.9L454.2 252.1L446.5 252.1L438 253L430 253.8L422 254.1L414 254L406 253.8L398 253.9L390 254.5L382 255.6L374 256.5L366 256.9L358 256.5L350 255.7L342 254.8L334 254.3L326 254.3L318 254.5L310 254.5L302 254L294.5 253L290.9 251.9L289.4 250.9L289.1 250.5L289.2 250.8L286.6 252.7L286.7 251.4L286.4 249.3L286 245.6L285.5 238L285.6 230L286.5 222L287.6 214L287.9 206L287.2 198L286 190L285.2 182L285.3 173.6L285.1 166.2L283.6 158.5L280.1 151.3L276 144L269.7 138.3L262.3 134.2L254.3 131.9L246.5 131.2L238 131.6L230 132.6L221.9 133.7L213.9 134.5L205.9 134.7L197.9 134.5L189.9 134.3L181.9 134.6L173.8 135.4L165.8 136.3L157.8 136.8L149.8 136.7L141.8 135.9L133.8 134.8L125.7 133.9L117.7 133.6L109.7 133.8L101.7 134L93.7 133.9L85.7 133.3L77.6 132.3L69.6 131.6L61.6 131.5L53.6 132L45.6 133L37.6 133.8L29.5 134.1L21.5 133.9L13.5 133.5L5.5 133.2L-2.5 133.5L-10.5 134.2L-18.6 134.8L-26.6 134.9L-34.6 134.4L-42.6 133.4L-50.6 132.3L-58.6 131.7L-66.7 131.7L-74.7 132.2L-82.7 132.5L-90.7 132.5L-98.7 132L-106.7 131.4L-114.8 131.2L-122.8 131.7L-130.8 132.7L-138.8 134L-146.8 134.9L-154.8 135.2L-162.9 135L-170.9 134.7L-178.9 134.8L-186.9 135.3L-194.9 136L-202.9 136.5L-211 136.3L-219 135.5L-227 134.4L-235 133.4L-243 133L-251.1 133.2L-259.1 133.6L-267.1 133.7L-275.1 133.4L-283.1 132.7L-291.1 132.1L-299.2 132L-307.2 132.6L-315.2 133.6L-323.2 134.5L-331.2 135L-339.2 134.8L-347.3 134.2L-355.3 133.7L-363.3 133.7L-371.3 134L-379.3 134.5L-387.3 134.6L-395.4 134L-403.4 132.9L-411.4 131.8L-419.4 131.1L-427.4 131L-435.4 131.5L-443.5 132.1L-451.5 132.3L-459.5 132.1L-467.5 131.7L-475.5 131.5L-483.5 131.9L-491.6 133L-499.6 134.3L-507.6 135.3L-515.6 135.6L-523.6 135.4L-531.6 134.9L-539.7 134.7L-547.7 134.9L-555.7 135.4L-563.7 135.8L-571.7 135.7L-579.7 135L-587.8 133.9L-595.8 132.9L-603.8 132.5L-611.8 132.7L-619.8 133.3L-627.8 133.8L-635.9 133.8L-643.9 133.4L-651.9 132.9L-659.9 132.8L-667.9 133.3L-675.9 134.3L-684 135.2L-692 135.7L-700 135.5Z" fill="#5f6078"/>
<path d="M-700 569.2L-692 569L-684 568.3L-675.9 567.7L-667.9 567.5L-659.9 567.7L-651.9 567.9L-643.9 567.9L-635.9 567.2L-627.8 566L-619.8 564.8L-611.8 564L-603.8 564L-595.8 564.5L-587.7 565L-579.7 565.3L-571.7 565L-563.7 564.6L-555.7 564.4L-547.6 564.7L-539.6 565.7L-531.6 566.8L-523.6 567.6L-515.6 567.7L-507.6 567.3L-499.5 566.6L-491.5 566.2L-483.5 566.3L-475.5 566.7L-467.5 567L-459.4 566.9L-451.4 566.3L-443.4 565.3L-435.4 564.5L-427.4 564.4L-419.4 564.9L-411.3 565.8L-403.3 566.5L-395.3 566.8L-387.3 566.7L-379.3 566.4L-371.2 566.5L-363.2 567.2L-355.2 568.2L-347.2 569.2L-339.2 569.6L-331.1 569.3L-323.1 568.5L-315.1 567.7L-307.1 567.2L-299.1 567.2L-291.1 567.4L-283 567.4L-275 566.8L-267 565.8L-259 564.7L-251 564L-242.9 564L-234.9 564.6L-226.9 565.3L-218.9 565.8L-210.9 565.8L-202.9 565.4L-194.8 565.2L-186.8 565.4L-178.8 566.1L-170.8 567.1L-162.8 567.8L-154.7 567.8L-146.7 567.3L-138.7 566.4L-130.7 565.7L-122.7 565.5L-114.6 565.8L-106.6 566.1L-98.6 566.2L-90.6 565.7L-82.6 564.9L-74.6 564.2L-66.5 564.1L-58.5 564.7L-50.5 565.7L-42.5 566.7L-34.5 567.3L-26.4 567.3L-18.4 567.1L-10.4 567.1L-2.4 567.5L5.6 568.4L13.6 569.3L21.7 569.7L29.7 569.3L37.7 568.4L45.7 567.4L53.7 566.7L61.8 566.6L69.8 566.8L77.8 566.9L85.8 566.6L93.8 565.8L101.9 564.8L109.9 564.2L117.9 564.2L125.9 564.9L133.9 565.8L141.9 566.5L150 566.7L158 566.4L166.4 566L173.9 565.4L181.5 563.6L188.9 560.4L195.3 555.3L200.3 548.8L203.6 541.5L205.4 533.9L206.2 526.4L206.7 518L206.4 510L205.4 502L204.4 494L204.2 486L205 478L206.2 470L206.9 462L206.8 454.5L206.8 450.7L207.2 448.7L207.7 447.9L207.8 447.8L208 447.7L208.8 447.3L210.7 446.8L214.5 446.6L222 446.8L230 446.9L238 446.4L246 445.5L254 444.6L262 444.1L270 444.4L278 445.1L286 446.1L294 446.6L302 446.6L310 446.3L318 445.9L326 446L334 446.6L342 447.3L350 447.8L358 447.6L366 446.8L374 445.7L382 444.9L390 444.7L398 444.9L406 445.4L414 445.5L422 445.1L430 444.5L438 444L446.4 444.1L453.7 444.1L461.2 442.7L468.5 439.7L474.8 434.8L479.5 428.4L482.4 421.1L483.7 413.6L484 406.4L484.5 398L485.3 390L485.5 382L485 374L484.7 366L485.1 358L486.3 350L487.1 345L453.4 345L452.6 350L451.8 358L451.9 366L452.5 374L452.5 382L451.9 390L451.2 398L451.3 405.5L451.7 409.1L452 411L452.2 412L452.3 412.3L452.1 412.4L451.2 412.5L449.2 412.4L445.5 411.8L438 411.2L430 411.2L422 411.8L414 412.4L406 412.6L398 412.4L390 411.9L382 411.8L374 412.2L366 413.1L358 414.2L350 414.9L342 414.9L334 414.4L326 413.7L318 413.2L310 413.3L302 413.7L294 414L286 413.9L278 413.2L270 412.3L262 411.6L254 411.5L246 412.1L238 413L230 413.8L222 414.1L213.6 414L206.1 414.4L198.4 416.1L191 419.4L184.5 424.5L179.4 431L176.1 438.4L174.5 446.1L174.1 453.6L173.8 462L172.8 470L171.7 478L171.5 486L172.3 494L173.4 502L174 510L173.8 518L173.3 525.5L173 529.2L172.7 531.2L172.6 532.2L172.5 532.5L172.2 532.7L171.3 532.9L169.3 533.1L165.5 533.2L158 533.4L150 533.8L141.9 534L133.9 533.8L125.9 533L117.9 532L109.9 531.5L101.9 531.6L93.8 532.3L85.8 533.2L77.8 533.9L69.8 534.1L61.8 533.9L53.7 533.8L45.7 534L37.7 534.8L29.7 535.9L21.7 536.7L13.6 536.8L5.6 536.3L-2.4 535.4L-10.4 534.6L-18.4 534.2L-26.4 534.3L-34.5 534.5L-42.5 534.4L-50.5 533.7L-58.5 532.6L-66.5 531.6L-74.6 531.1L-82.6 531.4L-90.6 532.1L-98.6 532.9L-106.6 533.3L-114.6 533.1L-122.7 532.7L-130.7 532.6L-138.7 532.9L-146.7 533.7L-154.7 534.6L-162.8 535.1L-170.8 534.9L-178.8 534.1L-186.8 533.2L-194.8 532.6L-202.9 532.5L-210.9 532.9L-218.9 533.2L-226.9 533.1L-234.9 532.5L-242.9 531.7L-251 531.2L-259 531.4L-267 532.2L-275 533.3L-283 534.2L-291.1 534.7L-299.1 534.6L-307.1 534.4L-315.1 534.5L-323.1 535L-331.1 535.9L-339.2 536.7L-347.2 536.8L-355.2 536.2L-363.2 535.2L-371.2 534.2L-379.3 533.7L-387.3 533.7L-395.3 533.9L-403.3 534L-411.3 533.5L-419.4 532.7L-427.4 531.8L-435.4 531.4L-443.4 531.7L-451.4 532.6L-459.4 533.5L-467.5 534.1L-475.5 534.1L-483.5 533.6L-491.5 533.3L-499.5 533.4L-507.6 533.9L-515.6 534.6L-523.6 535L-531.6 534.7L-539.6 533.8L-547.6 532.7L-555.7 531.9L-563.7 531.7L-571.7 532L-579.7 532.4L-587.7 532.5L-595.8 532.2L-603.8 531.6L-611.8 531.2L-619.8 531.4L-627.8 532.3L-635.9 533.5L-643.9 534.6L-651.9 535.2L-659.9 535.1L-667.9 534.8L-675.9 534.7L-684 535L-692 535.7L-700 536.3Z" fill="#5f6078"/>
<path d="M465 366.9L470 366.3L478 365.3L486 364.7L494 364.8L502 365.2L510 365.5L518 365.4L526 364.8L534 364.2L542 364L550 364.5L558 365.5L566 366.7L574 367.6L582 367.9L590 367.7L598 367.5L606 367.6L614 368.1L622 368.9L630 369.4L638 369.3L646.5 368.5L654.1 367.2L662 364.9L669.4 361.2L676 356L681.4 349.5L685.3 342.1L687.8 334.2L689.1 326.5L689.4 318L688.7 310L687.8 302L687.5 294L687.7 286L687.9 278L687.2 270L685.8 262L684.5 254L684 246L684.5 238L685.3 230L685.5 222L685 214L684.7 206L685.1 198L686.3 190L687.4 182L687.8 174.5L687.6 170.8L687.6 168.9L687.7 168L687.7 167.7L687.9 167.6L688.8 167.3L690.8 167.2L694.5 167.5L702 167.8L710 167.4L718 166.5L726 165.5L734 164.8L742 164.7L750 165L758 165.4L765.6 165.4L769.5 165.4L771.9 165.4L773.3 165.5L774.1 165.9L771.3 168.6L772.6 168.8L774 170.6L774.9 174.4L775 182L774.7 190L774.7 198L775.5 206L776.3 214L776.5 222L775.6 230L774.2 238L773.2 246L773.2 254L773.6 262L773.7 270L773.1 278L772.2 286L772 294L772.7 302L774 310L774.8 318L774.7 326L774 334L773.6 342L773.9 350L774.5 358L774.6 366L773.6 374L772.2 382L771.2 390L771.2 398L771.8 406L772.3 414L772 422L771.5 430L771.5 438L772.5 446L774.1 454L775.3 462L775.5 470L775 478L774.7 486L775 494L775.7 502L775.9 510L775.2 518L773.8 526.4L773.5 534L775 542L778.6 549.5L785 555L791.1 560.3L798.3 564L806 566L813.5 566.4L821.7 565.9L829.5 565.5L837.2 565.4L844.9 565.9L852.7 566.8L860.4 567.7L868.1 568.3L875.9 568.2L883.6 567.6L891.3 566.9L899.1 566.4L906.8 566.5L914.5 566.8L922.3 567L930 566.7L930 533.3L922.3 534L914.5 534.2L906.8 533.9L899.1 533.7L891.3 533.8L883.6 534.3L875.9 535L868.1 535.6L860.4 535.5L852.7 534.9L844.9 533.9L837.2 533.1L829.5 532.7L821.7 532.9L814.5 533.4L810.7 533.5L808.6 533.1L807.8 532.6L807.9 532.1L806.6 532.7L806.4 531.5L806.7 529.3L807.5 525.5L808.6 518L808.8 510L808.2 502L807.6 494L807.7 486L808.2 478L808.3 470L807.5 462L805.9 454L804.6 446L804.2 438L804.7 430L805.1 422L804.9 414L804.3 406L803.9 398L804.6 390L805.9 382L807.2 374L807.5 366L806.9 358L806.4 350L806.5 342L807.1 334L807.6 326L807.1 318L805.9 310L804.8 302L804.7 294L805.4 286L806.3 278L806.5 270L806.2 262L805.9 254L806.6 246L807.9 238L809.1 230L809.4 222L808.7 214L807.8 206L807.5 198L807.7 190L807.9 182L807.2 173.5L805.7 166.1L802.8 158.7L798.9 152L797.2 142.8L790.3 137.2L782.4 133.8L774.2 132.3L766.5 132.2L758 132.6L750 132.5L742 132L734 131.8L726 132L718 132.8L710 133.9L702 134.8L693.6 135L686.2 135.3L678.6 136.8L671.3 140L664.9 144.9L660.1 151.4L657 158.7L655.5 166.3L654.9 173.6L653.9 182L652.6 190L651.8 198L651.9 206L652.5 214L652.5 222L651.9 230L651.2 238L651.3 246L652.4 254L653.9 262L654.9 270L655 278L654.7 286L654.7 294L655.5 302L656.3 310L656.5 318L655.6 325.6L654.4 329.5L653.3 331.4L652.6 332.2L652.3 332.3L652.1 332.5L651.3 333L649.4 333.8L645.6 334.7L638 335.8L630 336.5L622 336.5L614 335.8L606 335.1L598 334.7L590 334.7L582 335L574 335.1L566 334.6L558 333.6L550 332.4L542 331.4L534 331.1L526 331.5L518 332.1L510 332.5L502 332.5L494 332.2L486 331.8L478 331.9L470 332.6L465 333.2Z" fill="#5f6078"/>
<ellipse cx="-327" cy="148.7" rx="8.7" ry="3.6" fill="#6d6c88" opacity="0.6"/>
<ellipse cx="-289.5" cy="157.4" rx="14.2" ry="3.8" fill="#6d6c88" opacity="0.6"/>
<ellipse cx="-270.7" cy="143.2" rx="14.6" ry="5.2" fill="#6d6c88" opacity="0.6"/>
<ellipse cx="-247.1" cy="139.7" rx="16.4" ry="5.3" fill="#6d6c88" opacity="0.6"/>
<ellipse cx="-226.9" cy="154.8" rx="2.2" ry="2.2" fill="#2c2a45" opacity="0.9"/>
<ellipse cx="-199.8" cy="158.6" rx="2" ry="2" fill="#2c2a45" opacity="0.9"/>
<ellipse cx="-167.4" cy="155.3" rx="10.9" ry="4.4" fill="#6d6c88" opacity="0.6"/>
<ellipse cx="-144.1" cy="160.7" rx="2.2" ry="1.3" fill="#2c2a45" opacity="0.9"/>
<ellipse cx="-116.7" cy="154" rx="2.2" ry="1.3" fill="#2c2a45" opacity="0.9"/>
<ellipse cx="-78.9" cy="157" rx="9" ry="2.5" fill="#2c2a45" opacity="0.22"/>
<ellipse cx="-55" cy="153.8" rx="10.1" ry="2.8" fill="#2c2a45" opacity="0.22"/>
<ellipse cx="-34.1" cy="144.9" rx="11.2" ry="5.8" fill="#6d6c88" opacity="0.6"/>
<ellipse cx="29.2" cy="144" rx="6.2" ry="3.1" fill="#2c2a45" opacity="0.22"/>
<ellipse cx="58.2" cy="155.5" rx="10.2" ry="2.6" fill="#2c2a45" opacity="0.22"/>
<ellipse cx="79" cy="151.2" rx="8.9" ry="3.9" fill="#2c2a45" opacity="0.22"/>
<ellipse cx="108.6" cy="153.3" rx="8.3" ry="5.1" fill="#6d6c88" opacity="0.6"/>
<ellipse cx="156.8" cy="140.8" rx="8.3" ry="3.4" fill="#6d6c88" opacity="0.6"/>
<ellipse cx="220.6" cy="147.6" rx="15.6" ry="5.6" fill="#6d6c88" opacity="0.6"/>
<ellipse cx="253.6" cy="148.9" rx="13.9" ry="3.5" fill="#6d6c88" opacity="0.6"/>
<ellipse cx="267.4" cy="200.9" rx="7.6" ry="3.1" fill="#2c2a45" opacity="0.22"/>
<ellipse cx="260.2" cy="222.1" rx="1.8" ry="2.1" fill="#85839f" opacity="0.9"/>
<ellipse cx="275.8" cy="241.2" rx="8.3" ry="4.5" fill="#6d6c88" opacity="0.6"/>
<ellipse cx="294.2" cy="264.1" rx="7.9" ry="4.2" fill="#2c2a45" opacity="0.22"/>
<ellipse cx="343" cy="277.4" rx="1.7" ry="1.6" fill="#2c2a45" opacity="0.9"/>
<ellipse cx="371.9" cy="263.7" rx="2.1" ry="1.6" fill="#2c2a45" opacity="0.9"/>
<ellipse cx="404" cy="278.5" rx="16.6" ry="4.8" fill="#6d6c88" opacity="0.6"/>
<ellipse cx="461.6" cy="263.8" rx="2.3" ry="1.6" fill="#2c2a45" opacity="0.9"/>
<ellipse cx="473.4" cy="307.9" rx="1.8" ry="1.3" fill="#85839f" opacity="0.9"/>
<ellipse cx="469.4" cy="330.9" rx="8.9" ry="4" fill="#6d6c88" opacity="0.6"/>
<ellipse cx="-286.3" cy="552" rx="14.4" ry="6.2" fill="#6d6c88" opacity="0.6"/>
<ellipse cx="-265.4" cy="550.7" rx="2.5" ry="1.6" fill="#2c2a45" opacity="0.9"/>
<ellipse cx="-238.8" cy="550" rx="16.1" ry="4.5" fill="#6d6c88" opacity="0.6"/>
<ellipse cx="-191.8" cy="557.9" rx="16.4" ry="3.8" fill="#6d6c88" opacity="0.6"/>
<ellipse cx="-169.1" cy="559" rx="9.9" ry="5.4" fill="#6d6c88" opacity="0.6"/>
<ellipse cx="-141.8" cy="551.2" rx="10.1" ry="3.5" fill="#2c2a45" opacity="0.22"/>
<ellipse cx="-117.7" cy="560.3" rx="10.2" ry="3" fill="#2c2a45" opacity="0.22"/>
<ellipse cx="-94.3" cy="542.7" rx="8.8" ry="6.1" fill="#6d6c88" opacity="0.6"/>
<ellipse cx="-72.3" cy="561" rx="13" ry="4.6" fill="#6d6c88" opacity="0.6"/>
<ellipse cx="-51.6" cy="549.8" rx="15.5" ry="5.9" fill="#6d6c88" opacity="0.6"/>
<ellipse cx="-18.9" cy="546.5" rx="2.3" ry="1.5" fill="#2c2a45" opacity="0.9"/>
<ellipse cx="11.9" cy="540.5" rx="14.5" ry="3.8" fill="#6d6c88" opacity="0.6"/>
<ellipse cx="31.4" cy="552.8" rx="8.2" ry="4.3" fill="#2c2a45" opacity="0.22"/>
<ellipse cx="61.7" cy="549.6" rx="10.5" ry="4.9" fill="#6d6c88" opacity="0.6"/>
<ellipse cx="84.3" cy="546.6" rx="9.9" ry="6.1" fill="#6d6c88" opacity="0.6"/>
<ellipse cx="114.4" cy="540.2" rx="2.3" ry="2" fill="#85839f" opacity="0.9"/>
<ellipse cx="131.8" cy="551.3" rx="9.6" ry="5.2" fill="#6d6c88" opacity="0.6"/>
<ellipse cx="180.2" cy="500" rx="2.3" ry="1.8" fill="#2c2a45" opacity="0.9"/>
<ellipse cx="192.3" cy="468.9" rx="9.8" ry="3" fill="#2c2a45" opacity="0.22"/>
<ellipse cx="198.4" cy="445.3" rx="11.3" ry="4.2" fill="#6d6c88" opacity="0.6"/>
<ellipse cx="212" cy="437" rx="14.5" ry="6.3" fill="#6d6c88" opacity="0.6"/>
<ellipse cx="233.6" cy="419.2" rx="14.9" ry="4.4" fill="#6d6c88" opacity="0.6"/>
<ellipse cx="260.7" cy="434" rx="16.1" ry="3.9" fill="#6d6c88" opacity="0.6"/>
<ellipse cx="283" cy="424.5" rx="14.7" ry="3.9" fill="#6d6c88" opacity="0.6"/>
<ellipse cx="311.3" cy="429.5" rx="8.1" ry="3.4" fill="#6d6c88" opacity="0.6"/>
<ellipse cx="360.7" cy="440.8" rx="11.1" ry="6.3" fill="#6d6c88" opacity="0.6"/>
<ellipse cx="385.3" cy="436.5" rx="6.4" ry="2.6" fill="#2c2a45" opacity="0.22"/>
<ellipse cx="412.9" cy="440.5" rx="10.4" ry="4.6" fill="#6d6c88" opacity="0.6"/>
<ellipse cx="457.1" cy="421.7" rx="1.9" ry="1.6" fill="#2c2a45" opacity="0.9"/>
<ellipse cx="461.7" cy="364.1" rx="6.5" ry="3.6" fill="#2c2a45" opacity="0.22"/>
<ellipse cx="484" cy="354.3" rx="15.9" ry="3.7" fill="#6d6c88" opacity="0.6"/>
<ellipse cx="512.9" cy="359.6" rx="16.7" ry="4.3" fill="#6d6c88" opacity="0.6"/>
<ellipse cx="540.2" cy="352.3" rx="15.3" ry="4.9" fill="#6d6c88" opacity="0.6"/>
<ellipse cx="569.7" cy="354" rx="12.2" ry="5" fill="#6d6c88" opacity="0.6"/>
<ellipse cx="597" cy="340.1" rx="2.4" ry="1.7" fill="#2c2a45" opacity="0.9"/>
<ellipse cx="628.6" cy="341.8" rx="6.8" ry="2.6" fill="#2c2a45" opacity="0.22"/>
<ellipse cx="649.6" cy="351.3" rx="16.8" ry="3" fill="#6d6c88" opacity="0.6"/>
<ellipse cx="675.3" cy="334.3" rx="8.6" ry="4.6" fill="#6d6c88" opacity="0.6"/>
<ellipse cx="666.5" cy="250.9" rx="7.9" ry="2.7" fill="#2c2a45" opacity="0.22"/>
<ellipse cx="672.2" cy="225.4" rx="3.1" ry="1.6" fill="#85839f" opacity="0.9"/>
<ellipse cx="660.7" cy="198.3" rx="2.9" ry="1.7" fill="#85839f" opacity="0.9"/>
<ellipse cx="665.6" cy="180.1" rx="11" ry="3.9" fill="#6d6c88" opacity="0.6"/>
<ellipse cx="682.8" cy="163.4" rx="2.7" ry="1.5" fill="#85839f" opacity="0.9"/>
<ellipse cx="694.2" cy="142" rx="13.6" ry="3.9" fill="#6d6c88" opacity="0.6"/>
<ellipse cx="715.6" cy="148" rx="10.8" ry="5.1" fill="#6d6c88" opacity="0.6"/>
<ellipse cx="741.5" cy="152.9" rx="8.4" ry="5.7" fill="#6d6c88" opacity="0.6"/>
<ellipse cx="768.7" cy="150.6" rx="7.9" ry="4.1" fill="#2c2a45" opacity="0.22"/>
<ellipse cx="790.8" cy="185" rx="13.1" ry="4" fill="#6d6c88" opacity="0.6"/>
<ellipse cx="793.5" cy="205.2" rx="11.5" ry="5.6" fill="#6d6c88" opacity="0.6"/>
<ellipse cx="785" cy="252.5" rx="2.5" ry="1.4" fill="#85839f" opacity="0.9"/>
<ellipse cx="780.8" cy="273.8" rx="10.5" ry="3.5" fill="#2c2a45" opacity="0.22"/>
<ellipse cx="797.6" cy="294" rx="9.7" ry="3.3" fill="#2c2a45" opacity="0.22"/>
<ellipse cx="782" cy="322.8" rx="10.8" ry="4.2" fill="#2c2a45" opacity="0.22"/>
<ellipse cx="787.8" cy="349" rx="1.8" ry="1.7" fill="#2c2a45" opacity="0.9"/>
<ellipse cx="783.8" cy="408.4" rx="12.5" ry="4.8" fill="#6d6c88" opacity="0.6"/>
<ellipse cx="781.9" cy="437.2" rx="11.9" ry="4" fill="#6d6c88" opacity="0.6"/>
<ellipse cx="799.6" cy="457.6" rx="2.1" ry="2" fill="#85839f" opacity="0.9"/>
<ellipse cx="796.5" cy="482.5" rx="7.8" ry="3.9" fill="#2c2a45" opacity="0.22"/>
<ellipse cx="785.9" cy="513.1" rx="13" ry="4" fill="#6d6c88" opacity="0.6"/>
<ellipse cx="801.3" cy="539.5" rx="14.1" ry="3.1" fill="#6d6c88" opacity="0.6"/>
<ellipse cx="835.9" cy="558.9" rx="2.2" ry="1.6" fill="#2c2a45" opacity="0.9"/>
<ellipse cx="854.9" cy="554.8" rx="15.4" ry="3.7" fill="#6d6c88" opacity="0.6"/>
<ellipse cx="874.7" cy="551.1" rx="9.2" ry="5.5" fill="#6d6c88" opacity="0.6"/>
<ellipse cx="894.7" cy="557.3" rx="16.1" ry="4.7" fill="#6d6c88" opacity="0.6"/>
<path d="M-303.8 123.4 q1.8 -7.2 3.1 -8.4 M-302.8 123.4 q3.6 -4.8 7.2 -5.5 M-304.4 123.4 q-2.9 -4.3 -6 -4.8" fill="none" stroke="#141b42" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-269.3 124.6 q1.9 -7.6 3.3 -8.9 M-268.3 124.6 q3.8 -5.1 7.6 -5.8 M-269.9 124.6 q-3 -4.6 -6.3 -5.1" fill="none" stroke="#141b42" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-224.1 178.1 q2 -8.1 3.5 -9.4 M-223.1 178.1 q4 -5.4 8.1 -6.2 M-224.7 178.1 q-3.2 -4.9 -6.7 -5.4" fill="none" stroke="#141b42" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-172.1 179.1 q1.5 -6 2.6 -7 M-171.1 179.1 q3 -4 6 -4.6 M-172.7 179.1 q-2.4 -3.6 -5 -4" fill="none" stroke="#141b42" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-125.8 176.6 q2 -8 3.5 -9.4 M-124.8 176.6 q4 -5.4 8 -6.2 M-126.4 176.6 q-3.2 -4.8 -6.7 -5.4" fill="none" stroke="#141b42" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-93.6 124 q1.4 -5.6 2.4 -6.6 M-92.6 124 q2.8 -3.7 5.6 -4.3 M-94.2 124 q-2.2 -3.4 -4.7 -3.7" fill="none" stroke="#141b42" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-42.6 124.9 q1.4 -5.6 2.4 -6.5 M-41.6 124.9 q2.8 -3.7 5.6 -4.3 M-43.2 124.9 q-2.2 -3.4 -4.7 -3.7" fill="none" stroke="#141b42" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-2 178.5 q1.6 -6.3 2.7 -7.3 M-1 178.5 q3.1 -4.2 6.3 -4.8 M-2.6 178.5 q-2.5 -3.8 -5.2 -4.2" fill="none" stroke="#141b42" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M40.6 123.8 q1.5 -5.9 2.5 -6.9 M41.6 123.8 q2.9 -3.9 5.9 -4.5 M40 123.8 q-2.4 -3.5 -4.9 -3.9" fill="none" stroke="#141b42" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M82.2 178.1 q1.9 -7.8 3.4 -9.1 M83.2 178.1 q3.9 -5.2 7.8 -6 M81.6 178.1 q-3.1 -4.7 -6.5 -5.2" fill="none" stroke="#141b42" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M125.5 123.9 q1.8 -7.4 3.2 -8.6 M126.5 123.9 q3.7 -4.9 7.4 -5.7 M124.9 123.9 q-2.9 -4.4 -6.1 -4.9" fill="none" stroke="#141b42" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M166.4 179.3 q1.8 -7.2 3.1 -8.4 M167.4 179.3 q3.6 -4.8 7.2 -5.5 M165.8 179.3 q-2.9 -4.3 -6 -4.8" fill="none" stroke="#141b42" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M211.6 123.5 q2.1 -8.3 3.6 -9.7 M212.6 123.5 q4.2 -5.6 8.3 -6.4 M211 123.5 q-3.3 -5 -7 -5.6" fill="none" stroke="#141b42" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M246.8 178.7 q1.4 -5.7 2.5 -6.6 M247.8 178.7 q2.8 -3.8 5.7 -4.4 M246.2 178.7 q-2.3 -3.4 -4.7 -3.8" fill="none" stroke="#141b42" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M298.4 201.2 q1.9 -7.6 3.3 -8.9 M299.4 201.2 q3.8 -5.1 7.6 -5.8 M297.8 201.2 q-3 -4.6 -6.3 -5.1" fill="none" stroke="#141b42" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M296.3 248.4 q1.9 -7.5 3.2 -8.7 M297.3 248.4 q3.7 -5 7.5 -5.7 M295.7 248.4 q-3 -4.5 -6.2 -5" fill="none" stroke="#141b42" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M317.2 299.3 q1.9 -7.5 3.2 -8.7 M318.2 299.3 q3.7 -5 7.5 -5.7 M316.6 299.3 q-3 -4.5 -6.2 -5" fill="none" stroke="#141b42" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M367 298.8 q1.6 -6.4 2.8 -7.4 M368 298.8 q3.2 -4.2 6.4 -4.9 M366.4 298.8 q-2.5 -3.8 -5.3 -4.2" fill="none" stroke="#141b42" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M414.4 245.3 q1.8 -7.2 3.1 -8.3 M415.4 245.3 q3.6 -4.8 7.2 -5.5 M413.8 245.3 q-2.9 -4.3 -6 -4.8" fill="none" stroke="#141b42" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M445.7 297.4 q1.6 -6.3 2.7 -7.3 M446.7 297.4 q3.1 -4.2 6.3 -4.8 M445.1 297.4 q-2.5 -3.8 -5.2 -4.2" fill="none" stroke="#141b42" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M442 307.9 q1.9 -7.5 3.2 -8.7 M443 307.9 q3.7 -5 7.5 -5.7 M441.4 307.9 q-3 -4.5 -6.2 -5" fill="none" stroke="#141b42" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-305.9 525.5 q1.7 -6.8 2.9 -7.9 M-304.9 525.5 q3.4 -4.5 6.8 -5.2 M-306.5 525.5 q-2.7 -4.1 -5.7 -4.5" fill="none" stroke="#161d48" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-277.2 576.8 q1.5 -5.9 2.6 -6.9 M-276.2 576.8 q3 -4 5.9 -4.5 M-277.8 576.8 q-2.4 -3.6 -4.9 -4" fill="none" stroke="#161d48" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-245.4 579 q1.5 -5.8 2.5 -6.8 M-244.4 579 q2.9 -3.9 5.8 -4.5 M-246 579 q-2.3 -3.5 -4.9 -3.9" fill="none" stroke="#161d48" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-193.8 523 q1.6 -6.5 2.8 -7.6 M-192.8 523 q3.3 -4.4 6.5 -5 M-194.4 523 q-2.6 -3.9 -5.4 -4.4" fill="none" stroke="#161d48" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-139.3 522.6 q2 -7.9 3.4 -9.2 M-138.3 522.6 q3.9 -5.3 7.9 -6 M-139.9 522.6 q-3.2 -4.7 -6.6 -5.3" fill="none" stroke="#161d48" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-98.8 579.3 q2.1 -8.2 3.6 -9.6 M-97.8 579.3 q4.1 -5.5 8.2 -6.3 M-99.4 579.3 q-3.3 -4.9 -6.9 -5.5" fill="none" stroke="#161d48" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-70.3 577.5 q2 -8.1 3.5 -9.5 M-69.3 577.5 q4.1 -5.4 8.1 -6.2 M-70.9 577.5 q-3.2 -4.9 -6.8 -5.4" fill="none" stroke="#161d48" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-31.3 579 q1.9 -7.6 3.3 -8.9 M-30.3 579 q3.8 -5.1 7.6 -5.8 M-31.9 579 q-3 -4.6 -6.3 -5.1" fill="none" stroke="#161d48" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M11.3 525.3 q1.4 -5.4 2.3 -6.3 M12.3 525.3 q2.7 -3.6 5.4 -4.2 M10.7 525.3 q-2.2 -3.3 -4.5 -3.6" fill="none" stroke="#161d48" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M65.6 522.8 q2 -7.9 3.4 -9.2 M66.6 522.8 q3.9 -5.3 7.9 -6 M65 522.8 q-3.2 -4.7 -6.6 -5.3" fill="none" stroke="#161d48" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M118.1 522.9 q1.6 -6.5 2.8 -7.5 M119.1 522.9 q3.2 -4.3 6.5 -5 M117.5 522.9 q-2.6 -3.9 -5.4 -4.3" fill="none" stroke="#161d48" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M158 525 q1.6 -6.6 2.9 -7.7 M159 525 q3.3 -4.4 6.6 -5.1 M157.4 525 q-2.6 -4 -5.5 -4.4" fill="none" stroke="#161d48" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M161.6 529.1 q1.4 -5.5 2.4 -6.4 M162.6 529.1 q2.8 -3.7 5.5 -4.2 M161 529.1 q-2.2 -3.3 -4.6 -3.7" fill="none" stroke="#161d48" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M217.7 489.7 q1.7 -6.6 2.9 -7.7 M218.7 489.7 q3.3 -4.4 6.6 -5.1 M217.1 489.7 q-2.6 -4 -5.5 -4.4" fill="none" stroke="#161d48" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M168 433.2 q1.6 -6.3 2.7 -7.3 M169 433.2 q3.1 -4.2 6.3 -4.8 M167.4 433.2 q-2.5 -3.8 -5.2 -4.2" fill="none" stroke="#161d48" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M232.2 459.2 q1.4 -5.7 2.5 -6.7 M233.2 459.2 q2.9 -3.8 5.7 -4.4 M231.6 459.2 q-2.3 -3.4 -4.8 -3.8" fill="none" stroke="#161d48" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M274.7 405.4 q1.4 -5.8 2.5 -6.8 M275.7 405.4 q2.9 -3.9 5.8 -4.4 M274.1 405.4 q-2.3 -3.5 -4.8 -3.9" fill="none" stroke="#141b42" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M305.8 402.7 q1.7 -6.8 2.9 -7.9 M306.8 402.7 q3.4 -4.5 6.8 -5.2 M305.2 402.7 q-2.7 -4.1 -5.7 -4.5" fill="none" stroke="#141b42" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M337.2 457.2 q1.9 -7.7 3.4 -9 M338.2 457.2 q3.9 -5.2 7.7 -5.9 M336.6 457.2 q-3.1 -4.6 -6.4 -5.2" fill="none" stroke="#161d48" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M391.7 459.2 q1.8 -7.2 3.1 -8.4 M392.7 459.2 q3.6 -4.8 7.2 -5.5 M391.1 459.2 q-2.9 -4.3 -6 -4.8" fill="none" stroke="#161d48" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M421.6 457.1 q1.8 -7.3 3.2 -8.5 M422.6 457.1 q3.6 -4.9 7.3 -5.6 M421 457.1 q-2.9 -4.4 -6.1 -4.9" fill="none" stroke="#161d48" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M444.9 406 q1.8 -7.2 3.1 -8.4 M445.9 406 q3.6 -4.8 7.2 -5.6 M444.3 406 q-2.9 -4.3 -6 -4.8" fill="none" stroke="#161d48" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M496.5 372.4 q2.1 -8.3 3.6 -9.7 M497.5 372.4 q4.2 -5.6 8.3 -6.4 M495.9 372.4 q-3.3 -5 -7 -5.6" fill="none" stroke="#161d48" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M490 378.8 q1.4 -5.5 2.4 -6.5 M491 378.8 q2.8 -3.7 5.5 -4.3 M489.4 378.8 q-2.2 -3.3 -4.6 -3.7" fill="none" stroke="#161d48" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M533.9 378.5 q1.6 -6.3 2.7 -7.4 M534.9 378.5 q3.2 -4.2 6.3 -4.8 M533.3 378.5 q-2.5 -3.8 -5.3 -4.2" fill="none" stroke="#161d48" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M582 378 q2 -8.2 3.5 -9.5 M583 378 q4.1 -5.5 8.2 -6.3 M581.4 378 q-3.3 -4.9 -6.8 -5.5" fill="none" stroke="#161d48" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M631.3 377.1 q2 -8.2 3.6 -9.6 M632.3 377.1 q4.1 -5.5 8.2 -6.3 M630.7 377.1 q-3.3 -4.9 -6.8 -5.5" fill="none" stroke="#161d48" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M644.2 328.3 q1.5 -5.9 2.6 -6.9 M645.2 328.3 q3 -3.9 5.9 -4.5 M643.6 328.3 q-2.4 -3.5 -4.9 -3.9" fill="none" stroke="#141b42" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M698.2 285.2 q1.9 -7.6 3.3 -8.9 M699.2 285.2 q3.8 -5.1 7.6 -5.8 M697.6 285.2 q-3.1 -4.6 -6.4 -5.1" fill="none" stroke="#141b42" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M698.2 235.2 q1.9 -7.6 3.3 -8.9 M699.2 235.2 q3.8 -5.1 7.6 -5.8 M697.6 235.2 q-3 -4.6 -6.3 -5.1" fill="none" stroke="#141b42" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M695.6 182.2 q1.6 -6.5 2.8 -7.6 M696.6 182.2 q3.2 -4.3 6.5 -5 M695 182.2 q-2.6 -3.9 -5.4 -4.3" fill="none" stroke="#141b42" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M691.4 124.9 q2.1 -8.4 3.6 -9.8 M692.4 124.9 q4.2 -5.6 8.4 -6.4 M690.8 124.9 q-3.4 -5 -7 -5.6" fill="none" stroke="#141b42" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M729 123.5 q1.9 -7.6 3.3 -8.9 M730 123.5 q3.8 -5.1 7.6 -5.8 M728.4 123.5 q-3 -4.6 -6.4 -5.1" fill="none" stroke="#141b42" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M756.9 123.9 q1.7 -6.8 2.9 -7.9 M757.9 123.9 q3.4 -4.5 6.8 -5.2 M756.3 123.9 q-2.7 -4.1 -5.6 -4.5" fill="none" stroke="#141b42" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M813.3 152 q1.9 -7.5 3.3 -8.8 M814.3 152 q3.8 -5 7.5 -5.8 M812.7 152 q-3 -4.5 -6.3 -5" fill="none" stroke="#141b42" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M816.1 216.3 q1.6 -6.5 2.8 -7.6 M817.1 216.3 q3.3 -4.3 6.5 -5 M815.5 216.3 q-2.6 -3.9 -5.4 -4.3" fill="none" stroke="#141b42" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M762.5 243.2 q1.9 -7.8 3.4 -9.1 M763.5 243.2 q3.9 -5.2 7.8 -6 M761.9 243.2 q-3.1 -4.7 -6.5 -5.2" fill="none" stroke="#141b42" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M816.5 269.7 q1.8 -7.2 3.1 -8.4 M817.5 269.7 q3.6 -4.8 7.2 -5.5 M815.9 269.7 q-2.9 -4.3 -6 -4.8" fill="none" stroke="#141b42" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M818.3 325.4 q1.6 -6.5 2.8 -7.6 M819.3 325.4 q3.2 -4.3 6.5 -5 M817.7 325.4 q-2.6 -3.9 -5.4 -4.3" fill="none" stroke="#141b42" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M763.6 375.4 q1.4 -5.5 2.4 -6.4 M764.6 375.4 q2.8 -3.7 5.5 -4.2 M763 375.4 q-2.2 -3.3 -4.6 -3.7" fill="none" stroke="#141b42" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M762.3 417.5 q2 -8 3.5 -9.4 M763.3 417.5 q4 -5.4 8 -6.2 M761.7 417.5 q-3.2 -4.8 -6.7 -5.4" fill="none" stroke="#161d48" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M817 462.5 q1.6 -6.3 2.7 -7.3 M818 462.5 q3.1 -4.2 6.3 -4.8 M816.4 462.5 q-2.5 -3.8 -5.2 -4.2" fill="none" stroke="#161d48" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M816.5 494.5 q1.6 -6.5 2.8 -7.6 M817.5 494.5 q3.3 -4.4 6.5 -5 M815.9 494.5 q-2.6 -3.9 -5.4 -4.4" fill="none" stroke="#161d48" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M781.4 567.3 q1.6 -6.6 2.9 -7.7 M782.4 567.3 q3.3 -4.4 6.6 -5.1 M780.8 567.3 q-2.6 -4 -5.5 -4.4" fill="none" stroke="#161d48" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M832.9 576.7 q1.9 -7.6 3.3 -8.8 M833.9 576.7 q3.8 -5 7.6 -5.8 M832.3 576.7 q-3 -4.5 -6.3 -5" fill="none" stroke="#161d48" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M873.7 523.9 q1.8 -7.4 3.2 -8.6 M874.7 523.9 q3.7 -4.9 7.4 -5.6 M873.1 523.9 q-2.9 -4.4 -6.1 -4.9" fill="none" stroke="#161d48" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M53.7 149.7 Q59.2 144.3 64.7 144.4 M53.7 149.7 Q60 148.5 67.4 147.1 M53.7 149.7 Q60.8 152.7 65.9 150.7" fill="none" stroke="#2c2a45" stroke-width="1.9332030283799393" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<ellipse cx="52.6" cy="149.9" rx="3.4" ry="2.6" fill="#2c2a45" opacity="0.6"/>
<path d="M94.1 141.4 Q101.4 137.9 106.8 139.7 M94.1 141.4 Q100.8 142.3 108.6 143.3 M94.1 141.4 Q100.2 146.8 105.9 146.4" fill="none" stroke="#2c2a45" stroke-width="2.017416823846288" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<ellipse cx="93" cy="141.3" rx="3.6" ry="2.7" fill="#2c2a45" opacity="0.6"/>
<path d="M139.1 142 Q145.2 136.6 150.9 137 M139.1 142 Q145.8 141.1 153.6 140.1 M139.1 142 Q146.4 145.6 151.8 143.8" fill="none" stroke="#2c2a45" stroke-width="2.0291531547135673" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<ellipse cx="138" cy="142.1" rx="3.6" ry="2.7" fill="#2c2a45" opacity="0.6"/>
<path d="M181.9 149.5 Q188.3 145.9 193.2 147.3 M181.9 149.5 Q188 149.9 195 150.5 M181.9 149.5 Q187.6 153.9 192.7 153.3" fill="none" stroke="#2c2a45" stroke-width="1.8099498748476617" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<ellipse cx="180.9" cy="149.4" rx="3.2" ry="2.4" fill="#2c2a45" opacity="0.6"/>
<path d="M216.8 143.6 Q222 138.6 227.1 138.8 M216.8 143.6 Q222.7 142.6 229.6 141.4 M216.8 143.6 Q223.4 146.6 228.2 144.7" fill="none" stroke="#2c2a45" stroke-width="1.8074627219396642" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<ellipse cx="215.8" cy="143.8" rx="3.2" ry="2.4" fill="#2c2a45" opacity="0.6"/>
<path d="M251.7 159.8 Q258.7 159.1 262.5 162.2 M251.7 159.8 Q256.8 162.5 262.9 165.7 M251.7 159.8 Q255 166 259.8 167.4" fill="none" stroke="#2c2a45" stroke-width="1.7497114514163696" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<ellipse cx="250.8" cy="159.3" rx="3.1" ry="2.3" fill="#2c2a45" opacity="0.6"/>
<path d="M276.6 184.7 Q281.1 189.9 280.7 194.8 M276.6 184.7 Q277.3 190.4 278.1 197 M276.6 184.7 Q273.5 190.8 275 195.5" fill="none" stroke="#2c2a45" stroke-width="1.7181029131799006" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<ellipse cx="276.5" cy="183.8" rx="3.1" ry="2.3" fill="#2c2a45" opacity="0.6"/>
<path d="M263.7 218.4 Q267.8 224.5 266.7 229.6 M263.7 218.4 Q263.7 224.5 263.6 231.6 M263.7 218.4 Q259.6 224.5 260.6 229.6" fill="none" stroke="#2c2a45" stroke-width="1.8342162726377136" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<ellipse cx="263.7" cy="217.4" rx="3.3" ry="2.4" fill="#2c2a45" opacity="0.6"/>
<path d="M274.3 258.5 Q281.9 258.3 285.7 262 M274.3 258.5 Q279.6 261.9 285.8 265.8 M274.3 258.5 Q277.4 265.4 282.4 267.3" fill="none" stroke="#2c2a45" stroke-width="1.8890940762986428" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<ellipse cx="273.4" cy="257.9" rx="3.4" ry="2.5" fill="#2c2a45" opacity="0.6"/>
<ellipse cx="-20" cy="558" rx="11" ry="7.5" fill="#2c2a45" opacity="0.45"/>
<ellipse cx="-20" cy="557" rx="7.5" ry="4.6" fill="#8a7a68" opacity="0.6"/>
<circle cx="-17.8" cy="551" r="1.8" fill="#2c2a45" opacity="0.6"/>
<circle cx="-12.8" cy="551" r="1.8" fill="#2c2a45" opacity="0.6"/>
<circle cx="-7.8" cy="551" r="1.8" fill="#2c2a45" opacity="0.6"/>
<ellipse cx="54.8" cy="558" rx="11" ry="7.5" fill="#2c2a45" opacity="0.45"/>
<ellipse cx="54.8" cy="557" rx="7.5" ry="4.6" fill="#8a7a68" opacity="0.6"/>
<circle cx="57" cy="551" r="1.8" fill="#2c2a45" opacity="0.6"/>
<circle cx="62" cy="551" r="1.8" fill="#2c2a45" opacity="0.6"/>
<circle cx="67" cy="551" r="1.8" fill="#2c2a45" opacity="0.6"/>
<ellipse cx="124.8" cy="558" rx="11" ry="7.5" fill="#2c2a45" opacity="0.45"/>
<ellipse cx="124.8" cy="557" rx="7.5" ry="4.6" fill="#8a7a68" opacity="0.6"/>
<circle cx="127" cy="551" r="1.8" fill="#2c2a45" opacity="0.6"/>
<circle cx="132" cy="551" r="1.8" fill="#2c2a45" opacity="0.6"/>
<circle cx="137" cy="551" r="1.8" fill="#2c2a45" opacity="0.6"/>
<ellipse cx="197.1" cy="534.6" rx="11" ry="7.5" fill="#2c2a45" opacity="0.45"/>
<ellipse cx="197.1" cy="533.6" rx="7.5" ry="4.6" fill="#8a7a68" opacity="0.6"/>
<circle cx="193.8" cy="527.6" r="1.8" fill="#2c2a45" opacity="0.6"/>
<circle cx="198.8" cy="527.6" r="1.8" fill="#2c2a45" opacity="0.6"/>
<circle cx="203.8" cy="527.6" r="1.8" fill="#2c2a45" opacity="0.6"/>
<ellipse cx="198" cy="460.3" rx="11" ry="7.5" fill="#2c2a45" opacity="0.45"/>
<ellipse cx="198" cy="459.3" rx="7.5" ry="4.6" fill="#8a7a68" opacity="0.6"/>
<circle cx="193" cy="453.3" r="1.8" fill="#2c2a45" opacity="0.6"/>
<circle cx="198" cy="453.3" r="1.8" fill="#2c2a45" opacity="0.6"/>
<circle cx="203" cy="453.3" r="1.8" fill="#2c2a45" opacity="0.6"/>
<path d="M579.1 596.4 Q585.1 595.3 587.5 601 Q581.4 602 579.1 596.4 Z" fill="#52296a" stroke="rgba(43,26,16,.55)" stroke-width="0.9" stroke-linejoin="round"/>
<circle cx="7.9" cy="-100.5" r="2.1" fill="#8d98d0" opacity="0.55"/>
<path d="M170.3 337 l2 -6 M174.3 338 l-1 -5 M178.3 337 l2 -5" fill="none" stroke="#141b42" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M474.8 91.8 Q471.4 88.3 474 84.2 Q477.4 87.7 474.8 91.8 Z" fill="#52296a" stroke="rgba(43,26,16,.55)" stroke-width="0.9" stroke-linejoin="round"/>
<circle cx="180" cy="-107.5" r="1.6" fill="#8d98d0" opacity="0.55"/>
<path d="M171.3 591.3 q1.3 -5.2 2.2 -6 M172.3 591.3 q2.6 -3.4 5.2 -4 M170.7 591.3 q-2.1 -3.1 -4.3 -3.4" fill="none" stroke="#161d48" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M651.4 398.8 q1.5 -5.9 2.6 -6.9 M652.4 398.8 q3 -3.9 5.9 -4.5 M650.8 398.8 q-2.4 -3.5 -4.9 -3.9" fill="none" stroke="#161d48" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="222" cy="674.8" r="1.9" fill="#c4ad5e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="222" cy="674.8" r="0.6" fill="#a7aed2"/>
<path d="M313.7 120.6 Q319.5 116.5 324.8 121.2 Q319 125.4 313.7 120.6 Z" fill="#6a3d86" stroke="rgba(43,26,16,.55)" stroke-width="0.9" stroke-linejoin="round"/>
<path d="M273.8 -41.3 q1.8 -7 3 -8.2 M274.8 -41.3 q3.5 -4.7 7 -5.4 M273.2 -41.3 q-2.8 -4.2 -5.9 -4.7" fill="none" stroke="#141b42" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M505.7 302.4 q1.6 -6.5 2.8 -7.6 M506.7 302.4 q3.2 -4.3 6.5 -5 M505.1 302.4 q-2.6 -3.9 -5.4 -4.3" fill="none" stroke="#141b42" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="637.5" cy="628.3" rx="4" ry="2.4" fill="#4a4d70" stroke="rgba(43,26,16,.5)" stroke-width="0.9"/>
<circle cx="968.3" cy="672.9" r="1.2" fill="#8d98d0" opacity="0.55"/>
<circle cx="1275.8" cy="389.3" r="2" fill="#8d98d0" opacity="0.55"/>
<path d="M1141.7 714.5 q1.3 -5.3 2.3 -6.2 M1142.7 714.5 q2.7 -3.5 5.3 -4.1 M1141.1 714.5 q-2.1 -3.2 -4.4 -3.5" fill="none" stroke="#161d48" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M84.7 242.1 q1.7 -6.9 3 -8 M85.7 242.1 q3.4 -4.6 6.9 -5.3 M84.1 242.1 q-2.7 -4.1 -5.7 -4.6" fill="none" stroke="#141b42" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="977.4" cy="-30.6" r="1.9" fill="#3e284a" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="977.4" cy="-30.6" r="0.6" fill="#a7aed2"/>
<circle cx="654.5" cy="576.5" r="1.9" fill="#8d98d0" opacity="0.55"/>
<path d="M1068.9 -96.5 Q1066.1 -101.1 1069.8 -104.8 Q1072.7 -100.3 1068.9 -96.5 Z" fill="#8a5fa6" stroke="rgba(43,26,16,.55)" stroke-width="0.9" stroke-linejoin="round"/>
<path d="M366.4 233.4 q1.3 -5.4 2.3 -6.3 M367.4 233.4 q2.7 -3.6 5.4 -4.1 M365.8 233.4 q-2.1 -3.2 -4.5 -3.6" fill="none" stroke="#141b42" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="1168.2" cy="-82" r="1.9" fill="#3e284a" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="1168.2" cy="-82" r="0.6" fill="#a7aed2"/>
<path d="M500.1 79.2 Q502.9 74.5 508.1 76.2 Q505.3 80.9 500.1 79.2 Z" fill="#52296a" stroke="rgba(43,26,16,.55)" stroke-width="0.9" stroke-linejoin="round"/>
<path d="M271.8 -37.9 q1.7 -6.7 2.9 -7.8 M272.8 -37.9 q3.3 -4.5 6.7 -5.1 M271.2 -37.9 q-2.7 -4 -5.6 -4.5" fill="none" stroke="#141b42" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="728.2" cy="182.5" r="2" fill="#8d98d0" opacity="0.55"/>
<path d="M139.3 475.2 q1.3 -5.2 2.3 -6.1 M140.3 475.2 q2.6 -3.5 5.2 -4 M138.7 475.2 q-2.1 -3.1 -4.3 -3.5" fill="none" stroke="#161d48" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="1104.9" cy="187.3" r="1.7" fill="#8d98d0" opacity="0.55"/>
<path d="M911.7 695.8 Q915.8 699.5 913.1 704.3 Q909 700.6 911.7 695.8 Z" fill="#8a5fa6" stroke="rgba(43,26,16,.55)" stroke-width="0.9" stroke-linejoin="round"/>
<circle cx="776.3" cy="-106.6" r="1.3" fill="#8d98d0" opacity="0.55"/>
<path d="M302.6 517.4 Q306.3 511.7 312.6 514.1 Q308.9 519.7 302.6 517.4 Z" fill="#6a3d86" stroke="rgba(43,26,16,.55)" stroke-width="0.9" stroke-linejoin="round"/>
<ellipse cx="863.5" cy="387" rx="3.9" ry="2.6" fill="#4a4d70" stroke="rgba(43,26,16,.5)" stroke-width="0.9"/>
<ellipse cx="247.4" cy="102.9" rx="3" ry="2.3" fill="#5d6088" stroke="rgba(43,26,16,.5)" stroke-width="0.9"/>
<path d="M721.9 315.1 q1.7 -6.8 3 -7.9 M722.9 315.1 q3.4 -4.5 6.8 -5.2 M721.3 315.1 q-2.7 -4.1 -5.7 -4.5" fill="none" stroke="#141b42" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-268.5 -35.7 q1.8 -7.4 3.2 -8.6 M-267.5 -35.7 q3.7 -4.9 7.4 -5.6 M-269.1 -35.7 q-2.9 -4.4 -6.1 -4.9" fill="none" stroke="#141b42" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M209.6 -139.3 q1.8 -7.2 3.1 -8.4 M210.6 -139.3 q3.6 -4.8 7.2 -5.5 M209 -139.3 q-2.9 -4.3 -6 -4.8" fill="none" stroke="#141b42" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M865.5 533.5 Q865.5 527.5 871.3 526.2 Q871.3 532.2 865.5 533.5 Z" fill="#6a3d86" stroke="rgba(43,26,16,.55)" stroke-width="0.9" stroke-linejoin="round"/>
<circle cx="634.6" cy="424.7" r="1.6" fill="#8d98d0" opacity="0.55"/>
<path d="M951.1 492 q1.9 -7.7 3.3 -9 M952.1 492 q3.8 -5.1 7.7 -5.9 M950.5 492 q-3.1 -4.6 -6.4 -5.1" fill="none" stroke="#161d48" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="454.5" cy="603.9" rx="3.1" ry="2.7" fill="#5d6088" stroke="rgba(43,26,16,.5)" stroke-width="0.9"/>
<path d="M521.1 158.4 Q525.7 158.1 527.1 162.6 Q522.4 162.9 521.1 158.4 Z" fill="#6a3d86" stroke="rgba(43,26,16,.55)" stroke-width="0.9" stroke-linejoin="round"/>
<path d="M668.9 79.1 q1.7 -6.8 2.9 -7.9 M669.9 79.1 q3.4 -4.5 6.8 -5.2 M668.3 79.1 q-2.7 -4.1 -5.6 -4.5" fill="none" stroke="#141b42" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="1228.8" cy="483.6" r="1.5" fill="#8d98d0" opacity="0.55"/>
<ellipse cx="717.6" cy="219.5" rx="3.6" ry="2.6" fill="#5d6088" stroke="rgba(43,26,16,.5)" stroke-width="0.9"/>
<path d="M688.1 -51.9 Q689.9 -46.1 684.6 -43.1 Q682.9 -48.9 688.1 -51.9 Z" fill="#8a5fa6" stroke="rgba(43,26,16,.55)" stroke-width="0.9" stroke-linejoin="round"/>
<path d="M123.9 91.5 q1.5 -5.8 2.5 -6.8 M124.9 91.5 q2.9 -3.9 5.8 -4.5 M123.3 91.5 q-2.3 -3.5 -4.8 -3.9" fill="none" stroke="#141b42" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M998.9 635.9 q1.5 -6.1 2.7 -7.1 M999.9 635.9 q3.1 -4.1 6.1 -4.7 M998.3 635.9 q-2.4 -3.7 -5.1 -4.1" fill="none" stroke="#161d48" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M322.8 204.6 Q319.2 201.2 321.7 197 Q325.3 200.3 322.8 204.6 Z" fill="#6a3d86" stroke="rgba(43,26,16,.55)" stroke-width="0.9" stroke-linejoin="round"/>
<path d="M238.3 -47.1 q1.5 -6 2.6 -7 M239.3 -47.1 q3 -4 6 -4.6 M237.7 -47.1 q-2.4 -3.6 -5 -4" fill="none" stroke="#141b42" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="392.8" cy="622.5" r="1.3" fill="#8d98d0" opacity="0.55"/>
<circle cx="249.5" cy="468.5" r="1.9" fill="#3e284a" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="249.5" cy="468.5" r="0.6" fill="#a7aed2"/>
<path d="M551.1 709.8 q1.3 -5 2.2 -5.9 M552.1 709.8 q2.5 -3.4 5 -3.9 M550.5 709.8 q-2 -3 -4.2 -3.4" fill="none" stroke="#161d48" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M135.9 285.8 Q131.6 279.9 136.4 274.3 Q140.8 280.3 135.9 285.8 Z" fill="#52296a" stroke="rgba(43,26,16,.55)" stroke-width="0.9" stroke-linejoin="round"/>
<path d="M263.1 93.5 q1.8 -7.2 3.1 -8.5 M264.1 93.5 q3.6 -4.8 7.2 -5.6 M262.5 93.5 q-2.9 -4.3 -6 -4.8" fill="none" stroke="#141b42" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="855.8" cy="381" r="1.7" fill="#8d98d0" opacity="0.55"/>
<path d="M756.9 -138.3 q1.5 -6.1 2.6 -7.1 M757.9 -138.3 q3 -4.1 6.1 -4.7 M756.3 -138.3 q-2.4 -3.6 -5.1 -4.1" fill="none" stroke="#141b42" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M711.6 186.8 l2 -6 M715.6 187.8 l-1 -5 M719.6 186.8 l2 -5" fill="none" stroke="#141b42" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<circle cx="560.8" cy="426.6" r="1.9" fill="#3e284a" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="560.8" cy="426.6" r="0.6" fill="#a7aed2"/>
<path d="M568.8 12.4 q1.6 -6.4 2.8 -7.5 M569.8 12.4 q3.2 -4.3 6.4 -4.9 M568.2 12.4 q-2.6 -3.9 -5.3 -4.3" fill="none" stroke="#141b42" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="890.5" cy="429.2" r="1.9" fill="#3e284a" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="890.5" cy="429.2" r="0.6" fill="#a7aed2"/>
<path d="M-145 -121.2 l2 -6 M-141 -120.2 l-1 -5 M-137 -121.2 l2 -5" fill="none" stroke="#141b42" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M126 265.6 q1.6 -6.2 2.7 -7.3 M127 265.6 q3.1 -4.2 6.2 -4.8 M125.4 265.6 q-2.5 -3.7 -5.2 -4.2" fill="none" stroke="#141b42" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="173.8" cy="-92" rx="4.1" ry="1.9" fill="#5d6088" stroke="rgba(43,26,16,.5)" stroke-width="0.9"/>
<path d="M736.7 189.2 l2 -6 M740.7 190.2 l-1 -5 M744.7 189.2 l2 -5" fill="none" stroke="#141b42" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M661 452.2 Q667.9 451.1 670.4 457.6 Q663.6 458.6 661 452.2 Z" fill="#6a3d86" stroke="rgba(43,26,16,.55)" stroke-width="0.9" stroke-linejoin="round"/>
<path d="M1065.7 5.8 q1.7 -6.8 2.9 -7.9 M1066.7 5.8 q3.4 -4.5 6.8 -5.2 M1065.1 5.8 q-2.7 -4.1 -5.7 -4.5" fill="none" stroke="#141b42" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="573.9" cy="-22.7" r="1.8" fill="#8d98d0" opacity="0.55"/>
<circle cx="747.7" cy="725.8" r="1.5" fill="#8d98d0" opacity="0.55"/>
<path d="M72 -19.3 Q68.4 -22.2 70.5 -26.4 Q74.1 -23.4 72 -19.3 Z" fill="#52296a" stroke="rgba(43,26,16,.55)" stroke-width="0.9" stroke-linejoin="round"/>
<path d="M986.9 295.2 Q987.6 290.3 992.6 289.9 Q991.8 294.8 986.9 295.2 Z" fill="#8a5fa6" stroke="rgba(43,26,16,.55)" stroke-width="0.9" stroke-linejoin="round"/>
<path d="M599.6 594.1 q1.3 -5.3 2.3 -6.2 M600.6 594.1 q2.7 -3.6 5.3 -4.1 M599 594.1 q-2.1 -3.2 -4.4 -3.6" fill="none" stroke="#161d48" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1256.2 145.2 q1.5 -6.2 2.7 -7.2 M1257.2 145.2 q3.1 -4.1 6.2 -4.8 M1255.6 145.2 q-2.5 -3.7 -5.2 -4.1" fill="none" stroke="#141b42" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1198.6 -4.1 q1.9 -7.5 3.3 -8.8 M1199.6 -4.1 q3.8 -5 7.5 -5.8 M1198 -4.1 q-3 -4.5 -6.3 -5" fill="none" stroke="#141b42" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="868.2" cy="710.3" r="1.9" fill="#3e284a" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="868.2" cy="710.3" r="0.6" fill="#a7aed2"/>
<path d="M1091.1 233.7 q1.4 -5.7 2.5 -6.7 M1092.1 233.7 q2.9 -3.8 5.7 -4.4 M1090.5 233.7 q-2.3 -3.4 -4.8 -3.8" fill="none" stroke="#141b42" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M947 726.5 Q944.4 719.5 950.6 715.5 Q953.2 722.5 947 726.5 Z" fill="#6a3d86" stroke="rgba(43,26,16,.55)" stroke-width="0.9" stroke-linejoin="round"/>
<path d="M242.2 491 q1.4 -5.5 2.4 -6.4 M243.2 491 q2.8 -3.7 5.5 -4.2 M241.6 491 q-2.2 -3.3 -4.6 -3.7" fill="none" stroke="#161d48" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="732.8" cy="442.5" rx="3.7" ry="2.6" fill="#5d6088" stroke="rgba(43,26,16,.5)" stroke-width="0.9"/>
<path d="M114.7 503.4 Q109.5 502.5 109.3 497.2 Q114.5 498.2 114.7 503.4 Z" fill="#8a5fa6" stroke="rgba(43,26,16,.55)" stroke-width="0.9" stroke-linejoin="round"/>
<path d="M337.7 29.1 q1.9 -7.6 3.3 -8.9 M338.7 29.1 q3.8 -5.1 7.6 -5.8 M337.1 29.1 q-3 -4.6 -6.3 -5.1" fill="none" stroke="#141b42" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M201.3 -4.8 Q202.7 2.5 195.8 5.5 Q194.5 -1.9 201.3 -4.8 Z" fill="#52296a" stroke="rgba(43,26,16,.55)" stroke-width="0.9" stroke-linejoin="round"/>
<path d="M727.4 99.8 Q729.8 106.5 723.9 110.3 Q721.4 103.7 727.4 99.8 Z" fill="#8a5fa6" stroke="rgba(43,26,16,.55)" stroke-width="0.9" stroke-linejoin="round"/>
<path d="M388.6 135.2 Q385 138.7 380.9 136 Q384.4 132.5 388.6 135.2 Z" fill="#52296a" stroke="rgba(43,26,16,.55)" stroke-width="0.9" stroke-linejoin="round"/>
<circle cx="125.8" cy="226.1" r="1.9" fill="#3e284a" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="125.8" cy="226.1" r="0.6" fill="#a7aed2"/>
<path d="M417.4 235.6 q1.3 -5.1 2.2 -6 M418.4 235.6 q2.6 -3.4 5.1 -3.9 M416.8 235.6 q-2.1 -3.1 -4.3 -3.4" fill="none" stroke="#141b42" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M181 318.9 l2 -6 M185 319.9 l-1 -5 M189 318.9 l2 -5" fill="none" stroke="#141b42" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="1135.1" cy="60" rx="4.6" ry="2.4" fill="#5d6088" stroke="rgba(43,26,16,.5)" stroke-width="0.9"/>
<path d="M1040.8 39.6 Q1044.6 34.5 1050.4 37.1 Q1046.6 42.2 1040.8 39.6 Z" fill="#8a5fa6" stroke="rgba(43,26,16,.55)" stroke-width="0.9" stroke-linejoin="round"/>
<path d="M624.9 635.9 q1.9 -7.4 3.2 -8.6 M625.9 635.9 q3.7 -4.9 7.4 -5.7 M624.3 635.9 q-3 -4.4 -6.2 -4.9" fill="none" stroke="#161d48" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="383.1" cy="612.5" r="1.7" fill="#8d98d0" opacity="0.55"/>
<path d="M193.3 211.6 q1.5 -6 2.6 -7 M194.3 211.6 q3 -4 6 -4.6 M192.7 211.6 q-2.4 -3.6 -5 -4" fill="none" stroke="#141b42" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1262.4 -70.4 l2 -6 M1266.4 -69.4 l-1 -5 M1270.4 -70.4 l2 -5" fill="none" stroke="#141b42" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M500.3 527.5 q1.9 -7.7 3.3 -9 M501.3 527.5 q3.8 -5.1 7.7 -5.9 M499.7 527.5 q-3.1 -4.6 -6.4 -5.1" fill="none" stroke="#161d48" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M468.3 477.8 q1.9 -7.6 3.3 -8.9 M469.3 477.8 q3.8 -5.1 7.6 -5.9 M467.7 477.8 q-3.1 -4.6 -6.4 -5.1" fill="none" stroke="#161d48" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="1040.3" cy="494" r="1.2" fill="#8d98d0" opacity="0.55"/>
<path d="M-117.6 -74.8 q1.8 -7.1 3.1 -8.3 M-116.6 -74.8 q3.5 -4.7 7.1 -5.4 M-118.2 -74.8 q-2.8 -4.2 -5.9 -4.7" fill="none" stroke="#141b42" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-276.6" cy="-146.7" rx="4.3" ry="2.8" fill="#4a4d70" stroke="rgba(43,26,16,.5)" stroke-width="0.9"/>
<path d="M834.8 309.7 Q828.6 306.3 830.6 299.4 Q836.8 302.9 834.8 309.7 Z" fill="#8a5fa6" stroke="rgba(43,26,16,.55)" stroke-width="0.9" stroke-linejoin="round"/>
<path d="M1027.9 -4.5 q1.5 -5.8 2.5 -6.8 M1028.9 -4.5 q2.9 -3.9 5.8 -4.5 M1027.3 -4.5 q-2.3 -3.5 -4.9 -3.9" fill="none" stroke="#141b42" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M650.1 -5.9 Q647.2 0.6 640.3 -0.8 Q643.1 -7.3 650.1 -5.9 Z" fill="#52296a" stroke="rgba(43,26,16,.55)" stroke-width="0.9" stroke-linejoin="round"/>
<circle cx="132.8" cy="447.4" r="1.3" fill="#8d98d0" opacity="0.55"/>
<path d="M668.6 113.3 q1.2 -5 2.2 -5.8 M669.6 113.3 q2.5 -3.3 5 -3.8 M668 113.3 q-2 -3 -4.2 -3.3" fill="none" stroke="#141b42" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="182.6" cy="183.7" r="2" fill="#8d98d0" opacity="0.55"/>
<path d="M-357.6 -55.5 q1.3 -5.2 2.3 -6.1 M-356.6 -55.5 q2.6 -3.5 5.2 -4 M-358.2 -55.5 q-2.1 -3.1 -4.4 -3.5" fill="none" stroke="#141b42" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M145.1 607.3 q1.6 -6.5 2.8 -7.5 M146.1 607.3 q3.2 -4.3 6.5 -4.9 M144.5 607.3 q-2.6 -3.9 -5.4 -4.3" fill="none" stroke="#161d48" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="832.1" cy="357" rx="4.2" ry="2.1" fill="#5d6088" stroke="rgba(43,26,16,.5)" stroke-width="0.9"/>
<path d="M658.2 497.4 q1.5 -5.8 2.5 -6.8 M659.2 497.4 q2.9 -3.9 5.8 -4.5 M657.6 497.4 q-2.3 -3.5 -4.9 -3.9" fill="none" stroke="#161d48" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="425.3" cy="169.6" rx="3.2" ry="2.7" fill="#5d6088" stroke="rgba(43,26,16,.5)" stroke-width="0.9"/>
<path d="M833.9 366 l2 -6 M837.9 367 l-1 -5 M841.9 366 l2 -5" fill="none" stroke="#141b42" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M-405 102.3 q0.4 -9 2 -13" fill="none" stroke="#141b42" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-403" cy="87.3" rx="2" ry="4.4" fill="#6773ae" stroke="rgba(43,26,16,.6)" stroke-width="0.9"/>
<path d="M-405 165.2 q-0.4 -9 -2 -13" fill="none" stroke="#141b42" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-407" cy="150.2" rx="2" ry="4.4" fill="#6773ae" stroke="rgba(43,26,16,.6)" stroke-width="0.9"/>
<path d="M-390.3 102.8 q0.4 -9 2 -13" fill="none" stroke="#141b42" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-388.3" cy="87.8" rx="2" ry="4.4" fill="#6773ae" stroke="rgba(43,26,16,.6)" stroke-width="0.9"/>
<path d="M-390.3 166.2 q-0.4 -9 -2 -13" fill="none" stroke="#141b42" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-392.3" cy="151.2" rx="2" ry="4.4" fill="#6773ae" stroke="rgba(43,26,16,.6)" stroke-width="0.9"/>
<path d="M-372.2 102.1 q0.4 -9 2 -13" fill="none" stroke="#141b42" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-370.2" cy="87.1" rx="2" ry="4.4" fill="#6773ae" stroke="rgba(43,26,16,.6)" stroke-width="0.9"/>
<path d="M-372.2 167 q-0.4 -9 -2 -13" fill="none" stroke="#141b42" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-374.2" cy="152" rx="2" ry="4.4" fill="#6773ae" stroke="rgba(43,26,16,.6)" stroke-width="0.9"/>
<path d="M-355.3 102.4 q0.4 -9 2 -13" fill="none" stroke="#141b42" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-353.3" cy="87.4" rx="2" ry="4.4" fill="#6773ae" stroke="rgba(43,26,16,.6)" stroke-width="0.9"/>
<path d="M-355.3 165.2 q-0.4 -9 -2 -13" fill="none" stroke="#141b42" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-357.3" cy="150.2" rx="2" ry="4.4" fill="#6773ae" stroke="rgba(43,26,16,.6)" stroke-width="0.9"/>
<path d="M-342.1 102.8 q0.4 -9 2 -13" fill="none" stroke="#141b42" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-340.1" cy="87.8" rx="2" ry="4.4" fill="#6773ae" stroke="rgba(43,26,16,.6)" stroke-width="0.9"/>
<path d="M-342.1 167.7 q-0.4 -9 -2 -13" fill="none" stroke="#141b42" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-344.1" cy="152.7" rx="2" ry="4.4" fill="#6773ae" stroke="rgba(43,26,16,.6)" stroke-width="0.9"/>
<path d="M-326.4 102 q0.4 -9 2 -13" fill="none" stroke="#141b42" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-324.4" cy="87" rx="2" ry="4.4" fill="#6773ae" stroke="rgba(43,26,16,.6)" stroke-width="0.9"/>
<path d="M-326.4 166.7 q-0.4 -9 -2 -13" fill="none" stroke="#141b42" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-328.4" cy="151.7" rx="2" ry="4.4" fill="#6773ae" stroke="rgba(43,26,16,.6)" stroke-width="0.9"/>
<path d="M-308.7 102.6 q0.4 -9 2 -13" fill="none" stroke="#141b42" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-306.7" cy="87.6" rx="2" ry="4.4" fill="#6773ae" stroke="rgba(43,26,16,.6)" stroke-width="0.9"/>
<path d="M-308.7 165.1 q-0.4 -9 -2 -13" fill="none" stroke="#141b42" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-310.7" cy="150.1" rx="2" ry="4.4" fill="#6773ae" stroke="rgba(43,26,16,.6)" stroke-width="0.9"/>
<path d="M-290 101.4 q0.4 -9 2 -13" fill="none" stroke="#141b42" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-288" cy="86.4" rx="2" ry="4.4" fill="#6773ae" stroke="rgba(43,26,16,.6)" stroke-width="0.9"/>
<path d="M-290 165.6 q-0.4 -9 -2 -13" fill="none" stroke="#141b42" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-292" cy="150.6" rx="2" ry="4.4" fill="#6773ae" stroke="rgba(43,26,16,.6)" stroke-width="0.9"/>
<path d="M-276.5 101.1 q0.4 -9 2 -13" fill="none" stroke="#141b42" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-274.5" cy="86.1" rx="2" ry="4.4" fill="#6773ae" stroke="rgba(43,26,16,.6)" stroke-width="0.9"/>
<path d="M-276.5 165.2 q-0.4 -9 -2 -13" fill="none" stroke="#141b42" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-278.5" cy="150.2" rx="2" ry="4.4" fill="#6773ae" stroke="rgba(43,26,16,.6)" stroke-width="0.9"/>
<path d="M-260.5 100.2 q0.4 -9 2 -13" fill="none" stroke="#141b42" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-258.5" cy="85.2" rx="2" ry="4.4" fill="#6773ae" stroke="rgba(43,26,16,.6)" stroke-width="0.9"/>
<path d="M-260.5 167.6 q-0.4 -9 -2 -13" fill="none" stroke="#141b42" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-262.5" cy="152.6" rx="2" ry="4.4" fill="#6773ae" stroke="rgba(43,26,16,.6)" stroke-width="0.9"/>
<path d="M-241.6 101.1 q0.4 -9 2 -13" fill="none" stroke="#141b42" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-239.6" cy="86.1" rx="2" ry="4.4" fill="#6773ae" stroke="rgba(43,26,16,.6)" stroke-width="0.9"/>
<path d="M-241.6 166.4 q-0.4 -9 -2 -13" fill="none" stroke="#141b42" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-243.6" cy="151.4" rx="2" ry="4.4" fill="#6773ae" stroke="rgba(43,26,16,.6)" stroke-width="0.9"/>
<path d="M-225.3 100.3 q0.4 -9 2 -13" fill="none" stroke="#141b42" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-223.3" cy="85.3" rx="2" ry="4.4" fill="#6773ae" stroke="rgba(43,26,16,.6)" stroke-width="0.9"/>
<path d="M-225.3 168 q-0.4 -9 -2 -13" fill="none" stroke="#141b42" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-227.3" cy="153" rx="2" ry="4.4" fill="#6773ae" stroke="rgba(43,26,16,.6)" stroke-width="0.9"/>
<path d="M-211.3 101 q0.4 -9 2 -13" fill="none" stroke="#141b42" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-209.3" cy="86" rx="2" ry="4.4" fill="#6773ae" stroke="rgba(43,26,16,.6)" stroke-width="0.9"/>
<path d="M-211.3 167.5 q-0.4 -9 -2 -13" fill="none" stroke="#141b42" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-213.3" cy="152.5" rx="2" ry="4.4" fill="#6773ae" stroke="rgba(43,26,16,.6)" stroke-width="0.9"/>
<path d="M-192.9 100.5 q0.4 -9 2 -13" fill="none" stroke="#141b42" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-190.9" cy="85.5" rx="2" ry="4.4" fill="#6773ae" stroke="rgba(43,26,16,.6)" stroke-width="0.9"/>
<path d="M-192.9 167.4 q-0.4 -9 -2 -13" fill="none" stroke="#141b42" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-194.9" cy="152.4" rx="2" ry="4.4" fill="#6773ae" stroke="rgba(43,26,16,.6)" stroke-width="0.9"/>
<path d="M-174.6 100.1 q0.4 -9 2 -13" fill="none" stroke="#141b42" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-172.6" cy="85.1" rx="2" ry="4.4" fill="#6773ae" stroke="rgba(43,26,16,.6)" stroke-width="0.9"/>
<path d="M-174.6 166.6 q-0.4 -9 -2 -13" fill="none" stroke="#141b42" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-176.6" cy="151.6" rx="2" ry="4.4" fill="#6773ae" stroke="rgba(43,26,16,.6)" stroke-width="0.9"/>
<path d="M-157.2 101.8 q0.4 -9 2 -13" fill="none" stroke="#141b42" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-155.2" cy="86.8" rx="2" ry="4.4" fill="#6773ae" stroke="rgba(43,26,16,.6)" stroke-width="0.9"/>
<path d="M-157.2 165.4 q-0.4 -9 -2 -13" fill="none" stroke="#141b42" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-159.2" cy="150.4" rx="2" ry="4.4" fill="#6773ae" stroke="rgba(43,26,16,.6)" stroke-width="0.9"/>
<path d="M-143 101.7 q0.4 -9 2 -13" fill="none" stroke="#141b42" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-141" cy="86.7" rx="2" ry="4.4" fill="#6773ae" stroke="rgba(43,26,16,.6)" stroke-width="0.9"/>
<path d="M-143 166 q-0.4 -9 -2 -13" fill="none" stroke="#141b42" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-145" cy="151" rx="2" ry="4.4" fill="#6773ae" stroke="rgba(43,26,16,.6)" stroke-width="0.9"/>
<path d="M-128.8 101.2 q0.4 -9 2 -13" fill="none" stroke="#141b42" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-126.8" cy="86.2" rx="2" ry="4.4" fill="#6773ae" stroke="rgba(43,26,16,.6)" stroke-width="0.9"/>
<path d="M-128.8 165 q-0.4 -9 -2 -13" fill="none" stroke="#141b42" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-130.8" cy="150" rx="2" ry="4.4" fill="#6773ae" stroke="rgba(43,26,16,.6)" stroke-width="0.9"/>
<path d="M-112.9 100.1 q0.4 -9 2 -13" fill="none" stroke="#141b42" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-110.9" cy="85.1" rx="2" ry="4.4" fill="#6773ae" stroke="rgba(43,26,16,.6)" stroke-width="0.9"/>
<path d="M-112.9 166.2 q-0.4 -9 -2 -13" fill="none" stroke="#141b42" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-114.9" cy="151.2" rx="2" ry="4.4" fill="#6773ae" stroke="rgba(43,26,16,.6)" stroke-width="0.9"/>
<path d="M-94.3 102.4 q0.4 -9 2 -13" fill="none" stroke="#141b42" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-92.3" cy="87.4" rx="2" ry="4.4" fill="#6773ae" stroke="rgba(43,26,16,.6)" stroke-width="0.9"/>
<path d="M-94.3 166.4 q-0.4 -9 -2 -13" fill="none" stroke="#141b42" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-96.3" cy="151.4" rx="2" ry="4.4" fill="#6773ae" stroke="rgba(43,26,16,.6)" stroke-width="0.9"/>
<path d="M-79.7 102.9 q0.4 -9 2 -13" fill="none" stroke="#141b42" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-77.7" cy="87.9" rx="2" ry="4.4" fill="#6773ae" stroke="rgba(43,26,16,.6)" stroke-width="0.9"/>
<path d="M-79.7 167.2 q-0.4 -9 -2 -13" fill="none" stroke="#141b42" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-81.7" cy="152.2" rx="2" ry="4.4" fill="#6773ae" stroke="rgba(43,26,16,.6)" stroke-width="0.9"/>
<path d="M-65 100 q0.4 -9 2 -13" fill="none" stroke="#141b42" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-63" cy="85" rx="2" ry="4.4" fill="#6773ae" stroke="rgba(43,26,16,.6)" stroke-width="0.9"/>
<path d="M-65 165.8 q-0.4 -9 -2 -13" fill="none" stroke="#141b42" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-67" cy="150.8" rx="2" ry="4.4" fill="#6773ae" stroke="rgba(43,26,16,.6)" stroke-width="0.9"/>
<path d="M-46.9 101.3 q0.4 -9 2 -13" fill="none" stroke="#141b42" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-44.9" cy="86.3" rx="2" ry="4.4" fill="#6773ae" stroke="rgba(43,26,16,.6)" stroke-width="0.9"/>
<path d="M-46.9 166.8 q-0.4 -9 -2 -13" fill="none" stroke="#141b42" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-48.9" cy="151.8" rx="2" ry="4.4" fill="#6773ae" stroke="rgba(43,26,16,.6)" stroke-width="0.9"/>
<path d="M-30.1 101.3 q0.4 -9 2 -13" fill="none" stroke="#141b42" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-28.1" cy="86.3" rx="2" ry="4.4" fill="#6773ae" stroke="rgba(43,26,16,.6)" stroke-width="0.9"/>
<path d="M-30.1 167.9 q-0.4 -9 -2 -13" fill="none" stroke="#141b42" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-32.1" cy="152.9" rx="2" ry="4.4" fill="#6773ae" stroke="rgba(43,26,16,.6)" stroke-width="0.9"/>
<path d="M-16.1 102.7 q0.4 -9 2 -13" fill="none" stroke="#141b42" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-14.1" cy="87.7" rx="2" ry="4.4" fill="#6773ae" stroke="rgba(43,26,16,.6)" stroke-width="0.9"/>
<path d="M-16.1 165.4 q-0.4 -9 -2 -13" fill="none" stroke="#141b42" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-18.1" cy="150.4" rx="2" ry="4.4" fill="#6773ae" stroke="rgba(43,26,16,.6)" stroke-width="0.9"/>
<path d="M2.4 101.9 q0.4 -9 2 -13" fill="none" stroke="#141b42" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="4.4" cy="86.9" rx="2" ry="4.4" fill="#6773ae" stroke="rgba(43,26,16,.6)" stroke-width="0.9"/>
<path d="M2.4 166.2 q-0.4 -9 -2 -13" fill="none" stroke="#141b42" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="0.4" cy="151.2" rx="2" ry="4.4" fill="#6773ae" stroke="rgba(43,26,16,.6)" stroke-width="0.9"/>
<path d="M20.7 101.3 q0.4 -9 2 -13" fill="none" stroke="#141b42" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="22.7" cy="86.3" rx="2" ry="4.4" fill="#6773ae" stroke="rgba(43,26,16,.6)" stroke-width="0.9"/>
<path d="M20.7 165.2 q-0.4 -9 -2 -13" fill="none" stroke="#141b42" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="18.7" cy="150.2" rx="2" ry="4.4" fill="#6773ae" stroke="rgba(43,26,16,.6)" stroke-width="0.9"/>
<path d="M38.1 100.3 q0.4 -9 2 -13" fill="none" stroke="#141b42" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="40.1" cy="85.3" rx="2" ry="4.4" fill="#6773ae" stroke="rgba(43,26,16,.6)" stroke-width="0.9"/>
<path d="M38.1 165.9 q-0.4 -9 -2 -13" fill="none" stroke="#141b42" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="36.1" cy="150.9" rx="2" ry="4.4" fill="#6773ae" stroke="rgba(43,26,16,.6)" stroke-width="0.9"/>
<path d="M-250 83.3 l11.6 5.4" fill="none" stroke="#141b42" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-250 178 l12.8 -5.5" fill="none" stroke="#141b42" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-218.2 88.2 l13.5 4.6" fill="none" stroke="#141b42" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-218.2 173.8 l13.1 -4" fill="none" stroke="#141b42" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-184.7 88.2 l11.7 3.2" fill="none" stroke="#141b42" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-184.7 170.5 l10.8 -4.7" fill="none" stroke="#141b42" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-152.8 86.7 l12.8 5.7" fill="none" stroke="#141b42" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-152.8 173 l11.6 -3" fill="none" stroke="#141b42" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-124.3 82.8 l10.5 4.9" fill="none" stroke="#141b42" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-124.3 171 l10.4 -3.7" fill="none" stroke="#141b42" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-87 86.9 l10.3 4.4" fill="none" stroke="#141b42" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-87 174.8 l14 -5.6" fill="none" stroke="#141b42" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-54 86.9 l11.8 5.1" fill="none" stroke="#141b42" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-54 170.2 l11.3 -5.9" fill="none" stroke="#141b42" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-25.5 89.1 l10.9 4.2" fill="none" stroke="#141b42" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-25.5 170.2 l11.1 -6" fill="none" stroke="#141b42" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M3.9 88.1 l12.6 4.3" fill="none" stroke="#141b42" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M3.9 175.9 l11.9 -5.2" fill="none" stroke="#141b42" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M32.6 88.1 l11 4.9" fill="none" stroke="#141b42" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M32.6 173.9 l11 -5.3" fill="none" stroke="#141b42" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<ellipse cx="-106.4" cy="247.2" rx="42" ry="6" fill="rgba(6,8,34,.42)"/>
<path d="M-158 246 L-114 224 L-104 234 L-148 256 Z" fill="#4f4268" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M-154 246 L-148 254 M-140 240 L-134 248 M-126 233 L-120 241" fill="none" stroke="#352b4b" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="-100" cy="218" r="10" fill="none" stroke="#2b1a10" stroke-width="4.6"/>
<circle cx="-100" cy="218" r="10" fill="none" stroke="#6c5c88" stroke-width="2"/>
<path d="M-110 218 H-90 M-100 208 V228 M-107 211 L-93 225 M-93 211 L-107 225" fill="none" stroke="#352b4b" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="-100" cy="218" r="2.4" fill="#c4ad5e" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="-164" cy="262" r="8" fill="none" stroke="#2b1a10" stroke-width="4.2"/>
<circle cx="-164" cy="262" r="8" fill="none" stroke="#6c5c88" stroke-width="1.8"/>
<ellipse cx="-168" cy="246.7" rx="6.1" ry="1.8" fill="rgba(6,8,34,.42)"/>
<ellipse cx="-168" cy="242" rx="6" ry="4.9" fill="#a8531f" stroke="#2b1a10" stroke-width="2"/>
<path d="M-170.7 237.6 Q-172.3 242 -170.7 246.3" fill="none" stroke="#6b2e15" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M-165.3 237.6 Q-163.7 242 -165.3 246.3" fill="none" stroke="#6b2e15" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M-171.7 239.7 Q-170.1 238.3 -168.3 238.3" fill="none" stroke="#d0782c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M-169.4 237.3 q0.6 -2.4 2.8 -3 l0.6 1.8 Z" fill="#4c5f66" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M-181 252 Q-179.5 249.5 -177 251 L-175 249.3 L-173.5 251.5 Q-170.5 252.5 -172 254 Q-176 255.5 -181 252 Z" fill="#a8531f" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="-176.5" cy="252.5" rx="1.8" ry="1" fill="#292e6e" opacity="0.9"/>
<circle cx="-170.5" cy="254.5" r="1.1" fill="#6b2e15"/>
<circle cx="-180.5" cy="254.3" r="0.9" fill="#d0782c"/>
<circle cx="-150" cy="266" r="3" fill="#8e2f42" stroke="#2b1a10" stroke-width="1.2"/>
<circle cx="-142" cy="268" r="3" fill="#c4ad5e" stroke="#2b1a10" stroke-width="1.2"/>
<ellipse cx="-90" cy="217.4" rx="4.5" ry="1.3" fill="rgba(6,8,34,.42)"/>
<ellipse cx="-90" cy="214" rx="4.4" ry="3.6" fill="#a8531f" stroke="#2b1a10" stroke-width="2"/>
<path d="M-92 210.7 Q-93.2 214 -92 217.2" fill="none" stroke="#6b2e15" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M-88 210.7 Q-86.8 214 -88 217.2" fill="none" stroke="#6b2e15" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M-92.7 212.3 Q-91.5 211.3 -90.2 211.3" fill="none" stroke="#d0782c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M-91.4 210.6 q0.6 -1.8 2.8 -2.2 l0.6 1.3 Z" fill="#4c5f66" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M-64.4 220 Q-63.1 217.8 -60.9 219.1 L-59.1 217.6 L-57.8 219.6 Q-55.2 220.4 -56.5 221.8 Q-60 223.1 -64.4 220 Z" fill="#a8531f" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="-60.4" cy="220.4" rx="1.5" ry="0.9" fill="#292e6e" opacity="0.9"/>
<circle cx="-55.2" cy="222.2" r="1" fill="#6b2e15"/>
<circle cx="-64" cy="222" r="0.8" fill="#d0782c"/>
<path d="M-26.4 214 Q-25.1 211.8 -22.9 213.1 L-21.1 211.6 L-19.8 213.6 Q-17.2 214.4 -18.5 215.8 Q-22 217.1 -26.4 214 Z" fill="#a8531f" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="-22.4" cy="214.4" rx="1.5" ry="0.9" fill="#292e6e" opacity="0.9"/>
<circle cx="-17.2" cy="216.2" r="1" fill="#6b2e15"/>
<circle cx="-26" cy="216" r="0.8" fill="#d0782c"/>
<ellipse cx="-22" cy="229" rx="16.5" ry="2.2" fill="rgba(6,8,34,.42)"/>
<path d="M-34 226 L-5.8 215.7" fill="none" stroke="#2b1a10" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-34 226 L-5.8 215.7" fill="none" stroke="#6c5c88" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-8.1 212.3 Q-4.4 210.9 -2.1 214.3 Q-1.6 218.4 -5.4 219.8 M-2.1 214.3 L3.6 212.3 M-4.4 210.9 L2.2 208.5 M-1.6 218.4 L4.9 216" fill="none" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-8.1 212.3 Q-4.4 210.9 -2.1 214.3 Q-1.6 218.4 -5.4 219.8 M-2.1 214.3 L3.6 212.3 M-4.4 210.9 L2.2 208.5 M-1.6 218.4 L4.9 216" fill="none" stroke="#9aa2c4" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-61" cy="239.5" rx="9" ry="2.2" fill="rgba(6,8,34,.42)"/>
<ellipse cx="-62" cy="237" rx="9" ry="2.8" fill="#7f7a9c" stroke="#2b1a10" stroke-width="1.6"/>
<path d="M-66.6 236 Q-66 230 -62 230 Q-58 230 -57.4 236 Z" fill="#a09cba" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M-66.4 234.6 H-57.6" fill="none" stroke="#8e2f42" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-298" cy="288.1" rx="15" ry="3.9" fill="rgba(6,8,34,.42)"/>
<ellipse cx="-300" cy="280" rx="14.3" ry="12.4" fill="#7f7a9c" stroke="#2b1a10" stroke-width="2.2"/>
<ellipse cx="-303.9" cy="276.4" rx="6.5" ry="3.9" fill="#a09cba" opacity="0.9"/>
<path d="M-311.7 276.1 Q-300 272.9 -288.3 276.4 M-313 282.6 Q-300 279.4 -287 282.6 M-310.4 287.5 Q-300 284.9 -289.6 287.5" fill="none" stroke="#575270" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M-302.6 268.3 V291.7" fill="none" stroke="#352b4b" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<ellipse cx="-268" cy="298.8" rx="12.6" ry="3.3" fill="rgba(6,8,34,.42)"/>
<ellipse cx="-270" cy="292" rx="12.1" ry="10.5" fill="#7f7a9c" stroke="#2b1a10" stroke-width="2.2"/>
<ellipse cx="-273.3" cy="288.9" rx="5.5" ry="3.3" fill="#a09cba" opacity="0.9"/>
<path d="M-279.9 288.7 Q-270 286 -260.1 288.9 M-281 294.2 Q-270 291.5 -259 294.2 M-278.8 298.4 Q-270 296.2 -261.2 298.4" fill="none" stroke="#575270" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M-272.2 282.1 V301.9" fill="none" stroke="#352b4b" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<ellipse cx="-328" cy="307.4" rx="13.8" ry="3.6" fill="rgba(6,8,34,.42)"/>
<ellipse cx="-330" cy="300" rx="13.2" ry="11.4" fill="#7f7a9c" stroke="#2b1a10" stroke-width="2.2"/>
<ellipse cx="-333.6" cy="296.6" rx="6" ry="3.6" fill="#a09cba" opacity="0.9"/>
<path d="M-340.8 296.4 Q-330 293.4 -319.2 296.6 M-342 302.4 Q-330 299.4 -318 302.4 M-339.6 307 Q-330 304.6 -320.4 307" fill="none" stroke="#575270" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M-332.4 289.2 V310.8" fill="none" stroke="#352b4b" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<ellipse cx="-218" cy="395.6" rx="23.6" ry="5.9" fill="rgba(6,8,34,.42)"/>
<ellipse cx="-226" cy="394.6" rx="26.6" ry="6" fill="rgba(20,30,40,.35)"/><rect x="-238.1" y="372.8" width="10.9" height="21.7" fill="#352b4b" stroke="#2b1a10" stroke-width="3"/><path d="M-233.2 322.1L-206.7 375.2H-259.8Z" fill="#2a2556" stroke="#2b1a10" stroke-width="3.6" stroke-linejoin="round"/><path d="M-233.2 300.4L-211.5 346.3H-255Z" fill="#3a3470" stroke="#2b1a10" stroke-width="3.6" stroke-linejoin="round"/><path d="M-233.2 285.9L-217.5 322.1H-248.9Z" fill="#4d478a" stroke="#2b1a10" stroke-width="3.6" stroke-linejoin="round"/><path d="M-233.2 290.7L-242.9 319.7M-233.2 307.6L-246.5 343.8" stroke="#8c88b8" stroke-width="3.6" stroke-linecap="round" opacity=".8"/>
<ellipse cx="-201.4" cy="396.2" rx="20.8" ry="5.2" fill="rgba(6,8,34,.42)"/>
<ellipse cx="-209.4" cy="395.2" rx="23.4" ry="5.3" fill="rgba(20,30,40,.35)"/><rect x="-220" y="376" width="9.6" height="19.1" fill="#352b4b" stroke="#2b1a10" stroke-width="2.7"/><path d="M-215.7 331.4L-192.3 378.1H-239.1Z" fill="#2a2556" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/><path d="M-215.7 312.2L-196.6 352.6H-234.9Z" fill="#3a3470" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/><path d="M-215.7 299.5L-201.9 331.4H-229.6Z" fill="#4d478a" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/><path d="M-215.7 303.7L-224.2 329.2M-215.7 318.6L-227.4 350.5" stroke="#8c88b8" stroke-width="3.2" stroke-linecap="round" opacity=".8"/>
<ellipse cx="-239" cy="401.9" rx="21.8" ry="5.4" fill="rgba(6,8,34,.42)"/>
<ellipse cx="-247" cy="400.9" rx="24.5" ry="5.6" fill="rgba(20,30,40,.35)"/><rect x="-258.1" y="380.9" width="10" height="20" fill="#352b4b" stroke="#2b1a10" stroke-width="2.8"/><path d="M-253.6 334.1L-229.2 383.1H-278.1Z" fill="#2a2556" stroke="#2b1a10" stroke-width="3.3" stroke-linejoin="round"/><path d="M-253.6 314.1L-233.6 356.4H-273.7Z" fill="#3a3470" stroke="#2b1a10" stroke-width="3.3" stroke-linejoin="round"/><path d="M-253.6 300.8L-239.2 334.1H-268.1Z" fill="#4d478a" stroke="#2b1a10" stroke-width="3.3" stroke-linejoin="round"/><path d="M-253.6 305.2L-262.5 331.9M-253.6 320.8L-265.9 354.2" stroke="#8c88b8" stroke-width="3.3" stroke-linecap="round" opacity=".8"/>
<ellipse cx="-244" cy="409.3" rx="19.9" ry="5" fill="rgba(6,8,34,.42)"/>
<ellipse cx="-252" cy="408.3" rx="22.3" ry="5.1" fill="rgba(20,30,40,.35)"/><rect x="-262.2" y="390" width="9.1" height="18.3" fill="#352b4b" stroke="#2b1a10" stroke-width="2.5"/><path d="M-258.1 347.4L-235.8 392.1H-280.4Z" fill="#2a2556" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><path d="M-258.1 329.1L-239.8 367.7H-276.4Z" fill="#3a3470" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><path d="M-258.1 316.9L-244.9 347.4H-271.3Z" fill="#4d478a" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><path d="M-258.1 321L-266.2 345.3M-258.1 335.2L-269.3 365.7" stroke="#8c88b8" stroke-width="3" stroke-linecap="round" opacity=".8"/>
<ellipse cx="-275" cy="414.4" rx="22.3" ry="5.6" fill="rgba(6,8,34,.42)"/>
<ellipse cx="-283" cy="413.4" rx="25" ry="5.7" fill="rgba(20,30,40,.35)"/><rect x="-294.4" y="392.9" width="10.2" height="20.5" fill="#352b4b" stroke="#2b1a10" stroke-width="2.8"/><path d="M-289.8 345.1L-264.8 395.1H-314.9Z" fill="#2a2556" stroke="#2b1a10" stroke-width="3.4" stroke-linejoin="round"/><path d="M-289.8 324.6L-269.4 367.8H-310.3Z" fill="#3a3470" stroke="#2b1a10" stroke-width="3.4" stroke-linejoin="round"/><path d="M-289.8 311L-275.1 345.1H-304.6Z" fill="#4d478a" stroke="#2b1a10" stroke-width="3.4" stroke-linejoin="round"/><path d="M-289.8 315.5L-298.9 342.8M-289.8 331.4L-302.4 365.6" stroke="#8c88b8" stroke-width="3.4" stroke-linecap="round" opacity=".8"/>
<ellipse cx="-22" cy="421" rx="21.6" ry="5.4" fill="rgba(6,8,34,.42)"/>
<ellipse cx="-30" cy="420" rx="24.3" ry="5.5" fill="rgba(20,30,40,.35)"/><rect x="-41" y="400.1" width="9.9" height="19.9" fill="#352b4b" stroke="#2b1a10" stroke-width="2.8"/><path d="M-36.6 353.8L-12.3 402.3H-60.9Z" fill="#2a2556" stroke="#2b1a10" stroke-width="3.3" stroke-linejoin="round"/><path d="M-36.6 333.9L-16.8 375.8H-56.5Z" fill="#3a3470" stroke="#2b1a10" stroke-width="3.3" stroke-linejoin="round"/><path d="M-36.6 320.6L-22.3 353.8H-51Z" fill="#4d478a" stroke="#2b1a10" stroke-width="3.3" stroke-linejoin="round"/><path d="M-36.6 325.1L-45.5 351.6M-36.6 340.5L-48.8 373.6" stroke="#8c88b8" stroke-width="3.3" stroke-linecap="round" opacity=".8"/>
<ellipse cx="-262.3" cy="421.6" rx="17.2" ry="4.3" fill="rgba(6,8,34,.42)"/>
<ellipse cx="-270.3" cy="420.6" rx="19.3" ry="4.4" fill="rgba(20,30,40,.35)"/><rect x="-279.1" y="404.8" width="7.9" height="15.8" fill="#352b4b" stroke="#2b1a10" stroke-width="2.2"/><path d="M-275.6 367.9L-256.3 406.5H-294.9Z" fill="#2a2556" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/><path d="M-275.6 352.2L-259.8 385.5H-291.4Z" fill="#3a3470" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/><path d="M-275.6 341.6L-264.2 367.9H-287Z" fill="#4d478a" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/><path d="M-275.6 345.1L-282.6 366.2M-275.6 357.4L-285.2 383.7" stroke="#8c88b8" stroke-width="2.6" stroke-linecap="round" opacity=".8"/>
<ellipse cx="-343" cy="426.2" rx="17.9" ry="4.5" fill="rgba(6,8,34,.42)"/>
<ellipse cx="-351" cy="425.2" rx="20.1" ry="4.6" fill="rgba(20,30,40,.35)"/><rect x="-360.1" y="408.7" width="8.2" height="16.5" fill="#352b4b" stroke="#2b1a10" stroke-width="2.3"/><path d="M-356.5 370.3L-336.4 410.5H-376.6Z" fill="#2a2556" stroke="#2b1a10" stroke-width="2.7" stroke-linejoin="round"/><path d="M-356.5 353.9L-340 388.6H-372.9Z" fill="#3a3470" stroke="#2b1a10" stroke-width="2.7" stroke-linejoin="round"/><path d="M-356.5 342.9L-344.6 370.3H-368.4Z" fill="#4d478a" stroke="#2b1a10" stroke-width="2.7" stroke-linejoin="round"/><path d="M-356.5 346.6L-363.8 368.5M-356.5 359.4L-366.5 386.8" stroke="#8c88b8" stroke-width="2.7" stroke-linecap="round" opacity=".8"/>
<ellipse cx="-351.2" cy="426.6" rx="22.6" ry="5.6" fill="rgba(6,8,34,.42)"/>
<ellipse cx="-359.2" cy="425.6" rx="25.4" ry="5.8" fill="rgba(20,30,40,.35)"/><rect x="-370.7" y="404.9" width="10.4" height="20.7" fill="#352b4b" stroke="#2b1a10" stroke-width="2.9"/><path d="M-366.1 356.5L-340.8 407.2H-391.5Z" fill="#2a2556" stroke="#2b1a10" stroke-width="3.5" stroke-linejoin="round"/><path d="M-366.1 335.7L-345.4 379.5H-386.9Z" fill="#3a3470" stroke="#2b1a10" stroke-width="3.5" stroke-linejoin="round"/><path d="M-366.1 321.9L-351.1 356.5H-381.1Z" fill="#4d478a" stroke="#2b1a10" stroke-width="3.5" stroke-linejoin="round"/><path d="M-366.1 326.5L-375.3 354.2M-366.1 342.6L-378.8 377.2" stroke="#8c88b8" stroke-width="3.5" stroke-linecap="round" opacity=".8"/>
<ellipse cx="-44.6" cy="435" rx="24.4" ry="6.1" fill="rgba(6,8,34,.42)"/>
<ellipse cx="-52.6" cy="434" rx="27.5" ry="6.2" fill="rgba(20,30,40,.35)"/><rect x="-65.1" y="411.5" width="11.2" height="22.5" fill="#352b4b" stroke="#2b1a10" stroke-width="3.1"/><path d="M-60.1 359.1L-32.6 414H-87.5Z" fill="#2a2556" stroke="#2b1a10" stroke-width="3.7" stroke-linejoin="round"/><path d="M-60.1 336.7L-37.6 384.1H-82.6Z" fill="#3a3470" stroke="#2b1a10" stroke-width="3.7" stroke-linejoin="round"/><path d="M-60.1 321.7L-43.9 359.1H-76.3Z" fill="#4d478a" stroke="#2b1a10" stroke-width="3.7" stroke-linejoin="round"/><path d="M-60.1 326.7L-70.1 356.6M-60.1 344.1L-73.8 381.6" stroke="#8c88b8" stroke-width="3.7" stroke-linecap="round" opacity=".8"/>
<ellipse cx="-397.2" cy="435" rx="22.6" ry="5.6" fill="rgba(6,8,34,.42)"/>
<ellipse cx="-405.2" cy="434" rx="25.4" ry="5.8" fill="rgba(20,30,40,.35)"/><rect x="-416.7" y="413.2" width="10.4" height="20.8" fill="#352b4b" stroke="#2b1a10" stroke-width="2.9"/><path d="M-412.1 364.7L-386.7 415.5H-437.5Z" fill="#2a2556" stroke="#2b1a10" stroke-width="3.5" stroke-linejoin="round"/><path d="M-412.1 344L-391.3 387.8H-432.9Z" fill="#3a3470" stroke="#2b1a10" stroke-width="3.5" stroke-linejoin="round"/><path d="M-412.1 330.1L-397.1 364.7H-427.1Z" fill="#4d478a" stroke="#2b1a10" stroke-width="3.5" stroke-linejoin="round"/><path d="M-412.1 334.7L-421.4 362.4M-412.1 350.9L-424.8 385.5" stroke="#8c88b8" stroke-width="3.5" stroke-linecap="round" opacity=".8"/>
<ellipse cx="-181.3" cy="440.8" rx="24.2" ry="6" fill="rgba(6,8,34,.42)"/>
<ellipse cx="-189.3" cy="439.8" rx="27.2" ry="6.2" fill="rgba(20,30,40,.35)"/><rect x="-201.6" y="417.6" width="11.1" height="22.2" fill="#352b4b" stroke="#2b1a10" stroke-width="3.1"/><path d="M-196.7 365.7L-169.5 420H-223.9Z" fill="#2a2556" stroke="#2b1a10" stroke-width="3.7" stroke-linejoin="round"/><path d="M-196.7 343.4L-174.5 390.4H-218.9Z" fill="#3a3470" stroke="#2b1a10" stroke-width="3.7" stroke-linejoin="round"/><path d="M-196.7 328.6L-180.6 365.7H-212.8Z" fill="#4d478a" stroke="#2b1a10" stroke-width="3.7" stroke-linejoin="round"/><path d="M-196.7 333.6L-206.6 363.2M-196.7 350.9L-210.3 387.9" stroke="#8c88b8" stroke-width="3.7" stroke-linecap="round" opacity=".8"/>
<ellipse cx="-146.3" cy="446.4" rx="20.6" ry="5.2" fill="rgba(6,8,34,.42)"/>
<ellipse cx="-154.3" cy="445.4" rx="23.2" ry="5.3" fill="rgba(20,30,40,.35)"/><rect x="-164.8" y="426.5" width="9.5" height="19" fill="#352b4b" stroke="#2b1a10" stroke-width="2.6"/><path d="M-160.6 382.2L-137.5 428.6H-183.8Z" fill="#2a2556" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/><path d="M-160.6 363.3L-141.7 403.3H-179.6Z" fill="#3a3470" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/><path d="M-160.6 350.6L-146.9 382.2H-174.3Z" fill="#4d478a" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/><path d="M-160.6 354.8L-169.1 380.1M-160.6 369.6L-172.2 401.2" stroke="#8c88b8" stroke-width="3.2" stroke-linecap="round" opacity=".8"/>
<ellipse cx="-381.8" cy="447.5" rx="17.8" ry="4.5" fill="rgba(6,8,34,.42)"/>
<ellipse cx="-389.8" cy="446.5" rx="20" ry="4.6" fill="rgba(20,30,40,.35)"/><rect x="-398.9" y="430.1" width="8.2" height="16.4" fill="#352b4b" stroke="#2b1a10" stroke-width="2.3"/><path d="M-395.3 391.9L-375.3 431.9H-415.3Z" fill="#2a2556" stroke="#2b1a10" stroke-width="2.7" stroke-linejoin="round"/><path d="M-395.3 375.5L-378.9 410.1H-411.7Z" fill="#3a3470" stroke="#2b1a10" stroke-width="2.7" stroke-linejoin="round"/><path d="M-395.3 364.6L-383.5 391.9H-407.1Z" fill="#4d478a" stroke="#2b1a10" stroke-width="2.7" stroke-linejoin="round"/><path d="M-395.3 368.2L-402.6 390.1M-395.3 381L-405.3 408.3" stroke="#8c88b8" stroke-width="2.7" stroke-linecap="round" opacity=".8"/>
<ellipse cx="-40.1" cy="449.1" rx="23.9" ry="6" fill="rgba(6,8,34,.42)"/>
<ellipse cx="-48.1" cy="448.1" rx="26.8" ry="6.1" fill="rgba(20,30,40,.35)"/><rect x="-60.3" y="426.1" width="11" height="21.9" fill="#352b4b" stroke="#2b1a10" stroke-width="3"/><path d="M-55.5 374.9L-28.6 428.5H-82.3Z" fill="#2a2556" stroke="#2b1a10" stroke-width="3.7" stroke-linejoin="round"/><path d="M-55.5 353L-33.5 399.3H-77.4Z" fill="#3a3470" stroke="#2b1a10" stroke-width="3.7" stroke-linejoin="round"/><path d="M-55.5 338.3L-39.6 374.9H-71.3Z" fill="#4d478a" stroke="#2b1a10" stroke-width="3.7" stroke-linejoin="round"/><path d="M-55.5 343.2L-65.2 372.5M-55.5 360.3L-68.9 396.9" stroke="#8c88b8" stroke-width="3.7" stroke-linecap="round" opacity=".8"/>
<ellipse cx="-243.6" cy="450.7" rx="21.8" ry="5.5" fill="rgba(6,8,34,.42)"/>
<ellipse cx="-251.6" cy="449.7" rx="24.5" ry="5.6" fill="rgba(20,30,40,.35)"/><rect x="-262.8" y="429.6" width="10" height="20.1" fill="#352b4b" stroke="#2b1a10" stroke-width="2.8"/><path d="M-258.3 382.8L-233.8 431.9H-282.9Z" fill="#2a2556" stroke="#2b1a10" stroke-width="3.3" stroke-linejoin="round"/><path d="M-258.3 362.7L-238.2 405.1H-278.4Z" fill="#3a3470" stroke="#2b1a10" stroke-width="3.3" stroke-linejoin="round"/><path d="M-258.3 349.3L-243.8 382.8H-272.8Z" fill="#4d478a" stroke="#2b1a10" stroke-width="3.3" stroke-linejoin="round"/><path d="M-258.3 353.8L-267.2 380.5M-258.3 369.4L-270.6 402.9" stroke="#8c88b8" stroke-width="3.3" stroke-linecap="round" opacity=".8"/>
<ellipse cx="-392.8" cy="460.2" rx="19.4" ry="4.8" fill="rgba(6,8,34,.42)"/>
<ellipse cx="-400.8" cy="459.2" rx="21.8" ry="5" fill="rgba(20,30,40,.35)"/><rect x="-410.7" y="441.3" width="8.9" height="17.8" fill="#352b4b" stroke="#2b1a10" stroke-width="2.5"/><path d="M-406.7 399.7L-384.9 443.3H-428.5Z" fill="#2a2556" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><path d="M-406.7 381.9L-388.9 419.5H-424.5Z" fill="#3a3470" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><path d="M-406.7 370L-393.8 399.7H-419.6Z" fill="#4d478a" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><path d="M-406.7 373.9L-414.6 397.7M-406.7 387.8L-417.6 417.6" stroke="#8c88b8" stroke-width="3" stroke-linecap="round" opacity=".8"/>
<ellipse cx="-289.1" cy="462.8" rx="25.1" ry="6.3" fill="rgba(6,8,34,.42)"/>
<ellipse cx="-297.1" cy="461.8" rx="28.2" ry="6.4" fill="rgba(20,30,40,.35)"/><rect x="-309.9" y="438.7" width="11.5" height="23.1" fill="#352b4b" stroke="#2b1a10" stroke-width="3.2"/><path d="M-304.8 384.8L-276.6 441.3H-333Z" fill="#2a2556" stroke="#2b1a10" stroke-width="3.8" stroke-linejoin="round"/><path d="M-304.8 361.7L-281.7 410.5H-327.9Z" fill="#3a3470" stroke="#2b1a10" stroke-width="3.8" stroke-linejoin="round"/><path d="M-304.8 346.4L-288.1 384.8H-321.4Z" fill="#4d478a" stroke="#2b1a10" stroke-width="3.8" stroke-linejoin="round"/><path d="M-304.8 351.5L-315 382.3M-304.8 369.4L-318.9 407.9" stroke="#8c88b8" stroke-width="3.8" stroke-linecap="round" opacity=".8"/>
<ellipse cx="-197.4" cy="463.7" rx="21.1" ry="5.3" fill="rgba(6,8,34,.42)"/>
<ellipse cx="-205.4" cy="462.7" rx="23.7" ry="5.4" fill="rgba(20,30,40,.35)"/><rect x="-216.2" y="443.3" width="9.7" height="19.4" fill="#352b4b" stroke="#2b1a10" stroke-width="2.7"/><path d="M-211.9 398.1L-188.2 445.5H-235.6Z" fill="#2a2556" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/><path d="M-211.9 378.7L-192.5 419.6H-231.3Z" fill="#3a3470" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/><path d="M-211.9 365.8L-197.9 398.1H-225.9Z" fill="#4d478a" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/><path d="M-211.9 370.1L-220.5 395.9M-211.9 385.2L-223.7 417.5" stroke="#8c88b8" stroke-width="3.2" stroke-linecap="round" opacity=".8"/>
<ellipse cx="-270.7" cy="468.6" rx="21" ry="5.2" fill="rgba(6,8,34,.42)"/>
<ellipse cx="-278.7" cy="467.6" rx="23.6" ry="5.4" fill="rgba(20,30,40,.35)"/><rect x="-289.4" y="448.3" width="9.7" height="19.3" fill="#352b4b" stroke="#2b1a10" stroke-width="2.7"/><path d="M-285.1 403.2L-261.5 450.4H-308.7Z" fill="#2a2556" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/><path d="M-285.1 383.9L-265.8 424.7H-304.4Z" fill="#3a3470" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/><path d="M-285.1 371L-271.2 403.2H-299.1Z" fill="#4d478a" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/><path d="M-285.1 375.3L-293.7 401.1M-285.1 390.3L-296.9 422.5" stroke="#8c88b8" stroke-width="3.2" stroke-linecap="round" opacity=".8"/>
<ellipse cx="-6" cy="479" rx="20.7" ry="5.2" fill="rgba(6,8,34,.42)"/>
<ellipse cx="-14" cy="478" rx="23.3" ry="5.3" fill="rgba(20,30,40,.35)"/><rect x="-24.6" y="459" width="9.5" height="19" fill="#352b4b" stroke="#2b1a10" stroke-width="2.6"/><path d="M-20.3 414.5L2.9 461.1H-43.6Z" fill="#2a2556" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/><path d="M-20.3 395.5L-1.3 435.7H-39.4Z" fill="#3a3470" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/><path d="M-20.3 382.8L-6.6 414.5H-34.1Z" fill="#4d478a" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/><path d="M-20.3 387L-28.8 412.4M-20.3 401.8L-32 433.6" stroke="#8c88b8" stroke-width="3.2" stroke-linecap="round" opacity=".8"/>
<ellipse cx="-377.6" cy="481.9" rx="21.5" ry="5.4" fill="rgba(6,8,34,.42)"/>
<ellipse cx="-385.6" cy="480.9" rx="24.1" ry="5.5" fill="rgba(20,30,40,.35)"/><rect x="-396.6" y="461.1" width="9.9" height="19.7" fill="#352b4b" stroke="#2b1a10" stroke-width="2.7"/><path d="M-392.2 415.1L-368.1 463.3H-416.3Z" fill="#2a2556" stroke="#2b1a10" stroke-width="3.3" stroke-linejoin="round"/><path d="M-392.2 395.4L-372.5 437H-411.9Z" fill="#3a3470" stroke="#2b1a10" stroke-width="3.3" stroke-linejoin="round"/><path d="M-392.2 382.2L-377.9 415.1H-406.4Z" fill="#4d478a" stroke="#2b1a10" stroke-width="3.3" stroke-linejoin="round"/><path d="M-392.2 386.6L-401 412.9M-392.2 401.9L-404.2 434.8" stroke="#8c88b8" stroke-width="3.3" stroke-linecap="round" opacity=".8"/>
<ellipse cx="-351.9" cy="610" rx="9" ry="2.3" fill="rgba(6,8,34,.42)"/>
<ellipse cx="-359.9" cy="609" rx="10.1" ry="2.3" fill="rgba(20,30,40,.35)"/><rect x="-364.5" y="600.7" width="4.1" height="8.3" fill="#352b4b" stroke="#2b1a10" stroke-width="1.2"/><path d="M-362.7 581.4L-352.6 601.6H-372.8Z" fill="#2a2556" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/><path d="M-362.7 573.1L-354.4 590.6H-371Z" fill="#3a3470" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/><path d="M-362.7 567.6L-356.7 581.4H-368.7Z" fill="#4d478a" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/><path d="M-362.7 569.4L-366.4 580.5M-362.7 575.9L-367.8 589.7" stroke="#8c88b8" stroke-width="1.4" stroke-linecap="round" opacity=".8"/>
<ellipse cx="-389.7" cy="610.2" rx="9" ry="2.3" fill="rgba(6,8,34,.42)"/>
<ellipse cx="-397.7" cy="609.2" rx="10.2" ry="2.3" fill="rgba(20,30,40,.35)"/><rect x="-402.3" y="600.9" width="4.2" height="8.3" fill="#352b4b" stroke="#2b1a10" stroke-width="1.2"/><path d="M-400.5 581.5L-390.3 601.8H-410.6Z" fill="#2a2556" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/><path d="M-400.5 573.2L-392.1 590.7H-408.8Z" fill="#3a3470" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/><path d="M-400.5 567.6L-394.5 581.5H-406.5Z" fill="#4d478a" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/><path d="M-400.5 569.5L-404.2 580.6M-400.5 575.9L-405.5 589.8" stroke="#8c88b8" stroke-width="1.4" stroke-linecap="round" opacity=".8"/>
<ellipse cx="-175.9" cy="611.1" rx="9.2" ry="2.3" fill="rgba(6,8,34,.42)"/>
<ellipse cx="-183.9" cy="610.1" rx="10.4" ry="2.4" fill="rgba(20,30,40,.35)"/><rect x="-188.6" y="601.6" width="4.2" height="8.5" fill="#352b4b" stroke="#2b1a10" stroke-width="1.2"/><path d="M-186.7 581.8L-176.3 602.5H-197.1Z" fill="#2a2556" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/><path d="M-186.7 573.3L-178.2 591.2H-195.2Z" fill="#3a3470" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/><path d="M-186.7 567.6L-180.6 581.8H-192.8Z" fill="#4d478a" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/><path d="M-186.7 569.5L-190.5 580.8M-186.7 576.1L-191.9 590.3" stroke="#8c88b8" stroke-width="1.4" stroke-linecap="round" opacity=".8"/>
<ellipse cx="-211.8" cy="613.3" rx="9.7" ry="2.4" fill="rgba(6,8,34,.42)"/>
<ellipse cx="-219.8" cy="612.3" rx="10.9" ry="2.5" fill="rgba(20,30,40,.35)"/><rect x="-224.7" y="603.4" width="4.5" height="8.9" fill="#352b4b" stroke="#2b1a10" stroke-width="1.2"/><path d="M-222.7 582.6L-211.8 604.4H-233.6Z" fill="#2a2556" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/><path d="M-222.7 573.7L-213.8 592.5H-231.6Z" fill="#3a3470" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/><path d="M-222.7 567.7L-216.3 582.6H-229.2Z" fill="#4d478a" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/><path d="M-222.7 569.7L-226.7 581.6M-222.7 576.6L-228.2 591.5" stroke="#8c88b8" stroke-width="1.5" stroke-linecap="round" opacity=".8"/>
<ellipse cx="-362.5" cy="619.1" rx="10.9" ry="2.7" fill="rgba(6,8,34,.42)"/>
<ellipse cx="-370.5" cy="618.1" rx="12.3" ry="2.8" fill="rgba(20,30,40,.35)"/><rect x="-376.1" y="608.1" width="5" height="10" fill="#352b4b" stroke="#2b1a10" stroke-width="1.4"/><path d="M-373.9 584.7L-361.6 609.2H-386.1Z" fill="#2a2556" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round"/><path d="M-373.9 574.6L-363.8 595.8H-383.9Z" fill="#3a3470" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round"/><path d="M-373.9 567.9L-366.6 584.7H-381.1Z" fill="#4d478a" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round"/><path d="M-373.9 570.2L-378.3 583.6M-373.9 578L-380 594.7" stroke="#8c88b8" stroke-width="1.7" stroke-linecap="round" opacity=".8"/>
<ellipse cx="-58.3" cy="628.9" rx="13" ry="3.2" fill="rgba(6,8,34,.42)"/>
<ellipse cx="-66.3" cy="627.9" rx="14.6" ry="3.3" fill="rgba(20,30,40,.35)"/><rect x="-73" y="616" width="6" height="11.9" fill="#352b4b" stroke="#2b1a10" stroke-width="1.7"/><path d="M-70.3 588.2L-55.7 617.3H-84.9Z" fill="#2a2556" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M-70.3 576.3L-58.4 601.4H-82.2Z" fill="#3a3470" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M-70.3 568.3L-61.7 588.2H-78.9Z" fill="#4d478a" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M-70.3 571L-75.6 586.9M-70.3 580.2L-77.6 600.1" stroke="#8c88b8" stroke-width="2" stroke-linecap="round" opacity=".8"/>
<ellipse cx="-70.4" cy="631.1" rx="13.4" ry="3.4" fill="rgba(6,8,34,.42)"/>
<ellipse cx="-78.4" cy="630.1" rx="15.1" ry="3.4" fill="rgba(20,30,40,.35)"/><rect x="-85.3" y="617.7" width="6.2" height="12.3" fill="#352b4b" stroke="#2b1a10" stroke-width="1.7"/><path d="M-82.5 588.9L-67.4 619.1H-97.6Z" fill="#2a2556" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><path d="M-82.5 576.6L-70.2 602.6H-94.8Z" fill="#3a3470" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><path d="M-82.5 568.4L-73.6 588.9H-91.4Z" fill="#4d478a" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><path d="M-82.5 571.1L-88 587.6M-82.5 580.7L-90 601.3" stroke="#8c88b8" stroke-width="2.1" stroke-linecap="round" opacity=".8"/>
<ellipse cx="-63.5" cy="634.2" rx="14.1" ry="3.5" fill="rgba(6,8,34,.42)"/>
<ellipse cx="-71.5" cy="633.2" rx="15.8" ry="3.6" fill="rgba(20,30,40,.35)"/><rect x="-78.7" y="620.3" width="6.5" height="12.9" fill="#352b4b" stroke="#2b1a10" stroke-width="1.8"/><path d="M-75.8 590.1L-60 621.7H-91.6Z" fill="#2a2556" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/><path d="M-75.8 577.1L-62.9 604.4H-88.7Z" fill="#3a3470" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/><path d="M-75.8 568.5L-66.5 590.1H-85.2Z" fill="#4d478a" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/><path d="M-75.8 571.4L-81.6 588.6M-75.8 581.4L-83.7 603" stroke="#8c88b8" stroke-width="2.2" stroke-linecap="round" opacity=".8"/>
<ellipse cx="-372.6" cy="635.6" rx="14.4" ry="3.6" fill="rgba(6,8,34,.42)"/>
<ellipse cx="-380.6" cy="634.6" rx="16.1" ry="3.7" fill="rgba(20,30,40,.35)"/><rect x="-388" y="621.4" width="6.6" height="13.2" fill="#352b4b" stroke="#2b1a10" stroke-width="1.8"/><path d="M-385.1 590.6L-368.9 622.9H-401.2Z" fill="#2a2556" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/><path d="M-385.1 577.4L-371.8 605.2H-398.3Z" fill="#3a3470" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/><path d="M-385.1 568.6L-375.5 590.6H-394.6Z" fill="#4d478a" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/><path d="M-385.1 571.5L-390.9 589.1M-385.1 581.8L-393.1 603.8" stroke="#8c88b8" stroke-width="2.2" stroke-linecap="round" opacity=".8"/>
<ellipse cx="-128.6" cy="658.6" rx="19.2" ry="4.8" fill="rgba(6,8,34,.42)"/>
<ellipse cx="-136.6" cy="657.6" rx="21.5" ry="4.9" fill="rgba(20,30,40,.35)"/><rect x="-146.4" y="639.9" width="8.8" height="17.6" fill="#352b4b" stroke="#2b1a10" stroke-width="2.4"/><path d="M-142.5 598.8L-121 641.9H-164.1Z" fill="#2a2556" stroke="#2b1a10" stroke-width="2.9" stroke-linejoin="round"/><path d="M-142.5 581.2L-124.9 618.4H-160.1Z" fill="#3a3470" stroke="#2b1a10" stroke-width="2.9" stroke-linejoin="round"/><path d="M-142.5 569.4L-129.8 598.8H-155.2Z" fill="#4d478a" stroke="#2b1a10" stroke-width="2.9" stroke-linejoin="round"/><path d="M-142.5 573.3L-150.3 596.8M-142.5 587L-153.3 616.4" stroke="#8c88b8" stroke-width="2.9" stroke-linecap="round" opacity=".8"/>
<ellipse cx="-73.1" cy="660.8" rx="19.6" ry="4.9" fill="rgba(6,8,34,.42)"/>
<ellipse cx="-81.1" cy="659.8" rx="22.1" ry="5" fill="rgba(20,30,40,.35)"/><rect x="-91.1" y="641.7" width="9" height="18.1" fill="#352b4b" stroke="#2b1a10" stroke-width="2.5"/><path d="M-87.1 599.6L-65 643.7H-109.2Z" fill="#2a2556" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><path d="M-87.1 581.5L-69 619.7H-105.1Z" fill="#3a3470" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><path d="M-87.1 569.5L-74 599.6H-100.1Z" fill="#4d478a" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><path d="M-87.1 573.5L-95.1 597.6M-87.1 587.6L-98.1 617.7" stroke="#8c88b8" stroke-width="3" stroke-linecap="round" opacity=".8"/>
<ellipse cx="-188" cy="664.8" rx="20.5" ry="5.1" fill="rgba(6,8,34,.42)"/>
<ellipse cx="-196" cy="663.8" rx="23" ry="5.2" fill="rgba(20,30,40,.35)"/><rect x="-206.5" y="644.9" width="9.4" height="18.8" fill="#352b4b" stroke="#2b1a10" stroke-width="2.6"/><path d="M-202.3 601L-179.3 647H-225.3Z" fill="#2a2556" stroke="#2b1a10" stroke-width="3.1" stroke-linejoin="round"/><path d="M-202.3 582.2L-183.5 621.9H-221.1Z" fill="#3a3470" stroke="#2b1a10" stroke-width="3.1" stroke-linejoin="round"/><path d="M-202.3 569.6L-188.7 601H-215.9Z" fill="#4d478a" stroke="#2b1a10" stroke-width="3.1" stroke-linejoin="round"/><path d="M-202.3 573.8L-210.7 598.9M-202.3 588.5L-213.8 619.8" stroke="#8c88b8" stroke-width="3.1" stroke-linecap="round" opacity=".8"/>
<ellipse cx="10" cy="665" rx="18" ry="4.5" fill="rgba(6,8,34,.42)"/>
<ellipse cx="2" cy="664" rx="20.2" ry="4.6" fill="rgba(20,30,40,.35)"/><rect x="-7.2" y="647.4" width="8.3" height="16.6" fill="#352b4b" stroke="#2b1a10" stroke-width="2.3"/><path d="M-3.5 608.8L16.7 649.3H-23.8Z" fill="#2a2556" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/><path d="M-3.5 592.2L13 627.2H-20.1Z" fill="#3a3470" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/><path d="M-3.5 581.2L8.4 608.8H-15.5Z" fill="#4d478a" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/><path d="M-3.5 584.9L-10.9 607M-3.5 597.8L-13.6 625.4" stroke="#8c88b8" stroke-width="2.8" stroke-linecap="round" opacity=".8"/>
<ellipse cx="-199.1" cy="669.3" rx="21.4" ry="5.4" fill="rgba(6,8,34,.42)"/>
<ellipse cx="-207.1" cy="668.3" rx="24.1" ry="5.5" fill="rgba(20,30,40,.35)"/><rect x="-218" y="648.6" width="9.8" height="19.7" fill="#352b4b" stroke="#2b1a10" stroke-width="2.7"/><path d="M-213.7 602.6L-189.6 650.8H-237.7Z" fill="#2a2556" stroke="#2b1a10" stroke-width="3.3" stroke-linejoin="round"/><path d="M-213.7 582.9L-194 624.5H-233.4Z" fill="#3a3470" stroke="#2b1a10" stroke-width="3.3" stroke-linejoin="round"/><path d="M-213.7 569.8L-199.4 602.6H-227.9Z" fill="#4d478a" stroke="#2b1a10" stroke-width="3.3" stroke-linejoin="round"/><path d="M-213.7 574.2L-222.4 600.4M-213.7 589.5L-225.7 622.3" stroke="#8c88b8" stroke-width="3.3" stroke-linecap="round" opacity=".8"/>
<ellipse cx="-12.8" cy="672.4" rx="22.1" ry="5.5" fill="rgba(6,8,34,.42)"/>
<ellipse cx="-20.8" cy="671.4" rx="24.8" ry="5.6" fill="rgba(20,30,40,.35)"/><rect x="-32.1" y="651.1" width="10.1" height="20.3" fill="#352b4b" stroke="#2b1a10" stroke-width="2.8"/><path d="M-27.6 603.7L-2.8 653.3H-52.4Z" fill="#2a2556" stroke="#2b1a10" stroke-width="3.4" stroke-linejoin="round"/><path d="M-27.6 583.4L-7.3 626.3H-47.8Z" fill="#3a3470" stroke="#2b1a10" stroke-width="3.4" stroke-linejoin="round"/><path d="M-27.6 569.9L-12.9 603.7H-42.2Z" fill="#4d478a" stroke="#2b1a10" stroke-width="3.4" stroke-linejoin="round"/><path d="M-27.6 574.4L-36.6 601.5M-27.6 590.2L-40 624" stroke="#8c88b8" stroke-width="3.4" stroke-linecap="round" opacity=".8"/>
<ellipse cx="-110.8" cy="680.6" rx="22.5" ry="5.6" fill="rgba(6,8,34,.42)"/>
<ellipse cx="-118.8" cy="679.6" rx="25.3" ry="5.8" fill="rgba(20,30,40,.35)"/><rect x="-130.3" y="658.9" width="10.4" height="20.7" fill="#352b4b" stroke="#2b1a10" stroke-width="2.9"/><path d="M-125.7 610.6L-100.4 661.2H-151Z" fill="#2a2556" stroke="#2b1a10" stroke-width="3.5" stroke-linejoin="round"/><path d="M-125.7 589.9L-105 633.6H-146.4Z" fill="#3a3470" stroke="#2b1a10" stroke-width="3.5" stroke-linejoin="round"/><path d="M-125.7 576.1L-110.8 610.6H-140.7Z" fill="#4d478a" stroke="#2b1a10" stroke-width="3.5" stroke-linejoin="round"/><path d="M-125.7 580.7L-134.9 608.3M-125.7 596.8L-138.4 631.3" stroke="#8c88b8" stroke-width="3.5" stroke-linecap="round" opacity=".8"/>
<ellipse cx="-65.4" cy="690.1" rx="22.5" ry="5.6" fill="rgba(6,8,34,.42)"/>
<ellipse cx="-73.4" cy="689.1" rx="25.3" ry="5.8" fill="rgba(20,30,40,.35)"/><rect x="-84.9" y="668.4" width="10.4" height="20.7" fill="#352b4b" stroke="#2b1a10" stroke-width="2.9"/><path d="M-80.3 620.1L-55 670.7H-105.6Z" fill="#2a2556" stroke="#2b1a10" stroke-width="3.5" stroke-linejoin="round"/><path d="M-80.3 599.4L-59.6 643.1H-101Z" fill="#3a3470" stroke="#2b1a10" stroke-width="3.5" stroke-linejoin="round"/><path d="M-80.3 585.6L-65.3 620.1H-95.2Z" fill="#4d478a" stroke="#2b1a10" stroke-width="3.5" stroke-linejoin="round"/><path d="M-80.3 590.2L-89.5 617.8M-80.3 606.3L-92.9 640.8" stroke="#8c88b8" stroke-width="3.5" stroke-linecap="round" opacity=".8"/>
<ellipse cx="-41" cy="501" rx="14" ry="3.5" fill="rgba(6,8,34,.42)"/>
<ellipse cx="-44" cy="500" rx="16.5" ry="3.9" fill="rgba(30,20,50,.3)"/><path d="M-62.7 498.9L-59.4 485.7L-48.4 478L-35.2 481.3L-29.7 493.4L-33 500Z" fill="#686b88" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/><path d="M-58.3 486.8L-48.4 480.2L-46.2 487.9L-57.2 496.7Z" fill="#4d4f6e"/>
<ellipse cx="-183" cy="503" rx="12.6" ry="3.2" fill="rgba(6,8,34,.42)"/>
<ellipse cx="-186" cy="502" rx="14.9" ry="3.5" fill="rgba(30,20,50,.3)"/><path d="M-202.8 501L-199.9 489.1L-190 482.2L-178.1 485.2L-173.1 496.1L-176.1 502Z" fill="#686b88" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><path d="M-198.9 490.1L-190 484.2L-188 491.1L-197.9 499Z" fill="#4d4f6e"/>
<ellipse cx="-117" cy="591" rx="11.2" ry="2.8" fill="rgba(6,8,34,.42)"/>
<ellipse cx="-120" cy="590" rx="13.2" ry="3.1" fill="rgba(30,20,50,.3)"/><path d="M-135 589.1L-132.3 578.6L-123.5 572.4L-113 575L-108.6 584.7L-111.2 590Z" fill="#686b88" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/><path d="M-131.4 579.4L-123.5 574.2L-121.8 580.3L-130.6 587.4Z" fill="#4d4f6e"/>
<ellipse cx="-5" cy="593" rx="11.2" ry="2.8" fill="rgba(6,8,34,.42)"/>
<ellipse cx="-8" cy="592" rx="13.2" ry="3.1" fill="rgba(30,20,50,.3)"/><path d="M-23 591.1L-20.3 580.6L-11.5 574.4L-1 577L3.4 586.7L0.8 592Z" fill="#686b88" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/><path d="M-19.4 581.4L-11.5 576.2L-9.8 582.3L-18.6 589.4Z" fill="#4d4f6e"/>
<path d="M-28 504 Q-24 497 -20 504 Z" fill="#6e221e" stroke="#2b1a10" stroke-width="1.3" stroke-linejoin="round"/>
<circle cx="-25" cy="501" r="0.8" fill="#fff"/>
<path d="M-24 504 v3" fill="none" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-100 596 Q-96 589 -92 596 Z" fill="#6e221e" stroke="#2b1a10" stroke-width="1.3" stroke-linejoin="round"/>
<circle cx="-97" cy="593" r="0.8" fill="#fff"/>
<path d="M-96 596 v3" fill="none" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-218 506 Q-214 499 -210 506 Z" fill="#6e221e" stroke="#2b1a10" stroke-width="1.3" stroke-linejoin="round"/>
<circle cx="-215" cy="503" r="0.8" fill="#fff"/>
<path d="M-214 506 v3" fill="none" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="18" cy="91" rx="18" ry="3.4" fill="rgba(6,8,34,.42)"/>
<path d="M14 90 L16 66" fill="none" stroke="#2b1a10" stroke-width="5.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M14 90 L16 66" fill="none" stroke="#6c5c88" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M38 92 L40 80" fill="none" stroke="#2b1a10" stroke-width="5.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M38 92 L40 80" fill="none" stroke="#6c5c88" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M16 70 L34 84 L32 89 L15 76 Z" fill="#4f4268" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M22 94 l18 -2 l1 4 l-18 2 z" fill="#6c5c88" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="26" cy="179" rx="18" ry="3.4" fill="rgba(6,8,34,.42)"/>
<path d="M22 178 L20 154" fill="none" stroke="#2b1a10" stroke-width="5.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M22 178 L20 154" fill="none" stroke="#6c5c88" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-2 180 L-4 168" fill="none" stroke="#2b1a10" stroke-width="5.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-2 180 L-4 168" fill="none" stroke="#6c5c88" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M20 158 L2 172 L4 177 L21 164 Z" fill="#4f4268" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M14 182 l-18 -2 l-1 4 l18 2 z" fill="#6c5c88" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="24" cy="497" rx="18" ry="3.4" fill="rgba(6,8,34,.42)"/>
<path d="M20 496 L22 472" fill="none" stroke="#2b1a10" stroke-width="5.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M20 496 L22 472" fill="none" stroke="#6c5c88" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M44 498 L46 486" fill="none" stroke="#2b1a10" stroke-width="5.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M44 498 L46 486" fill="none" stroke="#6c5c88" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M22 476 L40 490 L38 495 L21 482 Z" fill="#4f4268" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M28 500 l18 -2 l1 4 l-18 2 z" fill="#6c5c88" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="18" cy="595" rx="18" ry="3.4" fill="rgba(6,8,34,.42)"/>
<path d="M14 594 L12 570" fill="none" stroke="#2b1a10" stroke-width="5.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M14 594 L12 570" fill="none" stroke="#6c5c88" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-10 596 L-12 584" fill="none" stroke="#2b1a10" stroke-width="5.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-10 596 L-12 584" fill="none" stroke="#6c5c88" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M12 574 L-6 588 L-4 593 L13 580 Z" fill="#4f4268" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M6 598 l-18 -2 l-1 4 l18 2 z" fill="#6c5c88" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-60" cy="92" rx="18" ry="5.5" fill="#0c0d19" opacity="0.55"/>
<ellipse cx="-60" cy="92" rx="10" ry="3" fill="#2b1a10" opacity="0.5"/>
<circle cx="-54" cy="89" r="1.6" fill="#ff9f2e" opacity="0.9"/>
<circle cx="-67" cy="91" r="1.2" fill="#ffcf70" opacity="0.9"/>
<ellipse cx="-30" cy="164" rx="14.4" ry="4.4" fill="#0c0d19" opacity="0.55"/>
<ellipse cx="-30" cy="164" rx="8" ry="2.4" fill="#2b1a10" opacity="0.5"/>
<circle cx="-25.2" cy="161" r="1.6" fill="#ff9f2e" opacity="0.9"/>
<circle cx="-35.6" cy="163" r="1.2" fill="#ffcf70" opacity="0.9"/>
<ellipse cx="-120" cy="100" rx="12.6" ry="3.9" fill="#0c0d19" opacity="0.55"/>
<ellipse cx="-120" cy="100" rx="7" ry="2.1" fill="#2b1a10" opacity="0.5"/>
<circle cx="-115.8" cy="97" r="1.6" fill="#ff9f2e" opacity="0.9"/>
<circle cx="-124.9" cy="99" r="1.2" fill="#ffcf70" opacity="0.9"/>
<ellipse cx="-91" cy="567.5" rx="8.1" ry="2" fill="rgba(6,8,34,.42)"/>
<ellipse cx="-92" cy="565" rx="8.1" ry="2.5" fill="#7f7a9c" stroke="#2b1a10" stroke-width="1.6"/>
<path d="M-96.1 564 Q-95.6 558.8 -92 558.8 Q-88.4 558.8 -87.9 564 Z" fill="#a09cba" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M-96 562.6 H-88" fill="none" stroke="#8e2f42" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-302" cy="47" rx="24.2" ry="5" fill="rgba(6,8,34,.42)"/>
<ellipse cx="-310" cy="46" rx="27.2" ry="5.7" fill="rgba(20,30,40,.35)"/><path d="M-322.5 46L-320.5 14.7H-310L-307.9 46Z" fill="#4f4268" stroke="#2b1a10" stroke-width="3.1" stroke-linejoin="round"/><circle cx="-330.9" cy="0" r="18.8" fill="#52296a" stroke="#2b1a10" stroke-width="3.1"/><circle cx="-301.6" cy="-2.1" r="19.9" fill="#52296a" stroke="#2b1a10" stroke-width="3.1"/><circle cx="-316.3" cy="-18.8" r="23" fill="#6a3d86" stroke="#2b1a10" stroke-width="3.1"/><path d="M-330.9 -20.9Q-322.5 -33.4 -307.9 -31.3" stroke="#8a63a6" stroke-width="5.2" fill="none" stroke-linecap="round" opacity=".9"/><circle cx="-324.6" cy="-4.2" r="3.1" fill="#c4ad5e"/><circle cx="-299.6" cy="4.2" r="3.1" fill="#c4ad5e"/>
<ellipse cx="-242" cy="41" rx="20.9" ry="5" fill="rgba(6,8,34,.42)"/>
<ellipse cx="-250" cy="40" rx="23.5" ry="5" fill="rgba(20,30,40,.35)"/><path d="M-260.8 40L-259 12.9H-250L-248.2 40Z" fill="#4f4268" stroke="#2b1a10" stroke-width="2.7" stroke-linejoin="round"/><circle cx="-268.1" cy="0.3" r="16.2" fill="#3a2f72" stroke="#2b1a10" stroke-width="2.7"/><circle cx="-242.8" cy="-1.5" r="17.1" fill="#3a2f72" stroke="#2b1a10" stroke-width="2.7"/><circle cx="-255.4" cy="-16" r="19.9" fill="#524590" stroke="#2b1a10" stroke-width="2.7"/><path d="M-268.1 -17.8Q-260.8 -28.6 -248.2 -26.8" stroke="#7468b0" stroke-width="4.5" fill="none" stroke-linecap="round" opacity=".9"/><circle cx="-262.6" cy="-3.3" r="2.7" fill="#c4ad5e"/><circle cx="-241" cy="3.9" r="2.7" fill="#c4ad5e"/>
<ellipse cx="-187" cy="48" rx="25.3" ry="5" fill="rgba(6,8,34,.42)"/>
<ellipse cx="-195" cy="47" rx="28.4" ry="6" fill="rgba(20,30,40,.35)"/><path d="M-208.1 47L-205.9 14.2H-195L-192.8 47Z" fill="#4f4268" stroke="#2b1a10" stroke-width="3.3" stroke-linejoin="round"/><circle cx="-216.9" cy="-1.1" r="19.7" fill="#432460" stroke="#2b1a10" stroke-width="3.3"/><circle cx="-186.3" cy="-3.3" r="20.8" fill="#432460" stroke="#2b1a10" stroke-width="3.3"/><circle cx="-201.6" cy="-20.7" r="24" fill="#5c3478" stroke="#2b1a10" stroke-width="3.3"/><path d="M-216.9 -22.9Q-208.1 -36 -192.8 -33.8" stroke="#7c58a0" stroke-width="5.5" fill="none" stroke-linecap="round" opacity=".9"/><circle cx="-210.3" cy="-5.4" r="3.3" fill="#c4ad5e"/><circle cx="-184.1" cy="3.3" r="3.3" fill="#c4ad5e"/>
<ellipse cx="-132" cy="42" rx="22" ry="5" fill="rgba(6,8,34,.42)"/>
<ellipse cx="-140" cy="41" rx="24.7" ry="5.2" fill="rgba(20,30,40,.35)"/><path d="M-151.4 41L-149.5 12.5H-140L-138.1 41Z" fill="#4f4268" stroke="#2b1a10" stroke-width="2.9" stroke-linejoin="round"/><circle cx="-159" cy="-0.8" r="17.1" fill="#4a2a5c" stroke="#2b1a10" stroke-width="2.9"/><circle cx="-132.4" cy="-2.7" r="18.1" fill="#4a2a5c" stroke="#2b1a10" stroke-width="2.9"/><circle cx="-145.7" cy="-17.9" r="20.9" fill="#64407a" stroke="#2b1a10" stroke-width="2.9"/><path d="M-159 -19.8Q-151.4 -31.2 -138.1 -29.3" stroke="#8a68a0" stroke-width="4.8" fill="none" stroke-linecap="round" opacity=".9"/><circle cx="-153.3" cy="-4.6" r="2.9" fill="#c4ad5e"/><circle cx="-130.5" cy="3" r="2.9" fill="#c4ad5e"/>
<ellipse cx="498" cy="45" rx="20.9" ry="5" fill="rgba(6,8,34,.42)"/>
<ellipse cx="490" cy="44" rx="23.5" ry="5" fill="rgba(20,30,40,.35)"/><path d="M479.2 44L481 16.9H490L491.8 44Z" fill="#4f4268" stroke="#2b1a10" stroke-width="2.7" stroke-linejoin="round"/><circle cx="472" cy="4.3" r="16.2" fill="#432460" stroke="#2b1a10" stroke-width="2.7"/><circle cx="497.2" cy="2.5" r="17.1" fill="#432460" stroke="#2b1a10" stroke-width="2.7"/><circle cx="484.6" cy="-12" r="19.9" fill="#5c3478" stroke="#2b1a10" stroke-width="2.7"/><path d="M472 -13.8Q479.2 -24.6 491.8 -22.8" stroke="#7c58a0" stroke-width="4.5" fill="none" stroke-linecap="round" opacity=".9"/><circle cx="477.4" cy="0.7" r="2.7" fill="#c4ad5e"/><circle cx="499" cy="7.9" r="2.7" fill="#c4ad5e"/>
<ellipse cx="638" cy="47" rx="22" ry="5" fill="rgba(6,8,34,.42)"/>
<ellipse cx="630" cy="46" rx="24.7" ry="5.2" fill="rgba(20,30,40,.35)"/><path d="M618.6 46L620.5 17.5H630L631.9 46Z" fill="#4f4268" stroke="#2b1a10" stroke-width="2.9" stroke-linejoin="round"/><circle cx="611" cy="4.2" r="17.1" fill="#52296a" stroke="#2b1a10" stroke-width="2.9"/><circle cx="637.6" cy="2.3" r="18.1" fill="#52296a" stroke="#2b1a10" stroke-width="2.9"/><circle cx="624.3" cy="-12.9" r="20.9" fill="#6a3d86" stroke="#2b1a10" stroke-width="2.9"/><path d="M611 -14.8Q618.6 -26.2 631.9 -24.3" stroke="#8a63a6" stroke-width="4.8" fill="none" stroke-linecap="round" opacity=".9"/><circle cx="616.7" cy="0.4" r="2.9" fill="#c4ad5e"/><circle cx="639.5" cy="8" r="2.9" fill="#c4ad5e"/>
<ellipse cx="676" cy="46" rx="18.7" ry="5" fill="rgba(6,8,34,.42)"/>
<ellipse cx="668" cy="45" rx="21" ry="4.4" fill="rgba(20,30,40,.35)"/><path d="M658.3 45L659.9 20.8H668L669.6 45Z" fill="#4f4268" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/><circle cx="651.9" cy="9.5" r="14.5" fill="#3a2f72" stroke="#2b1a10" stroke-width="2.4"/><circle cx="674.5" cy="7.9" r="15.3" fill="#3a2f72" stroke="#2b1a10" stroke-width="2.4"/><circle cx="663.2" cy="-5.1" r="17.8" fill="#524590" stroke="#2b1a10" stroke-width="2.4"/><path d="M651.9 -6.7Q658.3 -16.4 669.6 -14.8" stroke="#7468b0" stroke-width="4" fill="none" stroke-linecap="round" opacity=".9"/><circle cx="656.7" cy="6.2" r="2.4" fill="#c4ad5e"/><circle cx="676.1" cy="12.7" r="2.4" fill="#c4ad5e"/>
<ellipse cx="844" cy="48" rx="23.1" ry="5" fill="rgba(6,8,34,.42)"/>
<ellipse cx="836" cy="47" rx="25.9" ry="5.5" fill="rgba(20,30,40,.35)"/><path d="M824 47L826 17.1H836L838 47Z" fill="#4f4268" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><circle cx="816.1" cy="3.1" r="18" fill="#432460" stroke="#2b1a10" stroke-width="3"/><circle cx="844" cy="1.1" r="19" fill="#432460" stroke="#2b1a10" stroke-width="3"/><circle cx="830" cy="-14.8" r="21.9" fill="#5c3478" stroke="#2b1a10" stroke-width="3"/><path d="M816.1 -16.8Q824 -28.8 838 -26.8" stroke="#7c58a0" stroke-width="5" fill="none" stroke-linecap="round" opacity=".9"/><circle cx="822" cy="-0.9" r="3" fill="#c4ad5e"/><circle cx="846" cy="7.1" r="3" fill="#c4ad5e"/>
<ellipse cx="888" cy="41" rx="25.3" ry="5" fill="rgba(6,8,34,.42)"/>
<ellipse cx="880" cy="40" rx="28.4" ry="6" fill="rgba(20,30,40,.35)"/><path d="M866.9 40L869.1 7.2H880L882.2 40Z" fill="#4f4268" stroke="#2b1a10" stroke-width="3.3" stroke-linejoin="round"/><circle cx="858.2" cy="-8.1" r="19.7" fill="#52296a" stroke="#2b1a10" stroke-width="3.3"/><circle cx="888.7" cy="-10.3" r="20.8" fill="#52296a" stroke="#2b1a10" stroke-width="3.3"/><circle cx="873.4" cy="-27.7" r="24" fill="#6a3d86" stroke="#2b1a10" stroke-width="3.3"/><path d="M858.2 -29.9Q866.9 -43 882.2 -40.8" stroke="#8a63a6" stroke-width="5.5" fill="none" stroke-linecap="round" opacity=".9"/><circle cx="864.7" cy="-12.4" r="3.3" fill="#c4ad5e"/><circle cx="890.9" cy="-3.7" r="3.3" fill="#c4ad5e"/>
<ellipse cx="948" cy="47" rx="22" ry="5" fill="rgba(6,8,34,.42)"/>
<ellipse cx="940" cy="46" rx="24.7" ry="5.2" fill="rgba(20,30,40,.35)"/><path d="M928.6 46L930.5 17.5H940L941.9 46Z" fill="#4f4268" stroke="#2b1a10" stroke-width="2.9" stroke-linejoin="round"/><circle cx="921" cy="4.2" r="17.1" fill="#3a2f72" stroke="#2b1a10" stroke-width="2.9"/><circle cx="947.6" cy="2.3" r="18.1" fill="#3a2f72" stroke="#2b1a10" stroke-width="2.9"/><circle cx="934.3" cy="-12.9" r="20.9" fill="#524590" stroke="#2b1a10" stroke-width="2.9"/><path d="M921 -14.8Q928.6 -26.2 941.9 -24.3" stroke="#7468b0" stroke-width="4.8" fill="none" stroke-linecap="round" opacity=".9"/><circle cx="926.7" cy="0.4" r="2.9" fill="#c4ad5e"/><circle cx="949.5" cy="8" r="2.9" fill="#c4ad5e"/>
<ellipse cx="1018" cy="43" rx="24.2" ry="5" fill="rgba(6,8,34,.42)"/>
<ellipse cx="1010" cy="42" rx="27.2" ry="5.7" fill="rgba(20,30,40,.35)"/><path d="M997.5 42L999.6 10.7H1010L1012.1 42Z" fill="#4f4268" stroke="#2b1a10" stroke-width="3.1" stroke-linejoin="round"/><circle cx="989.1" cy="-4" r="18.8" fill="#432460" stroke="#2b1a10" stroke-width="3.1"/><circle cx="1018.4" cy="-6.1" r="19.9" fill="#432460" stroke="#2b1a10" stroke-width="3.1"/><circle cx="1003.7" cy="-22.8" r="23" fill="#5c3478" stroke="#2b1a10" stroke-width="3.1"/><path d="M989.1 -24.9Q997.5 -37.4 1012.1 -35.3" stroke="#7c58a0" stroke-width="5.2" fill="none" stroke-linecap="round" opacity=".9"/><circle cx="995.4" cy="-8.2" r="3.1" fill="#c4ad5e"/><circle cx="1020.5" cy="0.2" r="3.1" fill="#c4ad5e"/>
<ellipse cx="1098" cy="47" rx="20.9" ry="5" fill="rgba(6,8,34,.42)"/>
<ellipse cx="1090" cy="46" rx="23.5" ry="5" fill="rgba(20,30,40,.35)"/><path d="M1079.2 46L1081 18.9H1090L1091.8 46Z" fill="#4f4268" stroke="#2b1a10" stroke-width="2.7" stroke-linejoin="round"/><circle cx="1072" cy="6.3" r="16.2" fill="#4a2a5c" stroke="#2b1a10" stroke-width="2.7"/><circle cx="1097.2" cy="4.5" r="17.1" fill="#4a2a5c" stroke="#2b1a10" stroke-width="2.7"/><circle cx="1084.6" cy="-10" r="19.9" fill="#64407a" stroke="#2b1a10" stroke-width="2.7"/><path d="M1072 -11.8Q1079.2 -22.6 1091.8 -20.8" stroke="#8a68a0" stroke-width="4.5" fill="none" stroke-linecap="round" opacity=".9"/><circle cx="1077.4" cy="2.7" r="2.7" fill="#c4ad5e"/><circle cx="1099" cy="9.9" r="2.7" fill="#c4ad5e"/>
<ellipse cx="1178" cy="43" rx="25.3" ry="5" fill="rgba(6,8,34,.42)"/>
<ellipse cx="1170" cy="42" rx="28.4" ry="6" fill="rgba(20,30,40,.35)"/><path d="M1156.9 42L1159.1 9.2H1170L1172.2 42Z" fill="#4f4268" stroke="#2b1a10" stroke-width="3.3" stroke-linejoin="round"/><circle cx="1148.2" cy="-6.1" r="19.7" fill="#52296a" stroke="#2b1a10" stroke-width="3.3"/><circle cx="1178.7" cy="-8.3" r="20.8" fill="#52296a" stroke="#2b1a10" stroke-width="3.3"/><circle cx="1163.4" cy="-25.7" r="24" fill="#6a3d86" stroke="#2b1a10" stroke-width="3.3"/><path d="M1148.2 -27.9Q1156.9 -41 1172.2 -38.8" stroke="#8a63a6" stroke-width="5.5" fill="none" stroke-linecap="round" opacity=".9"/><circle cx="1154.7" cy="-10.4" r="3.3" fill="#c4ad5e"/><circle cx="1180.9" cy="-1.7" r="3.3" fill="#c4ad5e"/>
<path d="M446 95Q463 92.6 480 70Q514 92.6 548 82" fill="none" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M451.2 92.5 L457.8 92.5 L454.5 100.8 Z" fill="#8e2f42" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<circle cx="463" cy="96.6" r="12" fill="#ffd36a" opacity="0.10500000000000001"/>
<circle cx="463" cy="96.6" r="8.2" fill="#ffd36a" opacity="0.15000000000000002"/>
<circle cx="463" cy="96.6" r="4.8" fill="#ffd36a" opacity="0.24"/>
<path d="M468.2 80 L474.8 80 L471.5 88.3 Z" fill="#4d6679" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M499.4 81.4 L506 81.4 L502.7 89.6 Z" fill="#6a2c4a" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M510.7 84.3 L517.3 84.3 L514 92.5 Z" fill="#8e2f42" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<circle cx="536.7" cy="93.6" r="12" fill="#ffd36a" opacity="0.10500000000000001"/>
<circle cx="536.7" cy="93.6" r="8.2" fill="#ffd36a" opacity="0.15000000000000002"/>
<circle cx="536.7" cy="93.6" r="4.8" fill="#ffd36a" opacity="0.24"/>
<path d="M334 96Q323 87.1 312 70" fill="none" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M323.7 89.1 L329.7 89.1 L326.7 96.6 Z" fill="#8e2f42" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M316.3 80.5 L322.3 80.5 L319.3 88 Z" fill="#c4ad5e" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M598 86Q624 86 650 62Q675 74.5 700 66" fill="none" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M605.1 85 L611.7 85 L608.4 93.3 Z" fill="#8e2f42" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<circle cx="618.8" cy="91.2" r="12" fill="#ffd36a" opacity="0.10500000000000001"/>
<circle cx="618.8" cy="91.2" r="8.2" fill="#ffd36a" opacity="0.15000000000000002"/>
<circle cx="618.8" cy="91.2" r="4.8" fill="#ffd36a" opacity="0.24"/>
<path d="M625.9 77.4 L632.5 77.4 L629.2 85.6 Z" fill="#4d6679" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M656.7 66.2 L663.3 66.2 L660 74.4 Z" fill="#6a2c4a" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M666.7 68.7 L673.3 68.7 L670 76.9 Z" fill="#8e2f42" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<circle cx="690" cy="77.6" r="12" fill="#ffd36a" opacity="0.10500000000000001"/>
<circle cx="690" cy="77.6" r="8.2" fill="#ffd36a" opacity="0.15000000000000002"/>
<circle cx="690" cy="77.6" r="4.8" fill="#ffd36a" opacity="0.24"/>
<ellipse cx="-14" cy="667" rx="20" ry="5" fill="rgba(6,8,34,.42)"/>
<ellipse cx="-20" cy="672" rx="16.1" ry="3.4" fill="rgba(20,30,40,.35)"/><path d="M-27.4 672L-26.2 653.4H-20L-18.8 672Z" fill="#4f4268" stroke="#2b1a10" stroke-width="1.9" stroke-linejoin="round"/><circle cx="-32.4" cy="644.7" r="11.2" fill="#52296a" stroke="#2b1a10" stroke-width="1.9"/><circle cx="-15" cy="643.5" r="11.8" fill="#52296a" stroke="#2b1a10" stroke-width="1.9"/><circle cx="-23.7" cy="633.6" r="13.6" fill="#6a3d86" stroke="#2b1a10" stroke-width="1.9"/><path d="M-32.4 632.3Q-27.4 624.9 -18.8 626.1" stroke="#8a63a6" stroke-width="3.1" fill="none" stroke-linecap="round" opacity=".9"/><circle cx="-28.7" cy="642.2" r="1.9" fill="#c4ad5e"/><circle cx="-13.8" cy="647.2" r="1.9" fill="#c4ad5e"/>
<circle cx="-28" cy="646" r="2" fill="#8e2f42" stroke="#2b1a10" stroke-width="1"/>
<ellipse cx="54.7" cy="667" rx="20" ry="5" fill="rgba(6,8,34,.42)"/>
<ellipse cx="48.7" cy="672" rx="16.1" ry="3.4" fill="rgba(20,30,40,.35)"/><path d="M41.2 672L42.5 653.4H48.7L49.9 672Z" fill="#4f4268" stroke="#2b1a10" stroke-width="1.9" stroke-linejoin="round"/><circle cx="36.3" cy="644.7" r="11.2" fill="#52296a" stroke="#2b1a10" stroke-width="1.9"/><circle cx="53.6" cy="643.5" r="11.8" fill="#52296a" stroke="#2b1a10" stroke-width="1.9"/><circle cx="44.9" cy="633.6" r="13.6" fill="#6a3d86" stroke="#2b1a10" stroke-width="1.9"/><path d="M36.3 632.3Q41.2 624.9 49.9 626.1" stroke="#8a63a6" stroke-width="3.1" fill="none" stroke-linecap="round" opacity=".9"/><circle cx="40" cy="642.2" r="1.9" fill="#c4ad5e"/><circle cx="54.9" cy="647.2" r="1.9" fill="#c4ad5e"/>
<circle cx="40.7" cy="646" r="2" fill="#8e2f42" stroke="#2b1a10" stroke-width="1"/>
<ellipse cx="113.6" cy="667" rx="20" ry="5" fill="rgba(6,8,34,.42)"/>
<ellipse cx="107.6" cy="672" rx="16.1" ry="3.4" fill="rgba(20,30,40,.35)"/><path d="M100.2 672L101.4 653.4H107.6L108.9 672Z" fill="#4f4268" stroke="#2b1a10" stroke-width="1.9" stroke-linejoin="round"/><circle cx="95.2" cy="644.7" r="11.2" fill="#3a2f72" stroke="#2b1a10" stroke-width="1.9"/><circle cx="112.6" cy="643.5" r="11.8" fill="#3a2f72" stroke="#2b1a10" stroke-width="1.9"/><circle cx="103.9" cy="633.6" r="13.6" fill="#524590" stroke="#2b1a10" stroke-width="1.9"/><path d="M95.2 632.3Q100.2 624.9 108.9 626.1" stroke="#7468b0" stroke-width="3.1" fill="none" stroke-linecap="round" opacity=".9"/><circle cx="98.9" cy="642.2" r="1.9" fill="#c4ad5e"/><circle cx="113.8" cy="647.2" r="1.9" fill="#c4ad5e"/>
<circle cx="99.6" cy="646" r="2" fill="#8e2f42" stroke="#2b1a10" stroke-width="1"/>
<ellipse cx="166.9" cy="667" rx="20" ry="5" fill="rgba(6,8,34,.42)"/>
<ellipse cx="160.9" cy="668" rx="20.9" ry="3.8" fill="rgba(20,30,40,.35)"/><circle cx="149.5" cy="657.6" r="12.4" fill="#52296a" stroke="#2b1a10" stroke-width="2.9"/><circle cx="172.3" cy="657.6" r="13.3" fill="#52296a" stroke="#2b1a10" stroke-width="2.9"/><circle cx="160.9" cy="650.9" r="14.3" fill="#6a3d86" stroke="#2b1a10" stroke-width="2.9"/><path d="M151.4 648.1Q157.1 641.4 165.6 642.4" stroke="#8a63a6" stroke-width="3.8" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="232.2" cy="667" rx="20" ry="5" fill="rgba(6,8,34,.42)"/>
<ellipse cx="226.2" cy="672" rx="16.1" ry="3.4" fill="rgba(20,30,40,.35)"/><path d="M218.8 672L220 653.4H226.2L227.4 672Z" fill="#4f4268" stroke="#2b1a10" stroke-width="1.9" stroke-linejoin="round"/><circle cx="213.8" cy="644.7" r="11.2" fill="#52296a" stroke="#2b1a10" stroke-width="1.9"/><circle cx="231.2" cy="643.5" r="11.8" fill="#52296a" stroke="#2b1a10" stroke-width="1.9"/><circle cx="222.5" cy="633.6" r="13.6" fill="#6a3d86" stroke="#2b1a10" stroke-width="1.9"/><path d="M213.8 632.3Q218.8 624.9 227.4 626.1" stroke="#8a63a6" stroke-width="3.1" fill="none" stroke-linecap="round" opacity=".9"/><circle cx="217.5" cy="642.2" r="1.9" fill="#c4ad5e"/><circle cx="232.4" cy="647.2" r="1.9" fill="#c4ad5e"/>
<circle cx="218.2" cy="646" r="2" fill="#8e2f42" stroke="#2b1a10" stroke-width="1"/>
<ellipse cx="525.5" cy="667" rx="20" ry="5" fill="rgba(6,8,34,.42)"/>
<ellipse cx="519.5" cy="668" rx="20.9" ry="3.8" fill="rgba(20,30,40,.35)"/><circle cx="508.1" cy="657.6" r="12.4" fill="#52296a" stroke="#2b1a10" stroke-width="2.9"/><circle cx="530.9" cy="657.6" r="13.3" fill="#52296a" stroke="#2b1a10" stroke-width="2.9"/><circle cx="519.5" cy="650.9" r="14.3" fill="#6a3d86" stroke="#2b1a10" stroke-width="2.9"/><path d="M510 648.1Q515.7 641.4 524.2 642.4" stroke="#8a63a6" stroke-width="3.8" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="589.5" cy="667" rx="20" ry="5" fill="rgba(6,8,34,.42)"/>
<ellipse cx="583.5" cy="668" rx="20.9" ry="3.8" fill="rgba(20,30,40,.35)"/><circle cx="572.1" cy="657.6" r="12.4" fill="#52296a" stroke="#2b1a10" stroke-width="2.9"/><circle cx="594.9" cy="657.6" r="13.3" fill="#52296a" stroke="#2b1a10" stroke-width="2.9"/><circle cx="583.5" cy="650.9" r="14.3" fill="#6a3d86" stroke="#2b1a10" stroke-width="2.9"/><path d="M574 648.1Q579.7 641.4 588.3 642.4" stroke="#8a63a6" stroke-width="3.8" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="645" cy="667" rx="20" ry="5" fill="rgba(6,8,34,.42)"/>
<ellipse cx="639" cy="672" rx="16.1" ry="3.4" fill="rgba(20,30,40,.35)"/><path d="M631.6 672L632.8 653.4H639L640.3 672Z" fill="#4f4268" stroke="#2b1a10" stroke-width="1.9" stroke-linejoin="round"/><circle cx="626.6" cy="644.7" r="11.2" fill="#52296a" stroke="#2b1a10" stroke-width="1.9"/><circle cx="644" cy="643.5" r="11.8" fill="#52296a" stroke="#2b1a10" stroke-width="1.9"/><circle cx="635.3" cy="633.6" r="13.6" fill="#6a3d86" stroke="#2b1a10" stroke-width="1.9"/><path d="M626.6 632.3Q631.6 624.9 640.3 626.1" stroke="#8a63a6" stroke-width="3.1" fill="none" stroke-linecap="round" opacity=".9"/><circle cx="630.4" cy="642.2" r="1.9" fill="#c4ad5e"/><circle cx="645.2" cy="647.2" r="1.9" fill="#c4ad5e"/>
<circle cx="631" cy="646" r="2" fill="#8e2f42" stroke="#2b1a10" stroke-width="1"/>
<ellipse cx="703" cy="667" rx="20" ry="5" fill="rgba(6,8,34,.42)"/>
<ellipse cx="697" cy="668" rx="20.9" ry="3.8" fill="rgba(20,30,40,.35)"/><circle cx="685.6" cy="657.6" r="12.4" fill="#52296a" stroke="#2b1a10" stroke-width="2.9"/><circle cx="708.4" cy="657.6" r="13.3" fill="#52296a" stroke="#2b1a10" stroke-width="2.9"/><circle cx="697" cy="650.9" r="14.3" fill="#6a3d86" stroke="#2b1a10" stroke-width="2.9"/><path d="M687.5 648.1Q693.2 641.4 701.7 642.4" stroke="#8a63a6" stroke-width="3.8" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="761" cy="667" rx="20" ry="5" fill="rgba(6,8,34,.42)"/>
<ellipse cx="755" cy="672" rx="16.1" ry="3.4" fill="rgba(20,30,40,.35)"/><path d="M747.5 672L748.8 653.4H755L756.2 672Z" fill="#4f4268" stroke="#2b1a10" stroke-width="1.9" stroke-linejoin="round"/><circle cx="742.6" cy="644.7" r="11.2" fill="#3a2f72" stroke="#2b1a10" stroke-width="1.9"/><circle cx="759.9" cy="643.5" r="11.8" fill="#3a2f72" stroke="#2b1a10" stroke-width="1.9"/><circle cx="751.3" cy="633.6" r="13.6" fill="#524590" stroke="#2b1a10" stroke-width="1.9"/><path d="M742.6 632.3Q747.5 624.9 756.2 626.1" stroke="#7468b0" stroke-width="3.1" fill="none" stroke-linecap="round" opacity=".9"/><circle cx="746.3" cy="642.2" r="1.9" fill="#c4ad5e"/><circle cx="761.2" cy="647.2" r="1.9" fill="#c4ad5e"/>
<circle cx="747" cy="646" r="2" fill="#8e2f42" stroke="#2b1a10" stroke-width="1"/>
<ellipse cx="820.7" cy="667" rx="20" ry="5" fill="rgba(6,8,34,.42)"/>
<ellipse cx="814.7" cy="668" rx="20.9" ry="3.8" fill="rgba(20,30,40,.35)"/><circle cx="803.3" cy="657.6" r="12.4" fill="#52296a" stroke="#2b1a10" stroke-width="2.9"/><circle cx="826.1" cy="657.6" r="13.3" fill="#52296a" stroke="#2b1a10" stroke-width="2.9"/><circle cx="814.7" cy="650.9" r="14.3" fill="#6a3d86" stroke="#2b1a10" stroke-width="2.9"/><path d="M805.2 648.1Q810.9 641.4 819.4 642.4" stroke="#8a63a6" stroke-width="3.8" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="746" cy="634" rx="66" ry="4" fill="rgba(6,8,34,.42)"/>
<path d="M690 632 L691 586" fill="none" stroke="#2b1a10" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M690 632 L691 586" fill="none" stroke="#6c5c88" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M802 632 L800 586" fill="none" stroke="#2b1a10" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M802 632 L800 586" fill="none" stroke="#6c5c88" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M693 594 L758.7 600.6 L753.9 614.1 L759.8 622.9 L749 628.6 L689.6 619.8 Z" fill="#5b4c78" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M694.6 597.2 L752.2 603.8 M692 617.1 L747.4 625.3" fill="none" stroke="#352b4b" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M705.3 599.6L698.4 598.7L696.8 610.9L703.7 611.8" fill="none" stroke="#a7aed2" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M697.6 604.8L702.9 605.5" fill="none" stroke="#a7aed2" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M708.9 612.5L710.5 600.3L715.4 601L717.2 602.9L716.9 605.7L714.6 607.3L709.7 606.6" fill="none" stroke="#a7aed2" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M713.8 607.2L716 613.5" fill="none" stroke="#a7aed2" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M721 614.1L722.6 601.9L727.9 615L729.5 602.8" fill="none" stroke="#a7aed2" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M734.7 603.5L742.4 604.5" fill="none" stroke="#a7aed2" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M738.6 604L737 616.2" fill="none" stroke="#a7aed2" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M753.7 606L746.8 605.1L745.2 617.3L752.1 618.2" fill="none" stroke="#a7aed2" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M746 611.2L751.3 611.9" fill="none" stroke="#a7aed2" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M758.6 601.6 L771.4 596.2" fill="none" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M693 594 L691 588" fill="none" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="788" cy="650" rx="34" ry="4" fill="rgba(6,8,34,.42)"/>
<path d="M764 636 L812.8 625.1 L820.4 650 L769.7 661.4 L762.1 654.9 L768.6 647.3 Z" fill="#5b4c78" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M768.6 638.1 L811.5 628.5 M772.9 657.6 L815.9 648" fill="none" stroke="#352b4b" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M777.4 637.1L770.7 638.6L773.3 650.3" fill="none" stroke="#a7aed2" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M772 644.4L777.1 643.3" fill="none" stroke="#a7aed2" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M788.6 634.6L782 636.1L784.6 647.8L791.2 646.3" fill="none" stroke="#a7aed2" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M783.3 641.9L788.3 640.8" fill="none" stroke="#a7aed2" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M799.8 633.9L797.9 632.5L795.1 633.1L793.6 635.3L794.1 637.9L796.4 639L799.2 638.4L801.5 639.7L802 642L800.5 644.2L797.7 644.8L795.4 643.5" fill="none" stroke="#a7aed2" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M804.4 631.1L811.8 629.4" fill="none" stroke="#a7aed2" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M808.1 630.2L810.7 641.9" fill="none" stroke="#a7aed2" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="472" cy="638.8" rx="12.6" ry="3.3" fill="rgba(6,8,34,.42)"/>
<ellipse cx="470" cy="632" rx="12.1" ry="10.5" fill="#7f7a9c" stroke="#2b1a10" stroke-width="2.2"/>
<ellipse cx="466.7" cy="628.9" rx="5.5" ry="3.3" fill="#a09cba" opacity="0.9"/>
<path d="M460.1 628.7 Q470 626 479.9 628.9 M459 634.2 Q470 631.5 481 634.2 M461.2 638.4 Q470 636.2 478.8 638.4" fill="none" stroke="#575270" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M467.8 622.1 V641.9" fill="none" stroke="#352b4b" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<ellipse cx="496" cy="646.2" rx="11.5" ry="3" fill="rgba(6,8,34,.42)"/>
<ellipse cx="494" cy="640" rx="11" ry="9.5" fill="#7f7a9c" stroke="#2b1a10" stroke-width="2.2"/>
<ellipse cx="491" cy="637.2" rx="5" ry="3" fill="#a09cba" opacity="0.9"/>
<path d="M485 637 Q494 634.5 503 637.2 M484 642 Q494 639.5 504 642 M486 645.8 Q494 643.8 502 645.8" fill="none" stroke="#575270" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M492 631 V649" fill="none" stroke="#352b4b" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<ellipse cx="522" cy="640.2" rx="11.5" ry="3" fill="rgba(6,8,34,.42)"/>
<ellipse cx="520" cy="634" rx="11" ry="9.5" fill="#7f7a9c" stroke="#2b1a10" stroke-width="2.2"/>
<ellipse cx="517" cy="631.2" rx="5" ry="3" fill="#a09cba" opacity="0.9"/>
<path d="M511 631 Q520 628.5 529 631.2 M510 636 Q520 633.5 530 636 M512 639.8 Q520 637.8 528 639.8" fill="none" stroke="#575270" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M518 625 V643" fill="none" stroke="#352b4b" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<ellipse cx="330" cy="634.2" rx="8.2" ry="2.4" fill="rgba(6,8,34,.42)"/>
<ellipse cx="330" cy="628" rx="8" ry="6.6" fill="#a8531f" stroke="#2b1a10" stroke-width="2"/>
<path d="M326.4 622.1 Q324.2 628 326.4 633.8" fill="none" stroke="#6b2e15" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M333.6 622.1 Q335.8 628 333.6 633.8" fill="none" stroke="#6b2e15" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M325 625 Q327.2 623 329.6 623" fill="none" stroke="#d0782c" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M328.6 621.8 q0.6 -3.2 2.8 -4 l0.6 2.4 Z" fill="#4c5f66" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M364 630 Q367 625 372 628 L376 624.5 L379 629 Q385 631 382 634 Q374 637 364 630 Z" fill="#a8531f" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="373" cy="631" rx="3.5" ry="2" fill="#292e6e" opacity="0.9"/>
<circle cx="385" cy="635" r="2.2" fill="#6b2e15"/>
<circle cx="365" cy="634.5" r="1.8" fill="#d0782c"/>
<ellipse cx="352" cy="640.3" rx="30.6" ry="9" fill="#ffcf70" opacity="0.06999999999999999"/>
<ellipse cx="352" cy="640.3" rx="21.4" ry="6.3" fill="#ffcf70" opacity="0.098"/>
<ellipse cx="352" cy="640.3" rx="13.8" ry="4.1" fill="#ffcf70" opacity="0.13999999999999999"/>
<ellipse cx="352" cy="640.3" rx="7.3" ry="2.2" fill="#ffcf70" opacity="0.182"/>
<circle cx="352" cy="633" r="22.5" fill="#ffcf70" opacity="0.14"/>
<circle cx="352" cy="633" r="15.3" fill="#ffcf70" opacity="0.2"/>
<circle cx="352" cy="633" r="9" fill="#ffcf70" opacity="0.24"/>
<ellipse cx="352" cy="641" rx="9.2" ry="2.7" fill="rgba(6,8,34,.42)"/>
<ellipse cx="352" cy="634" rx="9" ry="7.4" fill="#ff9a3c" stroke="#2b1a10" stroke-width="2"/>
<ellipse cx="350.2" cy="633.1" rx="5.6" ry="4.5" fill="#ffc060" opacity="0.85"/>
<path d="M347.5 627.2 Q345.2 634 347.5 640.7 M356.5 627.2 Q358.8 634 356.5 640.7" fill="none" stroke="#c0601f" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<circle cx="348.6" cy="632.4" r="1.8" fill="#fff1b8" stroke="#2b1a10" stroke-width="1"/>
<circle cx="355.4" cy="632.4" r="1.8" fill="#fff1b8" stroke="#2b1a10" stroke-width="1"/>
<path d="M346.4 635.1 Q352 641.7 357.6 635.1 Q352 636.7 346.4 635.1 Z" fill="#fff1b8" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M350.8 627 q0.6 -3.6 2.6 -4.5 l0.6 2.7 Z" fill="#4c5f66" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<ellipse cx="396" cy="641" rx="9" ry="3.4" fill="#5a3a3a" opacity="0.55"/>
<path d="M388 640 Q391 636 394 640 Z" fill="#a8531f" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M393 638 Q396 634 399 638 Z" fill="#6b2e15" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M398 641 Q401 637 404 641 Z" fill="#a8531f" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M552 640 Q560 649 568 640 Z" fill="#6c5c88" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<circle cx="556" cy="638.5" r="2.6" fill="#8e2f42" stroke="#2b1a10" stroke-width="1"/>
<circle cx="560" cy="638.5" r="2.6" fill="#c4ad5e" stroke="#2b1a10" stroke-width="1"/>
<circle cx="564" cy="638.5" r="2.6" fill="#8e2f42" stroke="#2b1a10" stroke-width="1"/>
<path d="M582 638 Q590 647 598 638 Z" fill="#6c5c88" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<circle cx="586" cy="636.5" r="2.6" fill="#8e2f42" stroke="#2b1a10" stroke-width="1"/>
<circle cx="590" cy="636.5" r="2.6" fill="#c4ad5e" stroke="#2b1a10" stroke-width="1"/>
<circle cx="594" cy="636.5" r="2.6" fill="#8e2f42" stroke="#2b1a10" stroke-width="1"/>
<ellipse cx="1084.9" cy="94" rx="60.3" ry="5" fill="rgba(6,8,34,.42)"/>
<path d="M1098.3 39.5 V17 H1108.3 V39.5 Z" fill="#7b7e9c" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M1096.9 17 H1109.7 V14 H1096.9 Z" fill="#555874" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M1018 92 L1018.6 56 L1121.4 56 L1122 92 Q1070 93.6 1018 92 Z" fill="#7681b0" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M1019.5 91 L1020 58 L1053.4 58 L1049.2 91 Z" fill="#a7aed2" opacity="0.45"/>
<path d="M1018 87 H1122 L1122 92 Q1070 93.6 1018 92 Z" fill="#555874" opacity="0.7"/>
<path d="M1020 67 H1120" fill="none" stroke="#352b4b" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M1020 57 V87" fill="none" stroke="#352b4b" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M1057 57 V87" fill="none" stroke="#352b4b" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M1083 57 V87" fill="none" stroke="#352b4b" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M1120 57 V87" fill="none" stroke="#352b4b" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M1020 67 L1034.6 58 M1120 67 L1105.4 58" fill="none" stroke="#352b4b" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1031.8 68 H1045.8 V82 H1031.8 Z" fill="#232a58" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M1031.8 68 L1037.8 68 L1031.8 75 Z" fill="#5a639a" opacity="0.5"/>
<path d="M1038.8 68 V82 M1031.8 75 H1045.8" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1026.8 68 H1030.8 V82 H1026.8 Z M1046.8 68 H1050.8 V82 H1046.8 Z" fill="#4d6679" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M1030.8 83 H1046.8 V87 H1030.8 Z" fill="#4f4268" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<circle cx="1033.8" cy="81" r="2.2" fill="#8e2f42" stroke="#2b1a10" stroke-width="1"/>
<circle cx="1037.3" cy="81" r="2.2" fill="#c4ad5e" stroke="#2b1a10" stroke-width="1"/>
<circle cx="1040.8" cy="81" r="2.2" fill="#6a3d86" stroke="#2b1a10" stroke-width="1"/>
<circle cx="1044.3" cy="81" r="2.2" fill="#8e2f42" stroke="#2b1a10" stroke-width="1"/>
<ellipse cx="1101.2" cy="76" rx="13" ry="10.5" fill="#ffd36a" opacity="0.07"/>
<ellipse cx="1101.2" cy="76" rx="10" ry="8" fill="#ffd36a" opacity="0.1"/>
<path d="M1094.2 68 H1108.2 V82 H1094.2 Z" fill="#ffd36a" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M1095.2 80 H1107.2 V81.4 H1095.2 Z" fill="#ff9a3c" opacity="0.55"/>
<path d="M1101.2 68 V82 M1094.2 75 H1108.2" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1089.2 68 H1093.2 V82 H1089.2 Z M1109.2 68 H1113.2 V82 H1109.2 Z" fill="#4d6679" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M1093.2 83 H1109.2 V87 H1093.2 Z" fill="#4f4268" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<circle cx="1096.2" cy="81" r="2.2" fill="#8e2f42" stroke="#2b1a10" stroke-width="1"/>
<circle cx="1099.7" cy="81" r="2.2" fill="#c4ad5e" stroke="#2b1a10" stroke-width="1"/>
<circle cx="1103.2" cy="81" r="2.2" fill="#6a3d86" stroke="#2b1a10" stroke-width="1"/>
<circle cx="1106.7" cy="81" r="2.2" fill="#8e2f42" stroke="#2b1a10" stroke-width="1"/>
<path d="M1063 92 V75 Q1063 68 1070 68 Q1077 68 1077 75 V92 Z" fill="#6c5c88" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M1070 68 V92 M1063 80 H1077" fill="none" stroke="#352b4b" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="1073.4" cy="82" r="1" fill="#c4ad5e" stroke="#2b1a10" stroke-width="0.8"/>
<ellipse cx="1070" cy="61" rx="6.6" ry="6.3" fill="none" stroke="#2b1a10" stroke-width="6.4"/>
<ellipse cx="1070" cy="61" rx="6.6" ry="6.3" fill="none" stroke="#7f7a9c" stroke-width="4.2"/>
<path d="M1076.5 62.2 l3.3 0.7" fill="none" stroke="#52296a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1074.7 65.4 l2.4 2.4" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1071.5 67.1 l0.8 3.3" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1067.8 66.9 l-1.1 3.2" fill="none" stroke="#52296a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1064.8 64.8 l-2.7 2.1" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1063.4 61.5 l-3.4 0.3" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1064.2 58.1 l-3 -1.6" fill="none" stroke="#52296a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1066.7 55.5 l-1.7 -3" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1070.4 54.7 l0.2 -3.4" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1073.9 55.9 l2 -2.8" fill="none" stroke="#52296a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1076.1 58.7 l3.2 -1.2" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="1076.1" cy="63.4" r="1.8" fill="#c4ad5e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="1070.8" cy="67.2" r="1.8" fill="#8e2f42" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="1064.7" cy="64.8" r="1.8" fill="#c4ad5e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="1063.9" cy="58.5" r="1.8" fill="#8e2f42" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="1069.3" cy="54.8" r="1.8" fill="#c4ad5e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="1075.3" cy="57.3" r="1.8" fill="#8e2f42" stroke="#2b1a10" stroke-width="0.9"/>
<path d="M1070 66.9 l-5 8 l3 -0.4 l2 -6 M1070 66.9 l5 8 l-3 -0.4 l-2 -6" fill="#8e2f42" stroke="#2b1a10" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1009 60 Q1015 41 1027 26 L1113 26 Q1125 41 1131 60 Q1070 64 1009 60 Z" fill="#7a2a36" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M1013 57 Q1017 41 1028 28 L1049.2 28 Q1038.8 44 1034.6 60 Z" fill="#9a3c48" opacity="0.7"/>
<path d="M1013 49.4 Q1070 51.8 1127 49.4" fill="none" stroke="#4c1a28" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M1015 40.4 Q1070 42.2 1125 40.4" fill="none" stroke="#4c1a28" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M1022 58 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M1034 58 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M1040 58 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M1052 58 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M1058 58 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M1070 58 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M1076 58 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M1088 58 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M1094 58 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M1106 58 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M1112 58 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<ellipse cx="959" cy="142" rx="55.7" ry="5" fill="rgba(6,8,34,.42)"/>
<path d="M909.3 90.6 V69 H919.3 V90.6 Z" fill="#7b7e9c" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M907.9 69 H920.7 V66 H907.9 Z" fill="#555874" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M897 140 L897.6 106 L992.4 106 L993 140 Q945 141.6 897 140 Z" fill="#4249a7" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M898.5 139 L899 108 L929.6 108 L925.8 139 Z" fill="#a7aed2" opacity="0.45"/>
<path d="M897 135 H993 L993 140 Q945 141.6 897 140 Z" fill="#555874" opacity="0.7"/>
<path d="M899 117 H991" fill="none" stroke="#352b4b" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M899 107 V135" fill="none" stroke="#352b4b" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M933 107 V135" fill="none" stroke="#352b4b" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M957 107 V135" fill="none" stroke="#352b4b" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M991 107 V135" fill="none" stroke="#352b4b" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M899 117 L912.4 108 M991 117 L977.6 108" fill="none" stroke="#352b4b" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="956.5" cy="124" rx="13" ry="10.5" fill="#ffd36a" opacity="0.07"/>
<ellipse cx="956.5" cy="124" rx="10" ry="8" fill="#ffd36a" opacity="0.1"/>
<path d="M949.5 116 H963.5 V130 H949.5 Z" fill="#ffd36a" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M950.5 128 H962.5 V129.4 H950.5 Z" fill="#ff9a3c" opacity="0.55"/>
<path d="M956.5 116 V130 M949.5 123 H963.5" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M944.5 116 H948.5 V130 H944.5 Z M964.5 116 H968.5 V130 H964.5 Z" fill="#4d6679" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M948.5 131 H964.5 V135 H948.5 Z" fill="#4f4268" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<circle cx="951.5" cy="129" r="2.2" fill="#8e2f42" stroke="#2b1a10" stroke-width="1"/>
<circle cx="955" cy="129" r="2.2" fill="#c4ad5e" stroke="#2b1a10" stroke-width="1"/>
<circle cx="958.5" cy="129" r="2.2" fill="#6a3d86" stroke="#2b1a10" stroke-width="1"/>
<circle cx="962" cy="129" r="2.2" fill="#8e2f42" stroke="#2b1a10" stroke-width="1"/>
<path d="M972.6 116 H986.6 V130 H972.6 Z" fill="#232a58" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M972.6 116 L978.6 116 L972.6 123 Z" fill="#5a639a" opacity="0.5"/>
<path d="M979.6 116 V130 M972.6 123 H986.6" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M967.6 116 H971.6 V130 H967.6 Z M987.6 116 H991.6 V130 H987.6 Z" fill="#4d6679" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M971.6 131 H987.6 V135 H971.6 Z" fill="#4f4268" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<circle cx="974.6" cy="129" r="2.2" fill="#8e2f42" stroke="#2b1a10" stroke-width="1"/>
<circle cx="978.1" cy="129" r="2.2" fill="#c4ad5e" stroke="#2b1a10" stroke-width="1"/>
<circle cx="981.6" cy="129" r="2.2" fill="#6a3d86" stroke="#2b1a10" stroke-width="1"/>
<circle cx="985.1" cy="129" r="2.2" fill="#8e2f42" stroke="#2b1a10" stroke-width="1"/>
<path d="M918.8 140 V123 Q918.8 116 925.8 116 Q932.8 116 932.8 123 V140 Z" fill="#6c5c88" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M925.8 116 V140 M918.8 128 H932.8" fill="none" stroke="#352b4b" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="929.2" cy="130" r="1" fill="#c4ad5e" stroke="#2b1a10" stroke-width="0.8"/>
<ellipse cx="925.8" cy="109" rx="6.6" ry="6.3" fill="none" stroke="#2b1a10" stroke-width="6.4"/>
<ellipse cx="925.8" cy="109" rx="6.6" ry="6.3" fill="none" stroke="#7f7a9c" stroke-width="4.2"/>
<path d="M932.3 110.2 l3.3 0.7" fill="none" stroke="#52296a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M930.5 113.4 l2.4 2.4" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M927.3 115.1 l0.8 3.3" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M923.6 114.9 l-1.1 3.2" fill="none" stroke="#52296a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M920.6 112.8 l-2.7 2.1" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M919.2 109.5 l-3.4 0.3" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M920 106.1 l-3 -1.6" fill="none" stroke="#52296a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M922.5 103.5 l-1.7 -3" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M926.2 102.7 l0.2 -3.4" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M929.7 103.9 l2 -2.8" fill="none" stroke="#52296a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M931.9 106.7 l3.2 -1.2" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="931.9" cy="111.4" r="1.8" fill="#c4ad5e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="926.6" cy="115.2" r="1.8" fill="#8e2f42" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="920.5" cy="112.8" r="1.8" fill="#c4ad5e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="919.7" cy="106.5" r="1.8" fill="#8e2f42" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="925.1" cy="102.8" r="1.8" fill="#c4ad5e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="931.1" cy="105.3" r="1.8" fill="#8e2f42" stroke="#2b1a10" stroke-width="0.9"/>
<path d="M925.8 114.9 l-5 8 l3 -0.4 l2 -6 M925.8 114.9 l5 8 l-3 -0.4 l-2 -6" fill="#8e2f42" stroke="#2b1a10" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M888 110 Q894 92 906 78 L984 78 Q996 92 1002 110 Q945 114 888 110 Z" fill="#652a20" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M892 107 Q896 92 907 80 L925.8 80 Q916.2 94.8 912.4 110 Z" fill="#272b62" opacity="0.7"/>
<path d="M892 100.1 Q945 102.5 998 100.1" fill="none" stroke="#4c1a28" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M894 91.6 Q945 93.5 996 91.6" fill="none" stroke="#4c1a28" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M901 108 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M913 108 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M919 108 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M931 108 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M937 108 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M949 108 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M955 108 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M967 108 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M973 108 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M985 108 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<ellipse cx="1019.2" cy="263.8" rx="18" ry="4" fill="rgba(6,8,34,.42)"/>
<path d="M1010 262 V170" fill="none" stroke="#2b1a10" stroke-width="6.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1010 262 V170" fill="none" stroke="#6c5c88" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M986 200 Q1010 192 1034 200" fill="none" stroke="#2b1a10" stroke-width="4.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M986 200 Q1010 192 1034 200" fill="none" stroke="#6c5c88" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="1010" cy="182" rx="13" ry="12.4" fill="none" stroke="#2b1a10" stroke-width="6.4"/>
<ellipse cx="1010" cy="182" rx="13" ry="12.4" fill="none" stroke="#7f7a9c" stroke-width="4.2"/>
<path d="M1022.7 184.5 l3.3 0.7" fill="none" stroke="#52296a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1019.3 190.6 l2.4 2.4" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1012.9 194 l0.8 3.3" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1005.6 193.6 l-1.1 3.2" fill="none" stroke="#52296a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M999.7 189.5 l-2.7 2.1" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M997 183.1 l-3.4 0.3" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M998.5 176.2 l-3 -1.6" fill="none" stroke="#52296a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1003.6 171.3 l-1.7 -3" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1010.7 169.7 l0.2 -3.4" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1017.6 172 l2 -2.8" fill="none" stroke="#52296a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1022.1 177.5 l3.2 -1.2" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="1022" cy="186.8" r="1.8" fill="#c4ad5e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="1011.6" cy="194.3" r="1.8" fill="#8e2f42" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="999.6" cy="189.4" r="1.8" fill="#c4ad5e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="998.1" cy="177.1" r="1.8" fill="#8e2f42" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="1008.5" cy="169.7" r="1.8" fill="#c4ad5e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="1020.5" cy="174.7" r="1.8" fill="#8e2f42" stroke="#2b1a10" stroke-width="0.9"/>
<path d="M1010 193.7 l-5 8 l3 -0.4 l2 -6 M1010 193.7 l5 8 l-3 -0.4 l-2 -6" fill="#8e2f42" stroke="#2b1a10" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M999 196 Q981.4 218 974 232" fill="none" stroke="#2b1a10" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M999 196 Q981.4 218 974 232" fill="none" stroke="#8e2f42" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1004.5 196 Q995.7 218 996.5 232" fill="none" stroke="#2b1a10" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1004.5 196 Q995.7 218 996.5 232" fill="none" stroke="#c4ad5e" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1015.5 196 Q1024.3 218 1023.5 232" fill="none" stroke="#2b1a10" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1015.5 196 Q1024.3 218 1023.5 232" fill="none" stroke="#4d6679" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1021 196 Q1038.6 218 1046 232" fill="none" stroke="#2b1a10" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1021 196 Q1038.6 218 1046 232" fill="none" stroke="#6a3d86" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M990 260 Q991.8 257 994.8 258.8 L997.2 256.7 L999 259.4 Q1002.6 260.6 1000.8 262.4 Q996 264.2 990 260 Z" fill="#a8531f" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="995.4" cy="260.6" rx="2.1" ry="1.2" fill="#292e6e" opacity="0.9"/>
<circle cx="1002.6" cy="263" r="1.3" fill="#6b2e15"/>
<circle cx="990.6" cy="262.7" r="1.1" fill="#d0782c"/>
<ellipse cx="1022" cy="264.9" rx="23.8" ry="7" fill="#ffcf70" opacity="0.06999999999999999"/>
<ellipse cx="1022" cy="264.9" rx="16.7" ry="4.9" fill="#ffcf70" opacity="0.098"/>
<ellipse cx="1022" cy="264.9" rx="10.7" ry="3.2" fill="#ffcf70" opacity="0.13999999999999999"/>
<ellipse cx="1022" cy="264.9" rx="5.7" ry="1.7" fill="#ffcf70" opacity="0.182"/>
<circle cx="1022" cy="259" r="17.5" fill="#ffcf70" opacity="0.14"/>
<circle cx="1022" cy="259" r="11.9" fill="#ffcf70" opacity="0.2"/>
<circle cx="1022" cy="259" r="7" fill="#ffcf70" opacity="0.24"/>
<ellipse cx="1022" cy="265.5" rx="7.1" ry="2.1" fill="rgba(6,8,34,.42)"/>
<ellipse cx="1022" cy="260" rx="7" ry="5.7" fill="#ff9a3c" stroke="#2b1a10" stroke-width="2"/>
<ellipse cx="1020.6" cy="259.3" rx="4.3" ry="3.5" fill="#ffc060" opacity="0.85"/>
<path d="M1018.5 254.7 Q1016.7 260 1018.5 265.2 M1025.5 254.7 Q1027.3 260 1025.5 265.2" fill="none" stroke="#c0601f" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M1017.7 260 L1019.2 256.5 L1020.7 260 Z" fill="#fff1b8" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M1023.3 260 L1024.8 256.5 L1026.3 260 Z" fill="#fff1b8" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M1017.8 261.1 Q1022 265.3 1026.2 261.1 l-1.4 0.7 l-1.4 -0.8 l-1.4 1 l-1.4 -0.8 Z" fill="#fff1b8" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M1020.8 254.5 q0.6 -2.8 2.6 -3.5 l0.6 2.1 Z" fill="#4c5f66" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<ellipse cx="1040" cy="262.3" rx="8" ry="2.1" fill="rgba(6,8,34,.42)"/>
<ellipse cx="1038" cy="258" rx="7.7" ry="6.7" fill="#7f7a9c" stroke="#2b1a10" stroke-width="2.2"/>
<ellipse cx="1035.9" cy="256" rx="3.5" ry="2.1" fill="#a09cba" opacity="0.9"/>
<path d="M1031.7 255.9 Q1038 254.2 1044.3 256 M1031 259.4 Q1038 257.7 1045 259.4 M1032.4 262.1 Q1038 260.7 1043.6 262.1" fill="none" stroke="#575270" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M1036.6 251.7 V264.3" fill="none" stroke="#352b4b" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<ellipse cx="937.8" cy="324" rx="48.7" ry="5" fill="rgba(6,8,34,.42)"/>
<path d="M946.9 275.7 V255 H956.9 V275.7 Z" fill="#7b7e9c" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M945.5 255 H958.3 V252 H945.5 Z" fill="#555874" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M883 322 L883.6 290 L966.4 290 L967 322 Q925 323.6 883 322 Z" fill="#7681b0" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M884.5 321 L885 292 L911.6 292 L908.2 321 Z" fill="#a7aed2" opacity="0.45"/>
<path d="M883 317 H967 L967 322 Q925 323.6 883 322 Z" fill="#555874" opacity="0.7"/>
<path d="M885 301 H965" fill="none" stroke="#352b4b" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M885 291 V317" fill="none" stroke="#352b4b" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M914.6 291 V317" fill="none" stroke="#352b4b" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M935.4 291 V317" fill="none" stroke="#352b4b" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M965 291 V317" fill="none" stroke="#352b4b" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M885 301 L896.4 292 M965 301 L953.6 292" fill="none" stroke="#352b4b" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="899.8" cy="306" rx="13" ry="10.5" fill="#ffd36a" opacity="0.07"/>
<ellipse cx="899.8" cy="306" rx="10" ry="8" fill="#ffd36a" opacity="0.1"/>
<path d="M892.8 298 H906.8 V312 H892.8 Z" fill="#ffd36a" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M893.8 310 H905.8 V311.4 H893.8 Z" fill="#ff9a3c" opacity="0.55"/>
<path d="M899.8 298 V312 M892.8 305 H906.8" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M887.8 298 H891.8 V312 H887.8 Z M907.8 298 H911.8 V312 H907.8 Z" fill="#4d6679" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M891.8 313 H907.8 V317 H891.8 Z" fill="#4f4268" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<circle cx="894.8" cy="311" r="2.2" fill="#8e2f42" stroke="#2b1a10" stroke-width="1"/>
<circle cx="898.3" cy="311" r="2.2" fill="#c4ad5e" stroke="#2b1a10" stroke-width="1"/>
<circle cx="901.8" cy="311" r="2.2" fill="#6a3d86" stroke="#2b1a10" stroke-width="1"/>
<circle cx="905.3" cy="311" r="2.2" fill="#8e2f42" stroke="#2b1a10" stroke-width="1"/>
<ellipse cx="920.8" cy="306" rx="13" ry="10.5" fill="#ffd36a" opacity="0.07"/>
<ellipse cx="920.8" cy="306" rx="10" ry="8" fill="#ffd36a" opacity="0.1"/>
<path d="M913.8 298 H927.8 V312 H913.8 Z" fill="#ffd36a" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M914.8 310 H926.8 V311.4 H914.8 Z" fill="#ff9a3c" opacity="0.55"/>
<path d="M920.8 298 V312 M913.8 305 H927.8" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M908.8 298 H912.8 V312 H908.8 Z M928.8 298 H932.8 V312 H928.8 Z" fill="#4d6679" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M912.8 313 H928.8 V317 H912.8 Z" fill="#4f4268" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<circle cx="915.8" cy="311" r="2.2" fill="#8e2f42" stroke="#2b1a10" stroke-width="1"/>
<circle cx="919.3" cy="311" r="2.2" fill="#c4ad5e" stroke="#2b1a10" stroke-width="1"/>
<circle cx="922.8" cy="311" r="2.2" fill="#6a3d86" stroke="#2b1a10" stroke-width="1"/>
<circle cx="926.3" cy="311" r="2.2" fill="#8e2f42" stroke="#2b1a10" stroke-width="1"/>
<path d="M934.8 322 V305 Q934.8 298 941.8 298 Q948.8 298 948.8 305 V322 Z" fill="#6c5c88" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M941.8 298 V322 M934.8 310 H948.8" fill="none" stroke="#352b4b" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="945.2" cy="312" r="1" fill="#c4ad5e" stroke="#2b1a10" stroke-width="0.8"/>
<ellipse cx="941.8" cy="291" rx="6.6" ry="6.3" fill="none" stroke="#2b1a10" stroke-width="6.4"/>
<ellipse cx="941.8" cy="291" rx="6.6" ry="6.3" fill="none" stroke="#7f7a9c" stroke-width="4.2"/>
<path d="M948.3 292.2 l3.3 0.7" fill="none" stroke="#52296a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M946.5 295.4 l2.4 2.4" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M943.3 297.1 l0.8 3.3" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M939.6 296.9 l-1.1 3.2" fill="none" stroke="#52296a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M936.6 294.8 l-2.7 2.1" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M935.2 291.5 l-3.4 0.3" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M936 288.1 l-3 -1.6" fill="none" stroke="#52296a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M938.5 285.5 l-1.7 -3" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M942.2 284.7 l0.2 -3.4" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M945.7 285.9 l2 -2.8" fill="none" stroke="#52296a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M947.9 288.7 l3.2 -1.2" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="947.9" cy="293.4" r="1.8" fill="#c4ad5e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="942.6" cy="297.2" r="1.8" fill="#8e2f42" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="936.5" cy="294.8" r="1.8" fill="#c4ad5e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="935.7" cy="288.5" r="1.8" fill="#8e2f42" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="941.1" cy="284.8" r="1.8" fill="#c4ad5e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="947.1" cy="287.3" r="1.8" fill="#8e2f42" stroke="#2b1a10" stroke-width="0.9"/>
<path d="M941.8 296.9 l-5 8 l3 -0.4 l2 -6 M941.8 296.9 l5 8 l-3 -0.4 l-2 -6" fill="#8e2f42" stroke="#2b1a10" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M874 294 Q880 277 892 264 L958 264 Q970 277 976 294 Q925 298 874 294 Z" fill="#7a2a36" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M878 291 Q882 277 893 266 L908.2 266 Q899.8 279.6 896.4 294 Z" fill="#9a3c48" opacity="0.7"/>
<path d="M878 284.7 Q925 287.2 972 284.7" fill="none" stroke="#4c1a28" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M880 276.9 Q925 278.8 970 276.9" fill="none" stroke="#4c1a28" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M887 292 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M899 292 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M905 292 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M917 292 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M923 292 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M935 292 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M941 292 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M953 292 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M959 292 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<ellipse cx="1124.9" cy="354" rx="60.3" ry="5" fill="rgba(6,8,34,.42)"/>
<path d="M1138.3 299.5 V277 H1148.3 V299.5 Z" fill="#7b7e9c" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M1136.9 277 H1149.7 V274 H1136.9 Z" fill="#555874" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M1058 352 L1058.6 316 L1161.4 316 L1162 352 Q1110 353.6 1058 352 Z" fill="#4249a7" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M1059.5 351 L1060 318 L1093.4 318 L1089.2 351 Z" fill="#a7aed2" opacity="0.45"/>
<path d="M1058 347 H1162 L1162 352 Q1110 353.6 1058 352 Z" fill="#555874" opacity="0.7"/>
<path d="M1060 327 H1160" fill="none" stroke="#352b4b" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M1060 317 V347" fill="none" stroke="#352b4b" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M1097 317 V347" fill="none" stroke="#352b4b" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M1123 317 V347" fill="none" stroke="#352b4b" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M1160 317 V347" fill="none" stroke="#352b4b" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M1060 327 L1074.6 318 M1160 327 L1145.4 318" fill="none" stroke="#352b4b" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1071.8 328 H1085.8 V342 H1071.8 Z" fill="#232a58" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M1071.8 328 L1077.8 328 L1071.8 335 Z" fill="#5a639a" opacity="0.5"/>
<path d="M1078.8 328 V342 M1071.8 335 H1085.8" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1066.8 328 H1070.8 V342 H1066.8 Z M1086.8 328 H1090.8 V342 H1086.8 Z" fill="#4d6679" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M1070.8 343 H1086.8 V347 H1070.8 Z" fill="#4f4268" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<circle cx="1073.8" cy="341" r="2.2" fill="#8e2f42" stroke="#2b1a10" stroke-width="1"/>
<circle cx="1077.3" cy="341" r="2.2" fill="#c4ad5e" stroke="#2b1a10" stroke-width="1"/>
<circle cx="1080.8" cy="341" r="2.2" fill="#6a3d86" stroke="#2b1a10" stroke-width="1"/>
<circle cx="1084.3" cy="341" r="2.2" fill="#8e2f42" stroke="#2b1a10" stroke-width="1"/>
<ellipse cx="1141.2" cy="336" rx="13" ry="10.5" fill="#ffd36a" opacity="0.07"/>
<ellipse cx="1141.2" cy="336" rx="10" ry="8" fill="#ffd36a" opacity="0.1"/>
<path d="M1134.2 328 H1148.2 V342 H1134.2 Z" fill="#ffd36a" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M1135.2 340 H1147.2 V341.4 H1135.2 Z" fill="#ff9a3c" opacity="0.55"/>
<path d="M1141.2 328 V342 M1134.2 335 H1148.2" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1129.2 328 H1133.2 V342 H1129.2 Z M1149.2 328 H1153.2 V342 H1149.2 Z" fill="#4d6679" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M1133.2 343 H1149.2 V347 H1133.2 Z" fill="#4f4268" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<circle cx="1136.2" cy="341" r="2.2" fill="#8e2f42" stroke="#2b1a10" stroke-width="1"/>
<circle cx="1139.7" cy="341" r="2.2" fill="#c4ad5e" stroke="#2b1a10" stroke-width="1"/>
<circle cx="1143.2" cy="341" r="2.2" fill="#6a3d86" stroke="#2b1a10" stroke-width="1"/>
<circle cx="1146.7" cy="341" r="2.2" fill="#8e2f42" stroke="#2b1a10" stroke-width="1"/>
<path d="M1103 352 V335 Q1103 328 1110 328 Q1117 328 1117 335 V352 Z" fill="#6c5c88" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M1110 328 V352 M1103 340 H1117" fill="none" stroke="#352b4b" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="1113.4" cy="342" r="1" fill="#c4ad5e" stroke="#2b1a10" stroke-width="0.8"/>
<ellipse cx="1110" cy="321" rx="6.6" ry="6.3" fill="none" stroke="#2b1a10" stroke-width="6.4"/>
<ellipse cx="1110" cy="321" rx="6.6" ry="6.3" fill="none" stroke="#7f7a9c" stroke-width="4.2"/>
<path d="M1116.5 322.2 l3.3 0.7" fill="none" stroke="#52296a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1114.7 325.4 l2.4 2.4" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1111.5 327.1 l0.8 3.3" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1107.8 326.9 l-1.1 3.2" fill="none" stroke="#52296a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1104.8 324.8 l-2.7 2.1" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1103.4 321.5 l-3.4 0.3" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1104.2 318.1 l-3 -1.6" fill="none" stroke="#52296a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1106.7 315.5 l-1.7 -3" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1110.4 314.7 l0.2 -3.4" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1113.9 315.9 l2 -2.8" fill="none" stroke="#52296a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1116.1 318.7 l3.2 -1.2" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="1116.1" cy="323.4" r="1.8" fill="#c4ad5e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="1110.8" cy="327.2" r="1.8" fill="#8e2f42" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="1104.7" cy="324.8" r="1.8" fill="#c4ad5e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="1103.9" cy="318.5" r="1.8" fill="#8e2f42" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="1109.3" cy="314.8" r="1.8" fill="#c4ad5e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="1115.3" cy="317.3" r="1.8" fill="#8e2f42" stroke="#2b1a10" stroke-width="0.9"/>
<path d="M1110 326.9 l-5 8 l3 -0.4 l2 -6 M1110 326.9 l5 8 l-3 -0.4 l-2 -6" fill="#8e2f42" stroke="#2b1a10" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1049 320 Q1055 301 1067 286 L1153 286 Q1165 301 1171 320 Q1110 324 1049 320 Z" fill="#652a20" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M1053 317 Q1057 301 1068 288 L1089.2 288 Q1078.8 304 1074.6 320 Z" fill="#272b62" opacity="0.7"/>
<path d="M1053 309.4 Q1110 311.8 1167 309.4" fill="none" stroke="#4c1a28" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M1055 300.4 Q1110 302.2 1165 300.4" fill="none" stroke="#4c1a28" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M1062 318 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M1074 318 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M1080 318 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M1092 318 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M1098 318 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M1110 318 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M1116 318 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M1128 318 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M1134 318 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M1146 318 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M1152 318 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<ellipse cx="902" cy="234" rx="34" ry="11" fill="#ff9f2e" opacity="0.06"/>
<ellipse cx="902" cy="234" rx="23.8" ry="7.7" fill="#ff9f2e" opacity="0.084"/>
<ellipse cx="902" cy="234" rx="15.3" ry="5" fill="#ff9f2e" opacity="0.12"/>
<ellipse cx="902" cy="234" rx="8.2" ry="2.6" fill="#ff9f2e" opacity="0.156"/>
<circle cx="902" cy="227" r="17" fill="#ff9f2e" opacity="0.098"/>
<circle cx="902" cy="227" r="11.6" fill="#ff9f2e" opacity="0.13999999999999999"/>
<circle cx="902" cy="227" r="6.8" fill="#ff9f2e" opacity="0.22399999999999998"/>
<ellipse cx="905" cy="237" rx="20" ry="5" fill="rgba(6,8,34,.42)"/>
<ellipse cx="917" cy="234" rx="4.4" ry="3.2" fill="#555874" stroke="#2b1a10" stroke-width="1.4"/>
<ellipse cx="916.2" cy="233" rx="2" ry="1.2" fill="#9fa3c0" opacity="0.6"/>
<ellipse cx="913.5" cy="237.9" rx="4.4" ry="3.2" fill="#555874" stroke="#2b1a10" stroke-width="1.4"/>
<ellipse cx="912.7" cy="236.9" rx="2" ry="1.2" fill="#9fa3c0" opacity="0.6"/>
<ellipse cx="904.5" cy="239.9" rx="4.4" ry="3.2" fill="#555874" stroke="#2b1a10" stroke-width="1.4"/>
<ellipse cx="903.7" cy="238.9" rx="2" ry="1.2" fill="#9fa3c0" opacity="0.6"/>
<ellipse cx="894.4" cy="239.2" rx="4.4" ry="3.2" fill="#555874" stroke="#2b1a10" stroke-width="1.4"/>
<ellipse cx="893.6" cy="238.2" rx="2" ry="1.2" fill="#9fa3c0" opacity="0.6"/>
<ellipse cx="887.9" cy="236" rx="4.4" ry="3.2" fill="#555874" stroke="#2b1a10" stroke-width="1.4"/>
<ellipse cx="887.1" cy="235" rx="2" ry="1.2" fill="#9fa3c0" opacity="0.6"/>
<ellipse cx="888" cy="231.9" rx="4.4" ry="3.2" fill="#555874" stroke="#2b1a10" stroke-width="1.4"/>
<ellipse cx="887.2" cy="230.9" rx="2" ry="1.2" fill="#9fa3c0" opacity="0.6"/>
<ellipse cx="894.6" cy="228.8" rx="4.4" ry="3.2" fill="#555874" stroke="#2b1a10" stroke-width="1.4"/>
<ellipse cx="893.8" cy="227.8" rx="2" ry="1.2" fill="#9fa3c0" opacity="0.6"/>
<ellipse cx="904.8" cy="228.1" rx="4.4" ry="3.2" fill="#555874" stroke="#2b1a10" stroke-width="1.4"/>
<ellipse cx="904" cy="227.1" rx="2" ry="1.2" fill="#9fa3c0" opacity="0.6"/>
<ellipse cx="913.6" cy="230.2" rx="4.4" ry="3.2" fill="#555874" stroke="#2b1a10" stroke-width="1.4"/>
<ellipse cx="912.8" cy="229.2" rx="2" ry="1.2" fill="#9fa3c0" opacity="0.6"/>
<ellipse cx="902" cy="234" rx="12" ry="4.6" fill="#241c2e" stroke="#2b1a10" stroke-width="1.2"/>
<path d="M894 235 L909 231 M896 231 L910 235 M899 230 L906 236" fill="none" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M894 235 L909 231 M896 231 L910 235" fill="none" stroke="#4a3a52" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="898" cy="233" r="1.6" fill="#ff6a2a" opacity="0.95"/>
<circle cx="905" cy="234" r="1.6" fill="#ff9f2e" opacity="0.95"/>
<circle cx="901" cy="235" r="1.6" fill="#ff6a2a" opacity="0.95"/>
<circle cx="908" cy="232" r="1.6" fill="#ff9f2e" opacity="0.95"/>
<ellipse cx="1041" cy="269.5" rx="9" ry="2.2" fill="rgba(6,8,34,.42)"/>
<ellipse cx="1040" cy="267" rx="9" ry="2.8" fill="#7f7a9c" stroke="#2b1a10" stroke-width="1.6"/>
<path d="M1035.4 266 Q1036 260 1040 260 Q1044 260 1044.6 266 Z" fill="#a09cba" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M1035.6 264.6 H1044.4" fill="none" stroke="#8e2f42" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="1078" cy="271" rx="16.5" ry="2.2" fill="rgba(6,8,34,.42)"/>
<path d="M1066 268 L1095.4 274" fill="none" stroke="#2b1a10" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1066 268 L1095.4 274" fill="none" stroke="#6c5c88" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1095.2 269.8 Q1099.1 270.6 1099.3 274.8 Q1097.5 278.5 1093.6 277.7 M1099.3 274.8 L1105.2 275.9 M1099.1 270.6 L1106 272 M1097.5 278.5 L1104.4 279.9" fill="none" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1095.2 269.8 Q1099.1 270.6 1099.3 274.8 Q1097.5 278.5 1093.6 277.7 M1099.3 274.8 L1105.2 275.9 M1099.1 270.6 L1106 272 M1097.5 278.5 L1104.4 279.9" fill="none" stroke="#9aa2c4" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="1092" cy="234" rx="36" ry="5" fill="rgba(6,8,34,.42)"/>
<path d="M1058 222 L1098 200 L1106 208 L1064 232 Z" fill="#6c5c88" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M1068 218 L1072 202 M1090 206 L1096 190" fill="none" stroke="#2b1a10" stroke-width="4.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1068 218 L1072 202 M1090 206 L1096 190" fill="none" stroke="#352b4b" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1060 226 Q1048 232 1048 240 L1066 238 L1068 230 Z" fill="#c9cfec" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M1050 238 h5 M1057 238 h5" fill="none" stroke="#8e2f42" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="1076" cy="238" r="2.6" fill="#8e2f42" stroke="#2b1a10" stroke-width="1.2"/>
<ellipse cx="1068" cy="242" rx="4.2" ry="1.8" fill="#aab0d4" stroke="#2b1a10" stroke-width="1.2"/>
<ellipse cx="1068" cy="241.7" rx="2.4" ry="0.9" fill="#7f87b0"/>
<path d="M1079.4 242 h5.2 v4.6 q0 2 -2.6 2 q-2.6 0 -2.6 -2 Z" fill="#8c93b8" stroke="#2b1a10" stroke-width="1.3" stroke-linejoin="round"/>
<path d="M1091 243 l9 -1.6" fill="none" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1091 243 l9 -1.6" fill="none" stroke="#b4bad8" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="1100.6" cy="241.2" rx="2" ry="1.4" fill="#b4bad8" stroke="#2b1a10" stroke-width="0.9"/>
<ellipse cx="1110" cy="246" rx="4.2" ry="2.4" fill="#8a6a5a" stroke="#2b1a10" stroke-width="1.2"/>
<path d="M1108 245 l1.6 -0.8 M1110.4 245.4 l1.6 -0.8" fill="none" stroke="#5a4048" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="1126" cy="240" rx="4.2" ry="1.8" fill="#aab0d4" stroke="#2b1a10" stroke-width="1.2"/>
<ellipse cx="1126" cy="239.7" rx="2.4" ry="0.9" fill="#7f87b0"/>
<ellipse cx="1143" cy="239" rx="20" ry="3" fill="rgba(6,8,34,.42)"/>
<path d="M1158 236 L1124 229 L1122 234 L1156 241 Z" fill="#4f4268" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M1154 240 L1157 246 M1128 234 L1124 241" fill="none" stroke="#2b1a10" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1154 240 L1157 246 M1128 234 L1124 241" fill="none" stroke="#352b4b" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="927" cy="579.2" rx="50" ry="6" fill="rgba(6,8,34,.42)"/>
<path d="M892 576 V520 H932 V576 Z" fill="#363970" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M892 520 H906 V576 H892 Z" fill="#444a98" opacity="0.5"/>
<path d="M892 532 H932" fill="none" stroke="#25274a" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M892 544 H932" fill="none" stroke="#25274a" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M892 556 H932" fill="none" stroke="#25274a" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M892 568 H932" fill="none" stroke="#25274a" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M898 576 V546 Q898 534 912 534 Q926 534 926 546 V576 Z" fill="#0a0a16" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M902 576 V548 Q902 539 908 537" fill="none" stroke="#3f3254" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M898 576 L890 573 V546 L898 546 Z" fill="#6c5c88" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M926 576 L934 573 V546 L926 546 Z" fill="#6c5c88" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M890 520 V512 H898 V518 H905 V512 H913 V518 H920 V512 H926 V518 H934 V520 Z" fill="#363970" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<ellipse cx="912" cy="526" rx="8.5" ry="8.1" fill="none" stroke="#2b1a10" stroke-width="6.4"/>
<ellipse cx="912" cy="526" rx="8.5" ry="8.1" fill="none" stroke="#7f7a9c" stroke-width="4.2"/>
<path d="M920.3 527.6 l3.3 0.7" fill="none" stroke="#52296a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M918.1 531.6 l2.4 2.4" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M913.9 533.9 l0.8 3.3" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M909.1 533.6 l-1.1 3.2" fill="none" stroke="#52296a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M905.3 530.9 l-2.7 2.1" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M903.5 526.7 l-3.4 0.3" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M904.5 522.2 l-3 -1.6" fill="none" stroke="#52296a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M907.8 519 l-1.7 -3" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M912.5 517.9 l0.2 -3.4" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M917 519.5 l2 -2.8" fill="none" stroke="#52296a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M919.9 523.1 l3.2 -1.2" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="919.8" cy="529.1" r="1.8" fill="#c4ad5e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="913" cy="534" r="1.8" fill="#8e2f42" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="905.2" cy="530.8" r="1.8" fill="#c4ad5e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="904.2" cy="522.8" r="1.8" fill="#8e2f42" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="911" cy="518" r="1.8" fill="#c4ad5e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="918.9" cy="521.2" r="1.8" fill="#8e2f42" stroke="#2b1a10" stroke-width="0.9"/>
<path d="M912 533.7 l-5 8 l3 -0.4 l2 -6 M912 533.7 l5 8 l-3 -0.4 l-2 -6" fill="#8e2f42" stroke="#2b1a10" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M862 577 Q861 538 864 514 H888 Q891 538 890 577 Q876 580 862 577 Z" fill="#363970" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M862 577 Q861 538 864 514 H873 Q868 538 870 578 Z" fill="#444a98" opacity="0.5"/>
<path d="M890 577 Q891 538 888 514 H881 Q884 538 882 578 Z" fill="#25274a" opacity="0.45"/>
<path d="M862 526 H890" fill="none" stroke="#25274a" stroke-width="1" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M862 538 H890" fill="none" stroke="#25274a" stroke-width="1" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M862 550 H890" fill="none" stroke="#25274a" stroke-width="1" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M862 562 H890" fill="none" stroke="#25274a" stroke-width="1" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M873 532 h6 v9 h-6 z" fill="#0a0a16" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M857 518 L876 478 L895 518 Q876 524 857 518 Z" fill="#7a2a36" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M861 516 L876 482 L873 520 Z" fill="#9a3c48" opacity="0.7"/>
<circle cx="876" cy="477" r="2.4" fill="#c4ad5e" stroke="#2b1a10" stroke-width="1.4"/>
<path d="M934 577 Q933 538 936 514 H960 Q963 538 962 577 Q948 580 934 577 Z" fill="#363970" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M934 577 Q933 538 936 514 H945 Q940 538 942 578 Z" fill="#444a98" opacity="0.5"/>
<path d="M962 577 Q963 538 960 514 H953 Q956 538 954 578 Z" fill="#25274a" opacity="0.45"/>
<path d="M934 526 H962" fill="none" stroke="#25274a" stroke-width="1" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M934 538 H962" fill="none" stroke="#25274a" stroke-width="1" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M934 550 H962" fill="none" stroke="#25274a" stroke-width="1" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M934 562 H962" fill="none" stroke="#25274a" stroke-width="1" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M945 532 h6 v9 h-6 z" fill="#0a0a16" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M929 518 L948 478 L967 518 Q948 524 929 518 Z" fill="#7a2a36" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M933 516 L948 482 L945 520 Z" fill="#9a3c48" opacity="0.7"/>
<circle cx="948" cy="477" r="2.4" fill="#c4ad5e" stroke="#2b1a10" stroke-width="1.4"/>
<path d="M876 514Q894 520.7 912 510Q930 520.7 948 514" fill="none" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M881.7 516.3 L888.3 516.3 L885 524.5 Z" fill="#8e2f42" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M890.7 516.3 L897.3 516.3 L894 524.6 Z" fill="#c4ad5e" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M899.7 514.3 L906.3 514.3 L903 522.5 Z" fill="#4d6679" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M926.7 516.3 L933.3 516.3 L930 524.6 Z" fill="#6a2c4a" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M935.7 516.3 L942.3 516.3 L939 524.5 Z" fill="#8e2f42" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<ellipse cx="882" cy="579" rx="11" ry="3" fill="#ffcf70" opacity="0.05500000000000001"/>
<ellipse cx="882" cy="579" rx="7.7" ry="2.1" fill="#ffcf70" opacity="0.07700000000000001"/>
<ellipse cx="882" cy="579" rx="5" ry="1.4" fill="#ffcf70" opacity="0.11000000000000001"/>
<ellipse cx="882" cy="579" rx="2.6" ry="0.7" fill="#ffcf70" opacity="0.14300000000000002"/>
<circle cx="882" cy="555" r="9" fill="#ffcf70" opacity="0.10500000000000001"/>
<circle cx="882" cy="555" r="6.1" fill="#ffcf70" opacity="0.15000000000000002"/>
<circle cx="882" cy="555" r="3.6" fill="#ffcf70" opacity="0.24"/>
<ellipse cx="885" cy="579" rx="4.5" ry="2.4" fill="rgba(6,8,34,.42)"/>
<circle cx="882" cy="548" r="9" fill="rgba(255,226,122,0.4)"/><ellipse cx="882" cy="578" rx="5" ry="1.5" fill="rgba(20,30,40,.35)"/><rect x="880.5" y="552" width="3" height="25" fill="#352b4b" stroke="#2b1a10" stroke-width="1.3" stroke-linejoin="round"/><path d="M877 552L879 544H885L887 552Z" fill="#ffe27a" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/><path d="M878 544L882 540L886 544Z" fill="#4f4268" stroke="#2b1a10" stroke-width="1.3" stroke-linejoin="round"/><path d="M882 545V551" stroke="#2b1a10" stroke-width="0.8" stroke-linecap="round"/>
<ellipse cx="943" cy="579" rx="11" ry="3" fill="#ffcf70" opacity="0.05500000000000001"/>
<ellipse cx="943" cy="579" rx="7.7" ry="2.1" fill="#ffcf70" opacity="0.07700000000000001"/>
<ellipse cx="943" cy="579" rx="5" ry="1.4" fill="#ffcf70" opacity="0.11000000000000001"/>
<ellipse cx="943" cy="579" rx="2.6" ry="0.7" fill="#ffcf70" opacity="0.14300000000000002"/>
<circle cx="943" cy="555" r="9" fill="#ffcf70" opacity="0.10500000000000001"/>
<circle cx="943" cy="555" r="6.1" fill="#ffcf70" opacity="0.15000000000000002"/>
<circle cx="943" cy="555" r="3.6" fill="#ffcf70" opacity="0.24"/>
<ellipse cx="946" cy="579" rx="4.5" ry="2.4" fill="rgba(6,8,34,.42)"/>
<circle cx="943" cy="548" r="9" fill="rgba(255,226,122,0.4)"/><ellipse cx="943" cy="578" rx="5" ry="1.5" fill="rgba(20,30,40,.35)"/><rect x="941.5" y="552" width="3" height="25" fill="#352b4b" stroke="#2b1a10" stroke-width="1.3" stroke-linejoin="round"/><path d="M938 552L940 544H946L948 552Z" fill="#ffe27a" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/><path d="M939 544L943 540L947 544Z" fill="#4f4268" stroke="#2b1a10" stroke-width="1.3" stroke-linejoin="round"/><path d="M943 545V551" stroke="#2b1a10" stroke-width="0.8" stroke-linecap="round"/>
<circle cx="912" cy="556" r="18" fill="#ffcf70" opacity="0.06300000000000001"/>
<circle cx="912" cy="556" r="12.2" fill="#ffcf70" opacity="0.09000000000000001"/>
<circle cx="912" cy="556" r="7.2" fill="#ffcf70" opacity="0.14400000000000002"/>
<path d="M891 573 L933 535" fill="none" stroke="#2b1a10" stroke-width="8" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M891 573 L933 535" fill="none" stroke="#6c5c88" stroke-width="5" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M891 571.8 L933 533.8" fill="none" stroke="#5b4c78" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M933 571 L891 536" fill="none" stroke="#2b1a10" stroke-width="8" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M933 571 L891 536" fill="none" stroke="#6c5c88" stroke-width="5" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M933 569.8 L891 534.8" fill="none" stroke="#5b4c78" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M888 554 L936 552" fill="none" stroke="#2b1a10" stroke-width="9" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M888 554 L936 552" fill="none" stroke="#6c5c88" stroke-width="6" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M888 552.8 L936 550.8" fill="none" stroke="#5b4c78" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<circle cx="898" cy="553.4" r="1.5" fill="#9aa2c4" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="926" cy="552.6" r="1.5" fill="#9aa2c4" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="912" cy="553" r="1.5" fill="#9aa2c4" stroke="#2b1a10" stroke-width="0.9"/>
<path d="M882 578 L874 552" fill="none" stroke="#2b1a10" stroke-width="5.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M882 578 L874 552" fill="none" stroke="#4f4268" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M872 552 l2 -4 l2 4 Z" fill="#6c5c88" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M943 578 L951 552" fill="none" stroke="#2b1a10" stroke-width="5.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M943 578 L951 552" fill="none" stroke="#4f4268" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M949 552 l2 -4 l2 4 Z" fill="#6c5c88" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<ellipse cx="904" cy="584.3" rx="25.5" ry="7.5" fill="#ffcf70" opacity="0.06999999999999999"/>
<ellipse cx="904" cy="584.3" rx="17.8" ry="5.3" fill="#ffcf70" opacity="0.098"/>
<ellipse cx="904" cy="584.3" rx="11.5" ry="3.4" fill="#ffcf70" opacity="0.13999999999999999"/>
<ellipse cx="904" cy="584.3" rx="6.1" ry="1.8" fill="#ffcf70" opacity="0.182"/>
<circle cx="904" cy="578" r="18.8" fill="#ffcf70" opacity="0.14"/>
<circle cx="904" cy="578" r="12.8" fill="#ffcf70" opacity="0.2"/>
<circle cx="904" cy="578" r="7.5" fill="#ffcf70" opacity="0.24"/>
<ellipse cx="904" cy="584.9" rx="7.7" ry="2.3" fill="rgba(6,8,34,.42)"/>
<ellipse cx="904" cy="579" rx="7.5" ry="6.1" fill="#ff9a3c" stroke="#2b1a10" stroke-width="2"/>
<ellipse cx="902.5" cy="578.3" rx="4.7" ry="3.8" fill="#ffc060" opacity="0.85"/>
<path d="M900.3 573.3 Q898.3 579 900.3 584.6 M907.8 573.3 Q909.7 579 907.8 584.6" fill="none" stroke="#c0601f" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M899.4 579 L901 575.3 L902.7 579 Z" fill="#fff1b8" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M905.4 579 L907 575.3 L908.7 579 Z" fill="#fff1b8" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M899.5 580.1 Q904 584.6 908.5 580.1 l-1.5 0.8 l-1.5 -0.9 l-1.5 1.1 l-1.5 -0.9 Z" fill="#fff1b8" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M902.8 573.2 q0.6 -3 2.6 -3.7 l0.6 2.3 Z" fill="#4c5f66" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<ellipse cx="924" cy="584.9" rx="23.8" ry="7" fill="#ffcf70" opacity="0.06999999999999999"/>
<ellipse cx="924" cy="584.9" rx="16.7" ry="4.9" fill="#ffcf70" opacity="0.098"/>
<ellipse cx="924" cy="584.9" rx="10.7" ry="3.2" fill="#ffcf70" opacity="0.13999999999999999"/>
<ellipse cx="924" cy="584.9" rx="5.7" ry="1.7" fill="#ffcf70" opacity="0.182"/>
<circle cx="924" cy="579" r="17.5" fill="#ffcf70" opacity="0.14"/>
<circle cx="924" cy="579" r="11.9" fill="#ffcf70" opacity="0.2"/>
<circle cx="924" cy="579" r="7" fill="#ffcf70" opacity="0.24"/>
<ellipse cx="924" cy="585.5" rx="7.1" ry="2.1" fill="rgba(6,8,34,.42)"/>
<ellipse cx="924" cy="580" rx="7" ry="5.7" fill="#ff9a3c" stroke="#2b1a10" stroke-width="2"/>
<ellipse cx="922.6" cy="579.3" rx="4.3" ry="3.5" fill="#ffc060" opacity="0.85"/>
<path d="M920.5 574.7 Q918.7 580 920.5 585.2 M927.5 574.7 Q929.3 580 927.5 585.2" fill="none" stroke="#c0601f" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M919.2 579.9 L921.1 576.4 L922.9 579.9 Z" fill="#fff1b8" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M925.1 579.9 L926.9 576.4 L928.8 579.9 Z" fill="#fff1b8" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M919.8 581 L921.2 583.5 L922.6 581.7 L924 583.9 L925.4 581.7 L926.8 583.5 L928.2 581 Z" fill="#fff1b8" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M922.8 574.5 q0.6 -2.8 2.6 -3.5 l0.6 2.1 Z" fill="#4c5f66" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<ellipse cx="861" cy="585.5" rx="9" ry="2.2" fill="rgba(6,8,34,.42)"/>
<ellipse cx="860" cy="583" rx="9" ry="2.8" fill="#7f7a9c" stroke="#2b1a10" stroke-width="1.6"/>
<path d="M855.4 582 Q856 576 860 576 Q864 576 864.6 582 Z" fill="#a09cba" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M855.6 580.6 H864.4" fill="none" stroke="#8e2f42" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="961.2" cy="593" rx="15.4" ry="2.2" fill="rgba(6,8,34,.42)"/>
<path d="M950 590 L976.7 598.3" fill="none" stroke="#2b1a10" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M950 590 L976.7 598.3" fill="none" stroke="#6c5c88" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M977 594.2 Q980.8 595.3 980.6 599.5 Q978.4 603 974.6 601.8 M980.6 599.5 L986.3 601.2 M980.8 595.3 L987.5 597.4 M978.4 603 L985.1 605.1" fill="none" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M977 594.2 Q980.8 595.3 980.6 599.5 Q978.4 603 974.6 601.8 M980.6 599.5 L986.3 601.2 M980.8 595.3 L987.5 597.4 M978.4 603 L985.1 605.1" fill="none" stroke="#9aa2c4" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="1065.3" cy="472" rx="62.6" ry="5" fill="rgba(6,8,34,.42)"/>
<path d="M1079.6 417.5 V395 H1089.6 V417.5 Z" fill="#7b7e9c" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M1078.2 395 H1091 V392 H1078.2 Z" fill="#555874" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M996 470 L996.6 434 L1103.4 434 L1104 470 Q1050 471.6 996 470 Z" fill="#7681b0" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M997.5 469 L998 436 L1032.7 436 L1028.4 469 Z" fill="#a7aed2" opacity="0.45"/>
<path d="M996 465 H1104 L1104 470 Q1050 471.6 996 470 Z" fill="#555874" opacity="0.7"/>
<path d="M998 445 H1102" fill="none" stroke="#352b4b" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M998 435 V465" fill="none" stroke="#352b4b" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M1036.5 435 V465" fill="none" stroke="#352b4b" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M1063.5 435 V465" fill="none" stroke="#352b4b" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M1102 435 V465" fill="none" stroke="#352b4b" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M998 445 L1013.3 436 M1102 445 L1086.7 436" fill="none" stroke="#352b4b" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="1017.6" cy="454" rx="13" ry="10.5" fill="#ffd36a" opacity="0.07"/>
<ellipse cx="1017.6" cy="454" rx="10" ry="8" fill="#ffd36a" opacity="0.1"/>
<path d="M1010.6 446 H1024.6 V460 H1010.6 Z" fill="#ffd36a" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M1011.6 458 H1023.6 V459.4 H1011.6 Z" fill="#ff9a3c" opacity="0.55"/>
<path d="M1017.6 446 V460 M1010.6 453 H1024.6" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1005.6 446 H1009.6 V460 H1005.6 Z M1025.6 446 H1029.6 V460 H1025.6 Z" fill="#4d6679" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M1009.6 461 H1025.6 V465 H1009.6 Z" fill="#4f4268" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<circle cx="1012.6" cy="459" r="2.2" fill="#8e2f42" stroke="#2b1a10" stroke-width="1"/>
<circle cx="1016.1" cy="459" r="2.2" fill="#c4ad5e" stroke="#2b1a10" stroke-width="1"/>
<circle cx="1019.6" cy="459" r="2.2" fill="#6a3d86" stroke="#2b1a10" stroke-width="1"/>
<circle cx="1023.1" cy="459" r="2.2" fill="#8e2f42" stroke="#2b1a10" stroke-width="1"/>
<path d="M1075.4 446 H1089.4 V460 H1075.4 Z" fill="#232a58" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M1075.4 446 L1081.4 446 L1075.4 453 Z" fill="#5a639a" opacity="0.5"/>
<path d="M1082.4 446 V460 M1075.4 453 H1089.4" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1070.4 446 H1074.4 V460 H1070.4 Z M1090.4 446 H1094.4 V460 H1090.4 Z" fill="#4d6679" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M1074.4 461 H1090.4 V465 H1074.4 Z" fill="#4f4268" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<circle cx="1077.4" cy="459" r="2.2" fill="#8e2f42" stroke="#2b1a10" stroke-width="1"/>
<circle cx="1080.9" cy="459" r="2.2" fill="#c4ad5e" stroke="#2b1a10" stroke-width="1"/>
<circle cx="1084.4" cy="459" r="2.2" fill="#6a3d86" stroke="#2b1a10" stroke-width="1"/>
<circle cx="1087.9" cy="459" r="2.2" fill="#8e2f42" stroke="#2b1a10" stroke-width="1"/>
<path d="M1043 470 V453 Q1043 446 1050 446 Q1057 446 1057 453 V470 Z" fill="#6c5c88" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M1050 446 V470 M1043 458 H1057" fill="none" stroke="#352b4b" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="1053.4" cy="460" r="1" fill="#c4ad5e" stroke="#2b1a10" stroke-width="0.8"/>
<ellipse cx="1050" cy="439" rx="6.6" ry="6.3" fill="none" stroke="#2b1a10" stroke-width="6.4"/>
<ellipse cx="1050" cy="439" rx="6.6" ry="6.3" fill="none" stroke="#7f7a9c" stroke-width="4.2"/>
<path d="M1056.5 440.2 l3.3 0.7" fill="none" stroke="#52296a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1054.7 443.4 l2.4 2.4" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1051.5 445.1 l0.8 3.3" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1047.8 444.9 l-1.1 3.2" fill="none" stroke="#52296a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1044.8 442.8 l-2.7 2.1" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1043.4 439.5 l-3.4 0.3" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1044.2 436.1 l-3 -1.6" fill="none" stroke="#52296a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1046.7 433.5 l-1.7 -3" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1050.4 432.7 l0.2 -3.4" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1053.9 433.9 l2 -2.8" fill="none" stroke="#52296a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1056.1 436.7 l3.2 -1.2" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="1056.1" cy="441.4" r="1.8" fill="#c4ad5e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="1050.8" cy="445.2" r="1.8" fill="#8e2f42" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="1044.7" cy="442.8" r="1.8" fill="#c4ad5e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="1043.9" cy="436.5" r="1.8" fill="#8e2f42" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="1049.3" cy="432.8" r="1.8" fill="#c4ad5e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="1055.3" cy="435.3" r="1.8" fill="#8e2f42" stroke="#2b1a10" stroke-width="0.9"/>
<path d="M1050 444.9 l-5 8 l3 -0.4 l2 -6 M1050 444.9 l5 8 l-3 -0.4 l-2 -6" fill="#8e2f42" stroke="#2b1a10" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M987 438 Q993 419 1005 404 L1095 404 Q1107 419 1113 438 Q1050 442 987 438 Z" fill="#7a2a36" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M991 435 Q995 419 1006 406 L1028.4 406 Q1017.6 422 1013.3 438 Z" fill="#9a3c48" opacity="0.7"/>
<path d="M991 427.4 Q1050 429.8 1109 427.4" fill="none" stroke="#4c1a28" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M993 418.4 Q1050 420.2 1107 418.4" fill="none" stroke="#4c1a28" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M1000 436 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M1012 436 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M1018 436 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M1030 436 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M1036 436 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M1048 436 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M1054 436 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M1066 436 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M1072 436 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M1084 436 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M1090 436 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M1102 436 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<ellipse cx="1034.4" cy="642" rx="58" ry="5" fill="rgba(6,8,34,.42)"/>
<path d="M1047 590.6 V569 H1057 V590.6 Z" fill="#7b7e9c" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M1045.6 569 H1058.4 V566 H1045.6 Z" fill="#555874" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M970 640 L970.6 606 L1069.4 606 L1070 640 Q1020 641.6 970 640 Z" fill="#4249a7" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M971.5 639 L972 608 L1004 608 L1000 639 Z" fill="#a7aed2" opacity="0.45"/>
<path d="M970 635 H1070 L1070 640 Q1020 641.6 970 640 Z" fill="#555874" opacity="0.7"/>
<path d="M972 617 H1068" fill="none" stroke="#352b4b" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M972 607 V635" fill="none" stroke="#352b4b" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M1007.5 607 V635" fill="none" stroke="#352b4b" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M1032.5 607 V635" fill="none" stroke="#352b4b" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M1068 607 V635" fill="none" stroke="#352b4b" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M972 617 L986 608 M1068 617 L1054 608" fill="none" stroke="#352b4b" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="990" cy="624" rx="13" ry="10.5" fill="#ffd36a" opacity="0.07"/>
<ellipse cx="990" cy="624" rx="10" ry="8" fill="#ffd36a" opacity="0.1"/>
<path d="M983 616 H997 V630 H983 Z" fill="#ffd36a" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M984 628 H996 V629.4 H984 Z" fill="#ff9a3c" opacity="0.55"/>
<path d="M990 616 V630 M983 623 H997" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M978 616 H982 V630 H978 Z M998 616 H1002 V630 H998 Z" fill="#4d6679" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M982 631 H998 V635 H982 Z" fill="#4f4268" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<circle cx="985" cy="629" r="2.2" fill="#8e2f42" stroke="#2b1a10" stroke-width="1"/>
<circle cx="988.5" cy="629" r="2.2" fill="#c4ad5e" stroke="#2b1a10" stroke-width="1"/>
<circle cx="992" cy="629" r="2.2" fill="#6a3d86" stroke="#2b1a10" stroke-width="1"/>
<circle cx="995.5" cy="629" r="2.2" fill="#8e2f42" stroke="#2b1a10" stroke-width="1"/>
<ellipse cx="1050" cy="624" rx="13" ry="10.5" fill="#ffd36a" opacity="0.07"/>
<ellipse cx="1050" cy="624" rx="10" ry="8" fill="#ffd36a" opacity="0.1"/>
<path d="M1043 616 H1057 V630 H1043 Z" fill="#ffd36a" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M1044 628 H1056 V629.4 H1044 Z" fill="#ff9a3c" opacity="0.55"/>
<path d="M1050 616 V630 M1043 623 H1057" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1038 616 H1042 V630 H1038 Z M1058 616 H1062 V630 H1058 Z" fill="#4d6679" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M1042 631 H1058 V635 H1042 Z" fill="#4f4268" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<circle cx="1045" cy="629" r="2.2" fill="#8e2f42" stroke="#2b1a10" stroke-width="1"/>
<circle cx="1048.5" cy="629" r="2.2" fill="#c4ad5e" stroke="#2b1a10" stroke-width="1"/>
<circle cx="1052" cy="629" r="2.2" fill="#6a3d86" stroke="#2b1a10" stroke-width="1"/>
<circle cx="1055.5" cy="629" r="2.2" fill="#8e2f42" stroke="#2b1a10" stroke-width="1"/>
<path d="M1013 640 V623 Q1013 616 1020 616 Q1027 616 1027 623 V640 Z" fill="#6c5c88" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M1020 616 V640 M1013 628 H1027" fill="none" stroke="#352b4b" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="1023.4" cy="630" r="1" fill="#c4ad5e" stroke="#2b1a10" stroke-width="0.8"/>
<ellipse cx="1020" cy="609" rx="6.6" ry="6.3" fill="none" stroke="#2b1a10" stroke-width="6.4"/>
<ellipse cx="1020" cy="609" rx="6.6" ry="6.3" fill="none" stroke="#7f7a9c" stroke-width="4.2"/>
<path d="M1026.5 610.2 l3.3 0.7" fill="none" stroke="#52296a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1024.7 613.4 l2.4 2.4" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1021.5 615.1 l0.8 3.3" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1017.8 614.9 l-1.1 3.2" fill="none" stroke="#52296a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1014.8 612.8 l-2.7 2.1" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1013.4 609.5 l-3.4 0.3" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1014.2 606.1 l-3 -1.6" fill="none" stroke="#52296a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1016.7 603.5 l-1.7 -3" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1020.4 602.7 l0.2 -3.4" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1023.9 603.9 l2 -2.8" fill="none" stroke="#52296a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1026.1 606.7 l3.2 -1.2" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="1026.1" cy="611.4" r="1.8" fill="#c4ad5e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="1020.8" cy="615.2" r="1.8" fill="#8e2f42" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="1014.7" cy="612.8" r="1.8" fill="#c4ad5e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="1013.9" cy="606.5" r="1.8" fill="#8e2f42" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="1019.3" cy="602.8" r="1.8" fill="#c4ad5e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="1025.3" cy="605.3" r="1.8" fill="#8e2f42" stroke="#2b1a10" stroke-width="0.9"/>
<path d="M1020 614.9 l-5 8 l3 -0.4 l2 -6 M1020 614.9 l5 8 l-3 -0.4 l-2 -6" fill="#8e2f42" stroke="#2b1a10" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M961 610 Q967 592 979 578 L1061 578 Q1073 592 1079 610 Q1020 614 961 610 Z" fill="#652a20" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M965 607 Q969 592 980 580 L1000 580 Q990 594.8 986 610 Z" fill="#272b62" opacity="0.7"/>
<path d="M965 600.1 Q1020 602.5 1075 600.1" fill="none" stroke="#4c1a28" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M967 591.6 Q1020 593.5 1073 591.6" fill="none" stroke="#4c1a28" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M974 608 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M986 608 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M992 608 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M1004 608 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M1010 608 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M1022 608 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M1028 608 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M1040 608 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M1046 608 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M1058 608 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M1064 608 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<ellipse cx="968" cy="469" rx="22" ry="5" fill="rgba(6,8,34,.42)"/>
<ellipse cx="960" cy="468" rx="23.4" ry="5" fill="rgba(20,30,40,.35)"/><path d="M949.2 468L951 441H960L961.8 468Z" fill="#4f4268" stroke="#2b1a10" stroke-width="2.7" stroke-linejoin="round"/><circle cx="942" cy="428.4" r="16.2" fill="#52296a" stroke="#2b1a10" stroke-width="2.7"/><circle cx="967.2" cy="426.6" r="17.1" fill="#52296a" stroke="#2b1a10" stroke-width="2.7"/><circle cx="954.6" cy="412.2" r="19.8" fill="#6a3d86" stroke="#2b1a10" stroke-width="2.7"/><path d="M942 410.4Q949.2 399.6 961.8 401.4" stroke="#8a63a6" stroke-width="4.5" fill="none" stroke-linecap="round" opacity=".9"/><circle cx="947.4" cy="424.8" r="2.7" fill="#c4ad5e"/><circle cx="969" cy="432" r="2.7" fill="#c4ad5e"/>
<ellipse cx="1118" cy="561" rx="22" ry="5" fill="rgba(6,8,34,.42)"/>
<ellipse cx="1110" cy="560" rx="23.4" ry="5" fill="rgba(20,30,40,.35)"/><path d="M1099.2 560L1101 533H1110L1111.8 560Z" fill="#4f4268" stroke="#2b1a10" stroke-width="2.7" stroke-linejoin="round"/><circle cx="1092" cy="520.4" r="16.2" fill="#3a2f72" stroke="#2b1a10" stroke-width="2.7"/><circle cx="1117.2" cy="518.6" r="17.1" fill="#3a2f72" stroke="#2b1a10" stroke-width="2.7"/><circle cx="1104.6" cy="504.2" r="19.8" fill="#524590" stroke="#2b1a10" stroke-width="2.7"/><path d="M1092 502.4Q1099.2 491.6 1111.8 493.4" stroke="#7468b0" stroke-width="4.5" fill="none" stroke-linecap="round" opacity=".9"/><circle cx="1097.4" cy="516.8" r="2.7" fill="#c4ad5e"/><circle cx="1119" cy="524" r="2.7" fill="#c4ad5e"/>
<ellipse cx="1148" cy="641" rx="22" ry="5" fill="rgba(6,8,34,.42)"/>
<ellipse cx="1140" cy="640" rx="23.4" ry="5" fill="rgba(20,30,40,.35)"/><path d="M1129.2 640L1131 613H1140L1141.8 640Z" fill="#4f4268" stroke="#2b1a10" stroke-width="2.7" stroke-linejoin="round"/><circle cx="1122" cy="600.4" r="16.2" fill="#432460" stroke="#2b1a10" stroke-width="2.7"/><circle cx="1147.2" cy="598.6" r="17.1" fill="#432460" stroke="#2b1a10" stroke-width="2.7"/><circle cx="1134.6" cy="584.2" r="19.8" fill="#5c3478" stroke="#2b1a10" stroke-width="2.7"/><path d="M1122 582.4Q1129.2 571.6 1141.8 573.4" stroke="#7c58a0" stroke-width="4.5" fill="none" stroke-linecap="round" opacity=".9"/><circle cx="1127.4" cy="596.8" r="2.7" fill="#c4ad5e"/><circle cx="1149" cy="604" r="2.7" fill="#c4ad5e"/>
<ellipse cx="993" cy="665" rx="22" ry="5" fill="rgba(6,8,34,.42)"/>
<ellipse cx="985" cy="664" rx="23.4" ry="5" fill="rgba(20,30,40,.35)"/><path d="M974.2 664L976 637H985L986.8 664Z" fill="#4f4268" stroke="#2b1a10" stroke-width="2.7" stroke-linejoin="round"/><circle cx="967" cy="624.4" r="16.2" fill="#4a2a5c" stroke="#2b1a10" stroke-width="2.7"/><circle cx="992.2" cy="622.6" r="17.1" fill="#4a2a5c" stroke="#2b1a10" stroke-width="2.7"/><circle cx="979.6" cy="608.2" r="19.8" fill="#64407a" stroke="#2b1a10" stroke-width="2.7"/><path d="M967 606.4Q974.2 595.6 986.8 597.4" stroke="#8a68a0" stroke-width="4.5" fill="none" stroke-linecap="round" opacity=".9"/><circle cx="972.4" cy="620.8" r="2.7" fill="#c4ad5e"/><circle cx="994" cy="628" r="2.7" fill="#c4ad5e"/>
<ellipse cx="1122" cy="522.2" rx="11.5" ry="3" fill="rgba(6,8,34,.42)"/>
<ellipse cx="1120" cy="516" rx="11" ry="9.5" fill="#7f7a9c" stroke="#2b1a10" stroke-width="2.2"/>
<ellipse cx="1117" cy="513.2" rx="5" ry="3" fill="#a09cba" opacity="0.9"/>
<path d="M1111 513 Q1120 510.5 1129 513.2 M1110 518 Q1120 515.5 1130 518 M1112 521.8 Q1120 519.8 1128 521.8" fill="none" stroke="#575270" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M1118 507 V525" fill="none" stroke="#352b4b" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<ellipse cx="1102" cy="529.6" rx="10.4" ry="2.7" fill="rgba(6,8,34,.42)"/>
<ellipse cx="1100" cy="524" rx="9.9" ry="8.5" fill="#7f7a9c" stroke="#2b1a10" stroke-width="2.2"/>
<ellipse cx="1097.3" cy="521.5" rx="4.5" ry="2.7" fill="#a09cba" opacity="0.9"/>
<path d="M1091.9 521.3 Q1100 519.1 1108.1 521.5 M1091 525.8 Q1100 523.6 1109 525.8 M1092.8 529.2 Q1100 527.4 1107.2 529.2" fill="none" stroke="#575270" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M1098.2 515.9 V532.1" fill="none" stroke="#352b4b" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<ellipse cx="972" cy="618.2" rx="8.2" ry="2.4" fill="rgba(6,8,34,.42)"/>
<ellipse cx="972" cy="612" rx="8" ry="6.6" fill="#a8531f" stroke="#2b1a10" stroke-width="2"/>
<path d="M968.4 606.1 Q966.2 612 968.4 617.8" fill="none" stroke="#6b2e15" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M975.6 606.1 Q977.8 612 975.6 617.8" fill="none" stroke="#6b2e15" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M967 609 Q969.2 607 971.6 607" fill="none" stroke="#d0782c" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M970.6 605.8 q0.6 -3.2 2.8 -4 l0.6 2.4 Z" fill="#4c5f66" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="990" cy="623.1" rx="6.6" ry="2" fill="rgba(6,8,34,.42)"/>
<ellipse cx="990" cy="618" rx="6.5" ry="5.3" fill="#a8531f" stroke="#2b1a10" stroke-width="2"/>
<path d="M987.1 613.2 Q985.3 618 987.1 622.7" fill="none" stroke="#6b2e15" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M992.9 613.2 Q994.7 618 992.9 622.7" fill="none" stroke="#6b2e15" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M986 615.5 Q987.7 614 989.7 614" fill="none" stroke="#d0782c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M988.6 612.9 q0.6 -2.6 2.8 -3.2 l0.6 2 Z" fill="#4c5f66" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="590.8" cy="131.4" rx="38" ry="7" fill="rgba(6,8,34,.42)"/>
<path d="M541 129 Q543 118 545 112 L595 112 Q597 118 599 129 Q570 133 541 129 Z" fill="#7b7e9c" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M545 112 Q548 96 553 82 L587 82 Q592 96 595 112 Z" fill="#7681b0" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M545 112 Q548 96 553 82 L561 82 Q556 98 553 112 Z" fill="#a7aed2" opacity="0.55"/>
<path d="M575 82 L587 82 Q592 96 595 112 L577 112 Z" fill="#59638f" opacity="0.75"/>
<path d="M549 100 H592 M551 90 H590" fill="none" stroke="#59638f" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M543 112 Q570 117 597 112" fill="none" stroke="#2b1a10" stroke-width="5.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M543 112 Q570 117 597 112" fill="none" stroke="#6c5c88" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M562 129 V122 Q562 116 570 116 Q578 116 578 122 V129 Z" fill="#6c5c88" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M570 116 V129" fill="none" stroke="#352b4b" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="570" cy="98" r="9" fill="#ffd36a" opacity="0.084"/>
<circle cx="570" cy="98" r="6.1" fill="#ffd36a" opacity="0.12"/>
<circle cx="570" cy="98" r="3.6" fill="#ffd36a" opacity="0.192"/>
<circle cx="570" cy="98" r="4.2" fill="#ffd36a" stroke="#2b1a10" stroke-width="1.8"/>
<path d="M570 94 V102 M566 98 H574" fill="none" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M540 128 Q539 120 543 118.5 L547 118.5 Q551 120 550 128 Z" fill="#484fb2" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M542 118.5 H548" fill="none" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M548 130 Q547 122 551 120.5 L555 120.5 Q559 122 558 130 Z" fill="#a7aed2" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M550 120.5 H556" fill="none" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M547 85 Q550 66 570 59 Q590 66 593 85 Q570 91 547 85 Z" fill="#7a2a36" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M549 83 Q551 68 565 62 Q556 72 557 86 Z" fill="#9a3c48" opacity="0.75"/>
<path d="M553 80 Q570 85 587 80" fill="none" stroke="#4c1a28" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<circle cx="570" cy="58" r="2.6" fill="#c4ad5e" stroke="#2b1a10" stroke-width="1.4"/>
<circle cx="570" cy="76" r="4.8" fill="#352b4b" stroke="#2b1a10" stroke-width="2"/>
<circle cx="570" cy="76" r="1.7" fill="#c4ad5e"/>
<ellipse cx="407.9" cy="132.4" rx="66" ry="7" fill="rgba(6,8,34,.42)"/>
<path d="M336 130 L336 94 L345 74 L390 57 L435 74 L444 94 L444 130 Z" fill="#5f281f" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M344 128 V96" fill="none" stroke="#4f2019" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M352 128 V96" fill="none" stroke="#4f2019" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M360 128 V84" fill="none" stroke="#4f2019" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M368 128 V84" fill="none" stroke="#4f2019" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M376 128 V84" fill="none" stroke="#4f2019" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M384 128 V84" fill="none" stroke="#4f2019" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M392 128 V84" fill="none" stroke="#4f2019" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M400 128 V84" fill="none" stroke="#4f2019" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M408 128 V84" fill="none" stroke="#4f2019" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M416 128 V84" fill="none" stroke="#4f2019" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M424 128 V96" fill="none" stroke="#4f2019" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M432 128 V96" fill="none" stroke="#4f2019" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M338 128 L338 95 L346 77 L360 71 L350 128 Z" fill="#21244d" opacity="0.45"/>
<path d="M334 95 L343 72 L390 54 L437 72 L446 95" fill="none" stroke="#2b1a10" stroke-width="6.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M334 95 L343 72 L390 54 L437 72 L446 95" fill="none" stroke="#a7aed2" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M372 130 V102 Q372 94 390 94 Q408 94 408 102 V130 Z" fill="#0b0c18" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M374 129 Q380 112 390 114 Q400 111 406 129 Z" fill="#7f7a9c" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M378 126 l4 -7 M388 127 l-1 -9 M398 127 l3 -8" fill="none" stroke="#575270" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M372 130 L359 130 L359 104 L372 100 Z" fill="#6c5c88" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M408 130 L421 130 L421 104 L408 100 Z" fill="#6c5c88" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M359 104 L372 130 M372 100 L359 130 M408 100 L421 130 M421 104 L408 130" fill="none" stroke="#a7aed2" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<circle cx="390" cy="87" r="11" fill="#ffd36a" opacity="0.07700000000000001"/>
<circle cx="390" cy="87" r="7.5" fill="#ffd36a" opacity="0.11000000000000001"/>
<circle cx="390" cy="87" r="4.4" fill="#ffd36a" opacity="0.17600000000000002"/>
<path d="M381 82 H399 V92 H381 Z" fill="#3a2a40" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M382 91 q4 -9 9 -6 q5 -5 8 6 Z" fill="#7f7a9c" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="390" cy="71" rx="8" ry="7.6" fill="none" stroke="#2b1a10" stroke-width="6.4"/>
<ellipse cx="390" cy="71" rx="8" ry="7.6" fill="none" stroke="#7f7a9c" stroke-width="4.2"/>
<path d="M397.8 72.5 l3.3 0.7" fill="none" stroke="#52296a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M395.7 76.3 l2.4 2.4" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M391.8 78.4 l0.8 3.3" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M387.3 78.2 l-1.1 3.2" fill="none" stroke="#52296a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M383.7 75.6 l-2.7 2.1" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M382 71.7 l-3.4 0.3" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M382.9 67.5 l-3 -1.6" fill="none" stroke="#52296a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M386.1 64.4 l-1.7 -3" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M390.4 63.4 l0.2 -3.4" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M394.7 64.8 l2 -2.8" fill="none" stroke="#52296a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M397.4 68.2 l3.2 -1.2" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="397.4" cy="74" r="1.8" fill="#c4ad5e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="391" cy="78.5" r="1.8" fill="#8e2f42" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="383.6" cy="75.5" r="1.8" fill="#c4ad5e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="382.7" cy="68" r="1.8" fill="#8e2f42" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="389.1" cy="63.4" r="1.8" fill="#c4ad5e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="396.4" cy="66.5" r="1.8" fill="#8e2f42" stroke="#2b1a10" stroke-width="0.9"/>
<path d="M390 78.2 l-5 8 l3 -0.4 l2 -6 M390 78.2 l5 8 l-3 -0.4 l-2 -6" fill="#8e2f42" stroke="#2b1a10" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M388 55 L388 47 Q386 44 388 42 L392 43 L391 47 L392 55 Z" fill="#c4ad5e" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M340 130 L346 92 M350 130 L356 92" fill="none" stroke="#2b1a10" stroke-width="3.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M340 130 L346 92 M350 130 L356 92" fill="none" stroke="#6c5c88" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M344 100 H355" fill="none" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M343.2 108 H354.2" fill="none" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M342.4 116 H353.4" fill="none" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M341.6 124 H352.6" fill="none" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="399" cy="134.5" rx="9" ry="2.2" fill="rgba(6,8,34,.42)"/>
<ellipse cx="398" cy="132" rx="9" ry="2.8" fill="#7f7a9c" stroke="#2b1a10" stroke-width="1.6"/>
<path d="M393.4 131 Q394 125 398 125 Q402 125 402.6 131 Z" fill="#a09cba" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M393.6 129.6 H402.4" fill="none" stroke="#8e2f42" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="382.4" cy="137" rx="14.3" ry="2.2" fill="rgba(6,8,34,.42)"/>
<path d="M372 134 L397.8 137.1" fill="none" stroke="#2b1a10" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M372 134 L397.8 137.1" fill="none" stroke="#6c5c88" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M397.3 133 Q401.3 133.5 401.8 137.6 Q400.3 141.4 396.3 141 M401.8 137.6 L407.7 138.3 M401.3 133.5 L408.2 134.3 M400.3 141.4 L407.3 142.3" fill="none" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M397.3 133 Q401.3 133.5 401.8 137.6 Q400.3 141.4 396.3 141 M401.8 137.6 L407.7 138.3 M401.3 133.5 L408.2 134.3 M400.3 141.4 L407.3 142.3" fill="none" stroke="#9aa2c4" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="430" cy="133.6" rx="22.1" ry="6.5" fill="#ffcf70" opacity="0.06999999999999999"/>
<ellipse cx="430" cy="133.6" rx="15.5" ry="4.6" fill="#ffcf70" opacity="0.098"/>
<ellipse cx="430" cy="133.6" rx="9.9" ry="2.9" fill="#ffcf70" opacity="0.13999999999999999"/>
<ellipse cx="430" cy="133.6" rx="5.3" ry="1.6" fill="#ffcf70" opacity="0.182"/>
<circle cx="430" cy="128" r="16.3" fill="#ffcf70" opacity="0.14"/>
<circle cx="430" cy="128" r="11.1" fill="#ffcf70" opacity="0.2"/>
<circle cx="430" cy="128" r="6.5" fill="#ffcf70" opacity="0.24"/>
<ellipse cx="430" cy="134.1" rx="6.6" ry="2" fill="rgba(6,8,34,.42)"/>
<ellipse cx="430" cy="129" rx="6.5" ry="5.3" fill="#ff9a3c" stroke="#2b1a10" stroke-width="2"/>
<ellipse cx="428.7" cy="128.4" rx="4" ry="3.3" fill="#ffc060" opacity="0.85"/>
<path d="M426.8 124.1 Q425.1 129 426.8 133.8 M433.3 124.1 Q434.9 129 433.3 133.8" fill="none" stroke="#c0601f" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<circle cx="427.5" cy="127.8" r="1.3" fill="#fff1b8" stroke="#2b1a10" stroke-width="1"/>
<circle cx="432.5" cy="127.8" r="1.3" fill="#fff1b8" stroke="#2b1a10" stroke-width="1"/>
<path d="M426 129.8 Q430 134.5 434 129.8 Q430 131 426 129.8 Z" fill="#fff1b8" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M428.8 123.9 q0.6 -2.6 2.6 -3.2 l0.6 2 Z" fill="#4c5f66" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<ellipse cx="278" cy="90" rx="30" ry="6" fill="rgba(6,8,34,.42)"/>
<ellipse cx="268" cy="88" rx="22.9" ry="4.8" fill="rgba(20,30,40,.35)"/><path d="M257.4 88L259.2 61.6H268L269.8 88Z" fill="#4f4268" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/><circle cx="250.4" cy="49.3" r="15.8" fill="#52296a" stroke="#2b1a10" stroke-width="2.6"/><circle cx="275" cy="47.5" r="16.7" fill="#52296a" stroke="#2b1a10" stroke-width="2.6"/><circle cx="262.7" cy="33.4" r="19.4" fill="#6a3d86" stroke="#2b1a10" stroke-width="2.6"/><path d="M250.4 31.7Q257.4 21.1 269.8 22.9" stroke="#8a63a6" stroke-width="4.4" fill="none" stroke-linecap="round" opacity=".9"/><circle cx="255.7" cy="45.8" r="2.6" fill="#c4ad5e"/><circle cx="276.8" cy="52.8" r="2.6" fill="#c4ad5e"/>
<ellipse cx="308" cy="90" rx="20.8" ry="4.4" fill="rgba(20,30,40,.35)"/><path d="M298.4 90L300 66H308L309.6 90Z" fill="#4f4268" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/><circle cx="292" cy="54.8" r="14.4" fill="#432460" stroke="#2b1a10" stroke-width="2.4"/><circle cx="314.4" cy="53.2" r="15.2" fill="#432460" stroke="#2b1a10" stroke-width="2.4"/><circle cx="303.2" cy="40.4" r="17.6" fill="#5c3478" stroke="#2b1a10" stroke-width="2.4"/><path d="M292 38.8Q298.4 29.2 309.6 30.8" stroke="#7c58a0" stroke-width="4" fill="none" stroke-linecap="round" opacity=".9"/><circle cx="296.8" cy="51.6" r="2.4" fill="#c4ad5e"/><circle cx="316" cy="58" r="2.4" fill="#c4ad5e"/>
<circle cx="285" cy="88" r="2.4" fill="#8e2f42" stroke="#2b1a10" stroke-width="1"/>
<circle cx="296" cy="89" r="2.4" fill="#c4ad5e" stroke="#2b1a10" stroke-width="1"/>
<circle cx="261" cy="87" r="2.4" fill="#8e2f42" stroke="#2b1a10" stroke-width="1"/>
<ellipse cx="179.9" cy="92.2" rx="44" ry="6" fill="rgba(6,8,34,.42)"/>
<ellipse cx="152" cy="84.1" rx="15" ry="3.9" fill="rgba(6,8,34,.42)"/>
<ellipse cx="150" cy="76" rx="14.3" ry="12.4" fill="#7f7a9c" stroke="#2b1a10" stroke-width="2.2"/>
<ellipse cx="146.1" cy="72.4" rx="6.5" ry="3.9" fill="#a09cba" opacity="0.9"/>
<path d="M138.3 72.1 Q150 68.9 161.7 72.4 M137 78.6 Q150 75.4 163 78.6 M139.6 83.5 Q150 80.9 160.4 83.5" fill="none" stroke="#575270" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M147.4 64.3 V87.7" fill="none" stroke="#352b4b" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<ellipse cx="194" cy="85.1" rx="15" ry="3.9" fill="rgba(6,8,34,.42)"/>
<ellipse cx="192" cy="77" rx="14.3" ry="12.4" fill="#7f7a9c" stroke="#2b1a10" stroke-width="2.2"/>
<ellipse cx="188.1" cy="73.4" rx="6.5" ry="3.9" fill="#a09cba" opacity="0.9"/>
<path d="M180.3 73.1 Q192 69.9 203.7 73.4 M179 79.6 Q192 76.4 205 79.6 M181.6 84.5 Q192 81.9 202.4 84.5" fill="none" stroke="#575270" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M189.4 65.3 V88.7" fill="none" stroke="#352b4b" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<ellipse cx="173" cy="63.1" rx="15" ry="3.9" fill="rgba(6,8,34,.42)"/>
<ellipse cx="171" cy="55" rx="14.3" ry="12.4" fill="#7f7a9c" stroke="#2b1a10" stroke-width="2.2"/>
<ellipse cx="167.1" cy="51.4" rx="6.5" ry="3.9" fill="#a09cba" opacity="0.9"/>
<path d="M159.3 51.1 Q171 47.9 182.7 51.4 M158 57.6 Q171 54.4 184 57.6 M160.6 62.5 Q171 59.9 181.4 62.5" fill="none" stroke="#575270" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M168.4 43.3 V66.7" fill="none" stroke="#352b4b" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M188 62 L208 36 M184 62 L204 36" fill="none" stroke="#2b1a10" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M188 62 L208 36 M184 62 L204 36" fill="none" stroke="#6c5c88" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="215" cy="89.5" rx="7.1" ry="2.1" fill="rgba(6,8,34,.42)"/>
<ellipse cx="215" cy="84" rx="7" ry="5.7" fill="#a8531f" stroke="#2b1a10" stroke-width="2"/>
<path d="M211.9 78.8 Q210 84 211.9 89" fill="none" stroke="#6b2e15" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M218.2 78.8 Q220 84 218.2 89" fill="none" stroke="#6b2e15" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M210.7 81.3 Q212.6 79.7 214.7 79.7" fill="none" stroke="#d0782c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M213.6 78.5 q0.6 -2.8 2.8 -3.5 l0.6 2.1 Z" fill="#4c5f66" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="130" cy="88.7" rx="6.1" ry="1.8" fill="rgba(6,8,34,.42)"/>
<ellipse cx="130" cy="84" rx="6" ry="4.9" fill="#a8531f" stroke="#2b1a10" stroke-width="2"/>
<path d="M127.3 79.6 Q125.7 84 127.3 88.3" fill="none" stroke="#6b2e15" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M132.7 79.6 Q134.3 84 132.7 88.3" fill="none" stroke="#6b2e15" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M126.3 81.7 Q127.9 80.3 129.7 80.3" fill="none" stroke="#d0782c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M128.6 79.3 q0.6 -2.4 2.8 -3 l0.6 1.8 Z" fill="#4c5f66" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="765.7" cy="92" rx="65" ry="5" fill="rgba(6,8,34,.42)"/>
<path d="M776.4 48.6 V27 H786.4 V48.6 Z" fill="#7b7e9c" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M775 27 H787.8 V24 H775 Z" fill="#555874" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M694 90 L694.6 64 L805.4 64 L806 90 Q750 91.6 694 90 Z" fill="#7681b0" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M695.5 89 L696 66 L732.1 66 L727.6 89 Z" fill="#a7aed2" opacity="0.45"/>
<path d="M694 85 H806 L806 90 Q750 91.6 694 90 Z" fill="#555874" opacity="0.7"/>
<path d="M696 75 H804" fill="none" stroke="#352b4b" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M696 65 V85" fill="none" stroke="#352b4b" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M736 65 V85" fill="none" stroke="#352b4b" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M764 65 V85" fill="none" stroke="#352b4b" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M804 65 V85" fill="none" stroke="#352b4b" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M696 75 L711.9 66 M804 75 L788.1 66" fill="none" stroke="#352b4b" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="761.2" cy="74" rx="13" ry="10.5" fill="#ffd36a" opacity="0.07"/>
<ellipse cx="761.2" cy="74" rx="10" ry="8" fill="#ffd36a" opacity="0.1"/>
<path d="M754.2 66 H768.2 V80 H754.2 Z" fill="#ffd36a" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M755.2 78 H767.2 V79.4 H755.2 Z" fill="#ff9a3c" opacity="0.55"/>
<path d="M761.2 66 V80 M754.2 73 H768.2" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M749.2 66 H753.2 V80 H749.2 Z M769.2 66 H773.2 V80 H769.2 Z" fill="#4d6679" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M753.2 81 H769.2 V85 H753.2 Z" fill="#4f4268" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<circle cx="756.2" cy="79" r="2.2" fill="#8e2f42" stroke="#2b1a10" stroke-width="1"/>
<circle cx="759.7" cy="79" r="2.2" fill="#c4ad5e" stroke="#2b1a10" stroke-width="1"/>
<circle cx="763.2" cy="79" r="2.2" fill="#6a3d86" stroke="#2b1a10" stroke-width="1"/>
<circle cx="766.7" cy="79" r="2.2" fill="#8e2f42" stroke="#2b1a10" stroke-width="1"/>
<path d="M782.2 66 H796.2 V80 H782.2 Z" fill="#232a58" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M782.2 66 L788.2 66 L782.2 73 Z" fill="#5a639a" opacity="0.5"/>
<path d="M789.2 66 V80 M782.2 73 H796.2" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M777.2 66 H781.2 V80 H777.2 Z M797.2 66 H801.2 V80 H797.2 Z" fill="#4d6679" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M781.2 81 H797.2 V85 H781.2 Z" fill="#4f4268" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<circle cx="784.2" cy="79" r="2.2" fill="#8e2f42" stroke="#2b1a10" stroke-width="1"/>
<circle cx="787.7" cy="79" r="2.2" fill="#c4ad5e" stroke="#2b1a10" stroke-width="1"/>
<circle cx="791.2" cy="79" r="2.2" fill="#6a3d86" stroke="#2b1a10" stroke-width="1"/>
<circle cx="794.7" cy="79" r="2.2" fill="#8e2f42" stroke="#2b1a10" stroke-width="1"/>
<path d="M718.4 90 V73 Q718.4 66 725.4 66 Q732.4 66 732.4 73 V90 Z" fill="#6c5c88" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M725.4 66 V90 M718.4 78 H732.4" fill="none" stroke="#352b4b" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="728.8" cy="80" r="1" fill="#c4ad5e" stroke="#2b1a10" stroke-width="0.8"/>
<ellipse cx="725.4" cy="59" rx="6.6" ry="6.3" fill="none" stroke="#2b1a10" stroke-width="6.4"/>
<ellipse cx="725.4" cy="59" rx="6.6" ry="6.3" fill="none" stroke="#7f7a9c" stroke-width="4.2"/>
<path d="M731.8 60.2 l3.3 0.7" fill="none" stroke="#52296a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M730.1 63.4 l2.4 2.4" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M726.9 65.1 l0.8 3.3" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M723.1 64.9 l-1.1 3.2" fill="none" stroke="#52296a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M720.1 62.8 l-2.7 2.1" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M718.8 59.5 l-3.4 0.3" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M719.5 56.1 l-3 -1.6" fill="none" stroke="#52296a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M722.1 53.5 l-1.7 -3" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M725.7 52.7 l0.2 -3.4" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M729.2 53.9 l2 -2.8" fill="none" stroke="#52296a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M731.5 56.7 l3.2 -1.2" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="731.4" cy="61.4" r="1.8" fill="#c4ad5e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="726.2" cy="65.2" r="1.8" fill="#8e2f42" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="720.1" cy="62.8" r="1.8" fill="#c4ad5e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="719.3" cy="56.5" r="1.8" fill="#8e2f42" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="724.6" cy="52.8" r="1.8" fill="#c4ad5e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="730.7" cy="55.3" r="1.8" fill="#8e2f42" stroke="#2b1a10" stroke-width="0.9"/>
<path d="M725.4 64.9 l-5 8 l3 -0.4 l2 -6 M725.4 64.9 l5 8 l-3 -0.4 l-2 -6" fill="#8e2f42" stroke="#2b1a10" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M685 68 Q691 50 703 36 L797 36 Q809 50 815 68 Q750 72 685 68 Z" fill="#652a20" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M689 65 Q693 50 704 38 L727.6 38 Q716.4 52.8 711.9 68 Z" fill="#272b62" opacity="0.7"/>
<path d="M689 58.1 Q750 60.5 811 58.1" fill="none" stroke="#4c1a28" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M691 49.6 Q750 51.5 809 49.6" fill="none" stroke="#4c1a28" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M698 66 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M710 66 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M716 66 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M728 66 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M734 66 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M746 66 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M752 66 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M764 66 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M770 66 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M782 66 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M788 66 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M800 66 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<ellipse cx="700" cy="93.5" rx="7.1" ry="2.1" fill="rgba(6,8,34,.42)"/>
<ellipse cx="700" cy="88" rx="7" ry="5.7" fill="#a8531f" stroke="#2b1a10" stroke-width="2"/>
<path d="M696.9 82.8 Q695 88 696.9 93" fill="none" stroke="#6b2e15" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M703.2 82.8 Q705 88 703.2 93" fill="none" stroke="#6b2e15" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M695.7 85.3 Q697.6 83.7 699.7 83.7" fill="none" stroke="#d0782c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M698.6 82.5 q0.6 -2.8 2.8 -3.5 l0.6 2.1 Z" fill="#4c5f66" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="712" cy="95.3" rx="5.6" ry="1.7" fill="rgba(6,8,34,.42)"/>
<ellipse cx="712" cy="91" rx="5.5" ry="4.5" fill="#d0782c" stroke="#2b1a10" stroke-width="2"/>
<path d="M709.5 86.9 Q708 91 709.5 95" fill="none" stroke="#6b2e15" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M714.5 86.9 Q716 91 714.5 95" fill="none" stroke="#6b2e15" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M708.6 88.9 Q710.1 87.6 711.7 87.6" fill="none" stroke="#d0782c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M710.6 86.7 q0.6 -2.2 2.8 -2.7 l0.6 1.7 Z" fill="#4c5f66" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M52 300 Q60 288 100 291 Q140 287 168 296 Q176 330 169 360 Q174 392 166 408 Q120 414 80 410 Q56 408 52 404 Q46 360 52 300 Z" fill="#34417f" stroke="#141b42" stroke-width="1.4" stroke-linejoin="round" opacity="0.95"/>
<path d="M60.03353669634089 304 Q110 304.1797301871702 159.50203728163615 305" fill="none" stroke="#1d2655" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M56.29350282950327 316 Q110 314.08369665779173 161.92623336287215 317" fill="none" stroke="#1d2655" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M56.45151054300368 328 Q110 328.6577023889404 159.1251682471484 329" fill="none" stroke="#1d2655" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M59.98143623769283 340 Q110 337.60211967886426 159.6185682816431 341" fill="none" stroke="#1d2655" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M59.436140617821366 352 Q110 350.1092747943476 159.68482358148322 353" fill="none" stroke="#1d2655" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M56.28518201643601 364 Q110 363.56969908694737 159.43801151076332 365" fill="none" stroke="#1d2655" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M61.067559770774096 376 Q110 373.4179553091526 158.72172144521028 377" fill="none" stroke="#1d2655" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M60.999163968954235 388 Q110 387.86166692595 159.17707046400756 389" fill="none" stroke="#1d2655" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M61.74193552462384 400 Q110 399.2750446628779 160.1912839859724 401" fill="none" stroke="#1d2655" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M61.8 316.7 l1.4 -5 M64.8 316.7 l-1 -4" fill="none" stroke="#575270" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M77.4 373.9 l1.4 -5 M80.4 373.9 l-1 -4" fill="none" stroke="#575270" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M88.1 328 l1.4 -5 M91.1 328 l-1 -4" fill="none" stroke="#575270" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M130.8 368.1 l1.4 -5 M133.8 368.1 l-1 -4" fill="none" stroke="#575270" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M164.2 386.4 l1.4 -5 M167.2 386.4 l-1 -4" fill="none" stroke="#575270" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M148.1 393.4 l1.4 -5 M151.1 393.4 l-1 -4" fill="none" stroke="#575270" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M93.8 339.4 l1.4 -5 M96.8 339.4 l-1 -4" fill="none" stroke="#575270" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M98.4 305.4 l1.4 -5 M101.4 305.4 l-1 -4" fill="none" stroke="#575270" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M148.2 298.9 l1.4 -5 M151.2 298.9 l-1 -4" fill="none" stroke="#575270" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M101.9 302.9 l1.4 -5 M104.9 302.9 l-1 -4" fill="none" stroke="#575270" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M106.5 393.8 l1.4 -5 M109.5 393.8 l-1 -4" fill="none" stroke="#575270" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M163.2 368.8 l1.4 -5 M166.2 368.8 l-1 -4" fill="none" stroke="#575270" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M146.3 356.1 l1.4 -5 M149.3 356.1 l-1 -4" fill="none" stroke="#575270" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M99.7 314.2 l1.4 -5 M102.7 314.2 l-1 -4" fill="none" stroke="#575270" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M161.3 376.3 l1.4 -5 M164.3 376.3 l-1 -4" fill="none" stroke="#575270" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M162 386.1 l1.4 -5 M165 386.1 l-1 -4" fill="none" stroke="#575270" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M87.1 384.4 l1.4 -5 M90.1 384.4 l-1 -4" fill="none" stroke="#575270" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M102.1 392 l1.4 -5 M105.1 392 l-1 -4" fill="none" stroke="#575270" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M143.9 397.5 l1.4 -5 M146.9 397.5 l-1 -4" fill="none" stroke="#575270" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M109 337.9 l1.4 -5 M112 337.9 l-1 -4" fill="none" stroke="#575270" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M151.4 322.2 l1.4 -5 M154.4 322.2 l-1 -4" fill="none" stroke="#575270" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M142 339 l1.4 -5 M145 339 l-1 -4" fill="none" stroke="#575270" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M145.4 309.8 l1.4 -5 M148.4 309.8 l-1 -4" fill="none" stroke="#575270" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M158.1 315.2 l1.4 -5 M161.1 315.2 l-1 -4" fill="none" stroke="#575270" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M148.6 355.6 l1.4 -5 M151.6 355.6 l-1 -4" fill="none" stroke="#575270" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M158.9 350.1 l1.4 -5 M161.9 350.1 l-1 -4" fill="none" stroke="#575270" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<ellipse cx="72.9" cy="319" rx="13.3" ry="3.8" fill="rgba(6,8,34,.42)"/>
<path d="M61.5 318 Q63.9 300.9 67.2 292.4 Q70.4 300.9 69.1 318 Z" fill="#7f7a9c" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M66.2 318 Q66.8 300.9 70 292.4 Q73.2 300.9 73.8 318 Z" fill="#34417f" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M71 318 Q69.6 300.9 72.9 292.4 Q76.1 300.9 78.6 318 Z" fill="#7f7a9c" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M64.3 307.6 Q70 310 75.7 307.6" fill="none" stroke="#352b4b" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M65.8 294.3 l-2.5 -5.7" fill="none" stroke="#575270" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M67.9 294.3 l-1.2 -5.7" fill="none" stroke="#575270" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M70 294.3 l0 -5.7" fill="none" stroke="#575270" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M72.1 294.3 l1.2 -5.7" fill="none" stroke="#575270" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M74.2 294.3 l2.5 -5.7" fill="none" stroke="#575270" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="152.9" cy="319" rx="13.3" ry="3.8" fill="rgba(6,8,34,.42)"/>
<path d="M141.5 318 Q143.9 300.9 147.2 292.4 Q150.4 300.9 149.1 318 Z" fill="#7f7a9c" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M146.2 318 Q146.8 300.9 150 292.4 Q153.2 300.9 153.8 318 Z" fill="#34417f" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M151 318 Q149.6 300.9 152.9 292.4 Q156.1 300.9 158.6 318 Z" fill="#7f7a9c" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M144.3 307.6 Q150 310 155.7 307.6" fill="none" stroke="#352b4b" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M145.8 294.3 l-2.5 -5.7" fill="none" stroke="#575270" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M147.9 294.3 l-1.2 -5.7" fill="none" stroke="#575270" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M150 294.3 l0 -5.7" fill="none" stroke="#575270" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M152.1 294.3 l1.2 -5.7" fill="none" stroke="#575270" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M154.2 294.3 l2.5 -5.7" fill="none" stroke="#575270" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="72.9" cy="359" rx="13.3" ry="3.8" fill="rgba(6,8,34,.42)"/>
<path d="M61.5 358 Q63.9 340.9 67.2 332.4 Q70.4 340.9 69.1 358 Z" fill="#7f7a9c" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M66.2 358 Q66.8 340.9 70 332.4 Q73.2 340.9 73.8 358 Z" fill="#34417f" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M71 358 Q69.6 340.9 72.9 332.4 Q76.1 340.9 78.6 358 Z" fill="#7f7a9c" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M64.3 347.6 Q70 350 75.7 347.6" fill="none" stroke="#352b4b" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M65.8 334.3 l-2.5 -5.7" fill="none" stroke="#575270" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M67.9 334.3 l-1.2 -5.7" fill="none" stroke="#575270" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M70 334.3 l0 -5.7" fill="none" stroke="#575270" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M72.1 334.3 l1.2 -5.7" fill="none" stroke="#575270" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M74.2 334.3 l2.5 -5.7" fill="none" stroke="#575270" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="152.9" cy="359" rx="13.3" ry="3.8" fill="rgba(6,8,34,.42)"/>
<path d="M141.5 358 Q143.9 340.9 147.2 332.4 Q150.4 340.9 149.1 358 Z" fill="#7f7a9c" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M146.2 358 Q146.8 340.9 150 332.4 Q153.2 340.9 153.8 358 Z" fill="#34417f" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M151 358 Q149.6 340.9 152.9 332.4 Q156.1 340.9 158.6 358 Z" fill="#7f7a9c" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M144.3 347.6 Q150 350 155.7 347.6" fill="none" stroke="#352b4b" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M145.8 334.3 l-2.5 -5.7" fill="none" stroke="#575270" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M147.9 334.3 l-1.2 -5.7" fill="none" stroke="#575270" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M150 334.3 l0 -5.7" fill="none" stroke="#575270" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M152.1 334.3 l1.2 -5.7" fill="none" stroke="#575270" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M154.2 334.3 l2.5 -5.7" fill="none" stroke="#575270" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="112.9" cy="399" rx="13.3" ry="3.8" fill="rgba(6,8,34,.42)"/>
<path d="M101.5 398 Q103.9 380.9 107.2 372.4 Q110.4 380.9 109.1 398 Z" fill="#7f7a9c" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M106.2 398 Q106.8 380.9 110 372.4 Q113.2 380.9 113.8 398 Z" fill="#34417f" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M111 398 Q109.6 380.9 112.9 372.4 Q116.1 380.9 118.6 398 Z" fill="#7f7a9c" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M104.3 387.6 Q110 390 115.7 387.6" fill="none" stroke="#352b4b" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M105.8 374.3 l-2.5 -5.7" fill="none" stroke="#575270" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M107.9 374.3 l-1.2 -5.7" fill="none" stroke="#575270" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M110 374.3 l0 -5.7" fill="none" stroke="#575270" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M112.1 374.3 l1.2 -5.7" fill="none" stroke="#575270" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M114.2 374.3 l2.5 -5.7" fill="none" stroke="#575270" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="152.9" cy="399" rx="13.3" ry="3.8" fill="rgba(6,8,34,.42)"/>
<path d="M141.5 398 Q143.9 380.9 147.2 372.4 Q150.4 380.9 149.1 398 Z" fill="#7f7a9c" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M146.2 398 Q146.8 380.9 150 372.4 Q153.2 380.9 153.8 398 Z" fill="#34417f" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M151 398 Q149.6 380.9 152.9 372.4 Q156.1 380.9 158.6 398 Z" fill="#7f7a9c" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M144.3 387.6 Q150 390 155.7 387.6" fill="none" stroke="#352b4b" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M145.8 374.3 l-2.5 -5.7" fill="none" stroke="#575270" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M147.9 374.3 l-1.2 -5.7" fill="none" stroke="#575270" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M150 374.3 l0 -5.7" fill="none" stroke="#575270" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M152.1 374.3 l1.2 -5.7" fill="none" stroke="#575270" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M154.2 374.3 l2.5 -5.7" fill="none" stroke="#575270" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="114" cy="324" rx="15" ry="4" fill="rgba(6,8,34,.42)"/>
<path d="M98.3 317.2 Q113.8 311.2 126.1 320.8 Q129.6 323.6 125.1 325.7 Q110.8 325.9 97.7 320.2 Z" fill="#7f7a9c" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M110.3 313.5 L108.1 324.3" fill="none" stroke="#352b4b" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="76" cy="400" rx="15" ry="4" fill="rgba(6,8,34,.42)"/>
<path d="M60.8 400.8 Q70.9 387.5 86.5 389.3 Q90.9 389.8 88.2 394 Q76.1 401.6 61.9 403.6 Z" fill="#7f7a9c" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M69.1 391.4 L72.9 401.7" fill="none" stroke="#352b4b" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="117.1" cy="362.9" rx="17" ry="4.5" fill="rgba(6,8,34,.42)"/>
<path d="M110 361 L122.2 322" fill="none" stroke="#2b1a10" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M110 361 L122.2 322" fill="none" stroke="#6c5c88" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M96.3 338 L140.3 329" fill="none" stroke="#2b1a10" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M96.3 338 L140.3 329" fill="none" stroke="#6c5c88" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M96.3 338 l-5 -4 m5 4 l-6 1 m6 -1 l-4 5" fill="none" stroke="#575270" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M140.3 329 l5 -4 m-5 4 l6 1 m-6 -1 l4 5" fill="none" stroke="#575270" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M106.4 332 Q103.4 346 108.4 354 L122.4 355 Q127.4 346 124.4 331 Q115.4 336 106.4 332 Z" fill="#3d52a6" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M110.4 341 h5 v5 h-5 z" fill="#c4ad5e" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M108.4 354 l-2 6 M115.4 354 l0 7 M122.4 354 l2 6" fill="none" stroke="#575270" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="119.8" cy="323" r="8" fill="#a9a0bc" stroke="#2b1a10" stroke-width="2.2"/>
<circle cx="116.8" cy="321.5" r="1.5" fill="#2b1a10"/>
<circle cx="122.8" cy="321.5" r="1.5" fill="#2b1a10"/>
<path d="M115.8 327 q2 2 4 0 t4 0" fill="none" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="124.8" cy="316" rx="13" ry="3.3" fill="#7f7a9c" stroke="#2b1a10" stroke-width="2"/>
<path d="M118.4 315 Q124.8 304 131.2 315 Z" fill="#a09cba" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M118.8 313 H130.8" fill="none" stroke="#8e2f42" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="130" cy="370.2" rx="20.4" ry="6" fill="#ffcf70" opacity="0.06999999999999999"/>
<ellipse cx="130" cy="370.2" rx="14.3" ry="4.2" fill="#ffcf70" opacity="0.098"/>
<ellipse cx="130" cy="370.2" rx="9.2" ry="2.7" fill="#ffcf70" opacity="0.13999999999999999"/>
<ellipse cx="130" cy="370.2" rx="4.9" ry="1.4" fill="#ffcf70" opacity="0.182"/>
<circle cx="130" cy="365" r="15" fill="#ffcf70" opacity="0.14"/>
<circle cx="130" cy="365" r="10.2" fill="#ffcf70" opacity="0.2"/>
<circle cx="130" cy="365" r="6" fill="#ffcf70" opacity="0.24"/>
<ellipse cx="130" cy="370.7" rx="6.1" ry="1.8" fill="rgba(6,8,34,.42)"/>
<ellipse cx="130" cy="366" rx="6" ry="4.9" fill="#ff9a3c" stroke="#2b1a10" stroke-width="2"/>
<ellipse cx="128.8" cy="365.4" rx="3.7" ry="3" fill="#ffc060" opacity="0.85"/>
<path d="M127 361.4 Q125.4 366 127 370.4 M133 361.4 Q134.6 366 133 370.4" fill="none" stroke="#c0601f" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M125.9 365.9 L127.5 362.9 L129.1 365.9 Z" fill="#fff1b8" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M130.9 365.9 L132.5 362.9 L134.1 365.9 Z" fill="#fff1b8" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M126.4 366.8 L127.6 369 L128.8 367.4 L130 369.4 L131.2 367.4 L132.4 369 L133.6 366.8 Z" fill="#fff1b8" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M128.8 361.3 q0.6 -2.4 2.6 -3 l0.6 1.8 Z" fill="#4c5f66" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<ellipse cx="67" cy="409.5" rx="8.1" ry="2" fill="rgba(6,8,34,.42)"/>
<ellipse cx="66" cy="407" rx="8.1" ry="2.5" fill="#7f7a9c" stroke="#2b1a10" stroke-width="1.6"/>
<path d="M61.9 406 Q62.4 400.8 66 400.8 Q69.6 400.8 70.1 406 Z" fill="#a09cba" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M62 404.6 H70" fill="none" stroke="#8e2f42" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="567.5" cy="252.4" rx="64" ry="7" fill="rgba(6,8,34,.42)"/>
<path d="M504 208 V160" fill="none" stroke="#2b1a10" stroke-width="5.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M504 208 V160" fill="none" stroke="#352b4b" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M596 208 V160" fill="none" stroke="#2b1a10" stroke-width="5.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M596 208 V160" fill="none" stroke="#352b4b" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M506 206 L506 166 Q550 174 594 166 L594 206 Z" fill="#3a4095" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M510 196 Q550 204 590 196 M510 184 Q550 192 590 184" fill="none" stroke="#2a2e64" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M520 168 L528 188 L534 172 Z M556 172 L562 196 L570 174 Z M580 184 L586 206 L592 186 Z" fill="#101638" opacity="0.95"/>
<path d="M532 190 Q536 202 531 212 L540 208 Q541 198 538 190 Z" fill="#3a4095" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M497 207 H603 L610 228 H490 Z" fill="#6c5c88" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M505 208 L502 227" fill="none" stroke="#352b4b" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M518 208 L515 227" fill="none" stroke="#352b4b" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M531 208 L528 227" fill="none" stroke="#352b4b" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M544 208 L541 227" fill="none" stroke="#352b4b" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M557 208 L554 227" fill="none" stroke="#352b4b" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M570 208 L567 227" fill="none" stroke="#352b4b" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M583 208 L580 227" fill="none" stroke="#352b4b" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M596 208 L593 227" fill="none" stroke="#352b4b" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M490 228 H610 V247 Q550 251 490 247 Z" fill="#4f4268" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M498 229 V247" fill="none" stroke="#352b4b" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M509 229 V247" fill="none" stroke="#352b4b" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M520 229 V247" fill="none" stroke="#352b4b" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M531 229 V247" fill="none" stroke="#352b4b" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M542 229 V247" fill="none" stroke="#352b4b" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M553 229 V247" fill="none" stroke="#352b4b" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M564 229 V247" fill="none" stroke="#352b4b" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M575 229 V247" fill="none" stroke="#352b4b" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M586 229 V247" fill="none" stroke="#352b4b" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M597 229 V247" fill="none" stroke="#352b4b" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M492 230 H520 V246 Q506 248 492 246 Z" fill="#6c5c88" opacity="0.35"/>
<path d="M535 247 H565 V252 H535 Z" fill="#352b4b" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M540 252 H560 V256 H540 Z" fill="#4f4268" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M510 222 Q508 216 514 215 Q519 213 521 217 Q526 214 530 218 Q533 223 527 225 Q522 227 520 224 Q515 227 510 222 Z" fill="#6c5c88" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M530 218 L546 212" fill="none" stroke="#2b1a10" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M530 218 L546 212" fill="none" stroke="#352b4b" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M508 229 L538 226" fill="none" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M574 214 H589 V226 H574 Q569 220 574 214 Z" fill="#a7aed2" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="589" cy="220" rx="3.6" ry="6" fill="#8e95bc" stroke="#2b1a10" stroke-width="1.6"/>
<path d="M574 217 H589 M574 223 H589" fill="none" stroke="#8e2f42" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M566 228 L576 231 M568 232 L577 228" fill="none" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M542 224 h6 l0.6 4 h-6 Z" fill="#a7aed2" stroke="#2b1a10" stroke-width="0.9" stroke-linejoin="round"/>
<path d="M553 227 h6 l-0.8 4 h-6 Z" fill="#a7aed2" stroke="#2b1a10" stroke-width="0.9" stroke-linejoin="round"/>
<path d="M531 228 h6 l1.6 4 h-6 Z" fill="#a7aed2" stroke="#2b1a10" stroke-width="0.9" stroke-linejoin="round"/>
<ellipse cx="552" cy="226.9" rx="23.8" ry="7" fill="#ffcf70" opacity="0.06999999999999999"/>
<ellipse cx="552" cy="226.9" rx="16.7" ry="4.9" fill="#ffcf70" opacity="0.098"/>
<ellipse cx="552" cy="226.9" rx="10.7" ry="3.2" fill="#ffcf70" opacity="0.13999999999999999"/>
<ellipse cx="552" cy="226.9" rx="5.7" ry="1.7" fill="#ffcf70" opacity="0.182"/>
<circle cx="552" cy="221" r="17.5" fill="#ffcf70" opacity="0.14"/>
<circle cx="552" cy="221" r="11.9" fill="#ffcf70" opacity="0.2"/>
<circle cx="552" cy="221" r="7" fill="#ffcf70" opacity="0.24"/>
<ellipse cx="552" cy="227.5" rx="7.1" ry="2.1" fill="rgba(6,8,34,.42)"/>
<ellipse cx="552" cy="222" rx="7" ry="5.7" fill="#ff9a3c" stroke="#2b1a10" stroke-width="2"/>
<ellipse cx="550.6" cy="221.3" rx="4.3" ry="3.5" fill="#ffc060" opacity="0.85"/>
<path d="M548.5 216.7 Q546.7 222 548.5 227.2 M555.5 216.7 Q557.3 222 555.5 227.2" fill="none" stroke="#c0601f" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M547.7 222 L549.2 218.5 L550.7 222 Z" fill="#fff1b8" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M553.3 222 L554.8 218.5 L556.3 222 Z" fill="#fff1b8" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M547.8 223.1 Q552 227.3 556.2 223.1 l-1.4 0.7 l-1.4 -0.8 l-1.4 1 l-1.4 -0.8 Z" fill="#fff1b8" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M550.8 216.5 q0.6 -2.8 2.6 -3.5 l0.6 2.1 Z" fill="#4c5f66" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<ellipse cx="504" cy="233.5" rx="8.1" ry="2" fill="rgba(6,8,34,.42)"/>
<ellipse cx="503" cy="231" rx="8.1" ry="2.5" fill="#7f7a9c" stroke="#2b1a10" stroke-width="1.6"/>
<path d="M498.9 230 Q499.4 224.8 503 224.8 Q506.6 224.8 507.1 230 Z" fill="#a09cba" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M499 228.6 H507" fill="none" stroke="#8e2f42" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M494 230 V170" fill="none" stroke="#2b1a10" stroke-width="6.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M494 230 V170" fill="none" stroke="#4f4268" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M606 230 V170" fill="none" stroke="#2b1a10" stroke-width="6.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M606 230 V170" fill="none" stroke="#4f4268" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M484 172 Q492 156 522 150 L578 150 Q608 156 616 172 Q604 168 594 174 Q583 168 572 174 Q561 168 550 174 Q539 168 528 174 Q517 168 506 174 Q496 168 484 172 Z" fill="#8e2f42" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M516 150 L528 150 L513 174 L499 174 Z" fill="#a7aed2" opacity="0.95"/>
<path d="M572 150 L584 150 L601 174 L587 174 Z" fill="#a7aed2" opacity="0.95"/>
<path d="M544 148 L556 148 L557 174 L543 174 Z" fill="#a7aed2" opacity="0.95"/>
<path d="M531 150 L541 150 L534 174 L522 174 Z" fill="#a7aed2" opacity="0.95"/>
<path d="M559 150 L569 150 L578 174 L566 174 Z" fill="#a7aed2" opacity="0.95"/>
<path d="M484 172 Q492 156 522 150 L578 150 Q608 156 616 172" fill="none" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M530 176 L534 182 L538 176 M562 176 L566 182 L570 176" fill="none" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round" stroke-linecap="round" opacity="0"/>
<circle cx="550" cy="146" r="4" fill="#c4ad5e" stroke="#2b1a10" stroke-width="1.8"/>
<path d="M494 177Q522 186.2 550 182Q578 186.2 606 177" fill="none" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M502.4 180.2 L508 180.2 L505.2 187.1 Z" fill="#8e2f42" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M513.6 182.2 L519.2 182.2 L516.4 189.1 Z" fill="#c4ad5e" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M524.8 183.2 L530.4 183.2 L527.6 190.1 Z" fill="#4d6679" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M558.4 183.2 L564 183.2 L561.2 190.1 Z" fill="#6a2c4a" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M569.6 183.2 L575.2 183.2 L572.4 190.1 Z" fill="#8e2f42" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M592 180.2 L597.6 180.2 L594.8 187.1 Z" fill="#4d6679" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<ellipse cx="550" cy="186" rx="5.8" ry="5.5" fill="none" stroke="#2b1a10" stroke-width="6.4"/>
<ellipse cx="550" cy="186" rx="5.8" ry="5.5" fill="none" stroke="#7f7a9c" stroke-width="4.2"/>
<path d="M555.7 187.1 l3.3 0.7" fill="none" stroke="#52296a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M554.2 189.8 l2.4 2.4" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M551.3 191.4 l0.8 3.3" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M548.1 191.2 l-1.1 3.2" fill="none" stroke="#52296a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M545.4 189.4 l-2.7 2.1" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M544.2 186.5 l-3.4 0.3" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M544.9 183.4 l-3 -1.6" fill="none" stroke="#52296a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M547.1 181.2 l-1.7 -3" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M550.3 180.5 l0.2 -3.4" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M553.4 181.5 l2 -2.8" fill="none" stroke="#52296a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M555.4 184 l3.2 -1.2" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="555.3" cy="188.1" r="1.8" fill="#c4ad5e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="550.7" cy="191.5" r="1.8" fill="#8e2f42" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="545.4" cy="189.3" r="1.8" fill="#c4ad5e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="544.7" cy="183.8" r="1.8" fill="#8e2f42" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="549.3" cy="180.5" r="1.8" fill="#c4ad5e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="554.7" cy="182.7" r="1.8" fill="#8e2f42" stroke="#2b1a10" stroke-width="0.9"/>
<path d="M550 191.2 l-5 8 l3 -0.4 l2 -6 M550 191.2 l5 8 l-3 -0.4 l-2 -6" fill="#8e2f42" stroke="#2b1a10" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="480" cy="248" rx="13.6" ry="3.7" fill="#ffcf70" opacity="0.05500000000000001"/>
<ellipse cx="480" cy="248" rx="9.5" ry="2.6" fill="#ffcf70" opacity="0.07700000000000001"/>
<ellipse cx="480" cy="248" rx="6.1" ry="1.7" fill="#ffcf70" opacity="0.11000000000000001"/>
<ellipse cx="480" cy="248" rx="3.3" ry="0.9" fill="#ffcf70" opacity="0.14300000000000002"/>
<circle cx="480" cy="218.5" r="11.2" fill="#ffcf70" opacity="0.10500000000000001"/>
<circle cx="480" cy="218.5" r="7.6" fill="#ffcf70" opacity="0.15000000000000002"/>
<circle cx="480" cy="218.5" r="4.5" fill="#ffcf70" opacity="0.24"/>
<ellipse cx="483" cy="248" rx="5.6" ry="2.4" fill="rgba(6,8,34,.42)"/>
<circle cx="480" cy="209.8" r="11.2" fill="rgba(255,226,122,0.4)"/><ellipse cx="480" cy="247" rx="6.2" ry="1.9" fill="rgba(20,30,40,.35)"/><rect x="478.1" y="214.8" width="3.7" height="31" fill="#352b4b" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/><path d="M473.8 214.8L476.3 204.8H483.7L486.2 214.8Z" fill="#ffe27a" stroke="#2b1a10" stroke-width="1.9" stroke-linejoin="round"/><path d="M475 204.8L480 199.9L485 204.8Z" fill="#4f4268" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/><path d="M480 206.1V213.5" stroke="#2b1a10" stroke-width="1" stroke-linecap="round"/>
<ellipse cx="622" cy="248" rx="13.6" ry="3.7" fill="#ffcf70" opacity="0.05500000000000001"/>
<ellipse cx="622" cy="248" rx="9.5" ry="2.6" fill="#ffcf70" opacity="0.07700000000000001"/>
<ellipse cx="622" cy="248" rx="6.1" ry="1.7" fill="#ffcf70" opacity="0.11000000000000001"/>
<ellipse cx="622" cy="248" rx="3.3" ry="0.9" fill="#ffcf70" opacity="0.14300000000000002"/>
<circle cx="622" cy="218.5" r="11.2" fill="#ffcf70" opacity="0.10500000000000001"/>
<circle cx="622" cy="218.5" r="7.6" fill="#ffcf70" opacity="0.15000000000000002"/>
<circle cx="622" cy="218.5" r="4.5" fill="#ffcf70" opacity="0.24"/>
<ellipse cx="625" cy="248" rx="5.6" ry="2.4" fill="rgba(6,8,34,.42)"/>
<circle cx="622" cy="209.8" r="11.2" fill="rgba(255,226,122,0.4)"/><ellipse cx="622" cy="247" rx="6.2" ry="1.9" fill="rgba(20,30,40,.35)"/><rect x="620.1" y="214.8" width="3.7" height="31" fill="#352b4b" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/><path d="M615.8 214.8L618.3 204.8H625.7L628.2 214.8Z" fill="#ffe27a" stroke="#2b1a10" stroke-width="1.9" stroke-linejoin="round"/><path d="M617 204.8L622 199.9L627 204.8Z" fill="#4f4268" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/><path d="M622 206.1V213.5" stroke="#2b1a10" stroke-width="1" stroke-linecap="round"/>
<ellipse cx="579.2" cy="291.9" rx="40" ry="4.5" fill="rgba(6,8,34,.42)"/>
<ellipse cx="544" cy="265" rx="20" ry="3" fill="rgba(6,8,34,.42)"/>
<path d="M523 262 L557 255 L559 260 L525 267 Z" fill="#4f4268" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M527 266 L524 272 M553 260 L557 267" fill="none" stroke="#2b1a10" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M527 266 L524 272 M553 260 L557 267" fill="none" stroke="#352b4b" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M529 268 L568 262 L575 281 L527 285 Z" fill="#c9cfec" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M531 267 l4 -0.4 l1 17 l-4 0.4 z" fill="#8e2f42" opacity="0.55"/>
<path d="M540 266.4 l4 -0.4 l1 17 l-4 0.4 z" fill="#8e2f42" opacity="0.55"/>
<path d="M549 265.8 l4 -0.4 l1 17 l-4 0.4 z" fill="#8e2f42" opacity="0.55"/>
<path d="M558 265.2 l4 -0.4 l1 17 l-4 0.4 z" fill="#8e2f42" opacity="0.55"/>
<path d="M567 264.6 l4 -0.4 l1 17 l-4 0.4 z" fill="#8e2f42" opacity="0.55"/>
<path d="M527 285 q3 4 6 0 t6 0 t6 0 t6 0 t6 0 t6 0 t6 0" fill="none" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M531 268 L568 262" fill="none" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M534 285 L528 292 M566 282 L572 290" fill="none" stroke="#2b1a10" stroke-width="4.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M534 285 L528 292 M566 282 L572 290" fill="none" stroke="#352b4b" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M527 285 Q519 289 521 295 L541 293 L536 286 Z" fill="#c9cfec" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M538 266 Q538 273 544 274 Q551 274 552 267 Z" fill="#4a4a62" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="545" cy="266" rx="7" ry="2.6" fill="#2a2438" stroke="#2b1a10" stroke-width="1.4"/>
<ellipse cx="557" cy="290" rx="9" ry="2.6" fill="#8a5428" opacity="0.85"/>
<ellipse cx="557" cy="290" rx="5" ry="1.4" fill="#c0742a" opacity="0.8"/>
<ellipse cx="563" cy="270" rx="5.2" ry="2.6" fill="#8a6a4a" stroke="#2b1a10" stroke-width="1.6"/>
<circle cx="566" cy="289" r="2.6" fill="#8e2f42" stroke="#2b1a10" stroke-width="1.2"/>
<circle cx="521" cy="297" r="2.4" fill="#c4ad5e" stroke="#2b1a10" stroke-width="1.2"/>
<ellipse cx="538" cy="297" rx="4.2" ry="1.8" fill="#aab0d4" stroke="#2b1a10" stroke-width="1.2"/>
<ellipse cx="538" cy="296.7" rx="2.4" ry="0.9" fill="#7f87b0"/>
<path d="M546.4 291 h5.2 v4.6 q0 2 -2.6 2 q-2.6 0 -2.6 -2 Z" fill="#8c93b8" stroke="#2b1a10" stroke-width="1.3" stroke-linejoin="round"/>
<path d="M548 299 l9 -1.6" fill="none" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M548 299 l9 -1.6" fill="none" stroke="#b4bad8" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="557.6" cy="297.2" rx="2" ry="1.4" fill="#b4bad8" stroke="#2b1a10" stroke-width="0.9"/>
<ellipse cx="560" cy="296" rx="4.2" ry="2.4" fill="#8a6a5a" stroke="#2b1a10" stroke-width="1.2"/>
<path d="M558 295 l1.6 -0.8 M560.4 295.4 l1.6 -0.8" fill="none" stroke="#5a4048" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="516" cy="291" rx="4.2" ry="1.8" fill="#aab0d4" stroke="#2b1a10" stroke-width="1.2"/>
<ellipse cx="516" cy="290.7" rx="2.4" ry="0.9" fill="#7f87b0"/>
<path d="M528.4 295 h5.2 v4.6 q0 2 -2.6 2 q-2.6 0 -2.6 -2 Z" fill="#8c93b8" stroke="#2b1a10" stroke-width="1.3" stroke-linejoin="round"/>
<path d="M540 301 l9 -1.6" fill="none" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M540 301 l9 -1.6" fill="none" stroke="#b4bad8" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="549.6" cy="299.2" rx="2" ry="1.4" fill="#b4bad8" stroke="#2b1a10" stroke-width="0.9"/>
<ellipse cx="559" cy="266.2" rx="20.4" ry="6" fill="#ffcf70" opacity="0.06999999999999999"/>
<ellipse cx="559" cy="266.2" rx="14.3" ry="4.2" fill="#ffcf70" opacity="0.098"/>
<ellipse cx="559" cy="266.2" rx="9.2" ry="2.7" fill="#ffcf70" opacity="0.13999999999999999"/>
<ellipse cx="559" cy="266.2" rx="4.9" ry="1.4" fill="#ffcf70" opacity="0.182"/>
<circle cx="559" cy="261" r="15" fill="#ffcf70" opacity="0.14"/>
<circle cx="559" cy="261" r="10.2" fill="#ffcf70" opacity="0.2"/>
<circle cx="559" cy="261" r="6" fill="#ffcf70" opacity="0.24"/>
<ellipse cx="559" cy="266.7" rx="6.1" ry="1.8" fill="rgba(6,8,34,.42)"/>
<ellipse cx="559" cy="262" rx="6" ry="4.9" fill="#ff9a3c" stroke="#2b1a10" stroke-width="2"/>
<ellipse cx="557.8" cy="261.4" rx="3.7" ry="3" fill="#ffc060" opacity="0.85"/>
<path d="M556 257.4 Q554.4 262 556 266.4 M562 257.4 Q563.6 262 562 266.4" fill="none" stroke="#c0601f" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M555.3 262 L556.6 259 L557.9 262 Z" fill="#fff1b8" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M560.2 261.3 Q561.4 259.7 562.7 261.3" fill="none" stroke="#fff1b8" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M555.4 262.9 Q559 266.5 562.6 262.9 l-1.2 0.6 l-1.2 -0.7 l-1.2 0.8 l-1.2 -0.7 Z" fill="#fff1b8" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M557.8 257.3 q0.6 -2.4 2.6 -3 l0.6 1.8 Z" fill="#4c5f66" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M580 276 L604 258 L609 263 L585 281 Z" fill="#6c5c88" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M587 270 L590 256 M600 262 L605 250" fill="none" stroke="#2b1a10" stroke-width="4.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M587 270 L590 256 M600 262 L605 250" fill="none" stroke="#352b4b" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M581 278 Q574 283 572 290 L581 289 L585 281 Z" fill="#8e2f42" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<circle cx="584" cy="286" r="2.3" fill="#c4ad5e" stroke="#2b1a10" stroke-width="1.2"/>
<ellipse cx="597" cy="288" rx="4.2" ry="1.8" fill="#aab0d4" stroke="#2b1a10" stroke-width="1.2"/>
<ellipse cx="597" cy="287.7" rx="2.4" ry="0.9" fill="#7f87b0"/>
<path d="M601.4 281 h5.2 v4.6 q0 2 -2.6 2 q-2.6 0 -2.6 -2 Z" fill="#8c93b8" stroke="#2b1a10" stroke-width="1.3" stroke-linejoin="round"/>
<path d="M586 292 l9 -1.6" fill="none" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M586 292 l9 -1.6" fill="none" stroke="#b4bad8" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="595.6" cy="290.2" rx="2" ry="1.4" fill="#b4bad8" stroke="#2b1a10" stroke-width="0.9"/>
<ellipse cx="318" cy="371.7" rx="22" ry="3.6" fill="rgba(6,8,34,.42)"/>
<path d="M292 364 V334 M328 364 V334" fill="none" stroke="#2b1a10" stroke-width="4.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M292 364 V334 M328 364 V334" fill="none" stroke="#6c5c88" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M290 359 H330 V370 H290 Z" fill="#4f4268" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M295 359 V370 M312 359 V370 M325 359 V370" fill="none" stroke="#352b4b" stroke-width="1" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M288 357 H332 V360 H288 Z" fill="#6c5c88" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<circle cx="298" cy="353.5" r="3.1" fill="#8e2f42" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="305" cy="353.5" r="3.1" fill="#c4ad5e" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="312" cy="353.5" r="3.1" fill="#8e2f42" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="319" cy="353.5" r="3.1" fill="#c4ad5e" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="325" cy="353.5" r="3.1" fill="#8e2f42" stroke="#2b1a10" stroke-width="1.3"/>
<ellipse cx="296" cy="369.5" rx="4.6" ry="1.3" fill="rgba(6,8,34,.42)"/>
<ellipse cx="296" cy="366" rx="4.5" ry="3.7" fill="#a8531f" stroke="#2b1a10" stroke-width="2"/>
<path d="M294 362.7 Q292.8 366 294 369.2" fill="none" stroke="#6b2e15" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M298 362.7 Q299.2 366 298 369.2" fill="none" stroke="#6b2e15" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M293.2 364.3 Q294.4 363.2 295.8 363.2" fill="none" stroke="#d0782c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M294.6 362.5 q0.6 -1.8 2.8 -2.2 l0.6 1.3 Z" fill="#4c5f66" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<circle cx="294" cy="374" r="2.6" fill="#8e2f42" stroke="#2b1a10" stroke-width="1.1"/>
<circle cx="302" cy="376" r="2.6" fill="#c4ad5e" stroke="#2b1a10" stroke-width="1.1"/>
<circle cx="322" cy="375" r="2.6" fill="#8e2f42" stroke="#2b1a10" stroke-width="1.1"/>
<circle cx="330" cy="373" r="2.6" fill="#c4ad5e" stroke="#2b1a10" stroke-width="1.1"/>
<path d="M286 337 L292 324 H328 L334 337 Q332 340 328 339 q-4 3 -8 0 q-4 3 -8 0 q-4 3 -8 0 q-4 3 -8 0 Q288 340 286 337 Z" fill="#8e2f42" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M292 324 h4.4 L297 337 h-8 z" fill="#a7aed2" opacity="0.95"/>
<path d="M308 324 h4.4 L313 337 h-8 z" fill="#a7aed2" opacity="0.95"/>
<path d="M324 324 h4.4 L329 337 h-8 z" fill="#a7aed2" opacity="0.95"/>
<path d="M286 337 L292 324 H328 L334 337" fill="none" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M305 324 L311 334 L317 324 Z" fill="#101638" opacity="0.95"/>
<path d="M317 334 q-3 7 1 13 q4 -4 6 -13 Z" fill="#8e2f42" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<ellipse cx="320" cy="354.5" rx="17" ry="5" fill="#ffcf70" opacity="0.06999999999999999"/>
<ellipse cx="320" cy="354.5" rx="11.9" ry="3.5" fill="#ffcf70" opacity="0.098"/>
<ellipse cx="320" cy="354.5" rx="7.7" ry="2.3" fill="#ffcf70" opacity="0.13999999999999999"/>
<ellipse cx="320" cy="354.5" rx="4.1" ry="1.2" fill="#ffcf70" opacity="0.182"/>
<circle cx="320" cy="350" r="12.5" fill="#ffcf70" opacity="0.14"/>
<circle cx="320" cy="350" r="8.5" fill="#ffcf70" opacity="0.2"/>
<circle cx="320" cy="350" r="5" fill="#ffcf70" opacity="0.24"/>
<ellipse cx="320" cy="354.9" rx="5.1" ry="1.5" fill="rgba(6,8,34,.42)"/>
<ellipse cx="320" cy="351" rx="5" ry="4.1" fill="#ff9a3c" stroke="#2b1a10" stroke-width="2"/>
<ellipse cx="319" cy="350.5" rx="3.1" ry="2.5" fill="#ffc060" opacity="0.85"/>
<path d="M317.5 347.2 Q316.2 351 317.5 354.7 M322.5 347.2 Q323.8 351 322.5 354.7" fill="none" stroke="#c0601f" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M316.9 351 L318 348.5 L319.1 351 Z" fill="#fff1b8" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M320.9 351 L322 348.5 L323.1 351 Z" fill="#fff1b8" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M317 351.8 Q320 354.8 323 351.8 l-1 0.5 l-1 -0.6 l-1 0.7 l-1 -0.6 Z" fill="#fff1b8" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M318.8 347.1 q0.6 -2 2.6 -2.5 l0.6 1.5 Z" fill="#4c5f66" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<ellipse cx="357" cy="367.8" rx="22" ry="4" fill="rgba(6,8,34,.42)"/>
<path d="M335 352 Q334 364 342 366 L358 366 Q366 364 365 352 Z" fill="#7b7e9c" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/>
<ellipse cx="350" cy="352" rx="15" ry="5.4" fill="#9fa3c0" stroke="#2b1a10" stroke-width="2.4"/>
<ellipse cx="350" cy="352.4" rx="11.5" ry="3.5" fill="#1a323c"/>
<ellipse cx="347" cy="351.6" rx="4" ry="1.1" fill="#39a3b9" opacity="0.9"/>
<path d="M342 360 h5 M351 363 h6 M337 357 v4" fill="none" stroke="#555874" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M338 353 V328 M362 353 V328" fill="none" stroke="#2b1a10" stroke-width="4.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M338 353 V328 M362 353 V328" fill="none" stroke="#6c5c88" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M332 331 L350 318 L368 331 Q350 335 332 331 Z" fill="#7a2a36" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M336 329 L349 320 L349 332 Z" fill="#9a3c48" opacity="0.7"/>
<path d="M350 332 V346" fill="none" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M347 346 H353 V351.6 H347 Z" fill="#6c5c88" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<ellipse cx="398" cy="371.7" rx="22" ry="3.6" fill="rgba(6,8,34,.42)"/>
<path d="M372 364 V334 M408 364 V334" fill="none" stroke="#2b1a10" stroke-width="4.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M372 364 V334 M408 364 V334" fill="none" stroke="#6c5c88" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M370 359 H410 V370 H370 Z" fill="#4f4268" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M375 359 V370 M392 359 V370 M405 359 V370" fill="none" stroke="#352b4b" stroke-width="1" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M368 357 H412 V360 H368 Z" fill="#6c5c88" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<ellipse cx="379" cy="354" rx="5" ry="2.8" fill="#262a5c" stroke="#2b1a10" stroke-width="1.4"/>
<path d="M376 353 l2 -1.4 M380 353 l2 -1.4" fill="none" stroke="#141b42" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="388" cy="354" rx="5" ry="2.8" fill="#262a5c" stroke="#2b1a10" stroke-width="1.4"/>
<path d="M385 353 l2 -1.4 M389 353 l2 -1.4" fill="none" stroke="#141b42" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="398" cy="354" rx="5" ry="2.8" fill="#262a5c" stroke="#2b1a10" stroke-width="1.4"/>
<path d="M395 353 l2 -1.4 M399 353 l2 -1.4" fill="none" stroke="#141b42" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="374" cy="374" r="2.6" fill="#8a6a4a" stroke="#2b1a10" stroke-width="1.1"/>
<circle cx="382" cy="376" r="2.6" fill="#8a6a4a" stroke="#2b1a10" stroke-width="1.1"/>
<circle cx="402" cy="375" r="2.6" fill="#8a6a4a" stroke="#2b1a10" stroke-width="1.1"/>
<circle cx="410" cy="373" r="2.6" fill="#8a6a4a" stroke="#2b1a10" stroke-width="1.1"/>
<path d="M366 337 L372 324 H408 L414 337 Q412 340 408 339 q-4 3 -8 0 q-4 3 -8 0 q-4 3 -8 0 q-4 3 -8 0 Q368 340 366 337 Z" fill="#3d52a6" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M372 324 h4.4 L377 337 h-8 z" fill="#a7aed2" opacity="0.95"/>
<path d="M388 324 h4.4 L393 337 h-8 z" fill="#a7aed2" opacity="0.95"/>
<path d="M404 324 h4.4 L409 337 h-8 z" fill="#a7aed2" opacity="0.95"/>
<path d="M366 337 L372 324 H408 L414 337" fill="none" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M377 324 L383 334 L389 324 Z" fill="#101638" opacity="0.95"/>
<path d="M389 334 q-3 7 1 13 q4 -4 6 -13 Z" fill="#3d52a6" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<ellipse cx="380" cy="354.5" rx="17" ry="5" fill="#ffcf70" opacity="0.06999999999999999"/>
<ellipse cx="380" cy="354.5" rx="11.9" ry="3.5" fill="#ffcf70" opacity="0.098"/>
<ellipse cx="380" cy="354.5" rx="7.7" ry="2.3" fill="#ffcf70" opacity="0.13999999999999999"/>
<ellipse cx="380" cy="354.5" rx="4.1" ry="1.2" fill="#ffcf70" opacity="0.182"/>
<circle cx="380" cy="350" r="12.5" fill="#ffcf70" opacity="0.14"/>
<circle cx="380" cy="350" r="8.5" fill="#ffcf70" opacity="0.2"/>
<circle cx="380" cy="350" r="5" fill="#ffcf70" opacity="0.24"/>
<ellipse cx="380" cy="354.9" rx="5.1" ry="1.5" fill="rgba(6,8,34,.42)"/>
<ellipse cx="380" cy="351" rx="5" ry="4.1" fill="#ff9a3c" stroke="#2b1a10" stroke-width="2"/>
<ellipse cx="379" cy="350.5" rx="3.1" ry="2.5" fill="#ffc060" opacity="0.85"/>
<path d="M377.5 347.2 Q376.2 351 377.5 354.7 M382.5 347.2 Q383.8 351 382.5 354.7" fill="none" stroke="#c0601f" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<circle cx="378.1" cy="350.1" r="1" fill="#fff1b8" stroke="#2b1a10" stroke-width="1"/>
<circle cx="381.9" cy="350.1" r="1" fill="#fff1b8" stroke="#2b1a10" stroke-width="1"/>
<path d="M376.9 351.6 Q380 355.3 383.1 351.6 Q380 352.5 376.9 351.6 Z" fill="#fff1b8" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M378.8 347.1 q0.6 -2 2.6 -2.5 l0.6 1.5 Z" fill="#4c5f66" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M298 326Q324 334.6 350 318Q376 334.6 402 326" fill="none" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M305.1 328.4 L311.7 328.4 L308.4 336.7 Z" fill="#8e2f42" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<circle cx="318.8" cy="337.9" r="12" fill="#ffd36a" opacity="0.10500000000000001"/>
<circle cx="318.8" cy="337.9" r="8.2" fill="#ffd36a" opacity="0.15000000000000002"/>
<circle cx="318.8" cy="337.9" r="4.8" fill="#ffd36a" opacity="0.24"/>
<path d="M325.9 327.3 L332.5 327.3 L329.2 335.5 Z" fill="#4d6679" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M357.1 323.6 L363.7 323.6 L360.4 331.9 Z" fill="#6a2c4a" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M367.5 327.3 L374.1 327.3 L370.8 335.5 Z" fill="#8e2f42" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<circle cx="381.2" cy="337.9" r="12" fill="#ffd36a" opacity="0.10500000000000001"/>
<circle cx="381.2" cy="337.9" r="8.2" fill="#ffd36a" opacity="0.15000000000000002"/>
<circle cx="381.2" cy="337.9" r="4.8" fill="#ffd36a" opacity="0.24"/>
<path d="M388.3 328.4 L394.9 328.4 L391.6 336.7 Z" fill="#4d6679" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<ellipse cx="116" cy="447" rx="20" ry="5" fill="rgba(6,8,34,.42)"/>
<ellipse cx="110" cy="446" rx="18.7" ry="4" fill="rgba(20,30,40,.35)"/><path d="M101.4 446L102.8 424.4H110L111.4 446Z" fill="#4f4268" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/><circle cx="95.6" cy="414.3" r="13" fill="#432460" stroke="#2b1a10" stroke-width="2.2"/><circle cx="115.8" cy="412.9" r="13.7" fill="#432460" stroke="#2b1a10" stroke-width="2.2"/><circle cx="105.7" cy="401.4" r="15.8" fill="#5c3478" stroke="#2b1a10" stroke-width="2.2"/><path d="M95.6 399.9Q101.4 391.3 111.4 392.7" stroke="#7c58a0" stroke-width="3.6" fill="none" stroke-linecap="round" opacity=".9"/><circle cx="99.9" cy="411.4" r="2.2" fill="#c4ad5e"/><circle cx="117.2" cy="417.2" r="2.2" fill="#c4ad5e"/>
<circle cx="101" cy="415.4" r="2.5" fill="#8e2f42" stroke="#2b1a10" stroke-width="1.2"/>
<circle cx="117.2" cy="413.6" r="2.5" fill="#8e2f42" stroke="#2b1a10" stroke-width="1.2"/>
<circle cx="108.2" cy="402.8" r="2.5" fill="#8e2f42" stroke="#2b1a10" stroke-width="1.2"/>
<circle cx="122.6" cy="422.6" r="2.5" fill="#8e2f42" stroke="#2b1a10" stroke-width="1.2"/>
<circle cx="95.6" cy="426.2" r="2.5" fill="#8e2f42" stroke="#2b1a10" stroke-width="1.2"/>
<circle cx="96" cy="447" r="2.4" fill="#8e2f42" stroke="#2b1a10" stroke-width="1.1"/>
<circle cx="124" cy="448" r="2.4" fill="#c4ad5e" stroke="#2b1a10" stroke-width="1.1"/>
<path d="M118 444 Q122 452 130 444 Z" fill="#6c5c88" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<ellipse cx="606.1" cy="532" rx="67.3" ry="5" fill="rgba(6,8,34,.42)"/>
<path d="M622.1 475.5 V453 H632.1 V475.5 Z" fill="#7b7e9c" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M620.7 453 H633.5 V450 H620.7 Z" fill="#555874" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M532 530 L532.6 492 L647.4 492 L648 530 Q590 531.6 532 530 Z" fill="#7681b0" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M533.5 529 L534 494 L571.4 494 L566.8 529 Z" fill="#a7aed2" opacity="0.45"/>
<path d="M532 525 H648 L648 530 Q590 531.6 532 530 Z" fill="#555874" opacity="0.7"/>
<path d="M534 503 H646" fill="none" stroke="#352b4b" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M534 493 V525" fill="none" stroke="#352b4b" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M575.4 493 V525" fill="none" stroke="#352b4b" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M604.6 493 V525" fill="none" stroke="#352b4b" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M646 493 V525" fill="none" stroke="#352b4b" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M534 503 L550.6 494 M646 503 L629.4 494" fill="none" stroke="#352b4b" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="555.2" cy="514" rx="13" ry="10.5" fill="#ffd36a" opacity="0.07"/>
<ellipse cx="555.2" cy="514" rx="10" ry="8" fill="#ffd36a" opacity="0.1"/>
<path d="M548.2 506 H562.2 V520 H548.2 Z" fill="#ffd36a" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M549.2 518 H561.2 V519.4 H549.2 Z" fill="#ff9a3c" opacity="0.55"/>
<path d="M555.2 506 V520 M548.2 513 H562.2" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M543.2 506 H547.2 V520 H543.2 Z M563.2 506 H567.2 V520 H563.2 Z" fill="#4d6679" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M547.2 521 H563.2 V525 H547.2 Z" fill="#4f4268" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<circle cx="550.2" cy="519" r="2.2" fill="#8e2f42" stroke="#2b1a10" stroke-width="1"/>
<circle cx="553.7" cy="519" r="2.2" fill="#c4ad5e" stroke="#2b1a10" stroke-width="1"/>
<circle cx="557.2" cy="519" r="2.2" fill="#6a3d86" stroke="#2b1a10" stroke-width="1"/>
<circle cx="560.7" cy="519" r="2.2" fill="#8e2f42" stroke="#2b1a10" stroke-width="1"/>
<path d="M617.8 506 H631.8 V520 H617.8 Z" fill="#232a58" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M617.8 506 L623.8 506 L617.8 513 Z" fill="#5a639a" opacity="0.5"/>
<path d="M624.8 506 V520 M617.8 513 H631.8" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M612.8 506 H616.8 V520 H612.8 Z M632.8 506 H636.8 V520 H632.8 Z" fill="#4d6679" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M616.8 521 H632.8 V525 H616.8 Z" fill="#4f4268" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<circle cx="619.8" cy="519" r="2.2" fill="#8e2f42" stroke="#2b1a10" stroke-width="1"/>
<circle cx="623.3" cy="519" r="2.2" fill="#c4ad5e" stroke="#2b1a10" stroke-width="1"/>
<circle cx="626.8" cy="519" r="2.2" fill="#6a3d86" stroke="#2b1a10" stroke-width="1"/>
<circle cx="630.3" cy="519" r="2.2" fill="#8e2f42" stroke="#2b1a10" stroke-width="1"/>
<path d="M583 530 V513 Q583 506 590 506 Q597 506 597 513 V530 Z" fill="#6c5c88" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M590 506 V530 M583 518 H597" fill="none" stroke="#352b4b" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="593.4" cy="520" r="1" fill="#c4ad5e" stroke="#2b1a10" stroke-width="0.8"/>
<ellipse cx="590" cy="499" rx="6.6" ry="6.3" fill="none" stroke="#2b1a10" stroke-width="6.4"/>
<ellipse cx="590" cy="499" rx="6.6" ry="6.3" fill="none" stroke="#7f7a9c" stroke-width="4.2"/>
<path d="M596.5 500.2 l3.3 0.7" fill="none" stroke="#52296a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M594.7 503.4 l2.4 2.4" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M591.5 505.1 l0.8 3.3" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M587.8 504.9 l-1.1 3.2" fill="none" stroke="#52296a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M584.8 502.8 l-2.7 2.1" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M583.4 499.5 l-3.4 0.3" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M584.2 496.1 l-3 -1.6" fill="none" stroke="#52296a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M586.7 493.5 l-1.7 -3" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M590.4 492.7 l0.2 -3.4" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M593.9 493.9 l2 -2.8" fill="none" stroke="#52296a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M596.1 496.7 l3.2 -1.2" fill="none" stroke="#6a3d86" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="596.1" cy="501.4" r="1.8" fill="#c4ad5e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="590.8" cy="505.2" r="1.8" fill="#8e2f42" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="584.7" cy="502.8" r="1.8" fill="#c4ad5e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="583.9" cy="496.5" r="1.8" fill="#8e2f42" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="589.3" cy="492.8" r="1.8" fill="#c4ad5e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="595.3" cy="495.3" r="1.8" fill="#8e2f42" stroke="#2b1a10" stroke-width="0.9"/>
<path d="M590 504.9 l-5 8 l3 -0.4 l2 -6 M590 504.9 l5 8 l-3 -0.4 l-2 -6" fill="#8e2f42" stroke="#2b1a10" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M523 496 Q529 477 541 462 L639 462 Q651 477 657 496 Q590 500 523 496 Z" fill="#7a2a36" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M527 493 Q531 477 542 464 L566.8 464 Q555.2 480 550.6 496 Z" fill="#9a3c48" opacity="0.7"/>
<path d="M527 485.4 Q590 487.8 653 485.4" fill="none" stroke="#4c1a28" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M529 476.4 Q590 478.2 651 476.4" fill="none" stroke="#4c1a28" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M536 494 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M548 494 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M554 494 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M566 494 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M572 494 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M584 494 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M590 494 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M602 494 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M608 494 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M620 494 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M626 494 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M638 494 q0 -5 1 -8" fill="none" stroke="#4c1a28" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<ellipse cx="536" cy="531.6" rx="6" ry="1.8" fill="rgba(6,8,34,.42)"/>
<path d="M531 526 Q532 520 538 521 Q542 522 541 526 Q538 530 533 529 Z" fill="#a7aed2" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<circle cx="540.6" cy="520" r="2.6" fill="#a7aed2" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M540 516.6 q1 -2 2 0" fill="#8e2f42" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M543 520 l2.4 1 l-2.4 0.6 z" fill="#c4ad5e" stroke="#2b1a10" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="541.4" cy="519.4" r="0.7" fill="#2b1a10"/>
<path d="M531 525 l-3 -3 l1 5 z" fill="#6a3d86" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M535 529.4 v2 M538 529.4 v2" fill="none" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M610 524 H628 L626 531 H612 Z" fill="#6c5c88" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<circle cx="614" cy="523.4" r="2.6" fill="#8e2f42" stroke="#2b1a10" stroke-width="1.1"/>
<circle cx="620" cy="523.4" r="2.6" fill="#c4ad5e" stroke="#2b1a10" stroke-width="1.1"/>
<circle cx="625" cy="523.4" r="2.6" fill="#8e2f42" stroke="#2b1a10" stroke-width="1.1"/>
<ellipse cx="641" cy="535.6" rx="22.1" ry="6.5" fill="#ffcf70" opacity="0.06999999999999999"/>
<ellipse cx="641" cy="535.6" rx="15.5" ry="4.6" fill="#ffcf70" opacity="0.098"/>
<ellipse cx="641" cy="535.6" rx="9.9" ry="2.9" fill="#ffcf70" opacity="0.13999999999999999"/>
<ellipse cx="641" cy="535.6" rx="5.3" ry="1.6" fill="#ffcf70" opacity="0.182"/>
<circle cx="641" cy="530" r="16.3" fill="#ffcf70" opacity="0.14"/>
<circle cx="641" cy="530" r="11.1" fill="#ffcf70" opacity="0.2"/>
<circle cx="641" cy="530" r="6.5" fill="#ffcf70" opacity="0.24"/>
<ellipse cx="641" cy="536.1" rx="6.6" ry="2" fill="rgba(6,8,34,.42)"/>
<ellipse cx="641" cy="531" rx="6.5" ry="5.3" fill="#ff9a3c" stroke="#2b1a10" stroke-width="2"/>
<ellipse cx="639.7" cy="530.4" rx="4" ry="3.3" fill="#ffc060" opacity="0.85"/>
<path d="M637.8 526.1 Q636.1 531 637.8 535.8 M644.3 526.1 Q645.9 531 644.3 535.8" fill="none" stroke="#c0601f" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M636.6 530.9 L638.3 527.6 L640 530.9 Z" fill="#fff1b8" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M642 530.9 L643.7 527.6 L645.4 530.9 Z" fill="#fff1b8" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M637.1 531.9 L638.4 534.3 L639.7 532.6 L641 534.6 L642.3 532.6 L643.6 534.3 L644.9 531.9 Z" fill="#fff1b8" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M639.8 525.9 q0.6 -2.6 2.6 -3.2 l0.6 2 Z" fill="#4c5f66" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<ellipse cx="567" cy="537.5" rx="8.1" ry="2" fill="rgba(6,8,34,.42)"/>
<ellipse cx="566" cy="535" rx="8.1" ry="2.5" fill="#7f7a9c" stroke="#2b1a10" stroke-width="1.6"/>
<path d="M561.9 534 Q562.4 528.8 566 528.8 Q569.6 528.8 570.1 534 Z" fill="#a09cba" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M562 532.6 H570" fill="none" stroke="#8e2f42" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M254 540 Q262 530 300 533 Q350 529 400 533 Q440 530 446 544 Q452 575 445 600 Q400 612 350 608 Q300 612 256 604 Q246 575 254 540 Z" fill="#141b42" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M258 548 Q300 540 350 543 Q400 540 442 550" fill="none" stroke="#1a1c3a" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M258 558 Q300 553 350 557 Q400 553 442 558" fill="none" stroke="#0e1021" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M258 574 Q300 569 350 573 Q400 569 442 574" fill="none" stroke="#0e1021" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M258 590 Q300 585 350 589 Q400 585 442 590" fill="none" stroke="#0e1021" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M290 560 Q310 572 330 575" fill="none" stroke="#262d63" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M340 585 Q365 597 390 568" fill="none" stroke="#262d63" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M400 560 Q415 572 430 580" fill="none" stroke="#262d63" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M270 560 q-6 -9 0 -13 q6 4 0 13 M270 560 q-9 -2 -12 -9 q8 -2 12 9 M270 560 q9 -2 12 -9 q-8 -2 -12 9" fill="#4d6679" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M312 596 q-6 -9 0 -13 q6 4 0 13 M312 596 q-9 -2 -12 -9 q8 -2 12 9 M312 596 q9 -2 12 -9 q-8 -2 -12 9" fill="#4d6679" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M356 556 q-6 -9 0 -13 q6 4 0 13 M356 556 q-9 -2 -12 -9 q8 -2 12 9 M356 556 q9 -2 12 -9 q-8 -2 -12 9" fill="#4d6679" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M378 596 q-6 -9 0 -13 q6 4 0 13 M378 596 q-9 -2 -12 -9 q8 -2 12 9 M378 596 q9 -2 12 -9 q-8 -2 -12 9" fill="#4d6679" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M420 556 q-6 -9 0 -13 q6 4 0 13 M420 556 q-9 -2 -12 -9 q8 -2 12 9 M420 556 q9 -2 12 -9 q-8 -2 -12 9" fill="#4d6679" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M432 596 q-6 -9 0 -13 q6 4 0 13 M432 596 q-9 -2 -12 -9 q8 -2 12 9 M432 596 q9 -2 12 -9 q-8 -2 -12 9" fill="#4d6679" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M300 548 q-6 -9 0 -13 q6 4 0 13 M300 548 q-9 -2 -12 -9 q8 -2 12 9 M300 548 q9 -2 12 -9 q-8 -2 -12 9" fill="#4d6679" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="270" cy="554.2" rx="8.2" ry="2.4" fill="rgba(6,8,34,.42)"/>
<ellipse cx="270" cy="548" rx="8" ry="6.6" fill="#d0782c" stroke="#2b1a10" stroke-width="2"/>
<path d="M266.4 542.1 Q264.2 548 266.4 553.8" fill="none" stroke="#6b2e15" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M273.6 542.1 Q275.8 548 273.6 553.8" fill="none" stroke="#6b2e15" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M265 545 Q267.2 543 269.6 543" fill="none" stroke="#e8a050" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M268.6 541.8 q0.6 -3.2 2.8 -4 l0.6 2.4 Z" fill="#4c5f66" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="366" cy="555.8" rx="10.2" ry="3" fill="rgba(6,8,34,.42)"/>
<ellipse cx="366" cy="548" rx="10" ry="8.2" fill="#a8531f" stroke="#2b1a10" stroke-width="2"/>
<path d="M361.5 540.6 Q358.8 548 361.5 555.2" fill="none" stroke="#6b2e15" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M370.5 540.6 Q373.2 548 370.5 555.2" fill="none" stroke="#6b2e15" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M359.8 544.2 Q362.5 541.8 365.5 541.8" fill="none" stroke="#d0782c" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M364.6 540.2 q0.6 -4 2.8 -5 l0.6 3 Z" fill="#4c5f66" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M395.5 549 Q398.1 544.8 402.3 547.3 L405.7 544.3 L408.3 548.2 Q413.4 549.9 410.8 552.4 Q404 555 395.5 549 Z" fill="#a8531f" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="403.2" cy="549.9" rx="3" ry="1.7" fill="#292e6e" opacity="0.9"/>
<circle cx="413.4" cy="553.3" r="1.9" fill="#6b2e15"/>
<circle cx="396.4" cy="552.8" r="1.5" fill="#d0782c"/>
<ellipse cx="330" cy="556.2" rx="8.2" ry="2.4" fill="rgba(6,8,34,.42)"/>
<ellipse cx="330" cy="550" rx="8" ry="6.6" fill="#b8581f" stroke="#2b1a10" stroke-width="2"/>
<path d="M326.4 544.1 Q324.2 550 326.4 555.8" fill="none" stroke="#6b2e15" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M333.6 544.1 Q335.8 550 333.6 555.8" fill="none" stroke="#6b2e15" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M325 547 Q327.2 545 329.6 545" fill="none" stroke="#d8803a" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M328.6 543.8 q0.6 -3.2 2.8 -4 l0.6 2.4 Z" fill="#4c5f66" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="434" cy="556.9" rx="7.7" ry="2.3" fill="rgba(6,8,34,.42)"/>
<ellipse cx="434" cy="551" rx="7.5" ry="6.1" fill="#d0782c" stroke="#2b1a10" stroke-width="2"/>
<path d="M430.6 545.5 Q428.6 551 430.6 556.4" fill="none" stroke="#6b2e15" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M437.4 545.5 Q439.4 551 437.4 556.4" fill="none" stroke="#6b2e15" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M429.4 548.2 Q431.4 546.4 433.6 546.4" fill="none" stroke="#e8a050" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M432.6 545.2 q0.6 -3 2.8 -3.7 l0.6 2.3 Z" fill="#4c5f66" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="298" cy="563.4" rx="9.7" ry="2.9" fill="rgba(6,8,34,.42)"/>
<ellipse cx="298" cy="556" rx="9.5" ry="7.8" fill="#a8531f" stroke="#2b1a10" stroke-width="2"/>
<path d="M293.7 549 Q291.2 556 293.7 562.8" fill="none" stroke="#6b2e15" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M302.3 549 Q304.8 556 302.3 562.8" fill="none" stroke="#6b2e15" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M292.1 552.4 Q294.7 550.1 297.5 550.1" fill="none" stroke="#d0782c" stroke-width="1.9000000000000001" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M296.6 548.6 q0.6 -3.8 2.8 -4.7 l0.6 2.9 Z" fill="#4c5f66" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="352" cy="581.8" rx="12.8" ry="3.8" fill="rgba(6,8,34,.42)"/>
<ellipse cx="352" cy="572" rx="12.5" ry="10.3" fill="#a8531f" stroke="#2b1a10" stroke-width="2"/>
<path d="M346.4 562.8 Q343 572 346.4 581" fill="none" stroke="#6b2e15" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M357.6 562.8 Q361 572 357.6 581" fill="none" stroke="#6b2e15" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M344.3 567.3 Q347.6 564.3 351.4 564.3" fill="none" stroke="#d0782c" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M350.6 562.3 q0.6 -5 2.8 -6.2 l0.6 3.8 Z" fill="#4c5f66" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M271 574 Q274.3 568.5 279.8 571.8 L284.2 568 L287.5 572.9 Q294.1 575.1 290.8 578.4 Q282 581.7 271 574 Z" fill="#a8531f" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="280.9" cy="575.1" rx="3.9" ry="2.2" fill="#292e6e" opacity="0.9"/>
<circle cx="294.1" cy="579.5" r="2.4" fill="#6b2e15"/>
<circle cx="272.1" cy="579" r="2" fill="#d0782c"/>
<ellipse cx="392" cy="583.4" rx="9.7" ry="2.9" fill="rgba(6,8,34,.42)"/>
<ellipse cx="392" cy="576" rx="9.5" ry="7.8" fill="#d0782c" stroke="#2b1a10" stroke-width="2"/>
<path d="M387.7 569 Q385.2 576 387.7 582.8" fill="none" stroke="#6b2e15" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M396.3 569 Q398.8 576 396.3 582.8" fill="none" stroke="#6b2e15" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M386.1 572.4 Q388.7 570.1 391.5 570.1" fill="none" stroke="#e8a050" stroke-width="1.9000000000000001" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M390.6 568.6 q0.6 -3.8 2.8 -4.7 l0.6 2.9 Z" fill="#4c5f66" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="424" cy="585.2" rx="10.7" ry="3.2" fill="rgba(6,8,34,.42)"/>
<ellipse cx="424" cy="577" rx="10.5" ry="8.6" fill="#a8531f" stroke="#2b1a10" stroke-width="2"/>
<path d="M419.3 569.2 Q416.4 577 419.3 584.6" fill="none" stroke="#6b2e15" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M428.7 569.2 Q431.6 577 428.7 584.6" fill="none" stroke="#6b2e15" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M417.5 573 Q420.3 570.5 423.5 570.5" fill="none" stroke="#d0782c" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M422.6 568.8 q0.6 -4.2 2.8 -5.2 l0.6 3.2 Z" fill="#4c5f66" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="318" cy="585" rx="9.2" ry="2.7" fill="rgba(6,8,34,.42)"/>
<ellipse cx="318" cy="578" rx="9" ry="7.4" fill="#b8581f" stroke="#2b1a10" stroke-width="2"/>
<path d="M314 571.3 Q311.5 578 314 584.5" fill="none" stroke="#6b2e15" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M322.1 571.3 Q324.5 578 322.1 584.5" fill="none" stroke="#6b2e15" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M312.4 574.6 Q314.9 572.4 317.6 572.4" fill="none" stroke="#d8803a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M316.6 571 q0.6 -3.6 2.8 -4.5 l0.6 2.7 Z" fill="#4c5f66" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M258 594 Q260.4 590 264.4 592.4 L267.6 589.6 L270 593.2 Q274.8 594.8 272.4 597.2 Q266 599.6 258 594 Z" fill="#a8531f" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="265.2" cy="594.8" rx="2.8" ry="1.6" fill="#292e6e" opacity="0.9"/>
<circle cx="274.8" cy="598" r="1.8" fill="#6b2e15"/>
<circle cx="258.8" cy="597.6" r="1.4" fill="#d0782c"/>
<path d="M431.5 594 Q433.5 590.8 436.7 592.7 L439.3 590.4 L441.3 593.4 Q445.2 594.7 443.2 596.6 Q438 598.6 431.5 594 Z" fill="#a8531f" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="437.4" cy="594.7" rx="2.3" ry="1.3" fill="#292e6e" opacity="0.9"/>
<circle cx="445.2" cy="597.3" r="1.4" fill="#6b2e15"/>
<circle cx="432.2" cy="596.9" r="1.2" fill="#d0782c"/>
<ellipse cx="340" cy="603.6" rx="8.7" ry="2.6" fill="rgba(6,8,34,.42)"/>
<ellipse cx="340" cy="597" rx="8.5" ry="7" fill="#a8531f" stroke="#2b1a10" stroke-width="2"/>
<path d="M336.2 590.7 Q333.9 597 336.2 603.1" fill="none" stroke="#6b2e15" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M343.8 590.7 Q346.1 597 343.8 603.1" fill="none" stroke="#6b2e15" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M334.7 593.8 Q337 591.7 339.6 591.7" fill="none" stroke="#d0782c" stroke-width="1.7000000000000002" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M338.6 590.4 q0.6 -3.4 2.8 -4.2 l0.6 2.6 Z" fill="#4c5f66" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="304" cy="605.8" rx="10.2" ry="3" fill="rgba(6,8,34,.42)"/>
<ellipse cx="304" cy="598" rx="10" ry="8.2" fill="#a8531f" stroke="#2b1a10" stroke-width="2"/>
<path d="M299.5 590.6 Q296.8 598 299.5 605.2" fill="none" stroke="#6b2e15" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M308.5 590.6 Q311.2 598 308.5 605.2" fill="none" stroke="#6b2e15" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M297.8 594.2 Q300.5 591.8 303.5 591.8" fill="none" stroke="#d0782c" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M302.6 590.2 q0.6 -4 2.8 -5 l0.6 3 Z" fill="#4c5f66" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="378" cy="606.6" rx="11.2" ry="3.3" fill="rgba(6,8,34,.42)"/>
<ellipse cx="378" cy="598" rx="11" ry="9" fill="#a8531f" stroke="#2b1a10" stroke-width="2"/>
<path d="M373.1 589.9 Q370.1 598 373.1 605.9" fill="none" stroke="#6b2e15" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M383 589.9 Q385.9 598 383 605.9" fill="none" stroke="#6b2e15" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M371.2 593.8 Q374.2 591.2 377.5 591.2" fill="none" stroke="#d0782c" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M376.6 589.4 q0.6 -4.4 2.8 -5.5 l0.6 3.3 Z" fill="#4c5f66" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="414" cy="605" rx="9.2" ry="2.7" fill="rgba(6,8,34,.42)"/>
<ellipse cx="414" cy="598" rx="9" ry="7.4" fill="#d0782c" stroke="#2b1a10" stroke-width="2"/>
<path d="M410 591.3 Q407.5 598 410 604.5" fill="none" stroke="#6b2e15" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M418.1 591.3 Q420.5 598 418.1 604.5" fill="none" stroke="#6b2e15" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M408.4 594.6 Q410.9 592.4 413.6 592.4" fill="none" stroke="#e8a050" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M412.6 591 q0.6 -3.6 2.8 -4.5 l0.6 2.7 Z" fill="#4c5f66" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M252 604 Q253.8 601 256.8 602.8 L259.2 600.7 L261 603.4 Q264.6 604.6 262.8 606.4 Q258 608.2 252 604 Z" fill="#a8531f" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="257.4" cy="604.6" rx="2.1" ry="1.2" fill="#292e6e" opacity="0.9"/>
<circle cx="264.6" cy="607" r="1.3" fill="#6b2e15"/>
<circle cx="252.6" cy="606.7" r="1.1" fill="#d0782c"/>
<ellipse cx="270" cy="556.2" rx="20.4" ry="6" fill="#ffcf70" opacity="0.06999999999999999"/>
<ellipse cx="270" cy="556.2" rx="14.3" ry="4.2" fill="#ffcf70" opacity="0.098"/>
<ellipse cx="270" cy="556.2" rx="9.2" ry="2.7" fill="#ffcf70" opacity="0.13999999999999999"/>
<ellipse cx="270" cy="556.2" rx="4.9" ry="1.4" fill="#ffcf70" opacity="0.182"/>
<circle cx="270" cy="551" r="15" fill="#ffcf70" opacity="0.14"/>
<circle cx="270" cy="551" r="10.2" fill="#ffcf70" opacity="0.2"/>
<circle cx="270" cy="551" r="6" fill="#ffcf70" opacity="0.24"/>
<ellipse cx="270" cy="556.7" rx="6.1" ry="1.8" fill="rgba(6,8,34,.42)"/>
<ellipse cx="270" cy="552" rx="6" ry="4.9" fill="#ff9a3c" stroke="#2b1a10" stroke-width="2"/>
<ellipse cx="268.8" cy="551.4" rx="3.7" ry="3" fill="#ffc060" opacity="0.85"/>
<path d="M267 547.4 Q265.4 552 267 556.4 M273 547.4 Q274.6 552 273 556.4" fill="none" stroke="#c0601f" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<circle cx="267.7" cy="550.9" r="1.2" fill="#fff1b8" stroke="#2b1a10" stroke-width="1"/>
<circle cx="272.3" cy="550.9" r="1.2" fill="#fff1b8" stroke="#2b1a10" stroke-width="1"/>
<path d="M266.3 552.7 Q270 557.1 273.7 552.7 Q270 553.8 266.3 552.7 Z" fill="#fff1b8" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M268.8 547.3 q0.6 -2.4 2.6 -3 l0.6 1.8 Z" fill="#4c5f66" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<ellipse cx="298" cy="558.9" rx="23.8" ry="7" fill="#ffcf70" opacity="0.06999999999999999"/>
<ellipse cx="298" cy="558.9" rx="16.7" ry="4.9" fill="#ffcf70" opacity="0.098"/>
<ellipse cx="298" cy="558.9" rx="10.7" ry="3.2" fill="#ffcf70" opacity="0.13999999999999999"/>
<ellipse cx="298" cy="558.9" rx="5.7" ry="1.7" fill="#ffcf70" opacity="0.182"/>
<circle cx="298" cy="553" r="17.5" fill="#ffcf70" opacity="0.14"/>
<circle cx="298" cy="553" r="11.9" fill="#ffcf70" opacity="0.2"/>
<circle cx="298" cy="553" r="7" fill="#ffcf70" opacity="0.24"/>
<ellipse cx="298" cy="559.5" rx="7.1" ry="2.1" fill="rgba(6,8,34,.42)"/>
<ellipse cx="298" cy="554" rx="7" ry="5.7" fill="#ff9a3c" stroke="#2b1a10" stroke-width="2"/>
<ellipse cx="296.6" cy="553.3" rx="4.3" ry="3.5" fill="#ffc060" opacity="0.85"/>
<path d="M294.5 548.7 Q292.7 554 294.5 559.2 M301.5 548.7 Q303.3 554 301.5 559.2" fill="none" stroke="#c0601f" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M293.7 554 L295.2 550.5 L296.7 554 Z" fill="#fff1b8" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M299.3 554 L300.8 550.5 L302.3 554 Z" fill="#fff1b8" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M293.8 555.1 Q298 559.3 302.2 555.1 l-1.4 0.7 l-1.4 -0.8 l-1.4 1 l-1.4 -0.8 Z" fill="#fff1b8" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M296.8 548.5 q0.6 -2.8 2.6 -3.5 l0.6 2.1 Z" fill="#4c5f66" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<ellipse cx="412" cy="558.9" rx="23.8" ry="7" fill="#ffcf70" opacity="0.06999999999999999"/>
<ellipse cx="412" cy="558.9" rx="16.7" ry="4.9" fill="#ffcf70" opacity="0.098"/>
<ellipse cx="412" cy="558.9" rx="10.7" ry="3.2" fill="#ffcf70" opacity="0.13999999999999999"/>
<ellipse cx="412" cy="558.9" rx="5.7" ry="1.7" fill="#ffcf70" opacity="0.182"/>
<circle cx="412" cy="553" r="17.5" fill="#ffcf70" opacity="0.14"/>
<circle cx="412" cy="553" r="11.9" fill="#ffcf70" opacity="0.2"/>
<circle cx="412" cy="553" r="7" fill="#ffcf70" opacity="0.24"/>
<ellipse cx="412" cy="559.5" rx="7.1" ry="2.1" fill="rgba(6,8,34,.42)"/>
<ellipse cx="412" cy="554" rx="7" ry="5.7" fill="#ff9a3c" stroke="#2b1a10" stroke-width="2"/>
<ellipse cx="410.6" cy="553.3" rx="4.3" ry="3.5" fill="#ffc060" opacity="0.85"/>
<path d="M408.5 548.7 Q406.7 554 408.5 559.2 M415.5 548.7 Q417.3 554 415.5 559.2" fill="none" stroke="#c0601f" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M407.7 554 L409.2 550.5 L410.7 554 Z" fill="#fff1b8" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M413.4 553.2 Q414.8 551.3 416.3 553.2" fill="none" stroke="#fff1b8" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M407.8 555.1 Q412 559.3 416.2 555.1 l-1.4 0.7 l-1.4 -0.8 l-1.4 1 l-1.4 -0.8 Z" fill="#fff1b8" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M410.8 548.5 q0.6 -2.8 2.6 -3.5 l0.6 2.1 Z" fill="#4c5f66" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<ellipse cx="434" cy="556.2" rx="20.4" ry="6" fill="#ffcf70" opacity="0.06999999999999999"/>
<ellipse cx="434" cy="556.2" rx="14.3" ry="4.2" fill="#ffcf70" opacity="0.098"/>
<ellipse cx="434" cy="556.2" rx="9.2" ry="2.7" fill="#ffcf70" opacity="0.13999999999999999"/>
<ellipse cx="434" cy="556.2" rx="4.9" ry="1.4" fill="#ffcf70" opacity="0.182"/>
<circle cx="434" cy="551" r="15" fill="#ffcf70" opacity="0.14"/>
<circle cx="434" cy="551" r="10.2" fill="#ffcf70" opacity="0.2"/>
<circle cx="434" cy="551" r="6" fill="#ffcf70" opacity="0.24"/>
<ellipse cx="434" cy="556.7" rx="6.1" ry="1.8" fill="rgba(6,8,34,.42)"/>
<ellipse cx="434" cy="552" rx="6" ry="4.9" fill="#ff9a3c" stroke="#2b1a10" stroke-width="2"/>
<ellipse cx="432.8" cy="551.4" rx="3.7" ry="3" fill="#ffc060" opacity="0.85"/>
<path d="M431 547.4 Q429.4 552 431 556.4 M437 547.4 Q438.6 552 437 556.4" fill="none" stroke="#c0601f" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M429.9 551.9 L431.5 548.9 L433.1 551.9 Z" fill="#fff1b8" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M434.9 551.9 L436.5 548.9 L438.1 551.9 Z" fill="#fff1b8" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M430.4 552.8 L431.6 555 L432.8 553.4 L434 555.4 L435.2 553.4 L436.4 555 L437.6 552.8 Z" fill="#fff1b8" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M432.8 547.3 q0.6 -2.4 2.6 -3 l0.6 1.8 Z" fill="#4c5f66" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<ellipse cx="322" cy="583.3" rx="25.5" ry="7.5" fill="#ffcf70" opacity="0.06999999999999999"/>
<ellipse cx="322" cy="583.3" rx="17.8" ry="5.3" fill="#ffcf70" opacity="0.098"/>
<ellipse cx="322" cy="583.3" rx="11.5" ry="3.4" fill="#ffcf70" opacity="0.13999999999999999"/>
<ellipse cx="322" cy="583.3" rx="6.1" ry="1.8" fill="#ffcf70" opacity="0.182"/>
<circle cx="322" cy="577" r="18.8" fill="#ffcf70" opacity="0.14"/>
<circle cx="322" cy="577" r="12.8" fill="#ffcf70" opacity="0.2"/>
<circle cx="322" cy="577" r="7.5" fill="#ffcf70" opacity="0.24"/>
<ellipse cx="322" cy="583.9" rx="7.7" ry="2.3" fill="rgba(6,8,34,.42)"/>
<ellipse cx="322" cy="578" rx="7.5" ry="6.1" fill="#ff9a3c" stroke="#2b1a10" stroke-width="2"/>
<ellipse cx="320.5" cy="577.3" rx="4.7" ry="3.8" fill="#ffc060" opacity="0.85"/>
<path d="M318.3 572.3 Q316.3 578 318.3 583.6 M325.8 572.3 Q327.7 578 325.8 583.6" fill="none" stroke="#c0601f" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M317.4 578 L319 574.3 L320.7 578 Z" fill="#fff1b8" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M323.4 578 L325 574.3 L326.7 578 Z" fill="#fff1b8" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M317.5 579.1 Q322 583.6 326.5 579.1 l-1.5 0.8 l-1.5 -0.9 l-1.5 1.1 l-1.5 -0.9 Z" fill="#fff1b8" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M320.8 572.2 q0.6 -3 2.6 -3.7 l0.6 2.3 Z" fill="#4c5f66" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<ellipse cx="378" cy="582.6" rx="27.2" ry="8" fill="#ffcf70" opacity="0.06999999999999999"/>
<ellipse cx="378" cy="582.6" rx="19" ry="5.6" fill="#ffcf70" opacity="0.098"/>
<ellipse cx="378" cy="582.6" rx="12.2" ry="3.6" fill="#ffcf70" opacity="0.13999999999999999"/>
<ellipse cx="378" cy="582.6" rx="6.5" ry="1.9" fill="#ffcf70" opacity="0.182"/>
<circle cx="378" cy="576" r="20" fill="#ffcf70" opacity="0.14"/>
<circle cx="378" cy="576" r="13.6" fill="#ffcf70" opacity="0.2"/>
<circle cx="378" cy="576" r="8" fill="#ffcf70" opacity="0.24"/>
<ellipse cx="378" cy="583.2" rx="8.2" ry="2.4" fill="rgba(6,8,34,.42)"/>
<ellipse cx="378" cy="577" rx="8" ry="6.6" fill="#ff9a3c" stroke="#2b1a10" stroke-width="2"/>
<ellipse cx="376.4" cy="576.2" rx="5" ry="4" fill="#ffc060" opacity="0.85"/>
<path d="M374 570.9 Q371.9 577 374 582.9 M382 570.9 Q384.1 577 382 582.9" fill="none" stroke="#c0601f" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<circle cx="375" cy="575.6" r="1.6" fill="#fff1b8" stroke="#2b1a10" stroke-width="1"/>
<circle cx="381" cy="575.6" r="1.6" fill="#fff1b8" stroke="#2b1a10" stroke-width="1"/>
<path d="M373 578 Q378 583.8 383 578 Q378 579.4 373 578 Z" fill="#fff1b8" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M376.8 570.8 q0.6 -3.2 2.6 -4 l0.6 2.4 Z" fill="#4c5f66" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<ellipse cx="264" cy="600.6" rx="22.1" ry="6.5" fill="#ffcf70" opacity="0.06999999999999999"/>
<ellipse cx="264" cy="600.6" rx="15.5" ry="4.6" fill="#ffcf70" opacity="0.098"/>
<ellipse cx="264" cy="600.6" rx="9.9" ry="2.9" fill="#ffcf70" opacity="0.13999999999999999"/>
<ellipse cx="264" cy="600.6" rx="5.3" ry="1.6" fill="#ffcf70" opacity="0.182"/>
<circle cx="264" cy="595" r="16.3" fill="#ffcf70" opacity="0.14"/>
<circle cx="264" cy="595" r="11.1" fill="#ffcf70" opacity="0.2"/>
<circle cx="264" cy="595" r="6.5" fill="#ffcf70" opacity="0.24"/>
<ellipse cx="264" cy="601.1" rx="6.6" ry="2" fill="rgba(6,8,34,.42)"/>
<ellipse cx="264" cy="596" rx="6.5" ry="5.3" fill="#ff9a3c" stroke="#2b1a10" stroke-width="2"/>
<ellipse cx="262.7" cy="595.4" rx="4" ry="3.3" fill="#ffc060" opacity="0.85"/>
<path d="M260.8 591.1 Q259.1 596 260.8 600.8 M267.3 591.1 Q268.9 596 267.3 600.8" fill="none" stroke="#c0601f" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M259.6 595.9 L261.3 592.6 L263 595.9 Z" fill="#fff1b8" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M265 595.9 L266.7 592.6 L268.4 595.9 Z" fill="#fff1b8" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M260.1 596.9 L261.4 599.3 L262.7 597.6 L264 599.6 L265.3 597.6 L266.6 599.3 L267.9 596.9 Z" fill="#fff1b8" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M262.8 590.9 q0.6 -2.6 2.6 -3.2 l0.6 2 Z" fill="#4c5f66" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<ellipse cx="346" cy="605.6" rx="27.2" ry="8" fill="#ffcf70" opacity="0.06999999999999999"/>
<ellipse cx="346" cy="605.6" rx="19" ry="5.6" fill="#ffcf70" opacity="0.098"/>
<ellipse cx="346" cy="605.6" rx="12.2" ry="3.6" fill="#ffcf70" opacity="0.13999999999999999"/>
<ellipse cx="346" cy="605.6" rx="6.5" ry="1.9" fill="#ffcf70" opacity="0.182"/>
<circle cx="346" cy="599" r="20" fill="#ffcf70" opacity="0.14"/>
<circle cx="346" cy="599" r="13.6" fill="#ffcf70" opacity="0.2"/>
<circle cx="346" cy="599" r="8" fill="#ffcf70" opacity="0.24"/>
<ellipse cx="346" cy="606.2" rx="8.2" ry="2.4" fill="rgba(6,8,34,.42)"/>
<ellipse cx="346" cy="600" rx="8" ry="6.6" fill="#ff9a3c" stroke="#2b1a10" stroke-width="2"/>
<ellipse cx="344.4" cy="599.2" rx="5" ry="4" fill="#ffc060" opacity="0.85"/>
<path d="M342 593.9 Q339.9 600 342 605.9 M350 593.9 Q352.1 600 350 605.9" fill="none" stroke="#c0601f" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M341 600 L342.8 596 L344.6 600 Z" fill="#fff1b8" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M347.4 600 L349.2 596 L351 600 Z" fill="#fff1b8" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M341.2 601.2 Q346 606 350.8 601.2 l-1.6 0.8 l-1.6 -1 l-1.6 1.1 l-1.6 -1 Z" fill="#fff1b8" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M344.8 593.8 q0.6 -3.2 2.6 -4 l0.6 2.4 Z" fill="#4c5f66" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<ellipse cx="418" cy="602.9" rx="23.8" ry="7" fill="#ffcf70" opacity="0.06999999999999999"/>
<ellipse cx="418" cy="602.9" rx="16.7" ry="4.9" fill="#ffcf70" opacity="0.098"/>
<ellipse cx="418" cy="602.9" rx="10.7" ry="3.2" fill="#ffcf70" opacity="0.13999999999999999"/>
<ellipse cx="418" cy="602.9" rx="5.7" ry="1.7" fill="#ffcf70" opacity="0.182"/>
<circle cx="418" cy="597" r="17.5" fill="#ffcf70" opacity="0.14"/>
<circle cx="418" cy="597" r="11.9" fill="#ffcf70" opacity="0.2"/>
<circle cx="418" cy="597" r="7" fill="#ffcf70" opacity="0.24"/>
<ellipse cx="418" cy="603.5" rx="7.1" ry="2.1" fill="rgba(6,8,34,.42)"/>
<ellipse cx="418" cy="598" rx="7" ry="5.7" fill="#ff9a3c" stroke="#2b1a10" stroke-width="2"/>
<ellipse cx="416.6" cy="597.3" rx="4.3" ry="3.5" fill="#ffc060" opacity="0.85"/>
<path d="M414.5 592.7 Q412.7 598 414.5 603.2 M421.5 592.7 Q423.3 598 421.5 603.2" fill="none" stroke="#c0601f" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M413.7 598 L415.2 594.5 L416.7 598 Z" fill="#fff1b8" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M419.4 597.2 Q420.8 595.3 422.3 597.2" fill="none" stroke="#fff1b8" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M413.8 599.1 Q418 603.3 422.2 599.1 l-1.4 0.7 l-1.4 -0.8 l-1.4 1 l-1.4 -0.8 Z" fill="#fff1b8" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M416.8 592.5 q0.6 -2.8 2.6 -3.5 l0.6 2.1 Z" fill="#4c5f66" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<ellipse cx="300" cy="604" rx="8.1" ry="3.1" fill="#5a3a3a" opacity="0.55"/>
<path d="M292.5 603 Q295.5 599.4 298.5 603 Z" fill="#a8531f" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M297 601 Q300 597.4 303 601 Z" fill="#6b2e15" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M301.5 604 Q304.5 600.4 307.5 604 Z" fill="#a8531f" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<ellipse cx="392" cy="607" rx="7.2" ry="2.7" fill="#5a3a3a" opacity="0.55"/>
<path d="M385 606 Q388 602.8 391 606 Z" fill="#a8531f" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M389 604 Q392 600.8 395 604 Z" fill="#6b2e15" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M393 607 Q396 603.8 399 607 Z" fill="#a8531f" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<ellipse cx="270" cy="540" rx="17.3" ry="2.5" fill="rgba(20,30,40,.35)"/><rect x="251.3" y="524.2" width="38.2" height="4.3" rx="1.4" fill="#1c1e3e" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><rect x="251.3" y="532.1" width="38.2" height="4.3" rx="1.4" fill="#1c1e3e" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M254.2 540V522.7L257 518.4L259.9 522.7V540Z" fill="#141b42" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M280.8 540V522.7L283.7 518.4L286.6 522.7V540Z" fill="#141b42" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="310" cy="540" rx="17.3" ry="2.5" fill="rgba(20,30,40,.35)"/><rect x="291.3" y="524.2" width="38.2" height="4.3" rx="1.4" fill="#1c1e3e" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><rect x="291.3" y="532.1" width="38.2" height="4.3" rx="1.4" fill="#1c1e3e" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M294.2 540V522.7L297 518.4L299.9 522.7V540Z" fill="#141b42" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M320.8 540V522.7L323.7 518.4L326.6 522.7V540Z" fill="#141b42" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="350" cy="540" rx="17.3" ry="2.5" fill="rgba(20,30,40,.35)"/><rect x="331.3" y="524.2" width="38.2" height="4.3" rx="1.4" fill="#1c1e3e" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><rect x="331.3" y="532.1" width="38.2" height="4.3" rx="1.4" fill="#1c1e3e" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M334.2 540V522.7L337 518.4L339.9 522.7V540Z" fill="#141b42" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M360.8 540V522.7L363.7 518.4L366.6 522.7V540Z" fill="#141b42" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="390" cy="540" rx="17.3" ry="2.5" fill="rgba(20,30,40,.35)"/><rect x="371.3" y="524.2" width="38.2" height="4.3" rx="1.4" fill="#1c1e3e" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><rect x="371.3" y="532.1" width="38.2" height="4.3" rx="1.4" fill="#1c1e3e" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M374.2 540V522.7L377 518.4L379.9 522.7V540Z" fill="#141b42" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M400.8 540V522.7L403.7 518.4L406.6 522.7V540Z" fill="#141b42" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="430" cy="540" rx="17.3" ry="2.5" fill="rgba(20,30,40,.35)"/><rect x="411.3" y="524.2" width="38.2" height="4.3" rx="1.4" fill="#1c1e3e" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><rect x="411.3" y="532.1" width="38.2" height="4.3" rx="1.4" fill="#1c1e3e" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M414.2 540V522.7L417 518.4L419.9 522.7V540Z" fill="#141b42" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M440.8 540V522.7L443.7 518.4L446.6 522.7V540Z" fill="#141b42" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="448" cy="606" rx="10" ry="2.4" fill="rgba(6,8,34,.42)"/>
<path d="M436 596 L458 596 L452 606 L440 606 Z" fill="#6c5c88" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<circle cx="447" cy="607" r="3.6" fill="#352b4b" stroke="#2b1a10" stroke-width="1.8"/>
<ellipse cx="447" cy="598.2" rx="5.5" ry="1.6" fill="rgba(6,8,34,.42)"/>
<ellipse cx="447" cy="594" rx="5.4" ry="4.4" fill="#a8531f" stroke="#2b1a10" stroke-width="2"/>
<path d="M444.6 590 Q443.1 594 444.6 597.9" fill="none" stroke="#6b2e15" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M449.4 590 Q450.9 594 449.4 597.9" fill="none" stroke="#6b2e15" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M443.7 591.9 Q445.1 590.7 446.7 590.7" fill="none" stroke="#d0782c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M445.6 589.8 q0.6 -2.2 2.8 -2.7 l0.6 1.6 Z" fill="#4c5f66" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="699.9" cy="571.9" rx="44" ry="4.5" fill="rgba(6,8,34,.42)"/>
<path d="M652 556 L728 556 L726 563 L654 563 Z" fill="#352b4b" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M656 550 L724 550 L728 558 L652 558 Z" fill="#4f4268" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M656 552 Q652 538 664 534 Q668 524 684 526 Q694 518 706 528 Q722 526 724 540 Q730 548 724 552 Z" fill="#7f7a9c" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M660 548 Q658 538 668 535 Q672 528 682 530 Q672 534 672 548 Z" fill="#a09cba" opacity="0.7"/>
<path d="M668 544 l8 -4 M686 546 l9 -5 M700 543 l8 -4 M676 536 l7 -3 M696 534 l7 -4" fill="none" stroke="#575270" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="690" cy="532.6" rx="22.1" ry="6.5" fill="#ffcf70" opacity="0.06999999999999999"/>
<ellipse cx="690" cy="532.6" rx="15.5" ry="4.6" fill="#ffcf70" opacity="0.098"/>
<ellipse cx="690" cy="532.6" rx="9.9" ry="2.9" fill="#ffcf70" opacity="0.13999999999999999"/>
<ellipse cx="690" cy="532.6" rx="5.3" ry="1.6" fill="#ffcf70" opacity="0.182"/>
<circle cx="690" cy="527" r="16.3" fill="#ffcf70" opacity="0.14"/>
<circle cx="690" cy="527" r="11.1" fill="#ffcf70" opacity="0.2"/>
<circle cx="690" cy="527" r="6.5" fill="#ffcf70" opacity="0.24"/>
<ellipse cx="690" cy="533.1" rx="6.6" ry="2" fill="rgba(6,8,34,.42)"/>
<ellipse cx="690" cy="528" rx="6.5" ry="5.3" fill="#ff9a3c" stroke="#2b1a10" stroke-width="2"/>
<ellipse cx="688.7" cy="527.4" rx="4" ry="3.3" fill="#ffc060" opacity="0.85"/>
<path d="M686.8 523.1 Q685.1 528 686.8 532.8 M693.3 523.1 Q694.9 528 693.3 532.8" fill="none" stroke="#c0601f" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M686 528 L687.4 524.8 L688.8 528 Z" fill="#fff1b8" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M691.2 528 L692.6 524.8 L694 528 Z" fill="#fff1b8" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M686.1 529 Q690 532.9 693.9 529 l-1.3 0.7 l-1.3 -0.8 l-1.3 0.9 l-1.3 -0.8 Z" fill="#fff1b8" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M688.8 522.9 q0.6 -2.6 2.6 -3.2 l0.6 2 Z" fill="#4c5f66" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M714 556 L718 520" fill="none" stroke="#2b1a10" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M714 556 L718 520" fill="none" stroke="#6c5c88" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M714 524 q0 4 4 4 q4 0 4 -4 M718 528 v-7" fill="none" stroke="#5f6289" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="664" cy="560" r="10.5" fill="#6c5c88" stroke="#2b1a10" stroke-width="2.6"/>
<circle cx="664" cy="560" r="7.2" fill="none" stroke="#352b4b" stroke-width="1.5"/>
<path d="M654 560 H674 M664 550 V570 M657 553 L671 567 M671 553 L657 567" fill="none" stroke="#352b4b" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="664" cy="560" r="2.4" fill="#c4ad5e" stroke="#2b1a10" stroke-width="1.4"/>
<circle cx="716" cy="560" r="10.5" fill="#6c5c88" stroke="#2b1a10" stroke-width="2.6"/>
<circle cx="716" cy="560" r="7.2" fill="none" stroke="#352b4b" stroke-width="1.5"/>
<path d="M706 560 H726 M716 550 V570 M709 553 L723 567 M723 553 L709 567" fill="none" stroke="#352b4b" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="716" cy="560" r="2.4" fill="#c4ad5e" stroke="#2b1a10" stroke-width="1.4"/>
<path d="M652 556 L632 566" fill="none" stroke="#2b1a10" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M652 556 L632 566" fill="none" stroke="#6c5c88" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
</svg>`;

// Animierte Einzelteile (Ursprung (0,0) = Anker)
export const FORK_NM_FIGURES = {
  'kraehe': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-70 -70 140 140" width="140" height="140"><!-- Ursprung (0,0) = Anker; kraehe -->
<path d="M-8 0Q-4 -6 0 0Q4 -6 8 0" fill="none" stroke="#c9cfec" stroke-width="4.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M-8 0Q-4 -6 0 0Q4 -6 8 0" fill="none" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round"/>
</svg>`,
  'lampion-nacht': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-70 -70 140 140" width="140" height="140"><!-- Ursprung (0,0) = Anker; lampion-nacht -->
<circle cx="0" cy="8.6" r="13" fill="#ffcf70" opacity="0.06"/><circle cx="0" cy="8.6" r="8.6" fill="#ffcf70" opacity="0.12"/><path d="M0 0 V4" fill="none" stroke="#2b1a10" stroke-width="1.4"/><path d="M-4.2 4 H4.2 L5.2 11 Q0 14.4 -5.2 11 Z" fill="#ffd36a" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/><path d="M-1.6 4.4 L-2.2 12.4 M1.6 4.4 L2.2 12.4" fill="none" stroke="#ff9a3c" stroke-width="1" opacity="0.9"/><circle cx="0" cy="8.6" r="2" fill="#fff1b8"/><path d="M-1.8 13.6 L-2.6 17 M1.8 13.6 L2.6 17" fill="none" stroke="#c4ad5e" stroke-width="1.2" stroke-linecap="round"/>
</svg>`,
  'flamme': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-70 -70 140 140" width="140" height="140"><!-- Ursprung (0,0) = Anker; flamme -->
<path d="M0 0C-4 -1.5 -4.5 -6.5 -1 -9.5C-0.5 -7 1 -7.5 1.5 -11C4.5 -7.5 5 -2 0 0Z" fill="#ff7a2e" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M0 -0.5C-2 -1.5 -2 -4.5 0 -6.5C2.5 -4.5 2 -1.5 0 -0.5Z" fill="#ffe27a"/>
</svg>`,
  'rauch-faden-nacht': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-70 -70 140 140" width="140" height="140"><!-- Ursprung (0,0) = Anker; rauch-faden-nacht -->
<circle cx="0" cy="0" r="3.4" fill="#8d95bd" stroke="#2b1a10" stroke-width="1.4"/><circle cx="2.6" cy="-6" r="4.2" fill="#8d95bd" stroke="#2b1a10" stroke-width="1.4"/><circle cx="-1" cy="-12.6" r="5" fill="#8d95bd" stroke="#2b1a10" stroke-width="1.4"/>
</svg>`,
  'fahne-zerfetzt': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-70 -70 140 140" width="140" height="140"><!-- Ursprung (0,0) = Anker; fahne-zerfetzt -->
<path d="M0 0L16 1.4L11 3.6L15 5.4L10.5 7.2L12.5 10L0 10Z" fill="#8e2f42" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M0 4L9 4.8L0 6Z" fill="#c4ad5e"/>
</svg>`,
  'muehlenfluegel-nacht': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-70 -70 140 140" width="140" height="140"><!-- Ursprung (0,0) = Anker; muehlenfluegel-nacht -->
<path d="M3.8 1.4 L38.5 14.1" fill="none" stroke="#2b1a10" stroke-width="5.2" stroke-linecap="round"/><path d="M3.8 1.4 L38.5 14.1" fill="none" stroke="#352b4b" stroke-width="2.6" stroke-linecap="round"/><path d="M9.8 5.3 L35.1 14.5 L32.1 22.8 L7.5 11.7 Z" fill="#a7aed2" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M15.4 7.3 L12.7 14.8" fill="none" stroke="#4f4268" stroke-width="1.2"/><path d="M22 9.7 L19.3 17.2" fill="none" stroke="#4f4268" stroke-width="1.2"/><path d="M28.6 12.1 L25.8 19.6" fill="none" stroke="#4f4268" stroke-width="1.2"/><path d="M8.6 8.5 L33.6 18.7" fill="none" stroke="#4f4268" stroke-width="1.2"/><path d="M-1.4 3.8 L-14.1 38.5" fill="none" stroke="#2b1a10" stroke-width="5.2" stroke-linecap="round"/><path d="M-1.4 3.8 L-14.1 38.5" fill="none" stroke="#352b4b" stroke-width="2.6" stroke-linecap="round"/><path d="M-5.3 9.8 L-14.5 35.1 L-22.8 32.1 L-11.7 7.5 Z" fill="#a7aed2" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M-7.3 15.4 L-14.8 12.7" fill="none" stroke="#4f4268" stroke-width="1.2"/><path d="M-9.7 22 L-17.2 19.3" fill="none" stroke="#4f4268" stroke-width="1.2"/><path d="M-12.1 28.6 L-19.6 25.8" fill="none" stroke="#4f4268" stroke-width="1.2"/><path d="M-8.5 8.6 L-18.7 33.6" fill="none" stroke="#4f4268" stroke-width="1.2"/><path d="M-3.8 -1.4 L-38.5 -14.1" fill="none" stroke="#2b1a10" stroke-width="5.2" stroke-linecap="round"/><path d="M-3.8 -1.4 L-38.5 -14.1" fill="none" stroke="#352b4b" stroke-width="2.6" stroke-linecap="round"/><path d="M1.4 -3.8 L14.1 -38.5" fill="none" stroke="#2b1a10" stroke-width="5.2" stroke-linecap="round"/><path d="M1.4 -3.8 L14.1 -38.5" fill="none" stroke="#352b4b" stroke-width="2.6" stroke-linecap="round"/><path d="M5.3 -9.8 L14.5 -35.1 L22.8 -32.1 L11.7 -7.5 Z" fill="#a7aed2" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M7.3 -15.4 L14.8 -12.7" fill="none" stroke="#4f4268" stroke-width="1.2"/><path d="M9.7 -22 L17.2 -19.3" fill="none" stroke="#4f4268" stroke-width="1.2"/><path d="M12.1 -28.6 L19.6 -25.8" fill="none" stroke="#4f4268" stroke-width="1.2"/><path d="M8.5 -8.6 L18.7 -33.6" fill="none" stroke="#4f4268" stroke-width="1.2"/><circle cx="0" cy="0" r="5.2" fill="#352b4b" stroke="#2b1a10" stroke-width="2"/><circle cx="0" cy="0" r="1.9" fill="#c4ad5e"/>
</svg>`,
};

// [Figur, x, y, Klasse, Phase in s (negativ = voraus), Maßstab, Periode (0 = Klassenwert)], Rahmen-px
export const FORK_NM_POSITIONS = [
  ["kraehe",-150,60,"gull",-1.2,1.2,0],
  ["kraehe",-40,38,"gull",-4,1,0],
  ["kraehe",30,255,"gull",-6.5,1.1,0],
  ["lampion-nacht",463,88.6,"curl",-1.1,1,0],
  ["lampion-nacht",536.7,85.6,"curl",-1.3000000000000007,1,0],
  ["lampion-nacht",618.8,83.2,"curl",-1.1,1,0],
  ["lampion-nacht",690,69.6,"curl",-1.3000000000000007,1,0],
  ["flamme",352,631.3,"flick",-0.21000000000000002,0.45,0],
  ["rauch-faden-nacht",1103.3,13,"rise",-2,1,0],
  ["fahne-zerfetzt",1010,168,"wave",0,1.3,0],
  ["flamme",1022,257.9,"flick",-0.07,0.45,0],
  ["rauch-faden-nacht",951.9,251,"rise",-1,1,0],
  ["flamme",902,231,"flick",-0.3,0.62,0],
  ["fahne-zerfetzt",876,475,"wave",0,1.6,0],
  ["fahne-zerfetzt",948,475,"wave",0,1.6,0],
  ["flamme",904,576.8,"flick",-0.07,0.45,0],
  ["flamme",924,577.9,"flick",-0.42000000000000004,0.45,0],
  ["muehlenfluegel-nacht",570,76,"spin",-1,1,18],
  ["fahne-zerfetzt",390,38,"wave",0,1.4,0],
  ["flamme",430,127.1,"flick",-0.35000000000000003,0.45,0],
  ["flamme",130,364.2,"flick",0,0.45,0],
  ["flamme",552,219.9,"flick",-0.14,0.45,0],
  ["fahne-zerfetzt",550,141,"wave",0,1.5,0],
  ["lampion-nacht",505,184,"curl",-0.4,1,0],
  ["lampion-nacht",595,184,"curl",-1.6,1,0],
  ["flamme",559,260.2,"flick",0,0.45,0],
  ["flamme",320,349.5,"flick",-0.14,0.45,0],
  ["flamme",380,349.5,"flick",0,0.45,0],
  ["lampion-nacht",318.8,329.9,"curl",-1.1,1,0],
  ["lampion-nacht",381.2,329.9,"curl",-0.20000000000000018,1,0],
  ["rauch-faden-nacht",627.1,449,"rise",-2,1,0],
  ["flamme",641,529.1,"flick",-0.28,0.45,0],
  ["flamme",270,550.2,"flick",-0.28,0.45,0],
  ["flamme",298,551.9,"flick",-0.42000000000000004,0.45,0],
  ["flamme",412,551.9,"flick",-0.35000000000000003,0.45,0],
  ["flamme",434,550.2,"flick",-0.42000000000000004,0.45,0],
  ["flamme",322,575.8,"flick",-0.28,0.45,0],
  ["flamme",378,574.6,"flick",-0.21000000000000002,0.45,0],
  ["flamme",264,594.1,"flick",-0.14,0.45,0],
  ["flamme",346,597.6,"flick",0,0.45,0],
  ["flamme",418,595.9,"flick",-0.28,0.45,0],
  ["flamme",690,526.1,"flick",-0.07,0.45,0],
];
