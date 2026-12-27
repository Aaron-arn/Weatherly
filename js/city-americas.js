import { rng, n, facade, skyline, gableRoof, ridge, hill, roundTree, blossomTree, cypress, conifer, palm, sailboat, lampPost, puddles, person, bush } from "./cityscape-kit.js";

function car(x, base, s, color, o = {}) {
  const flip = o.flip ? -1 : 1;
  const sign = o.taxi ? `<rect x="-13" y="-42" width="26" height="8" rx="2" fill="var(--c-accent2)"/><rect class="win-lit" x="-9" y="-40" width="18" height="4" rx="1.6"/>` : "";
  const stripe = o.stripe ? `<rect x="-48" y="-15" width="96" height="4" rx="2" fill="${o.stripe}" opacity=".85"/>` : "";
  return `<g transform="translate(${x} ${base}) scale(${n(s * flip)} ${s})">
    <ellipse cx="0" cy="3" rx="54" ry="5" fill="var(--c-dark)" opacity=".22"/>
    <path d="M-50 -2 C-52 -12 -46 -18 -32 -20 L-22 -32 C-14 -38 10 -38 20 -32 L32 -20 C46 -18 52 -12 50 -2 Z" fill="${color}"/>
    <path d="M-21 -31 C-14 -36 9 -36 19 -31 L29 -21 H-32 Z" fill="var(--c-glass)"/>
    <path d="M-7 -35 V-21 M7 -35 V-21" stroke="${color}" stroke-width="3.4"/>
    <path d="M-25 -29 L-31 -21 M15 -36 L27 -22" stroke="var(--c-light)" stroke-width="2" opacity=".45"/>
    ${stripe}
    <path d="M-50 -7 H50" stroke="var(--c-light)" stroke-width="2.4" opacity=".5"/>
    <rect x="-53" y="-9" width="11" height="5" rx="2" fill="var(--c-light)" opacity=".85"/>
    <rect x="42" y="-9" width="11" height="5" rx="2" fill="var(--c-light)" opacity=".85"/>
    <circle cx="-28" cy="-1" r="11" fill="var(--c-dark)"/><circle cx="-28" cy="-1" r="5" fill="var(--c-light)"/>
    <circle cx="28" cy="-1" r="11" fill="var(--c-dark)"/><circle cx="28" cy="-1" r="5" fill="var(--c-light)"/>
    <circle cx="47" cy="-12" r="3.4" fill="var(--c-light)"/>
    <circle class="lamp" cx="47" cy="-12" r="4.4"/>
    <circle cx="-48" cy="-12" r="2.6" fill="var(--c-accent)"/>
    ${sign}
  </g>`;
}

function bike(x, base, s, color) {
  return `<g transform="translate(${x} ${base}) scale(${s})">
    <ellipse cx="0" cy="2" rx="36" ry="3" fill="var(--c-dark)" opacity=".18"/>
    <circle cx="-25" cy="-15" r="14" fill="none" stroke="var(--c-dark)" stroke-width="3"/>
    <circle cx="25" cy="-15" r="14" fill="none" stroke="var(--c-dark)" stroke-width="3"/>
    <path d="M-25 -15 L-8 -34 H16 L25 -15 M-8 -34 L0 -15 H-25 M16 -34 L0 -15 M16 -34 H23 M-12 -38 H-2 M22 -41 H30" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="0" cy="-15" r="4.4" fill="${color}"/>
  </g>`;
}

function bench(x, base, s, color) {
  return `<g transform="translate(${x} ${base}) scale(${s})">
    <ellipse cx="0" cy="2" rx="36" ry="3.4" fill="var(--c-dark)" opacity=".2"/>
    <rect x="-34" y="-15" width="68" height="5" rx="2" fill="${color}"/>
    <rect x="-34" y="-25" width="68" height="4" rx="2" fill="${color}"/>
    <rect x="-34" y="-34" width="68" height="4" rx="2" fill="${color}"/>
    <path d="M-27 -13 V2 M27 -13 V2 M-27 -34 V-15 M27 -34 V-15" stroke="var(--c-dark)" stroke-width="3.4" stroke-linecap="round"/>
  </g>`;
}

function planter(x, base, s, box, bloom) {
  return `<g transform="translate(${x} ${base}) scale(${s})">
    <ellipse cx="0" cy="2" rx="28" ry="4" fill="var(--c-dark)" opacity=".2"/>
    <path d="M-25 0 L-21 -18 H21 L25 0 Z" fill="${box}"/>
    <rect x="-27" y="-22" width="54" height="5" rx="2" fill="${box}"/>
    <path class="foliage-2" d="M-22 -22 Q -18 -38 -8 -34 Q 0 -46 8 -34 Q 18 -38 22 -22 Z"/>
    <g fill="${bloom}"><circle cx="-14" cy="-33" r="5"/><circle cx="0" cy="-39" r="5.6"/><circle cx="14" cy="-33" r="5"/><circle cx="-6" cy="-27" r="4.4"/><circle cx="8" cy="-27" r="4.4"/></g>
  </g>`;
}

function festoon(x1, y1, x2, y2, sag, count, color) {
  const cx = (x1 + x2) / 2;
  const cy = y1 + sag;
  let out = `<path d="M${n(x1)} ${n(y1)} Q ${n(cx)} ${n(cy)} ${n(x2)} ${n(y2)}" fill="none" stroke="var(--c-dark)" stroke-width="2" opacity=".5"/>`;
  for (let i = 1; i < count; i += 1) {
    const t = i / count;
    const bx = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * cx + t * t * x2;
    const by = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * cy + t * t * y2;
    out += `<circle cx="${n(bx)}" cy="${n(by + 6)}" r="5" fill="${color}"/><circle class="lamp" cx="${n(bx)}" cy="${n(by + 6)}" r="4.2"/>`;
  }
  return out;
}

function birdsFlock(x, y, s) {
  return `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="var(--c-dark)" stroke-width="2.6" stroke-linecap="round" opacity=".5"><path d="M-20 0 Q -14 -8 -8 0 Q -2 -8 4 0 M14 -10 Q 19 -16 24 -10 Q 29 -16 34 -10 M-2 -18 Q 2 -23 6 -18 Q 10 -23 14 -18"/></g>`;
}

function rioStatue(fillMain, fillShade, fillStone, fillStone2) {
  const line = (d, w, op) => `<path d="${d}" fill="none" style="fill:none" stroke="${fillShade}" stroke-width="${w}" stroke-linecap="round" opacity="${op}"/>`;
  return `
    <ellipse cx="6" cy="3" rx="54" ry="9" fill="${fillStone2}" opacity=".7"/>
    <path d="M-46 2 H46 L38 -18 H-38 Z" fill="${fillStone2}" opacity=".55"/>
    <path d="M-38 0 H38 L30 -22 H-30 Z" fill="${fillStone}"/>
    <path d="M-30 -22 H30 L24 -38 H-24 Z" fill="${fillStone2}"/>
    <rect x="-34" y="-26" width="68" height="5" rx="2" fill="${fillStone2}"/>
    <rect x="-27" y="-41" width="54" height="6" rx="2" fill="${fillStone}"/>
    <path d="M-21 -41 C-24 -56 -21 -70 -15 -80 L15 -80 C21 -70 24 -56 21 -41 Z" fill="${fillMain}"/>
    <path d="M3 -41 C4 -56 5 -70 7 -80 L15 -80 C21 -70 24 -56 21 -41 Z" fill="${fillShade}" opacity=".62"/>
    <path d="M-21 -41 C-24 -56 -21 -70 -15 -80 L15 -80 C21 -70 24 -56 21 -41 Z" fill="none" stroke="${fillShade}" stroke-width="2" opacity=".55"/>
    <path d="M-18 -78 C-19 -94 -15 -106 -9 -112 L9 -112 C15 -106 19 -94 18 -78 Z" fill="${fillMain}"/>
    <path d="M2 -112 C9 -106 15 -94 18 -78 L2 -78 Z" fill="${fillShade}" opacity=".45"/>
    <path d="M-17 -104 C-46 -107 -74 -103 -100 -95 L-98 -84 C-74 -91 -46 -93 -17 -92 Z" fill="${fillMain}"/>
    <path d="M17 -104 C46 -107 74 -103 100 -95 L98 -84 C74 -91 46 -93 17 -92 Z" fill="${fillMain}"/>
    <path d="M-17 -93 C-46 -93 -74 -91 -98 -84 L-94 -80 C-70 -86 -44 -86 -17 -86 Z" fill="${fillShade}" opacity=".6"/>
    <path d="M17 -93 C46 -93 74 -91 98 -84 L94 -80 C70 -86 44 -86 17 -86 Z" fill="${fillShade}" opacity=".6"/>
    <path d="M-100 -95 L-98 -84 M100 -95 L98 -84 M-17 -104 L-17 -92 M17 -104 L17 -92" fill="none" stroke="${fillShade}" stroke-width="2" opacity=".55"/>
    <path d="M-100 -95 C-110 -93 -114 -89 -114 -83 L-106 -80 C-102 -85 -98 -87 -94 -89 Z" fill="${fillMain}"/>
    <path d="M100 -95 C110 -93 114 -89 114 -83 L106 -80 C102 -85 98 -87 94 -89 Z" fill="${fillMain}"/>
    <path d="M-64 -94 C-66 -82 -64 -73 -58 -68 C-51 -75 -49 -85 -49 -92 Z" fill="${fillShade}" opacity=".7"/>
    <path d="M64 -94 C66 -82 64 -73 58 -68 C51 -75 49 -85 49 -92 Z" fill="${fillShade}" opacity=".7"/>
    <path d="M-9 -114 C-11 -124 -8 -134 0 -137 C8 -134 11 -124 9 -114 Z" fill="${fillMain}"/>
    <path d="M-9 -116 C-12 -128 -5 -139 0 -139 C6 -139 13 -128 9 -116 C7 -123 3 -126 -1 -126 C-5 -126 -7 -122 -9 -116 Z" fill="${fillShade}" opacity=".65"/>
    <rect x="-5" y="-112" width="10" height="6" fill="${fillMain}"/>
    ${line("M-13 -104 C-15 -84 -17 -62 -18 -44", 2, 0.55)}
    ${line("M-5 -108 C-5 -88 -6 -64 -6 -44", 2, 0.6)}
    ${line("M5 -108 C5 -88 6 -64 6 -44", 2, 0.6)}
    ${line("M14 -104 C16 -84 17 -62 18 -44", 2, 0.5)}
    ${line("M-11 -78 H11", 2.4, 0.5)}
    ${line("M-52 -97 C-50 -93 -50 -90 -52 -87", 1.8, 0.5)}
    ${line("M52 -97 C50 -93 50 -90 52 -87", 1.8, 0.5)}
  `;
}

function rioArt() {
  const random = rng(303);
  const favelaFills = ["var(--c-accent)", "var(--c-accent2)", "var(--c-accent3)", "var(--c-mid)", "var(--c-light)", "var(--c-mid2)"];
  const slopeY = (x) => 610 + Math.pow(Math.max(0, (x - 30) / 560), 1.55) * 122;
  let favela = "";
  for (let i = 0; i < 68; i += 1) {
    const fx = 30 + random() * 520;
    const fw = 22 + random() * 16;
    const fh = 17 + random() * 12;
    const fb = slopeY(fx) + 4 + random() * 12;
    const fill = favelaFills[Math.floor(random() * favelaFills.length)];
    favela += `<rect x="${n(fx)}" y="${n(fb - fh)}" width="${n(fw)}" height="${n(fh)}" fill="${fill}"/>`;
    favela += `<path d="M${n(fx - 2)} ${n(fb - fh + 1)} L${n(fx + fw / 2)} ${n(fb - fh - 5)} L${n(fx + fw + 2)} ${n(fb - fh + 1)} Z" fill="${random() < 0.5 ? "var(--c-roof)" : "var(--c-roof2)"}"/>`;
    favela += `<rect class="win-lit" x="${n(fx + fw * 0.24)}" y="${n(fb - fh * 0.66)}" width="${n(fw * 0.2)}" height="${n(fh * 0.32)}"/><rect class="win-lit" x="${n(fx + fw * 0.58)}" y="${n(fb - fh * 0.66)}" width="${n(fw * 0.2)}" height="${n(fh * 0.32)}"/>`;
  }

  let favelaStairs = "";
  for (let i = 0; i < 13; i += 1) {
    const sx = 524 - i * 14;
    const sy = slopeY(sx);
    favelaStairs += `<rect x="${n(sx - 15)}" y="${n(sy - 9)}" width="32" height="9" rx="2" fill="var(--c-stone2)"/><rect x="${n(sx - 15)}" y="${n(sy - 9)}" width="32" height="2.6" rx="1.3" fill="var(--c-light)" opacity=".55"/>`;
  }
  const shoreRandom = rng(77);
  let shoreCity = "";
  let sx = 548;
  let sIndex = 0;
  while (sx < 1260) {
    const sw = 22 + shoreRandom() * 34;
    const sh = 34 + Math.pow(shoreRandom(), 1.4) * 66;
    const fill = sIndex % 2 === 0 ? "var(--c-mid)" : "var(--c-mid2)";
    shoreCity += `<rect x="${n(sx)}" y="${n(742 - sh)}" width="${n(sw)}" height="${n(sh)}" fill="${fill}"/>`;
    shoreCity += `<rect x="${n(sx)}" y="${n(742 - sh)}" width="${n(sw)}" height="2" fill="var(--c-light)" opacity=".4"/>`;
    shoreCity += facade(sx, 742 - sh, sw, sh, { cols: Math.max(1, Math.floor(sw / 9)), rows: Math.max(1, Math.floor(sh / 13)), mx: 3, my: 3, gx: 2.4, gy: 3, lit: 0.42, seed: 40 + sIndex });
    sx += sw + 1.5;
    sIndex += 1;
  }

  const shorePalms = [
    palm(602, 746, 0.34, { lean: 0.1 }),
    palm(664, 746, 0.28, { lean: 0.16, flip: true }),
    palm(760, 746, 0.32, { lean: 0.12 }),
    palm(902, 746, 0.3, { lean: 0.18 }),
    palm(1010, 746, 0.34, { lean: 0.1, flip: true }),
    palm(1120, 746, 0.28, { lean: 0.14 }),
    palm(1196, 746, 0.32, { lean: 0.16, flip: true })
  ].join("");

  const ripples = "";
  return `
  <g id="l-city-back">
    ${ridge([[-40, 548], [80, 512], [170, 528], [280, 486], [370, 512], [470, 478], [560, 506], [650, 540], [720, 566]], 700, "var(--c-far)", { opacity: 0.85 })}
    ${ridge([[900, 566], [980, 530], [1060, 548], [1140, 512], [1240, 540], [1340, 508], [1460, 536], [1640, 500]], 700, "var(--c-far)", { opacity: 0.72 })}
    <path d="M486 760 C 596 744 660 700 702 624 C 730 566 750 486 778 414 C 792 376 804 346 826 342 L 848 342 C 870 348 884 392 904 452 C 934 544 978 646 1038 706 C 1064 730 1096 748 1140 760 Z" fill="var(--c-hill)"/>
    <path d="M534 760 C 628 740 684 692 720 620 C 742 574 760 508 780 450 C 794 476 806 532 820 588 C 838 660 868 720 912 760 Z" fill="var(--c-hill2)" opacity=".75"/>
    <path d="M826 342 L848 342 C 870 348 884 392 904 452 C 926 512 952 574 984 628 C 950 604 922 552 900 496 C 880 444 862 396 838 368 C 832 358 828 350 826 342 Z" fill="var(--c-rock)" opacity=".85"/>
    <path d="M772 500 C 782 462 796 408 818 368 C 826 400 824 444 812 494 C 802 540 786 592 764 632 C 762 586 766 542 772 500 Z" fill="var(--c-rock2)" opacity=".5"/>
    <g>
      <ellipse class="foliage-3" cx="650" cy="700" rx="96" ry="38"/>
      <ellipse class="foliage-2" cx="576" cy="734" rx="86" ry="30"/>
      <ellipse class="foliage-2" cx="760" cy="642" rx="56" ry="30"/>
      <ellipse class="foliage-3" cx="690" cy="660" rx="62" ry="30"/>
      <ellipse class="foliage-1" cx="628" cy="690" rx="48" ry="18" opacity=".7"/>
      <ellipse class="foliage-2" cx="836" cy="566" rx="42" ry="26"/>
      <ellipse class="foliage-3" cx="884" cy="604" rx="52" ry="30"/>
      <ellipse class="foliage-2" cx="932" cy="668" rx="68" ry="36"/>
      <ellipse class="foliage-3" cx="1004" cy="720" rx="84" ry="32"/>
      <ellipse class="foliage-1" cx="862" cy="572" rx="30" ry="16" opacity=".65"/>
      <ellipse class="foliage-1" cx="942" cy="646" rx="38" ry="18" opacity=".65"/>
    </g>
    <ellipse class="lamp-glow" cx="828" cy="248" rx="176" ry="150"/>
    <g transform="translate(828 346) scale(1.12)">
      ${rioStatue("var(--c-statue)", "var(--c-statue2)", "var(--c-stone)", "var(--c-stone2)")}
    </g>
    <g class="night-gold" transform="translate(828 346) scale(1.12)">
      ${rioStatue("none", "none", "none", "none")}
    </g>
    <g>
      <path d="M1056 760 C 1076 706 1100 640 1136 602 C 1162 578 1196 588 1220 628 C 1242 668 1258 716 1290 760 Z" fill="var(--c-rock)"/>
      <path d="M1100 760 C 1112 706 1132 648 1156 616 C 1178 634 1200 682 1216 728 C 1226 744 1236 754 1248 760 Z" fill="var(--c-hill3)" opacity=".85"/>
      <path d="M1072 760 C 1088 706 1110 654 1136 620 C 1126 664 1120 712 1116 760 Z" fill="var(--c-rock2)" opacity=".6"/>
      <path d="M1172 760 C 1200 696 1230 612 1258 534 C 1278 474 1300 424 1330 420 C 1362 416 1386 468 1408 536 C 1434 616 1466 702 1526 760 Z" fill="var(--c-rock)"/>
      <path d="M1210 760 C 1234 690 1256 616 1280 546 C 1296 496 1314 444 1334 426 C 1316 480 1304 550 1298 618 C 1292 678 1296 728 1312 760 Z" fill="var(--c-rock2)" opacity=".62"/>
      <path d="M1330 420 C 1362 416 1386 468 1408 536 C 1430 604 1454 674 1494 734 C 1462 702 1436 638 1414 570 C 1392 502 1362 444 1330 420 Z" fill="var(--c-light)" opacity=".24"/>
      <path d="M1188 760 C 1210 708 1250 670 1300 660 C 1360 700 1404 742 1450 760 Z" fill="var(--c-hill2)" opacity=".9"/>
      <ellipse class="foliage-2" cx="1310" cy="700" rx="74" ry="34"/>
      <ellipse class="foliage-3" cx="1392" cy="734" rx="66" ry="28"/>
      <ellipse class="foliage-1" cx="1262" cy="724" rx="46" ry="22" opacity=".8"/>
      <path d="M1158 594 L1328 432" stroke="var(--c-dark)" stroke-width="1.6" opacity=".6"/>
      <path d="M1174 648 L1300 530" stroke="var(--c-dark)" stroke-width="1.3" opacity=".35"/>
      <g transform="translate(1246 512)">
        <g class="city-bob" style="--bob-dur:7.4s">
          <rect x="-3" y="-12" width="6" height="12" fill="var(--c-dark)"/>
          <rect x="-12" y="0" width="24" height="16" rx="4" fill="var(--c-accent)"/>
          <rect x="-12" y="11" width="24" height="3" rx="1.5" fill="var(--c-dark)" opacity=".55"/>
          <rect class="win-lit" x="-8" y="4" width="16" height="7" rx="1.5"/>
        </g>
      </g>
    </g>
  </g>
  <g id="l-city-far">
    ${hill([[-40, 664], [160, 642], [330, 662], [500, 700], [680, 726], [860, 738]], 762, "var(--c-hill2)")}
    ${hill([[-40, 706], [140, 688], [320, 704], [480, 728], [610, 740]], 762, "var(--c-hill3)", { opacity: 0.8 })}
    ${shoreCity}
    <g>
      ${roundTree(560, 744, 0.4)}
      ${roundTree(846, 744, 0.36)}
      ${roundTree(980, 744, 0.42)}
      ${roundTree(1092, 744, 0.38)}
      ${roundTree(1232, 744, 0.44)}
    </g>
    ${shorePalms}
  </g>
  <g id="l-city-mid">
    ${hill([[-40, 652], [80, 614], [200, 606], [320, 636], [440, 686], [548, 726], [650, 744]], 764, "var(--c-hill3)")}
    <path d="M-40 664 C 80 626 196 618 310 648 C 420 678 520 712 606 742 L-40 742 Z" fill="var(--c-hill2)" opacity=".5"/>
    ${favela}
    <g>${favelaStairs}</g>
  </g>
  <g id="l-city-near"></g>
  <g id="l-city-front">
    <defs>
      <linearGradient id="rio-water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--c-water)"/><stop offset="1" stop-color="var(--c-water2)"/></linearGradient>
      <linearGradient id="rio-sand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--c-sand)"/><stop offset="1" stop-color="var(--c-sand2)"/></linearGradient>
    </defs>
    <rect x="-60" y="742" width="1720" height="164" fill="url(#rio-water)"/>
    <path d="M-60 746 H1660" stroke="var(--c-light)" stroke-width="3" opacity=".3"/>
    <g class="lights-layer">
      <rect x="588" y="744" width="4" height="28" rx="2" fill="var(--window-glow)" opacity=".34"/>
      <rect x="650" y="744" width="3" height="22" rx="1.5" fill="var(--window-glow)" opacity=".28"/>
      <rect x="712" y="744" width="4" height="32" rx="2" fill="var(--window-glow)" opacity=".32"/>
      <rect x="776" y="744" width="4" height="38" rx="2" fill="var(--window-glow)" opacity=".36"/>
      <rect x="842" y="744" width="3" height="24" rx="1.5" fill="var(--window-glow)" opacity=".28"/>
      <rect x="918" y="744" width="4" height="34" rx="2" fill="var(--window-glow)" opacity=".34"/>
      <rect x="1002" y="744" width="4" height="40" rx="2" fill="var(--window-glow)" opacity=".36"/>
      <rect x="1086" y="744" width="3" height="26" rx="1.5" fill="var(--window-glow)" opacity=".28"/>
      <rect x="1158" y="744" width="4" height="30" rx="2" fill="var(--window-glow)" opacity=".32"/>
      <rect x="1214" y="744" width="3" height="22" rx="1.5" fill="var(--window-glow)" opacity=".26"/>
    </g>
    <ellipse id="l-lake-reflection" cx="0" cy="832" rx="62" ry="110" fill="url(#l-glow-reflection)"/>
    <g fill="none" stroke="var(--c-light)" stroke-width="2.6" stroke-linecap="round" opacity=".42">
      <path class="water-shimmer" style="--delay:-1s" d="M852 772 H912"/>
      <path class="water-shimmer" style="--delay:-3.2s" d="M960 790 H1036"/>
      <path class="water-shimmer" style="--delay:-2s" d="M760 806 H834"/>
      <path class="water-shimmer" style="--delay:-4.4s" d="M1110 780 H1182"/>
      <path class="water-shimmer" style="--delay:-1.7s" d="M880 858 H964"/>
      <path class="water-shimmer" style="--delay:-5s" d="M690 862 H780"/>
      <path class="water-shimmer" style="--delay:-2.8s" d="M1060 876 H1130"/>
      <path class="water-shimmer" style="--delay:-3.8s" d="M940 840 H1004"/>
    </g>
    <g class="lights-layer">
      <rect x="572" y="745" width="4" height="30" rx="2" fill="var(--window-glow)" opacity=".26"/>
      <rect x="632" y="745" width="3" height="44" rx="1.5" fill="var(--window-glow)" opacity=".22"/>
      <rect x="704" y="745" width="4" height="26" rx="2" fill="var(--window-glow)" opacity=".24"/>
      <rect x="818" y="745" width="4" height="48" rx="2" fill="var(--window-glow)" opacity=".26"/>
      <rect x="896" y="745" width="3" height="34" rx="1.5" fill="var(--window-glow)" opacity=".22"/>
      <rect x="984" y="745" width="4" height="40" rx="2" fill="var(--window-glow)" opacity=".24"/>
      <rect x="1098" y="745" width="3" height="52" rx="1.5" fill="var(--window-glow)" opacity=".22"/>
      <rect x="1186" y="745" width="4" height="28" rx="2" fill="var(--window-glow)" opacity=".24"/>
    </g>
    <g fill="none" stroke="var(--c-light)" stroke-width="2.4" stroke-linecap="round" opacity=".38">
      <path class="water-shimmer" style="--delay:-2.4s" d="M96 812 H190"/>
      <path class="water-shimmer" style="--delay:-4.6s" d="M214 884 H296"/>
      <path class="water-shimmer" style="--delay:-1.4s" d="M420 896 H512"/>
      <path class="water-shimmer" style="--delay:-3.4s" d="M532 848 H604"/>
      <path class="water-shimmer" style="--delay:-5.4s" d="M1206 900 H1288"/>
      <path class="water-shimmer" style="--delay:-2.2s" d="M628 878 H700"/>
    </g>
    <g>
      <path d="M402 800 C 446 774 508 760 556 762 C 606 764 646 778 678 800 Z" fill="var(--c-hill3)"/>
      <path d="M420 796 C 458 780 508 770 552 772 C 596 774 630 786 656 800 Z" fill="var(--c-hill2)" opacity=".85"/>
      <rect x="498" y="742" width="50" height="28" fill="var(--c-light)"/>
      <path d="M490 744 L523 720 L556 744 Z" fill="var(--c-accent)"/>
      <rect x="512" y="756" width="8" height="8" fill="var(--c-glass)"/><rect x="526" y="756" width="8" height="8" fill="var(--c-glass)"/>
      ${palm(560, 764, 0.3, { lean: 0.14 })}
      ${palm(452, 780, 0.26, { lean: 0.1, flip: true })}
      ${roundTree(610, 780, 0.34)}
    </g>
    ${sailboat(982, 796, 0.4, { flip: true, dur: 5.6 })}
    ${sailboat(1092, 820, 0.86, { dur: 5.2 })}
    <path d="M1060 908 C 1190 868 1340 836 1660 798 L1660 908 Z" fill="url(#rio-sand)"/>
    <path d="M1076 902 C 1198 868 1344 838 1660 802" fill="none" stroke="var(--c-sand2)" stroke-width="10" opacity=".6"/>
    <path d="M1020 900 C 1140 862 1310 824 1660 786" fill="none" stroke="var(--c-light)" stroke-width="7" stroke-linecap="round" opacity=".5"/>
    <path d="M990 886 C 1110 848 1290 812 1640 772" fill="none" stroke="var(--c-light)" stroke-width="4" stroke-linecap="round" opacity=".35"/>
    <path d="M1180 880 C 1300 852 1440 834 1640 816" fill="none" stroke="var(--c-sand2)" stroke-width="4" opacity=".3"/>
    <path d="M1054 902 C 1168 864 1322 832 1660 794" fill="none" stroke="var(--c-light)" stroke-width="5" stroke-linecap="round" opacity=".62" stroke-dasharray="46 22 70 18"/>
    <path d="M1128 900 C 1244 868 1400 840 1660 808" fill="none" stroke="var(--c-water2)" stroke-width="4" opacity=".35"/>
    <g fill="var(--c-light)" opacity=".68">
      <ellipse cx="1504" cy="840" rx="22" ry="3"/><ellipse cx="1384" cy="866" rx="28" ry="3.4"/><ellipse cx="1252" cy="882" rx="24" ry="3"/>
      <ellipse cx="1460" cy="896" rx="30" ry="3"/><ellipse cx="1150" cy="896" rx="20" ry="2.6"/>
    </g>
    <g transform="translate(1232 872)">
      <rect x="-2" y="-46" width="4" height="46" fill="var(--c-dark)"/>
      <path d="M-28 -42 C-22 -66 22 -66 28 -42 Z" fill="var(--c-accent)"/>
      <path d="M0 -60 C 10 -56 16 -50 18 -42 H0 Z" fill="var(--c-light)" opacity=".5"/>
    </g>
    <rect x="1184" y="872" width="44" height="9" rx="4" fill="var(--c-accent2)" transform="rotate(-4 1206 876)"/>
    ${palm(1348, 886, 0.96, { lean: 0.12 })}
    ${palm(1472, 864, 1.1, { lean: 0.2, flip: true })}
    ${palm(1592, 850, 0.96, { lean: 0.14 })}
    <g transform="translate(1548 838)">
      <rect x="-2" y="-42" width="4" height="42" fill="var(--c-dark)"/>
      <path d="M-28 -38 C-20 -62 20 -62 28 -38 Z" fill="var(--c-accent3)"/>
      <path d="M0 -55 C 8 -51 15 -46 18 -38 H0 Z" fill="var(--c-light)" opacity=".45"/>
    </g>
    <rect x="1452" y="878" width="42" height="8" rx="4" fill="var(--c-accent2)" transform="rotate(-4 1472 882)"/>
    ${palm(1380, 906, 0.72, { lean: 0.2, flip: true })}
    ${person(1392, 884, 0.72)}
    ${person(1422, 888, 0.62)}
    ${person(1262, 864, 0.66)}
    ${person(1310, 872, 0.74)}
    ${person(1372, 892, 0.6, "var(--c-accent2)")}
    ${person(1468, 874, 0.68)}
    ${person(1524, 862, 0.72, "var(--c-accent)")}
    ${person(1570, 868, 0.6)}
    ${bush(1490, 866, 0.5)}
    <g transform="translate(1340 900)"><ellipse cx="0" cy="2" rx="44" ry="5" fill="var(--c-dark)" opacity=".25"/><rect x="-40" y="-4" width="80" height="6" rx="3" fill="var(--c-accent3)"/><rect x="-36" y="-8" width="72" height="5" rx="2.5" fill="var(--c-light)" opacity=".6"/></g>
    <circle cx="1150" cy="868" r="9" fill="var(--c-light)"/><path d="M1141 866 q 9 -5 18 0 M1148 859 q -5 10 2 20 M1152 859 q 5 10 -2 20" fill="none" stroke="var(--c-accent)" stroke-width="2.2"/>
    <g transform="translate(690 842)">
      <g class="city-bob" style="--bob-dur:5.4s">
        <ellipse cx="0" cy="12" rx="46" ry="5" fill="var(--c-water2)" opacity=".45"/>
        <path d="M-42 -2 H42 L30 12 H-32 Z" fill="var(--c-light)"/>
        <path d="M-42 -2 H42 L38 4 H-40 Z" fill="var(--c-accent)"/>
        <rect x="-24" y="-20" width="52" height="18" rx="3" fill="var(--c-accent2)"/>
        <rect x="-16" y="-32" width="34" height="12" rx="3" fill="var(--c-light)"/>
        <g class="win-lit"><rect x="-18" y="-16" width="10" height="7" rx="2"/><rect x="-4" y="-16" width="10" height="7" rx="2"/><rect x="10" y="-16" width="10" height="7" rx="2"/></g>
        <circle class="lamp" cx="36" cy="-6" r="3"/>
      </g>
    </g>
    <g transform="translate(566 880)">
      <g class="city-bob" style="--bob-dur:4.2s">
        <ellipse cx="0" cy="8" rx="44" ry="5" fill="var(--c-water2)" opacity=".45"/>
        <path d="M-34 2 C-14 10 20 10 40 -2 L30 -8 H-26 Z" fill="var(--c-accent)"/>
        <path d="M-26 -6 H26 L22 -1 H-22 Z" fill="var(--c-light)" opacity=".6"/>
        <circle cx="-2" cy="-24" r="6.4" fill="var(--c-dark)"/>
        <path d="M-4 -18 C-6 -8 -4 0 -1 0 H4 C6 -8 6 -14 4 -18 Z" fill="var(--c-accent2)"/>
        <path d="M6 -20 L24 -34 M24 -34 V-2" stroke="var(--c-dark)" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M-36 10 q -22 4 -38 12 M-28 14 q -20 4 -32 10" fill="none" stroke="var(--c-light)" stroke-width="2.6" opacity=".5" stroke-linecap="round"/>
      </g>
    </g>
    ${birdsFlock(520, 250, 1.0)}
    ${birdsFlock(1240, 290, 0.8)}
  </g>`;
}

function newYorkArt() {
  let esb = "";
  const tiers = [[858, 84, 566, 196], [870, 60, 476, 92], [882, 36, 408, 70], [891, 18, 344, 66]];
  for (const [tx, tw, ty, th] of tiers) {
    esb += `<rect x="${tx}" y="${ty}" width="${tw}" height="${th}" fill="var(--c-stone)"/>`;
    esb += `<rect x="${n(tx + tw * 0.82)}" y="${ty}" width="${n(tw * 0.18)}" height="${th}" fill="var(--c-dark)" opacity=".16"/>`;
    esb += `<rect x="${tx}" y="${ty}" width="${tw}" height="4" fill="var(--c-light)" opacity=".45"/>`;
    esb += facade(tx + 3, ty + 5, tw - 6, th - 8, { cols: Math.max(2, Math.floor(tw / 15)), rows: Math.max(3, Math.floor(th / 22)), mx: 4, my: 5, gx: 4, gy: 6, lit: 0.55, seed: tx });
    esb += `<g class="lights-layer">${facade(tx + 3, ty + 5, tw - 6, th - 8, { cols: Math.max(2, Math.floor(tw / 15)), rows: Math.max(3, Math.floor(th / 22)), mx: 4, my: 5, gx: 4, gy: 6, lit: 0.8, seed: tx + 1 })}</g>`;
  }
  esb += `<path d="M898 344 V254 M902 344 V254" stroke="var(--c-steel)" stroke-width="3"/><path d="M900 254 V216" stroke="var(--c-steel)" stroke-width="2.4"/><circle class="lamp" cx="900" cy="252" r="3"/>`;
  const chrysler = `
    <rect x="1058" y="440" width="62" height="322" fill="var(--c-stone2)"/>
    <rect x="1058" y="440" width="16" height="322" fill="var(--c-light)" opacity=".22"/>
    ${facade(1064, 452, 50, 300, { cols: 3, rows: 10, mx: 4, my: 5, gx: 4, gy: 8, lit: 0.5, seed: 601 })}
    <g class="lights-layer">${facade(1064, 452, 50, 300, { cols: 3, rows: 10, mx: 4, my: 5, gx: 4, gy: 8, lit: 0.8, seed: 602 })}</g>
    <path d="M1058 442 C 1060 428 1064 418 1070 412 H1108 C 1114 418 1118 428 1120 442 Z" fill="var(--c-steel)"/>
    <path d="M1064 442 C 1066 424 1074 410 1089 396 C 1104 410 1112 424 1114 442 Z" fill="var(--c-steel)"/>
    <g fill="var(--c-arch)"><path d="M1070 440 C 1073 426 1080 414 1089 404 C 1098 414 1105 426 1108 440 Z"/></g>
    <path d="M1074 441 C 1076 430 1082 418 1089 410 C 1096 418 1102 430 1104 441 Z" fill="var(--c-steel)"/>
    <g fill="var(--c-arch)"><path d="M1080 441 C 1082 433 1085 424 1089 418 C 1093 424 1096 433 1098 441 Z"/></g>
    <path d="M1085 442 C 1086 437 1087 432 1089 428 C 1091 432 1092 437 1093 442 Z" fill="var(--c-steel)"/>
    <g stroke="var(--c-light)" stroke-width="2" opacity=".55"><path d="M1072 414 L1070 440 M1106 414 L1108 440 M1080 404 L1076 440 M1098 404 L1102 440 M1089 396 V440"/></g>
    <g fill="var(--c-accent2)"><path d="M1066 442 l6 -8 l6 8 Z M1100 442 l6 -8 l6 8 Z"/></g>
    <path d="M1089 398 V326" stroke="var(--c-steel)" stroke-width="4"/>
    <path d="M1081 420 V404 M1097 420 V404" stroke="var(--c-steel)" stroke-width="3" opacity=".8"/>
    <circle class="lamp" cx="1089" cy="326" r="3.4"/>
    <ellipse class="lamp-glow" cx="1089" cy="424" rx="44" ry="36"/>
  `;
  const wtc = `
    <path d="M676 762 L692 310 H740 L756 762 Z" fill="var(--c-glass)"/>
    <path d="M676 762 L692 310 H706 L696 762 Z" fill="var(--c-light)" opacity=".35"/>
    <path d="M740 310 H750 L756 762 Z" fill="var(--c-glass2)" opacity=".7"/>
    <g stroke="var(--c-glass2)" stroke-width="2" opacity=".4"><path d="M684 640 H750 M687 560 H748 M690 480 H746 M692 410 H743 M694 360 H741"/></g>
    <g class="lights-layer" fill="#ffd98a"><rect x="700" y="420" width="6" height="10"/><rect x="714" y="500" width="6" height="10"/><rect x="726" y="580" width="6" height="10"/><rect x="706" y="650" width="6" height="10"/><rect x="730" y="450" width="6" height="10"/><rect x="718" y="690" width="6" height="10"/><rect x="696" y="560" width="6" height="10"/><rect x="736" y="680" width="6" height="10"/></g>
    <path d="M716 310 V230" stroke="var(--c-steel)" stroke-width="3"/>
  `;
  let streaks = "";
  const streakRandom = rng(909);
  for (let i = 0; i < 14; i += 1) {
    const sx = 690 + i * 40 + streakRandom() * 12;
    streaks += `<rect x="${n(sx)}" y="764" width="${n(3 + streakRandom() * 3)}" height="${n(22 + streakRandom() * 46)}" rx="2"/>`;
  }
  let bridgeHangers = "";
  let roofDetails = "";
  for (let i = 1; i < 9; i += 1) {
    const t = i / 9;
    const cableY = (1 - t) * (1 - t) * 472 + 2 * (1 - t) * t * 652 + t * t * 472;
    bridgeHangers += `<path d="M${n(54 + t * 196)} ${n(cableY)} V622"/>`;
  }
  for (const [hx, ht] of [[-40, 0.32], [-8, 0.14], [20, 0.04], [290, 0.08], [322, 0.22], [356, 0.38]]) {
    const cy = 616 - ht * 150;
    bridgeHangers += `<path d="M${hx} ${n(cy)} V612"/>`;
  }
  for (let i = 0; i < 8; i += 1) {
    const rx = 1150 + i * 58 + streakRandom() * 16;
    const ry = 600 - (i % 3) * 14 - streakRandom() * 20;
    if (i % 2 === 0) {
      roofDetails += `<g opacity=".9"><rect x="${n(rx)}" y="${n(ry)}" width="20" height="14" fill="var(--c-mid2)"/><path d="M${n(rx - 3)} ${n(ry)} L${n(rx + 10)} ${n(ry - 10)} L${n(rx + 23)} ${n(ry)} Z" fill="var(--c-stone2)"/><path d="M${n(rx + 3)} ${n(ry + 14)} v9 M${n(rx + 17)} ${n(ry + 14)} v9" stroke="var(--c-steel)" stroke-width="2.4"/></g>`;
    } else {
      roofDetails += `<path d="M${n(rx + 10)} ${n(ry)} V${n(ry - 42)}" stroke="var(--c-steel)" stroke-width="2.6"/><circle class="lamp" cx="${n(rx + 10)}" cy="${n(ry - 42)}" r="2.6"/>`;
    }
  }
  return `
  <g id="l-city-back">
    ${ridge([[-40, 676], [220, 660], [480, 670], [740, 690], [1000, 700], [1260, 688], [1480, 672], [1640, 680]], 790, "var(--c-far2)", { opacity: 0.5 })}
    ${skyline({ x: -30, end: 420, base: 762, minW: 30, maxW: 60, minH: 30, maxH: 110, fills: ["var(--c-far)", "var(--c-far2)", "var(--c-brick)"], win: true, winX: 14, winY: 20, seed: 411 })}
    <g>
      <g fill="none" stroke="var(--c-steel2)" stroke-width="4"><path d="M1260 612 Q 1340 500 1420 420 Q 1520 640 1620 420 Q 1700 500 1740 612"/></g>
      <g fill="none" stroke="var(--c-steel2)" stroke-width="2"><path d="M1300 562 V612 M1332 530 V612 M1364 494 V612 M1396 452 V612 M1456 504 V612 M1488 558 V612 M1520 592 V612 M1552 592 V612 M1584 558 V612 M1616 504 V612 M1660 452 V612 M1692 494 V612 M1720 532 V612"/></g>
      <rect x="1420" y="400" width="24" height="222" fill="var(--c-steel2)"/>
      <rect x="1420" y="400" width="7" height="222" fill="var(--c-light)" opacity=".3"/>
      <rect x="1620" y="400" width="24" height="222" fill="var(--c-steel2)"/>
      <rect x="1620" y="400" width="7" height="222" fill="var(--c-light)" opacity=".3"/>
      <path d="M1418 420 H1446 M1618 420 H1646 M1426 404 V416 M1438 404 V416 M1626 404 V416 M1638 404 V416" stroke="var(--c-steel2)" stroke-width="3"/>
      <rect x="1250" y="610" width="480" height="8" fill="var(--c-steel2)"/>
      <path d="M1250 610 H1730" stroke="var(--c-light)" stroke-width="2" opacity=".45"/>
      <g class="lights-layer" fill="#ffd98a"><circle cx="1300" cy="606" r="2.4"/><circle cx="1380" cy="606" r="2.4"/><circle cx="1480" cy="606" r="2.4"/><circle cx="1560" cy="606" r="2.4"/><circle cx="1660" cy="606" r="2.4"/><circle cx="1720" cy="606" r="2.4"/></g>
    </g>
    <g>
      <g fill="none" stroke="var(--c-stone2)" stroke-width="4"><path d="M-70 616 Q -6 520 52 470 Q 150 650 250 470 Q 318 520 392 616"/></g>
      <g fill="none" stroke="var(--c-stone2)" stroke-width="2">${bridgeHangers}</g>
      <path d="M-70 616 Q -6 520 52 470 Q 150 650 250 470 Q 318 520 392 616" fill="none" stroke="var(--c-light)" stroke-width="1.4" opacity=".45"/>
      <rect x="38" y="468" width="28" height="164" fill="var(--c-stone2)"/>
      <rect x="236" y="468" width="28" height="164" fill="var(--c-stone2)"/>
      <rect x="38" y="468" width="8" height="164" fill="var(--c-light)" opacity=".3"/>
      <rect x="236" y="468" width="8" height="164" fill="var(--c-light)" opacity=".3"/>
      <g fill="var(--c-far2)"><path d="M45 510 V488 Q52 474 59 488 V510 Z M45 566 V538 Q52 524 59 538 V566 Z M243 510 V488 Q250 474 257 488 V510 Z M243 566 V538 Q250 524 257 538 V566 Z"/></g>
      <rect x="-70" y="618" width="480" height="8" fill="var(--c-stone2)"/>
      <path d="M-70 618 H410" stroke="var(--c-light)" stroke-width="2" opacity=".5"/>
      <g class="lights-layer" fill="#ffd98a"><circle cx="-30" cy="614" r="2.6"/><circle cx="30" cy="614" r="2.6"/><circle cx="90" cy="614" r="2.6"/><circle cx="150" cy="614" r="2.6"/><circle cx="210" cy="614" r="2.6"/><circle cx="270" cy="614" r="2.6"/><circle cx="330" cy="614" r="2.6"/><circle cx="380" cy="614" r="2.6"/></g>
    </g>
  </g>
  <g id="l-city-far">
    ${skyline({ x: 420, end: 668, base: 762, minW: 26, maxW: 52, minH: 120, maxH: 300, fills: ["var(--c-mid2)", "var(--c-mid)", "var(--c-far2)", "var(--c-brick)", "var(--c-teal)"], win: true, lit: 0.5, winX: 13, winY: 19, antenna: true, antennaChance: 0.26, roofVar: "var(--c-steel2)", seed: 412 })}
    ${wtc}
    ${skyline({ x: 760, end: 854, base: 762, minW: 26, maxW: 46, minH: 110, maxH: 250, fills: ["var(--c-brick)", "var(--c-mid)", "var(--c-steel2)", "var(--c-mid2)"], win: true, lit: 0.5, winX: 13, winY: 19, antenna: true, seed: 413 })}
    ${esb}
    ${skyline({ x: 946, end: 1054, base: 762, minW: 24, maxW: 44, minH: 130, maxH: 270, fills: ["var(--c-mid2)", "var(--c-teal)", "var(--c-steel2)", "var(--c-mid)"], win: true, lit: 0.5, winX: 13, winY: 19, antenna: true, antennaChance: 0.3, roofVar: "var(--c-brick2)", seed: 414 })}
    ${chrysler}
    ${skyline({ x: 1124, end: 1640, base: 762, minW: 28, maxW: 56, minH: 80, maxH: 230, fills: ["var(--c-mid)", "var(--c-brick)", "var(--c-far2)", "var(--c-teal)", "var(--c-steel2)"], win: true, lit: 0.5, winX: 13, winY: 19, antenna: true, antennaChance: 0.28, roofVar: "var(--c-brick2)", seed: 415 })}
    ${roofDetails}
  </g>
  <g id="l-city-mid">
    ${skyline({ x: -40, end: 1640, base: 764, minW: 26, maxW: 48, minH: 26, maxH: 72, fills: ["var(--c-mid2)", "var(--c-mid)", "var(--c-far2)"], win: true, lit: 0.5, winX: 12, winY: 17, seed: 416 })}
    <rect x="-40" y="746" width="1680" height="18" fill="var(--c-ground2)"/>
    <path d="M-40 746 H1640" stroke="var(--c-light)" stroke-width="3" opacity=".4"/>
    ${roundTree(500, 752, 0.42)}
    ${roundTree(540, 750, 0.34)}
    ${roundTree(1216, 752, 0.42)}
    ${roundTree(1524, 752, 0.36)}
    ${lampPost(780, 752, 0.8, { side: 1 })}
    ${lampPost(1180, 752, 0.8, { side: -1 })}
    ${lampPost(640, 752, 0.7, { side: 1 })}
    ${lampPost(1440, 752, 0.7, { side: -1 })}
    <g id="l-city-snow">
      <rect x="-40" y="746" width="1680" height="7" rx="3" fill="var(--snow)" opacity=".85"/>
      <path d="M880 474 H918 M882 406 H916 M891 342 H909" stroke="var(--snow)" stroke-width="4" stroke-linecap="round"/>
      <path d="M1062 442 Q1089 402 1116 442" fill="none" stroke="var(--snow)" stroke-width="4" opacity=".9"/>
      <path d="M1318 608 Q1330 598 1342 608" fill="none" stroke="var(--snow)" stroke-width="4" stroke-linecap="round"/>
    </g>
  </g>
  <g id="l-city-near"></g>
  <g id="l-city-front">
    <defs>
      <linearGradient id="newyork-water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--c-water)"/><stop offset="1" stop-color="var(--c-water2)"/></linearGradient>
    </defs>
    <rect x="-40" y="762" width="1680" height="140" fill="url(#newyork-water)"/>
    <path d="M-40 766 H1640" stroke="var(--c-light)" stroke-width="3" opacity=".3"/>
    <g class="lights-layer" fill="#ffd98a" opacity=".8">${streaks}</g>
    <g transform="translate(1330 812) scale(1.24) translate(-1330 -812)">
      <ellipse cx="1330" cy="812" rx="92" ry="13" fill="var(--c-verdigris2)" opacity=".35"/>
      <path d="M1244 810 L1274 796 L1300 800 L1314 790 L1330 798 L1346 790 L1360 800 L1386 796 L1416 810 L1388 818 H1272 Z" fill="var(--c-stone2)"/>
      <path d="M1296 800 H1364 M1300 806 H1360" stroke="var(--c-stone2)" stroke-width="2" opacity=".6"/>
      <g fill="var(--c-stone2)" opacity=".8"><circle cx="1310" cy="792" r="2.4"/><circle cx="1350" cy="792" r="2.4"/></g>
      <path d="M1262 804 L1288 812 M1398 804 L1372 812" stroke="var(--c-stone)" stroke-width="3" opacity=".6"/>
      <path d="M1292 800 L1300 728 H1360 L1368 800 Z" fill="var(--c-stone)"/>
      <path d="M1292 800 L1300 728 H1312 L1306 800 Z" fill="var(--c-light)" opacity=".35"/>
      <g stroke="var(--c-stone2)" stroke-width="2.4" opacity=".7" fill="none"><path d="M1308 796 V734 M1324 796 V732 M1338 796 V732 M1354 796 V734"/></g>
      <path d="M1318 800 V778 Q1330 764 1342 778 V800 Z" fill="var(--c-arch)"/>
      <g class="lights-layer" fill="#ffd98a"><path d="M1318 800 V778 Q1330 764 1342 778 V800 Z"/></g>
      <rect x="1286" y="722" width="80" height="10" rx="2" fill="var(--c-stone2)"/>
      <rect x="1290" y="712" width="72" height="10" rx="2" fill="var(--c-stone)"/>
      <g stroke="var(--c-stone2)" stroke-width="2.2"><path d="M1296 712 V700 M1308 712 V700 M1320 712 V700 M1332 712 V700 M1344 712 V700 M1356 712 V700"/></g>
      <rect x="1292" y="696" width="68" height="5" rx="2" fill="var(--c-stone2)"/>
      <path d="M1314 696 C1310 674 1314 654 1320 642 L1340 642 C1346 654 1350 674 1346 696 Z" fill="var(--c-verdigris)"/>
      <path d="M1336 696 C1340 674 1342 654 1340 642 C1346 654 1350 674 1346 696 Z" fill="var(--c-verdigris2)" opacity=".7"/>
      <path d="M1318 646 C1306 628 1300 606 1300 586 L1308 586 C1308 604 1314 622 1324 636 Z" fill="var(--c-verdigris)"/>
      <rect x="1294" y="580" width="20" height="8" rx="3" fill="var(--c-verdigris2)"/>
      <path d="M1296 580 L1298 568 H1310 L1312 580 Z" fill="var(--c-verdigris2)"/>
      <path d="M1304 568 C1296 558 1298 548 1304 538 C1310 548 1312 558 1304 568 Z" fill="var(--c-accent2)"/>
      <ellipse class="lamp-glow" cx="1304" cy="556" rx="48" ry="44"/>
      <circle class="lamp" cx="1304" cy="540" r="5"/>
      <path d="M1306 594 H1336 M1306 606 H1338 M1306 618 H1336" stroke="var(--c-stone2)" stroke-width="2.4" opacity=".6"/>
      <path d="M1344 760 V716 M1340 736 H1348 M1344 724 V712" stroke="var(--c-stone2)" stroke-width="2.2" opacity=".7"/>
      <path d="M1340 648 C1352 654 1360 664 1362 676 L1352 680 C1350 670 1344 660 1336 654 Z" fill="var(--c-verdigris)"/>
      <g transform="rotate(10 1360 662)"><rect x="1352" y="648" width="16" height="28" rx="2" fill="var(--c-verdigris2)"/><rect x="1355" y="652" width="10" height="20" rx="1" fill="none" stroke="var(--c-verdigris)" stroke-width="2"/></g>
      <path d="M1320 644 C1318 634 1322 624 1330 622 C1338 624 1342 634 1340 644 Z" fill="var(--c-verdigris)"/>
      <g stroke="var(--c-verdigris)" stroke-width="3.2" stroke-linecap="round"><path d="M1320 632 L1308 622 M1323 626 L1316 612 M1327 623 L1325 606 M1333 623 L1335 606 M1337 626 L1344 612 M1340 632 L1352 622"/></g>
      <g fill="none" stroke="var(--c-verdigris2)" stroke-width="2.2" opacity=".8"><path d="M1322 690 C1320 672 1324 656 1328 648 M1330 696 C1330 676 1332 660 1334 648 M1338 696 C1340 678 1340 660 1338 648"/></g>
    </g>
    <g transform="translate(1000 852)">
      <g class="city-bob" style="--bob-dur:6.4s">
        <ellipse cx="0" cy="14" rx="96" ry="6" fill="var(--c-water2)" opacity=".45"/>
        <path d="M-92 -2 H88 L72 14 H-72 Z" fill="var(--c-light)"/>
        <path d="M-92 -2 H88 L84 5 H-90 Z" fill="var(--c-accent3)"/>
        <rect x="-56" y="-24" width="98" height="22" rx="4" fill="var(--c-stone)"/>
        <rect x="-30" y="-38" width="52" height="16" rx="3" fill="var(--c-stone2)"/>
        <g class="win-lit"><rect x="-48" y="-19" width="14" height="10" rx="2"/><rect x="-30" y="-19" width="14" height="10" rx="2"/><rect x="-12" y="-19" width="14" height="10" rx="2"/><rect x="6" y="-19" width="14" height="10" rx="2"/><rect x="24" y="-19" width="12" height="10" rx="2"/></g>
        <rect x="40" y="-34" width="9" height="32" rx="2" fill="var(--c-stone2)"/>
      </g>
    </g>
    <g stroke="var(--c-light)" stroke-linecap="round" opacity=".24">
      <path d="M760 812 h50 M840 868 h62 M720 844 h46 M1160 814 h58 M1216 878 h54 M1100 880 h44" stroke-width="3"/>
    </g>
    <g fill="none" stroke="var(--c-light)" stroke-width="3" stroke-linecap="round" opacity=".3">
      <path d="M60 822 q 28 -8 56 0 t 56 0 M240 886 q 28 -8 56 0 t 56 0 M1120 802 q 28 -8 56 0 t 56 0 M1490 884 q 28 -8 56 0 t 56 0 M770 892 q 24 -7 48 0 t 48 0 M1460 806 q 22 -7 44 0 t 44 0"/>
    </g>
    <g fill="none" stroke="var(--c-light)" stroke-width="2.6" stroke-linecap="round" opacity=".45">
      <path d="M910 868 q 22 8 46 0 M910 876 q 26 9 54 0 M1090 862 q 22 8 46 0 M1090 870 q 26 9 54 0 M520 878 q 18 7 38 0 M510 886 q 22 8 48 0"/>
    </g>
    <g transform="translate(560 862)">
      <g class="city-bob" style="--bob-dur:5.2s">
        <ellipse cx="0" cy="12" rx="50" ry="5" fill="var(--c-water2)" opacity=".45"/>
        <path d="M-46 -2 H44 L34 12 H-36 Z" fill="var(--c-accent2)"/>
        <path d="M-30 -18 H14 L24 -2 H-36 Z" fill="var(--c-light)"/>
        <g class="win-lit"><rect x="-24" y="-14" width="10" height="8" rx="2"/><rect x="-10" y="-14" width="10" height="8" rx="2"/><rect x="4" y="-14" width="10" height="8" rx="2"/></g>
        <rect x="-2" y="-30" width="9" height="12" rx="2" fill="var(--c-stone2)"/>
        <circle class="lamp" cx="40" cy="-4" r="3"/>
      </g>
    </g>
    ${birdsFlock(610, 300, 1.1)}
    ${birdsFlock(1190, 236, 0.8)}
    <ellipse id="l-lake-reflection" cx="0" cy="840" rx="68" ry="108" fill="url(#l-glow-reflection)"/>
  </g>`;
}

function sanFranciscoArt() {
  const random = rng(1776);
  let hangers = "";
  for (let i = 1; i < 12; i += 1) {
    const t = i / 12;
    const hx = 560 + t * 480;
    const hy = (1 - t) * (1 - t) * 386 + 2 * (1 - t) * t * 648 + t * t * 386;
    hangers += `<path d="M${n(hx)} ${n(hy)} V560"/>`;
  }
  for (const [hx, ht] of [[330, 0.62], [300, 0.42], [270, 0.28], [240, 0.16], [210, 0.06], [1070, 0.04], [1120, 0.18], [1170, 0.34], [1220, 0.5], [1270, 0.64]]) {
    hangers += `<path d="M${hx} ${n(560 - ht * 160)} V560"/>`;
  }
  let bridgeLights = "";
  for (let lx = 210; lx < 1410; lx += 74) bridgeLights += `<circle cx="${lx}" cy="555" r="3"/>`;
  let towers = "";
  for (const tx of [560, 1040]) {
    towers += `<rect x="${tx - 22}" y="404" width="10" height="366" fill="var(--c-accent)"/>`;
    towers += `<rect x="${tx + 12}" y="404" width="10" height="366" fill="var(--c-accent)"/>`;
    towers += `<rect x="${tx - 22}" y="404" width="4" height="366" fill="var(--c-accent2)" opacity=".7"/>`;
    towers += `<rect x="${tx - 14}" y="404" width="28" height="110" fill="var(--c-accent)"/>`;
    towers += `<rect x="${tx - 16}" y="386" width="32" height="20" fill="var(--c-accent)"/>`;
    towers += `<rect x="${tx - 18}" y="382" width="36" height="6" fill="var(--c-accent2)"/>`;
    for (const by of [420, 454, 488, 520]) towers += `<rect x="${tx - 14}" y="${by}" width="28" height="7" fill="var(--c-accent2)"/>`;
    for (const by of [556, 606, 656, 706, 750]) towers += `<rect x="${tx - 24}" y="${by}" width="48" height="8" fill="var(--c-accent2)"/>`;
    towers += `<path d="M${tx - 16} 556 L${tx + 16} 606 M${tx + 16} 556 L${tx - 16} 606 M${tx - 16} 606 L${tx + 16} 656 M${tx + 16} 606 L${tx - 16} 656 M${tx - 16} 656 L${tx + 16} 706 M${tx + 16} 656 L${tx - 16} 706" stroke="var(--c-accent)" stroke-width="4" opacity=".85"/>`;
    towers += `<circle class="lamp" cx="${tx}" cy="376" r="4.4"/><ellipse class="lamp-glow" cx="${tx}" cy="376" rx="22" ry="20"/>`;
  }
  const hf = ["var(--c-h1)", "var(--c-h2)", "var(--c-h3)", "var(--c-h4)", "var(--c-h5)", "var(--c-h6)"];
  let houses = "";
  let hx = 556;
  let hi = 0;
  while (hx < 1000) {
    const hw = 54 + random() * 14;
    const hh = 96 + random() * 28;
    const top = 748 - hh;
    const roofH = 30 + random() * 8;
    houses += `<rect x="${n(hx)}" y="${n(top)}" width="${n(hw)}" height="${n(hh)}" fill="${hf[hi % hf.length]}"/>`;
    houses += `<rect x="${n(hx + hw * 0.8)}" y="${n(top)}" width="${n(hw * 0.2)}" height="${n(hh)}" fill="var(--c-dark)" opacity=".12"/>`;
    houses += `<path d="M${n(hx - 3)} ${n(top + 1)} L${n(hx + hw / 2)} ${n(top - roofH)} L${n(hx + hw + 3)} ${n(top + 1)} Z" fill="var(--c-roof)"/>`;
    houses += `<rect x="${n(hx + hw * 0.14)}" y="${n(top - roofH + 4)}" width="7" height="${n(roofH + 2)}" fill="var(--c-light)" opacity=".8"/>`;
    houses += `<rect x="${n(hx + hw * 0.52)}" y="${n(top - roofH * 0.62)}" width="9" height="${n(roofH * 0.62)}" fill="var(--c-light)"/>`;
    houses += facade(hx + 3, top + 6, hw - 6, hh - 28, { cols: 3, rows: 3, mx: 6, my: 6, gx: 6, gy: 8, lit: 0.55, seed: 410 + hi });
    houses += `<rect x="${n(hx + hw * 0.24)}" y="${n(top + 24)}" width="${n(hw * 0.52)}" height="4" fill="var(--c-light)" opacity=".85"/>`;
    houses += `<rect x="${n(hx + hw * 0.3)}" y="730" width="${n(hw * 0.4)}" height="18" rx="2" fill="var(--c-dark)" opacity=".75"/>`;
    houses += `<path d="M${n(hx - 2)} 750 h${n(hw + 4)}" stroke="var(--c-light)" stroke-width="4" opacity=".8"/>`;
    houses += `<path d="M${n(hx + hw * 0.24)} 750 V741 M${n(hx + hw * 0.36)} 750 V741 M${n(hx + hw * 0.48)} 750 V741 M${n(hx + hw * 0.6)} 750 V741 M${n(hx + hw * 0.72)} 750 V741" stroke="var(--c-light)" stroke-width="2.4" opacity=".85"/>`;
    houses += `<rect x="${n(hx + hw * 0.06)}" y="${n(top + 40)}" width="${n(hw * 0.2)}" height="${n(hh - 70)}" fill="var(--c-light)" opacity=".32"/>`;
    houses += `<rect x="${n(hx + hw * 0.76)}" y="${n(top + 40)}" width="${n(hw * 0.2)}" height="${n(hh - 70)}" fill="var(--c-light)" opacity=".22"/>`;
    houses += `<rect x="${n(hx + hw * 0.08)}" y="${n(top - roofH + 12)}" width="6" height="${n(roofH - 10)}" fill="var(--c-light)" opacity=".55"/>`;
    hx += hw + 2;
    hi += 1;
  }
  let hillHouses = "";
  for (let i = 0; i < 13; i += 1) {
    const lx = 4 + i * 34;
    const ly = 668 - i * 7.4 + (i % 2) * 5;
    const rw = 24 + (i % 3) * 4;
    hillHouses += `<g><rect x="${n(lx)}" y="${n(ly - 18)}" width="${rw}" height="18" fill="${hf[i % hf.length]}"/><path d="M${n(lx - 2)} ${n(ly - 17)} L${n(lx + rw / 2)} ${n(ly - 27)} L${n(lx + rw + 2)} ${n(ly - 17)} Z" fill="var(--c-roof)"/><rect class="win-lit" x="${n(lx + 4)}" y="${n(ly - 13)}" width="5" height="6"/><rect x="${n(lx + rw - 9)}" y="${n(ly - 13)}" width="5" height="6" fill="var(--c-glass)"/></g>`;
  }
  for (let i = 0; i < 9; i += 1) {
    const rx = 1300 + i * 34;
    const ry = 668 - i * 5.2 + (i % 2) * 4;
    const rw = 26 + (i % 3) * 4;
    hillHouses += `<g><rect x="${n(rx)}" y="${n(ry - 20)}" width="${rw}" height="20" fill="${hf[(i + 2) % hf.length]}"/><path d="M${n(rx - 2)} ${n(ry - 19)} L${n(rx + rw / 2)} ${n(ry - 30)} L${n(rx + rw + 2)} ${n(ry - 19)} Z" fill="var(--c-roof)"/><rect class="win-lit" x="${n(rx + 4)}" y="${n(ry - 14)}" width="5" height="6"/><rect x="${n(rx + rw - 9)}" y="${n(ry - 14)}" width="5" height="6" fill="var(--c-glass)"/></g>`;
  }
  let deckTruss = "";
  for (let i = 0; i < 39; i += 1) {
    const dx = 182 + i * 31.6;
    deckTruss += `M${n(dx)} 562 L${n(dx + 31.6)} 574 M${n(dx)} 574 L${n(dx + 31.6)} 562 `;
  }
  let hillTrees = "";
  for (const [tx, ty, ts] of [[60, 672, 0.8], [130, 650, 0.7], [300, 634, 0.74], [380, 650, 0.66], [1096, 668, 0.8], [1560, 654, 0.72], [1618, 668, 0.82]]) {
    hillTrees += `<g transform="translate(${tx} ${ty}) scale(${ts})"><rect x="-2.4" y="-10" width="4.8" height="12" fill="var(--trunk-dark)"/><circle cx="0" cy="-22" r="15" class="foliage-3"/><circle cx="-8" cy="-16" r="10" class="foliage-2"/><circle cx="8" cy="-17" r="10" class="foliage-1"/></g>`;
  }
  let cableCar = `
    <g transform="translate(398 760)">
      <ellipse cx="0" cy="3" rx="66" ry="6" fill="var(--c-dark)" opacity=".25"/>
      <path d="M-56 0 H56" stroke="var(--c-dark)" stroke-width="4"/>
      <rect x="-54" y="-32" width="108" height="30" rx="4" fill="var(--c-accent)"/>
      <rect x="-54" y="-36" width="108" height="8" rx="3" fill="var(--c-light)"/>
      <rect x="-46" y="-48" width="92" height="12" rx="3" fill="var(--c-accent2)"/>
      <rect x="-30" y="-32" width="60" height="6" fill="var(--c-accent2)" opacity=".9"/>
      <g class="win-glass"><rect x="-46" y="-29" width="16" height="15" rx="2"/><rect x="-26" y="-29" width="16" height="15" rx="2"/><rect x="-6" y="-29" width="16" height="15" rx="2"/><rect x="14" y="-29" width="16" height="15" rx="2"/><rect x="34" y="-29" width="14" height="15" rx="2"/></g>
      <g class="win-lit"><rect x="-46" y="-29" width="16" height="15" rx="2"/><rect x="-26" y="-29" width="16" height="15" rx="2"/><rect x="-6" y="-29" width="16" height="15" rx="2"/><rect x="14" y="-29" width="16" height="15" rx="2"/><rect x="34" y="-29" width="14" height="15" rx="2"/></g>
      <rect x="-10" y="-32" width="20" height="30" rx="1.6" fill="var(--c-light)" opacity=".35"/>
      <path d="M-20 -32 V-2 M0 -32 V-2 M20 -32 V-2" stroke="var(--c-accent2)" stroke-width="2.4"/>
      <g fill="var(--c-dark)"><circle cx="-32" cy="-2" r="6"/><circle cx="32" cy="-2" r="6"/></g>
      <circle class="lamp" cx="50" cy="-26" r="3"/>
      <path d="M-54 -22 H54" stroke="var(--c-light)" stroke-width="2" opacity=".5"/>
      <g fill="var(--c-dark)" opacity=".8"><circle cx="-30" cy="-24" r="4.4"/><path d="M-35 -21 Q -30 -25 -25 -21 Z"/><circle cx="-6" cy="-24" r="4.4"/><path d="M-11 -21 Q -6 -25 -1 -21 Z"/><circle cx="26" cy="-24" r="4.4"/><path d="M21 -21 Q 26 -25 31 -21 Z"/></g>
    </g>`;
  return `
  <g id="l-city-back">
    ${ridge([[-40, 668], [220, 640], [460, 656], [700, 676], [960, 684], [1220, 666], [1460, 648], [1640, 664]], 790, "var(--c-far)")}
    ${ridge([[-40, 706], [260, 684], [520, 698], [800, 710], [1080, 696], [1360, 704], [1640, 690]], 790, "var(--c-far2)", { opacity: 0.82 })}
  </g>
  <g id="l-city-far">
    ${skyline({ x: 420, end: 1120, base: 752, minW: 30, maxW: 54, minH: 50, maxH: 150, fills: ["var(--c-far2)", "var(--c-mid2)", "var(--c-mid)"], win: true, winX: 14, winY: 20, seed: 821 })}
    ${skyline({ x: 1294, end: 1640, base: 752, minW: 30, maxW: 56, minH: 50, maxH: 160, fills: ["var(--c-mid2)", "var(--c-far2)", "var(--c-mid)"], win: true, winX: 14, winY: 20, seed: 812 })}
    ${hill([[-40, 656], [80, 614], [190, 590], [310, 598], [420, 628], [500, 760]], 768, "var(--c-hill)")}
    ${hill([[1270, 760], [1340, 648], [1430, 620], [1520, 612], [1640, 632]], 768, "var(--c-hill)")}
    <path d="M-40 664 C 90 620 200 600 320 610 C 400 618 460 640 500 668" fill="none" stroke="var(--c-hill2)" stroke-width="4" opacity=".55"/>
    <path d="M1300 672 C 1360 648 1440 630 1530 624 C 1580 622 1616 626 1640 632" fill="none" stroke="var(--c-hill2)" stroke-width="4" opacity=".55"/>
    <path d="M-40 700 C 120 668 300 660 480 692 M1300 700 C 1400 670 1520 660 1640 668" fill="none" stroke="var(--c-hill2)" stroke-width="14" opacity=".22"/>
    ${hillHouses}
    ${hillTrees}
    <g>
      <path d="M236 752 C 270 690 312 640 356 606 C 400 640 440 690 470 752 Z" fill="var(--c-far2)"/>
      <path d="M300 752 C 316 706 336 668 356 630 C 350 674 344 714 342 752 Z" fill="var(--c-mid2)" opacity=".5"/>
      <rect x="344" y="546" width="24" height="62" fill="var(--c-light)"/>
      <rect x="360" y="546" width="8" height="62" fill="var(--c-stone2)" opacity=".45"/>
      <g stroke="var(--c-stone2)" stroke-width="2" opacity=".6"><path d="M350 552 V606 M356 552 V606 M362 552 V606"/></g>
      <rect x="342" y="548" width="28" height="6" fill="var(--c-stone2)"/>
      <rect x="340" y="538" width="32" height="10" fill="var(--c-stone2)"/>
      <rect x="345" y="530" width="22" height="8" fill="var(--c-light)"/>
      <ellipse class="lamp-glow" cx="356" cy="560" rx="30" ry="40" opacity=".4"/>
    </g>
    <g>
      <rect x="180" y="560" width="1240" height="14" fill="var(--c-accent)"/>
      <rect x="180" y="576" width="1240" height="4" fill="var(--c-accent2)" opacity=".6"/>
      <rect x="180" y="568" width="1240" height="5" fill="var(--c-accent2)" opacity=".8"/>
      <rect x="536" y="576" width="26" height="196" fill="var(--c-accent2)" opacity=".85"/>
      <rect x="1038" y="576" width="26" height="196" fill="var(--c-accent2)" opacity=".85"/>
      ${towers}
      <g fill="none" stroke="var(--c-accent)" stroke-width="7"><path d="M180 560 Q 370 474 560 386"/><path d="M560 386 Q 800 648 1040 386"/><path d="M1040 386 Q 1230 474 1420 560"/></g>
      <g fill="none" stroke="var(--c-accent2)" stroke-width="2" opacity=".75"><path d="M180 560 Q 370 474 560 386"/><path d="M560 386 Q 800 648 1040 386"/><path d="M1040 386 Q 1230 474 1420 560"/></g>
      <g fill="none" stroke="var(--c-accent2)" stroke-width="2.2" opacity=".8">${hangers}</g>
      <g fill="none" stroke="var(--c-accent2)" stroke-width="2" opacity=".55"><path d="${deckTruss}"/></g>
      <g fill="var(--c-stone2)"><rect x="536" y="750" width="48" height="22" rx="3"/><rect x="1016" y="750" width="48" height="22" rx="3"/></g>
      <g fill="var(--c-light)" opacity=".45"><rect x="536" y="750" width="48" height="4" rx="2"/><rect x="1016" y="750" width="48" height="4" rx="2"/></g>
      <g class="lights-layer" fill="#ffd98a">${bridgeLights}</g>
    </g>
    <g fill="var(--c-fog)" opacity=".18"><ellipse cx="760" cy="566" rx="520" ry="38"/><ellipse cx="240" cy="598" rx="300" ry="30"/><ellipse cx="1320" cy="616" rx="300" ry="34"/></g>
    <ellipse class="lamp-glow" cx="1210" cy="520" rx="140" ry="110" opacity=".5"/>
    <g>
      <path d="M1130 752 L1152 590 H1268 L1290 752 Z" fill="var(--c-stone2)"/>
      ${facade(1148, 600, 124, 140, { cols: 8, rows: 5, mx: 6, my: 6, gx: 6, gy: 6, lit: 0.45, seed: 811 })}
      <path d="M1140 752 L1196 362 L1210 326 L1224 362 L1280 752 Z" fill="var(--c-light)"/>
      <path d="M1210 326 L1224 362 L1280 752 H1228 Z" fill="var(--c-stone2)" opacity=".55"/>
      <g stroke="var(--c-stone2)" stroke-width="2" opacity=".55"><path d="M1158 690 H1262 M1170 630 H1250 M1182 570 H1238 M1192 510 H1228 M1200 450 H1220 M1205 400 H1215"/></g>
      <g class="lights-layer" fill="#ffd98a"><rect x="1190" y="590" width="6" height="9"/><rect x="1208" y="540" width="6" height="9"/><rect x="1196" y="640" width="6" height="9"/><rect x="1214" y="660" width="6" height="9"/><rect x="1186" y="690" width="6" height="9"/><rect x="1222" y="470" width="6" height="9"/></g>
    </g>
    <g fill="var(--c-fog)" opacity=".26"><ellipse cx="820" cy="744" rx="580" ry="16"/></g>
  </g>
  <g id="l-city-mid">
    ${roundTree(492, 762, 0.62)}
    ${roundTree(262, 756, 0.5)}
    ${roundTree(1048, 760, 0.56)}
    <rect x="236" y="742" width="316" height="22" fill="var(--c-ground2)"/>
    <path d="M236 742 H552" stroke="var(--c-light)" stroke-width="3" opacity=".5"/>
    <path d="M244 764 H548" stroke="var(--c-dark)" stroke-width="2.4" opacity=".35"/>
    ${cableCar}
    ${person(318, 764, 0.72)}
    ${person(482, 763, 0.66, "var(--c-accent3)")}
    ${houses}
    ${planter(528, 752, 0.7, "var(--c-stone2)", "var(--c-accent3)")}
    ${planter(1024, 752, 0.7, "var(--c-stone2)", "var(--c-accent2)")}
    <g fill="var(--c-fog)" opacity=".2"><ellipse cx="360" cy="742" rx="290" ry="18"/><ellipse cx="1230" cy="746" rx="270" ry="16"/></g>
  </g>
  <g id="l-city-near"></g>
  <g id="l-city-front">
    <defs>
      <linearGradient id="sanfrancisco-water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--c-water)"/><stop offset="1" stop-color="var(--c-water2)"/></linearGradient>
    </defs>
    <rect x="-40" y="760" width="1680" height="142" fill="url(#sanfrancisco-water)"/>
    <path d="M-40 764 H1640" stroke="var(--c-light)" stroke-width="3" opacity=".3"/>
    <g stroke="var(--c-light)" stroke-linecap="round" opacity=".25">
      <path d="M640 792 h54 M760 826 h66 M900 856 h70 M1330 806 h52 M1420 848 h60 M700 880 h48" stroke-width="3"/>
    </g>
    ${lampPost(470, 752, 0.8, { side: 1 })}
    ${lampPost(1090, 750, 0.8, { side: -1 })}
    ${sailboat(850, 838, 0.74)}
    ${sailboat(1290, 858, 0.56, { flip: true })}
    ${sailboat(1110, 826, 0.44, { flip: true })}
    <g transform="translate(742 856)">
      <ellipse cx="0" cy="0" rx="32" ry="10" fill="var(--c-stone2)"/>
      <path d="M-30 3 Q 0 13 30 3 Q 14 9 0 9 Q -14 9 -30 3 Z" fill="var(--c-dark)" opacity=".35"/>
      <g fill="var(--c-dark)"><ellipse cx="8" cy="-13" rx="17" ry="7.4"/><circle cx="-10" cy="-21" r="6.6"/><path d="M-15 -23 l-6 -5 l2 8 Z M-15 -19 l-6 0 l5 3 Z"/><path d="M23 -12 q 9 -9 13 -2 q -6 0 -8 5 Z"/></g>
      <circle cx="-12" cy="-22" r="1.3" fill="var(--c-light)"/>
    </g>
    <g transform="translate(560 860)">
      <g class="city-bob" style="--bob-dur:6s">
        <ellipse cx="0" cy="13" rx="76" ry="6" fill="var(--c-water2)" opacity=".45"/>
        <path d="M-72 -2 H72 L58 14 H-60 Z" fill="var(--c-light)"/>
        <path d="M-72 -2 H72 L68 4 H-70 Z" fill="var(--c-accent)"/>
        <rect x="-50" y="-24" width="98" height="22" rx="4" fill="var(--c-stone)"/>
        <rect x="-30" y="-36" width="56" height="14" rx="3" fill="var(--c-stone2)"/>
        <g class="win-lit"><rect x="-44" y="-19" width="13" height="10" rx="2"/><rect x="-27" y="-19" width="13" height="10" rx="2"/><rect x="-10" y="-19" width="13" height="10" rx="2"/><rect x="7" y="-19" width="13" height="10" rx="2"/><rect x="24" y="-19" width="13" height="10" rx="2"/></g>
        <rect x="36" y="-34" width="9" height="32" rx="2" fill="var(--c-stone2)"/>
        <path d="M-4 -36 V-52 M40 -34 V-54" stroke="var(--c-dark)" stroke-width="2.6"/>
        <path d="M-2 -52 L14 -47 L-2 -42 Z" fill="var(--c-accent)"/>
        <circle class="lamp" cx="-68" cy="-8" r="3.2"/>
      </g>
    </g>
    ${birdsFlock(420, 320, 1)}
    ${birdsFlock(1180, 240, 0.8)}
    <ellipse id="l-lake-reflection" cx="0" cy="838" rx="66" ry="106" fill="url(#l-glow-reflection)"/>
  </g>`;
}

function losAngelesArt() {
  const random = rng(1781);
  const letter = (ch, lx) => {
    const y = 548;
    const w = 26;
    const h = 42;
    const s = `fill="none" stroke="var(--c-light)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"`;
    if (ch === "H") return `<path d="M${lx} ${y} V${y + h} M${lx + w} ${y} V${y + h} M${lx} ${y + 21} H${lx + w}" ${s}/>`;
    if (ch === "O") return `<rect x="${lx}" y="${y}" width="${w}" height="${h}" rx="11" ${s}/>`;
    if (ch === "L") return `<path d="M${lx} ${y} V${y + h} H${lx + 22}" ${s}/>`;
    if (ch === "Y") return `<path d="M${lx} ${y} L${lx + 13} ${y + 20} L${lx + w} ${y} M${lx + 13} ${y + 20} V${y + h}" ${s}/>`;
    if (ch === "W") return `<path d="M${lx} ${y} V${y + h} L${lx + 13} ${y + 22} L${lx + w} ${y + h} V${y}" ${s}/>`;
    return `<path d="M${lx} ${y} V${y + h} H${lx + 12} Q${lx + w} ${y + h} ${lx + w} ${y + 21} Q${lx + w} ${y} ${lx + 12} ${y} Z" ${s}/>`;
  };
  const sign = "HOLLYWOOD".split("").map((ch, i) => letter(ch, 580 + i * 32)).join("");
  const signShadow = "HOLLYWOOD".split("").map((ch, i) => letter(ch, 580 + i * 32).replace(/stroke="var\(--c-light\)"/g, "stroke=\"var(--c-dark)\" opacity=\".25\"")).join("");
  let hillTrees = "";
  for (let i = 0; i < 34; i += 1) {
    const side = i % 2 === 0;
    const tx = side ? 20 + random() * 470 : 1330 + random() * 290;
    const ty = side ? 640 + random() * 44 : 668 + random() * 36;
    const tr = 7 + random() * 8;
    hillTrees += `<g><rect x="${n(tx - 1.6)}" y="${n(ty)}" width="3.2" height="9" fill="var(--c-dark)" opacity=".4"/><ellipse cx="${n(tx)}" cy="${n(ty - tr * 0.6)}" rx="${n(tr)}" ry="${n(tr * 0.8)}" fill="var(--c-hill2)"/><ellipse cx="${n(tx - tr * 0.3)}" cy="${n(ty - tr * 0.9)}" rx="${n(tr * 0.5)}" ry="${n(tr * 0.42)}" fill="var(--c-hill)" opacity=".75"/></g>`;
  }
  let hillHouses = "";
  for (let i = 0; i < 42; i += 1) {
    const hx = 450 + random() * 600;
    const hy = 694 + random() * 46;
    const hw = 22 + random() * 16;
    const hh = 16 + random() * 10;
    const fill = ["var(--c-light)", "var(--c-mid)", "var(--c-mid2)"][i % 3];
    hillHouses += `<g><rect x="${n(hx)}" y="${n(hy - hh)}" width="${n(hw)}" height="${n(hh)}" fill="${fill}"/><path d="M${n(hx - 2)} ${n(hy - hh + 1)} L${n(hx + hw / 2)} ${n(hy - hh - 8)} L${n(hx + hw + 2)} ${n(hy - hh + 1)} Z" fill="var(--c-roof)"/><rect class="win-lit" x="${n(hx + 4)}" y="${n(hy - hh + 5)}" width="6" height="6"/><rect x="${n(hx + hw - 11)}" y="${n(hy - hh + 5)}" width="6" height="6" fill="var(--c-glass)"/></g>`;
  }
  let paving = "";
  for (let i = 0; i < 36; i += 1) {
    paving += `<ellipse cx="${n(-20 + random() * 1680)}" cy="${n(806 + random() * 28)}" rx="${n(9 + random() * 13)}" ry="${n(2 + random() * 2)}" fill="var(--c-ground2)" opacity=".4"/>`;
  }
  let stars = "";
  for (let i = 0; i < 9; i += 1) {
    const sx = 588 + i * 78;
    const pts = [];
    for (let k = 0; k < 10; k += 1) {
      const a = -Math.PI / 2 + (k * Math.PI) / 5;
      const r = k % 2 === 0 ? 12.5 : 5.4;
      pts.push(`${n(sx + Math.cos(a) * r)},${n(814 + Math.sin(a) * r)}`);
    }
    stars += `<g><circle cx="${sx}" cy="814" r="16" fill="var(--c-roof)" opacity=".85"/><circle cx="${sx}" cy="814" r="16" fill="none" stroke="var(--c-accent3)" stroke-width="2.4"/><polygon points="${pts.join(" ")}" fill="var(--c-accent3)"/></g>`;
  }
  return `
  <g id="l-city-back">
    ${ridge([[-40, 640], [220, 612], [460, 628], [720, 646], [980, 652], [1240, 634], [1480, 616], [1640, 630]], 790, "var(--c-far)")}
    ${ridge([[-40, 676], [260, 652], [520, 666], [800, 678], [1080, 664], [1360, 672], [1640, 658]], 790, "var(--c-far2)", { opacity: 0.62 })}
    ${skyline({ x: -30, end: 430, base: 760, minW: 26, maxW: 50, minH: 34, maxH: 118, fills: ["var(--c-far2)", "var(--c-mid2)", "var(--c-mid)"], win: true, winX: 13, winY: 19, seed: 477 })}
    ${skyline({ x: 1430, end: 1660, base: 760, minW: 26, maxW: 48, minH: 36, maxH: 96, fills: ["var(--c-far2)", "var(--c-mid2)"], win: true, winX: 13, winY: 19, seed: 478 })}
  </g>
  <g id="l-city-far">
    ${hill([[-40, 660], [140, 614], [320, 596], [520, 602], [660, 594], [860, 598], [1040, 614], [1240, 634], [1440, 622], [1640, 636]], 800, "var(--c-hill)")}
    <path d="M-40 668 C 160 630 360 616 560 622 C 760 628 960 638 1160 650 C 1360 660 1500 656 1640 648 L1640 800 H-40 Z" fill="var(--c-hill2)" opacity=".38"/>
    <path d="M-40 640 C 130 614 280 606 430 616 M150 664 C 300 634 430 628 580 638 M1040 634 C 1200 646 1360 644 1640 626 M1140 664 C 1300 670 1450 664 1640 652" fill="none" stroke="var(--c-hill2)" stroke-width="3" opacity=".5"/>
    <path d="M40 676 C 130 652 190 642 262 628 C 320 616 360 612 420 600" fill="none" stroke="var(--c-stone)" stroke-width="5" opacity=".45" stroke-linecap="round"/>
    ${hillTrees}
    <g transform="translate(300 606)">
      <rect x="-52" y="-10" width="104" height="10" fill="var(--c-stone2)"/>
      <rect x="-44" y="-22" width="88" height="13" fill="var(--c-stone)"/>
      <rect x="-16" y="-34" width="32" height="13" fill="var(--c-stone)"/>
      <path d="M-18 -34 C -18 -50 -8 -58 0 -58 C 8 -58 18 -50 18 -34 Z" fill="var(--c-stone2)"/>
      <path d="M-22 -22 C -22 -34 -15 -40 -8 -40 C -1 -40 6 -34 6 -22 Z" fill="var(--c-stone2)"/>
      <path d="M26 -22 C 26 -32 31 -37 37 -37 C 43 -37 48 -32 48 -22 Z" fill="var(--c-stone2)"/>
      <rect x="-3" y="-62" width="6" height="5" fill="var(--c-stone2)"/>
      <g fill="var(--c-arch)"><rect x="-30" y="-18" width="6" height="9"/><rect x="-20" y="-18" width="6" height="9"/><rect x="16" y="-18" width="6" height="9"/><rect x="26" y="-18" width="6" height="9"/></g>
      <rect x="-44" y="-12" width="88" height="3" fill="var(--c-light)" opacity=".6"/>
      <ellipse class="lamp-glow" cx="0" cy="-24" rx="44" ry="22"/>
    </g>
    <ellipse cx="740" cy="586" rx="196" ry="42" fill="var(--c-mid2)" opacity=".34"/>
    <g transform="translate(3 4)">${signShadow}</g>
    <g>${sign}</g>
    <g fill="var(--c-dark)" opacity=".55"><rect x="586" y="588" width="4" height="16"/><rect x="700" y="590" width="4" height="18"/><rect x="806" y="589" width="4" height="17"/><rect x="880" y="590" width="4" height="18"/></g>
    ${birdsFlock(560, 360, 0.9)}
    ${skyline({ x: 956, end: 1128, base: 760, minW: 26, maxW: 46, minH: 96, maxH: 206, fills: ["var(--c-mid2)", "var(--c-mid)", "var(--c-far2)", "var(--c-accent3)"], win: true, winX: 13, winY: 19, seed: 471 })}
    <g>
      <ellipse class="lamp-glow" cx="1152" cy="460" rx="84" ry="110" opacity=".45"/>
      <rect x="1120" y="706" width="64" height="14" fill="var(--c-stone2)"/>
      <rect x="1124" y="720" width="56" height="40" fill="var(--c-stone)"/>
      <rect x="1124" y="720" width="12" height="40" fill="var(--c-light)" opacity=".4"/>
      ${arcade(1130, 728, 44, 30, 2, "var(--c-arch)", 0.62)}
      <g class="lights-layer">${arcade(1130, 728, 44, 30, 2, "#ffd98a", 0.62)}</g>
      <rect x="1130" y="486" width="44" height="236" rx="22" fill="var(--c-stone)"/>
      <rect x="1130" y="486" width="13" height="236" rx="6" fill="var(--c-light)" opacity=".35"/>
      <rect x="1162" y="486" width="12" height="236" rx="6" fill="var(--c-stone2)" opacity=".55"/>
      <g stroke="var(--c-stone2)" stroke-width="2.4" opacity=".55"><path d="M1130 520 H1174 M1130 548 H1174 M1130 576 H1174 M1130 604 H1174 M1130 632 H1174 M1130 660 H1174 M1130 688 H1174"/></g>
      <g class="lights-layer" fill="#ffd98a"><rect x="1146" y="534" width="7" height="8"/><rect x="1158" y="562" width="7" height="8"/><rect x="1144" y="594" width="7" height="8"/><rect x="1158" y="626" width="7" height="8"/><rect x="1146" y="660" width="7" height="8"/><rect x="1156" y="696" width="7" height="8"/><rect x="1148" y="506" width="7" height="8"/></g>
      <path d="M1136 490 Q1152 462 1168 490 Z" fill="var(--c-stone2)"/>
      <rect x="1144" y="452" width="16" height="26" fill="var(--c-stone)"/>
      <path d="M1140 454 L1152 422 L1164 454 Z" fill="var(--c-stone2)"/>
      <path d="M1152 422 V390" stroke="var(--c-dark)" stroke-width="3"/>
      <circle class="lamp" cx="1152" cy="386" r="4.4"/>
      <ellipse class="lamp-glow" cx="1152" cy="388" rx="28" ry="24"/>
    </g>
    ${skyline({ x: 1170, end: 1420, base: 760, minW: 26, maxW: 50, minH: 84, maxH: 184, fills: ["var(--c-mid)", "var(--c-accent3)", "var(--c-mid2)", "var(--c-far2)"], win: true, winX: 13, winY: 19, seed: 474 })}
    <g>
      <rect x="1004" y="652" width="6" height="110" fill="var(--c-dark)"/><rect x="1058" y="652" width="6" height="110" fill="var(--c-dark)"/>
      <rect x="988" y="622" width="92" height="60" rx="4" fill="var(--c-accent2)"/>
      <rect x="994" y="628" width="80" height="48" rx="2" fill="var(--c-light)"/>
      <path d="M1002 664 L1018 640 L1030 656 L1044 634 L1066 664 Z" fill="var(--c-accent3)"/>
      <circle cx="1058" cy="640" r="5" fill="var(--c-accent)"/>
      <rect x="994" y="668" width="80" height="8" fill="var(--c-accent)"/>
      <g class="lights-layer" fill="#ffd98a"><rect x="990" y="624" width="88" height="5" rx="2"/><rect x="990" y="677" width="88" height="4" rx="2"/></g>
    </g>
    <g fill="var(--c-dark)" opacity=".5"><rect x="1240" y="600" width="3" height="30"/><rect x="1300" y="620" width="3" height="24"/></g>
  </g>
  <g id="l-city-mid">
    ${hill([[-40, 726], [180, 700], [380, 692], [580, 700], [780, 710], [980, 720], [1180, 728], [1400, 722], [1640, 730]], 800, "var(--c-hill2)")}
    ${hillHouses}
    ${palm(600, 744, 0.46, { flip: true })}
    ${palm(924, 752, 0.42)}
    ${palm(1300, 746, 0.48)}
    ${ridge([[1280, 770], [1400, 716], [1500, 700], [1640, 708]], 800, "var(--c-hill)", { opacity: 0.55 })}
  </g>
  <g id="l-city-near"></g>
  <g id="l-city-front">
    <defs>
      <linearGradient id="losangeles-ground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--c-ground)"/><stop offset="1" stop-color="var(--c-ground2)"/></linearGradient>
    </defs>
    <rect x="-40" y="764" width="1680" height="140" fill="url(#losangeles-ground)"/>
    <path d="M-40 770 H1640" stroke="var(--c-light)" stroke-width="4" opacity=".3"/>
    ${paving}
    <g>${stars}</g>
    <rect x="-40" y="838" width="1680" height="66" fill="var(--c-ground2)" opacity=".55"/>
    <path d="M-40 838 H1640" stroke="var(--c-light)" stroke-width="4" opacity=".4"/>
    <g stroke="var(--c-light)" stroke-width="5" stroke-dasharray="44 36" opacity=".45"><path d="M-40 872 H1640"/></g>
    ${puddles([[770, 858, 44, 7], [1006, 828, 40, 6], [1180, 852, 38, 6], [610, 886, 46, 7]])}
    ${roundTree(84, 806, 0.8)}
    ${roundTree(228, 796, 0.64)}
    ${palm(512, 826, 0.68, { flip: true, lean: 0.2 })}
    ${palm(1196, 796, 0.54, { lean: 0.24 })}
    ${palm(1326, 806, 0.66, { lean: 0.1 })}
    ${palm(1436, 842, 0.8, { flip: true, lean: 0.22 })}
    ${palm(1546, 792, 0.6, { lean: 0.16 })}
    ${palm(1626, 830, 0.72, { flip: true, lean: 0.12 })}
    ${palm(1148, 834, 0.4)}
    ${palm(360, 876, 0.54, { flip: true, lean: 0.18 })}
    <g transform="translate(832 862)">
      <ellipse cx="0" cy="4" rx="86" ry="6" fill="var(--c-dark)" opacity=".22"/>
      <path d="M-84 0 C-86 -14 -72 -22 -50 -24 L-30 -40 C-10 -46 30 -46 48 -38 L68 -24 C82 -22 88 -12 86 0 Z" fill="var(--c-accent)"/>
      <path d="M-46 -24 L-28 -38 C-12 -42 14 -42 30 -36 L22 -24 Z" fill="var(--c-glass)"/>
      <path d="M-84 -4 H86" stroke="var(--c-light)" stroke-width="3" opacity=".6"/>
      <rect x="-90" y="-8" width="10" height="8" rx="3" fill="var(--c-light)"/>
      <rect x="80" y="-8" width="10" height="8" rx="3" fill="var(--c-light)"/>
      <circle cx="-52" cy="2" r="13" fill="var(--c-dark)"/><circle cx="-52" cy="2" r="6" fill="var(--c-light)"/>
      <circle cx="52" cy="2" r="13" fill="var(--c-dark)"/><circle cx="52" cy="2" r="6" fill="var(--c-light)"/>
      <circle class="lamp" cx="84" cy="-10" r="4"/>
      <circle cx="-10" cy="-34" r="6" fill="var(--c-dark)"/>
    </g>
    ${car(1196, 886, 0.8, "var(--c-accent3)", { taxi: true, flip: true })}
    ${car(470, 888, 0.76, "var(--c-accent2)")}
    ${car(1486, 890, 0.68, "var(--c-stone)", { flip: true })}
    ${car(212, 890, 0.72, "var(--c-accent3)", { flip: true })}
    ${car(1012, 892, 0.64, "var(--c-stone)", { taxi: true })}
    ${bike(700, 826, 0.76, "var(--c-dark)")}
    ${person(744, 828, 0.66)}
    ${lampPost(700, 842, 1.08, { side: 1 })}
    ${lampPost(1240, 840, 1.08, { side: -1 })}
    ${person(970, 856, 0.9)}
    ${person(1010, 860, 0.76)}
    ${person(1120, 834, 0.82)}
    ${person(646, 828, 0.74)}
    ${person(684, 830, 0.62)}
    ${person(1390, 822, 0.7)}
    ${bench(588, 806, 0.8, "var(--c-roof)")}
    ${planter(1348, 808, 0.8, "var(--c-stone2)", "var(--c-accent)")}
  </g>`;
}

function chicagoArt() {
  const random = rng(1833);
  let willis = "";
  const tiers = [[858, 84, 470, 292], [870, 60, 408, 64], [878, 44, 372, 38]];
  for (const [tx, tw, ty, th] of tiers) {
    willis += `<rect x="${tx}" y="${ty}" width="${tw}" height="${th}" fill="var(--c-steel)"/>`;
    willis += `<rect x="${tx}" y="${ty}" width="${n(tw * 0.3)}" height="${th}" fill="var(--c-steel2)" opacity=".75"/>`;
    willis += `<rect x="${tx}" y="${ty}" width="${tw}" height="4" fill="var(--c-light)" opacity=".35"/>`;
    willis += facade(tx + 3, ty + 5, tw - 6, th - 8, { cols: Math.max(2, Math.floor(tw / 15)), rows: Math.max(3, Math.floor(th / 22)), mx: 4, my: 5, gx: 4, gy: 6, lit: 0.55, seed: tx });
    willis += `<g class="lights-layer">${facade(tx + 3, ty + 5, tw - 6, th - 8, { cols: Math.max(2, Math.floor(tw / 15)), rows: Math.max(3, Math.floor(th / 22)), mx: 4, my: 5, gx: 4, gy: 6, lit: 0.8, seed: tx + 3 })}</g>`;
  }
  willis += `<path d="M880 372 V262 M896 372 V240 M920 372 V262 M904 372 V252" stroke="var(--c-steel2)" stroke-width="4"/><circle class="lamp" cx="896" cy="242" r="3"/><circle class="lamp" cx="880" cy="264" r="3"/><circle class="lamp" cx="920" cy="264" r="3"/>`;
  willis += `<g stroke="var(--c-light)" stroke-width="2" opacity=".22"><path d="M858 500 H942 M858 532 H942 M858 564 H942 M858 596 H942 M858 628 H942 M858 660 H942 M858 692 H942 M858 724 H942"/></g>`;
  willis += `<g fill="var(--c-steel2)"><rect x="852" y="464" width="96" height="7" rx="1"/><rect x="864" y="402" width="72" height="7" rx="1"/><rect x="874" y="366" width="52" height="7" rx="1"/></g>`;
  willis += `<g fill="var(--c-light)" opacity=".4"><rect x="859" y="472" width="4" height="288"/><rect x="933" y="472" width="4" height="288"/></g>`;
  willis += `<g class="lights-layer" fill="#ffd98a"><rect x="858" y="468" width="7" height="10"/><rect x="884" y="600" width="7" height="10"/><rect x="912" y="690" width="7" height="10"/><rect x="868" y="404" width="6" height="9"/><rect x="900" y="404" width="6" height="9"/></g>`;
  let hancock = `<path d="M1146 760 L1158 372 H1190 L1202 760 Z" fill="var(--c-steel)"/>`;
  hancock += `<path d="M1146 760 L1158 372 H1168 L1160 760 Z" fill="var(--c-steel2)" opacity=".8"/>`;
  hancock += `<g stroke="var(--c-light)" stroke-width="2.4" opacity=".35"><path d="M1152 700 L1198 590 M1198 700 L1152 590 M1150 560 L1198 450 M1198 560 L1150 450 M1156 430 L1194 372 M1194 430 L1156 372"/></g>`;
  hancock += facade(1160, 446, 32, 304, { cols: 2, rows: 11, mx: 4, my: 5, gx: 4, gy: 7, lit: 0.5, seed: 621 });
  hancock += `<g class="lights-layer">${facade(1160, 446, 32, 304, { cols: 2, rows: 11, mx: 4, my: 5, gx: 4, gy: 7, lit: 0.8, seed: 622 })}</g>`;
  hancock += `<path d="M1164 376 V300 M1184 376 V300" stroke="var(--c-steel2)" stroke-width="3.4"/><circle class="lamp" cx="1164" cy="298" r="3"/><circle class="lamp" cx="1184" cy="298" r="3"/>`;
  let marina = "";
  for (const cx of [678, 728]) {
    marina += `<rect x="${cx - 19}" y="596" width="38" height="166" rx="17" fill="var(--c-stone)"/>`;
    marina += `<rect x="${cx - 19}" y="596" width="12" height="166" rx="6" fill="var(--c-light)" opacity=".3"/>`;
    for (let i = 0; i < 10; i += 1) marina += `<path d="M${cx - 19} ${612 + i * 15} H${cx + 19}" stroke="var(--c-dark)" stroke-width="3" opacity=".4"/>`;
    for (let i = 0; i < 9; i += 1) marina += `<circle class="win-lit" cx="${cx - 9 + (i % 2) * 18}" cy="${620 + i * 15}" r="3.2"/>`;
  }
  let streaks = "";
  const streakSeed = rng(733);
  for (let i = 0; i < 13; i += 1) streaks += `<rect x="${n(650 + i * 48 + streakSeed() * 10)}" y="768" width="${n(3 + streakSeed() * 3)}" height="${n(20 + streakSeed() * 42)}" rx="2"/>`;
  let wheelSpokes = "";
  let wheelGonds = "";
  for (let i = 0; i < 14; i += 1) {
    const a = (i / 14) * Math.PI * 2;
    wheelSpokes += `M1400 474 L${n(1400 + Math.cos(a) * 70)} ${n(474 + Math.sin(a) * 70)} `;
    if (i % 2 === 0) {
      const gx = 1400 + Math.cos(a) * 74;
      const gy = 474 + Math.sin(a) * 74;
      wheelGonds += `<g transform="translate(${n(gx)} ${n(gy)})"><rect x="-8" y="-2" width="16" height="13" rx="4" fill="${i % 4 === 0 ? "var(--c-accent)" : "var(--c-accent3)"}"/><rect x="-5" y="1" width="10" height="7" rx="1.6" class="${i % 4 === 0 ? "win-lit" : "win-glass"}"/></g>`;
    }
  }
  return `
  <g id="l-city-back">
    ${ridge([[-40, 672], [220, 656], [480, 666], [740, 686], [1000, 696], [1260, 684], [1480, 668], [1640, 676]], 790, "var(--c-far2)", { opacity: 0.4 })}
    ${skyline({ x: -30, end: 420, base: 762, minW: 30, maxW: 58, minH: 26, maxH: 100, fills: ["var(--c-far)", "var(--c-far2)"], win: true, winX: 14, winY: 20, seed: 611 })}
  </g>
  <g id="l-city-far">
    ${skyline({ x: 420, end: 640, base: 762, minW: 26, maxW: 50, minH: 110, maxH: 250, fills: ["var(--c-mid2)", "var(--c-far2)", "var(--c-steel2)", "var(--c-stone2)"], win: true, lit: 0.5, winX: 13, winY: 19, antenna: true, antennaChance: 0.3, roofVar: "var(--c-steel2)", roofChance: 0.45, seed: 612 })}
    ${marina}
    ${skyline({ x: 760, end: 854, base: 762, minW: 24, maxW: 42, minH: 120, maxH: 260, fills: ["var(--c-mid)", "var(--c-mid2)", "var(--c-steel2)"], win: true, lit: 0.5, winX: 13, winY: 19, antenna: true, seed: 613 })}
    ${willis}
    ${skyline({ x: 946, end: 1142, base: 762, minW: 24, maxW: 44, minH: 120, maxH: 280, fills: ["var(--c-mid2)", "var(--c-steel2)", "var(--c-mid)", "var(--c-far2)"], win: true, lit: 0.5, winX: 13, winY: 19, antenna: true, antennaChance: 0.34, roofVar: "var(--c-steel2)", seed: 614 })}
    ${hancock}
    ${skyline({ x: 1206, end: 1640, base: 762, minW: 28, maxW: 54, minH: 70, maxH: 190, fills: ["var(--c-mid)", "var(--c-far2)", "var(--c-mid2)", "var(--c-steel2)", "var(--c-stone2)"], win: true, lit: 0.5, winX: 13, winY: 19, antenna: true, antennaChance: 0.3, roofVar: "var(--c-steel2)", roofChance: 0.4, seed: 615 })}
    <g>
      <path d="M1400 474 L1352 758 M1400 474 L1448 758" stroke="var(--c-steel2)" stroke-width="7" stroke-linecap="round"/>
      <circle cx="1400" cy="474" r="70" fill="none" stroke="var(--c-accent3)" stroke-width="5"/>
      <circle cx="1400" cy="474" r="60" fill="none" stroke="var(--c-accent3)" stroke-width="2" opacity=".7"/>
      <path d="${wheelSpokes}" stroke="var(--c-accent3)" stroke-width="2" opacity=".85"/>
      <circle cx="1400" cy="474" r="8" fill="var(--c-dark)"/>
      ${wheelGonds}
    </g>
  </g>
  <g id="l-city-mid">
    <rect x="-40" y="748" width="1680" height="18" fill="var(--c-ground2)"/>
    <path d="M-40 749 H1640" stroke="var(--c-light)" stroke-width="3" opacity=".45"/>
    <g stroke="var(--c-light)" stroke-width="2" opacity=".35"><path d="M-40 756 H1640"/></g>
    <g stroke="var(--c-stone)" stroke-width="2.4" opacity=".7"><path d="M-40 736 H1640 M-40 742 H1640"/></g>
    <g stroke="var(--c-stone2)" stroke-width="3"><path d="M-30 736 V746 M40 736 V746 M110 736 V746 M180 736 V746 M250 736 V746 M320 736 V746 M390 736 V746 M460 736 V746 M530 736 V746 M600 736 V746 M670 736 V746 M740 736 V746 M810 736 V746 M880 736 V746 M950 736 V746 M1020 736 V746 M1090 736 V746 M1160 736 V746 M1230 736 V746 M1300 736 V746 M1370 736 V746 M1440 736 V746 M1510 736 V746 M1580 736 V746"/></g>
    ${roundTree(470, 752, 0.44)}
    ${roundTree(506, 762, 0.5)}
    ${roundTree(1250, 752, 0.4)}
    ${roundTree(1276, 760, 0.52)}
    ${roundTree(1546, 764, 0.6)}
    ${roundTree(1602, 752, 0.42)}
    ${lampPost(790, 754, 0.8, { side: 1 })}
    ${lampPost(1090, 754, 0.8, { side: -1 })}
    ${lampPost(560, 752, 0.7, { side: 1 })}
    ${lampPost(1350, 752, 0.7, { side: -1 })}
    ${bench(1178, 754, 0.7, "var(--c-stone2)")}
    ${planter(960, 754, 0.74, "var(--c-stone2)", "var(--c-accent)")}
    ${person(1010, 754, 0.64)}
    ${person(1040, 754, 0.56)}
    ${person(1210, 754, 0.6)}
    ${person(620, 754, 0.62)}
    <g id="l-city-snow">
      <rect x="-40" y="746" width="1680" height="8" rx="3" fill="var(--snow)" opacity=".85"/>
      <path d="M858 470 H942 M870 406 H930 M878 370 H922" stroke="var(--snow)" stroke-width="4" stroke-linecap="round"/>
      <path d="M1150 374 H1198" stroke="var(--snow)" stroke-width="5" stroke-linecap="round"/>
      <path d="M1354 756 L1400 478 L1446 756" fill="none" stroke="var(--snow)" stroke-width="4" opacity=".5"/>
    </g>
  </g>
  <g id="l-city-near"></g>
  <g id="l-city-front">
    <defs>
      <linearGradient id="chicago-water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--c-water)"/><stop offset="1" stop-color="var(--c-water2)"/></linearGradient>
    </defs>
    <g>
      <rect x="1334" y="742" width="176" height="28" fill="var(--c-stone)"/>
      <rect x="1334" y="742" width="176" height="5" fill="var(--c-light)" opacity=".65"/>
      <path d="M1334 746 H1510" stroke="var(--c-stone2)" stroke-width="3"/>
      <ellipse cx="1420" cy="768" rx="54" ry="7" fill="var(--c-dark)" opacity=".22"/>
      <path d="M1366 744 C 1354 712 1378 676 1420 676 C 1464 676 1488 708 1476 740 C 1470 756 1446 748 1420 748 C 1396 748 1376 758 1366 744 Z" fill="var(--c-stone)"/>
      <path d="M1460 740 C 1476 712 1464 684 1430 678 C 1452 692 1460 718 1450 742 Z" fill="var(--c-glass)" opacity=".75"/>
      <path d="M1378 730 C 1370 706 1392 684 1420 682" fill="none" stroke="var(--c-light)" stroke-width="6" opacity=".85" stroke-linecap="round"/>
      <path d="M1392 746 C 1404 724 1440 724 1452 746 C 1440 736 1406 736 1392 746 Z" fill="var(--c-dark)" opacity=".55"/>
      <ellipse cx="1404" cy="696" rx="10" ry="5.4" fill="var(--c-light)" opacity=".85" transform="rotate(-24 1404 696)"/>
      <path d="M1482 758 V734" stroke="var(--c-dark)" stroke-width="2.4"/><ellipse class="lamp-glow" cx="1482" cy="732" rx="22" ry="20"/>
      <circle class="lamp" cx="1482" cy="732" r="4"/>
      <g><ellipse cx="1330" cy="768" rx="22" ry="4" fill="var(--c-dark)" opacity=".2"/><path d="M1318 766 L1322 744 L1338 744 L1342 766 Z" fill="var(--c-stone2)"/><circle cx="1330" cy="732" r="18" class="foliage-2"/><circle cx="1320" cy="740" r="12" class="foliage-3"/><circle cx="1339" cy="740" r="11" class="foliage-1"/></g>
    </g>
    <rect x="-40" y="766" width="1680" height="136" fill="url(#chicago-water)"/>
    <path d="M-40 770 H1640" stroke="var(--c-light)" stroke-width="3" opacity=".3"/>
    <g class="lights-layer" fill="#ffd98a" opacity=".8">${streaks}</g>
    <g stroke="var(--c-light)" stroke-linecap="round" opacity=".24">
      <path d="M700 806 h50 M800 838 h64 M920 870 h58 M1280 812 h56 M1400 852 h62 M1500 822 h44" stroke-width="3"/>
    </g>
    <g fill="none" stroke="var(--c-light)" stroke-width="3" stroke-linecap="round" opacity=".26">
      <path d="M60 832 q 26 -8 52 0 t 52 0 M420 884 q 26 -8 52 0 t 52 0 M1140 794 q 26 -8 52 0 t 52 0 M620 858 q 22 -7 44 0 t 44 0 M1510 884 q 22 -7 44 0 t 44 0"/>
    </g>
    <g>
      <rect x="-40" y="792" width="392" height="11" fill="var(--c-steel2)"/>
      <path d="M-40 792 H352" stroke="var(--c-light)" stroke-width="2.6" opacity=".45"/>
      <g stroke="var(--c-steel2)" stroke-width="4.4"><path d="M20 792 V774 M90 792 V774 M160 792 V774 M230 792 V774 M300 792 V774"/></g>
      <path d="M-40 775 H340" stroke="var(--c-steel2)" stroke-width="5"/>
      <path d="M-40 782 H340" stroke="var(--c-steel2)" stroke-width="2.4" opacity=".85"/>
      <path d="M2 775 L20 792 M20 775 L2 792 M72 775 L90 792 M90 775 L72 792 M142 775 L160 792 M160 775 L142 792 M212 775 L230 792 M230 775 L212 792 M282 775 L300 792 M300 775 L282 792 M352 775 L370 792 M370 775 L352 792" stroke="var(--c-steel2)" stroke-width="3" opacity=".85"/>
      <g><rect x="318" y="760" width="24" height="82" fill="var(--c-stone2)"/><rect x="318" y="760" width="7" height="82" fill="var(--c-light)" opacity=".35"/><path d="M312 760 L330 736 L348 760 Z" fill="var(--c-accent3)"/><rect class="win-lit" x="324" y="774" width="12" height="15" rx="2"/><rect x="322" y="798" width="16" height="44" fill="var(--c-dark)" opacity=".5"/><circle class="lamp" cx="330" cy="756" r="3.4"/></g>
      <path d="M-40 810 q 40 7 80 0 t 80 0 t 80 0 t 80 0 t 80 0" fill="none" stroke="var(--c-light)" stroke-width="2.8" opacity=".35"/>
      <g class="lights-layer" fill="#ffd98a"><circle cx="60" cy="771" r="2.8"/><circle cx="160" cy="771" r="2.8"/><circle cx="260" cy="771" r="2.8"/><circle cx="330" cy="754" r="3.6"/></g>
    </g>
    ${sailboat(840, 842, 0.72)}
    ${sailboat(1330, 862, 0.54, { flip: true })}
    <g transform="translate(1010 856)">
      <g class="city-bob" style="--bob-dur:6.8s">
        <ellipse cx="0" cy="14" rx="118" ry="7" fill="var(--c-water2)" opacity=".45"/>
        <path d="M-112 -2 H110 L94 14 H-96 Z" fill="var(--c-light)"/>
        <path d="M-112 -2 H110 L106 5 H-110 Z" fill="var(--c-accent3)"/>
        <rect x="-78" y="-26" width="150" height="24" rx="4" fill="var(--c-stone)"/>
        <g class="win-glass"><rect x="-70" y="-21" width="14" height="12" rx="2"/><rect x="-52" y="-21" width="14" height="12" rx="2"/><rect x="-34" y="-21" width="14" height="12" rx="2"/><rect x="-16" y="-21" width="14" height="12" rx="2"/><rect x="2" y="-21" width="14" height="12" rx="2"/><rect x="20" y="-21" width="14" height="12" rx="2"/><rect x="38" y="-21" width="14" height="12" rx="2"/><rect x="56" y="-21" width="12" height="12" rx="2"/></g>
        <g class="win-lit"><rect x="-70" y="-21" width="14" height="12" rx="2"/><rect x="-52" y="-21" width="14" height="12" rx="2"/><rect x="-34" y="-21" width="14" height="12" rx="2"/><rect x="-16" y="-21" width="14" height="12" rx="2"/><rect x="2" y="-21" width="14" height="12" rx="2"/><rect x="20" y="-21" width="14" height="12" rx="2"/><rect x="38" y="-21" width="14" height="12" rx="2"/><rect x="56" y="-21" width="12" height="12" rx="2"/></g>
        <rect x="-62" y="-40" width="112" height="14" rx="4" fill="var(--c-accent2)"/>
        <path d="M-62 -33 H50" stroke="var(--c-light)" stroke-width="2" opacity=".5"/>
        <rect x="48" y="-36" width="10" height="34" rx="2" fill="var(--c-stone2)"/>
        <path d="M56 -40 V-60" stroke="var(--c-dark)" stroke-width="3"/>
        <path d="M58 -60 L82 -54 L58 -48 Z" fill="var(--c-accent)"/>
        <circle class="lamp" cx="-104" cy="-8" r="3.2"/>
      </g>
    </g>
    ${birdsFlock(520, 310, 1)}
    ${birdsFlock(1300, 250, 0.8)}
    <ellipse id="l-lake-reflection" cx="0" cy="838" rx="68" ry="108" fill="url(#l-glow-reflection)"/>
  </g>`;
}

function miamiArt() {
  const random = rng(1926);
  const fills = ["var(--c-h1)", "var(--c-h2)", "var(--c-h3)", "var(--c-h4)", "var(--c-h5)", "var(--c-h6)"];
  const neons = ["var(--c-neon)", "var(--c-neon2)"];
  let row = "";
  let hx = 438;
  let hi = 0;
  while (hx < 1470) {
    const hw = 86 + random() * 30;
    const tall = hi % 3 === 1;
    const hh = (tall ? 162 : 130) + random() * 28;
    const top = 748 - hh;
    const fill = fills[hi % fills.length];
    const neon = neons[hi % neons.length];
    row += `<rect x="${n(hx + hw * 0.12)}" y="${n(top - (tall ? 54 : 42))}" width="${n(hw * 0.76)}" height="${tall ? 22 : 16}" rx="5" fill="${fill}" opacity=".85"/>`;
    row += `<rect x="${n(hx + hw * 0.12)}" y="${n(top - (tall ? 54 : 42))}" width="${n(hw * 0.76)}" height="4" rx="2" fill="var(--c-trim)" opacity=".8"/>`;
    row += `<rect x="${n(hx)}" y="${n(top)}" width="${n(hw)}" height="${n(hh)}" rx="10" fill="${fill}"/>`;
    row += `<rect x="${n(hx)}" y="${n(top)}" width="${n(hw * 0.16)}" height="${n(hh)}" rx="10" fill="var(--c-light)" opacity=".3"/>`;
    row += `<rect x="${n(hx + hw * 0.84)}" y="${n(top)}" width="${n(hw * 0.16)}" height="${n(hh)}" rx="8" fill="var(--c-dark)" opacity=".1"/>`;
    row += `<rect x="${n(hx - 3)}" y="${n(top - 4)}" width="${n(hw + 6)}" height="8" rx="4" fill="${fill}"/>`;
    row += `<rect x="${n(hx)}` + `" y="${n(top - 8)}" width="${n(hw)}" height="4" rx="2" fill="var(--c-trim)" opacity=".85"/>`;
    row += `<rect x="${n(hx + hw * 0.28)}" y="${n(top - (tall ? 34 : 22))}" width="${n(hw * 0.44)}" height="${tall ? 32 : 20}" rx="6" fill="${fill}"/>`;
    row += `<rect x="${n(hx + hw * 0.28)}" y="${n(top - (tall ? 34 : 22))}" width="${n(hw * 0.44)}" height="5" rx="2" fill="var(--c-trim)" opacity=".85"/>`;
    row += `<rect class="neon" x="${n(hx + hw * 0.34)}" y="${n(top - (tall ? 26 : 15))}" width="${n(hw * 0.32)}" height="6" rx="3" fill="${neon}"/>`;
    if (tall) row += `<path d="M${n(hx + hw * 0.5)} ${n(top - 34)} V${n(top - 58)}" stroke="var(--c-trim)" stroke-width="3"/><circle class="lamp" cx="${n(hx + hw * 0.5)}" cy="${n(top - 60)}" r="3.6"/><ellipse class="lamp-glow" cx="${n(hx + hw * 0.5)}" cy="${n(top - 60)}" rx="22" ry="20"/>`;
    row += `<rect class="neon" x="${n(hx + 9)}" y="${n(top + 12)}" width="${n(hw - 18)}" height="4.4" rx="2.2" fill="${neon}"/>`;
    row += `<rect x="${n(hx + 7)}" y="${n(top + 22)}" width="${n(hw - 14)}" height="3" rx="1.5" fill="var(--c-trim)" opacity=".7"/>`;
    row += facade(hx + 9, top + 30, hw - 18, hh - 66, { cols: Math.max(3, Math.floor(hw / 23)), rows: Math.max(2, Math.floor((hh - 66) / 26)), mx: 5, my: 5, gx: 6, gy: 8, lit: 0.6, seed: 520 + hi });
    row += `<rect x="${n(hx + 8)}" y="714" width="${n(hw - 16)}" height="6" rx="3" fill="var(--c-trim)" opacity=".8"/>`;
    row += `<rect x="${n(hx + 10)}" y="726" width="${n(hw * 0.34)}" height="22" rx="4" fill="var(--c-arch)"/>`;
    row += `<rect class="win-lit" x="${n(hx + 12)}" y="728" width="${n(hw * 0.34 - 4)}" height="18" rx="3"/>`;
    row += `<rect x="${n(hx + hw * 0.56)}" y="726" width="${n(hw * 0.34)}" height="22" rx="4" fill="var(--c-arch)"/>`;
    row += `<rect class="win-lit" x="${n(hx + hw * 0.56 + 2)}" y="728" width="${n(hw * 0.34 - 4)}" height="18" rx="3"/>`;
    row += `<rect x="${n(hx + hw * 0.5 - 3)}" y="${n(top + 30)}" width="6" height="${n(hh - 64)}" fill="${neon}" opacity=".45" class="neon"/>`;
    row += `<path d="M${n(hx + 8)} ${n(top + 4)} v${n(hh * 0.34)}" stroke="var(--c-trim)" stroke-width="4" opacity=".55" stroke-linecap="round"/>`;
    row += `<path d="M${n(hx - 2)} ${n(top + 9)} h${n(hw + 4)}" stroke="var(--c-trim)" stroke-width="2" opacity=".45"/>`;
    row += `<circle cx="${n(hx + hw * 0.5)}" cy="${n(top + 17)}" r="4.8" fill="var(--c-trim)" opacity=".9"/><circle cx="${n(hx + hw * 0.5)}" cy="${n(top + 17)}" r="2.4" fill="${neon}" class="neon"/>`;
    row += `<rect class="neon" x="${n(hx + 5)}" y="${n(top + 42)}" width="5.4" height="${n(hh * 0.3)}" rx="2.6" fill="${neon}" opacity=".85"/>`;
    row += `<g class="win-glass"><rect x="${n(hx + hw * 0.18)}" y="${n(top + 34)}" width="${n(hw * 0.24)}" height="${n(hh - 72)}" rx="3"/><rect x="${n(hx + hw * 0.58)}" y="${n(top + 34)}" width="${n(hw * 0.24)}" height="${n(hh - 72)}" rx="3"/></g>`;
    row += `<path d="M${n(hx + 14)} ${n(top + 10)} l-12 16 M${n(hx + 26)} ${n(top + 10)} l-12 16" stroke="var(--c-trim)" stroke-width="2.4" opacity=".5"/>`;
    if (tall) row += `<path d="M${n(hx + hw * 0.2)} ${n(top - 4)} v-12 M${n(hx + hw * 0.8)} ${n(top - 4)} v-12" stroke="var(--c-trim)" stroke-width="3"/>`;
    hx += hw + 8;
    hi += 1;
  }
  let surfers = "";
  for (const [sx, sy, sc, col] of [[676, 868, 0.9, "var(--c-accent2)"], [1028, 878, 0.78, "var(--c-accent3)"], [1436, 862, 0.86, "var(--c-accent)"]]) {
    surfers += `<g transform="translate(${sx} ${sy}) scale(${sc})"><ellipse cx="0" cy="0" rx="30" ry="5.4" fill="var(--c-light)" transform="rotate(-8)"/><path d="M-2 -2 L-6 -20 L-1 -34 L8 -32 L10 -18 L8 -2 Z" fill="${col}"/><circle cx="2" cy="-42" r="6" fill="var(--c-dark)"/><path d="M8 -30 L26 -38" stroke="${col}" stroke-width="5" stroke-linecap="round"/><path d="M-24 8 q 16 6 34 2 M18 12 q 18 4 34 0" fill="none" stroke="var(--c-light)" stroke-width="3" stroke-linecap="round" opacity=".6"/></g>`;
  }
  let beachLife = "";
  for (const [tx, ty, col, rot] of [[806, 776, "var(--c-h1)", -6], [884, 774, "var(--c-neon2)", 5], [962, 778, "var(--c-h3)", -3], [1424, 770, "var(--c-h4)", 4]]) {
    beachLife += `<g transform="translate(${tx} ${ty}) rotate(${rot})"><rect x="-20" y="-4" width="40" height="8" rx="3" fill="${col}"/><rect x="-20" y="-4" width="40" height="3" rx="1.5" fill="var(--c-trim)" opacity=".7"/><rect x="-8" y="-2" width="16" height="4" rx="2" fill="var(--c-light)" opacity=".55"/></g>`;
  }
  for (const [ux, uy, col] of [[764, 780, "var(--c-accent)"], [920, 782, "var(--c-accent2)"], [1372, 776, "var(--c-accent3)"]]) {
    beachLife += `<g transform="translate(${ux} ${uy})"><path d="M0 2 V-34" stroke="var(--c-dark)" stroke-width="2.4"/><path d="M-24 -32 Q 0 -48 24 -32 Q 12 -28 0 -32 Q -12 -28 -24 -32 Z" fill="${col}"/><path d="M-8 -33 Q 0 -46 8 -33 Q 0 -29 -8 -33 Z" fill="var(--c-trim)"/></g>`;
  }
  let sparkle = "";
  for (let i = 0; i < 12; i += 1) sparkle += `<path d="M${n(760 + random() * 680)} ${n(824 + random() * 60)} h${n(30 + random() * 40)}" stroke="var(--c-light)" stroke-width="3" stroke-linecap="round" opacity=".32"/>`;
  let foam = "";
  for (let i = 0; i < 8; i += 1) foam += `<path d="M${n(480 + i * 150)} ${n(810 + (i % 2) * 6)} q 18 -8 36 0 q 18 8 36 0 q 18 -8 36 0" fill="none" stroke="var(--c-light)" stroke-width="4" stroke-linecap="round" opacity=".6"/>`;
  return `
  <g id="l-city-back">
    ${ridge([[-40, 660], [240, 640], [500, 652], [760, 668], [1020, 672], [1280, 656], [1500, 644], [1640, 654]], 780, "var(--c-far)")}
    ${skyline({ x: 420, end: 760, base: 748, minW: 30, maxW: 56, minH: 50, maxH: 150, fills: ["var(--c-far2)", "var(--c-mid)", "var(--c-glass)", "var(--c-far)"], win: true, winX: 15, winY: 21, seed: 531 })}
    ${skyline({ x: 980, end: 1640, base: 748, minW: 30, maxW: 60, minH: 60, maxH: 190, fills: ["var(--c-mid)", "var(--c-far2)", "var(--c-glass)"], win: true, winX: 15, winY: 21, seed: 532 })}
    <g>
      <path d="M420 748 V560 H470 V748 Z M476 748 V520 H520 V748 Z" fill="var(--c-glass)"/>
      <path d="M420 748 V560 H430 V748 Z M476 748 V520 H486 V748 Z" fill="var(--c-light)" opacity=".35"/>
      ${facade(430, 568, 34, 174, { cols: 3, rows: 7, mx: 4, my: 5, gx: 4, gy: 7, lit: 0.5, seed: 533 })}
      ${facade(486, 528, 28, 214, { cols: 2, rows: 8, mx: 4, my: 5, gx: 4, gy: 8, lit: 0.5, seed: 534 })}
      <g class="lights-layer">${facade(430, 568, 34, 174, { cols: 3, rows: 7, mx: 4, my: 5, gx: 4, gy: 7, lit: 0.8, seed: 535 })}${facade(486, 528, 28, 214, { cols: 2, rows: 8, mx: 4, my: 5, gx: 4, gy: 8, lit: 0.8, seed: 536 })}</g>
      <rect x="420" y="556" width="50" height="6" fill="var(--c-trim)"/>
      <rect x="476" y="516" width="44" height="6" fill="var(--c-trim)"/>
    </g>
  </g>
  <g id="l-city-far">
    ${row}
  </g>
  <g id="l-city-mid"></g>
  <g id="l-city-near"></g>
  <g id="l-city-front">
    <defs>
      <linearGradient id="miami-water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--c-water)"/><stop offset="1" stop-color="var(--c-water2)"/></linearGradient>
      <linearGradient id="miami-sand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--c-sand)"/><stop offset="1" stop-color="var(--c-sand2)"/></linearGradient>
    </defs>
    <rect x="-40" y="780" width="1680" height="124" fill="url(#miami-water)"/>
    <path d="M-40 812 Q 200 802 420 814 T 860 812 T 1300 816 T 1640 810" fill="none" stroke="var(--c-water2)" stroke-width="5" opacity=".4"/>
    <path d="M-40 852 Q 240 846 480 856 T 980 854 T 1440 856 T 1640 850" fill="none" stroke="var(--c-water2)" stroke-width="6" opacity=".34"/>
    ${sparkle}
    <g>${foam}</g>
    <path d="M-40 746 H1640 V784 C 1420 794 1200 780 980 788 C 740 796 520 780 300 790 C 180 794 60 788 -40 790 Z" fill="url(#miami-sand)"/>
    <path d="M-40 748 H1640" stroke="var(--c-light)" stroke-width="5" opacity=".8"/>
    <path d="M-40 792 C 180 790 300 794 300 792 C 520 782 740 798 980 790 C 1200 782 1420 796 1640 786" fill="none" stroke="var(--c-light)" stroke-width="4" opacity=".5"/>
    ${beachLife}
    <g transform="translate(1187 786) scale(1.16) translate(-1187 -800)">
      <path d="M1132 800 L1154 752 H1170 L1158 800 Z" fill="var(--c-light)" opacity=".7"/>
      <path d="M1136 800 L1156 754 M1140 800 L1158 754" stroke="var(--c-stone2)" stroke-width="2" opacity=".6"/>
      <rect x="1152" y="758" width="7" height="42" fill="var(--c-dark)" opacity=".8"/>
      <rect x="1214" y="758" width="7" height="42" fill="var(--c-dark)" opacity=".8"/>
      <rect x="1184" y="758" width="6" height="42" fill="var(--c-dark)" opacity=".55"/>
      <rect x="1144" y="752" width="86" height="9" rx="2" fill="var(--c-stone2)"/>
      <rect x="1156" y="712" width="62" height="42" rx="3" fill="var(--c-h1)"/>
      <rect x="1156" y="734" width="62" height="8" fill="var(--c-h3)"/>
      <rect x="1156" y="712" width="10" height="42" fill="var(--c-light)" opacity=".3"/>
      <g class="win-glass"><rect x="1164" y="720" width="16" height="14" rx="2"/><rect x="1188" y="720" width="16" height="14" rx="2"/></g>
      <g class="win-lit"><rect x="1164" y="720" width="16" height="14" rx="2"/><rect x="1188" y="720" width="16" height="14" rx="2"/></g>
      <path d="M1146 714 L1187 690 L1228 714 Z" fill="var(--c-neon2)"/>
      <path d="M1156 712 L1187 694 L1218 712" fill="none" stroke="var(--c-light)" stroke-width="3" opacity=".55"/>
      <rect x="1184" y="692" width="6" height="20" fill="var(--c-stone2)"/>
      <path d="M1187 690 V662" stroke="var(--c-dark)" stroke-width="3"/>
      <path d="M1189 664 L1212 670 L1189 678 Z" fill="var(--c-accent)"/>
      <circle class="lamp" cx="1187" cy="660" r="3.4"/>
      <rect x="1180" y="742" width="14" height="12" rx="3" fill="var(--c-arch)" opacity=".55"/>
      <rect class="lamp-glow" x="1150" y="704" width="74" height="52" rx="10" fill="url(#l-warm-glow)" opacity=".6"/>
    </g>
    ${surfers}
    <g transform="translate(548 862)"><g class="city-bob" style="--bob-dur:4.2s"><ellipse cx="0" cy="10" rx="62" ry="6" fill="var(--c-water2)" opacity=".4"/><path d="M-66 6 q 24 -12 54 0 q 20 8 46 0 M-40 10 q 34 -12 78 2" fill="none" stroke="var(--c-light)" stroke-width="3" stroke-linecap="round" opacity=".55"/><path d="M-44 -2 C-42 -14 -28 -18 -10 -20 L0 -30 H30 L40 -18 C54 -16 60 -10 60 -2 Z" fill="var(--c-accent2)"/><path d="M-8 -20 L0 -29 H28 L36 -20 Z" fill="var(--c-glass)"/><path d="M-44 -6 H60" stroke="var(--c-light)" stroke-width="3" opacity=".6"/><circle class="lamp" cx="58" cy="-10" r="3"/></g></g>
    <g>
      <rect x="906" y="780" width="4" height="44" fill="var(--c-dark)"/>
      <path d="M884 784 Q 908 752 932 784 Z" fill="var(--c-accent3)"/>
      <rect x="1012" y="790" width="4" height="36" fill="var(--c-dark)"/>
      <path d="M992 794 Q 1014 764 1036 794 Z" fill="var(--c-accent2)"/>
    </g>
    ${palm(452, 790, 0.64, { lean: 0.22 })}
    ${palm(596, 794, 0.58, { flip: true, lean: 0.1 })}
    ${palm(674, 782, 0.5, { lean: 0.28 })}
    ${palm(1316, 796, 0.62, { flip: true, lean: 0.2 })}
    ${palm(1420, 780, 0.54, { lean: 0.12 })}
    ${palm(1544, 796, 0.66, { flip: true, lean: 0.24 })}
    ${palm(1622, 780, 0.5, { lean: 0.08 })}
    ${palm(84, 792, 0.62, { lean: 0.2 })}
    ${palm(226, 784, 0.48, { flip: true, lean: 0.14 })}
    ${bush(300, 786, 0.8)}
    <g fill="var(--c-trim)" opacity=".75"><rect x="858" y="826" width="48" height="7" rx="3"/><rect x="966" y="842" width="46" height="7" rx="3"/><rect x="1044" y="820" width="44" height="7" rx="3"/></g>
    <g><rect x="1104" y="782" width="4" height="38" fill="var(--c-dark)"/><path d="M1080 786 Q 1106 752 1132 786 Z" fill="var(--c-accent)"/><path d="M1094 788 Q 1106 762 1118 788 Z" fill="var(--c-light)"/></g>
    <circle cx="884" cy="858" r="11" fill="var(--c-trim)"/><path d="M874 856 q 10 -6 20 0 M882 846 q -5 12 2 23 M886 846 q 5 12 -2 23" fill="none" stroke="var(--c-accent2)" stroke-width="2.4" opacity=".8"/>
    ${sailboat(1240, 856, 0.66)}
    ${sailboat(760, 872, 0.5, { flip: true })}
    ${sailboat(1578, 880, 0.42, { flip: true })}
    ${person(742, 836, 0.8)}
    ${person(958, 838, 0.8)}
    ${person(1004, 842, 0.68)}
    ${person(1066, 830, 0.74)}
    ${person(1400, 848, 0.84)}
    ${person(1436, 852, 0.7)}
    ${birdsFlock(520, 310, 1.05)}
    ${birdsFlock(1180, 250, 0.8)}
    <ellipse id="l-lake-reflection" cx="0" cy="850" rx="66" ry="70" fill="url(#l-glow-reflection)"/>
  </g>`;
}

function washingtonArt() {
  const random = rng(1791);
  let capCols = "";
  for (let i = 0; i < 13; i += 1) {
    const cx = 762 + i * 22;
    capCols += `<rect x="${cx}" y="676" width="9" height="64" fill="var(--c-light)"/><rect x="${cx + 6}" y="676" width="3" height="64" fill="var(--c-stone2)" opacity=".4"/>`;
  }
  let drumCols = "";
  for (let i = 0; i < 9; i += 1) {
    const dx = 854 + i * 10.4;
    drumCols += `<rect x="${n(dx)}" y="598" width="5" height="52" fill="var(--c-light)" opacity=".9"/>`;
  }
  let poolShimmer = "";
  for (let i = 0; i < 7; i += 1) poolShimmer += `<path d="M${800 + i * 26} ${812 + (i % 3) * 12} h${18 + (i % 4) * 6}" stroke="var(--c-light)" stroke-width="3" stroke-linecap="round" opacity=".35"/>`;
  let cobbles = "";
  for (let i = 0; i < 30; i += 1) cobbles += `<ellipse cx="${n(-20 + random() * 1680)}" cy="${n(852 + random() * 46)}" rx="${n(8 + random() * 12)}" ry="${n(2 + random() * 2)}" fill="var(--c-ground2)" opacity=".4"/>`;
  let lawnBands = "";
  for (let i = 0; i < 4; i += 1) lawnBands += `<path d="M-40 ${774 + i * 32} C 260 ${766 + i * 32} 540 ${780 + i * 32} 800 ${772 + i * 32} C 1080 ${764 + i * 32} 1360 ${778 + i * 32} 1640 ${770 + i * 32}" fill="none" stroke="var(--c-ground2)" stroke-width="11" opacity=".2"/>`;
  let flowerBeds = "";
  for (const [fx, fy, fw] of [[352, 806, 92], [392, 836, 86], [1252, 806, 96], [1330, 846, 86], [1452, 878, 92], [170, 832, 84]]) {
    flowerBeds += `<rect x="${fx}" y="${fy}" width="${fw}" height="9" rx="4" fill="var(--c-ground2)" opacity=".55"/>`;
    for (let i = 0; i < 9; i += 1) {
      const fx2 = fx + 6 + i * ((fw - 12) / 8);
      const col = i % 3 === 0 ? "var(--c-accent)" : i % 3 === 1 ? "var(--c-accent2)" : "var(--c-light)";
      flowerBeds += `<path d="M${n(fx2)} ${fy} v-5" stroke="var(--c-accent3)" stroke-width="2"/><circle cx="${n(fx2)}" cy="${fy - 8}" r="3.6" fill="${col}"/>`;
    }
  }
  let lincolnCols = "";
  for (let i = 0; i < 11; i += 1) {
    const cx = -60 + i * 11.4;
    lincolnCols += `<rect x="${n(cx)}" y="-40" width="5.6" height="27" fill="var(--c-light)"/><rect x="${n(cx + 3.8)}" y="-40" width="1.8" height="27" fill="var(--c-stone2)" opacity=".45"/>`;
  }
  const lincoln = () => `
    <rect x="-76" y="-7" width="152" height="7" fill="var(--c-stone2)"/>
    <rect x="-70" y="-12" width="140" height="6" fill="var(--c-stone)"/>
    <rect x="-64" y="-14" width="128" height="3" fill="var(--c-light)" opacity=".7"/>
    <rect x="-62" y="-41" width="124" height="28" fill="var(--c-stone2)" opacity=".55"/>
    <rect x="-20" y="-39" width="40" height="26" fill="var(--c-arch)" opacity=".55"/>
    <g fill="var(--c-stone2)"><rect x="-9" y="-34" width="18" height="20" rx="2"/><rect x="-6" y="-40" width="12" height="8" rx="2"/></g>
    ${lincolnCols}
    <rect x="-68" y="-47" width="136" height="7" fill="var(--c-light)"/>
    <rect x="-66" y="-51" width="132" height="4" fill="var(--c-stone2)"/>
    <path d="M-68 -49 L0 -68 L68 -49 Z" fill="var(--c-stone)"/>
    <path d="M-56 -51 L0 -64 L56 -51 Z" fill="var(--c-light)" opacity=".55"/>
    <g fill="var(--c-light)"><rect x="-68" y="-30" width="4" height="16"/><rect x="64" y="-30" width="4" height="16"/></g>
    <circle class="lamp" cx="0" cy="-56" r="2.6"/>
  `;
  let monumentFlags = "";
  for (let i = 0; i < 9; i += 1) {
    const fx = 592 + i * 13;
    const fh = i < 2 || i > 6 ? 14 : 20;
    monumentFlags += `<path d="M${fx} 768 V${768 - fh}" stroke="var(--c-stone2)" stroke-width="2"/><rect x="${fx}" y="${768 - fh}" width="9" height="6" fill="${i % 2 === 0 ? "var(--c-accent3)" : "var(--c-accent)"}"/><rect x="${fx}" y="${768 - fh}" width="4" height="3" fill="var(--c-light)" opacity=".7"/>`;
  }
  return `
  <g id="l-city-back">
    ${ridge([[-40, 660], [220, 632], [460, 648], [700, 668], [960, 674], [1220, 656], [1460, 638], [1640, 652]], 790, "var(--c-far)")}
    ${ridge([[-40, 704], [270, 680], [540, 694], [820, 704], [1100, 690], [1380, 698], [1640, 684]], 790, "var(--c-far2)", { opacity: 0.8 })}
  </g>
  <g id="l-city-far">
    ${skyline({ x: 420, end: 700, base: 758, minW: 34, maxW: 60, minH: 40, maxH: 100, fills: ["var(--c-far2)", "var(--c-mid)"], win: true, winX: 15, winY: 21, seed: 571 })}
    ${skyline({ x: 1100, end: 1640, base: 758, minW: 34, maxW: 62, minH: 46, maxH: 120, fills: ["var(--c-mid)", "var(--c-far2)"], win: true, winX: 15, winY: 21, seed: 572 })}
    <g transform="translate(900 772) scale(1.18) translate(-900 -772)">
      <ellipse class="lamp-glow" cx="900" cy="560" rx="180" ry="120" opacity=".55"/>
      <rect x="700" y="692" width="64" height="64" fill="var(--c-stone)"/>
      <rect x="1036" y="692" width="64" height="64" fill="var(--c-stone)"/>
      ${facade(708, 700, 48, 48, { cols: 3, rows: 2, mx: 5, my: 6, gx: 6, gy: 8, lit: 0.5, seed: 573 })}
      ${facade(1044, 700, 48, 48, { cols: 3, rows: 2, mx: 5, my: 6, gx: 6, gy: 8, lit: 0.5, seed: 574 })}
      <rect x="760" y="660" width="280" height="94" fill="var(--c-stone2)"/>
      ${capCols}
      <rect x="716" y="686" width="46" height="6" fill="var(--c-light)" opacity=".6"/><rect x="1038" y="686" width="46" height="6" fill="var(--c-light)" opacity=".6"/>
      <rect x="754" y="650" width="292" height="14" fill="var(--c-light)"/>
      <rect x="754" y="660" width="292" height="6" fill="var(--c-stone2)" opacity=".6"/>
      <g class="night-gold"><rect x="760" y="664" width="280" height="86"/><rect x="704" y="698" width="56" height="54"/><rect x="1040" y="698" width="56" height="54"/></g>
      <rect x="846" y="592" width="108" height="58" fill="var(--c-stone)"/>
      ${drumCols}
      <rect x="840" y="584" width="120" height="12" fill="var(--c-light)"/>
      <path d="M846 586 C 846 520 872 488 900 486 C 928 488 954 520 954 586 Z" fill="var(--c-stone2)"/>
      <path d="M852 586 C 852 524 876 492 900 487 C 924 492 948 524 948 586 Z" fill="var(--c-light)"/>
      <g fill="none" stroke="var(--c-stone2)" stroke-width="2.4" opacity=".6"><path d="M864 586 C 864 532 880 500 900 488 M900 586 V488 M936 586 C 936 532 920 500 900 488"/></g>
      <rect x="890" y="460" width="20" height="28" fill="var(--c-light)"/>
      <path d="M886 462 Q 900 446 914 462 Z" fill="var(--c-stone2)"/>
      <g fill="var(--c-stone2)" opacity=".7"><rect x="894" y="464" width="3" height="22"/><rect x="903" y="464" width="3" height="22"/></g>
      <path d="M900 448 V432" stroke="var(--c-stone2)" stroke-width="3"/>
      <circle cx="900" cy="428" r="5" fill="var(--c-accent)"/>
      <g fill="none" stroke="var(--c-stone2)" stroke-width="2" opacity=".45"><path d="M854 586 H946 M858 546 H942 M866 516 H934"/></g>
      <rect x="748" y="744" width="304" height="8" fill="var(--c-stone)"/>
      <rect x="738" y="752" width="324" height="8" fill="var(--c-stone2)"/>
      <rect x="728" y="760" width="344" height="7" fill="var(--c-stone)"/>
      <rect x="718" y="767" width="364" height="7" fill="var(--c-stone2)" opacity=".85"/>
      <path d="M760 650 L900 622 L1040 650 Z" fill="var(--c-stone)"/>
      <path d="M780 648 L900 627 L1020 648 Z" fill="var(--c-light)" opacity=".5"/>
      <g class="lights-layer" fill="#ffd98a">${capCols}</g>
      <g class="lights-layer"><circle cx="900" cy="428" r="8" fill="#ffe0a0"/></g>
      <ellipse class="lamp-glow" cx="900" cy="430" rx="40" ry="36"/>
      <g fill="var(--c-stone2)" opacity=".8"><path d="M760 650 l6 -10 l6 10 Z M788 644 l5 -9 l5 9 Z M1010 644 l5 -9 l5 9 Z M1028 650 l6 -10 l6 10 Z M838 592 l5 -9 l5 9 Z M952 592 l5 -9 l5 9 Z"/></g>
      <g fill="none" stroke="var(--c-stone2)" stroke-width="1.8" opacity=".7"><path d="M894 464 V486 M900 464 V486 M906 464 V486 M852 540 H948 M858 520 H942"/><path d="M870 586 C 872 544 884 508 900 490 M930 586 C 928 544 916 508 900 490"/></g>
      <path d="M762 646 H1038" stroke="var(--c-stone2)" stroke-width="2.4" opacity=".55"/>
      <g fill="var(--c-stone2)" opacity=".7"><path d="M842 634 Q 870 618 900 612 Q 930 618 958 634 Q 930 628 900 624 Q 870 628 842 634 Z"/></g>
      <g fill="var(--c-accent3)" opacity=".8"><rect x="776" y="676" width="8" height="5"/><rect x="1016" y="676" width="8" height="5"/><rect x="722" y="714" width="8" height="5"/><rect x="1070" y="714" width="8" height="5"/></g>
      <path d="M908 432 H930 V448 H908 Z" fill="var(--c-accent3)"/><rect x="908" y="432" width="11" height="7" fill="var(--c-light)"/><path d="M900 280 V262" stroke="var(--c-stone2)" stroke-width="3"/>
      <g fill="var(--c-stone)" opacity=".9"><rect x="756" y="654" width="288" height="4"/><rect x="746" y="690" width="308" height="4"/></g>
    </g>
    <g>
      <rect x="610" y="742" width="60" height="10" fill="var(--c-stone2)"/>
      <rect x="604" y="752" width="72" height="10" fill="var(--c-stone)"/>
      <rect x="598" y="762" width="84" height="8" fill="var(--c-stone2)" opacity=".8"/>
      ${monumentFlags}
      <path d="M626 742 L632 276 L644 256 L650 276 L652 742 Z" fill="var(--c-light)"/>
      <path d="M644 256 L650 276 L652 742 H640 Z" fill="var(--c-stone2)" opacity=".45"/>
      <path d="M630 310 V720" stroke="var(--c-stone2)" stroke-width="2" opacity=".25"/>
      <path d="M700 596 V520 M684 540 H716" stroke="var(--c-dark)" stroke-width="2" opacity=".4"/>
      <circle cx="640" cy="252" r="4.4" fill="var(--c-accent2)"/><circle class="lamp" cx="640" cy="250" r="3.6"/>
      <ellipse class="lamp-glow" cx="640" cy="300" rx="30" ry="40" opacity=".5"/>
    </g>
  </g>
  <g id="l-city-mid"></g>
  <g id="l-city-near"></g>
  <g id="l-city-front">
    <defs>
      <linearGradient id="washington-lawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--c-ground)"/><stop offset="1" stop-color="var(--c-ground2)"/></linearGradient>
      <linearGradient id="washington-water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--c-water)"/><stop offset="1" stop-color="var(--c-water2)"/></linearGradient>
    </defs>
    <rect x="-40" y="758" width="1680" height="146" fill="url(#washington-lawn)"/>
    <path d="M-40 766 C 240 756 520 770 800 762 C 1080 754 1360 768 1640 760" fill="none" stroke="var(--c-light)" stroke-width="3" opacity=".22"/>
    ${lawnBands}
    <path d="M560 762 C 600 800 660 840 720 900 M1240 762 C 1200 800 1140 840 1080 900" fill="none" stroke="var(--c-stone)" stroke-width="16" opacity=".5"/>
    <path d="M560 762 C 600 800 660 840 720 900 M1240 762 C 1200 800 1140 840 1080 900" fill="none" stroke="var(--c-light)" stroke-width="3" opacity=".35"/>
    ${flowerBeds}
    <g transform="translate(900 796)">
      ${lincoln()}
      <ellipse class="lamp-glow" cx="900" cy="780" rx="96" ry="44"/>
    </g>
    <path d="M760 900 L830 848 H1070 L1140 900 Z" fill="var(--c-stone)" opacity=".55"/>
    <rect x="712" y="794" width="476" height="56" rx="28" fill="var(--c-stone2)"/>
    <rect x="720" y="800" width="460" height="44" rx="22" fill="url(#washington-water)"/>
    <path d="M760 800 H1250" stroke="var(--c-light)" stroke-width="3" opacity=".5"/>
    <g transform="translate(900 806) scale(1 -0.52)" opacity=".3">${lincoln()}</g>
    ${poolShimmer}
    <g fill="none" stroke="var(--c-light)" stroke-width="2.6" stroke-linecap="round" opacity=".7"><path d="M1010 838 V812 M1010 838 Q 1000 820 992 814 M1010 838 Q 1020 820 1028 814"/></g>
    <ellipse cx="1010" cy="840" rx="18" ry="4" fill="var(--c-light)" opacity=".45"/>
    <g>
      <path d="M688 846 V782 M1108 846 V782 M1318 846 V786" stroke="var(--c-stone2)" stroke-width="3"/>
      <g><rect x="690" y="784" width="30" height="18" fill="var(--c-accent)"/><rect x="690" y="788" width="30" height="4" fill="var(--c-light)"/><rect x="690" y="796" width="30" height="4" fill="var(--c-light)"/><rect x="690" y="784" width="12" height="10" fill="var(--c-accent3)"/></g>
      <g><rect x="1110" y="784" width="30" height="18" fill="var(--c-accent)"/><rect x="1110" y="788" width="30" height="4" fill="var(--c-light)"/><rect x="1110" y="796" width="30" height="4" fill="var(--c-light)"/><rect x="1110" y="784" width="12" height="10" fill="var(--c-accent3)"/></g>
      <g transform="translate(1318 792)"><rect x="0" y="-14" width="28" height="17" fill="var(--c-accent)"/><rect x="0" y="-10" width="28" height="4" fill="var(--c-light)"/><rect x="0" y="-2" width="28" height="3" fill="var(--c-light)"/><rect x="0" y="-14" width="11" height="9" fill="var(--c-accent3)"/></g>
      <circle class="lamp" cx="688" cy="778" r="3"/><circle class="lamp" cx="1108" cy="778" r="3"/>
    </g>
    ${cobbles}
    <g fill="var(--c-accent)" opacity=".7"><circle cx="762" cy="806" r="3"/><circle cx="768" cy="808" r="2.4"/><circle cx="754" cy="808" r="2.2"/><circle cx="1244" cy="812" r="3"/><circle cx="1238" cy="814" r="2.4"/><circle cx="1250" cy="814" r="2.2"/></g>
    ${lampPost(692, 852, 1.0, { side: 1 })}
    ${lampPost(1208, 852, 1.0, { side: -1 })}
    ${planter(560, 804, 0.9, "var(--c-stone2)", "var(--c-accent)")}
    ${planter(668, 824, 0.8, "var(--c-stone2)", "var(--c-accent2)")}
    ${planter(1136, 826, 0.8, "var(--c-stone2)", "var(--c-accent)")}
    ${bench(588, 838, 0.86, "var(--c-stone2)")}
    ${bench(1224, 840, 0.86, "var(--c-stone2)")}
    <g style="--blossom:#f7b6cc; --blossom-2:#e282a6">
      ${blossomTree(520, 786, 1.0)}
      ${blossomTree(612, 776, 0.82)}
      ${blossomTree(466, 796, 0.7)}
      ${blossomTree(1322, 788, 1.04)}
      ${blossomTree(1444, 778, 0.86)}
      ${blossomTree(1580, 792, 0.94)}
      ${blossomTree(1606, 770, 0.6)}
      ${blossomTree(330, 780, 0.78)}
      ${blossomTree(120, 792, 0.9)}
      ${blossomTree(60, 772, 0.62)}
    </g>
    ${puddles([[770, 880, 40, 6], [1180, 880, 44, 7]])}
    ${person(900, 870, 0.94)}
    ${person(940, 874, 0.8)}
    ${person(1060, 868, 0.86)}
    ${person(846, 858, 0.76)}
    ${person(1150, 860, 0.72)}
    ${person(232, 862, 0.84)}
    ${person(268, 866, 0.68, "var(--c-accent3)")}
    ${person(1290, 878, 0.82)}
    ${person(1356, 882, 0.7)}
    ${person(1500, 868, 0.76)}
    ${bike(650, 852, 0.9, "var(--c-accent3)")}
    ${bike(1424, 860, 0.78, "var(--c-accent)")}
    ${bush(300, 866, 0.8)}
    ${bush(1560, 868, 0.9)}
    ${birdsFlock(520, 320, 1.05)}
    ${birdsFlock(1240, 250, 0.8)}
  </g>`;
}

function torontoArt() {
  const sr = rng(416);
  const random = rng(4416);
  let streaks = "";
  for (let i = 0; i < 20; i += 1) streaks += `<rect x="${n(400 + i * 62 + sr() * 26)}" y="770" width="${n(3 + sr() * 4)}" height="${n(18 + sr() * 48)}" rx="2"/>`;
  let podWindows = "";
  for (let i = 0; i < 9; i += 1) {
    const wx = 850 + i * 9;
    podWindows += `<path d="M${wx} 414 Q${wx + 3.6} 402 ${wx + 7.2} 414 V424 H${wx} Z"/>`;
  }
  let upperWindows = "";
  for (let i = 0; i < 6; i += 1) upperWindows += `<rect x="${868 + i * 8}" y="387" width="5" height="10" rx="2"/>`;
  let roofRibs = "";
  for (let i = 0; i < 5; i += 1) roofRibs += `<path d="M${600 + i * 28} 700 Q${660} ${668 + (i - 2) * (i - 2) * 3} ${730 - i * 12} 752" fill="none" stroke="var(--c-stone2)" stroke-width="2.4" opacity=".5"/>`;
  let domeWindows = "";
  for (let i = 0; i < 4; i += 1) domeWindows += `<rect class="win-lit" x="${626 + i * 26}" y="726" width="14" height="12" rx="3"/>`;
  const tower = (x, top, w, h, fill, shade, seed, o = {}) => {
    const cols = Math.max(2, Math.floor((w - 8) / 11));
    const rows = Math.max(3, Math.floor((h - 12) / 17));
    let out = `<rect x="${n(x)}" y="${n(top)}" width="${n(w)}" height="${n(h)}" fill="${fill}"/>`;
    out += `<rect x="${n(x + w * 0.78)}" y="${n(top)}" width="${n(w * 0.22)}" height="${n(h)}" fill="${shade}" opacity=".5"/>`;
    out += `<rect x="${n(x)}" y="${n(top)}" width="${n(w * 0.12)}" height="${n(h)}" fill="var(--c-light)" opacity=".3"/>`;
    out += `<rect x="${n(x)}" y="${n(top)}" width="${n(w)}" height="3.4" fill="var(--c-light)" opacity=".55"/>`;
    out += facade(x + 4, top + 8, w - 8, h - 12, { cols, rows, mx: 2, my: 2, gx: 3, gy: 4, lit: o.lit ?? 0.42, seed });
    out += `<g class="lights-layer">${facade(x + 4, top + 8, w - 8, h - 12, { cols, rows, mx: 2, my: 2, gx: 3, gy: 4, lit: 0.82, seed: seed + 3 })}</g>`;
    if (o.brick) for (let i = 0; i < 5; i += 1) out += `<path d="M${n(x)} ${n(top + 16 + i * 24)} H${n(x + w)}" stroke="${shade}" stroke-width="1.4" opacity=".32"/>`;
    if (o.crown === "spire") out += `<rect x="${n(x + w * 0.46)}" y="${n(top - 26)}" width="4" height="28" fill="${shade}"/><rect x="${n(x + w * 0.2)}" y="${n(top - 8)}" width="${n(w * 0.6)}" height="9" fill="${fill}"/>`;
    else if (o.crown === "step") out += `<rect x="${n(x + w * 0.16)}" y="${n(top - 12)}" width="${n(w * 0.68)}" height="13" fill="${fill}"/><rect x="${n(x + w * 0.34)}" y="${n(top - 22)}" width="${n(w * 0.32)}" height="11" fill="${shade}"/>`;
    else if (o.crown === "slant") out += `<path d="M${n(x)} ${n(top + 1)} L${n(x + w)} ${n(top - 16)} V${n(top + 1)} Z" fill="${shade}"/>`;
    else out += `<rect x="${n(x - 2)}" y="${n(top - 5)}" width="${n(w + 4)}" height="7" rx="2" fill="${shade}"/>`;
    if (o.sign) out += `<rect x="${n(x + w * 0.18)}" y="${n(top + 14)}" width="${n(w * 0.64)}" height="9" rx="2" fill="${o.sign}"/><rect class="lamp" x="${n(x + w * 0.22)}" y="${n(top + 16.5)}" width="${n(w * 0.56)}" height="4" rx="2"/>`;
    return out;
  };
  const leftTowers = [
    [34, 664, 44, 96, "var(--c-far2)", "var(--c-mid2)", "cap"],
    [84, 630, 42, 130, "var(--c-mid)", "var(--c-mid2)", "slant"],
    [132, 648, 40, 112, "var(--c-far2)", "var(--c-mid2)", "cap"],
    [178, 612, 46, 148, "var(--c-tower1)", "var(--c-tower2)", "step"],
    [230, 640, 40, 120, "var(--c-mid2)", "var(--c-dark)", "cap"],
    [276, 600, 48, 160, "var(--c-glass)", "var(--c-glass2)", "spire"],
    [330, 636, 42, 124, "var(--c-brick)", "var(--c-brick2)", "cap", true],
    [378, 652, 38, 108, "var(--c-far2)", "var(--c-mid2)", "cap"]
  ];
  let towersLeft = "";
  leftTowers.forEach(([x, top, w, h, fill, shade, crown, brick], i) => {
    towersLeft += tower(x, top, w, h, fill, shade, 631 + i * 7, { crown, brick });
  });
  const rightTowers = [
    [760, 624, 38, 134, "var(--c-mid2)", "var(--c-dark)", "cap"],
    [802, 590, 46, 168, "var(--c-mid)", "var(--c-mid2)", "step"],
    [952, 640, 42, 118, "var(--c-tower1)", "var(--c-tower2)", "cap"],
    [1000, 600, 46, 158, "var(--c-glass)", "var(--c-glass2)", "spire"],
    [1052, 634, 42, 126, "var(--c-brick)", "var(--c-brick2)", "step", true],
    [1100, 574, 52, 186, "var(--c-tower2)", "var(--c-steel2)", "slant"],
    [1158, 616, 44, 144, "var(--c-mid)", "var(--c-mid2)", "cap", false, "var(--c-accent)"],
    [1208, 560, 48, 200, "var(--c-tower1)", "var(--c-tower2)", "step"],
    [1262, 628, 44, 132, "var(--c-mid2)", "var(--c-dark)", "slant"],
    [1312, 588, 50, 172, "var(--c-glass)", "var(--c-glass2)", "spire"],
    [1368, 636, 42, 124, "var(--c-brick)", "var(--c-brick2)", "cap", true],
    [1416, 604, 48, 156, "var(--c-teal)", "var(--c-steel2)", "step", false, "var(--c-accent2)"],
    [1470, 640, 42, 120, "var(--c-mid)", "var(--c-mid2)", "cap"],
    [1518, 582, 48, 178, "var(--c-tower1)", "var(--c-tower2)", "slant"],
    [1572, 624, 46, 136, "var(--c-brick)", "var(--c-brick2)", "step", true],
    [1624, 652, 40, 108, "var(--c-far2)", "var(--c-mid2)", "cap"]
  ];
  let towersRight = "";
  rightTowers.forEach(([x, top, w, h, fill, shade, crown, brick, sign], i) => {
    towersRight += tower(x, top, w, h, fill, shade, 661 + i * 7, { crown, brick, sign });
  });
  let hallWindows = "";
  for (let i = 0; i < 8; i += 1) {
    const shift = i * 1.8;
    hallWindows += `<rect x="${n(456 - shift)}" y="${528 + i * 27}" width="7" height="13" rx="1.5"/><rect x="${n(469 - shift)}" y="${528 + i * 27}" width="7" height="13" rx="1.5"/>`;
  }
  const hallTower = `<path d="M432 752 C 424 640 434 546 460 486 L488 496 C 464 558 456 650 462 752 Z" fill="var(--c-light)"/><path d="M452 752 C 446 650 454 558 478 498 L488 496 C 464 558 456 650 462 752 Z" fill="var(--c-stone2)" opacity=".45"/><g fill="var(--c-arch)" opacity=".8">${hallWindows}</g><g class="lights-layer" fill="#ffd98a">${hallWindows}</g>`;
  let shimmer = "";
  for (let i = 0; i < 12; i += 1) {
    const sx = 380 + random() * 1100;
    const sy = 792 + random() * 88;
    const len = 46 + random() * 70;
    shimmer += `<path class="water-shimmer" style="--delay:-${(1 + random() * 4).toFixed(1)}s" d="M${n(sx)} ${n(sy)} h${n(len)}"/>`;
  }
  return `
  <g id="l-city-back">
    ${ridge([[-40, 670], [220, 652], [480, 664], [740, 684], [1000, 694], [1260, 682], [1480, 666], [1640, 674]], 790, "var(--c-far2)", { opacity: 0.4 })}
    ${skyline({ x: -30, end: 160, base: 760, minW: 30, maxW: 54, minH: 26, maxH: 90, fills: ["var(--c-far)", "var(--c-far2)"], win: true, winX: 14, winY: 20, seed: 631 })}
  </g>
  <g id="l-city-far">
    ${towersLeft}
    <g>
      <ellipse class="lamp-glow" cx="500" cy="670" rx="110" ry="90" opacity=".45"/>
      <rect x="464" y="734" width="72" height="22" fill="var(--c-stone2)"/>
      <rect x="464" y="734" width="72" height="4" fill="var(--c-light)" opacity=".5"/>
      <ellipse cx="500" cy="706" rx="46" ry="28" fill="var(--c-stone)"/>
      <ellipse cx="500" cy="696" rx="34" ry="21" fill="var(--c-light)"/>
      <ellipse cx="500" cy="690" rx="34" ry="12" fill="var(--c-stone)" opacity=".45"/>
      <path d="M500 668 V652 M490 660 H510" fill="none" stroke="var(--c-steel2)" stroke-width="3"/>
      <path d="M468 708 C 478 692 522 692 532 708" fill="none" stroke="var(--c-stone2)" stroke-width="3" opacity=".6"/>
      <g transform="translate(0 0)">${hallTower}</g>
      <g transform="translate(1000 0) scale(-1 1)">${hallTower}</g>
      <path d="M432 752 H462 M538 752 H568" stroke="var(--c-stone2)" stroke-width="4"/>
    </g>
    <g>
      <ellipse class="lamp-glow" cx="660" cy="700" rx="120" ry="70" opacity=".35"/>
      <path d="M560 754 C 560 688 604 654 660 654 C 716 654 760 688 760 754 Z" fill="var(--c-stone)"/>
      <path d="M560 754 C 560 688 604 654 660 654 L660 754 Z" fill="var(--c-light)" opacity=".22"/>
      ${roofRibs}
      <path d="M560 700 C 604 682 716 682 760 700" fill="none" stroke="var(--c-stone2)" stroke-width="3" opacity=".6"/>
      <rect x="560" y="724" width="200" height="30" fill="var(--c-stone2)"/>
      <path d="M560 724 H760" stroke="var(--c-light)" stroke-width="4" opacity=".55"/>
      ${domeWindows}
      <g class="lights-layer">${domeWindows}</g>
      <path d="M632 754 V740 Q660 722 688 740 V754 Z" fill="var(--c-arch)"/>
      <g fill="var(--c-arch)" opacity=".75"><rect x="574" y="734" width="14" height="10" rx="2"/><rect x="598" y="734" width="14" height="10" rx="2"/><rect x="708" y="734" width="14" height="10" rx="2"/><rect x="732" y="734" width="14" height="10" rx="2"/></g>
      <g class="lights-layer" fill="#ffd98a"><rect x="574" y="734" width="14" height="10" rx="2"/><rect x="598" y="734" width="14" height="10" rx="2"/><rect x="708" y="734" width="14" height="10" rx="2"/><rect x="732" y="734" width="14" height="10" rx="2"/></g>
      <path d="M660 654 V636" fill="none" stroke="var(--c-steel2)" stroke-width="3"/>
      <path d="M662 637 L686 643 L662 650 Z" fill="var(--c-accent)"/>
      <circle class="lamp" cx="660" cy="632" r="3.4"/>
    </g>
    ${towersRight}
    <g>
      <ellipse class="lamp-glow" cx="890" cy="410" rx="130" ry="140" opacity=".5"/>
      <path d="M860 752 L878 738 H902 L920 752 Z" fill="var(--c-stone2)"/>
      <path d="M878 738 V440 H902 V738 Z" fill="var(--c-stone)"/>
      <path d="M878 738 V440 H886 V738 Z" fill="var(--c-light)" opacity=".5"/>
      <path d="M896 440 H902 V738 H896 Z" fill="var(--c-stone2)" opacity=".75"/>
      <path d="M878 700 L864 752 H878 Z M902 700 L916 752 H902 Z" fill="var(--c-stone2)" opacity=".8"/>
      <path d="M884 560 H896 M884 600 H896 M884 640 H896 M884 680 H896" fill="none" stroke="var(--c-stone2)" stroke-width="2" opacity=".4"/>
      <ellipse cx="890" cy="562" rx="16" ry="10" fill="var(--c-stone2)"/>
      <rect x="875" y="556" width="30" height="7" rx="3" fill="var(--c-accent3)" opacity=".7"/>
      <ellipse cx="890" cy="416" rx="48" ry="26" fill="var(--c-stone)"/>
      <ellipse cx="890" cy="410" rx="48" ry="20" fill="var(--c-light)" opacity=".35"/>
      <path d="M842 416 C 842 436 866 444 890 444 C 914 444 938 436 938 416 Z" fill="var(--c-stone2)"/>
      <g fill="var(--c-glass)">${podWindows}</g>
      <g class="lights-layer" fill="#ffd98a">${podWindows}</g>
      <ellipse cx="890" cy="398" rx="36" ry="15" fill="var(--c-stone2)"/>
      <ellipse cx="890" cy="394" rx="36" ry="10" fill="var(--c-stone)"/>
      <g fill="var(--c-arch)" opacity=".75">${upperWindows}</g>
      <g class="lights-layer" fill="#ffd98a">${upperWindows}</g>
      <rect x="884" y="338" width="12" height="46" fill="var(--c-stone2)"/>
      <rect x="886" y="300" width="8" height="40" fill="var(--c-stone)"/>
      <path d="M888 300 L890 150 L892 300 Z" fill="var(--c-steel2)"/>
      <path d="M886 250 H894 M886 210 H894 M887 180 H893" fill="none" stroke="var(--c-steel2)" stroke-width="3"/>
      <circle class="lamp" cx="890" cy="148" r="4.4"/>
      <ellipse class="lamp-glow" cx="890" cy="424" rx="58" ry="48"/>
    </g>
  </g>
  <g id="l-city-mid">
    <rect x="-40" y="748" width="1680" height="18" fill="var(--c-ground2)"/>
    <path d="M-40 749 H1640" stroke="var(--c-light)" stroke-width="3" opacity=".45"/>
    ${conifer(96, 760, 0.4)}
    ${conifer(150, 760, 0.32)}
    ${conifer(232, 762, 0.36)}
    ${conifer(310, 762, 0.32)}
    ${conifer(406, 764, 0.46)}
    ${conifer(602, 763, 0.46)}
    ${roundTree(578, 762, 0.36)}
    ${roundTree(840, 762, 0.36)}
    ${roundTree(942, 762, 0.42)}
    ${conifer(990, 762, 0.36)}
    ${roundTree(1220, 762, 0.42)}
    ${conifer(1286, 762, 0.52)}
    ${roundTree(1552, 764, 0.58)}
    ${conifer(1594, 764, 0.54)}
    ${lampPost(620, 752, 0.68, { side: 1 })}
    ${lampPost(790, 754, 0.8, { side: 1 })}
    ${lampPost(1090, 754, 0.8, { side: -1 })}
    ${lampPost(1420, 752, 0.68, { side: -1 })}
    ${planter(858, 754, 0.72, "var(--c-stone2)", "var(--c-accent2)")}
    ${planter(1002, 754, 0.72, "var(--c-stone2)", "var(--c-accent)")}
    ${bench(704, 752, 0.7, "var(--c-stone2)")}
    ${bench(1150, 752, 0.7, "var(--c-stone2)")}
    ${person(744, 752, 0.62)}
    ${person(772, 752, 0.54)}
    ${person(900, 754, 0.58, "var(--c-accent)")}
    ${person(928, 754, 0.5)}
    ${person(1052, 752, 0.56, "var(--c-accent3)")}
    ${person(1248, 752, 0.6)}
    ${person(1370, 752, 0.54, "var(--c-accent2)")}
    ${bike(1162, 752, 0.8, "var(--c-steel2)")}
    <g id="l-city-snow">
      <rect x="-40" y="746" width="1680" height="8" rx="3" fill="var(--snow)" opacity=".85"/>
      <path d="M566 754 C 566 692 610 660 660 660 C 710 660 754 692 754 754" fill="none" stroke="var(--snow)" stroke-width="4" opacity=".7"/>
      <ellipse cx="890" cy="396" rx="34" ry="9" fill="var(--snow)" opacity=".9"/>
      <ellipse cx="890" cy="300" rx="14" ry="6" fill="var(--snow)" opacity=".9"/>
      <ellipse cx="890" cy="408" rx="46" ry="8" fill="var(--snow)" opacity=".8"/>
      <path d="M462 734 H538 M464 738 H536" fill="none" stroke="var(--snow)" stroke-width="4" opacity=".8"/>
      <path d="M464 500 L470 486 L476 500 Z M524 500 L530 486 L536 500 Z" fill="var(--snow)" opacity=".85"/>
    </g>
  </g>
  <g id="l-city-near"></g>
  <g id="l-city-front">
    <defs>
      <linearGradient id="toronto-water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--c-water)"/><stop offset="1" stop-color="var(--c-water2)"/></linearGradient>
    </defs>
    <rect x="-40" y="766" width="1680" height="136" fill="url(#toronto-water)"/>
    <path d="M-40 770 H1640" stroke="var(--c-light)" stroke-width="3" opacity=".3"/>
    <g fill="none" stroke="var(--water-shine)" stroke-width="2.4" stroke-linecap="round" opacity=".45">${shimmer}</g>
    <g class="lights-layer" fill="#ffd98a" opacity=".8">${streaks}</g>
    <g>
      <path d="M-40 836 C 40 816 140 808 250 814 C 320 818 372 828 420 842 L420 858 H-40 Z" fill="var(--c-island)"/>
      <path d="M-40 838 C 50 820 150 814 260 820 C 320 824 370 832 408 844 C 300 834 160 830 -40 848 Z" fill="var(--c-island2)" opacity=".55"/>
      <g fill="var(--c-island2)"><ellipse cx="60" cy="800" rx="26" ry="22"/><ellipse cx="110" cy="792" rx="30" ry="26"/><ellipse cx="168" cy="800" rx="26" ry="20"/><ellipse cx="228" cy="798" rx="28" ry="22"/><ellipse cx="286" cy="806" rx="24" ry="18"/></g>
      <g fill="var(--c-island)"><ellipse cx="84" cy="790" rx="20" ry="17"/><ellipse cx="142" cy="786" rx="22" ry="18"/><ellipse cx="200" cy="790" rx="18" ry="15"/><ellipse cx="258" cy="796" rx="20" ry="16"/></g>
      <rect x="336" y="786" width="10" height="30" fill="var(--c-light)"/><path d="M333 786 L341 770 L349 786 Z" fill="var(--c-accent)"/><rect x="337" y="792" width="8" height="6" fill="var(--c-arch)"/>
      <circle class="lamp" cx="341" cy="768" r="3"/>
      <path d="M-40 858 C 90 850 230 852 360 862 C 240 866 110 866 -40 870 Z" fill="var(--c-water2)" opacity=".45"/>
    </g>
    <g transform="translate(1000 852)">
      <g class="city-bob" style="--bob-dur:6.4s">
        <ellipse cx="0" cy="14" rx="96" ry="6" fill="var(--c-water2)" opacity=".45"/>
        <path d="M-92 -2 H88 L72 14 H-72 Z" fill="var(--c-light)"/>
        <path d="M-92 -2 H88 L84 5 H-90 Z" fill="var(--c-accent)"/>
        <rect x="-56" y="-24" width="98" height="22" rx="4" fill="var(--c-stone)"/>
        <rect x="-30" y="-38" width="52" height="16" rx="3" fill="var(--c-stone2)"/>
        <g class="win-lit"><rect x="-48" y="-19" width="14" height="10" rx="2"/><rect x="-30" y="-19" width="14" height="10" rx="2"/><rect x="-12" y="-19" width="14" height="10" rx="2"/><rect x="6" y="-19" width="14" height="10" rx="2"/><rect x="24" y="-19" width="12" height="10" rx="2"/></g>
        <rect x="40" y="-34" width="9" height="32" rx="2" fill="var(--c-stone2)"/>
      </g>
    </g>
    ${sailboat(1180, 872, 0.46, { flip: true })}
    ${sailboat(1480, 860, 0.54, { flip: true })}
    <g transform="translate(640 862)">
      <g class="city-bob" style="--bob-dur:5.6s">
        <ellipse cx="0" cy="12" rx="52" ry="5" fill="var(--c-water2)" opacity=".45"/>
        <path d="M-48 -2 H46 L36 12 H-38 Z" fill="var(--c-accent)"/>
        <path d="M-32 -18 H16 L26 -2 H-38 Z" fill="var(--c-light)"/>
        <g class="win-lit"><rect x="-26" y="-14" width="10" height="8" rx="2"/><rect x="-12" y="-14" width="10" height="8" rx="2"/><rect x="2" y="-14" width="10" height="8" rx="2"/></g>
        <circle class="lamp" cx="42" cy="-4" r="3"/>
      </g>
    </g>
    <g fill="var(--c-dark)" opacity=".55"><ellipse cx="840" cy="884" rx="6" ry="3.4"/><circle cx="846" cy="879" r="2.6"/><ellipse cx="870" cy="890" rx="6" ry="3.4"/><circle cx="864" cy="885" r="2.6"/></g>
    <g stroke="var(--c-light)" stroke-linecap="round" opacity=".24">
      <path d="M720 816 h52 M820 870 h62 M1180 818 h54 M1240 880 h50 M520 832 h48 M1400 824 h56" stroke-width="3"/>
    </g>
    ${birdsFlock(480, 300, 1.05)}
    ${birdsFlock(1200, 240, 0.8)}
    <ellipse id="l-lake-reflection" cx="0" cy="840" rx="68" ry="108" fill="url(#l-glow-reflection)"/>
  </g>`;
}

function montrealArt() {
  const random = rng(1642);
  const fills = ["var(--c-h1)", "var(--c-h2)", "var(--c-h3)", "var(--c-h4)", "var(--c-brick)"];
  let plateau = "";
  let snowCaps = "";
  let hx = 996;
  let hi = 0;
  while (hx < 1444) {
    const hw = 52 + random() * 18;
    const hh = 104 + random() * 40;
    const top = 750 - hh;
    plateau += `<rect x="${n(hx)}" y="${n(top)}" width="${n(hw)}" height="${n(hh)}" fill="${fills[hi % fills.length]}"/>`;
    plateau += `<rect x="${n(hx + hw * 0.82)}" y="${n(top)}" width="${n(hw * 0.18)}" height="${n(hh)}" fill="var(--c-dark)" opacity=".14"/>`;
    plateau += `<rect x="${n(hx - 3)}" y="${n(top - 4)}" width="${n(hw + 6)}" height="7" fill="var(--c-light)" opacity=".75"/>`;
    plateau += facade(hx + 3, top + 8, hw - 6, hh - 60, { cols: 3, rows: Math.max(3, Math.floor((hh - 60) / 28)), mx: 5, my: 5, gx: 5, gy: 6, lit: 0.56, seed: 1100 + hi });
    plateau += `<path d="M${n(hx + hw * 0.2)} 748 L${n(hx + hw * 0.46)} ${n(top + 58)} H${n(hx + hw * 0.66)} M${n(hx + hw * 0.46)} ${n(top + 58)} L${n(hx + hw * 0.32)} 748" fill="none" stroke="var(--c-dark)" stroke-width="2.6" opacity=".65"/>`;
    plateau += `<path d="M${n(hx + hw * 0.24)} 742 L${n(hx + hw * 0.48)} ${n(top + 53)} H${n(hx + hw * 0.64)}" fill="none" stroke="var(--c-stone2)" stroke-width="2" opacity=".9"/>`;
    plateau += `<rect x="${n(hx + hw * 0.16)}" y="${n(top + 50)}" width="${n(hw * 0.6)}" height="5" rx="2" fill="var(--c-dark)" opacity=".85"/>`;
    plateau += `<g fill="var(--c-accent2)"><circle cx="${n(hx + hw * 0.26)}" cy="${n(top + 48)}" r="2.8"/><circle cx="${n(hx + hw * 0.62)}" cy="${n(top + 48)}" r="2.8"/></g>`;
    plateau += `<rect x="${n(hx + 4)}" y="${n(top + hh - 34)}" width="${n(hw - 8)}" height="30" rx="2" fill="var(--c-arch)" opacity=".72"/>`;
    plateau += `<rect class="win-lit" x="${n(hx + 8)}" y="${n(top + hh - 30)}" width="${n(hw * 0.44)}" height="22" rx="1.5"/>`;
    plateau += `<path d="M${n(hx + 2)} ${n(top + hh - 36)} H${n(hx + hw - 2)} L${n(hx + hw + 2)} ${n(top + hh - 46)} H${n(hx + 6)} Z" fill="${hi % 2 ? "var(--c-accent)" : "var(--c-copper)"}"/>`;
    snowCaps += `<rect x="${n(hx - 2)}" y="${n(top - 8)}" width="${n(hw + 4)}" height="5" rx="2" fill="var(--snow)"/>`;
    hx += hw + 2;
    hi += 1;
  }
  let brickRow = "";
  let bhx = 118;
  let bhi = 0;
  while (bhx < 640) {
    const bw = 70 + random() * 20;
    const bh = 96 + random() * 34;
    const btop = 752 - bh;
    const bfill = bhi % 2 ? "var(--c-brick)" : "var(--c-h4)";
    brickRow += `<rect x="${n(bhx)}" y="${n(btop)}" width="${n(bw)}" height="${bh}" fill="${bfill}"/>`;
    brickRow += `<rect x="${n(bhx + bw * 0.82)}" y="${n(btop)}" width="${n(bw * 0.18)}" height="${bh}" fill="var(--c-dark)" opacity=".14"/>`;
    brickRow += `<rect x="${n(bhx - 2)}" y="${n(btop - 5)}" width="${n(bw + 4)}" height="7" rx="1.5" fill="var(--c-stone)"/>`;
    brickRow += facade(bhx + 5, btop + 12, bw - 10, bh - 58, { cols: 3, rows: 2, mx: 5, my: 6, gx: 6, gy: 8, lit: 0.52, seed: 1400 + bhi });
    brickRow += `<path d="M${n(bhx + bw * 0.24)} 750 L${n(bhx + bw * 0.5)} ${n(btop + 50)} H${n(bhx + bw * 0.68)}" fill="none" stroke="var(--c-dark)" stroke-width="2.4" opacity=".62"/>`;
    brickRow += `<rect x="${n(bhx + 6)}" y="${n(btop + bh - 30)}" width="${n(bw - 12)}" height="26" rx="2" fill="var(--c-arch)" opacity=".72"/>`;
    brickRow += `<rect class="win-lit" x="${n(bhx + 10)}" y="${n(btop + bh - 27)}" width="${n(bw * 0.4)}" height="20" rx="1.5"/>`;
    brickRow += `<path d="M${n(bhx + 4)} ${n(btop + bh - 32)} H${n(bhx + bw - 4)} L${n(bhx + bw)} ${n(btop + bh - 42)} H${n(bhx + 8)} Z" fill="${bhi % 2 ? "var(--c-accent)" : "var(--c-accent3)"}"/>`;
    snowCaps += `<rect x="${n(bhx - 2)}" y="${n(btop - 9)}" width="${n(bw + 4)}" height="5" rx="2" fill="var(--snow)"/>`;
    bhx += bw + 2;
    bhi += 1;
  }
  let hillTrees = "";
  const hillSpots = [[70, 690, 0.5], [130, 668, 0.42], [210, 640, 0.46], [300, 648, 0.4], [360, 676, 0.44], [560, 628, 0.4], [630, 664, 0.4], [706, 708, 0.42]];
  for (const [tx, ty, ts] of hillSpots) hillTrees += `<g transform="translate(${tx} ${ty}) scale(${ts})"><rect x="-4" y="-24" width="8" height="24" fill="var(--trunk-dark)"/><path d="M0 -122 L26 -84 L14 -84 L34 -50 L18 -50 L40 -16 L0 -26 L-40 -16 L-18 -50 L-34 -50 L-14 -84 L-26 -84 Z" fill="var(--c-hill2)"/><path d="M0 -108 L14 -84 L4 -84 L18 -54 L2 -58 L0 -26 Z" fill="var(--c-hill)" opacity=".55"/></g>`;
  let bellOpenings = "";
  for (const tx of [812, 912]) {
    bellOpenings += `<path d="M${tx + 6} 596 V532 Q${tx + 6} 516 ${tx + 17} 500 L${tx + 19} 492 L${tx + 21} 500 Q${tx + 32} 516 ${tx + 32} 532 V596 Z"/>`;
    bellOpenings += `<path d="M${tx + 19} 498 V596 M${tx + 6} 556 H${tx + 32} M${tx + 6} 524 H${tx + 32}" fill="none" stroke="var(--c-stone2)" stroke-width="2.4" opacity=".8"/>`;
  }
  const stall = (sx, sy, colA, colB) => `<g transform="translate(${sx} ${sy})">
      <ellipse cx="0" cy="2" rx="54" ry="5" fill="var(--c-dark)" opacity=".2"/>
      <rect x="-46" y="-24" width="92" height="5" rx="2" fill="var(--c-stone2)"/>
      <rect x="-42" y="-19" width="5" height="19" fill="var(--c-stone2)"/><rect x="37" y="-19" width="5" height="19" fill="var(--c-stone2)"/>
      <path d="M-52 -24 L-40 -58 H40 L52 -24 Z" fill="${colA}"/>
      <path d="M-46 -42 H46" stroke="${colB}" stroke-width="6" opacity=".85"/>
      <rect x="-34" y="-35" width="22" height="11" rx="2" fill="var(--c-accent2)"/><rect x="-9" y="-35" width="22" height="11" rx="2" fill="var(--c-accent)"/><rect x="16" y="-35" width="20" height="11" rx="2" fill="var(--c-copper)"/>
      <g fill="var(--c-accent2)"><circle cx="-28" cy="-37" r="3.4"/><circle cx="-20" cy="-39" r="3.6"/><circle cx="-13" cy="-37" r="3.4"/></g>
      <g fill="var(--c-accent)"><circle cx="-3" cy="-37" r="3.4"/><circle cx="5" cy="-39" r="3.6"/><circle cx="12" cy="-37" r="3.4"/></g>
      <g fill="var(--c-light)"><circle cx="22" cy="-37" r="3.4"/><circle cx="30" cy="-39" r="3.6"/><circle cx="36" cy="-37" r="3.4"/></g>
    </g>`;
  const cafe = (px, py, s, col) => `<g transform="translate(${px} ${py}) scale(${s})">
      <ellipse cx="0" cy="2" rx="30" ry="4" fill="var(--c-dark)" opacity=".2"/>
      <rect x="-2" y="-34" width="4" height="34" fill="var(--c-dark)"/>
      <ellipse cx="0" cy="-36" rx="26" ry="7" fill="var(--c-stone)"/>
      <path d="M-34 -34 Q 0 -62 34 -34 Q 17 -28 0 -34 Q -17 -28 -34 -34 Z" fill="${col}"/>
      <path d="M-34 -34 Q 0 -60 34 -34" fill="none" stroke="var(--c-light)" stroke-width="2.4" opacity=".6"/>
      <path d="M-16 -40 Q 0 -60 16 -40" fill="none" stroke="var(--c-light)" stroke-width="2" opacity=".5"/>
    </g>`;
  return `
  <g id="l-city-back">
    ${ridge([[-40, 658], [220, 630], [460, 648], [700, 670], [960, 676], [1220, 658], [1460, 640], [1640, 654]], 790, "var(--c-far)")}
    <g>
      ${hill([[-40, 706], [120, 674], [280, 636], [440, 600], [560, 592], [680, 618], [780, 676], [850, 744]], 800, "var(--c-hill)")}
      <path d="M-40 716 C 140 672 300 644 460 618 C 580 614 680 646 770 706 C 640 690 520 686 400 700 C 260 716 120 734 -40 752 Z" fill="var(--c-hill2)" opacity=".55"/>
      <path d="M60 706 C 200 660 340 630 470 610 C 590 612 690 650 760 700 C 640 664 530 654 410 670 C 290 688 170 710 40 732 Z" fill="var(--c-hill)" opacity=".6"/>
      <path d="M470 610 C 540 634 620 670 690 720 M430 622 C 360 652 260 682 150 704" fill="none" stroke="var(--c-stone)" stroke-width="3" opacity=".55"/>
      ${hillTrees}
      <path d="M460 522 V608 M434 556 H486" fill="none" stroke="var(--c-light)" stroke-width="11" stroke-linecap="round"/>
      <g class="lights-layer" stroke="#ffd98a" fill="none"><path d="M460 522 V608 M434 556 H486" stroke-width="11" stroke-linecap="round"/></g>
      <ellipse class="lamp-glow" cx="460" cy="560" rx="58" ry="56"/>
      <path d="M444 608 H476 L470 592 H450 Z" fill="var(--c-stone)"/>
      <g fill="var(--c-hill2)" opacity=".7"><ellipse cx="520" cy="660" rx="14" ry="6"/><ellipse cx="580" cy="688" rx="12" ry="5"/><ellipse cx="330" cy="690" rx="15" ry="6"/></g>
    </g>
    ${skyline({ x: 690, end: 1640, base: 752, minW: 34, maxW: 62, minH: 40, maxH: 110, fills: ["var(--c-far2)", "var(--c-mid)"], win: true, winX: 15, winY: 21, seed: 641 })}
  </g>
  <g id="l-city-far">
    ${brickRow}
    ${skyline({ x: 1470, end: 1640, base: 752, minW: 30, maxW: 50, minH: 50, maxH: 120, fills: ["var(--c-mid2)", "var(--c-far2)"], win: true, winX: 14, winY: 20, seed: 642 })}
  </g>
  <g id="l-city-mid">
    <ellipse class="lamp-glow" cx="880" cy="540" rx="170" ry="140" opacity=".55"/>
    <rect x="792" y="744" width="176" height="10" fill="var(--c-stone2)"/>
    <rect x="802" y="738" width="156" height="8" fill="var(--c-stone)"/>
    <g>
      <rect x="806" y="436" width="52" height="306" fill="var(--c-stone)"/>
      <rect x="902" y="436" width="52" height="306" fill="var(--c-stone)"/>
      <rect x="806" y="436" width="12" height="306" fill="var(--c-light)" opacity=".35"/>
      <rect x="902" y="436" width="12" height="306" fill="var(--c-light)" opacity=".35"/>
      <rect x="842" y="436" width="16" height="306" fill="var(--c-stone2)" opacity=".55"/>
      <rect x="938" y="436" width="16" height="306" fill="var(--c-stone2)" opacity=".55"/>
      <g fill="var(--c-stone2)">
        <rect x="800" y="432" width="64" height="9" rx="1"/><rect x="896" y="432" width="64" height="9" rx="1"/>
        <rect x="800" y="504" width="64" height="6"/><rect x="896" y="504" width="64" height="6"/>
        <rect x="800" y="600" width="64" height="6"/><rect x="896" y="600" width="64" height="6"/>
        <rect x="800" y="660" width="64" height="6"/><rect x="896" y="660" width="64" height="6"/>
        <rect x="800" y="716" width="64" height="7"/><rect x="896" y="716" width="64" height="7"/>
      </g>
      <g fill="var(--c-arch)">${bellOpenings}</g>
      <g class="lights-layer" fill="#ffd98a">${bellOpenings}</g>
      <path d="M816 652 V624 Q830 604 844 624 V652 Z M912 652 V624 Q926 604 940 624 V652 Z" fill="var(--c-arch)" opacity=".85"/>
      <g class="lights-layer" fill="#ffd98a" opacity=".9"><path d="M816 652 V624 Q830 604 844 624 V652 Z M912 652 V624 Q926 604 940 624 V652 Z"/></g>
      <path d="M800 436 L832 330 L864 436 Z M896 436 L928 330 L960 436 Z" fill="var(--c-copper)"/>
      <path d="M832 330 L864 436 H832 Z M928 330 L960 436 H928 Z" fill="var(--c-hill2)" opacity=".35"/>
      <path d="M810 436 L832 356 M820 436 L832 384 M854 436 L832 356 M908 436 L928 356 M918 436 L928 384 M950 436 L928 356" fill="none" stroke="var(--c-light)" stroke-width="2" opacity=".3"/>
      <path d="M832 330 V296 M820 310 H844 M928 330 V296 M916 310 H940" fill="none" stroke="var(--c-accent)" stroke-width="3.6" stroke-linecap="round"/>
      <rect x="824" y="608" width="16" height="22" rx="2" fill="var(--c-arch)"/><rect x="920" y="608" width="16" height="22" rx="2" fill="var(--c-arch)"/>
      <rect x="826" y="676" width="12" height="26" rx="6" fill="var(--c-arch)"/><rect x="922" y="676" width="12" height="26" rx="6" fill="var(--c-arch)"/>
      <rect x="858" y="470" width="44" height="272" fill="var(--c-stone2)"/>
      <path d="M850 470 L880 420 L910 470 Z" fill="var(--c-stone)"/>
      <path d="M858 470 L880 428 L902 470" fill="none" stroke="var(--c-light)" stroke-width="3" opacity=".55"/>
      <rect x="878" y="404" width="4" height="18" fill="var(--c-accent)"/><rect x="870" y="412" width="20" height="4" fill="var(--c-accent)"/>
      <circle cx="880" cy="534" r="22" fill="var(--c-glass)"/>
      <circle cx="880" cy="534" r="22" fill="none" stroke="var(--c-stone2)" stroke-width="4.4"/>
      <g class="lights-layer"><circle cx="880" cy="534" r="22" fill="#ffd98a"/><circle cx="880" cy="534" r="13" fill="var(--c-stone2)" opacity=".6"/></g>
      <g fill="none" stroke="var(--c-stone2)" stroke-width="2.4"><circle cx="880" cy="534" r="13"/><path d="M880 512 V556 M858 534 H902 M864 518 L896 550 M896 518 L864 550"/></g>
      <path d="M862 744 V712 Q880 684 898 712 V744 Z" fill="var(--c-arch)"/>
      <g class="lights-layer"><path d="M862 744 V712 Q880 684 898 712 V744 Z" fill="#ffd98a" opacity=".85"/></g>
      <path d="M880 688 V744 M862 716 H898" fill="none" stroke="var(--c-stone2)" stroke-width="2.4" opacity=".9"/>
      <circle cx="880" cy="592" r="11" fill="var(--c-stone)"/><circle cx="880" cy="592" r="6" fill="var(--c-accent)" opacity=".85"/>
      <path d="M856 610 H904" fill="none" stroke="var(--c-stone2)" stroke-width="4"/>
      <path d="M796 440 L806 412 L816 440 Z M944 440 L954 412 L964 440 Z" fill="var(--c-stone2)"/>
      <rect x="850" y="568" width="12" height="34" rx="2" fill="var(--c-arch)" opacity=".85"/><rect x="898" y="568" width="12" height="34" rx="2" fill="var(--c-arch)" opacity=".85"/>
      <g class="night-gold"><path d="M850 470 L880 420 L910 470 Z"/><circle cx="880" cy="534" r="22"/></g>
    </g>
    ${plateau}
    ${roundTree(668, 764, 0.56)}
    ${roundTree(960, 764, 0.46)}
    ${conifer(1552, 766, 0.72)}
    ${conifer(1622, 764, 0.62)}
    ${lampPost(742, 752, 0.82, { side: 1 })}
    ${lampPost(1478, 752, 0.82, { side: -1 })}
  </g>
  <g id="l-city-near"></g>
  <g id="l-city-front">
    <defs>
      <linearGradient id="montreal-ground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--c-ground)"/><stop offset="1" stop-color="var(--c-ground2)"/></linearGradient>
    </defs>
    <rect x="-40" y="754" width="1680" height="150" fill="url(#montreal-ground)"/>
    <path d="M-40 760 H1640" stroke="var(--c-light)" stroke-width="4" opacity=".5"/>
    <g stroke="var(--c-ground2)" stroke-width="2" opacity=".32"><path d="M-40 786 H1640 M-40 814 H1640 M-40 840 H1640"/></g>
    <g fill="var(--c-light)" opacity=".24"><ellipse cx="120" cy="802" rx="48" ry="8"/><ellipse cx="320" cy="800" rx="48" ry="8"/><ellipse cx="520" cy="802" rx="48" ry="8"/><ellipse cx="1330" cy="800" rx="48" ry="8"/><ellipse cx="1530" cy="802" rx="48" ry="8"/></g>
    <rect x="-40" y="844" width="1680" height="56" fill="var(--c-ground2)"/>
    <rect x="-40" y="844" width="1680" height="3" fill="var(--c-light)" opacity=".45"/>
    <g stroke="var(--c-light)" stroke-width="4" stroke-dasharray="40 30" opacity=".55"><path d="M20 876 H1580"/></g>
    <g id="l-foreground-snow-accum"><path d="M-40 850 C 220 838 460 848 700 842 C 960 834 1240 846 1640 836 L1640 904 L-40 904 Z" fill="url(#l-accum-grad)"/></g>
    ${car(420, 892, 0.78, "var(--c-accent3)")}
    ${car(1330, 894, 0.78, "var(--c-brick)", { flip: true })}
    ${stall(624, 840, "var(--c-accent)", "var(--c-accent2)")}
    ${stall(1196, 838, "var(--c-accent2)", "var(--c-light)")}
    ${cafe(752, 838, 0.8, "var(--c-accent)")}
    ${cafe(1050, 838, 0.8, "var(--c-copper)")}
    ${lampPost(700, 842, 1.06, { side: 1 })}
    ${lampPost(1250, 840, 1.06, { side: -1 })}
    ${festoon(724, 722, 1228, 722, 30, 10, "var(--c-accent2)")}
    ${roundTree(160, 836, 0.86)}
    ${roundTree(1420, 834, 0.82)}
    ${conifer(1568, 834, 0.7)}
    ${bench(856, 842, 0.88, "var(--c-stone2)")}
    ${planter(950, 842, 0.84, "var(--c-stone2)", "var(--c-accent)")}
    ${planter(1116, 840, 0.82, "var(--c-stone2)", "var(--c-accent2)")}
    ${bike(1296, 838, 0.92, "var(--c-accent3)")}
    ${person(900, 840, 0.92, "var(--c-accent)")}
    ${person(934, 844, 0.78)}
    ${person(1010, 838, 0.84, "var(--c-accent3)")}
    ${person(800, 840, 0.82)}
    ${person(524, 838, 0.84)}
    ${person(490, 840, 0.68, "var(--c-accent2)")}
    ${person(1370, 838, 0.8)}
    ${person(1402, 842, 0.68, "var(--c-accent)")}
    ${person(260, 834, 0.76)}
    ${person(300, 838, 0.66, "var(--c-accent3)")}
    ${person(1150, 836, 0.78)}
    ${birdsFlock(880, 280, 0.9)}
    <g id="l-city-snow">
      ${snowCaps}
      <rect x="-40" y="750" width="1680" height="7" rx="3" fill="var(--snow)" opacity=".85"/>
      <path d="M800 436 L832 334 L864 436 Z M896 436 L928 334 L960 436 Z" fill="none" stroke="var(--snow)" stroke-width="5" opacity=".85"/>
      <rect x="800" y="432" width="64" height="7" rx="3" fill="var(--snow)" opacity=".9"/><rect x="896" y="432" width="64" height="7" rx="3" fill="var(--snow)" opacity=".9"/>
      <path d="M850 470 L880 422 L910 470" fill="none" stroke="var(--snow)" stroke-width="4" opacity=".8"/>
      <path d="M796 440 L806 414 L816 440 Z M944 440 L954 414 L964 440 Z" fill="var(--snow)" opacity=".9"/>
    </g>
  </g>`;
}

function arcade(x, top, w, h, count, fill, ratio = 0.66) {
  let out = "";
  const step = w / count;
  for (let i = 0; i < count; i += 1) {
    const aw = step * ratio;
    const ax = x + i * step + (step - aw) / 2;
    const r = aw / 2;
    const spring = top + Math.min(h - 3, r * 1.35);
    out += `<path d="M${n(ax)} ${n(top + h)} V${n(spring)} A${n(r)} ${n(r)} 0 0 1 ${n(ax + aw)} ${n(spring)} V${n(top + h)} Z" fill="${fill}"/>`;
  }
  return out;
}

function mexicoArt() {
  const random = rng(1810);
  const palaceWindows = [];
  const palaceWindowsLit = [];
  for (let i = 0; i < 11; i += 1) {
    const wx = 1109 + i * 24;
    const win = `<path d="M${wx} 730 V704 Q${wx + 7} 690 ${wx + 14} 704 V730 Z"/>`;
    palaceWindows.push(win);
    if (i % 3 !== 1) palaceWindowsLit.push(win);
  }
  let columns = "";
  for (let i = 0; i < 12; i += 1) {
    const cx = 1094 + i * 24;
    columns += `<rect x="${cx}" y="670" width="10" height="68" fill="var(--c-marble)"/><rect x="${cx + 7}" y="670" width="3" height="68" fill="var(--c-stone2)" opacity=".45"/><rect x="${cx - 2}" y="664" width="14" height="7" rx="1" fill="var(--c-light)"/><rect x="${cx - 2}" y="735" width="14" height="6" rx="1" fill="var(--c-stone)"/>`;
  }
  let domeRibs = "";
  for (const dx of [-38, -19, 0, 19, 38]) domeRibs += `<path d="M${1224 + dx} 598 C ${1224 + dx * 0.82} 558 ${1224 + dx * 0.42} 530 1224 520"/>`;
  let drumArches = "";
  for (let i = 0; i < 5; i += 1) drumArches += `<path d="M${1192 + i * 14} 642 V628 Q${1198 + i * 14} 618 ${1204 + i * 14} 628 V642 Z"/>`;
  let roofline = "";
  for (let i = 0; i < 8; i += 1) roofline += `<path d="M${1090 + i * 38} 650 l6 -11 l6 11 Z"/><rect x="${1095 + i * 38}" y="650" width="3" height="9"/>`;
  let paving = "";
  for (let i = 0; i < 34; i += 1) paving += `<ellipse cx="${n(-20 + random() * 1680)}" cy="${n(766 + random() * 74)}" rx="${n(9 + random() * 13)}" ry="${n(2 + random() * 2)}" fill="var(--c-ground2)" opacity=".4"/>`;
  const edificio = (x, top, w, h, fill, seed, awning) => {
    const cols = Math.max(2, Math.floor((w - 12) / 17));
    const rows = Math.max(2, Math.floor((h - 52) / 24));
    let out = `<rect x="${n(x)}" y="${n(top)}" width="${n(w)}" height="${n(h)}" fill="${fill}"/>`;
    out += `<rect x="${n(x + w * 0.8)}" y="${n(top)}" width="${n(w * 0.2)}" height="${n(h)}" fill="var(--c-dark)" opacity=".14"/>`;
    out += `<rect x="${n(x - 3)}" y="${n(top - 6)}" width="${n(w + 6)}" height="8" rx="1.5" fill="var(--c-stone2)"/>`;
    out += `<rect x="${n(x)}" y="${n(top + 2)}" width="${n(w)}" height="4" fill="var(--c-light)" opacity=".5"/>`;
    out += facade(x + 6, top + 14, w - 12, h - 52, { cols, rows, mx: 3, my: 3, gx: 4, gy: 5, lit: 0.5, seed });
    out += `<g class="lights-layer">${facade(x + 6, top + 14, w - 12, h - 52, { cols, rows, mx: 3, my: 3, gx: 4, gy: 5, lit: 0.8, seed: seed + 2 })}</g>`;
    out += `<rect x="${n(x + 4)}" y="${n(top + h - 32)}" width="${n(w - 8)}" height="28" rx="2" fill="var(--c-arch)" opacity=".78"/>`;
    out += `<rect class="win-lit" x="${n(x + 8)}" y="${n(top + h - 27)}" width="${n(w * 0.42)}" height="20" rx="1.5"/>`;
    out += `<path d="M${n(x + 4)} ${n(top + h - 34)} H${n(x + w - 4)} L${n(x + w)} ${n(top + h - 44)} H${n(x + 8)} Z" fill="${awning}"/>`;
    return out;
  };
  const blockRow = (startX, endX, seedBase, minH, maxH) => {
    let out = "";
    let bx = startX;
    let bi = 0;
    const br = rng(seedBase);
    const bf = ["var(--c-mid)", "var(--c-mid2)", "var(--c-cream)", "var(--c-stone)"];
    const af = ["var(--c-roof)", "var(--c-accent3)", "var(--c-accent)", "var(--c-green)"];
    while (bx < endX - 30) {
      const bw = 54 + br() * 28;
      const bh = minH + br() * (maxH - minH);
      out += edificio(bx, 752 - bh, bw, bh, bf[bi % bf.length], seedBase + bi * 11, af[bi % af.length]);
      bx += bw + 2;
      bi += 1;
    }
    return out;
  };
  const leftBlocks = blockRow(46, 386, 1551, 74, 148);
  const rightBlocks = blockRow(1384, 1664, 1577, 64, 128);
  const stall = (sx, sy, colA, colB) => `<g transform="translate(${sx} ${sy})">
      <ellipse cx="0" cy="2" rx="54" ry="5" fill="var(--c-dark)" opacity=".2"/>
      <rect x="-46" y="-24" width="92" height="5" rx="2" fill="var(--c-arch)"/>
      <rect x="-42" y="-19" width="5" height="19" fill="var(--c-arch)"/><rect x="37" y="-19" width="5" height="19" fill="var(--c-arch)"/>
      <path d="M-52 -24 L-40 -58 H40 L52 -24 Z" fill="${colA}"/>
      <path d="M-46 -42 H46" stroke="${colB}" stroke-width="6" opacity=".85"/>
      <path d="M-40 -58 Q 0 -68 40 -58" fill="none" stroke="var(--c-dark)" stroke-width="2" opacity=".3"/>
      <rect x="-34" y="-35" width="22" height="11" rx="2" fill="var(--c-accent)"/><rect x="-9" y="-35" width="22" height="11" rx="2" fill="var(--c-accent3)"/><rect x="16" y="-35" width="20" height="11" rx="2" fill="var(--c-accent2)"/>
      <g fill="var(--c-accent2)"><circle cx="-28" cy="-37" r="3.4"/><circle cx="-20" cy="-39" r="3.6"/><circle cx="-13" cy="-37" r="3.4"/></g>
      <g fill="var(--c-accent3)"><circle cx="-3" cy="-37" r="3.4"/><circle cx="5" cy="-39" r="3.6"/><circle cx="12" cy="-37" r="3.4"/></g>
      <g fill="var(--c-light)"><circle cx="22" cy="-37" r="3.4"/><circle cx="30" cy="-39" r="3.6"/><circle cx="36" cy="-37" r="3.4"/></g>
    </g>`;
  const stroll = (px, py, s, fill, hat) => `${person(px, py, s, fill)}<g transform="translate(${px} ${py}) scale(${s})"><ellipse cx="0" cy="-39" rx="15" ry="3.8" fill="${hat}"/><ellipse cx="0" cy="-44" rx="8" ry="6" fill="${hat}"/><rect x="-8" y="-41" width="16" height="2.4" fill="var(--c-accent3)"/></g>`;
  return `
  <g id="l-city-back">
    ${ridge([[-40, 650], [220, 620], [460, 636], [700, 660], [960, 668], [1220, 650], [1460, 632], [1640, 648]], 790, "var(--c-far)")}
    ${ridge([[-40, 698], [270, 674], [540, 690], [820, 702], [1100, 688], [1380, 696], [1640, 682]], 790, "var(--c-far2)", { opacity: 0.8 })}
    ${skyline({ x: 360, end: 836, base: 752, minW: 30, maxW: 54, minH: 34, maxH: 96, fills: ["var(--c-far2)", "var(--c-far)"], win: true, winX: 14, winY: 20, seed: 551 })}
    <g opacity=".92">
      <rect x="220" y="688" width="76" height="64" fill="var(--c-far2)"/>
      <rect x="230" y="664" width="56" height="26" fill="var(--c-far2)"/>
      <path d="M224 666 Q 258 636 292 666 Z" fill="var(--c-far)"/>
      <rect x="252" y="634" width="12" height="34" fill="var(--c-far2)"/>
      <path d="M250 636 Q 258 620 266 636 Z" fill="var(--c-far)"/>
      <path d="M258 622 V608 M252 614 H264" fill="none" stroke="var(--c-far)" stroke-width="2.4"/>
      <path d="M246 752 V724 Q 258 706 270 724 V752 Z" fill="var(--c-far)" opacity=".55"/>
    </g>
  </g>
  <g id="l-city-far">
    ${leftBlocks}
    <g>
      <ellipse class="lamp-glow" cx="1224" cy="570" rx="220" ry="150" opacity=".55"/>
      <rect x="1064" y="744" width="332" height="10" fill="var(--c-stone2)"/>
      <rect x="1072" y="738" width="316" height="8" fill="var(--c-stone)"/>
      <rect x="1086" y="664" width="276" height="76" fill="var(--c-marble)"/>
      <rect x="1090" y="676" width="268" height="64" fill="var(--c-stone2)" opacity=".55"/>
      ${columns}
      <g fill="var(--c-arch)">${palaceWindows.join("")}</g>
      <g class="lights-layer" fill="#ffd98a">${palaceWindowsLit.join("")}</g>
      <rect x="1080" y="650" width="288" height="16" fill="var(--c-light)"/>
      <rect x="1080" y="650" width="288" height="4" fill="var(--c-light)" opacity=".9"/>
      <rect x="1080" y="662" width="288" height="4" fill="var(--c-stone2)" opacity=".6"/>
      <g fill="var(--c-light)">${roofline}</g>
      <rect x="1186" y="600" width="76" height="52" fill="var(--c-cream)"/>
      <g fill="var(--c-arch)">${drumArches}</g>
      <g class="lights-layer" fill="#ffd98a">${drumArches}</g>
      <rect x="1184" y="596" width="80" height="7" rx="2" fill="var(--c-stone2)"/>
      <path d="M1180 598 C 1180 548 1200 522 1224 518 C 1248 522 1268 548 1268 598 Z" fill="var(--c-dome)"/>
      <path d="M1224 518 C 1248 522 1268 548 1268 598 H1224 Z" fill="var(--c-dome2)" opacity=".45"/>
      <g fill="none" stroke="var(--c-dome2)" stroke-width="2.4" opacity=".75">${domeRibs}</g>
      <path d="M1194 566 C 1206 540 1220 528 1236 522" fill="none" stroke="var(--c-light)" stroke-width="4" stroke-linecap="round" opacity=".4"/>
      <rect x="1216" y="496" width="16" height="24" fill="var(--c-gold)"/>
      <path d="M1212 498 Q 1224 480 1236 498 Z" fill="var(--c-gold)"/>
      <path d="M1224 482 V464" fill="none" stroke="var(--c-accent2)" stroke-width="2.6"/>
      <circle cx="1224" cy="462" r="4.4" fill="var(--c-accent2)"/>
      <rect x="1098" y="636" width="46" height="28" fill="var(--c-cream)"/>
      <path d="M1094 634 C 1094 612 1108 600 1121 598 C 1134 600 1148 612 1148 634 Z" fill="var(--c-dome)"/>
      <path d="M1104 634 C 1104 616 1112 606 1121 602 C 1130 606 1138 616 1138 634" fill="none" stroke="var(--c-dome2)" stroke-width="2" opacity=".7"/>
      <rect x="1117" y="584" width="8" height="16" fill="var(--c-gold)"/>
      <path d="M1121 584 V572" fill="none" stroke="var(--c-accent2)" stroke-width="2"/>
      <rect x="1304" y="636" width="46" height="28" fill="var(--c-cream)"/>
      <path d="M1300 634 C 1300 612 1314 600 1327 598 C 1340 600 1354 612 1354 634 Z" fill="var(--c-dome)"/>
      <path d="M1314 634 C 1314 616 1322 606 1327 602 C 1336 606 1344 616 1344 634" fill="none" stroke="var(--c-dome2)" stroke-width="2" opacity=".7"/>
      <rect x="1323" y="584" width="8" height="16" fill="var(--c-gold)"/>
      <path d="M1327 584 V572" fill="none" stroke="var(--c-accent2)" stroke-width="2"/>
      <rect x="1186" y="690" width="76" height="50" fill="var(--c-marble)"/>
      <path d="M1196 738 V714 Q 1224 688 1252 714 V738 Z" fill="var(--c-arch)"/>
      <g class="lights-layer"><path d="M1196 738 V714 Q 1224 688 1252 714 V738 Z" fill="#ffd98a"/></g>
      <path d="M1224 692 V738 M1196 716 H1252" fill="none" stroke="var(--c-marble)" stroke-width="2.4" opacity=".85"/>
      <path d="M1184 692 L1224 664 L1264 692 Z" fill="var(--c-light)"/>
      <circle cx="1224" cy="684" r="6" fill="var(--c-gold)"/>
      <g fill="var(--c-arch)"><rect x="1084" y="718" width="14" height="20" rx="2"/><rect x="1350" y="718" width="14" height="20" rx="2"/></g>
      <rect x="1080" y="742" width="288" height="6" fill="var(--c-stone)"/>
    </g>
    ${rightBlocks}
  </g>
  <g id="l-city-mid">
    <ellipse class="lamp-glow" cx="860" cy="376" rx="130" ry="120" opacity=".55"/>
    <rect x="782" y="738" width="156" height="14" fill="var(--c-stone2)"/>
    <rect x="796" y="730" width="128" height="9" fill="var(--c-stone)"/>
    <rect x="812" y="722" width="96" height="9" fill="var(--c-stone2)"/>
    <rect x="824" y="674" width="72" height="48" fill="var(--c-stone2)"/>
    <rect x="824" y="674" width="14" height="48" fill="var(--c-light)" opacity=".35"/>
    <rect x="818" y="666" width="84" height="9" rx="1.5" fill="var(--c-stone)"/>
    <rect x="840" y="688" width="40" height="20" rx="2" fill="var(--c-stone)"/>
    <rect x="846" y="692" width="28" height="4" fill="var(--c-accent2)"/><rect x="846" y="699" width="28" height="4" fill="var(--c-accent2)" opacity=".7"/>
    <path d="M850 722 V702 Q 860 688 870 702 V722 Z" fill="var(--c-arch)"/>
    <g class="lights-layer"><path d="M850 722 V702 Q 860 688 870 702 V722 Z" fill="#ffd98a"/></g>
    <rect x="846" y="458" width="28" height="210" fill="var(--c-stone)"/>
    <rect x="846" y="458" width="8" height="210" fill="var(--c-light)" opacity=".45"/>
    <rect x="866" y="458" width="8" height="210" fill="var(--c-stone2)" opacity=".55"/>
    <path d="M852 668 V462 M858 668 V462 M864 668 V462 M870 668 V462" fill="none" stroke="var(--c-stone2)" stroke-width="1.6" opacity=".45"/>
    <rect x="836" y="440" width="48" height="18" rx="3" fill="var(--c-stone2)"/>
    <rect x="832" y="432" width="56" height="9" rx="2" fill="var(--c-light)"/>
    <rect x="840" y="424" width="40" height="8" rx="2" fill="var(--c-stone2)"/>
    <g fill="var(--c-gold)">
      <path d="M852 426 C 847 404 849 382 853 366 L867 366 C 871 382 873 404 868 426 Z"/>
      <path d="M861 426 C 865 404 867 382 865 366 H867 C 871 382 873 404 868 426 Z" fill="var(--c-accent2)" opacity=".55"/>
      <path d="M848 368 C 845 350 851 338 860 334 C 869 338 875 350 872 368 Z"/>
      <circle cx="860" cy="324" r="10"/>
      <path d="M846 356 C 824 346 800 346 782 356 C 798 364 818 374 842 382 Z"/>
      <path d="M874 356 C 896 346 920 346 938 356 C 922 364 902 374 878 382 Z"/>
      <path d="M873 352 C 886 340 896 328 902 316" fill="none" stroke="var(--c-gold)" stroke-width="6" stroke-linecap="round"/>
      <circle cx="906" cy="310" r="9" fill="none" stroke="var(--c-accent2)" stroke-width="4"/>
      <path d="M847 356 C 838 372 832 388 830 402" fill="none" stroke="var(--c-gold)" stroke-width="5.4" stroke-linecap="round"/>
    </g>
    <g fill="none" stroke="var(--c-accent2)" stroke-width="1.9" opacity=".7"><path d="M800 354 C 814 352 830 356 842 364 M794 360 C 812 358 828 364 840 372 M920 354 C 906 352 890 356 878 364 M926 360 C 908 358 892 364 880 372 M853 378 C 852 394 853 410 856 422 M867 378 C 868 394 867 410 864 422"/></g>
    <circle cx="860" cy="318" r="17" fill="none" stroke="var(--c-accent2)" stroke-width="2.6" opacity=".9"/>
    <g fill="var(--c-accent2)"><circle cx="847" cy="306" r="3"/><circle cx="853" cy="300" r="3"/><circle cx="860" cy="298" r="3"/><circle cx="867" cy="300" r="3"/><circle cx="873" cy="306" r="3"/></g>
    ${roundTree(322, 764, 0.66)}
    ${roundTree(506, 764, 0.68)}
    ${palm(682, 760, 0.5, { flip: true })}
    ${palm(1330, 764, 0.56)}
    ${roundTree(1478, 764, 0.62)}
    ${roundTree(1604, 760, 0.56)}
    ${lampPost(748, 754, 0.86, { side: 1 })}
    ${lampPost(982, 754, 0.86, { side: -1 })}
    ${lampPost(1306, 754, 0.86, { side: -1 })}
  </g>
  <g id="l-city-near"></g>
  <g id="l-city-front">
    <defs>
      <linearGradient id="mexico-ground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--c-ground)"/><stop offset="1" stop-color="var(--c-ground2)"/></linearGradient>
    </defs>
    <rect x="-40" y="756" width="1680" height="148" fill="url(#mexico-ground)"/>
    <path d="M-40 762 H1640" stroke="var(--c-light)" stroke-width="4" opacity=".35"/>
    <g stroke="var(--c-ground2)" stroke-width="2" opacity=".32"><path d="M-40 792 H1640 M-40 828 H1640 M-40 866 H1640"/></g>
    <g fill="var(--c-light)" opacity=".25"><ellipse cx="120" cy="812" rx="52" ry="9"/><ellipse cx="310" cy="810" rx="52" ry="9"/><ellipse cx="500" cy="812" rx="52" ry="9"/><ellipse cx="690" cy="810" rx="52" ry="9"/><ellipse cx="1190" cy="812" rx="52" ry="9"/><ellipse cx="1380" cy="810" rx="52" ry="9"/><ellipse cx="1560" cy="812" rx="52" ry="9"/></g>
    <rect x="-40" y="846" width="1680" height="58" fill="var(--c-ground2)"/>
    <rect x="-40" y="846" width="1680" height="3" fill="var(--c-light)" opacity=".45"/>
    <g stroke="var(--c-light)" stroke-width="4" stroke-dasharray="40 30" opacity=".55"><path d="M20 878 H1580"/></g>
    ${paving}
    ${puddles([[770, 830, 44, 6], [1006, 856, 64, 8], [1180, 832, 38, 6], [900, 892, 48, 6]])}
    ${car(470, 890, 0.82, "var(--c-green)", { taxi: true })}
    ${car(1026, 894, 0.82, "var(--c-accent3)", { taxi: true, flip: true })}
    ${car(1440, 890, 0.78, "var(--c-accent2)", { flip: true })}
    ${stall(624, 840, "var(--c-accent)", "var(--c-accent2)")}
    ${stall(1108, 838, "var(--c-accent3)", "var(--c-light)")}
    ${lampPost(742, 840, 1.08, { side: 1 })}
    ${lampPost(1290, 838, 1.08, { side: -1 })}
    ${festoon(766, 706, 1268, 706, 34, 11, "var(--c-accent3)")}
    ${festoon(64, 712, 690, 712, 30, 10, "var(--c-accent2)")}
    ${blossomTree(700, 826, 0.84)}
    ${blossomTree(1322, 828, 0.86)}
    ${palm(408, 822, 0.8)}
    ${palm(1596, 824, 0.82, { flip: true })}
    ${roundTree(180, 830, 0.86)}
    ${roundTree(1522, 834, 0.82)}
    ${bench(760, 836, 0.9, "var(--c-stone2)")}
    ${bench(1224, 836, 0.9, "var(--c-stone2)")}
    ${planter(840, 838, 0.86, "var(--c-stone2)", "var(--c-accent)")}
    ${planter(1128, 838, 0.82, "var(--c-stone2)", "var(--c-accent2)")}
    ${planter(966, 840, 0.8, "var(--c-stone2)", "var(--c-accent3)")}
    ${bike(1188, 834, 0.94, "var(--c-accent2)")}
    ${stroll(890, 840, 0.94, "var(--c-dark)", "var(--c-accent2)")}
    ${stroll(926, 844, 0.8, "var(--c-accent)", "var(--c-accent2)")}
    ${stroll(1036, 836, 0.86, "var(--c-accent3)", "var(--c-accent2)")}
    ${stroll(956, 834, 0.88, "var(--c-accent2)", "var(--c-dark)")}
    ${person(800, 838, 0.86, "var(--c-accent)")}
    ${person(832, 842, 0.72)}
    ${person(720, 836, 0.8)}
    ${person(1008, 838, 0.74, "var(--c-accent3)")}
    ${person(1366, 836, 0.8)}
    ${person(1398, 840, 0.68, "var(--c-accent)")}
    ${person(332, 832, 0.78, "var(--c-accent2)")}
    ${person(364, 836, 0.68)}
    ${person(1196, 832, 0.76, "var(--c-accent3)")}
    <g fill="var(--c-dark)" opacity=".7"><ellipse cx="1090" cy="852" rx="5" ry="3.4"/><circle cx="1085" cy="847" r="2.4"/><ellipse cx="1108" cy="856" rx="5" ry="3.4"/><circle cx="1113" cy="851" r="2.4"/></g>
    ${birdsFlock(560, 310, 1.05)}
    ${birdsFlock(1210, 250, 0.8)}
  </g>`;
}

function havanaArt() {
  const random = rng(1519);
  const fills = ["var(--c-h1)", "var(--c-h2)", "var(--c-h3)", "var(--c-h4)", "var(--c-h5)"];
  let row = "";
  let hx = 18;
  let hi = 0;
  while (hx < 900) {
    const hw = 62 + random() * 24;
    const hh = 84 + random() * 44;
    const top = 744 - hh;
    row += `<rect x="${n(hx)}" y="${n(top)}" width="${n(hw)}" height="${n(hh)}" fill="${fills[hi % fills.length]}"/>`;
    row += `<rect x="${n(hx + hw * 0.82)}" y="${n(top)}" width="${n(hw * 0.18)}" height="${n(hh)}" fill="var(--c-dark)" opacity=".13"/>`;
    row += `<rect x="${n(hx - 3)}" y="${n(top - 4)}" width="${n(hw + 6)}" height="8" fill="var(--c-light)" opacity=".7"/>`;
    row += facade(hx + 6, top + 16, hw - 12, hh - 62, { cols: 3, rows: 2, mx: 5, my: 5, gx: 6, gy: 8, lit: 0.56, seed: 900 + hi });
    row += `<path d="M${n(hx + 8)} ${n(top + 52)} H${n(hx + hw - 8)}" stroke="var(--c-dark)" stroke-width="3" opacity=".65"/>`;
    row += `<g fill="var(--c-dark)" opacity=".45"><rect x="${n(hx + 9)}" y="${n(top + 56)}" width="2" height="8"/><rect x="${n(hx + 21)}" y="${n(top + 56)}" width="2" height="8"/><rect x="${n(hx + 33)}" y="${n(top + 56)}" width="2" height="8"/><rect x="${n(hx + 45)}" y="${n(top + 56)}" width="2" height="8"/><rect x="${n(hx + 57)}" y="${n(top + 56)}" width="2" height="8"/><rect x="${n(hx + 69)}" y="${n(top + 56)}" width="2" height="8"/></g>`;
    row += `<g fill="var(--c-accent2)" opacity=".85"><rect x="${n(hx + 2)}" y="${n(top + 20)}" width="4" height="13"/><rect x="${n(hx + hw - 6)}" y="${n(top + 20)}" width="4" height="13"/></g>`;
    row += `<path d="M${n(hx + 8)} ${n(top + 32)} Q ${n(hx + hw / 2)} ${n(top + 40)} ${n(hx + hw - 8)} ${n(top + 32)}" fill="none" stroke="var(--c-dark)" stroke-width="1.6" opacity=".45"/>`;
    if (hi % 3 === 0) row += `<g><rect x="${n(hx + hw * 0.2)}" y="${n(top + 34)}" width="8" height="11" rx="1" fill="var(--c-accent)"/><rect x="${n(hx + hw * 0.42)}" y="${n(top + 36)}" width="7" height="10" rx="1" fill="var(--c-light)"/><rect x="${n(hx + hw * 0.62)}" y="${n(top + 35)}" width="8" height="10" rx="1" fill="var(--c-accent3)"/></g>`;
    row += arcade(hx + 6, 704, hw - 12, 40, 3, "var(--c-arch)", 0.62);
    row += `<g class="lights-layer">${arcade(hx + 6, 704, hw - 12, 40, 3, "#ffd98a", 0.62)}</g>`;
    row += `<rect x="${n(hx + hw * 0.42)}" y="${n(top + 12)}" width="16" height="4" fill="var(--c-light)" opacity=".6"/>`;
    row += `<rect x="${n(hx)}" y="${n(top + 58)}" width="${n(hw)}" height="3" fill="var(--c-dark)" opacity=".22"/>`;
    row += `<rect x="${n(hx)}" y="${n(top + 1)}" width="4" height="${n(hh)}" fill="var(--c-light)" opacity=".28"/>`;
    row += `<ellipse class="lamp-glow" cx="${n(hx + hw * 0.5)}" cy="704" rx="${n(hw * 0.42)}" ry="22"/>`;
    if (hi % 4 === 1) row += `<path d="M${n(hx + 4)} 712 L${n(hx + 14)} 694 H${n(hx + hw - 14)} L${n(hx + hw - 4)} 712 Z" fill="var(--c-accent2)" opacity=".85"/><path d="M${n(hx + 10)} 712 L${n(hx + 16)} 694 M${n(hx + hw * 0.5)} 712 L${n(hx + hw * 0.5)} 694 M${n(hx + hw - 10)} 712 L${n(hx + hw - 16)} 694" stroke="var(--c-light)" stroke-width="3" opacity=".55"/><path d="M${n(hx + 4)} 712 H${n(hx + hw - 4)}" stroke="var(--c-dark)" stroke-width="2" opacity=".4"/>`;
    if (hi % 4 === 2) row += `<g><rect x="${n(hx + hw * 0.2)}" y="${n(top - 16)}" width="${n(hw * 0.6)}" height="14" rx="2" fill="var(--c-stone2)"/><path d="M${n(hx + hw * 0.24)} ${n(top - 16)} V${n(top - 9)} H${n(hx + hw * 0.76)} V${n(top - 16)}" fill="none" stroke="var(--c-dark)" stroke-width="1.8" opacity=".5"/><rect x="${n(hx + hw * 0.62)}" y="${n(top - 26)}" width="12" height="10" rx="2" fill="var(--c-accent2)"/></g>`;
    if (hi % 4 === 3) row += `<g><path d="M${n(hx + 8)} ${n(top + 20)} Q ${n(hx + hw * 0.5)} ${n(top + 34)} ${n(hx + hw - 8)} ${n(top + 26)}" fill="none" stroke="var(--c-dark)" stroke-width="1.6" opacity=".5"/><rect x="${n(hx + hw * 0.22)}" y="${n(top + 24)}" width="9" height="12" fill="var(--c-accent3)"/><rect x="${n(hx + hw * 0.4)}" y="${n(top + 28)}" width="8" height="11" fill="var(--c-light)"/><rect x="${n(hx + hw * 0.56)}" y="${n(top + 27)}" width="9" height="11" fill="var(--c-accent)"/><rect x="${n(hx + hw * 0.72)}" y="${n(top + 25)}" width="8" height="11" fill="var(--c-accent2)"/></g>`;
    hx += hw + 2;
    hi += 1;
  }
  let capCols = "";
  for (let i = 0; i < 10; i += 1) {
    const cx = 1000 + i * 20;
    capCols += `<rect x="${cx}" y="654" width="9" height="84" fill="var(--c-light)"/><rect x="${cx + 6}" y="654" width="3" height="84" fill="var(--c-stone2)" opacity=".4"/>`;
  }
  let wheelSpokes = "";
  let busWindows = "";
  for (let i = 0; i < 6; i += 1) busWindows += `<rect x="${-68 + i * 22}" y="-44" width="17" height="18" rx="3"/>`;
  for (let i = 0; i < 4; i += 1) {
    const a = (i / 4) * Math.PI * 2 + 0.6;
    wheelSpokes += `M614 776 L${n(614 + Math.cos(a) * 12)} ${n(776 + Math.sin(a) * 12)} `;
  }
  return `
  <g id="l-city-back">
    ${ridge([[-40, 654], [240, 632], [500, 646], [760, 664], [1020, 668], [1280, 652], [1500, 638], [1640, 650]], 780, "var(--c-far)")}
    ${ridge([[-40, 702], [270, 678], [540, 692], [820, 702], [1100, 688], [1380, 696], [1640, 682]], 780, "var(--c-far2)", { opacity: 0.8 })}
  </g>
  <g id="l-city-far">
    ${skyline({ x: 420, end: 500, base: 752, minW: 30, maxW: 48, minH: 50, maxH: 110, fills: ["var(--c-mid)", "var(--c-far2)"], win: true, winX: 14, winY: 20, seed: 541 })}
    ${skyline({ x: 900, end: 1640, base: 752, minW: 30, maxW: 58, minH: 44, maxH: 128, fills: ["var(--c-mid2)", "var(--c-mid)", "var(--c-far2)"], win: true, winX: 15, winY: 21, seed: 542 })}
    ${row}
    <g>
      <ellipse class="lamp-glow" cx="1105" cy="540" rx="140" ry="110" opacity=".5"/>
      <rect x="940" y="694" width="54" height="58" fill="var(--c-stone)"/>
      <rect x="1216" y="694" width="54" height="58" fill="var(--c-stone)"/>
      <rect x="984" y="632" width="242" height="120" fill="var(--c-stone2)" opacity=".75"/>
      ${capCols}
      <rect x="984" y="620" width="242" height="16" fill="var(--c-light)"/>
      <rect x="984" y="646" width="242" height="8" fill="var(--c-stone2)" opacity=".6"/>
      <rect x="1050" y="566" width="112" height="56" fill="var(--c-stone)"/>
      <path d="M1054 588 V572 M1068 588 V572 M1082 588 V572 M1096 588 V572 M1110 588 V572 M1124 588 V572 M1138 588 V572 M1152 588 V572" stroke="var(--c-stone2)" stroke-width="4" opacity=".6"/>
      <rect x="1044" y="558" width="124" height="12" fill="var(--c-light)"/>
      <path d="M1048 560 C 1048 498 1078 468 1105 466 C 1132 468 1162 498 1162 560 Z" fill="var(--c-light)"/>
      <path d="M1054 556 C 1054 498 1082 472 1105 468 C 1128 472 1156 498 1156 556 Z" fill="var(--c-stone2)" opacity=".5"/>
      <g fill="none" stroke="var(--c-stone2)" stroke-width="2.2" opacity=".7"><path d="M1080 558 C 1080 506 1094 478 1105 468 M1105 558 V468 M1130 558 C 1130 506 1116 478 1105 468"/></g>
      <rect x="1095" y="440" width="20" height="28" fill="var(--c-light)"/>
      <path d="M1091 442 Q 1105 426 1119 442 Z" fill="var(--c-stone2)"/>
      <path d="M1105 428 V410" stroke="var(--c-stone2)" stroke-width="3"/>
      <circle cx="1105" cy="406" r="5" fill="var(--c-accent3)"/>
      <g fill="none" stroke="var(--c-stone2)" stroke-width="2" opacity=".75"><path d="M1092 466 C 1092 502 1098 528 1105 538 M1118 466 C 1118 502 1112 528 1105 538 M1078 490 C 1078 514 1084 534 1092 546 M1132 490 C 1132 514 1126 534 1118 546"/><path d="M1054 536 H1156 M1060 512 H1150 M1072 488 H1138"/></g>
      <circle cx="1105" cy="506" r="13" fill="var(--c-stone)" opacity=".8"/><circle cx="1105" cy="506" r="8" fill="var(--c-stone2)" opacity=".8"/>
      <g fill="var(--c-stone2)" opacity=".8"><circle cx="1058" cy="556" r="4"/><circle cx="1074" cy="553" r="4"/><circle cx="1136" cy="553" r="4"/><circle cx="1152" cy="556" r="4"/><rect x="1099" y="446" width="3" height="12"/><rect x="1108" y="446" width="3" height="12"/></g>
      <g><path d="M1014 622 L1105 594 L1196 622 Z" fill="var(--c-stone)"/><g fill="var(--c-stone2)" opacity=".7"><circle cx="1068" cy="614" r="4.4"/><circle cx="1088" cy="609" r="4.8"/><circle cx="1105" cy="607" r="5"/><circle cx="1122" cy="609" r="4.8"/><circle cx="1142" cy="614" r="4.4"/><path d="M1040 619 H1170" stroke="var(--c-stone2)" stroke-width="2"/></g></g>
      <g fill="var(--c-stone2)" opacity=".85"><rect x="986" y="628" width="6" height="58"/><rect x="1218" y="628" width="6" height="58"/></g>
      <g fill="var(--c-accent)" opacity=".8"><rect x="1088" y="734" width="34" height="5" rx="2"/></g>
      <path d="M984 736 H1226" stroke="var(--c-light)" stroke-width="3" opacity=".55"/>
      <ellipse class="lamp-glow" cx="1105" cy="440" rx="90" ry="60" opacity=".5"/>
      <path d="M996 622 L1105 588 L1214 622 Z" fill="var(--c-light)"/>
      <path d="M1018 619 L1105 594 L1192 619 Z" fill="var(--c-stone)" opacity=".8"/>
      <circle cx="1105" cy="610" r="7" fill="var(--c-accent2)"/>
      <g>
        <path d="M964 694 V640 M1246 694 V640" stroke="var(--c-dark)" stroke-width="2.4"/>
        <g><rect x="966" y="642" width="30" height="16" fill="var(--c-accent2)"/><rect x="966" y="647" width="30" height="3" fill="var(--c-light)"/><rect x="966" y="653" width="30" height="3" fill="var(--c-light)"/><path d="M966 642 L982 650 L966 658 Z" fill="var(--c-accent)"/></g>
        <g><rect x="1248" y="642" width="30" height="16" fill="var(--c-accent2)"/><rect x="1248" y="647" width="30" height="3" fill="var(--c-light)"/><rect x="1248" y="653" width="30" height="3" fill="var(--c-light)"/><path d="M1248 642 L1264 650 L1248 658 Z" fill="var(--c-accent)"/></g>
      </g>
      <g fill="var(--c-arch)" opacity=".75"><rect x="1080" y="650" width="14" height="22" rx="2"/><rect x="1116" y="650" width="14" height="22" rx="2"/><rect x="1020" y="698" width="12" height="20" rx="2"/><rect x="1044" y="698" width="12" height="20" rx="2"/><rect x="1154" y="698" width="12" height="20" rx="2"/><rect x="1178" y="698" width="12" height="20" rx="2"/></g>
      <g class="lights-layer" fill="#ffd98a"><rect x="1080" y="650" width="14" height="22" rx="2"/><rect x="1116" y="650" width="14" height="22" rx="2"/><rect x="1020" y="698" width="12" height="20" rx="2"/><rect x="1044" y="698" width="12" height="20" rx="2"/><rect x="1154" y="698" width="12" height="20" rx="2"/><rect x="1178" y="698" width="12" height="20" rx="2"/></g>
      <rect x="968" y="736" width="280" height="10" fill="var(--c-stone)"/>
      <rect x="952" y="746" width="312" height="8" fill="var(--c-stone2)"/>
    </g>
  </g>
  <g id="l-city-mid">
    ${roundTree(452, 764, 0.52)}
    ${lampPost(926, 750, 0.8, { side: 1 })}
  </g>
  <g id="l-city-near"></g>
  <g id="l-city-front">
    <defs>
      <linearGradient id="havana-water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--c-water)"/><stop offset="1" stop-color="var(--c-water2)"/></linearGradient>
    </defs>
    <rect x="-40" y="772" width="1680" height="130" fill="url(#havana-water)"/>
    <path d="M-40 812 Q 200 802 420 814 T 860 812 T 1300 816 T 1640 810" fill="none" stroke="var(--c-water2)" stroke-width="5" opacity=".38"/>
    <path d="M-40 856 Q 240 850 480 860 T 980 858 T 1440 860 T 1640 854" fill="none" stroke="var(--c-water2)" stroke-width="6" opacity=".32"/>
    <rect x="-40" y="740" width="1680" height="34" fill="var(--c-malc)"/>
    <path d="M-40 744 H1640" stroke="var(--c-light)" stroke-width="3" opacity=".35"/>
    <path d="M-40 774 H1640" stroke="var(--c-light)" stroke-width="4" opacity=".45"/>
    <g fill="none" stroke="var(--c-light)" stroke-width="4" stroke-linecap="round" opacity=".75">
      <path d="M520 770 q 26 -14 54 -2 M566 758 q 18 -18 42 -8 M1318 768 q 28 -14 56 -2 M1368 756 q 18 -16 40 -8 M176 772 q 26 -12 50 -2"/>
    </g>
    <g fill="var(--c-light)" opacity=".8"><circle cx="584" cy="746" r="3.2"/><circle cx="596" cy="740" r="2.2"/><circle cx="1392" cy="744" r="3"/><circle cx="1404" cy="738" r="2.2"/><circle cx="238" cy="748" r="2.6"/><circle cx="596" cy="752" r="2"/></g>
    <g fill="none" stroke="var(--c-light)" stroke-width="2.6" stroke-linecap="round" opacity=".55"><path d="M560 762 l10 -8 M574 750 l8 -8 M1356 760 l10 -8 M1372 748 l8 -8 M216 764 l8 -8"/></g>
    <g stroke="var(--c-light)" stroke-linecap="round" opacity=".25">
      <path d="M880 806 h54 M1000 838 h66 M1180 812 h52 M1340 854 h62 M1460 816 h46 M960 880 h56" stroke-width="3"/>
    </g>
    <g transform="translate(716 838)">
      <ellipse cx="0" cy="14" rx="96" ry="6" fill="var(--c-dark)" opacity=".25"/>
      <path d="M-88 2 C-90 -12 -78 -20 -54 -22 L-34 -38 C-12 -44 30 -44 52 -36 L74 -22 C90 -18 94 -8 90 4 L82 10 H-80 Z" fill="var(--c-accent)"/>
      <path d="M-34 -38 C-12 -44 30 -44 52 -36 L40 -22 H-48 Z" fill="var(--c-glass)"/>
      <path d="M-84 -4 H86" stroke="var(--c-light)" stroke-width="4" opacity=".85"/>
      <rect x="-96" y="-8" width="12" height="8" rx="3" fill="var(--c-light)"/>
      <rect x="84" y="-10" width="12" height="8" rx="3" fill="var(--c-light)"/>
      <path d="M-88 2 L-78 -8 L-72 4 Z" fill="var(--c-accent2)"/>
      <circle cx="-52" cy="8" r="13" fill="var(--c-dark)"/><circle cx="-52" cy="8" r="6" fill="var(--c-light)"/>
      <circle cx="54" cy="8" r="13" fill="var(--c-dark)"/><circle cx="54" cy="8" r="6" fill="var(--c-light)"/>
      <circle class="lamp" cx="88" cy="-12" r="4"/>
    </g>
    <g transform="translate(865 772)">
      <circle cx="0" cy="0" r="24" fill="none" stroke="var(--c-dark)" stroke-width="6"/>
      <circle cx="0" cy="0" r="24" fill="none" stroke="var(--c-accent2)" stroke-width="2.4"/>
      <path d="${wheelSpokes}" stroke="var(--c-accent2)" stroke-width="2"/>
      <circle cx="0" cy="0" r="5" fill="var(--c-dark)"/>
      <path d="M14 4 L44 -34 L64 -34" fill="none" stroke="var(--c-dark)" stroke-width="5" stroke-linecap="round"/>
      <rect x="38" y="-40" width="34" height="14" rx="3" fill="var(--c-accent2)"/>
      <path d="M52 -40 V-60 M42 -60 H62 L58 -50 H46 Z" fill="var(--c-dark)"/>
      <circle cx="52" cy="-24" r="6" fill="var(--c-dark)"/>
      <rect x="-36" y="-16" width="34" height="14" rx="3" fill="var(--c-accent3)"/>
    </g>
    <g transform="translate(1092 772) scale(0.86)">
      <ellipse cx="0" cy="14" rx="96" ry="6" fill="var(--c-dark)" opacity=".25"/>
      <path d="M-88 2 C-90 -12 -78 -20 -54 -22 L-34 -38 C-12 -44 30 -44 52 -36 L74 -22 C90 -18 94 -8 90 4 L82 10 H-80 Z" fill="var(--c-accent2)"/>
      <path d="M-34 -38 C-12 -44 30 -44 52 -36 L40 -22 H-48 Z" fill="var(--c-glass)"/>
      <path d="M-84 -4 H86" stroke="var(--c-light)" stroke-width="4" opacity=".85"/>
      <rect x="-96" y="-8" width="12" height="8" rx="3" fill="var(--c-light)"/>
      <rect x="84" y="-10" width="12" height="8" rx="3" fill="var(--c-light)"/>
      <circle cx="-52" cy="8" r="13" fill="var(--c-dark)"/><circle cx="-52" cy="8" r="6" fill="var(--c-light)"/>
      <circle cx="54" cy="8" r="13" fill="var(--c-dark)"/><circle cx="54" cy="8" r="6" fill="var(--c-light)"/>
      <circle class="lamp" cx="88" cy="-12" r="4"/>
    </g>
    ${lampPost(978, 772, 0.86, { side: 1 })}
    ${lampPost(1284, 772, 0.86, { side: -1 })}
    ${palm(600, 772, 0.74, { flip: true })}
    ${palm(1326, 774, 0.76)}
    ${palm(1440, 780, 0.8)}
    ${palm(1560, 774, 0.7, { flip: true })}
    ${sailboat(1236, 852, 0.62)}
    ${sailboat(1456, 860, 0.5, { flip: true })}
    ${sailboat(300, 866, 0.46)}
    ${car(470, 850, 0.82, "var(--c-accent3)")}
    ${car(1290, 842, 0.74, "var(--c-accent2)", { flip: true })}
    ${person(770, 768, 0.8)}
    ${person(806, 768, 0.68)}
    ${person(1010, 770, 0.72)}
    ${person(1046, 772, 0.6)}
    ${bike(940, 770, 0.8, "var(--c-accent)")}
    ${birdsFlock(480, 300, 1.05)}
    ${birdsFlock(1210, 250, 0.8)}
    <ellipse id="l-lake-reflection" cx="0" cy="838" rx="66" ry="106" fill="url(#l-glow-reflection)"/>
  </g>`;
}

function buenosAiresArt() {
  const random = rng(1816);
  const cf = ["var(--c-h1)", "var(--c-h2)", "var(--c-h3)", "var(--c-h4)", "var(--c-h5)"];
  let cams = "";
  let hx = 1084;
  let hi = 0;
  while (hx < 1420) {
    const hw = 50 + random() * 16;
    const hh = 94 + random() * 40;
    const top = 752 - hh;
    const fill = cf[hi % cf.length];
    cams += `<rect x="${n(hx)}" y="${n(top)}" width="${n(hw)}" height="${n(hh)}" fill="${fill}"/>`;
    cams += `<rect x="${n(hx + hw * 0.82)}" y="${n(top)}" width="${n(hw * 0.18)}" height="${n(hh)}" fill="var(--c-dark)" opacity=".15"/>`;
    cams += `<path d="M${n(hx - 3)} ${n(top)} L${n(hx + 3)} ${n(top - 12)} H${n(hx + hw - 3)} L${n(hx + hw + 3)} ${n(top)} Z" fill="var(--c-roof)"/>`;
    cams += `<path d="M${n(hx + 3)} ${n(top - 12)} H${n(hx + hw - 3)}" stroke="var(--c-light)" stroke-width="2.4" opacity=".5"/>`;
    cams += facade(hx + 5, top + 12, hw - 10, hh - 66, { cols: 2, rows: 2, mx: 5, my: 6, gx: 6, gy: 8, lit: 0.55, seed: 1000 + hi });
    cams += `<rect x="${n(hx + 6)}" y="${n(top + 48)}" width="${n(hw - 12)}" height="4" rx="2" fill="var(--c-dark)" opacity=".6"/>`;
    cams += `<path d="M${n(hx + 10)} ${n(top + 48)} v-12 M${n(hx + 20)} ${n(top + 48)} v-12 M${n(hx + 30)} ${n(top + 48)} v-12 M${n(hx + 40)} ${n(top + 48)} v-12 M${n(hx + 8)} ${n(top + 36)} H${n(hx + hw - 8)}" fill="none" stroke="var(--c-dark)" stroke-width="2" opacity=".55"/>`;
    cams += `<g fill="${hi % 2 ? "var(--c-accent3)" : "var(--c-accent)"}"><circle cx="${n(hx + 12)}" cy="${n(top + 35)}" r="5"/><circle cx="${n(hx + 22)}" cy="${n(top + 33)}" r="5.6"/><circle cx="${n(hx + 34)}" cy="${n(top + 35)}" r="5"/><circle cx="${n(hx + hw - 14)}" cy="${n(top + 34)}" r="4.6"/></g>`;
    cams += `<path d="M${n(hx + 4)} ${n(top + 56)} Q ${n(hx + hw / 2)} ${n(top + 62)} ${n(hx + hw - 4)} ${n(top + 56)}" fill="none" stroke="var(--c-light)" stroke-width="2" opacity=".7"/>`;
    cams += `<g fill="var(--c-light)"><rect x="${n(hx + 12)}" y="${n(top + 60)}" width="8" height="8" rx="1.5"/><rect x="${n(hx + 24)}" y="${n(top + 62)}" width="8" height="8" rx="1.5"/><rect x="${n(hx + 38)}" y="${n(top + 58)}" width="7" height="9" rx="1.5"/></g>`;
    cams += arcade(hx + 5, 712, hw - 10, 38, 2, "var(--c-arch)", 0.72);
    cams += `<g class="lights-layer">${arcade(hx + 5, 712, hw - 10, 38, 2, "#ffd98a", 0.72)}</g>`;
    cams += `<path d="M${n(hx + 2)} 710 H${n(hx + hw - 2)} L${n(hx + hw - 6)} 700 H${n(hx + 6)} Z" fill="${hi % 3 === 0 ? "var(--c-accent2)" : hi % 3 === 1 ? "var(--c-accent3)" : "var(--c-roof)"}"/>`;
    hx += hw + 2;
    hi += 1;
  }
  const jacaranda = (x, base, s) => `<g transform="translate(${n(x)} ${n(base)}) scale(${n(s)})"><g class="tree-sway" style="--delay:-${((x * 0.013) % 4).toFixed(2)}s"><ellipse cx="2" cy="2" rx="48" ry="8" fill="var(--c-dark)" opacity=".22"/><path d="M-8 0 C-5 -34 -12 -58 -16 -76 M7 0 C5 -36 10 -60 18 -84 M-2 -48 C-20 -58 -32 -72 -40 -86" fill="none" stroke="var(--trunk-dark)" stroke-width="7" stroke-linecap="round"/><circle cx="-34" cy="-96" r="28" fill="var(--c-jacaranda)"/><circle cx="30" cy="-104" r="32" fill="var(--c-jacaranda)"/><circle cx="-2" cy="-126" r="34" fill="var(--c-jacaranda)"/><circle cx="-16" cy="-102" r="28" fill="var(--c-jacaranda2)"/><circle cx="14" cy="-130" r="22" fill="var(--c-jacaranda)"/><circle cx="34" cy="-96" r="20" fill="var(--c-jacaranda2)"/><circle cx="-26" cy="-128" r="13" fill="var(--c-jacaranda2)"/><circle cx="-8" cy="-140" r="10" fill="var(--c-jacaranda)" opacity=".8"/></g></g>`;
  const edificio = (x, top, w, h, fill, seed, roofFill, awning) => {
    const cols = Math.max(2, Math.floor((w - 12) / 16));
    const rows = Math.max(2, Math.floor((h - 86) / 24));
    let out = `<rect x="${n(x)}" y="${n(top)}" width="${n(w)}" height="${n(h)}" fill="${fill}"/>`;
    out += `<rect x="${n(x + w * 0.8)}" y="${n(top)}" width="${n(w * 0.2)}" height="${n(h)}" fill="var(--c-dark)" opacity=".14"/>`;
    out += facade(x + 6, top + 30, w - 12, h - 92, { cols, rows, mx: 3, my: 3, gx: 4, gy: 5, lit: 0.5, seed });
    out += `<g class="lights-layer">${facade(x + 6, top + 30, w - 12, h - 92, { cols, rows, mx: 3, my: 3, gx: 4, gy: 5, lit: 0.8, seed: seed + 3 })}</g>`;
    for (let r = 0; r <= rows; r += 1) out += `<rect x="${n(x + 3)}" y="${n(top + 30 + r * ((h - 92) / (rows + 1)) - 4)}" width="${n(w - 6)}" height="3.4" fill="var(--c-dark)" opacity=".32"/>`;
    out += `<rect x="${n(x - 4)}" y="${n(top + 20)}" width="${n(w + 8)}" height="9" rx="1.5" fill="var(--c-stone2)"/>`;
    out += `<rect x="${n(x - 4)}" y="${n(top + 20)}" width="${n(w + 8)}" height="3.4" fill="var(--c-light)" opacity=".6"/>`;
    out += `<path d="M${n(x - 5)} ${n(top + 21)} L${n(x + 5)} ${n(top - 12)} H${n(x + w - 5)} L${n(x + w + 5)} ${n(top + 21)} Z" fill="${roofFill}"/>`;
    out += `<path d="M${n(x + 5)} ${n(top - 12)} H${n(x + w - 5)}" stroke="var(--c-light)" stroke-width="3" opacity=".4"/>`;
    for (let d = 0; d < 2; d += 1) {
      const dx = x + w * (d === 0 ? 0.3 : 0.66);
      out += `<path d="M${n(dx - 9)} ${n(top + 16)} V${n(top + 1)} Q${n(dx)} ${n(top - 12)} ${n(dx + 9)} ${n(top + 1)} V${n(top + 16)} Z" fill="${fill}"/>`;
      out += `<path class="win-glass" d="M${n(dx - 5)} ${n(top + 13)} V${n(top + 4)} Q${n(dx)} ${n(top - 4)} ${n(dx + 5)} ${n(top + 4)} V${n(top + 13)} Z"/>`;
      out += `<path class="win-lit" d="M${n(dx - 5)} ${n(top + 13)} V${n(top + 4)} Q${n(dx)} ${n(top - 4)} ${n(dx + 5)} ${n(top + 4)} V${n(top + 13)} Z"/>`;
    }
    out += `<rect x="${n(x)}" y="${n(top + 34)}" width="${n(w)}" height="3" fill="var(--c-dark)" opacity=".25"/>`;
    out += `<rect x="${n(x + 4)}" y="${n(top + h - 60)}" width="${n(w - 8)}" height="56" rx="2" fill="var(--c-arch)" opacity=".82"/>`;
    for (let s = 0; s < 2; s += 1) out += `<rect class="win-lit" x="${n(x + 10 + s * ((w - 22) / 2))}" y="${n(top + h - 54)}" width="${n((w - 28) / 2)}" height="34" rx="2"/>`;
    out += `<path d="M${n(x + 2)} ${n(top + h - 58)} H${n(x + w - 2)} L${n(x + w + 3)} ${n(top + h - 74)} H${n(x + 8)} Z" fill="${awning}"/>`;
    out += `<path d="M${n(x + 8)} ${n(top + h - 74)} H${n(x + w + 3)}" stroke="var(--c-light)" stroke-width="2.4" opacity=".55"/>`;
    return out;
  };
  const row = (startX, endX, seedBase, minH, maxH) => {
    let out = "";
    let bx = startX;
    let bi = 0;
    const br = rng(seedBase);
    const bf = ["var(--c-mid)", "var(--c-mid2)", "var(--c-cream)", "var(--c-stone)"];
    const rf = ["var(--c-mansard)", "var(--c-roof)", "var(--c-mansard)"];
    const af = ["var(--c-accent2)", "var(--c-accent3)", "var(--c-roof)"];
    while (bx < endX - 40) {
      const bw = 68 + br() * 26;
      const bh = minH + br() * (maxH - minH);
      out += edificio(bx, 750 - bh, bw, bh, bf[bi % bf.length], seedBase + bi * 13, rf[bi % rf.length], af[bi % af.length]);
      bx += bw + 2;
      bi += 1;
    }
    return out;
  };
  const leftRow = row(56, 760, 1811, 136, 236);
  const rightRow = row(1426, 1664, 1833, 110, 190);
  let busWindows = "";
  for (let i = 0; i < 6; i += 1) busWindows += `<rect x="${-68 + i * 22}" y="-44" width="17" height="18" rx="3"/>`;
  let paving = "";
  for (let i = 0; i < 26; i += 1) paving += `<ellipse cx="${n(-20 + random() * 1680)}" cy="${n(764 + random() * 40)}" rx="${n(9 + random() * 12)}" ry="${n(2 + random() * 2)}" fill="var(--c-ground2)" opacity=".4"/>`;
  const stall = (sx, sy, colA, colB) => `<g transform="translate(${sx} ${sy})">
      <ellipse cx="0" cy="2" rx="54" ry="5" fill="var(--c-dark)" opacity=".2"/>
      <rect x="-46" y="-24" width="92" height="5" rx="2" fill="var(--c-wood)"/>
      <rect x="-42" y="-19" width="5" height="19" fill="var(--c-wood)"/><rect x="37" y="-19" width="5" height="19" fill="var(--c-wood)"/>
      <path d="M-52 -24 L-40 -58 H40 L52 -24 Z" fill="${colA}"/>
      <path d="M-46 -42 H46" stroke="${colB}" stroke-width="6" opacity=".85"/>
      <rect x="-34" y="-35" width="22" height="11" rx="2" fill="var(--c-accent2)"/><rect x="-9" y="-35" width="22" height="11" rx="2" fill="var(--c-accent)"/><rect x="16" y="-35" width="20" height="11" rx="2" fill="var(--c-accent3)"/>
      <g fill="var(--c-accent2)"><circle cx="-28" cy="-37" r="3.4"/><circle cx="-20" cy="-39" r="3.6"/><circle cx="-13" cy="-37" r="3.4"/></g>
      <g fill="var(--c-accent)"><circle cx="-3" cy="-37" r="3.4"/><circle cx="5" cy="-39" r="3.6"/><circle cx="12" cy="-37" r="3.4"/></g>
      <g fill="var(--c-light)"><circle cx="22" cy="-37" r="3.4"/><circle cx="30" cy="-39" r="3.6"/><circle cx="36" cy="-37" r="3.4"/></g>
    </g>`;
  return `
  <g id="l-city-back">
    ${ridge([[-40, 652], [220, 624], [460, 640], [700, 662], [960, 670], [1220, 652], [1460, 634], [1640, 648]], 790, "var(--c-far)")}
    ${ridge([[-40, 700], [270, 676], [540, 692], [820, 704], [1100, 690], [1380, 698], [1640, 684]], 790, "var(--c-far2)", { opacity: 0.8 })}
    ${skyline({ x: 770, end: 1084, base: 752, minW: 32, maxW: 58, minH: 44, maxH: 130, fills: ["var(--c-far2)", "var(--c-mid2)", "var(--c-far2)"], win: true, winX: 14, winY: 20, seed: 581 })}
  </g>
  <g id="l-city-far">
    ${leftRow}
    ${rightRow}
  </g>
  <g id="l-city-mid">
    <ellipse class="lamp-glow" cx="860" cy="480" rx="150" ry="160" opacity=".55"/>
    <rect x="790" y="740" width="140" height="12" fill="var(--c-stone2)"/>
    <rect x="804" y="731" width="112" height="10" fill="var(--c-stone)"/>
    <rect x="818" y="722" width="84" height="10" fill="var(--c-stone2)"/>
    <rect x="836" y="392" width="48" height="330" fill="var(--c-light)"/>
    <rect x="864" y="392" width="20" height="330" fill="var(--c-stone2)" opacity=".5"/>
    <rect x="836" y="392" width="10" height="330" fill="var(--c-light)" opacity=".8"/>
    <path d="M836 392 L860 330 L884 392 Z" fill="var(--c-light)"/>
    <path d="M860 330 L884 392 H860 Z" fill="var(--c-stone2)" opacity=".5"/>
    <path d="M852 392 L860 360 L868 392 Z" fill="var(--c-stone2)" opacity=".28"/>
    <rect x="857" y="308" width="6" height="24" fill="var(--c-stone2)"/>
    <circle class="lamp" cx="860" cy="305" r="3.4"/>
    <ellipse class="lamp-glow" cx="860" cy="305" rx="24" ry="22"/>
    <rect x="830" y="704" width="60" height="18" fill="var(--c-stone2)"/>
    <rect x="830" y="704" width="60" height="4" fill="var(--c-light)" opacity=".6"/>
    <path d="M850 722 V704 Q 860 690 870 704 V722 Z" fill="var(--c-arch)"/>
    <rect x="854" y="698" width="12" height="8" rx="2" fill="var(--c-accent2)" opacity=".7"/>
    <g fill="var(--c-arch)" opacity=".8"><rect x="854" y="414" width="12" height="22" rx="5"/><rect x="854" y="470" width="12" height="22" rx="5"/></g>
    <g class="lights-layer" fill="#ffd98a"><rect x="854" y="414" width="12" height="22" rx="5"/><rect x="854" y="470" width="12" height="22" rx="5"/></g>
    <path d="M846 400 V712 M852 396 V710 M868 396 V710 M874 400 V712" fill="none" stroke="var(--c-stone2)" stroke-width="1.5" opacity=".35"/>
    <path d="M838 736 H882" stroke="var(--c-stone2)" stroke-width="3" opacity=".6"/>
    ${jacaranda(700, 758, 0.62)}
    ${jacaranda(1024, 760, 0.56)}
    ${cams}
    <g>
      <ellipse cx="1216" cy="768" rx="54" ry="5" fill="var(--c-dark)" opacity=".2"/>
      <rect x="1160" y="752" width="112" height="8" rx="2" fill="var(--c-stone2)"/>
      <g transform="translate(1192 752)">
        <circle cx="0" cy="-48" r="7" fill="var(--c-dark)"/><path d="M-10 -42 C-12 -30 -10 -16 -8 0 H-2 L0 -18 L2 0 H8 C10 -16 12 -30 10 -42 C5 -46 -5 -46 -10 -42 Z" fill="var(--c-dark)"/>
        <path d="M-10 -44 L-4 -56 H16 L12 -50 H-6 Z" fill="var(--c-dark)"/><ellipse cx="4" cy="-57" rx="11" ry="3" fill="var(--c-dark)"/>
        <path d="M10 -34 C18 -30 22 -24 24 -18" fill="none" stroke="var(--c-dark)" stroke-width="5" stroke-linecap="round"/>
      </g>
      <g transform="translate(1244 752)">
        <circle cx="0" cy="-46" r="7" fill="var(--trunk)"/><path d="M-8 -40 C-10 -28 -8 -14 -6 0 H-1 L0 -16 L2 0 H8 C10 -16 12 -28 9 -40 C4 -44 -4 -44 -8 -40 Z" fill="var(--c-accent3)"/>
        <path d="M-8 -34 C-18 -38 -26 -30 -20 -22 C-12 -16 -4 -26 -2 -32 Z" fill="var(--c-accent3)"/>
        <path d="M2 -10 C12 -22 22 -18 30 -10 C20 -10 10 -8 4 -4 Z" fill="var(--c-accent3)"/>
        <path d="M22 -12 L28 -4" fill="none" stroke="var(--trunk-dark)" stroke-width="3.4" stroke-linecap="round"/>
      </g>
      <circle class="lamp" cx="1130" cy="720" r="4"/><circle class="lamp" cx="1302" cy="720" r="4"/>
      <rect x="1128" y="724" width="4" height="28" fill="var(--c-dark)"/><rect x="1300" y="724" width="4" height="28" fill="var(--c-dark)"/>
      <path d="M1130 726 Q 1216 712 1302 726" fill="none" stroke="var(--c-dark)" stroke-width="2" opacity=".5"/>
      <g fill="var(--c-accent2)"><circle cx="1160" cy="722" r="3.4"/><circle cx="1190" cy="720" r="3.4"/><circle cx="1222" cy="720" r="3.4"/><circle cx="1252" cy="721" r="3.4"/><circle cx="1280" cy="723" r="3.4"/></g>
    </g>
    ${blossomTree(1554, 766, 0.76)}
    ${roundTree(1614, 764, 0.6)}
  </g>
  <g id="l-city-near"></g>
  <g id="l-city-front">
    <defs>
      <linearGradient id="buenosaires-ground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--c-ground)"/><stop offset="1" stop-color="var(--c-ground2)"/></linearGradient>
    </defs>
    <rect x="-40" y="756" width="1680" height="148" fill="url(#buenosaires-ground)"/>
    <path d="M-40 762 H1640" stroke="var(--c-light)" stroke-width="4" opacity=".35"/>
    <g stroke="var(--c-ground2)" stroke-width="2" opacity=".32"><path d="M-40 788 H1640 M-40 812 H1640"/></g>
    <g fill="var(--c-light)" opacity=".25"><ellipse cx="140" cy="800" rx="46" ry="8"/><ellipse cx="340" cy="798" rx="46" ry="8"/><ellipse cx="540" cy="800" rx="46" ry="8"/><ellipse cx="1300" cy="800" rx="46" ry="8"/><ellipse cx="1500" cy="798" rx="46" ry="8"/></g>
    <rect x="-40" y="816" width="1680" height="66" fill="var(--c-ground2)"/>
    <rect x="-40" y="816" width="1680" height="3" fill="var(--c-light)" opacity=".45"/>
    <g stroke="var(--c-light)" stroke-width="4" stroke-dasharray="40 30" opacity=".55"><path d="M20 850 H1580"/></g>
    <rect x="-40" y="882" width="1680" height="22" fill="var(--c-ground)" opacity=".8"/>
    <rect x="-40" y="882" width="1680" height="3" fill="var(--c-light)" opacity=".35"/>
    ${paving}
    ${puddles([[770, 802, 44, 6], [1006, 834, 64, 8], [1180, 892, 38, 5], [900, 806, 48, 6]])}
    <g transform="translate(560 868)">
      <ellipse cx="0" cy="14" rx="88" ry="6" fill="var(--c-dark)" opacity=".25"/>
      <rect x="-78" y="-52" width="156" height="52" rx="8" fill="var(--c-cream)"/>
      <rect x="-78" y="-22" width="156" height="11" fill="var(--c-accent2)"/>
      <rect x="-78" y="-52" width="156" height="6" rx="3" fill="var(--c-light)" opacity=".7"/>
      <g class="win-glass">${busWindows}</g>
      <g class="win-lit">${busWindows}</g>
      <rect class="win-lit" x="62" y="-46" width="12" height="24" rx="3"/>
      <rect x="-30" y="-62" width="54" height="10" rx="3" fill="var(--c-dark)"/>
      <rect class="win-lit" x="-25" y="-59" width="44" height="4" rx="2"/>
      <circle cx="-46" cy="2" r="14" fill="var(--c-dark)"/><circle cx="-46" cy="2" r="6" fill="var(--c-light)"/>
      <circle cx="46" cy="2" r="14" fill="var(--c-dark)"/><circle cx="46" cy="2" r="6" fill="var(--c-light)"/>
      <circle class="lamp" cx="72" cy="-14" r="4"/>
    </g>
    ${car(330, 862, 0.76, "var(--c-accent2)", { taxi: true })}
    ${car(1180, 888, 0.78, "var(--c-dark)", { stripe: "var(--c-accent)" })}
    ${car(1420, 866, 0.76, "var(--c-accent3)", { flip: true })}
    ${stall(1016, 808, "var(--c-accent2)", "var(--c-accent)")}
    ${stall(1500, 806, "var(--c-accent3)", "var(--c-light)")}
    ${lampPost(760, 808, 1.06, { side: 1 })}
    ${lampPost(1322, 806, 1.06, { side: -1 })}
    ${festoon(784, 686, 1298, 686, 30, 10, "var(--c-accent2)")}
    ${jacaranda(432, 808, 0.78)}
    ${jacaranda(902, 808, 0.72)}
    ${jacaranda(1552, 808, 0.86)}
    ${roundTree(150, 812, 0.84)}
    ${roundTree(1250, 808, 0.72)}
    ${bench(690, 810, 0.88, "var(--c-stone2)")}
    ${bench(1150, 810, 0.88, "var(--c-stone2)")}
    ${planter(808, 812, 0.82, "var(--c-stone2)", "var(--c-accent)")}
    ${planter(1214, 810, 0.8, "var(--c-stone2)", "var(--c-accent3)")}
    ${bike(1120, 806, 0.94, "var(--c-accent2)")}
    ${person(880, 810, 0.92, "var(--c-accent)")}
    ${person(944, 814, 0.78)}
    ${person(1008, 806, 0.84, "var(--c-accent3)")}
    ${person(838, 808, 0.8)}
    ${person(1340, 810, 0.74, "var(--c-accent2)")}
    ${person(604, 806, 0.78)}
    ${person(640, 810, 0.66, "var(--c-accent3)")}
    ${person(264, 808, 0.78, "var(--c-accent2)")}
    ${person(298, 812, 0.68)}
    ${person(1460, 808, 0.76)}
    ${person(360, 890, 0.62)}
    ${person(1180, 890, 0.6, "var(--c-accent)")}
    ${birdsFlock(640, 310, 1.05)}
    ${birdsFlock(1180, 260, 0.78)}
  </g>`;
}

function santiagoArt() {
  const random = rng(1541);
  const peakPts = [[460, 470], [680, 420], [960, 450], [1240, 470], [1520, 500]];
  let snow = "";
  for (const [px, py] of peakPts) {
    snow += `<path d="M${px} ${py} L${px + 38} ${py + 54} L${px + 22} ${py + 48} L${px + 12} ${py + 60} L${px} ${py + 44} L${px - 12} ${py + 62} L${px - 24} ${py + 50} L${px - 38} ${py + 56} Z" fill="var(--snow)"/>`;
    snow += `<path d="M${px} ${py} L${px + 38} ${py + 54} L${px + 22} ${py + 48} L${px + 12} ${py + 60} L${px} ${py + 44} Z" fill="var(--c-peak2)" opacity=".28"/>`;
  }
  snow += `<g fill="var(--snow)" opacity=".8"><path d="M300 612 l16 16 l-10 2 l-8 -6 l-8 8 l-12 -6 Z"/><path d="M1080 540 l16 18 l-10 2 l-8 -6 l-8 8 l-12 -6 Z"/><path d="M1380 560 l14 16 l-9 2 l-7 -6 l-8 8 l-10 -6 Z"/></g>`;
  let paving = "";
  for (let i = 0; i < 30; i += 1) paving += `<ellipse cx="${n(-20 + random() * 1680)}" cy="${n(766 + random() * 44)}" rx="${n(9 + random() * 13)}" ry="${n(2 + random() * 2)}" fill="var(--c-ground2)" opacity=".4"/>`;
  let frontGlass = "";
  for (let i = 0; i < 5; i += 1) frontGlass += `<path d="M1164 ${740 - i * 42} H1250" stroke="var(--c-glass2)" stroke-width="2" opacity=".45"/>`;
  const tower = (x, top, w, h, fill, shade, seed, o = {}) => {
    const cols = Math.max(2, Math.floor((w - 8) / 11));
    const rows = Math.max(3, Math.floor((h - 12) / 17));
    let out = `<rect x="${n(x)}" y="${n(top)}" width="${n(w)}" height="${n(h)}" fill="${fill}"/>`;
    out += `<rect x="${n(x + w * 0.78)}" y="${n(top)}" width="${n(w * 0.22)}" height="${n(h)}" fill="${shade}" opacity=".5"/>`;
    out += `<rect x="${n(x)}" y="${n(top)}" width="${n(w * 0.12)}" height="${n(h)}" fill="var(--c-light)" opacity=".3"/>`;
    out += `<rect x="${n(x)}" y="${n(top)}" width="${n(w)}" height="3.4" fill="var(--c-light)" opacity=".55"/>`;
    out += facade(x + 4, top + 8, w - 8, h - 12, { cols, rows, mx: 2, my: 2, gx: 3, gy: 4, lit: o.lit ?? 0.42, seed });
    out += `<g class="lights-layer">${facade(x + 4, top + 8, w - 8, h - 12, { cols, rows, mx: 2, my: 2, gx: 3, gy: 4, lit: 0.82, seed: seed + 3 })}</g>`;
    if (o.brick) for (let i = 0; i < 5; i += 1) out += `<path d="M${n(x)} ${n(top + 16 + i * 24)} H${n(x + w)}" stroke="${shade}" stroke-width="1.4" opacity=".32"/>`;
    if (o.crown === "spire") out += `<rect x="${n(x + w * 0.46)}" y="${n(top - 26)}" width="4" height="28" fill="${shade}"/><rect x="${n(x + w * 0.2)}" y="${n(top - 8)}" width="${n(w * 0.6)}" height="9" fill="${fill}"/>`;
    else if (o.crown === "step") out += `<rect x="${n(x + w * 0.16)}" y="${n(top - 12)}" width="${n(w * 0.68)}" height="13" fill="${fill}"/><rect x="${n(x + w * 0.34)}" y="${n(top - 22)}" width="${n(w * 0.32)}" height="11" fill="${shade}"/>`;
    else if (o.crown === "slant") out += `<path d="M${n(x)} ${n(top + 1)} L${n(x + w)} ${n(top - 16)} V${n(top + 1)} Z" fill="${shade}"/>`;
    else out += `<rect x="${n(x - 2)}" y="${n(top - 5)}" width="${n(w + 4)}" height="7" rx="2" fill="${shade}"/>`;
    if (o.sign) out += `<rect x="${n(x + w * 0.18)}" y="${n(top + 14)}" width="${n(w * 0.64)}" height="9" rx="2" fill="${o.sign}"/><rect class="lamp" x="${n(x + w * 0.22)}" y="${n(top + 16.5)}" width="${n(w * 0.56)}" height="4" rx="2"/>`;
    return out;
  };
  const leftTowers = [
    [566, 646, 40, 114, "var(--c-mid2)", "var(--c-dark)", "cap"],
    [610, 612, 42, 148, "var(--c-brick)", "var(--c-brick2)", "step", true],
    [656, 640, 40, 120, "var(--c-mid)", "var(--c-mid2)", "slant"],
    [700, 588, 48, 172, "var(--c-glass)", "var(--c-glass2)", "spire"],
    [752, 648, 38, 112, "var(--c-far2)", "var(--c-mid2)", "cap"],
    [794, 610, 46, 150, "var(--c-teal)", "var(--c-steel2)", "step"],
    [846, 654, 40, 106, "var(--c-brick)", "var(--c-brick2)", "cap", true],
    [892, 642, 44, 118, "var(--c-mid)", "var(--c-mid2)", "slant"],
    [940, 606, 48, 154, "var(--c-glass)", "var(--c-glass2)", "step", false, "var(--c-accent)"]
  ];
  let towersLeft = "";
  leftTowers.forEach(([x, top, w, h, fill, shade, crown, brick, sign], i) => {
    towersLeft += tower(x, top, w, h, fill, shade, 591 + i * 7, { crown, brick, sign });
  });
  const rightTowers = [
    [1096, 642, 42, 118, "var(--c-brick)", "var(--c-brick2)", "cap", true],
    [1144, 600, 48, 160, "var(--c-glass)", "var(--c-glass2)", "spire"],
    [1200, 648, 38, 112, "var(--c-mid2)", "var(--c-dark)", "slant"],
    [1244, 566, 50, 194, "var(--c-glass)", "var(--c-glass2)", "step"],
    [1300, 620, 44, 140, "var(--c-mid)", "var(--c-mid2)", "slant", false, "var(--c-accent)"],
    [1350, 592, 50, 168, "var(--c-brick)", "var(--c-brick2)", "step", true],
    [1406, 644, 40, 116, "var(--c-far2)", "var(--c-mid2)", "cap"],
    [1452, 606, 46, 154, "var(--c-teal)", "var(--c-steel2)", "step"],
    [1504, 632, 42, 128, "var(--c-mid)", "var(--c-mid2)", "cap"],
    [1552, 598, 48, 162, "var(--c-glass)", "var(--c-glass2)", "slant"],
    [1606, 650, 40, 110, "var(--c-brick)", "var(--c-brick2)", "cap", true]
  ];
  let towersRight = "";
  rightTowers.forEach(([x, top, w, h, fill, shade, crown, brick, sign], i) => {
    towersRight += tower(x, top, w, h, fill, shade, 641 + i * 7, { crown, brick, sign });
  });
  let busWindows = "";
  for (let i = 0; i < 7; i += 1) busWindows += `<rect x="${-76 + i * 22}" y="-40" width="17" height="18" rx="3"/>`;
  const stall = (sx, sy, colA, colB) => `<g transform="translate(${sx} ${sy})">
      <ellipse cx="0" cy="2" rx="54" ry="5" fill="var(--c-dark)" opacity=".2"/>
      <rect x="-46" y="-24" width="92" height="5" rx="2" fill="var(--c-wood)"/>
      <rect x="-42" y="-19" width="5" height="19" fill="var(--c-wood)"/><rect x="37" y="-19" width="5" height="19" fill="var(--c-wood)"/>
      <path d="M-52 -24 L-40 -58 H40 L52 -24 Z" fill="${colA}"/>
      <path d="M-46 -42 H46" stroke="${colB}" stroke-width="6" opacity=".85"/>
      <rect x="-34" y="-35" width="22" height="11" rx="2" fill="var(--c-accent2)"/><rect x="-9" y="-35" width="22" height="11" rx="2" fill="var(--c-accent)"/><rect x="16" y="-35" width="20" height="11" rx="2" fill="var(--c-accent3)"/>
      <g fill="var(--c-accent2)"><circle cx="-28" cy="-37" r="3.4"/><circle cx="-20" cy="-39" r="3.6"/><circle cx="-13" cy="-37" r="3.4"/></g>
      <g fill="var(--c-accent)"><circle cx="-3" cy="-37" r="3.4"/><circle cx="5" cy="-39" r="3.6"/><circle cx="12" cy="-37" r="3.4"/></g>
      <g fill="var(--c-light)"><circle cx="22" cy="-37" r="3.4"/><circle cx="30" cy="-39" r="3.6"/><circle cx="36" cy="-37" r="3.4"/></g>
    </g>`;
  return `
  <g id="l-city-back">
    ${ridge([[-40, 618], [160, 540], [330, 600], [520, 500], [700, 560], [900, 500], [1100, 562], [1320, 520], [1500, 560], [1640, 560]], 820, "var(--c-far2)", { opacity: 0.55 })}
    ${ridge([[-40, 650], [160, 560], [300, 612], [460, 470], [560, 540], [680, 420], [800, 520], [960, 450], [1080, 540], [1240, 470], [1380, 560], [1520, 500], [1640, 560]], 820, "var(--c-peak)")}
    <g id="l-city-snow-far">${snow}</g>
    ${hill([[-60, 764], [40, 690], [120, 630], [200, 586], [270, 566], [350, 592], [440, 648], [540, 706], [600, 764]], 764, "var(--c-hillg)")}
    <path d="M200 586 C 240 610 300 650 380 700 C 320 664 260 622 216 590 Z" fill="var(--c-hillg2)" opacity=".6"/>
    <path d="M270 566 C 290 600 330 640 400 690 C 350 640 310 600 286 572 Z" fill="var(--c-hillg2)" opacity=".55"/>
    <g fill="var(--c-hillg2)" opacity=".85"><ellipse cx="130" cy="690" rx="14" ry="6"/><ellipse cx="170" cy="660" rx="12" ry="5"/><ellipse cx="110" cy="716" rx="15" ry="6"/><ellipse cx="340" cy="612" rx="13" ry="5"/><ellipse cx="390" cy="650" rx="12" ry="5"/><ellipse cx="450" cy="690" rx="14" ry="6"/></g>
    <g fill="var(--c-stone)"><rect x="196" y="576" width="8" height="8"/><rect x="180" y="604" width="7" height="7"/><rect x="222" y="612" width="8" height="7"/><rect x="256" y="640" width="7" height="7"/><rect x="150" y="640" width="8" height="7"/><rect x="300" y="624" width="8" height="7"/></g>
    <path d="M270 566 V540" fill="none" stroke="var(--c-light)" stroke-width="5" stroke-linecap="round"/>
    <path d="M270 544 Q 262 534 270 524 Q 278 534 270 544 Z" fill="var(--c-light)"/>
    <rect x="264" y="552" width="12" height="14" fill="var(--c-light)"/>
    <ellipse class="lamp-glow" cx="270" cy="544" rx="36" ry="34"/>
    <g class="lights-layer"><path d="M270 542 Q 262 532 270 522 Q 278 532 270 542 Z" fill="#ffd98a"/><rect x="264" y="550" width="12" height="14" fill="#ffd98a"/></g>
    ${ridge([[-40, 704], [220, 646], [460, 694], [700, 626], [920, 688], [1160, 640], [1400, 696], [1640, 646]], 820, "var(--c-peak2)")}
    ${hill([[1360, 764], [1430, 696], [1510, 662], [1580, 676], [1660, 726]], 764, "var(--c-hillg2)")}
    <g fill="var(--c-hillg)" opacity=".8"><ellipse cx="1470" cy="712" rx="14" ry="6"/><ellipse cx="1540" cy="694" rx="12" ry="5"/><ellipse cx="1610" cy="716" rx="15" ry="6"/></g>
    <rect x="1500" y="654" width="25" height="10" fill="var(--c-stone)"/><path d="M1505 650 h5 v4 h-5 z M1515 650 h5 v4 h-5 z" fill="var(--c-stone)"/>
  </g>
  <g id="l-city-far">
    ${towersLeft}
    <g>
      <ellipse class="lamp-glow" cx="1033" cy="470" rx="140" ry="150" opacity=".5"/>
      <rect x="996" y="744" width="76" height="16" fill="var(--c-stone2)"/>
      <path d="M1002 760 L1008 330 L1034 300 L1058 330 L1066 760 Z" fill="var(--c-glass)"/>
      <path d="M1002 760 L1008 330 L1022 306 L1018 760 Z" fill="var(--c-light)" opacity=".35"/>
      <path d="M1052 322 L1058 330 L1066 760 H1054 Z" fill="var(--c-glass2)" opacity=".75"/>
      <path d="M1018 302 L1024 286 H1038 L1046 302 Z" fill="var(--c-steel2)"/>
      <rect x="1019" y="284" width="28" height="19" fill="var(--c-steel2)"/>
      <path d="M1023 284 V264 M1043 284 V264" fill="none" stroke="var(--c-steel2)" stroke-width="3"/>
      <path d="M1033 284 V254" fill="none" stroke="var(--c-steel2)" stroke-width="2.4"/>
      <circle class="lamp" cx="1033" cy="252" r="3.6"/>
      <ellipse class="lamp-glow" cx="1033" cy="252" rx="22" ry="20"/>
      ${frontGlass}
      ${facade(1018, 356, 28, 392, { cols: 2, rows: 11, mx: 4, my: 5, gx: 4, gy: 7, lit: 0.5, seed: 592 })}
      <g class="lights-layer">${facade(1018, 356, 28, 392, { cols: 2, rows: 11, mx: 4, my: 5, gx: 4, gy: 7, lit: 0.8, seed: 593 })}</g>
    </g>
    ${towersRight}
  </g>
  <g id="l-city-mid">
    ${roundTree(500, 764, 0.62)}
    ${palm(626, 760, 0.48, { flip: true })}
    ${roundTree(1286, 762, 0.56)}
    ${lampPost(756, 754, 0.86, { side: 1 })}
    ${lampPost(1318, 754, 0.86, { side: -1 })}
  </g>
  <g id="l-city-near"></g>
  <g id="l-city-front">
    <defs>
      <linearGradient id="santiago-ground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--c-ground)"/><stop offset="1" stop-color="var(--c-ground2)"/></linearGradient>
    </defs>
    <rect x="-40" y="756" width="1680" height="148" fill="url(#santiago-ground)"/>
    <path d="M-40 762 H1640" stroke="var(--c-light)" stroke-width="4" opacity=".35"/>
    <g stroke="var(--c-ground2)" stroke-width="2" opacity=".32"><path d="M-40 790 H1640 M-40 814 H1640"/></g>
    <g fill="var(--c-light)" opacity=".25"><ellipse cx="130" cy="800" rx="46" ry="8"/><ellipse cx="330" cy="798" rx="46" ry="8"/><ellipse cx="530" cy="800" rx="46" ry="8"/><ellipse cx="730" cy="798" rx="46" ry="8"/><ellipse cx="1270" cy="800" rx="46" ry="8"/><ellipse cx="1470" cy="798" rx="46" ry="8"/></g>
    <rect x="-40" y="816" width="1680" height="70" fill="var(--c-ground2)"/>
    <rect x="-40" y="816" width="1680" height="3" fill="var(--c-light)" opacity=".45"/>
    <g stroke="var(--c-light)" stroke-width="4" stroke-dasharray="40 30" opacity=".55"><path d="M20 852 H1580"/></g>
    ${paving}
    ${puddles([[770, 802, 44, 6], [1006, 834, 64, 8], [1180, 886, 38, 5], [900, 806, 48, 6]])}
    <g transform="translate(690 868)">
      <ellipse cx="0" cy="12" rx="96" ry="6" fill="var(--c-dark)" opacity=".25"/>
      <rect x="-88" y="-50" width="176" height="50" rx="8" fill="var(--c-light)"/>
      <rect x="-88" y="-20" width="176" height="10" fill="var(--c-teal)"/>
      <rect x="-88" y="-50" width="176" height="6" rx="3" fill="var(--c-light)" opacity=".9"/>
      <g class="win-glass">${busWindows}</g>
      <g class="win-lit">${busWindows}</g>
      <rect class="win-lit" x="70" y="-42" width="12" height="24" rx="3"/>
      <rect x="-30" y="-60" width="60" height="10" rx="3" fill="var(--c-dark)"/>
      <rect class="win-lit" x="-24" y="-57" width="48" height="4" rx="2"/>
      <circle cx="-52" cy="2" r="13" fill="var(--c-dark)"/><circle cx="-52" cy="2" r="5.6" fill="var(--c-light)"/>
      <circle cx="52" cy="2" r="13" fill="var(--c-dark)"/><circle cx="52" cy="2" r="5.6" fill="var(--c-light)"/>
      <circle class="lamp" cx="82" cy="-12" r="4"/>
    </g>
    ${car(380, 862, 0.78, "var(--c-accent2)", { taxi: true })}
    ${car(1300, 886, 0.78, "var(--c-accent3)", { flip: true })}
    ${stall(1084, 810, "var(--c-accent)", "var(--c-light)")}
    ${stall(470, 810, "var(--c-teal)", "var(--c-accent2)")}
    ${lampPost(800, 810, 1.06, { side: 1 })}
    ${lampPost(1236, 808, 1.06, { side: -1 })}
    ${festoon(824, 684, 1210, 684, 28, 9, "var(--c-accent)")}
    ${blossomTree(860, 806, 0.8)}
    ${blossomTree(1412, 808, 0.86)}
    ${roundTree(1560, 814, 0.92)}
    ${roundTree(430, 810, 0.86)}
    ${roundTree(160, 812, 0.8)}
    ${palm(1606, 800, 0.72, { flip: true })}
    ${bench(740, 812, 0.88, "var(--c-stone2)")}
    ${bench(1136, 812, 0.88, "var(--c-stone2)")}
    ${planter(956, 812, 0.82, "var(--c-stone2)", "var(--c-accent)")}
    ${bike(1042, 808, 0.92, "var(--c-accent)")}
    ${person(900, 812, 0.9, "var(--c-accent)")}
    ${person(934, 814, 0.76)}
    ${person(1052, 806, 0.82, "var(--c-accent3)")}
    ${person(806, 810, 0.8)}
    ${person(838, 814, 0.68, "var(--c-accent2)")}
    ${person(1200, 806, 0.78)}
    ${person(1340, 810, 0.74, "var(--c-accent2)")}
    ${person(250, 808, 0.76)}
    ${person(286, 812, 0.66, "var(--c-accent3)")}
    ${person(1520, 808, 0.76, "var(--c-accent)")}
    ${birdsFlock(640, 250, 1.0)}
    ${birdsFlock(1260, 300, 0.8)}
  </g>`;
}

function limaArt() {
  const random = rng(1535);
  const hf = ["var(--c-h1)", "var(--c-h2)", "var(--c-h3)", "var(--c-h4)"];
  let colonial = "";
  let hx = 250;
  let hi = 0;
  while (hx < 796) {
    const hw = 58 + random() * 26;
    const hh = 108 + random() * 46;
    const top = 752 - hh;
    const fill = hf[hi % hf.length];
    colonial += `<rect x="${n(hx)}" y="${n(top)}" width="${n(hw)}" height="${n(hh)}" fill="${fill}"/>`;
    colonial += `<rect x="${n(hx + hw * 0.84)}" y="${n(top)}" width="${n(hw * 0.16)}" height="${n(hh)}" fill="var(--c-dark)" opacity=".14"/>`;
    colonial += `<path d="M${n(hx - 3)} ${n(top)} L${n(hx + 4)} ${n(top - 11)} H${n(hx + hw - 4)} L${n(hx + hw + 3)} ${n(top)} Z" fill="var(--c-roof)"/>`;
    colonial += `<path d="M${n(hx + 4)} ${n(top - 11)} H${n(hx + hw - 4)} L${n(hx + hw + 3)} ${n(top)} H${n(hx - 3)} Z" fill="var(--c-dark)" opacity=".12"/>`;
    colonial += `<rect x="${n(hx - 3)}" y="${n(top + 1)}" width="${n(hw + 6)}" height="5" fill="var(--c-light)" opacity=".8"/>`;
    colonial += facade(hx + 6, top + 12, hw - 12, 42, { cols: 3, rows: 2, mx: 4, my: 5, gx: 5, gy: 5, lit: 0.56, seed: 1200 + hi });
    colonial += `<rect x="${n(hx + 5)}" y="${n(top + 62)}" width="${n(hw - 10)}" height="24" rx="2" fill="var(--c-wood)"/>`;
    colonial += `<rect x="${n(hx + 5)}" y="${n(top + 62)}" width="${n(hw - 10)}" height="4" rx="2" fill="var(--c-light)" opacity=".4"/>`;
    for (let b = 0; b < 7; b += 1) colonial += `<path d="M${n(hx + 9 + b * ((hw - 18) / 6))} ${n(top + 68)} v14" stroke="var(--c-light)" stroke-width="2" opacity=".4"/>`;
    colonial += `<g fill="${hi % 2 ? "var(--c-accent)" : "var(--c-accent2)"}"><circle cx="${n(hx + 13)}" cy="${n(top + 60)}" r="4"/><circle cx="${n(hx + 24)}" cy="${n(top + 57)}" r="4.6"/><circle cx="${n(hx + 36)}" cy="${n(top + 60)}" r="4"/><circle cx="${n(hx + hw - 16)}" cy="${n(top + 59)}" r="4"/></g>`;
    colonial += arcade(hx + 6, 704, hw - 12, 46, 3, "var(--c-arch)", 0.6);
    colonial += `<g class="lights-layer">${arcade(hx + 6, 704, hw - 12, 46, 3, "#ffd98a", 0.6)}</g>`;
    if (hi % 3 === 1) colonial += `<path d="M${n(hx + 8)} 700 H${n(hx + hw - 8)} L${n(hx + hw - 4)} 690 H${n(hx + 12)} Z" fill="var(--c-accent2)"/>`;
    hx += hw + 2;
    hi += 1;
  }
  let palaceArches = arcade(1028, 694, 356, 46, 9, "var(--c-arch)", 0.62);
  let palaceArchesLit = arcade(1028, 694, 356, 46, 9, "#ffd98a", 0.62);
  let palaceWindows = "";
  let palaceWindowsLit = "";
  for (let i = 0; i < 11; i += 1) {
    const wx = 1038 + i * 32;
    const win = `<path d="M${wx} 642 V624 Q${wx + 8} 610 ${wx + 16} 624 V642 Z"/>`;
    palaceWindows += win;
    if (i % 3 !== 2) palaceWindowsLit += win;
  }
  let palaceBalusters = "";
  for (let i = 0; i < 44; i += 1) palaceBalusters += `<rect x="${1024 + i * 8}" y="592" width="4" height="12" rx="1.6"/>`;
  let palacePilasters = "";
  for (let i = 0; i < 12; i += 1) palacePilasters += `<rect x="${1029 + i * 32}" y="614" width="5" height="34"/>`;
  const stall = (sx, sy, colA, colB) => `<g transform="translate(${sx} ${sy})">
      <ellipse cx="0" cy="2" rx="56" ry="5" fill="var(--c-dark)" opacity=".2"/>
      <rect x="-48" y="-26" width="96" height="5" rx="2" fill="var(--c-wood)"/>
      <rect x="-44" y="-21" width="5" height="21" fill="var(--c-wood)"/><rect x="39" y="-21" width="5" height="21" fill="var(--c-wood)"/>
      <path d="M-52 -26 L-42 -54 H42 L52 -26 Z" fill="${colA}"/>
      <path d="M-47 -40 H47" stroke="${colB}" stroke-width="6" opacity=".85"/>
      <path d="M-52 -26 H52" stroke="var(--c-dark)" stroke-width="2" opacity=".35"/>
      <rect x="-36" y="-37" width="22" height="11" rx="2" fill="var(--c-accent2)"/><rect x="-11" y="-37" width="22" height="11" rx="2" fill="var(--c-accent)"/><rect x="14" y="-37" width="22" height="11" rx="2" fill="var(--c-accent3)"/>
      <g fill="var(--c-accent2)"><circle cx="-30" cy="-39" r="3.4"/><circle cx="-22" cy="-41" r="3.6"/><circle cx="-15" cy="-39" r="3.4"/></g>
      <g fill="var(--c-accent)"><circle cx="-5" cy="-39" r="3.4"/><circle cx="3" cy="-41" r="3.6"/><circle cx="10" cy="-39" r="3.4"/></g>
      <g fill="var(--c-light)"><circle cx="20" cy="-39" r="3.4"/><circle cx="28" cy="-41" r="3.6"/><circle cx="36" cy="-39" r="3.4"/></g>
    </g>`;
  let paving = "";
  for (let i = 0; i < 30; i += 1) paving += `<ellipse cx="${n(-20 + random() * 1680)}" cy="${n(808 + random() * 90)}" rx="${n(9 + random() * 12)}" ry="${n(2 + random() * 2)}" fill="var(--c-ground2)" opacity=".4"/>`;
  return `
  <g id="l-city-back">
    ${ridge([[-40, 640], [140, 560], [340, 610], [560, 530], [800, 600], [1040, 540], [1260, 592], [1460, 548], [1640, 590]], 800, "var(--c-far2)", { opacity: 0.55 })}
    ${ridge([[-40, 680], [180, 636], [400, 654], [620, 630], [860, 606], [1074, 590], [1240, 606], [1420, 644], [1640, 672]], 800, "var(--c-hill)")}
    ${hill([[-40, 716], [260, 698], [520, 708], [780, 694], [1040, 670], [1280, 664], [1460, 690], [1640, 700]], 800, "var(--c-hill2)", { opacity: 0.8 })}
    <g fill="var(--c-hill3)" opacity=".7">
      <path d="M60 690 C 200 664 420 668 620 690 C 460 686 240 696 80 714 Z"/>
      <path d="M900 660 C 1060 610 1240 612 1420 654 C 1260 634 1080 644 930 676 Z"/>
      <path d="M1180 664 C 1310 640 1470 650 1620 678 C 1480 664 1330 668 1200 684 Z"/>
    </g>
    <g fill="var(--c-hill2)" opacity=".85">
      <rect x="880" y="620" width="12" height="8"/><rect x="898" y="612" width="14" height="9"/><rect x="918" y="622" width="11" height="8"/><rect x="936" y="600" width="13" height="9"/><rect x="956" y="612" width="15" height="9"/><rect x="978" y="596" width="12" height="8"/><rect x="998" y="606" width="14" height="9"/><rect x="1020" y="590" width="11" height="8"/>
      <rect x="300" y="676" width="14" height="9"/><rect x="322" y="668" width="16" height="10"/><rect x="346" y="678" width="12" height="8"/><rect x="366" y="662" width="15" height="10"/><rect x="392" y="672" width="13" height="9"/><rect x="414" y="660" width="14" height="9"/>
    </g>
    <path d="M700 640 C 760 610 840 590 940 566 C 860 600 800 628 744 664 C 720 680 690 700 660 712 Z" fill="var(--c-stone2)" opacity=".55"/>
    <path d="M1074 592 V636 M1054 612 H1094" stroke="var(--c-stone)" stroke-width="6" stroke-linecap="round"/>
    <g class="lights-layer"><path d="M1074 592 V636 M1054 612 H1094" stroke="#ffd98a" stroke-width="6" stroke-linecap="round" fill="none"/></g>
    <ellipse class="lamp-glow" cx="1074" cy="610" rx="44" ry="40"/>
  </g>
  <g id="l-city-far">
    ${skyline({ x: 40, end: 252, base: 756, minW: 30, maxW: 48, minH: 46, maxH: 96, fills: ["var(--c-far2)", "var(--c-mid2)"], win: true, winX: 14, winY: 20, seed: 561 })}
    ${colonial}
    <g>
      <ellipse class="lamp-glow" cx="878" cy="560" rx="170" ry="160" opacity=".55"/>
      <rect x="780" y="746" width="200" height="10" fill="var(--c-stone2)"/>
      <rect x="788" y="740" width="184" height="8" fill="var(--c-stone)"/>
      <rect x="792" y="404" width="58" height="338" fill="var(--c-cathedral)"/>
      <rect x="906" y="404" width="58" height="338" fill="var(--c-cathedral)"/>
      <rect x="792" y="404" width="14" height="338" fill="var(--c-light)" opacity=".38"/>
      <rect x="906" y="404" width="14" height="338" fill="var(--c-light)" opacity=".38"/>
      <rect x="834" y="404" width="16" height="338" fill="var(--c-cathedral2)" opacity=".75"/>
      <rect x="948" y="404" width="16" height="338" fill="var(--c-cathedral2)" opacity=".75"/>
      <g fill="var(--c-stone2)">
        <rect x="786" y="400" width="70" height="9" rx="1"/><rect x="900" y="400" width="70" height="9" rx="1"/>
        <rect x="786" y="478" width="70" height="6"/><rect x="900" y="478" width="70" height="6"/>
        <rect x="786" y="566" width="70" height="6"/><rect x="900" y="566" width="70" height="6"/>
        <rect x="786" y="650" width="70" height="6"/><rect x="900" y="650" width="70" height="6"/>
        <rect x="786" y="716" width="70" height="7"/><rect x="900" y="716" width="70" height="7"/>
      </g>
      <path d="M800 470 V432 Q820 402 840 432 V470 Z M914 470 V432 Q934 402 954 432 V470 Z" fill="var(--c-arch)"/>
      <g class="lights-layer" fill="#ffd98a"><path d="M800 470 V432 Q820 402 840 432 V470 Z M914 470 V432 Q934 402 954 432 V470 Z"/></g>
      <path d="M820 470 V428 M934 470 V428 M800 452 H840 M914 452 H954" fill="none" stroke="var(--c-cathedral2)" stroke-width="3" opacity=".85"/>
      <rect x="812" y="448" width="16" height="18" rx="6" fill="var(--c-accent2)" opacity=".85"/>
      <rect x="926" y="448" width="16" height="18" rx="6" fill="var(--c-accent2)" opacity=".85"/>
      <path d="M808 560 V514 Q820 496 832 514 V560 Z M932 560 V514 Q944 496 956 514 V560 Z" fill="var(--c-arch)" opacity=".85"/>
      <g class="lights-layer" fill="#ffd98a" opacity=".9"><path d="M808 560 V514 Q820 496 832 514 V560 Z M932 560 V514 Q944 496 956 514 V560 Z"/></g>
      <path d="M808 636 V598 Q820 582 832 598 V636 Z M932 636 V598 Q944 582 956 598 V636 Z" fill="var(--c-arch)" opacity=".85"/>
      <g class="lights-layer" fill="#ffd98a" opacity=".9"><path d="M808 636 V598 Q820 582 832 598 V636 Z M932 636 V598 Q944 582 956 598 V636 Z"/></g>
      <path d="M786 400 Q821 360 856 400 Z M900 400 Q935 360 970 400 Z" fill="var(--c-cathedral2)"/>
      <rect x="813" y="352" width="16" height="16" rx="2" fill="var(--c-cathedral)"/>
      <rect x="927" y="352" width="16" height="16" rx="2" fill="var(--c-cathedral)"/>
      <path d="M821 352 V326 M813 336 H829 M935 352 V326 M927 336 H943" fill="none" stroke="var(--c-accent2)" stroke-width="3.4" stroke-linecap="round"/>
      <rect x="850" y="520" width="56" height="222" fill="var(--c-cathedral2)"/>
      <path d="M842 520 L878 462 L914 520 Z" fill="var(--c-cathedral)"/>
      <path d="M850 520 L878 470 L906 520" fill="none" stroke="var(--c-light)" stroke-width="3" opacity=".5"/>
      <rect x="878" y="448" width="4" height="18" fill="var(--c-accent2)"/>
      <rect x="870" y="456" width="20" height="4" fill="var(--c-accent2)"/>
      <circle cx="878" cy="546" r="19" fill="var(--c-stone2)"/>
      <circle cx="878" cy="546" r="14" fill="var(--c-glass)"/>
      <g class="lights-layer"><circle cx="878" cy="546" r="14" fill="#ffd98a"/><circle cx="878" cy="546" r="6" fill="var(--c-stone2)" opacity=".55"/></g>
      <g fill="none" stroke="var(--c-cathedral)" stroke-width="2.2" opacity=".85"><path d="M878 532 V560 M864 546 H892 M868 536 L888 556 M888 536 L868 556"/></g>
      <path d="M856 730 V706 Q878 676 900 706 V730 Z" fill="var(--c-arch)"/>
      <path d="M838 730 V712 Q846 698 854 712 V730 Z M902 730 V712 Q910 698 918 712 V730 Z" fill="var(--c-arch)" opacity=".8"/>
      <path d="M878 706 V730 M856 718 H900" fill="none" stroke="var(--c-wood)" stroke-width="2.4" opacity=".9"/>
      <g class="lights-layer"><path d="M856 730 V706 Q878 676 900 706 V730 Z" fill="#ffd98a" opacity=".85"/></g>
      <circle cx="878" cy="604" r="11" fill="var(--c-cathedral)"/>
      <circle cx="878" cy="604" r="6" fill="var(--c-accent2)" opacity=".8"/>
      <path d="M866 620 H890" stroke="var(--c-stone2)" stroke-width="4"/>
    </g>
    <g>
      <ellipse class="lamp-glow" cx="1210" cy="600" rx="200" ry="130" opacity=".55"/>
      <rect x="1004" y="746" width="412" height="10" fill="var(--c-stone2)"/>
      <rect x="1014" y="740" width="392" height="8" fill="var(--c-stone)"/>
      <rect x="1022" y="650" width="376" height="92" fill="var(--c-cream)"/>
      <rect x="1022" y="694" width="376" height="48" fill="var(--c-stone2)" opacity=".4"/>
      <rect x="1022" y="608" width="376" height="44" fill="var(--c-stone)"/>
      <rect x="1022" y="612" width="376" height="4" fill="var(--c-light)" opacity=".6"/>
      <rect x="1022" y="650" width="376" height="5" fill="var(--c-light)" opacity=".7"/>
      <g fill="var(--c-arch)">${palaceArches}</g>
      <g class="lights-layer" fill="#ffd98a">${palaceArchesLit}</g>
      <g fill="var(--c-stone2)" opacity=".85">${palacePilasters}</g>
      <g fill="var(--c-arch)">${palaceWindows}</g>
      <g class="lights-layer" fill="#ffd98a">${palaceWindowsLit}</g>
      <rect x="1018" y="602" width="384" height="8" fill="var(--c-cream)"/>
      <rect x="1024" y="592" width="372" height="12" fill="var(--c-stone2)" opacity=".5"/>
      <g fill="var(--c-stone2)">${palaceBalusters}</g>
      <rect x="1020" y="588" width="380" height="6" rx="2" fill="var(--c-light)"/>
      <path d="M1140 602 L1206 556 L1272 602 Z" fill="var(--c-roof)"/>
      <circle cx="1206" cy="590" r="11" fill="var(--c-accent2)"/>
      <circle cx="1206" cy="590" r="7" fill="var(--c-accent)" opacity=".75"/>
      <rect x="1204" y="520" width="4" height="40" fill="var(--c-dark)"/>
      <rect x="1208" y="522" width="30" height="18" fill="var(--c-accent)"/>
      <rect x="1208" y="528" width="30" height="6" fill="var(--c-light)" opacity=".85"/>
      <path d="M1046 592 V560 M1370 592 V560" fill="none" stroke="var(--c-dark)" stroke-width="2.6"/>
      <rect x="1046" y="560" width="24" height="15" fill="var(--c-accent)"/><rect x="1046" y="565" width="24" height="5" fill="var(--c-light)"/><rect x="1046" y="570" width="24" height="5" fill="var(--c-accent)"/>
      <rect x="1370" y="560" width="24" height="15" fill="var(--c-accent)"/><rect x="1370" y="565" width="24" height="5" fill="var(--c-light)"/><rect x="1370" y="570" width="24" height="5" fill="var(--c-accent)"/>
      <rect x="1026" y="616" width="8" height="126" fill="var(--c-light)" opacity=".45"/>
      <rect x="1386" y="616" width="8" height="126" fill="var(--c-light)" opacity=".45"/>
    </g>
    ${skyline({ x: 1420, end: 1640, base: 756, minW: 30, maxW: 50, minH: 50, maxH: 110, fills: ["var(--c-mid2)", "var(--c-far2)"], win: true, winX: 14, winY: 20, seed: 562 })}
  </g>
    <g>
      <ellipse class="lamp-glow" cx="888" cy="560" rx="130" ry="100" opacity=".55"/>
      <rect x="824" y="480" width="40" height="272" fill="var(--c-stone)"/>
      <rect x="912" y="480" width="40" height="272" fill="var(--c-stone)"/>
      <rect x="824" y="480" width="11" height="272" fill="var(--c-light)" opacity=".35"/>
      <rect x="912" y="480" width="11" height="272" fill="var(--c-light)" opacity=".35"/>
      <rect x="864" y="560" width="48" height="192" fill="var(--c-stone2)"/>
      <path d="M860 560 L888 524 L916 560 Z" fill="var(--c-stone2)"/>
      <g fill="var(--c-arch)"><path d="M834 566 V524 Q844 502 854 524 V566 Z M922 566 V524 Q932 502 942 524 V566 Z"/></g>
      <g class="lights-layer" fill="#ffd98a"><path d="M834 566 V524 Q844 502 854 524 V566 Z M922 566 V524 Q932 502 942 524 V566 Z"/></g>
      <rect x="818" y="472" width="52" height="10" fill="var(--c-stone2)"/>
      <rect x="906" y="472" width="52" height="10" fill="var(--c-stone2)"/>
      <path d="M828 472 Q 844 442 860 472 Z M916 472 Q 932 442 948 472 Z" fill="var(--c-stone)"/>
      <path d="M844 446 V430 M932 446 V430" stroke="var(--c-accent2)" stroke-width="2.6"/>
      <circle cx="888" cy="600" r="16" fill="var(--c-glass)"/>
      <circle cx="888" cy="600" r="16" fill="none" stroke="var(--c-stone2)" stroke-width="3.4"/>
      <g class="lights-layer"><circle cx="888" cy="600" r="16" fill="#ffd98a"/><circle cx="888" cy="600" r="9" fill="var(--c-stone2)" opacity=".6"/></g>
      <g fill="var(--c-arch)"><path d="M874 752 V716 Q888 694 902 716 V752 Z"/></g>
      <g class="lights-layer" fill="#ffd98a"><path d="M874 752 V716 Q888 694 902 716 V752 Z"/></g>
      <rect x="864" y="680" width="48" height="6" fill="var(--c-stone)" opacity=".8"/>
      <rect x="820" y="690" width="8" height="62" fill="var(--c-light)" opacity=".35"/><rect x="948" y="690" width="8" height="62" fill="var(--c-light)" opacity=".35"/>
    </g>
    <g>
      <rect x="980" y="640" width="300" height="112" fill="var(--c-cream)"/>
      <rect x="980" y="640" width="300" height="8" fill="var(--c-light)" opacity=".7"/>
      <rect x="986" y="690" width="288" height="62" fill="var(--c-stone2)" opacity=".45"/>
      ${palaceArches}
      <g class="lights-layer" fill="#ffd98a">${palaceArchesLit}</g>
      <rect x="1004" y="644" width="62" height="32" rx="2" fill="var(--c-wood)"/>
      <rect x="1150" y="644" width="62" height="32" rx="2" fill="var(--c-wood)"/>
      <path d="M1012 650 v22 M1022 650 v22 M1032 650 v22 M1042 650 v22 M1052 650 v22 M1158 650 v22 M1168 650 v22 M1178 650 v22 M1188 650 v22 M1198 650 v22" stroke="var(--c-light)" stroke-width="2" opacity=".3"/>
      <rect x="986" y="646" width="9" height="106" fill="var(--c-light)"/><rect x="1076" y="646" width="8" height="106" fill="var(--c-light)"/><rect x="1248" y="646" width="8" height="106" fill="var(--c-light)"/><rect x="1264" y="646" width="9" height="106" fill="var(--c-light)"/>
      <rect x="974" y="628" width="312" height="14" fill="var(--c-cream)"/>
      <rect x="974" y="628" width="312" height="4" fill="var(--c-light)" opacity=".8"/>
      <g fill="var(--c-cream)"><rect x="980" y="618" width="8" height="10"/><rect x="996" y="618" width="8" height="10"/><rect x="1094" y="618" width="8" height="10"/><rect x="1110" y="618" width="8" height="10"/><rect x="1126" y="618" width="8" height="10"/><rect x="1142" y="618" width="8" height="10"/><rect x="1158" y="618" width="8" height="10"/><rect x="1174" y="618" width="8" height="10"/><rect x="1190" y="618" width="8" height="10"/><rect x="1206" y="618" width="8" height="10"/><rect x="1222" y="618" width="8" height="10"/><rect x="1238" y="618" width="8" height="10"/><rect x="1254" y="618" width="8" height="10"/><rect x="1272" y="618" width="8" height="10"/></g>
      <g>
        <path d="M1002 628 V602 M1272 628 V602" stroke="var(--c-dark)" stroke-width="2.4"/>
        <rect x="1002" y="604" width="8" height="14" fill="var(--c-accent)"/><rect x="1010" y="604" width="8" height="14" fill="var(--c-light)"/><rect x="1018" y="604" width="8" height="14" fill="var(--c-accent)"/>
        <rect x="1272" y="604" width="8" height="14" fill="var(--c-accent)"/><rect x="1280" y="604" width="8" height="14" fill="var(--c-light)"/><rect x="1288" y="604" width="8" height="14" fill="var(--c-accent)"/>
      </g>
    </g>
  </g>
  <g id="l-city-mid">
    ${roundTree(468, 764, 0.56)}
    ${palm(748, 758, 0.46, { flip: true })}
    ${palm(1344, 762, 0.5)}
    ${blossomTree(1394, 764, 0.6)}
    ${roundTree(1502, 764, 0.62)}
    ${lampPost(700, 754, 0.84, { side: 1 })}
    ${lampPost(1318, 754, 0.84, { side: -1 })}
  </g>
  <g id="l-city-near"></g>
  <g id="l-city-front">
    <defs>
      <linearGradient id="lima-ground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--c-ground)"/><stop offset="1" stop-color="var(--c-ground2)"/></linearGradient>
    </defs>
    <rect x="-40" y="756" width="1680" height="148" fill="url(#lima-ground)"/>
    <path d="M-40 762 H1640" stroke="var(--c-light)" stroke-width="4" opacity=".35"/>
    <g stroke="var(--c-ground2)" stroke-width="2" opacity=".34"><path d="M-40 792 H1640 M-40 836 H1640 M-40 872 H1640"/></g>
    <g fill="var(--c-light)" opacity=".28">
      <ellipse cx="160" cy="812" rx="46" ry="9"/><ellipse cx="360" cy="814" rx="46" ry="9"/><ellipse cx="560" cy="810" rx="46" ry="9"/><ellipse cx="760" cy="814" rx="46" ry="9"/><ellipse cx="960" cy="810" rx="46" ry="9"/><ellipse cx="1160" cy="814" rx="46" ry="9"/><ellipse cx="1360" cy="810" rx="46" ry="9"/><ellipse cx="1560" cy="814" rx="46" ry="9"/>
    </g>
    <rect x="-40" y="862" width="1680" height="42" fill="var(--c-ground2)"/>
    <rect x="-40" y="862" width="1680" height="3" fill="var(--c-light)" opacity=".4"/>
    <g stroke="var(--c-light)" stroke-width="4" stroke-dasharray="34 26" opacity=".5"><path d="M40 884 H1560"/></g>
    ${paving}
    ${puddles([[770, 878, 44, 6], [1006, 884, 64, 8], [1180, 878, 38, 6], [900, 886, 48, 7]])}
    <g>
      <ellipse class="lamp-glow" cx="620" cy="790" rx="64" ry="52" opacity=".45"/>
      <ellipse cx="620" cy="856" rx="96" ry="7" fill="var(--c-dark)" opacity=".18"/>
      <ellipse cx="620" cy="842" rx="86" ry="20" fill="var(--c-stone2)"/>
      <ellipse cx="620" cy="837" rx="76" ry="16" fill="var(--c-stone)"/>
      <ellipse cx="620" cy="834" rx="64" ry="11" fill="var(--c-water)"/>
      <path d="M620 834 C 606 818 600 802 602 786 M620 834 C 634 818 640 802 638 786 M620 834 V780" fill="none" stroke="var(--c-light)" stroke-width="3" stroke-linecap="round" opacity=".75"/>
      <ellipse cx="620" cy="834" rx="40" ry="5" fill="none" stroke="var(--c-light)" stroke-width="2" opacity=".5"/>
      <rect x="612" y="782" width="16" height="52" fill="var(--c-stone2)"/>
      <ellipse cx="620" cy="782" rx="34" ry="9" fill="var(--c-accent2)"/>
      <ellipse cx="620" cy="779" rx="26" ry="6" fill="var(--c-water)"/>
      <path d="M620 779 V752" fill="none" stroke="var(--c-light)" stroke-width="3.4" stroke-linecap="round" opacity=".85"/>
    </g>
    ${stall(1016, 850, "var(--c-accent)", "var(--c-light)")}
    ${stall(1296, 848, "var(--c-accent2)", "var(--c-accent3)")}
    ${car(478, 892, 0.82, "var(--c-accent2)", { taxi: true })}
    ${car(1082, 896, 0.84, "var(--c-dark)")}
    ${car(1384, 894, 0.78, "var(--c-accent3)", { flip: true })}
    ${lampPost(726, 842, 1.12, { side: 1 })}
    ${lampPost(1244, 840, 1.12, { side: -1 })}
    ${festoon(754, 688, 1216, 688, 28, 10, "var(--c-accent)")}
    ${blossomTree(722, 782, 0.82)}
    ${blossomTree(1430, 784, 0.86)}
    ${roundTree(438, 800, 0.9)}
    ${roundTree(1552, 794, 0.94)}
    ${palm(1602, 790, 0.72, { flip: true })}
    ${bench(750, 854, 0.92, "var(--c-stone2)")}
    ${bench(1160, 854, 0.92, "var(--c-stone2)")}
    ${planter(852, 856, 0.86, "var(--c-stone2)", "var(--c-accent)")}
    ${planter(1112, 854, 0.82, "var(--c-stone2)", "var(--c-accent2)")}
    ${bike(962, 852, 0.96, "var(--c-accent3)")}
    ${person(880, 860, 0.94, "var(--c-accent)")}
    ${person(914, 862, 0.8)}
    ${person(948, 854, 0.88, "var(--c-accent3)")}
    ${person(836, 848, 0.84)}
    ${person(806, 854, 0.7, "var(--c-accent2)")}
    ${person(1052, 842, 0.86, "var(--c-accent)")}
    ${person(1092, 846, 0.72)}
    ${person(1136, 842, 0.8, "var(--c-accent2)")}
    ${person(1338, 838, 0.84)}
    ${person(1372, 840, 0.7, "var(--c-accent3)")}
    ${person(360, 846, 0.8, "var(--c-accent3)")}
    ${person(392, 850, 0.68)}
    ${person(1320, 840, 0.8, "var(--c-accent)")}
    <g fill="var(--c-dark)" opacity=".7"><ellipse cx="560" cy="866" rx="5" ry="3.4"/><circle cx="555" cy="861" r="2.4"/><ellipse cx="574" cy="870" rx="5" ry="3.4"/><circle cx="579" cy="865" r="2.4"/><ellipse cx="520" cy="860" rx="4.4" ry="3"/><circle cx="516" cy="856" r="2.2"/></g>
    ${birdsFlock(560, 310, 1.05)}
    ${birdsFlock(1230, 250, 0.8)}
  </g>`;
}

function bogotaArt() {
  const random = rng(1538);
  let busWindows = "";
  for (let i = 0; i < 8; i += 1) busWindows += `<rect x="${-88 + i * 22}" y="-44" width="17" height="19" rx="3"/>`;
  let paving = "";
  for (let i = 0; i < 26; i += 1) paving += `<ellipse cx="${n(-20 + random() * 1680)}" cy="${n(766 + random() * 74)}" rx="${n(9 + random() * 12)}" ry="${n(2 + random() * 2)}" fill="var(--c-ground2)" opacity=".4"/>`;
  const tower = (x, top, w, h, fill, shade, seed, o = {}) => {
    const cols = Math.max(2, Math.floor((w - 8) / 11));
    const rows = Math.max(3, Math.floor((h - 12) / 17));
    let out = `<rect x="${n(x)}" y="${n(top)}" width="${n(w)}" height="${n(h)}" fill="${fill}"/>`;
    out += `<rect x="${n(x + w * 0.78)}" y="${n(top)}" width="${n(w * 0.22)}" height="${n(h)}" fill="${shade}" opacity=".5"/>`;
    out += `<rect x="${n(x)}" y="${n(top)}" width="${n(w * 0.12)}" height="${n(h)}" fill="var(--c-light)" opacity=".3"/>`;
    out += `<rect x="${n(x)}" y="${n(top)}" width="${n(w)}" height="3.4" fill="var(--c-light)" opacity=".55"/>`;
    out += facade(x + 4, top + 8, w - 8, h - 12, { cols, rows, mx: 2, my: 2, gx: 3, gy: 4, lit: o.lit ?? 0.42, seed });
    out += `<g class="lights-layer">${facade(x + 4, top + 8, w - 8, h - 12, { cols, rows, mx: 2, my: 2, gx: 3, gy: 4, lit: 0.82, seed: seed + 3 })}</g>`;
    if (o.brick) for (let i = 0; i < 5; i += 1) out += `<path d="M${n(x)} ${n(top + 16 + i * 24)} H${n(x + w)}" stroke="${shade}" stroke-width="1.4" opacity=".32"/>`;
    if (o.crown === "spire") out += `<rect x="${n(x + w * 0.46)}" y="${n(top - 26)}" width="4" height="28" fill="${shade}"/><rect x="${n(x + w * 0.2)}" y="${n(top - 8)}" width="${n(w * 0.6)}" height="9" fill="${fill}"/>`;
    else if (o.crown === "step") out += `<rect x="${n(x + w * 0.16)}" y="${n(top - 12)}" width="${n(w * 0.68)}" height="13" fill="${fill}"/><rect x="${n(x + w * 0.34)}" y="${n(top - 22)}" width="${n(w * 0.32)}" height="11" fill="${shade}"/>`;
    else if (o.crown === "slant") out += `<path d="M${n(x)} ${n(top + 1)} L${n(x + w)} ${n(top - 16)} V${n(top + 1)} Z" fill="${shade}"/>`;
    else out += `<rect x="${n(x - 2)}" y="${n(top - 5)}" width="${n(w + 4)}" height="7" rx="2" fill="${shade}"/>`;
    if (o.sign) out += `<rect x="${n(x + w * 0.18)}" y="${n(top + 14)}" width="${n(w * 0.64)}" height="9" rx="2" fill="${o.sign}"/><rect class="lamp" x="${n(x + w * 0.22)}" y="${n(top + 16.5)}" width="${n(w * 0.56)}" height="4" rx="2"/>`;
    return out;
  };
  const leftTowers = [
    [86, 664, 44, 96, "var(--c-mid2)", "var(--c-dark)", "cap"],
    [136, 632, 40, 128, "var(--c-brick)", "var(--c-brick2)", "step", true],
    [182, 600, 50, 160, "var(--c-mid)", "var(--c-mid2)", "slant"],
    [238, 642, 40, 118, "var(--c-far2)", "var(--c-mid2)", "cap"],
    [282, 562, 46, 198, "var(--c-glass)", "var(--c-glass2)", "spire"],
    [334, 622, 42, 138, "var(--c-brick)", "var(--c-brick2)", "cap", true, "var(--c-accent)"],
    [382, 590, 54, 170, "var(--c-mid)", "var(--c-mid2)", "step"],
    [442, 650, 38, 110, "var(--c-far2)", "var(--c-mid2)", "cap"],
    [486, 542, 48, 218, "var(--c-glass)", "var(--c-glass2)", "slant"],
    [540, 602, 44, 158, "var(--c-mid2)", "var(--c-dark)", "step", false, "var(--c-accent2)"],
    [590, 640, 42, 120, "var(--c-brick)", "var(--c-brick2)", "cap", true],
    [638, 572, 52, 188, "var(--c-mid)", "var(--c-mid2)", "spire"],
    [696, 630, 40, 130, "var(--c-far2)", "var(--c-mid2)", "cap"],
    [742, 606, 46, 154, "var(--c-teal)", "var(--c-steel2)", "step"],
    [794, 656, 40, 104, "var(--c-brick)", "var(--c-brick2)", "cap", true]
  ];
  let towersLeft = "";
  leftTowers.forEach(([x, top, w, h, fill, shade, crown, brick, sign], i) => {
    towersLeft += tower(x, top, w, h, fill, shade, 601 + i * 7, { crown, brick, sign });
  });
  const rightTowers = [
    [1004, 646, 40, 114, "var(--c-mid)", "var(--c-mid2)", "cap"],
    [1050, 604, 48, 156, "var(--c-brick)", "var(--c-brick2)", "step", true],
    [1104, 632, 40, 128, "var(--c-mid2)", "var(--c-dark)", "slant"],
    [1150, 560, 50, 200, "var(--c-glass)", "var(--c-glass2)", "spire"],
    [1206, 612, 44, 148, "var(--c-far2)", "var(--c-mid2)", "cap"],
    [1256, 580, 52, 180, "var(--c-mid)", "var(--c-mid2)", "step", false, "var(--c-accent2)"],
    [1314, 642, 42, 118, "var(--c-brick)", "var(--c-brick2)", "cap", true],
    [1362, 552, 48, 208, "var(--c-teal)", "var(--c-steel2)", "slant"],
    [1416, 602, 46, 158, "var(--c-mid2)", "var(--c-dark)", "spire"],
    [1468, 632, 40, 128, "var(--c-far2)", "var(--c-mid2)", "cap"],
    [1514, 582, 50, 178, "var(--c-glass)", "var(--c-glass2)", "step", false, "var(--c-accent)"],
    [1570, 644, 44, 116, "var(--c-brick)", "var(--c-brick2)", "cap", true]
  ];
  let towersRight = "";
  rightTowers.forEach(([x, top, w, h, fill, shade, crown, brick, sign], i) => {
    towersRight += tower(x, top, w, h, fill, shade, 640 + i * 7, { crown, brick, sign });
  });
  let mainFloors = "";
  for (let i = 0; i < 15; i += 1) mainFloors += `<path d="M884 ${352 + i * 26} H932" stroke="var(--c-glass2)" stroke-width="2" opacity=".45"/>`;
  const stall = (sx, sy, colA, colB) => `<g transform="translate(${sx} ${sy})">
      <ellipse cx="0" cy="2" rx="54" ry="5" fill="var(--c-dark)" opacity=".2"/>
      <rect x="-46" y="-24" width="92" height="5" rx="2" fill="var(--c-wood)"/>
      <rect x="-42" y="-19" width="5" height="19" fill="var(--c-wood)"/><rect x="37" y="-19" width="5" height="19" fill="var(--c-wood)"/>
      <path d="M-52 -24 L-40 -58 H40 L52 -24 Z" fill="${colA}"/>
      <path d="M-46 -42 H46" stroke="${colB}" stroke-width="6" opacity=".85"/>
      <path d="M-40 -58 Q 0 -68 40 -58" fill="none" stroke="var(--c-dark)" stroke-width="2" opacity=".3"/>
      <rect x="-34" y="-35" width="22" height="11" rx="2" fill="var(--c-accent2)"/><rect x="-9" y="-35" width="22" height="11" rx="2" fill="var(--c-accent)"/><rect x="16" y="-35" width="20" height="11" rx="2" fill="var(--c-accent3)"/>
      <g fill="var(--c-accent2)"><circle cx="-28" cy="-37" r="3.4"/><circle cx="-20" cy="-39" r="3.6"/><circle cx="-13" cy="-37" r="3.4"/></g>
      <g fill="var(--c-accent)"><circle cx="-3" cy="-37" r="3.4"/><circle cx="5" cy="-39" r="3.6"/><circle cx="12" cy="-37" r="3.4"/></g>
      <g fill="var(--c-light)"><circle cx="22" cy="-37" r="3.4"/><circle cx="30" cy="-39" r="3.6"/><circle cx="36" cy="-37" r="3.4"/></g>
    </g>`;
  return `
  <g id="l-city-back">
    ${ridge([[-40, 656], [180, 566], [380, 622], [600, 590], [820, 628], [1040, 560], [1240, 588], [1440, 600], [1640, 632]], 830, "var(--c-far)", { opacity: 0.6 })}
    ${hill([[-40, 700], [180, 674], [380, 690], [580, 660], [780, 606], [960, 536], [1096, 486], [1220, 502], [1340, 580], [1460, 658], [1640, 700]], 810, "var(--c-mount)")}
    <path d="M1096 486 C 1076 520 1050 560 1030 610 C 1070 570 1110 540 1150 520 C 1130 512 1110 500 1096 486 Z" fill="var(--c-mount2)" opacity=".45"/>
    <path d="M1096 486 C 1118 520 1150 548 1196 566 C 1160 540 1136 512 1112 492 Z" fill="var(--c-mount2)" opacity=".55"/>
    <g fill="var(--c-mount2)" opacity=".8"><ellipse cx="960" cy="612" rx="16" ry="7"/><ellipse cx="1020" cy="584" rx="14" ry="6"/><ellipse cx="1160" cy="562" rx="16" ry="7"/><ellipse cx="1226" cy="604" rx="14" ry="6"/><ellipse cx="880" cy="654" rx="18" ry="7"/><ellipse cx="1284" cy="654" rx="16" ry="6"/><ellipse cx="912" cy="634" rx="13" ry="6"/><ellipse cx="1074" cy="566" rx="12" ry="5"/><ellipse cx="1132" cy="530" rx="13" ry="5"/><ellipse cx="1252" cy="638" rx="15" ry="6"/><ellipse cx="796" cy="676" rx="17" ry="7"/><ellipse cx="1400" cy="672" rx="16" ry="6"/></g>
    <g fill="var(--c-stone)" opacity=".9"><rect x="992" y="594" width="9" height="6"/><rect x="1006" y="588" width="10" height="7"/><rect x="1022" y="596" width="8" height="6"/><rect x="1040" y="578" width="9" height="6"/><rect x="1054" y="584" width="10" height="7"/><rect x="1186" y="560" width="9" height="6"/><rect x="1202" y="570" width="10" height="7"/><rect x="1218" y="588" width="8" height="6"/><rect x="860" y="644" width="9" height="6"/><rect x="876" y="636" width="10" height="7"/></g>
    <path d="M1102 494 L1320 640" stroke="var(--c-dark)" stroke-width="2" opacity=".5"/>
    <g transform="translate(1210 566)"><path d="M0 0 V-8" stroke="var(--c-dark)" stroke-width="2.4"/><rect x="-8" y="0" width="16" height="11" rx="3" fill="var(--c-accent2)"/><rect class="win-lit" x="-5" y="2" width="10" height="6" rx="1.6"/><circle class="lamp" cx="0" cy="-6" r="2.2"/></g>
    <path d="M1092 490 L1058 540 L1072 552 L1042 604 L1056 616 L1030 658" fill="none" stroke="var(--c-stone)" stroke-width="2.2" opacity=".55"/>
    ${hill([[-40, 722], [240, 702], [480, 712], [720, 692], [960, 666], [1200, 626], [1400, 670], [1640, 716]], 810, "var(--c-mount2)")}
    <path d="M-40 700 C 120 684 300 690 470 706 C 320 702 160 704 -40 724 Z" fill="var(--c-mount)" opacity=".4"/>
    <g>
      <rect x="1082" y="466" width="30" height="26" fill="var(--c-light)"/>
      <path d="M1078 468 L1097 450 L1116 468 Z" fill="var(--c-stone2)"/>
      <rect x="1088" y="440" width="16" height="24" fill="var(--c-light)"/>
      <path d="M1086 442 L1096 424 L1106 442 Z" fill="var(--c-stone2)"/>
      <path d="M1096 424 V412" stroke="var(--c-accent2)" stroke-width="2.6"/>
      <circle class="lamp" cx="1096" cy="476" r="3"/>
      <ellipse class="lamp-glow" cx="1096" cy="470" rx="40" ry="34"/>
    </g>
  </g>
  <g id="l-city-far">
    ${towersLeft}
    <g>
      <ellipse class="lamp-glow" cx="908" cy="400" rx="150" ry="150" opacity=".5"/>
      <rect x="874" y="744" width="72" height="16" fill="var(--c-stone2)"/>
      <path d="M882 760 V332 H934 V760 Z" fill="var(--c-glass)"/>
      <path d="M882 760 V332 H898 V760 Z" fill="var(--c-light)" opacity=".34"/>
      <path d="M920 340 H934 V760 H920 Z" fill="var(--c-glass2)" opacity=".8"/>
      ${mainFloors}
      ${facade(886, 344, 44, 408, { cols: 4, rows: 20, mx: 4, my: 5, gx: 5, gy: 6, lit: 0.46, seed: 602 })}
      <g class="lights-layer">${facade(886, 344, 44, 408, { cols: 4, rows: 20, mx: 4, my: 5, gx: 5, gy: 6, lit: 0.8, seed: 603 })}</g>
      <path d="M882 332 H934 L926 312 H890 Z" fill="var(--c-steel2)"/>
      <rect x="898" y="294" width="20" height="20" fill="var(--c-steel2)"/>
      <rect x="904" y="260" width="8" height="36" fill="var(--c-steel2)"/>
      <path d="M908 260 V236" fill="none" stroke="var(--c-steel2)" stroke-width="3"/>
      <circle class="lamp" cx="908" cy="234" r="4.4"/>
      <ellipse class="lamp-glow" cx="908" cy="234" rx="26" ry="24"/>
      <rect x="888" y="352" width="40" height="10" rx="2" fill="var(--c-accent)"/>
      <rect class="lamp" x="892" y="355" width="32" height="4" rx="2"/>
      <path d="M942 760 V432 H972 V760 Z" fill="var(--c-glass2)"/>
      <path d="M947 440 H967 V760 H947 Z" fill="var(--c-glass)" opacity=".6"/>
      <path d="M942 432 L957 408 L972 432 Z" fill="var(--c-steel2)"/>
    </g>
    ${towersRight}
  </g>
  <g id="l-city-mid">
    ${roundTree(64, 766, 0.62)}
    ${roundTree(250, 764, 0.54)}
    ${palm(602, 762, 0.44, { flip: true })}
    ${blossomTree(1364, 766, 0.72)}
    ${roundTree(1490, 766, 0.64)}
    ${roundTree(1622, 766, 0.58)}
    ${lampPost(700, 756, 0.86, { side: 1 })}
    ${lampPost(1010, 756, 0.86, { side: -1 })}
    ${lampPost(1290, 756, 0.86, { side: 1 })}
  </g>
  <g id="l-city-near"></g>
  <g id="l-city-front">
    <defs>
      <linearGradient id="bogota-ground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--c-ground)"/><stop offset="1" stop-color="var(--c-ground2)"/></linearGradient>
    </defs>
    <rect x="-40" y="756" width="1680" height="148" fill="url(#bogota-ground)"/>
    <path d="M-40 762 H1640" stroke="var(--c-light)" stroke-width="4" opacity=".35"/>
    <rect x="-40" y="782" width="1680" height="26" fill="var(--c-bike)"/>
    <path d="M-40 795 H1640" stroke="var(--c-light)" stroke-width="3" stroke-dasharray="22 16" opacity=".6"/>
    <rect x="-40" y="808" width="1680" height="28" fill="var(--c-ground)" opacity=".75"/>
    <rect x="-40" y="836" width="1680" height="68" fill="var(--c-ground2)"/>
    <rect x="-40" y="836" width="1680" height="3" fill="var(--c-light)" opacity=".45"/>
    <g stroke="var(--c-light)" stroke-width="4" stroke-dasharray="40 30" opacity=".55"><path d="M20 872 H1580"/></g>
    ${paving}
    ${puddles([[770, 826, 44, 6], [1006, 850, 64, 8], [1180, 898, 38, 5], [900, 846, 48, 6]])}
    <g transform="translate(1000 874)">
      <ellipse cx="0" cy="14" rx="104" ry="6" fill="var(--c-dark)" opacity=".25"/>
      <rect x="-94" y="-54" width="188" height="54" rx="8" fill="var(--c-accent)"/>
      <rect x="-94" y="-24" width="188" height="10" fill="var(--c-dark)" opacity=".35"/>
      <rect x="-94" y="-54" width="188" height="6" rx="3" fill="var(--c-light)" opacity=".5"/>
      <g class="win-glass">${busWindows}</g>
      <g class="win-lit">${busWindows}</g>
      <rect class="win-lit" x="76" y="-46" width="12" height="26" rx="3"/>
      <rect x="-34" y="-64" width="68" height="10" rx="3" fill="var(--c-dark)"/>
      <rect class="win-lit" x="-28" y="-61" width="56" height="4" rx="2"/>
      <circle cx="-56" cy="2" r="14" fill="var(--c-dark)"/><circle cx="-56" cy="2" r="6" fill="var(--c-light)"/>
      <circle cx="56" cy="2" r="14" fill="var(--c-dark)"/><circle cx="56" cy="2" r="6" fill="var(--c-light)"/>
      <circle class="lamp" cx="88" cy="-14" r="4"/>
    </g>
    ${car(470, 890, 0.82, "var(--c-accent2)", { taxi: true })}
    ${car(1400, 892, 0.78, "var(--c-accent)", { flip: true })}
    ${bike(330, 810, 0.9, "var(--c-accent)")}
    ${bike(640, 810, 0.86, "var(--c-accent2)")}
    ${bike(1260, 810, 0.9, "var(--c-light)")}
    ${stall(1084, 832, "var(--c-accent)", "var(--c-light)")}
    ${stall(588, 832, "var(--c-accent2)", "var(--c-accent)")}
    ${lampPost(688, 832, 1.06, { side: 1 })}
    ${lampPost(1326, 830, 1.06, { side: -1 })}
    ${festoon(712, 704, 1300, 704, 30, 10, "var(--c-accent2)")}
    ${roundTree(446, 828, 0.84)}
    ${blossomTree(1572, 828, 0.84)}
    ${bench(760, 832, 0.9, "var(--c-stone2)")}
    ${planter(830, 832, 0.84, "var(--c-stone2)", "var(--c-accent)")}
    ${planter(1190, 830, 0.82, "var(--c-stone2)", "var(--c-accent2)")}
    ${person(900, 830, 0.86, "var(--c-accent)")}
    ${person(936, 832, 0.78)}
    ${person(1130, 830, 0.84, "var(--c-accent3)")}
    ${person(1164, 832, 0.72)}
    ${person(808, 830, 0.82)}
    ${person(764, 832, 0.68, "var(--c-accent2)")}
    ${person(1370, 830, 0.8, "var(--c-accent)")}
    ${person(420, 830, 0.8)}
    ${person(366, 828, 0.76, "var(--c-accent2)")}
    ${person(668, 824, 0.76, "var(--c-accent3)")}
    ${birdsFlock(560, 310, 1.05)}
    ${birdsFlock(1260, 260, 0.8)}
  </g>`;
}

function glassTower(x, top, w, h, fill, shade, seed) {
  const cols = Math.max(2, Math.floor(w / 13));
  const rows = Math.max(3, Math.floor(h / 20));
  const glass = facade(x + w * 0.16, top + 8, w * 0.66, h - 12, { cols, rows, mx: 3, my: 3, gx: 3, gy: 4, lit: 0.42, seed });
  const lit = facade(x + w * 0.16, top + 8, w * 0.66, h - 12, { cols, rows, mx: 3, my: 3, gx: 3, gy: 4, lit: 0.78, seed: seed + 5 });
  return `<rect x="${n(x)}" y="${n(top)}" width="${n(w)}" height="${n(h)}" fill="${fill}"/><rect x="${n(x + w * 0.72)}" y="${n(top)}" width="${n(w * 0.28)}" height="${n(h)}" fill="${shade}" opacity=".55"/><rect x="${n(x)}" y="${n(top)}" width="${n(w)}" height="4" fill="var(--c-light)" opacity=".5"/><rect x="${n(x + w * 0.06)}" y="${n(top + 6)}" width="${n(w * 0.1)}" height="${n(h - 8)}" fill="var(--c-light)" opacity=".3"/>${glass}<g class="lights-layer">${lit}</g>`;
}

function vancouverArt() {
  const random = rng(6041);
  const ridgePts = [[-40, 560], [60, 502], [150, 520], [250, 472], [330, 420], [404, 470], [470, 500], [530, 388], [610, 470], [690, 500], [790, 520], [870, 470], [960, 356], [1050, 448], [1100, 470], [1150, 380], [1236, 470], [1290, 500], [1350, 398], [1440, 480], [1500, 510], [1530, 436], [1620, 520], [1660, 540]];
  const peaks = [[330, 420, 404, 470, 250, 472], [530, 388, 610, 470, 470, 500], [960, 356, 1050, 448, 870, 470], [1150, 380, 1236, 470, 1100, 470], [1350, 398, 1440, 480, 1290, 500], [1530, 436, 1620, 520, 1500, 510]];
  const baseSnow = (x, y, s) => `<path d="M${x} ${y} C${n(x - 14 * s)} ${n(y + 9 * s)} ${n(x - 20 * s)} ${n(y + 20 * s)} ${n(x - 26 * s)} ${n(y + 30 * s)} L${n(x - 10 * s)} ${n(y + 24 * s)} L${n(x - 2 * s)} ${n(y + 36 * s)} L${n(x + 8 * s)} ${n(y + 22 * s)} L${n(x + 24 * s)} ${n(y + 28 * s)} Z"/>`;
  let snowCaps = "";
  let facets = "";
  for (const [px, py, rx, ry, lx, ly] of peaks) {
    const t = 0.5;
    const ax = px + (lx - px) * t;
    const ay = py + (ly - py) * t;
    const bx = px + (rx - px) * t;
    const by = py + (ry - py) * t;
    const mx = (ax + bx) / 2;
    const my = (ay + by) / 2 + 12;
    snowCaps += `<path d="M${px} ${py} L${n(ax)} ${n(ay)} L${n(ax + (mx - ax) * 0.55)} ${n(ay + 7)} L${n(mx)} ${n(my)} L${n(bx - (bx - mx) * 0.45)} ${n(by + 8)} L${n(bx)} ${n(by)} Z"/>`;
    facets += `<path d="M${px} ${py} L${rx} ${ry} L${n(px + (rx - px) * 0.5)} 660 L${n(px + (rx - px) * 0.2)} 560 Z" fill="var(--c-mountain2)" opacity=".55"/>`;
    facets += `<path d="M${px} ${py} L${n(px + (lx - px) * 0.72)} ${n(py + (ly - py) * 0.72 + 60)} L${n(px + (rx - px) * 0.16)} ${n(py + 150)} Z" fill="var(--c-far)" opacity=".34"/>`;
  }
  for (const [sx, sy, ss] of [[150, 528, 0.9], [250, 482, 0.7], [690, 508, 0.8], [1100, 478, 0.75], [1290, 508, 0.85], [60, 510, 0.7]]) snowCaps += baseSnow(sx, sy, ss);
  let hillTrees = "";
  for (let i = 0; i < 46; i += 1) {
    const tx = -20 + i * 36 + random() * 16;
    const ty = 606 + random() * 34 + (i % 3) * 4;
    const th = 12 + random() * 13;
    hillTrees += `<path d="M${n(tx)} ${n(ty)} L${n(tx - th * 0.42)} ${n(ty + th)} L${n(tx + th * 0.42)} ${n(ty + th)} Z" fill="${i % 2 ? "var(--c-green2)" : "var(--c-green)"}"/>`;
  }
  let hillsHouses = "";
  for (let i = 0; i < 26; i += 1) {
    const hx = 20 + random() * 420 + (i % 2 ? 1120 : 0);
    const hy = 600 + random() * 28;
    const hw = 9 + random() * 8;
    hillsHouses += `<rect x="${n(hx)}" y="${n(hy)}" width="${n(hw)}" height="${n(6 + random() * 5)}" fill="var(--c-mid2)"/><path d="M${n(hx - 1.5)} ${n(hy)} L${n(hx + hw / 2)} ${n(hy - 5)} L${n(hx + hw + 1.5)} ${n(hy)} Z" fill="var(--c-roof)"/><rect class="win-lit" x="${n(hx + hw * 0.3)}" y="${n(hy + 2)}" width="3" height="3.4"/>`;
  }
  const seaplane = `<g transform="translate(330 252) rotate(-8)"><path d="M-58 0 C-40 -10 22 -12 54 -4 L66 2 L56 8 C24 12 -26 12 -50 6 Z" fill="var(--c-light)"/><path d="M-10 -6 L8 -22 H18 L12 -4 Z" fill="var(--c-accent2)"/><path d="M-50 2 L-62 -16 H-54 L-40 0 Z" fill="var(--c-light)"/><path d="M-8 -4 L34 -8 L36 0 L-2 4 Z" fill="var(--c-steel)"/><path d="M-2 2 L30 2 L28 8 L0 8 Z" fill="var(--c-steel2)" opacity=".7"/><path d="M-38 8 Q-28 24 0 24 Q26 24 34 10 Z" fill="var(--c-concrete2)"/><path d="M-34 8 Q-24 20 -2 21 Q20 21 30 11 Z" fill="var(--c-steel)" opacity=".6"/><path d="M-30 10 L-20 22 M8 10 L12 22" stroke="var(--c-steel2)" stroke-width="2"/><rect x="36" y="-4" width="18" height="7" rx="2" fill="var(--c-accent2)"/></g>`;
  const sailCenters = [602, 668, 734, 800, 866];
  let sails = "";
  sailCenters.forEach((mx, i) => {
    const top = i === 2 ? 520 : i === 1 || i === 3 ? 530 : 542;
    sails += `<path d="M${mx} 654 C ${mx - 40} 640 ${mx - 34} 566 ${mx} ${top} C ${mx + 34} 566 ${mx + 40} 640 ${mx} 654 Z" fill="var(--c-light)"/>`;
    sails += `<path d="M${mx} 654 C ${mx + 12} 612 ${mx + 26} 574 ${mx} ${top} C ${mx + 34} 566 ${mx + 40} 640 ${mx} 654 Z" fill="var(--c-concrete2)" opacity=".5"/>`;
    sails += `<path d="M${mx} 654 C ${mx - 22} 620 ${mx - 20} 576 ${mx} ${top}" fill="none" stroke="var(--c-steel)" stroke-width="1.6" opacity=".7"/>`;
    sails += `<path d="M${mx} 654 V${top - 16}" stroke="var(--c-steel2)" stroke-width="3"/><circle cx="${mx}" cy="${top - 18}" r="3" fill="var(--c-accent)"/>`;
  });
  let cpHall = "";
  let cpHallLit = "";
  let cpMullions = "";
  for (let i = 0; i < 14; i += 1) {
    const wx = 572 + i * 23.6;
    cpHall += `<rect x="${n(wx)}" y="671" width="19" height="22" fill="var(--c-glass)"/>`;
    if (i % 3 !== 2) cpHallLit += `<rect x="${n(wx)}" y="671" width="19" height="22"/>`;
    cpMullions += `M${n(wx + 21.6)} 668 v28 `;
  }
  let cpPiles = "";
  for (let i = 0; i < 12; i += 1) cpPiles += `<rect x="${566 + i * 30}" y="730" width="9" height="32"/>`;
  const totem = `<g><ellipse cx="150" cy="802" rx="26" ry="5" fill="var(--c-dark)" opacity=".25"/><rect x="136" y="648" width="28" height="152" fill="var(--c-wood)"/><rect x="154" y="648" width="10" height="152" fill="var(--c-wood2)" opacity=".55"/><path d="M134 650 L150 630 L166 650 Z" fill="var(--c-accent2)"/><path d="M132 646 L98 630 L112 650 L96 664 L132 664 Z" fill="var(--c-accent2)"/><path d="M168 646 L202 630 L188 650 L204 664 L168 664 Z" fill="var(--c-accent2)"/><path d="M132 648 L104 636 L114 650 Z M168 648 L196 636 L186 650 Z" fill="var(--c-accent)"/><path d="M136 660 H164 V678 H136 Z" fill="var(--c-accent3)"/><circle cx="143" cy="668" r="4.6" fill="var(--c-light)"/><circle cx="157" cy="668" r="4.6" fill="var(--c-light)"/><circle cx="144" cy="669" r="2" fill="var(--c-dark)"/><circle cx="158" cy="669" r="2" fill="var(--c-dark)"/><path d="M146 676 H154 L150 690 Z" fill="var(--c-accent)"/><rect x="136" y="690" width="28" height="24" fill="var(--c-accent2)"/><path d="M141 694 H159 M141 702 H159 M141 710 H159" stroke="var(--c-dark)" stroke-width="2.2" opacity=".55"/><rect x="136" y="716" width="28" height="26" fill="var(--c-accent3)"/><circle cx="144" cy="724" r="3.4" fill="var(--c-light)"/><circle cx="156" cy="724" r="3.4" fill="var(--c-light)"/><path d="M142 734 H158 L150 744 Z" fill="var(--c-accent)"/><rect x="136" y="744" width="28" height="28" fill="var(--c-wood)"/><path d="M140 750 L150 762 L160 750 M140 764 H160" stroke="var(--c-accent2)" stroke-width="3" fill="none"/><rect x="132" y="772" width="36" height="8" rx="2" fill="var(--c-wood2)"/></g>`;
  let promenade = "";
  for (let i = 0; i < 90; i += 1) {
    const px = -20 + random() * 1660;
    const py = 756 + random() * 52;
    promenade += `<ellipse cx="${n(px)}" cy="${n(py)}" rx="${n(8 + random() * 9)}" ry="${n(1.6 + random() * 1.8)}" fill="var(--c-ground2)" opacity=".4"/>`;
  }
  let seams = "";
  for (let x = 20; x < 1640; x += 94) seams += `M${x} 752 L${n(x - 14)} 810 `;
  let railing = "";
  for (let x = 0; x < 1640; x += 44) railing += `<rect x="${x}" y="792" width="4" height="20" fill="var(--c-steel2)"/>`;
  railing += `<rect x="-40" y="792" width="1680" height="4" fill="var(--c-steel2)"/><rect x="-40" y="799" width="1680" height="2.4" fill="var(--c-steel)" opacity=".8"/>`;
  let busWindows = "";
  for (let i = 0; i < 8; i += 1) busWindows += `<rect x="${n(-76 + i * 19.4)}" y="-41" width="15" height="11" rx="2"/>`;
  return `
  <g id="l-city-back">
    <rect x="-40" y="470" width="1680" height="290" fill="var(--c-far2)" opacity=".22"/>
    ${ridge(ridgePts, 700, "var(--c-mountain)")}
    ${facets}
    <g id="l-city-snow-far" fill="var(--snow)">${snowCaps}</g>
    ${ridge([[-40, 590], [140, 556], [300, 578], [470, 548], [640, 590], [800, 566], [980, 580], [1160, 548], [1340, 576], [1500, 552], [1660, 580]], 720, "var(--c-far)", { opacity: 0.85 })}
    ${hill([[-40, 612], [160, 594], [340, 608], [540, 590], [740, 606], [940, 588], [1140, 602], [1340, 592], [1540, 606], [1660, 594]], 770, "var(--c-green2)")}
    ${hill([[-40, 650], [220, 634], [440, 648], [660, 632], [880, 644], [1100, 634], [1340, 646], [1660, 634]], 780, "var(--c-green)", { opacity: 0.82 })}
    ${hillTrees}
    ${hillsHouses}
    ${seaplane}
    ${birdsFlock(520, 310, 1)}
    ${birdsFlock(1210, 250, 0.84)}
  </g>
  <g id="l-city-far">
    ${skyline({ x: 232, end: 962, base: 746, minW: 30, maxW: 58, minH: 84, maxH: 236, fills: ["var(--c-mid2)", "var(--c-glass2)", "var(--c-mid)", "var(--c-glass)"], win: true, winX: 14, winY: 20, gap: 2, seed: 611 })}
    ${skyline({ x: 1076, end: 1560, base: 746, minW: 30, maxW: 60, minH: 90, maxH: 246, fills: ["var(--c-glass)", "var(--c-mid2)", "var(--c-glass2)"], win: true, winX: 14, winY: 20, gap: 2, seed: 612 })}
    <g fill="none" stroke="var(--c-steel2)" stroke-width="1.4" opacity=".26">${Array.from({ length: 11 }, (_, i) => `<path d="M232 ${556 + i * 17} H962 M1076 ${552 + i * 17} H1560"/>`).join("")}</g>
    <g>
      ${glassTower(300, 560, 38, 186, "var(--c-mid2)", "var(--c-glass2)", 641)}
      <rect x="296" y="550" width="46" height="10" rx="2" fill="var(--c-steel)"/>
      ${glassTower(346, 528, 30, 218, "var(--c-brick)", "var(--c-mid2)", 642)}
      <path d="M361 528 V506" stroke="var(--c-steel2)" stroke-width="2.6"/>
      <rect x="342" y="520" width="38" height="8" rx="2" fill="var(--c-concrete)"/>
      <rect x="206" y="600" width="34" height="146" fill="var(--c-steel)"/>
      <rect x="228" y="600" width="12" height="146" fill="var(--c-steel2)" opacity=".45"/>
      ${facade(210, 606, 26, 134, { cols: 2, rows: 6, mx: 3, my: 3, gx: 4, gy: 5, lit: 0.42, seed: 646 })}
      <rect x="202" y="592" width="42" height="10" rx="2" fill="var(--c-concrete2)"/>
      ${glassTower(1112, 540, 40, 206, "var(--c-glass2)", "var(--c-glass)", 643)}
      <rect x="1106" y="530" width="52" height="10" rx="2" fill="var(--c-steel)"/>
      ${glassTower(1160, 508, 34, 238, "var(--c-green2)", "var(--c-mid2)", 644)}
      <rect x="1160" y="496" width="34" height="12" fill="var(--c-green)"/>
      <path d="M1177 496 V478" stroke="var(--c-steel2)" stroke-width="2.6"/>
      ${glassTower(1432, 580, 36, 166, "var(--c-brick)", "var(--c-mid2)", 645)}
      <rect x="1428" y="570" width="44" height="10" rx="2" fill="var(--c-concrete)"/>
    </g>
    <g>
      <path d="M74 746 C88 690 112 652 124 614 C110 578 84 566 82 524 C80 482 108 450 148 450 C188 450 216 482 214 524 C212 566 186 578 172 614 C184 652 208 690 222 746 Z" fill="var(--c-glass3)"/>
      <path d="M148 450 C188 450 216 482 214 524 C212 566 186 578 172 614 C184 652 208 690 222 746 H160 C168 688 154 650 142 612 C152 576 166 560 164 524 C162 486 148 462 148 450 Z" fill="var(--c-glass2)" opacity=".75"/>
      ${facade(110, 478, 78, 70, { cols: 5, rows: 4, mx: 4, my: 4, gx: 4, gy: 5, lit: 0.5, seed: 613 })}
      ${facade(126, 586, 44, 44, { cols: 3, rows: 2, mx: 3, my: 4, gx: 4, gy: 5, lit: 0.5, seed: 614 })}
      ${facade(96, 668, 102, 72, { cols: 6, rows: 4, mx: 4, my: 4, gx: 5, gy: 5, lit: 0.46, seed: 615 })}
      <g class="lights-layer">${facade(96, 668, 102, 72, { cols: 6, rows: 4, mx: 4, my: 4, gx: 5, gy: 5, lit: 0.8, seed: 616 })}${facade(110, 478, 78, 70, { cols: 5, rows: 4, mx: 4, my: 4, gx: 4, gy: 5, lit: 0.8, seed: 617 })}</g>
      <path d="M84 524 C86 564 112 580 124 614 M214 524 C212 564 186 580 172 614 M82 524 H214" fill="none" stroke="var(--c-light)" stroke-width="3" opacity=".5"/>
      <path d="M148 450 V430" stroke="var(--c-steel2)" stroke-width="3"/>
    </g>
    <g>
      ${glassTower(1010, 438, 58, 308, "var(--c-glass)", "var(--c-glass2)", 621)}
      <rect x="1022" y="406" width="34" height="34" fill="var(--c-steel2)"/>
      <rect x="1004" y="424" width="70" height="12" rx="3" fill="var(--c-steel)"/>
      <ellipse cx="1039" cy="398" rx="46" ry="15" fill="var(--c-steel)"/>
      <ellipse cx="1039" cy="394" rx="46" ry="14" fill="var(--c-glass3)"/>
      <path d="M1003 402 H1075" stroke="var(--c-steel2)" stroke-width="2.4" opacity=".7"/>
      <g class="lights-layer" fill="var(--window-glow)"><ellipse cx="1039" cy="396" rx="40" ry="8"/></g>
      <rect x="1019" y="368" width="40" height="28" fill="var(--c-glass2)"/>
      <rect x="1015" y="364" width="48" height="6" rx="2" fill="var(--c-steel)"/>
      <path d="M1039 364 V298" stroke="var(--c-steel2)" stroke-width="4"/>
      <circle class="lamp" cx="1039" cy="296" r="4"/>
      <ellipse class="lamp-glow" cx="1039" cy="396" rx="64" ry="34"/>
    </g>
    <g>
      <path d="M1454 746 C1442 650 1456 540 1482 430 L1524 430 C1546 540 1560 650 1548 746 Z" fill="var(--c-glass2)"/>
      <path d="M1506 430 L1524 430 C1546 540 1560 650 1548 746 H1516 C1528 650 1518 540 1506 430 Z" fill="var(--c-glass)" opacity=".7"/>
      <g fill="none" stroke="var(--c-light)" stroke-width="4" opacity=".3"><path d="M1448 700 C1474 680 1504 670 1550 664 M1451 610 C1480 588 1510 578 1552 574 M1460 520 C1486 502 1512 494 1544 490 M1474 452 C1494 442 1512 438 1532 436"/></g>
      ${facade(1484, 452, 44, 280, { cols: 3, rows: 13, mx: 4, my: 5, gx: 4, gy: 6, lit: 0.44, seed: 631 })}
      <g class="lights-layer">${facade(1484, 452, 44, 280, { cols: 3, rows: 13, mx: 4, my: 5, gx: 4, gy: 6, lit: 0.8, seed: 632 })}</g>
      <path d="M1503 430 V402" stroke="var(--c-steel2)" stroke-width="3.4"/>
      <circle class="lamp" cx="1503" cy="400" r="3.4"/>
    </g>
  </g>
  <g id="l-city-mid">
    <g>
      <ellipse class="lamp-glow" cx="734" cy="640" rx="230" ry="120" opacity=".5"/>
      ${sails}
      <rect x="552" y="652" width="364" height="58" fill="var(--c-light)"/>
      <rect x="552" y="652" width="364" height="7" fill="var(--c-accent2)"/>
      <rect x="552" y="659" width="364" height="4" fill="var(--c-light)" opacity=".5"/>
      <rect x="564" y="668" width="340" height="28" fill="var(--c-glass2)"/>
      ${cpHall}
      <g class="lights-layer" fill="var(--window-glow)">${cpHallLit}</g>
      <path d="${cpMullions}" stroke="var(--c-steel2)" stroke-width="2" opacity=".7"/>
      <rect x="552" y="708" width="364" height="22" fill="var(--c-concrete)"/>
      <rect x="552" y="708" width="364" height="4" fill="var(--c-light)" opacity=".4"/>
      <path d="M552 716 H916" stroke="var(--c-concrete2)" stroke-width="2.4" opacity=".7"/>
      <rect x="540" y="726" width="388" height="7" fill="var(--c-concrete2)"/>
      <g fill="var(--c-concrete2)">${cpPiles}</g>
      <path d="M552 652 V612" stroke="var(--c-steel2)" stroke-width="3"/>
      <rect x="554" y="612" width="14" height="10" fill="var(--c-accent2)"/><rect x="568" y="612" width="14" height="10" fill="var(--c-light)"/><rect x="582" y="612" width="14" height="10" fill="var(--c-accent2)"/>
      <path d="M575 614 l3 5 l-3 4 l3 -1 l3 1 l-3 -4 z" fill="var(--c-accent3)"/>
      ${person(596, 708, 0.44)}
      ${person(618, 709, 0.4, "var(--c-accent3)")}
      ${person(878, 708, 0.42, "var(--c-accent2)")}
    </g>
    ${roundTree(340, 752, 0.72)}
    ${roundTree(392, 750, 0.52)}
    ${roundTree(1196, 752, 0.7)}
    ${conifer(1330, 754, 0.56)}
    ${conifer(1274, 752, 0.44)}
    ${blossomTree(262, 750, 0.58)}
    ${roundTree(1428, 752, 0.58)}
    ${bush(432, 752, 0.8)}
  </g>
  <g id="l-city-near">
    <rect x="-40" y="746" width="1680" height="66" fill="var(--c-ground)"/>
    <rect x="-40" y="746" width="1680" height="6" fill="var(--c-concrete)"/>
    <path d="M-40 749 H1640" stroke="var(--c-light)" stroke-width="2" opacity=".5"/>
    <rect x="-40" y="752" width="1680" height="3" fill="var(--c-ground2)" opacity=".5"/>
    <g stroke="var(--c-ground2)" stroke-width="2" opacity=".35"><path d="${seams}"/><path d="M-40 780 H1640"/></g>
    <g fill="var(--c-ground2)" opacity=".5">${promenade}</g>
    ${puddles([[430, 786, 36, 5], [704, 774, 30, 4], [1214, 790, 42, 5.6], [1480, 772, 28, 4]])}
    ${railing}
    <g transform="translate(150 802) scale(1.16) translate(-150 -802)">${totem}</g>
    ${conifer(64, 804, 1.06)}
    ${conifer(112, 800, 0.72)}
    ${conifer(1558, 804, 0.98)}
    ${conifer(1502, 800, 0.66)}
    ${lampPost(470, 792, 0.92, { side: 1 })}
    ${lampPost(958, 792, 0.92, { side: -1 })}
    ${lampPost(1236, 792, 0.88, { side: 1 })}
    ${bench(560, 796, 0.9, "var(--c-wood)")}
    ${bench(1090, 796, 0.86, "var(--c-wood)")}
    ${planter(676, 800, 0.82, "var(--c-concrete2)", "var(--c-accent3)")}
    ${planter(1000, 800, 0.82, "var(--c-concrete2)", "var(--c-accent)")}
    ${bike(880, 802, 0.9, "var(--c-accent2)")}
    ${person(640, 800, 0.84, "var(--c-accent3)")}
    ${person(600, 802, 0.74)}
    ${person(908, 800, 0.86)}
    ${person(936, 802, 0.68, "var(--c-accent2)")}
    ${person(1160, 800, 0.8, "var(--c-brick)")}
    ${person(1196, 802, 0.72)}
    ${person(1412, 800, 0.78, "var(--c-wood)")}
  </g>
  <g id="l-city-front">
    <rect x="-40" y="812" width="1680" height="92" fill="var(--c-water2)"/>
    <rect x="-40" y="812" width="1680" height="46" fill="var(--c-water)" opacity=".8"/>
    <path d="M-40 815 H1640" stroke="var(--c-light)" stroke-width="2.4" opacity=".35"/>
    <path d="M-40 842 Q 180 836 380 843 T 780 842 T 1180 844 T 1640 840" fill="none" stroke="var(--c-water2)" stroke-width="2.6" opacity=".4"/>
    <path d="M-40 878 Q 260 872 520 879 T 1040 878 T 1640 876" fill="none" stroke="var(--c-water)" stroke-width="2.6" opacity=".45"/>
    <g fill="none" stroke="var(--water-shine)" stroke-width="2.6" stroke-linecap="round" opacity=".5">
      <path class="water-shimmer" style="--delay:-1s" d="M120 834 H196"/>
      <path class="water-shimmer" style="--delay:-2.6s" d="M300 856 H362"/>
      <path class="water-shimmer" style="--delay:-4s" d="M596 830 H664"/>
      <path class="water-shimmer" style="--delay:-1.8s" d="M842 870 H922"/>
      <path class="water-shimmer" style="--delay:-3.4s" d="M980 838 H1046"/>
      <path class="water-shimmer" style="--delay:-5s" d="M1320 832 H1396"/>
      <path class="water-shimmer" style="--delay:-2.2s" d="M1420 864 H1500"/>
      <path class="water-shimmer" style="--delay:-3s" d="M700 886 H772"/>
    </g>
    <g opacity=".2" fill="var(--c-far)">
      <path d="M318 815 L342 815 L334 842 L326 826 L320 838 Z"/>
      <path d="M518 815 L546 815 L536 846 L528 828 L520 840 Z"/>
      <path d="M950 815 L984 815 L972 850 L962 830 L952 842 Z"/>
      <path d="M1140 815 L1168 815 L1158 846 L1150 828 L1142 840 Z"/>
      <path d="M1340 815 L1374 815 L1362 850 L1352 830 L1342 842 Z"/>
      <path d="M1522 815 L1548 815 L1538 844 L1530 828 L1524 840 Z"/>
    </g>
    <g opacity=".13" fill="var(--c-glass3)">
      <rect x="1008" y="817" width="62" height="30"/><rect x="110" y="817" width="104" height="24"/><rect x="560" y="817" width="120" height="18"/>
    </g>
    <g fill="none" stroke="var(--c-steel2)" stroke-width="1.8" opacity=".25"><path d="M268 826 H430 M640 834 H900 M1084 822 H1430 M120 836 H250"/></g>
    <g transform="translate(986 880)">
      <g class="city-bob" style="--bob-dur:5.8s">
        <ellipse cx="0" cy="8" rx="52" ry="5" fill="var(--c-water2)" opacity=".5"/>
        <path d="M-48 -2 H48 L38 10 H-36 Z" fill="var(--c-accent3)"/>
        <path d="M-48 -2 H48 L46 3 H-46 Z" fill="var(--c-light)" opacity=".6"/>
        <rect x="-26" y="-18" width="40" height="16" rx="2" fill="var(--c-light)"/>
        <rect x="-16" y="-28" width="24" height="10" rx="2" fill="var(--c-concrete)"/>
        <rect class="win-glass" x="-21" y="-14" width="12" height="8" rx="1.5"/><rect class="win-lit" x="-21" y="-14" width="12" height="8" rx="1.5"/>
        <rect class="win-glass" x="-5" y="-14" width="12" height="8" rx="1.5"/><rect class="win-lit" x="-5" y="-14" width="12" height="8" rx="1.5"/>
        <path d="M18 -18 V-40" stroke="var(--c-steel2)" stroke-width="2.4"/><path d="M18 -40 L34 -34 L18 -28 Z" fill="var(--c-accent)"/>
        <circle class="lamp" cx="18" cy="-42" r="2.6"/>
        <path d="M-42 8 q -16 3 -28 9 M-36 12 q -14 3 -24 8" fill="none" stroke="var(--c-light)" stroke-width="2.2" opacity=".4" stroke-linecap="round"/>
      </g>
    </g>
    <path d="M-30 900 L-10 870 L28 862 L60 878 L86 900 Z" fill="var(--c-concrete2)"/>
    <path d="M52 900 L80 884 L120 892 L140 900 Z" fill="var(--c-concrete)"/>
    <g transform="translate(300 872)">
      <g class="city-bob" style="--bob-dur:4.2s">
        <ellipse cx="0" cy="8" rx="44" ry="5" fill="var(--c-water2)" opacity=".45"/>
        <path d="M-44 0 C-26 9 26 9 44 0 C26 4 -26 4 -44 0 Z" fill="var(--c-accent3)"/>
        <path d="M-2 -2 C-2 -14 4 -22 8 -24 C12 -22 16 -14 16 -2 Z" fill="var(--c-dark)"/>
        <circle cx="8" cy="-28" r="5" fill="var(--c-dark)"/>
        <path d="M-14 -14 L28 -34" stroke="var(--c-wood)" stroke-width="2.6" stroke-linecap="round"/>
        <ellipse cx="-14" cy="-14" rx="5" ry="3" fill="var(--c-light)"/><ellipse cx="28" cy="-34" rx="5" ry="3" fill="var(--c-light)"/>
      </g>
    </g>
    ${sailboat(512, 868, 0.78, { dur: 5.4 })}
    ${sailboat(786, 884, 0.52, { flip: true, dur: 6.2 })}
    <g transform="translate(1186 862)">
      <g class="city-bob" style="--bob-dur:6.6s">
        <ellipse cx="0" cy="20" rx="118" ry="8" fill="var(--c-water2)" opacity=".55"/>
        <path d="M-112 -2 C-92 16 86 18 114 -2 L96 -14 H-94 Z" fill="var(--c-light)"/>
        <path d="M-112 -2 C-92 16 86 18 114 -2 L108 2 C82 17 -88 15 -108 2 Z" fill="var(--c-accent2)"/>
        <path d="M-96 -10 H100" stroke="var(--c-accent2)" stroke-width="3" opacity=".85"/>
        <rect x="-82" y="-44" width="160" height="32" rx="5" fill="var(--c-light)"/>
        <rect x="-82" y="-28" width="160" height="7" fill="var(--c-accent2)"/>
        <g fill="var(--c-glass2)">${busWindows}</g>
        <g class="win-lit">${busWindows}</g>
        <rect x="-64" y="-54" width="122" height="11" rx="3" fill="var(--c-concrete)"/>
        <rect x="-64" y="-54" width="122" height="3" rx="1.5" fill="var(--c-light)" opacity=".5"/>
        <path d="M42 -54 V-72" stroke="var(--c-steel2)" stroke-width="3"/>
        <circle class="lamp" cx="42" cy="-74" r="3.4"/>
        <rect x="-92" y="-38" width="64" height="6" rx="2" fill="var(--c-accent3)"/>
        <path d="M-108 6 q -24 6 -38 16 M-100 12 q -22 5 -34 12" fill="none" stroke="var(--c-light)" stroke-width="2.6" opacity=".5" stroke-linecap="round"/>
        <circle class="lamp" cx="88" cy="-8" r="3"/>
      </g>
    </g>
    <ellipse id="l-lake-reflection" cx="0" cy="856" rx="62" ry="44" fill="url(#l-glow-reflection)"/>
  </g>`;
}

function brickRowhouse(x, base, w, h, fill, shade, roofFill, seed, o = {}) {
  const top = base - h;
  const random = rng(seed);
  const roofH = o.roofH ?? 22;
  const bays = o.bays ?? Math.max(2, Math.floor(w / 34));
  const bayW = w / bays;
  let out = `<rect x="${n(x)}" y="${n(top)}" width="${n(w)}" height="${n(h)}" fill="${fill}"/>`;
  out += `<rect x="${n(x + w * 0.82)}" y="${n(top)}" width="${n(w * 0.18)}" height="${n(h)}" fill="${shade}" opacity=".5"/>`;
  out += `<rect x="${n(x)}" y="${n(top)}" width="${n(w)}" height="5" fill="var(--c-light)" opacity=".4"/>`;
  out += `<path d="M${n(x - 5)} ${n(top + 1)} L${n(x + 8)} ${n(top - roofH)} L${n(x + w - 8)} ${n(top - roofH)} L${n(x + w + 5)} ${n(top + 1)} Z" fill="${roofFill}"/>`;
  out += `<rect x="${n(x + 10)}" y="${n(top - roofH - 3)}" width="${n(w - 20)}" height="4" fill="var(--c-light)" opacity=".35"/>`;
  out += `<rect x="${n(x - 5)}" y="${n(top - 8)}" width="${n(w + 10)}" height="9" fill="var(--c-stone)"/>`;
  out += `<rect x="${n(x - 5)}" y="${n(top - 8)}" width="${n(w + 10)}" height="2.6" fill="var(--c-stone2)"/>`;
  out += `<path d="M${n(x - 3)} ${n(top - 8)} l4 -5 h10 l4 5 Z M${n(x + w - 14)} ${n(top - 8)} l4 -5 h10 l4 5 Z" fill="var(--c-stone)"/>`;
  for (let b = 0; b < bays; b += 1) {
    const bx = x + b * bayW + 5;
    const bw = bayW - 10;
    const isBay = (b + (o.bayOffset ?? 0)) % 2 === 0;
    if (isBay) {
      const bwInner = bw * 0.74;
      const bxInner = bx + (bw - bwInner) / 2;
      out += `<path d="M${n(bxInner)} ${n(base - 4)} V${n(top + 14)} L${n(bxInner + 4)} ${n(top + 8)} H${n(bxInner + bwInner - 4)} L${n(bxInner + bwInner)} ${n(top + 14)} V${n(base - 4)} Z" fill="${shade}" opacity=".3"/>`;
      out += `<path d="M${n(bxInner)} ${n(top + 14)} L${n(bxInner + 4)} ${n(top + 8)} H${n(bxInner + bwInner - 4)}" fill="none" stroke="var(--c-light)" stroke-width="2" opacity=".35"/>`;
      for (let f = 0; f < 3; f += 1) {
        const wy = top + 22 + f * ((base - top - 56) / 3);
        const wh = (base - top - 76) / 3.4;
        out += `<rect class="win-glass" x="${n(bxInner + 3)}" y="${n(wy)}" width="${n(bwInner - 6)}" height="${n(wh)}" rx="1.5"/>`;
        out += `<rect class="win-lit" x="${n(bxInner + 3)}" y="${n(wy)}" width="${n(bwInner - 6)}" height="${n(wh)}" rx="1.5"/>`;
        out += `<path d="M${n(bxInner + bwInner / 2)} ${n(wy)} v${n(wh)} M${n(bxInner + 3)} ${n(wy + wh / 2)} h${n(bwInner - 6)}" stroke="var(--c-stone)" stroke-width="2" opacity=".8"/>`;
      }
    } else {
      for (let f = 0; f < 4; f += 1) {
        const wy = top + 18 + f * ((base - top - 40) / 4);
        const wh = (base - top - 58) / 4.4;
        const ww = bw * 0.62;
        const wx = bx + (bw - ww) / 2;
        out += `<rect x="${n(wx - 3)}" y="${n(wy - 3)}" width="${n(ww + 6)}" height="${n(wh + 6)}" rx="1.5" fill="var(--c-stone)"/>`;
        out += `<rect class="win-glass" x="${n(wx)}" y="${n(wy)}" width="${n(ww)}" height="${n(wh)}"/>`;
        out += `<rect class="win-lit" x="${n(wx)}" y="${n(wy)}" width="${n(ww)}" height="${n(wh)}"/>`;
        out += `<path d="M${n(wx)} ${n(wy + wh / 2)} h${n(ww)} M${n(wx + ww / 2)} ${n(wy)} v${n(wh)}" stroke="var(--c-stone2)" stroke-width="1.6" opacity=".85"/>`;
      }
    }
  }
  const sx = x + w * 0.08;
  out += `<rect x="${n(sx)}" y="${n(base - 16)}" width="${n(w * 0.2)}" height="16" fill="var(--c-granite)"/>`;
  out += `<rect x="${n(sx - 1)}" y="${n(base - 24)}" width="${n(w * 0.2 + 2)}" height="8" fill="var(--c-granite2)"/>`;
  out += `<rect x="${n(x + w * 0.17)}" y="${n(base - 48)}" width="${n(w * 0.12)}" height="28" rx="1.5" fill="var(--c-door)"/>`;
  out += `<path d="M${n(x + w * 0.17 - 3)} ${n(base - 48)} h${n(w * 0.12 + 6)} v4 h${n(-w * 0.12 - 6)} Z" fill="var(--c-stone)"/>`;
  const cx = x + w * 0.5 + (random() - 0.5) * w * 0.3;
  out += `<rect x="${n(cx)}" y="${n(top - roofH - 22)}" width="12" height="${n(roofH + 16)}" fill="${shade}"/><rect x="${n(cx - 2)}" y="${n(top - roofH - 26)}" width="16" height="5" fill="var(--c-stone2)"/>`;
  return out;
}

function bostonArt() {
  const random = rng(6174);
  const rowFills = [["var(--c-brick)", "var(--c-brick2)"], ["var(--c-brown)", "var(--c-brown2)"], ["var(--c-brick2)", "var(--c-dark)"]];
  let rowHouses = "";
  let rowSnow = "";
  let rowTrees = "";
  let hx = 1038;
  let hi = 0;
  while (hx < 1614) {
    const w = Math.min(88 + random() * 54, 1640 - hx);
    const h = 112 + Math.pow(random(), 1.15) * 62;
    const roofH = 18 + random() * 12;
    const bays = w > 124 ? 4 : 3;
    const style = hi % 4;
    const fills = style === 3 ? ["var(--c-brown)", "var(--c-brick2)"] : rowFills[hi % 3];
    rowHouses += brickRowhouse(hx, 746, w, h, fills[0], fills[1], style === 0 ? "var(--c-roof)" : style === 1 ? "var(--c-roof2)" : style === 2 ? "var(--c-granite2)" : "var(--c-roof)", 700 + hi, { bayOffset: hi, bays, roofH });
    rowSnow += `<rect x="${n(hx - 4)}" y="${n(746 - h - roofH - 3)}" width="${n(w + 8)}" height="5.5" rx="2"/>`;
    if (hi % 2 === 1) rowTrees += hi % 4 === 1 ? blossomTree(hx + 8, 754, 0.44) : roundTree(hx + 8, 754, 0.42 + (hi % 3) * 0.04);
    hx += w + 1;
    hi += 1;
  }
  let leftSky = skyline({ x: 40, end: 244, base: 746, minW: 34, maxW: 56, minH: 76, maxH: 164, fills: ["var(--c-far2)", "var(--c-steel)"], win: true, winX: 14, winY: 20, seed: 711 });
  leftSky += skyline({ x: 446, end: 566, base: 746, minW: 30, maxW: 50, minH: 100, maxH: 214, fills: ["var(--c-mid2)", "var(--c-far2)", "var(--c-glass2)"], win: true, winX: 14, winY: 20, seed: 712 });
  let pruLines = "";
  for (let i = 1; i < 6; i += 1) pruLines += `M${n(374 + i * 10.3)} 360 V746 `;
  const bridgeMast = (mx) => {
    let out = `<path d="M${mx - 12} 600 L${mx - 3} 452 H${mx + 3} L${mx + 12} 600 Z" fill="var(--c-far)"/>`;
    out += `<path d="M${mx - 12} 600 L${mx - 3} 452 H${mx} L${mx - 4} 600 Z" fill="var(--c-far2)" opacity=".6"/>`;
    out += `<rect x="${mx - 16}" y="462" width="32" height="5" fill="var(--c-far)"/>`;
    for (const dx of [-140, -104, -66, -30, 30, 66, 104, 140]) out += `<path d="M${mx} 470 L${mx + dx} 600" stroke="var(--c-far2)" stroke-width="1.8" opacity=".75" fill="none"/>`;
    return out;
  };
  let shWindows = "";
  for (const wx of [638, 665, 692, 840, 867, 894]) {
    shWindows += `<rect x="${wx - 2}" y="690" width="19" height="34" fill="var(--c-trim)"/><rect class="win-glass" x="${wx + 1}" y="693" width="13" height="28"/><rect class="win-lit" x="${wx + 1}" y="693" width="13" height="28"/><path d="M${wx + 7.5} 693 v28 M${wx + 1} 707 h13" stroke="var(--c-trim)" stroke-width="2"/>`;
  }
  let drumCols = "";
  for (let i = 0; i < 8; i += 1) {
    const cx = 724 + i * 13.1;
    drumCols += `<rect x="${n(cx)}" y="620" width="6" height="22" fill="var(--c-trim)"/><rect x="${n(cx + 4)}" y="620" width="2" height="22" fill="var(--c-stone2)" opacity=".5"/>`;
  }
  let shCols = "";
  for (const cx of [722, 748, 784, 810]) {
    shCols += `<rect x="${cx}" y="676" width="12" height="68" fill="var(--c-trim)"/><rect x="${cx + 8}" y="676" width="4" height="68" fill="var(--c-stone2)" opacity=".45"/><rect x="${cx - 3}" y="668" width="18" height="7" fill="var(--c-trim)"/><rect x="${cx - 3}" y="675" width="18" height="3" fill="var(--c-stone2)" opacity=".6"/><rect x="${cx - 3}" y="738" width="18" height="6" fill="var(--c-trim)"/>`;
  }
  const dome = `<g><ellipse class="lamp-glow" cx="772" cy="574" rx="130" ry="108"/><rect x="718" y="616" width="108" height="30" fill="var(--c-stone)"/><rect x="718" y="616" width="108" height="12" fill="var(--c-dark)" opacity=".35"/>${drumCols}<rect x="712" y="642" width="120" height="9" rx="2" fill="var(--c-trim)"/><rect x="712" y="642" width="120" height="3" fill="var(--c-stone2)" opacity=".6"/><path d="M718 616 C718 562 748 532 772 524 C796 532 826 562 826 616 Z" fill="var(--c-gold)"/><path d="M772 524 C796 532 826 562 826 616 H790 C796 580 790 548 772 524 Z" fill="var(--c-gold2)" opacity=".5"/><path d="M734 616 C736 580 750 544 772 524 M750 616 C750 582 758 548 772 524 M794 616 C794 582 786 548 772 524 M810 616 C808 580 794 544 772 524" fill="none" stroke="var(--c-accent3)" stroke-width="2.2" opacity=".45"/><rect x="718" y="612" width="108" height="6" rx="2" fill="var(--c-trim)"/><rect x="760" y="500" width="24" height="26" fill="var(--c-trim)"/><rect x="764" y="504" width="6" height="18" fill="var(--c-dark)" opacity=".55"/><rect x="774" y="504" width="6" height="18" fill="var(--c-dark)" opacity=".55"/><path d="M756 500 C756 488 764 480 772 476 C780 480 788 488 788 500 Z" fill="var(--c-gold)"/><rect x="768" y="466" width="8" height="12" fill="var(--c-gold2)"/><circle cx="772" cy="462" r="5" fill="var(--c-gold)"/><path d="M772 457 V430" stroke="var(--c-steel2)" stroke-width="2.6"/><g transform="translate(773 430)"><rect width="30" height="18" fill="var(--c-accent)"/><rect y="4.5" width="30" height="4.5" fill="var(--c-light)"/><rect y="9" width="30" height="4.5" fill="var(--c-accent)"/><rect y="13.5" width="30" height="4.5" fill="var(--c-light)"/><rect width="12" height="9" fill="var(--c-accent2)"/><circle cx="3" cy="2.6" r="1" fill="var(--c-light)"/><circle cx="8" cy="2.6" r="1" fill="var(--c-light)"/><circle cx="5.5" cy="6" r="1" fill="var(--c-light)"/></g><g class="lights-layer" fill="var(--window-glow)"><rect x="764" y="504" width="6" height="18"/><rect x="774" y="504" width="6" height="18"/><path d="M749 590 C751 574 759 558 770 546" fill="none" stroke="var(--window-glow)" stroke-width="4" opacity=".6"/></g></g>`;
  let bricks = "";
  for (let row = 0; row < 6; row += 1) {
    for (let i = 0; i < 40; i += 1) {
      const bx = -30 + i * 42 + (row % 2) * 21 + (random() - 0.5) * 4;
      const by = 766 + row * 7.8 + (random() - 0.5) * 1.6;
      bricks += `<rect x="${n(bx)}" y="${n(by)}" width="35" height="5.2" rx="1" fill="${row % 2 ? "var(--c-brick)" : "var(--c-brick2)"}" opacity="${n(0.14 + random() * 0.12)}"/>`;
    }
  }
  let lawnDots = "";
  for (let i = 0; i < 16; i += 1) lawnDots += `<circle cx="${n(-16 + random() * 228)}" cy="${n(774 + random() * 8)}" r="${n(2 + random() * 2)}" fill="${i % 3 === 0 ? "var(--c-accent3)" : i % 3 === 1 ? "var(--c-light)" : "var(--c-accent)"}"/>`;
  let lawnDots2 = "";
  for (let i = 0; i < 14; i += 1) lawnDots2 += `<circle cx="${n(1408 + random() * 220)}" cy="${n(774 + random() * 8)}" r="${n(2 + random() * 2)}" fill="${i % 3 === 0 ? "var(--c-accent3)" : i % 3 === 1 ? "var(--c-light)" : "var(--c-accent)"}"/>`;
  const ducks = `<g fill="var(--c-dark)" opacity=".88"><ellipse cx="574" cy="802" rx="11" ry="6.4"/><path d="M580 796 C582 788 588 786 592 790 C594 794 592 798 588 800 Z"/><circle cx="592" cy="789" r="4.4"/><path d="M595 788 l6 2 l-6 2.4 Z"/><ellipse cx="546" cy="806" rx="6" ry="3.8"/><circle cx="551" cy="802" r="3"/><path d="M553 802 l4 1.3 l-4 1.5 Z"/><ellipse cx="528" cy="803" rx="5.6" ry="3.6"/><circle cx="533" cy="799" r="2.8"/><path d="M535 799 l4 1.2 l-4 1.4 Z"/><ellipse cx="512" cy="807" rx="5.4" ry="3.4"/><circle cx="517" cy="803" r="2.6"/><path d="M519 803 l4 1.2 l-4 1.4 Z"/></g>`;
  const cart = `<g transform="translate(1298 806)"><ellipse cx="0" cy="2" rx="46" ry="5" fill="var(--c-dark)" opacity=".2"/><rect x="-36" y="-34" width="72" height="30" rx="3" fill="var(--c-light)"/><rect x="-36" y="-24" width="72" height="8" fill="var(--c-accent)"/><rect class="win-glass" x="-30" y="-19" width="24" height="11" rx="2"/><rect class="win-lit" x="-30" y="-19" width="24" height="11" rx="2"/><rect x="2" y="-19" width="28" height="11" rx="2" fill="var(--c-stone2)" opacity=".6"/><circle cx="-20" cy="-1" r="9" fill="var(--c-dark)"/><circle cx="-20" cy="-1" r="4" fill="var(--c-steel)"/><circle cx="22" cy="-1" r="9" fill="var(--c-dark)"/><circle cx="22" cy="-1" r="4" fill="var(--c-steel)"/><path d="M-44 -34 V-70" stroke="var(--c-steel2)" stroke-width="3"/><path d="M-78 -66 Q -44 -92 -10 -66 Q -27 -60 -44 -66 Q -61 -60 -78 -66 Z" fill="var(--c-accent)"/><path d="M-62 -68 Q -44 -90 -26 -68 Q -44 -62 -62 -68 Z" fill="var(--c-light)"/><circle class="lamp" cx="-44" cy="-58" r="3"/></g>`;
  const masts = [[-58, 176, 86], [6, 204, 102], [70, 168, 80]];
  let shipMasts = "";
  for (const [mx, mh, w1] of masts) {
    const top = -10 - mh;
    shipMasts += `<rect x="${mx - 2.4}" y="${top}" width="4.8" height="${mh}" fill="var(--c-wood2)"/>`;
    for (let k = 0; k < 3; k += 1) {
      const yy = top + 24 + k * (mh * 0.21);
      const hw = (w1 * (0.62 + k * 0.2)) / 2;
      shipMasts += `<rect x="${n(mx - hw)}" y="${n(yy)}" width="${n(hw * 2)}" height="5" rx="2.5" fill="var(--c-wood2)"/>`;
      shipMasts += `<rect x="${n(mx - hw + 5)}" y="${n(yy - 7)}" width="${n(hw * 2 - 10)}" height="7" rx="3.5" fill="var(--c-light)"/>`;
      shipMasts += `<path d="M${n(mx - hw + 14)} ${n(yy - 3.5)} h${n(hw * 2 - 28)}" stroke="var(--c-stone2)" stroke-width="1.6" opacity=".6"/>`;
    }
    shipMasts += `<path d="M${mx} ${top} V${top - 10}" stroke="var(--c-wood2)" stroke-width="2.4"/>`;
  }
  let gunPorts = "";
  for (let i = 0; i < 12; i += 1) gunPorts += `<rect x="${-108 + i * 19}" y="-2" width="7" height="7" fill="var(--c-light)"/><rect x="${-106.5 + i * 19}" y="-0.5" width="4" height="4" fill="var(--c-dark)"/>`;
  let sternLights = "";
  for (let i = 0; i < 5; i += 1) sternLights += `<rect x="${-98 + i * 14}" y="-32" width="8" height="7" rx="1.5"/>`;
  const gull = (gx, gy, s, flip) => `<g transform="translate(${gx} ${gy}) scale(${flip ? -s : s} ${s})"><ellipse cx="0" cy="3" rx="15" ry="5" fill="var(--c-dark)" opacity=".18"/><path d="M-14 0 C-8 -9 6 -10 12 -3 L20 -5 L13 2 C6 6 -6 6 -14 0 Z" fill="var(--c-light)"/><path d="M-4 -3 C0 -9 8 -9 13 -4 C8 -4 2 -2 -4 -3 Z" fill="var(--c-steel2)"/><circle cx="14" cy="-6" r="4.6" fill="var(--c-light)"/><path d="M18 -6 l8 2 l-8 2.4 Z" fill="var(--c-accent3)"/><circle cx="15" cy="-7.4" r="1" fill="var(--c-dark)"/><path d="M-6 2 v8 M2 3 v8" stroke="var(--c-accent3)" stroke-width="1.8"/></g>`;
  const quayGulls = gull(250, 806, 0.9, false) + gull(286, 810, 0.7, true) + gull(1306, 804, 0.86, true) + gull(1560, 806, 0.76, false) + gull(600, 800, 0.68, false);
  return `
  <g id="l-city-back">
    <rect x="-40" y="470" width="1680" height="290" fill="var(--c-far2)" opacity=".2"/>
    ${hill([[-40, 566], [180, 534], [380, 552], [560, 526], [760, 560], [960, 534], [1180, 562], [1400, 542], [1660, 554]], 730, "var(--c-far2)", { opacity: 0.8 })}
    ${hill([[-40, 612], [220, 588], [460, 600], [700, 584], [940, 606], [1180, 592], [1420, 604], [1660, 590]], 750, "var(--c-far)", { opacity: 0.62 })}
    <g>
      <rect x="1160" y="594" width="500" height="9" fill="var(--c-far)"/>
      <rect x="1160" y="600" width="500" height="4" fill="var(--c-dark)" opacity=".14"/>
      ${bridgeMast(1338)}
      ${bridgeMast(1498)}
      <path d="M1160 594 V648 M1660 594 V644" stroke="var(--c-far)" stroke-width="10"/>
    </g>
    ${birdsFlock(660, 300, 0.9)}
    ${birdsFlock(1240, 232, 0.76)}
    <g fill="none" stroke="var(--c-light)" stroke-width="3" stroke-linecap="round" opacity=".85"><path d="M900 250 q 10 -13 20 0 q 10 -13 20 0 M980 220 q 8 -10 16 0 q 8 -10 16 0 M700 190 q 8 -10 16 0 q 8 -10 16 0"/></g>
  </g>
  <g id="l-city-far">
    ${leftSky}
    <g>
      ${glassTower(246, 318, 86, 428, "var(--c-glass)", "var(--c-glass2)", 713)}
      <path d="M252 322 L264 322 L248 600 L242 600 Z" fill="var(--c-light)" opacity=".35"/>
      <path d="M300 318 H332 V360 L300 372 Z" fill="var(--c-glass2)" opacity=".55"/>
      <rect x="242" y="312" width="94" height="8" fill="var(--c-steel)"/>
      <path d="M289 312 V300" stroke="var(--c-steel2)" stroke-width="3"/>
    </g>
    <rect x="334" y="566" width="38" height="180" fill="var(--c-steel)"/>
    <rect x="334" y="566" width="38" height="5" fill="var(--c-light)" opacity=".5"/>
    ${facade(340, 578, 26, 158, { cols: 2, rows: 7, mx: 3, my: 4, gx: 4, gy: 6, lit: 0.4, seed: 715 })}
    <g>
      ${glassTower(374, 356, 62, 390, "var(--c-stone2)", "var(--c-granite2)", 714)}
      <path d="${pruLines}" stroke="var(--c-light)" stroke-width="2.4" opacity=".45"/>
      <rect x="370" y="348" width="70" height="9" fill="var(--c-stone)"/>
      <rect x="390" y="334" width="30" height="14" fill="var(--c-granite)"/>
      <path d="M405 334 V296" stroke="var(--c-steel2)" stroke-width="3.4"/>
      <circle class="lamp" cx="405" cy="294" r="3"/>
    </g>
    ${rowHouses}
    ${rowTrees}
  </g>
  <g id="l-city-mid">
    <g transform="translate(772 746) scale(1.1) translate(-772 -746)">
      ${dome}
      <rect x="628" y="664" width="288" height="82" fill="var(--c-brick)"/>
      <rect x="882" y="664" width="34" height="82" fill="var(--c-dark)" opacity=".12"/>
      <rect x="628" y="664" width="288" height="8" fill="var(--c-trim)"/>
      <rect x="628" y="672" width="288" height="3" fill="var(--c-brick2)" opacity=".6"/>
      <rect x="624" y="652" width="296" height="14" rx="1.5" fill="var(--c-trim)"/>
      <rect x="624" y="652" width="296" height="4" fill="var(--c-stone)" opacity=".75"/>
      ${shWindows}
      <rect x="726" y="668" width="92" height="78" fill="var(--c-dark)" opacity=".4"/>
      <path d="M758 746 V718 Q772 702 786 718 V746 Z" fill="var(--c-trim)"/>
      <path d="M762 746 V720 Q772 708 782 720 V746 Z" fill="var(--c-door)"/>
      <path d="M772 712 V746 M762 724 H782" stroke="var(--c-trim)" stroke-width="2" opacity=".8"/>
      <g class="win-lit"><path d="M764 744 V722 Q772 713 780 722 V744 Z"/></g>
      ${shCols}
      <rect x="712" y="656" width="120" height="12" fill="var(--c-trim)"/>
      <rect x="712" y="656" width="120" height="3" fill="var(--c-stone2)" opacity=".55"/>
      <path d="M706 658 L772 624 L838 658 Z" fill="var(--c-trim)"/>
      <path d="M718 654 L772 630 L826 654 Z" fill="var(--c-stone)" opacity=".5"/>
      <circle cx="772" cy="644" r="6" fill="var(--c-stone2)" opacity=".7"/>
      <path d="M728 600 C 738 572 754 550 772 540" fill="none" stroke="var(--c-gold2)" stroke-width="5" opacity=".55" stroke-linecap="round"/>
      <path d="M782 606 C 786 588 792 574 800 562" fill="none" stroke="var(--c-accent3)" stroke-width="3" opacity=".5" stroke-linecap="round"/>
    </g>
    ${roundTree(566, 750, 0.6)}
    ${roundTree(974, 750, 0.62)}
    ${lampPost(588, 748, 0.82, { side: 1 })}
    ${lampPost(956, 748, 0.82, { side: -1 })}
  </g>
  <g id="l-city-near">
    <rect x="-40" y="742" width="1680" height="70" fill="var(--c-ground)"/>
    <rect x="-40" y="742" width="1680" height="7" fill="var(--c-stone)"/>
    <rect x="-40" y="742" width="1680" height="2.6" fill="var(--c-light)" opacity=".55"/>
    <rect x="-40" y="752" width="1680" height="3" fill="var(--c-ground2)" opacity=".5"/>
    ${bricks}
    <rect x="-40" y="758" width="238" height="26" fill="var(--c-green)"/>
    <rect x="-40" y="758" width="238" height="6" fill="var(--c-green2)"/>
    <rect x="190" y="752" width="10" height="36" rx="3" fill="var(--c-stone2)"/>
    ${lawnDots}
    <rect x="1384" y="758" width="256" height="26" fill="var(--c-green)"/>
    <rect x="1384" y="758" width="256" height="6" fill="var(--c-green2)"/>
    <rect x="1384" y="752" width="10" height="36" rx="3" fill="var(--c-stone2)"/>
    ${lawnDots2}
    ${puddles([[430, 790, 38, 5], [742, 786, 30, 4], [1210, 792, 42, 5.4], [1540, 792, 28, 4]])}
    <rect x="-40" y="800" width="1680" height="12" fill="var(--c-brick2)" opacity=".5"/>
    <path d="M-40 800 H1640" stroke="var(--c-granite)" stroke-width="3"/>
    <g fill="var(--c-granite)"><rect x="82" y="788" width="12" height="14" rx="4"/><rect x="462" y="788" width="12" height="14" rx="4"/><rect x="592" y="788" width="12" height="14" rx="4"/><rect x="1492" y="788" width="12" height="14" rx="4"/><rect x="1612" y="788" width="12" height="14" rx="4"/></g>
    <g fill="var(--c-granite2)"><rect x="80" y="786" width="16" height="4" rx="2"/><rect x="460" y="786" width="16" height="4" rx="2"/><rect x="590" y="786" width="16" height="4" rx="2"/><rect x="1490" y="786" width="16" height="4" rx="2"/><rect x="1610" y="786" width="16" height="4" rx="2"/></g>
    ${quayGulls}
    <rect x="690" y="742" width="164" height="6" fill="var(--c-granite)"/>
    <rect x="680" y="748" width="184" height="6" fill="var(--c-granite2)"/>
    <rect x="670" y="754" width="204" height="6" fill="var(--c-granite)"/>
    ${roundTree(70, 790, 0.82)}
    ${roundTree(152, 784, 0.62)}
    ${roundTree(1502, 790, 0.9)}
    ${blossomTree(1572, 786, 0.68)}
    ${lampPost(314, 794, 0.96, { side: 1 })}
    ${lampPost(650, 794, 0.96, { side: 1 })}
    ${lampPost(902, 794, 0.96, { side: -1 })}
    ${lampPost(1236, 794, 0.92, { side: -1 })}
    ${bench(372, 800, 0.9, "var(--c-wood)")}
    ${bench(1116, 800, 0.88, "var(--c-wood)")}
    ${planter(1000, 802, 0.82, "var(--c-granite)", "var(--c-accent)")}
    ${planter(430, 800, 0.78, "var(--c-granite)", "var(--c-accent3)")}
    ${bike(962, 804, 0.9, "var(--c-accent2)")}
    ${ducks}
    ${cart}
    ${person(338, 802, 0.78, "var(--c-trim)")}
    ${person(820, 802, 0.86)}
    ${person(852, 804, 0.72, "var(--c-accent2)")}
    ${person(884, 802, 0.66)}
    ${person(1060, 802, 0.82, "var(--c-brown)")}
    ${person(1092, 804, 0.7)}
    ${person(1200, 802, 0.76, "var(--c-trim)")}
    ${person(1346, 806, 0.8, "var(--c-trim)")}
    ${person(1388, 804, 0.68, "var(--c-accent3)")}
  </g>
  <g id="l-city-snow">
    <rect x="-40" y="740" width="1680" height="9" rx="4" fill="var(--snow)" opacity=".9"/>
    ${rowSnow}
    <g transform="translate(772 746) scale(1.1) translate(-772 -746)">
      <path d="M726 588 C734 562 750 542 770 530 C782 532 796 542 806 560 C790 548 778 542 768 542 C754 546 738 564 726 588 Z" fill="var(--snow)"/>
      <rect x="622" y="650" width="300" height="5.5" rx="2" fill="var(--snow)"/>
      <path d="M708 656 L772 624 L836 656 L830 660 L772 630 L714 660 Z" fill="var(--snow)"/>
      <rect x="756" y="496" width="32" height="5" rx="2" fill="var(--snow)"/>
      <ellipse cx="772" cy="476" rx="17" ry="6" fill="var(--snow)"/>
    </g>
    <path d="M80 812 q 26 -8 52 0 q 22 -6 44 0 Z M480 812 q 22 -7 46 0 q 20 -5 40 0 Z M1420 812 q 26 -8 52 0 q 22 -6 44 0 Z M1100 812 q 22 -7 44 0 q 20 -5 38 0 Z" fill="var(--snow)"/>
  </g>
  <g id="l-city-front">
    <rect x="-40" y="812" width="1680" height="92" fill="var(--c-water2)"/>
    <rect x="-40" y="812" width="1680" height="44" fill="var(--c-water)" opacity=".82"/>
    <path d="M-40 815 H1640" stroke="var(--c-light)" stroke-width="2.4" opacity=".35"/>
    <path d="M-40 842 Q 180 836 380 843 T 780 842 T 1180 844 T 1640 840" fill="none" stroke="var(--c-water2)" stroke-width="2.6" opacity=".4"/>
    <path d="M-40 878 Q 260 872 520 879 T 1040 878 T 1640 876" fill="none" stroke="var(--c-water)" stroke-width="2.6" opacity=".45"/>
    <g fill="none" stroke="var(--water-shine)" stroke-width="2.6" stroke-linecap="round" opacity=".5">
      <path class="water-shimmer" style="--delay:-1.2s" d="M470 832 H546"/>
      <path class="water-shimmer" style="--delay:-3s" d="M640 854 H712"/>
      <path class="water-shimmer" style="--delay:-4.4s" d="M820 828 H892"/>
      <path class="water-shimmer" style="--delay:-2s" d="M900 880 H982"/>
      <path class="water-shimmer" style="--delay:-5s" d="M1360 836 H1436"/>
      <path class="water-shimmer" style="--delay:-2.6s" d="M1470 870 H1550"/>
      <path class="water-shimmer" style="--delay:-3.6s" d="M60 848 H128"/>
      <path class="water-shimmer" style="--delay:-1.6s" d="M760 888 H832"/>
    </g>
    <g transform="translate(268 866)">
      <g class="city-bob" style="--bob-dur:6.8s">
        <ellipse cx="0" cy="10" rx="66" ry="6" fill="var(--c-water2)" opacity=".5"/>
        <path d="M-58 2 C-40 14 36 14 62 0 C48 -10 -40 -10 -58 2 Z" fill="var(--c-light)"/>
        <path d="M-52 4 C-30 12 30 12 50 4 C30 8 -30 8 -52 4 Z" fill="var(--c-stone)" opacity=".7"/>
        <path d="M-32 -6 C-24 -30 -4 -36 12 -36 C24 -32 28 -16 26 -4 Z" fill="var(--c-accent2)"/>
        <path d="M-34 -6 H28" stroke="var(--c-light)" stroke-width="3" opacity=".85"/>
        <path d="M-28 -9 L-30 -22 M-14 -12 L-14 -26 M2 -13 L2 -27 M16 -11 L18 -24" stroke="var(--c-accent2)" stroke-width="2.6"/>
        <path d="M38 -2 C50 -10 56 -22 52 -34 C50 -44 40 -48 34 -42 C30 -38 32 -30 38 -28 C42 -26 44 -22 44 -18" fill="none" stroke="var(--c-light)" stroke-width="7" stroke-linecap="round"/>
        <path d="M38 -2 C50 -10 56 -22 52 -34" fill="none" stroke="var(--c-stone)" stroke-width="2.4" stroke-linecap="round" opacity=".55"/>
        <circle cx="30" cy="-42" r="7" fill="var(--c-light)"/>
        <path d="M24 -42 L12 -38 L24 -36 Z" fill="var(--c-accent3)"/>
        <circle cx="28" cy="-44" r="1.4" fill="var(--c-dark)"/>
        <circle class="lamp" cx="-2" cy="-44" r="3"/>
      </g>
    </g>
    ${sailboat(560, 870, 0.8, { dur: 5.8 })}
    ${sailboat(716, 886, 0.5, { flip: true, dur: 6.6 })}
    <g transform="translate(1150 872)">
      <g class="city-bob" style="--bob-dur:7.4s">
        <ellipse cx="0" cy="18" rx="152" ry="8" fill="var(--c-water2)" opacity=".55"/>
        ${shipMasts}
        <g fill="none" stroke="var(--c-dark)" stroke-width="1.3" opacity=".42"><path d="M-58 -186 L-206 -22 M6 -214 L-58 -186 M6 -214 L70 -178 M70 -178 L134 -10 M-58 -186 L-128 -10 M6 -214 L-128 -10"/></g>
        <path d="M-128 -8 L134 -8 L118 16 H-116 Z" fill="var(--c-dark)"/>
        <path d="M-124 -3 H130 L126 3 H-122 Z" fill="var(--c-light)" opacity=".95"/>
        <path d="M-118 8 H124" stroke="var(--c-accent)" stroke-width="2.4" opacity=".85"/>
        ${gunPorts}
        <path d="M-128 -8 C-152 -16 -180 -20 -206 -22" fill="none" stroke="var(--c-wood)" stroke-width="5" stroke-linecap="round"/>
        <path d="M-122 -10 V-24 M-110 -10 V-22 M-98 -10 V-22 M-86 -10 V-22 M-74 -10 V-22 M-62 -10 V-22 M-50 -10 V-22 M-38 -10 V-22 M-26 -10 V-22 M-14 -10 V-22 M-2 -10 V-22 M10 -10 V-22 M22 -10 V-22 M34 -10 V-22 M46 -10 V-22 M58 -10 V-22 M70 -10 V-22 M82 -10 V-22 M94 -10 V-22 M106 -10 V-22 M118 -10 V-22 M130 -10 V-24" stroke="var(--c-wood2)" stroke-width="2"/>
        <path d="M-122 -24 H130 M-122 -16 H130" stroke="var(--c-wood2)" stroke-width="2.2"/>
        <g class="lights-layer" fill="var(--window-glow)">${sternLights}</g>
        <path d="M128 -8 V-62" stroke="var(--c-wood2)" stroke-width="3"/>
        <g transform="translate(130 -62)"><rect width="26" height="16" fill="var(--c-accent)"/><rect y="4" width="26" height="4" fill="var(--c-light)"/><rect y="8" width="26" height="4" fill="var(--c-accent)"/><rect y="12" width="26" height="4" fill="var(--c-light)"/><rect width="10" height="8" fill="var(--c-accent2)"/></g>
        <path d="M-132 10 q -26 6 -42 18 M-122 16 q -24 5 -38 14" fill="none" stroke="var(--c-light)" stroke-width="2.6" opacity=".5" stroke-linecap="round"/>
      </g>
    </g>
    <ellipse id="l-lake-reflection" cx="0" cy="856" rx="62" ry="44" fill="url(#l-glow-reflection)"/>
  </g>`;
}

function quebecHouse(x, base, w, wallH, roofH, fill, roofFill, seed, o = {}) {
  const random = rng(seed);
  const top = base - wallH;
  const ridgeY = top - roofH;
  const inset = Math.min(14, w * 0.14);
  let out = `<rect x="${n(x)}" y="${n(top)}" width="${n(w)}" height="${n(wallH)}" fill="${fill}"/>`;
  out += `<rect x="${n(x + w * 0.8)}" y="${n(top)}" width="${n(w * 0.2)}" height="${n(wallH)}" fill="var(--c-dark)" opacity=".14"/>`;
  out += `<rect x="${n(x - 1)}" y="${n(top)}" width="6" height="${n(wallH)}" fill="var(--c-stone2)" opacity=".7"/><rect x="${n(x + w - 5)}" y="${n(top)}" width="6" height="${n(wallH)}" fill="var(--c-stone2)" opacity=".7"/>`;
  out += `<path d="M${n(x - 8)} ${n(top + 2)} L${n(x + inset)} ${n(ridgeY)} L${n(x + w - inset)} ${n(ridgeY)} L${n(x + w + 8)} ${n(top + 2)} Z" fill="${roofFill}"/>`;
  out += `<path d="M${n(x + w * 0.52)} ${n(top + 2)} L${n(x + w * 0.56)} ${n(ridgeY)} L${n(x + w - inset)} ${n(ridgeY)} L${n(x + w + 8)} ${n(top + 2)} Z" fill="var(--c-dark)" opacity=".14"/>`;
  out += `<path d="M${n(x - 8)} ${n(top + 2)} L${n(x + inset)} ${n(ridgeY)}" fill="none" stroke="var(--c-light)" stroke-width="2.4" opacity=".3"/>`;
  out += `<rect x="${n(x - 4)}" y="${n(top - 4)}" width="${n(w + 8)}" height="7" rx="1.5" fill="var(--c-stone)"/>`;
  const cols = o.cols ?? Math.max(2, Math.floor(w / 38));
  const cell = w / cols;
  for (let c = 0; c < cols; c += 1) {
    const wx = x + c * cell + cell * 0.25;
    const ww = cell * 0.5;
    out += `<rect x="${n(wx - 1.6)}" y="${n(top + 13)}" width="${n(ww + 3.2)}" height="25" rx="1.5" fill="var(--c-stone)"/><rect class="win-glass" x="${n(wx)}" y="${n(top + 14.6)}" width="${n(ww)}" height="22"/><rect class="win-lit" x="${n(wx)}" y="${n(top + 14.6)}" width="${n(ww)}" height="22"/><path d="M${n(wx + ww / 2)} ${n(top + 14.6)} v22 M${n(wx)} ${n(top + 25)} h${n(ww)}" stroke="var(--c-stone)" stroke-width="1.6"/>`;
    if (wallH > 78) {
      out += `<rect x="${n(wx - 1.6)}" y="${n(base - 36)}" width="${n(ww + 3.2)}" height="28" rx="1.5" fill="var(--c-stone)"/><rect class="win-glass" x="${n(wx)}" y="${n(base - 34)}" width="${n(ww)}" height="24"/><rect class="win-lit" x="${n(wx)}" y="${n(base - 34)}" width="${n(ww)}" height="24"/>`;
    }
  }
  const dx = x + w * (o.door ?? 0.5);
  out += `<rect x="${n(dx - 11)}" y="${n(base - 36)}" width="22" height="36" rx="11 11 0 0" fill="var(--c-stone)"/><rect x="${n(dx - 8)}" y="${n(base - 33)}" width="16" height="33" rx="8 8 0 0" fill="var(--c-wood2)"/>`;
  if (o.awning) out += `<path d="M${n(x + 8)} ${n(base - 40)} H${n(x + w - 8)} L${n(x + w - 14)} ${n(base - 50)} H${n(x + 14)} Z" fill="${o.awning}"/><path d="M${n(x + 8)} ${n(base - 40)} H${n(x + w - 8)}" stroke="var(--c-light)" stroke-width="2" opacity=".5"/>`;
  const cx = x + w * (0.2 + random() * 0.6);
  out += `<rect x="${n(cx)}" y="${n(ridgeY - 22)}" width="14" height="${n(roofH * 0.5 + 20)}" fill="var(--c-stone2)"/><rect x="${n(cx - 2)}" y="${n(ridgeY - 26)}" width="18" height="5" fill="var(--c-stone)"/>`;
  if (w > 96) {
    const cx2 = x + w * (0.7 + random() * 0.14);
    out += `<rect x="${n(cx2)}" y="${n(ridgeY - 18)}" width="11" height="${n(roofH * 0.42 + 16)}" fill="var(--c-stone2)"/><rect x="${n(cx2 - 2)}" y="${n(ridgeY - 22)}" width="15" height="5" fill="var(--c-stone)"/>`;
  }
  if (w > 86) {
    const dxx = x + w * 0.42;
    const dyy = top - roofH * 0.42;
    out += `<g><rect x="${n(dxx - 11)}" y="${n(dyy)}" width="22" height="20" fill="var(--c-stone)"/><path d="M${n(dxx - 15)} ${n(dyy + 1)} L${n(dxx)} ${n(dyy - 10)} L${n(dxx + 15)} ${n(dyy + 1)} Z" fill="${roofFill}"/><rect class="win-glass" x="${n(dxx - 7)}" y="${n(dyy + 5)}" width="14" height="12"/><rect class="win-lit" x="${n(dxx - 7)}" y="${n(dyy + 5)}" width="14" height="12"/></g>`;
  }
  return out;
}

function quebecArt() {
  const random = rng(4181);
  let terraceRail = "";
  for (let x = 526; x < 1110; x += 26) {
    if (x > 566 && x < 636) continue;
    terraceRail += `<rect x="${x}" y="674" width="3" height="20" fill="var(--c-wood2)"/>`;
  }
  terraceRail += `<rect x="520" y="672" width="600" height="4" fill="var(--c-wood2)"/><rect x="520" y="680" width="600" height="2.4" fill="var(--c-wood2)" opacity=".8"/>`;
  let deckPlanks = "";
  for (let x = 534; x < 1110; x += 18) deckPlanks += `M${x} 692 L${n(x - 6)} 706 `;
  let cliffLines = "";
  for (let i = 0; i < 9; i += 1) cliffLines += `<path d="M${n(526 + i * 4)} ${n(716 + i * 5.6)} H${n(1090 - i * 3)}"/>`;
  let cliffJoints = "";
  for (let i = 0; i < 15; i += 1) cliffJoints += `<path d="M${n(552 + i * 36 + (i % 2) * 10)} 708 L${n(540 + i * 36)} 764"/>`;
  const cw = (wx, wy, ww, wh) => `<rect x="${n(wx - 1.6)}" y="${n(wy - 1.6)}" width="${n(ww + 3.2)}" height="${n(wh + 3.2)}" rx="1.5" fill="var(--c-stone)"/><rect class="win-glass" x="${n(wx)}" y="${n(wy)}" width="${n(ww)}" height="${n(wh)}"/><rect class="win-lit" x="${n(wx)}" y="${n(wy)}" width="${n(ww)}" height="${n(wh)}"/><path d="M${n(wx + ww / 2)} ${n(wy)} v${n(wh)} M${n(wx)} ${n(wy + wh * 0.45)} h${n(ww)}" stroke="var(--c-stone)" stroke-width="1.6"/>`;
  const dormer = (dx, dy, ww, hh) => `<g><rect x="${n(dx - ww / 2)}" y="${n(dy)}" width="${n(ww)}" height="${n(hh)}" fill="var(--c-brick)"/><path d="M${n(dx - ww / 2 - 3)} ${n(dy + 1)} L${n(dx)} ${n(dy - 9)} L${n(dx + ww / 2 + 3)} ${n(dy + 1)} Z" fill="var(--c-copper2)"/><rect class="win-glass" x="${n(dx - ww / 2 + 2.4)}" y="${n(dy + 3)}" width="${n(ww - 4.8)}" height="${n(hh - 5)}"/><rect class="win-lit" x="${n(dx - ww / 2 + 2.4)}" y="${n(dy + 3)}" width="${n(ww - 4.8)}" height="${n(hh - 5)}"/></g>`;
  let wingWindows = "";
  let towerWindows = "";
  let pavWindows = "";
  let turretWindows = "";
  for (let i = 0; i < 5; i += 1) {
    const wx = 600 + i * 32;
    wingWindows += cw(wx, 572, 16, 24) + cw(wx, 612, 16, 24) + cw(wx, 652, 16, 26);
    const rx = 868 + i * 32;
    wingWindows += cw(rx, 572, 16, 24) + cw(rx, 612, 16, 24) + cw(rx, 652, 16, 26);
    pavWindows += cw(728 + i * 36, 632, 16, 30);
  }
  for (const wy of [388, 440, 492, 552, 604, 650]) towerWindows += cw(780, wy, 16, 26) + cw(820, wy, 16, 26);
  for (const cx of [582, 1034]) turretWindows += cw(cx - 6, 566, 12, 20) + cw(cx - 6, 610, 12, 20);
  let rampartBlocks = "";
  let rampartLines = "";
  for (let x = 24; x < 458; x += 26) rampartBlocks += `<rect x="${x}" y="652" width="15" height="12" fill="var(--c-stone)"/>`;
  for (let y = 690; y < 750; y += 14) rampartLines += `M20 ${y} H462 `;
  let cobbles = "";
  for (let row = 0; row < 4; row += 1) {
    for (let i = 0; i < 30; i += 1) {
      const cx = -20 + i * 56 + (row % 2) * 28 + (random() - 0.5) * 10;
      const cy = 776 + row * 9.6 + (random() - 0.5) * 2;
      cobbles += `<ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${n(9 + random() * 7)}" ry="${n(1.8 + random() * 1.4)}" fill="var(--c-ground2)" opacity=".4"/>`;
    }
  }
  const nearSnow = `<path d="M-18 630 L78 630 L66 644 L44 636 L20 648 L-6 644 Z"/><path d="M108 608 L216 608 L204 624 L176 614 L146 626 L122 622 Z"/><path d="M248 636 L334 636 L322 650 L296 642 L272 652 Z"/><path d="M1444 626 L1538 626 L1526 642 L1500 632 L1470 646 Z"/><path d="M1568 608 L1640 608 L1640 624 L1600 614 L1580 626 Z"/>`;
  let farHouses = "";
  let farSnow = "";
  const farFills = [["var(--c-stone)", "var(--c-copper)"], ["var(--c-mid)", "var(--c-slate)"], ["var(--c-stone2)", "var(--c-copper2)"], ["var(--c-mid2)", "var(--c-roof)"]];
  let fx = 1076;
  let fi = 0;
  while (fx < 1600) {
    const w = Math.min(98 + random() * 26, 1630 - fx);
    const wallH = 118 + random() * 34;
    const roofH = 40 + random() * 14;
    farHouses += quebecHouse(fx, 748, w, wallH, roofH, farFills[fi % 4][0], farFills[fi % 4][1], 830 + fi, { door: 0.3 + (fi % 3) * 0.2 });
    const top = 748 - wallH;
    const ridgeY = top - roofH;
    farSnow += `<path d="M${n(fx + 12)} ${n(ridgeY - 2)} L${n(fx + w - 12)} ${n(ridgeY - 2)} L${n(fx + w - 26)} ${n(ridgeY + 12)} L${n(fx + w * 0.62)} ${n(ridgeY + 4)} L${n(fx + w * 0.42)} ${n(ridgeY + 14)} L${n(fx + 26)} ${n(ridgeY + 10)} Z"/>`;
    fx += w + 2;
    fi += 1;
  }
  return `
<g id="l-city-back">
    <rect x="-40" y="480" width="1680" height="280" fill="var(--c-far2)" opacity=".2"/>
    ${hill([[-40, 596], [160, 570], [360, 586], [560, 564], [780, 590], [1000, 568], [1240, 584], [1480, 566], [1660, 582]], 740, "var(--c-hill)")}
    ${hill([[-40, 622], [220, 604], [460, 616], [700, 600], [940, 618], [1180, 604], [1420, 614], [1660, 602]], 740, "var(--c-hill2)", { opacity: 0.85 })}
    <g fill="var(--c-green2)" opacity=".7"><path d="M60 598 l8 -18 l8 18 Z M126 596 l7 -16 l7 16 Z M420 600 l9 -20 l9 20 Z M860 602 l8 -18 l8 18 Z M1320 598 l9 -20 l9 20 Z M1510 594 l8 -18 l8 18 Z"/></g>
    <g fill="var(--c-mid2)"><rect x="180" y="588" width="16" height="10"/><rect x="206" y="590" width="12" height="8"/><rect x="240" y="586" width="18" height="12"/><rect x="300" y="592" width="14" height="9"/><rect x="640" y="590" width="16" height="10"/><rect x="672" y="588" width="12" height="9"/><rect x="1040" y="588" width="16" height="10"/><rect x="1070" y="590" width="12" height="8"/><rect x="1160" y="586" width="18" height="11"/><rect x="1400" y="590" width="14" height="9"/></g>
    <g fill="var(--c-far)"><rect x="182" y="584" width="16" height="5"/><rect x="242" y="582" width="18" height="5"/><rect x="642" y="586" width="16" height="5"/><rect x="1162" y="582" width="18" height="5"/></g>
    <path d="M324 588 l7 -22 H333 l7 22 Z" fill="var(--c-far)"/>
    ${birdsFlock(640, 286, 0.95)}
    ${birdsFlock(1230, 236, 0.78)}
  </g>
  <g id="l-city-far">
    <g>
      <rect x="20" y="664" width="442" height="84" fill="var(--c-stone2)"/>
      <path d="M20 666 H462" stroke="var(--c-light)" stroke-width="3" opacity=".4"/>
      <g stroke="var(--c-dark)" stroke-width="1.4" opacity=".22"><path d="${rampartLines}"/></g>
      ${rampartBlocks}
      <g>
        <g transform="translate(148 650)"><rect x="-20" y="-5" width="34" height="7" rx="2" fill="var(--c-dark)"/><path d="M12 -5 L32 -9 L32 -1 Z" fill="var(--c-dark)"/><circle cx="-12" cy="3" r="6" fill="var(--c-wood2)"/><circle cx="8" cy="3" r="6" fill="var(--c-wood2)"/><circle cx="-12" cy="3" r="2.4" fill="var(--c-stone2)"/><circle cx="8" cy="3" r="2.4" fill="var(--c-stone2)"/></g>
        <g transform="translate(266 650)"><rect x="-20" y="-5" width="34" height="7" rx="2" fill="var(--c-dark)"/><path d="M12 -5 L32 -9 L32 -1 Z" fill="var(--c-dark)"/><circle cx="-12" cy="3" r="6" fill="var(--c-wood2)"/><circle cx="8" cy="3" r="6" fill="var(--c-wood2)"/><circle cx="-12" cy="3" r="2.4" fill="var(--c-stone2)"/><circle cx="8" cy="3" r="2.4" fill="var(--c-stone2)"/></g>
      </g>
      <path d="M70 688 v22 M210 688 v22 M300 688 v22 M390 688 v22" stroke="var(--c-dark)" stroke-width="4" opacity=".4" stroke-linecap="round"/>
      <g>
        <rect x="92" y="588" width="56" height="80" fill="var(--c-stone2)"/>
        <rect x="92" y="588" width="18" height="80" fill="var(--c-light)" opacity=".25"/>
        <rect x="132" y="588" width="16" height="80" fill="var(--c-dark)" opacity=".18"/>
        <rect x="86" y="590" width="68" height="8" rx="2" fill="var(--c-stone)"/>
        <rect x="84" y="648" width="72" height="7" rx="2" fill="var(--c-stone)"/>
        <path d="M84 592 L120 514 L156 592 Z" fill="var(--c-copper)"/>
        <path d="M120 514 L156 592 H136 Z" fill="var(--c-copper2)" opacity=".55"/>
        <path d="M120 514 V496" stroke="var(--c-copper2)" stroke-width="3"/>
        <path d="M122 496 h16 v9 h-16 Z" fill="var(--c-accent2)"/>
        <path d="M114 616 v18 M126 616 v18" stroke="var(--c-dark)" stroke-width="3.4" opacity=".5" stroke-linecap="round"/>
      </g>
      ${quebecHouse(170, 668, 92, 86, 36, "var(--c-stone)", "var(--c-copper2)", 811, { door: 0.5 })}
      ${quebecHouse(262, 668, 100, 100, 40, "var(--c-mid)", "var(--c-slate)", 812, { door: 0.4 })}
      ${quebecHouse(362, 668, 96, 82, 34, "var(--c-stone2)", "var(--c-roof)", 813, { door: 0.6 })}
    </g>
    <g>
      <rect x="470" y="560" width="104" height="188" fill="var(--c-stone)"/>
      <rect x="470" y="560" width="104" height="6" fill="var(--c-light)" opacity=".5"/>
      <rect x="470" y="640" width="104" height="4" fill="var(--c-stone2)" opacity=".6"/>
      <path d="M460 564 L522 508 L584 564 Z" fill="var(--c-slate)"/>
      <path d="M522 508 L584 564 H550 Z" fill="var(--c-dark)" opacity=".18"/>
      <path d="M478 748 V600 H486 V748 Z M560 748 V600 H568 V748 Z" fill="var(--c-stone2)"/>
      <g fill="var(--c-glass)"><path d="M490 642 V608 Q499 594 508 608 V642 Z M514 642 V608 Q522 594 530 608 V642 Z M536 642 V608 Q545 594 554 608 V642 Z"/></g>
      <g class="win-lit"><path d="M490 642 V608 Q499 594 508 608 V642 Z M514 642 V608 Q522 594 530 608 V642 Z M536 642 V608 Q545 594 554 608 V642 Z"/></g>
      <rect x="490" y="380" width="52" height="368" fill="var(--c-stone)"/>
      <rect x="490" y="380" width="16" height="368" fill="var(--c-light)" opacity=".22"/>
      <rect x="530" y="380" width="12" height="368" fill="var(--c-dark)" opacity=".16"/>
      <rect x="484" y="436" width="64" height="7" rx="2" fill="var(--c-stone2)"/>
      <rect x="484" y="500" width="64" height="7" rx="2" fill="var(--c-stone2)"/>
      <rect x="484" y="556" width="64" height="7" rx="2" fill="var(--c-stone2)"/>
      <path d="M484 384 L516 282 L548 384 Z" fill="var(--c-slate)"/>
      <path d="M516 282 L548 384 H532 Z" fill="var(--c-dark)" opacity=".2"/>
      <path d="M516 282 V260 M506 270 H526" stroke="var(--c-accent)" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M498 452 V416 Q504 404 510 416 V452 Z M522 452 V416 Q528 404 534 416 V452 Z" fill="var(--c-dark)" opacity=".55"/>
      <g class="lights-layer" fill="var(--window-glow)"><path d="M498 452 V416 Q504 404 510 416 V452 Z M522 452 V416 Q528 404 534 416 V452 Z"/></g>
      <circle cx="516" cy="480" r="13" fill="var(--c-light)" stroke="var(--c-stone2)" stroke-width="3"/>
      <path d="M516 480 V471 M516 480 L523 484" stroke="var(--c-dark)" stroke-width="2.2" stroke-linecap="round"/>
    </g>
    ${farHouses}
    ${roundTree(1056, 748, 0.58)}
    ${conifer(1072, 748, 0.42)}
  </g>
  <g id="l-city-mid">
    <g>
      <path d="M502 766 L520 706 H1092 L1110 766 Z" fill="var(--c-stone2)"/>
      <path d="M860 706 H1092 L1110 766 H840 Z" fill="var(--c-dark)" opacity=".16"/>
      <path d="M520 706 H1092 L1090 716 H524 Z" fill="var(--c-stone)" opacity=".85"/>
      <path d="M508 742 C 560 734 640 738 700 744 C 780 750 860 740 940 742 C 1000 744 1060 740 1104 736 L1110 766 H502 Z" fill="var(--c-stone)" opacity=".42"/>
      <path d="M512 728 C 580 722 640 724 700 728 M760 730 C 830 724 900 726 960 730 M1000 724 C 1040 720 1072 720 1096 722" fill="none" stroke="var(--c-light)" stroke-width="2.4" opacity=".35"/>
      <g stroke="var(--c-dark)" stroke-width="1.6" opacity=".2" fill="none">${cliffLines}</g>
      <g stroke="var(--c-dark)" stroke-width="1.4" opacity=".16" fill="none">${cliffJoints}</g>
      <g fill="var(--c-green2)" opacity=".85"><path d="M586 714 q 12 -11 26 -2 q 9 -7 20 2 Z M648 728 q 10 -9 22 -1 Z M1068 718 q 11 -10 24 -1 Z M1044 748 q 10 -8 22 0 Z M700 756 q 12 -8 24 0 Z"/></g>
      <g fill="var(--c-green)" opacity=".7"><path d="M600 710 q 6 -6 13 -1 Z M660 722 q 6 -5 12 0 Z M1056 712 q 6 -6 14 -1 Z"/></g>
      <g>
        <path d="M524 708 L562 708 L570 764 L538 764 Z" fill="var(--c-stone)"/>
        <path d="M524 708 L562 708 L563 712 L524 712 Z" fill="var(--c-light)" opacity=".45"/>
        <g stroke="var(--c-dark)" stroke-width="1.8" opacity=".38">${Array.from({ length: 9 }, (_, i) => `<path d="M${n(525 + i * 1.5)} ${n(716 + i * 5.3)} H${n(564 + i * 0.7)}"/>`).join("")}</g>
        <path d="M522 708 V682 M564 708 V682 M568 764 V736 M536 764 V740" stroke="var(--c-wood2)" stroke-width="2.6"/>
        <path d="M522 690 L566 690 M536 746 L570 744" stroke="var(--c-wood2)" stroke-width="2.2"/>
      </g>
      <g fill="var(--c-dark)" opacity=".3"><path d="M720 738 v20 M736 738 v18 M752 738 v22 M768 738 v16"/><path d="M988 738 v18 M1004 738 v22 M1020 738 v16"/></g>
    </g>
    <g>
      <ellipse class="lamp-glow" cx="808" cy="420" rx="210" ry="182"/>
      <rect x="580" y="556" width="184" height="136" fill="var(--c-brick)"/>
      <rect x="700" y="556" width="64" height="136" fill="var(--c-dark)" opacity=".12"/>
      <rect x="852" y="556" width="184" height="136" fill="var(--c-brick)"/>
      <rect x="980" y="556" width="56" height="136" fill="var(--c-dark)" opacity=".12"/>
      <rect x="580" y="556" width="184" height="6" fill="var(--c-stone)" opacity=".8"/>
      <rect x="852" y="556" width="184" height="6" fill="var(--c-stone)" opacity=".8"/>
      <path d="M570 558 L630 474 L726 474 L780 558 Z" fill="var(--c-copper)"/>
      <path d="M844 558 L900 474 L996 474 L1048 558 Z" fill="var(--c-copper)"/>
      <path d="M700 474 L726 474 L780 558 L736 558 Z" fill="var(--c-copper2)" opacity=".5"/>
      <path d="M970 474 L996 474 L1048 558 L1002 558 Z" fill="var(--c-copper2)" opacity=".5"/>
      <path d="M570 558 H780 M844 558 H1048" stroke="var(--c-copper2)" stroke-width="4" opacity=".8"/>
      <path d="M630 474 H726 M900 474 H996" stroke="var(--c-copper3)" stroke-width="3.4" opacity=".65" stroke-linecap="round"/>
      <rect x="652" y="440" width="16" height="50" fill="var(--c-stone2)"/><rect x="648" y="436" width="24" height="6" fill="var(--c-stone)"/>
      <rect x="962" y="440" width="16" height="50" fill="var(--c-stone2)"/><rect x="958" y="436" width="24" height="6" fill="var(--c-stone)"/>
      ${dormer(620, 506, 22, 20)}
      ${dormer(668, 498, 22, 20)}
      ${dormer(716, 506, 22, 20)}
      ${dormer(896, 506, 22, 20)}
      ${dormer(944, 498, 22, 20)}
      ${dormer(992, 506, 22, 20)}
      ${wingWindows}
      <rect x="764" y="344" width="88" height="350" fill="var(--c-brick)"/>
      <rect x="764" y="344" width="9" height="350" fill="var(--c-stone)" opacity=".8"/>
      <rect x="843" y="344" width="9" height="350" fill="var(--c-stone)" opacity=".8"/>
      <rect x="768" y="344" width="80" height="6" fill="var(--c-dark)" opacity=".14"/>
      <rect x="758" y="536" width="100" height="7" rx="2" fill="var(--c-stone)"/>
      <rect x="758" y="588" width="100" height="7" rx="2" fill="var(--c-stone)"/>
      <rect x="758" y="640" width="100" height="7" rx="2" fill="var(--c-stone)"/>
      ${towerWindows}
      <rect x="706" y="596" width="204" height="96" fill="var(--c-brick)"/>
      <rect x="706" y="596" width="204" height="6" fill="var(--c-dark)" opacity=".14"/>
      <rect x="698" y="588" width="220" height="10" rx="2" fill="var(--c-copper)"/>
      <rect x="698" y="588" width="220" height="4" fill="var(--c-copper3)" opacity=".6"/>
      <rect x="712" y="618" width="192" height="4" fill="var(--c-copper2)"/>
      ${pavWindows}
      <rect x="754" y="346" width="116" height="9" rx="2" fill="var(--c-copper2)"/>
      <path d="M754 348 C 778 330 792 292 808 238 C 824 292 838 330 862 348 Z" fill="var(--c-copper)"/>
      <path d="M808 238 C 824 292 838 330 862 348 L838 348 C 826 316 818 284 808 238 Z" fill="var(--c-copper2)" opacity=".55"/>
      <path d="M808 242 L784 348 M808 242 L832 348 M808 242 V348" fill="none" stroke="var(--c-copper2)" stroke-width="2.4" opacity=".55"/>
      ${dormer(788, 314, 18, 18)}
      ${dormer(808, 296, 20, 20)}
      ${dormer(828, 314, 18, 18)}
      <path d="M808 238 V204 M808 206 V186" stroke="var(--c-copper2)" stroke-width="3"/>
      <circle cx="808" cy="238" r="4.4" fill="var(--c-copper2)"/>
      <circle cx="808" cy="184" r="3" fill="var(--c-accent)"/>
      <g transform="translate(809 204)"><rect width="30" height="16" fill="var(--c-accent2)"/><rect x="8" width="14" height="16" fill="var(--c-light)"/><path d="M15 3 l2.4 3.4 l-1.6 0.4 l2 3 l-2.6 -0.6 l0.4 3.6 l-2.2 -1.8 l-2.2 1.8 l0.4 -3.6 l-2.6 0.6 l2 -3 l-1.6 -0.4 z" fill="var(--c-accent2)"/></g>
      <g>
        <rect x="567" y="516" width="30" height="144" fill="var(--c-brick)"/>
        <rect x="585" y="516" width="12" height="144" fill="var(--c-dark)" opacity=".2"/>
        <rect x="564" y="540" width="36" height="6" rx="2" fill="var(--c-stone)"/>
        <rect x="564" y="588" width="36" height="6" rx="2" fill="var(--c-stone)"/>
        <rect x="564" y="634" width="36" height="6" rx="2" fill="var(--c-stone)"/>
        <path d="M563 518 L582 444 L601 518 Z" fill="var(--c-copper)"/>
        <path d="M582 444 L601 518 H590 Z" fill="var(--c-copper2)" opacity=".55"/>
        <path d="M582 444 V426" stroke="var(--c-copper2)" stroke-width="2.6"/><circle cx="582" cy="424" r="3.4" fill="var(--c-accent)"/>
      </g>
      <g>
        <rect x="1019" y="516" width="30" height="144" fill="var(--c-brick)"/>
        <rect x="1037" y="516" width="12" height="144" fill="var(--c-dark)" opacity=".2"/>
        <rect x="1016" y="540" width="36" height="6" rx="2" fill="var(--c-stone)"/>
        <rect x="1016" y="588" width="36" height="6" rx="2" fill="var(--c-stone)"/>
        <rect x="1016" y="634" width="36" height="6" rx="2" fill="var(--c-stone)"/>
        <path d="M1015 518 L1034 444 L1053 518 Z" fill="var(--c-copper)"/>
        <path d="M1034 444 L1053 518 H1042 Z" fill="var(--c-copper2)" opacity=".55"/>
        <path d="M1034 444 V426" stroke="var(--c-copper2)" stroke-width="2.6"/><circle cx="1034" cy="424" r="3.4" fill="var(--c-accent)"/>
      </g>
      ${turretWindows}
    </g>
    <g>
      <rect x="520" y="692" width="600" height="14" fill="var(--c-wood)"/>
      <path d="${deckPlanks}" stroke="var(--c-wood2)" stroke-width="1.6" opacity=".45"/>
      <rect x="520" y="692" width="600" height="3" fill="var(--c-light)" opacity=".45"/>
      <rect x="512" y="704" width="616" height="8" fill="var(--c-wood2)"/>
      <rect x="512" y="704" width="616" height="2.4" fill="var(--c-light)" opacity=".35"/>
      ${terraceRail}
      <g>
        <path d="M566 666 Q 600 630 634 666 Z" fill="var(--c-copper)"/>
        <path d="M600 634 L634 666 H612 Z" fill="var(--c-copper2)" opacity=".5"/>
        <path d="M600 636 V622" stroke="var(--c-copper2)" stroke-width="2.4"/><circle cx="600" cy="620" r="3" fill="var(--c-accent)"/>
        <rect x="574" y="666" width="4" height="26" fill="var(--c-wood2)"/><rect x="590" y="666" width="4" height="26" fill="var(--c-wood2)"/><rect x="606" y="666" width="4" height="26" fill="var(--c-wood2)"/><rect x="622" y="666" width="4" height="26" fill="var(--c-wood2)"/>
        <rect x="574" y="680" width="52" height="3" fill="var(--c-wood2)"/>
        <circle class="lamp" cx="600" cy="662" r="4"/>
        <ellipse class="lamp-glow" cx="600" cy="664" rx="30" ry="22"/>
      </g>
      ${lampPost(780, 692, 0.42, { side: 1 })}
      ${lampPost(1052, 692, 0.42, { side: -1 })}
      ${person(662, 692, 0.4)}
      ${person(692, 692, 0.36, "var(--c-accent2)")}
      ${person(880, 692, 0.38)}
      ${person(1010, 692, 0.4, "var(--c-accent3)")}
    </g>
  </g>
  <g id="l-city-near">
    <rect x="-40" y="760" width="1680" height="52" fill="var(--c-ground)"/>
    <rect x="-40" y="760" width="1680" height="6" fill="var(--c-stone)"/>
    <path d="M-40 763 H1640" stroke="var(--c-light)" stroke-width="2" opacity=".5"/>
    <rect x="-40" y="766" width="1680" height="3" fill="var(--c-ground2)" opacity=".5"/>
    <path d="M-40 796 H1640" stroke="var(--c-ground2)" stroke-width="2.4" opacity=".45"/>
    ${cobbles}
    <rect x="-40" y="806" width="1680" height="6" fill="var(--c-stone2)"/>
    <rect x="-40" y="806" width="1680" height="2.4" fill="var(--c-light)" opacity=".4"/>
    ${puddles([[404, 794, 34, 5], [742, 800, 40, 5.4], [1322, 796, 36, 5], [1476, 786, 28, 4]])}
    ${quebecHouse(-30, 764, 120, 92, 40, "var(--c-stone)", "var(--c-copper)", 821, { awning: "var(--c-brick)", door: 0.62 })}
    ${quebecHouse(96, 764, 132, 108, 46, "var(--c-mid2)", "var(--c-slate)", 822, { awning: "var(--c-slate)", door: 0.34 })}
    ${quebecHouse(236, 764, 110, 88, 38, "var(--c-stone2)", "var(--c-roof)", 823, { door: 0.6 })}
    ${quebecHouse(1432, 764, 118, 94, 42, "var(--c-stone)", "var(--c-copper2)", 824, { awning: "var(--c-brick)", door: 0.4 })}
    ${quebecHouse(1556, 764, 96, 110, 44, "var(--c-mid2)", "var(--c-slate)", 825, { door: 0.62 })}
    ${roundTree(384, 806, 0.78)}
    ${roundTree(1390, 808, 0.82)}
    ${lampPost(356, 806, 0.9, { side: 1 })}
    ${lampPost(540, 806, 0.86, { side: -1 })}
    ${lampPost(1240, 806, 0.9, { side: 1 })}
    ${lampPost(1356, 806, 0.86, { side: -1 })}
    <g>
      <path d="M1122 764 L1084 690 M1134 764 L1096 690" stroke="var(--c-steel2)" stroke-width="2.6"/>
      <path d="M1128 764 L1090 690" stroke="var(--c-steel2)" stroke-width="1.4" opacity=".7"/>
      <rect x="1064" y="676" width="46" height="20" fill="var(--c-stone2)"/>
      <path d="M1058 678 L1087 660 L1116 678 Z" fill="var(--c-copper)"/>
      <path d="M1087 662 L1116 678 H1100 Z" fill="var(--c-copper2)" opacity=".5"/>
      <rect class="win-lit" x="1072" y="682" width="10" height="14"/>
      <g transform="translate(1108 730) rotate(-25)">
        <rect x="-14" y="28" width="28" height="10" rx="3" fill="var(--c-dark)" opacity=".22"/>
        <rect x="-14" y="-28" width="28" height="56" rx="6" fill="var(--c-accent2)"/>
        <rect x="-14" y="-28" width="28" height="9" rx="4" fill="var(--c-copper2)"/>
        <rect class="win-glass" x="-9" y="-16" width="18" height="12" rx="2"/><rect class="win-lit" x="-9" y="-16" width="18" height="12" rx="2"/>
        <rect class="win-glass" x="-9" y="0" width="18" height="12" rx="2"/><rect class="win-lit" x="-9" y="0" width="18" height="12" rx="2"/>
        <path d="M-14 -2 H14" stroke="var(--c-light)" stroke-width="2" opacity=".6"/>
      </g>
      <path d="M1086 690 L1118 764" stroke="var(--c-dark)" stroke-width="1.6" opacity=".45"/>
    </g>
    <g transform="translate(492 808) scale(0.72)">
      <ellipse cx="10" cy="2" rx="86" ry="6" fill="var(--c-dark)" opacity=".22"/>
      <circle cx="-28" cy="-14" r="15" fill="none" stroke="var(--c-dark)" stroke-width="4"/><circle cx="-28" cy="-14" r="4" fill="var(--c-dark)"/>
      <circle cx="22" cy="-15" r="16" fill="none" stroke="var(--c-dark)" stroke-width="4"/><circle cx="22" cy="-15" r="4" fill="var(--c-dark)"/>
      <path d="M-42 -24 L46 -24 L38 -52 H-30 Z" fill="var(--c-dark)"/>
      <path d="M-40 -24 L46 -24 L44 -30 H-42 Z" fill="var(--c-accent2)" opacity=".85"/>
      <path d="M-40 -52 Q -20 -74 8 -52 Z" fill="var(--c-wood2)"/>
      <path d="M-41 -52 H9" stroke="var(--c-accent)" stroke-width="3"/>
      <path d="M46 -24 L84 -42" stroke="var(--c-wood2)" stroke-width="4" stroke-linecap="round"/>
      <path d="M68 -16 L70 0 M80 -18 L84 0 M104 -16 L106 0 M114 -16 L120 0" stroke="var(--c-dark)" stroke-width="4.6" stroke-linecap="round"/>
      <path d="M64 -26 C64 -44 76 -54 90 -54 C98 -52 102 -44 104 -34 L120 -38 L126 -28 L108 -24 C104 -18 96 -14 88 -16 C76 -18 66 -20 64 -26 Z" fill="var(--c-wood)"/>
      <path d="M100 -52 L104 -64 L112 -62 L108 -50 Z" fill="var(--c-wood)"/>
      <path d="M64 -28 C56 -34 54 -44 58 -52" fill="none" stroke="var(--c-dark)" stroke-width="4" stroke-linecap="round"/>
      <path d="M-16 -40 h18 v10 h-18 Z" fill="var(--c-light)" opacity=".75"/>
      <circle class="lamp" cx="-44" cy="-36" r="3.4"/>
    </g>
    ${person(420, 806, 0.86)}
    ${person(452, 806, 0.7, "var(--c-accent3)")}
    ${person(700, 806, 0.8, "var(--c-brick2)")}
    ${person(732, 806, 0.66, "var(--c-accent2)")}
    ${person(960, 806, 0.84)}
    ${person(992, 806, 0.7, "var(--c-stone)")}
    ${person(1276, 806, 0.8, "var(--c-accent)")}
    ${person(1408, 806, 0.72)}
  </g>
  <g id="l-city-snow" fill="var(--snow)">
    <rect x="-40" y="758" width="1680" height="10" rx="4" fill="url(#l-accum-grad)"/>
    ${nearSnow}
    <path d="M628 470 H728 L740 494 L716 486 L688 496 L660 486 L620 494 Z"/>
    <path d="M898 470 H998 L1006 494 L976 486 L948 496 L920 486 L886 494 Z"/>
    <path d="M786 280 C 792 262 800 248 808 236 C 816 248 824 262 830 280 C 820 270 814 266 808 266 C 800 266 794 272 786 280 Z"/>
    <rect x="750" y="342" width="116" height="6" rx="3"/>
    <path d="M563 518 L582 444 L601 518 L592 512 L582 498 L572 512 Z"/>
    <path d="M1015 518 L1034 444 L1053 518 L1044 512 L1034 498 L1024 512 Z"/>
    <path d="M570 666 Q 600 634 630 666 Q 614 658 600 660 Q 586 658 570 666 Z"/>
    <path d="M1060 678 L1087 662 L1114 678 L1104 682 L1087 672 L1072 682 Z"/>
    <path d="M520 672 H1116" stroke="var(--snow)" stroke-width="3.4" stroke-linecap="round" fill="none"/>
    <path d="M-40 812 Q 120 806 260 814 T 560 812 T 860 816 T 1180 812 T 1480 816 T 1640 810 V820 Q 1480 826 1180 822 T 860 826 T 560 822 T 260 824 T -40 822 Z" fill="var(--snow)" opacity=".55"/>
    <g fill="url(#l-accum-grad)" opacity=".92">
      <path d="M120 866 L150 852 L196 850 L228 862 L206 876 L150 880 Z"/>
      <path d="M742 888 L772 876 L812 878 L826 890 L790 900 L752 898 Z"/>
      <path d="M1168 842 L1196 830 L1242 832 L1262 846 L1230 856 L1186 854 Z"/>
      <path d="M1408 876 L1436 864 L1478 866 L1494 878 L1462 888 L1420 886 Z"/>
    </g>
    <g fill="none" stroke="var(--snow-shade)" stroke-width="2" opacity=".6"><path d="M138 860 L210 858 M762 882 L804 886 M1186 840 L1240 844 M1428 872 L1472 876"/></g>
    ${farSnow}
  </g>
<g id="l-city-front">
    <rect x="-40" y="806" width="1680" height="98" fill="var(--c-water2)"/>
    <rect x="-40" y="806" width="1680" height="46" fill="var(--c-water)" opacity=".82"/>
    <path d="M-40 809 H1640" stroke="var(--c-light)" stroke-width="2.4" opacity=".4"/>
    <path d="M-40 842 Q 180 836 380 843 T 780 842 T 1180 844 T 1640 840" fill="none" stroke="var(--c-water2)" stroke-width="2.6" opacity=".4"/>
    <path d="M-40 878 Q 260 872 520 879 T 1040 878 T 1640 876" fill="none" stroke="var(--c-water)" stroke-width="2.6" opacity=".45"/>
    <g fill="none" stroke="var(--water-shine)" stroke-width="2.6" stroke-linecap="round" opacity=".5">
      <path class="water-shimmer" style="--delay:-1s" d="M760 832 H832"/>
      <path class="water-shimmer" style="--delay:-2.8s" d="M900 854 H972"/>
      <path class="water-shimmer" style="--delay:-4.2s" d="M1060 828 H1132"/>
      <path class="water-shimmer" style="--delay:-1.8s" d="M1180 872 H1252"/>
      <path class="water-shimmer" style="--delay:-3.6s" d="M1400 836 H1480"/>
      <path class="water-shimmer" style="--delay:-5s" d="M1510 866 H1590"/>
      <path class="water-shimmer" style="--delay:-2.2s" d="M60 846 H132"/>
      <path class="water-shimmer" style="--delay:-3.2s" d="M220 884 H300"/>
    </g>
    <g transform="translate(440 864)">
      <g class="city-bob" style="--bob-dur:7s">
        <ellipse cx="0" cy="18" rx="140" ry="8" fill="var(--c-water2)" opacity=".55"/>
        <path d="M-128 -2 C-110 16 104 16 134 -2 L112 -14 H-110 Z" fill="var(--c-light)"/>
        <path d="M-128 -2 C-110 16 104 16 134 -2 L126 4 C102 16 -104 16 -122 4 Z" fill="var(--c-accent3)"/>
        <path d="M-110 -10 H112" stroke="var(--c-stone)" stroke-width="3" opacity=".8"/>
        <rect x="-98" y="-44" width="190" height="32" rx="4" fill="var(--c-light)"/>
        <rect x="-98" y="-26" width="190" height="6" fill="var(--c-accent2)"/>
        <g fill="var(--c-glass)">${Array.from({ length: 10 }, (_, i) => `<rect x="${n(-90 + i * 18.2)}" y="-39" width="14" height="15" rx="2"/>`).join("")}</g>
        <g class="win-lit">${Array.from({ length: 10 }, (_, i) => `<rect x="${n(-90 + i * 18.2)}" y="-39" width="14" height="15" rx="2"/>`).join("")}</g>
        <rect x="-76" y="-66" width="146" height="24" rx="4" fill="var(--c-light)"/>
        <rect x="-76" y="-66" width="146" height="4" fill="var(--c-stone)" opacity=".7"/>
        <g fill="var(--c-glass)">${Array.from({ length: 8 }, (_, i) => `<rect x="${n(-68 + i * 17.4)}" y="-61" width="13" height="12" rx="2"/>`).join("")}</g>
        <g class="win-lit">${Array.from({ length: 8 }, (_, i) => `<rect x="${n(-68 + i * 17.4)}" y="-61" width="13" height="12" rx="2"/>`).join("")}</g>
        <rect x="-70" y="-80" width="134" height="16" rx="3" fill="var(--c-stone)"/>
        <rect x="26" y="-102" width="22" height="24" rx="2" fill="var(--c-accent2)"/><rect x="26" y="-102" width="22" height="7" rx="2" fill="var(--c-dark)"/>
        <path d="M34 -102 V-114" stroke="var(--c-steel2)" stroke-width="2.6"/>
        <path d="M-122 6 q -26 6 -42 18 M-112 12 q -24 5 -38 14" fill="none" stroke="var(--c-light)" stroke-width="2.6" opacity=".5" stroke-linecap="round"/>
        <circle class="lamp" cx="112" cy="-17" r="3"/>
      </g>
    </g>
    ${sailboat(1010, 880, 0.56, { dur: 5.8 })}
    ${sailboat(1300, 864, 0.74, { flip: true, dur: 6.4 })}
    <ellipse id="l-lake-reflection" cx="0" cy="856" rx="62" ry="44" fill="url(#l-glow-reflection)"/>
  </g>
  `;
}

function liveOak(x, base, s) {
  return `<g transform="translate(${x} ${base}) scale(${s})"><ellipse cx="0" cy="3" rx="86" ry="10" fill="var(--c-dark)" opacity=".2"/><path d="M-16 0 C-12 -30 -18 -52 -30 -70 M14 0 C10 -32 18 -54 34 -72 M-2 -44 C-22 -58 -44 -64 -66 -68 M4 -50 C26 -62 50 -68 74 -72 M0 -64 C-6 -84 -10 -98 -16 -112 M2 -66 C14 -86 24 -98 34 -114" fill="none" stroke="var(--c-wood2)" stroke-width="11" stroke-linecap="round"/><g class="foliage-3"><ellipse cx="-58" cy="-86" rx="52" ry="26"/><ellipse cx="60" cy="-90" rx="56" ry="26"/><ellipse cx="0" cy="-118" rx="76" ry="34"/></g><g class="foliage-2"><ellipse cx="-30" cy="-100" rx="44" ry="22"/><ellipse cx="34" cy="-98" rx="46" ry="22"/><ellipse cx="6" cy="-128" rx="40" ry="20"/></g><g class="foliage-1"><ellipse cx="-10" cy="-132" rx="32" ry="15"/><ellipse cx="-52" cy="-94" rx="22" ry="11"/><ellipse cx="58" cy="-98" rx="24" ry="11"/></g><g fill="none" stroke="var(--c-far2)" stroke-width="3" stroke-linecap="round" opacity=".85"><path d="M-70 -72 q -4 22 2 38 M-40 -66 q -3 20 3 34 M-12 -70 q -2 18 3 30 M18 -68 q 2 20 6 34 M46 -68 q 4 20 2 36 M72 -74 q 2 18 -2 34 M-24 -86 q -4 16 0 28 M24 -88 q 2 16 -2 28"/></g></g>`;
}

function cornerHouse(x, base, w, fill, shutter, roofFill) {
  const fh = 64;
  const h = fh * 3;
  const top = base - h;
  const rail = (x1, x2, y, rh) => {
    let bars = "";
    for (let bx = x1 + 6; bx < x2 - 4; bx += 11) bars += `M${n(bx)} ${n(y)} v${rh} `;
    const rr = Math.max(2.6, rh * 0.17);
    let rings = "";
    for (let bx = x1 + 11; bx < x2 - 9; bx += 22) rings += `<circle cx="${n(bx)}" cy="${n(y + rh * 0.52)}" r="${n(rr)}" fill="none" stroke="var(--c-iron)" stroke-width="1.8"/>`;
    const mx = (x1 + x2) / 2;
    rings += `<path d="M${n(mx)} ${n(y + rh * 0.18)} L${n(mx + rr * 1.4)} ${n(y + rh * 0.55)} L${n(mx)} ${n(y + rh * 0.92)} L${n(mx - rr * 1.4)} ${n(y + rh * 0.55)} Z" fill="var(--c-iron)"/><circle cx="${n(x1 + 2)}" cy="${n(y - 2.6)}" r="3.4" fill="var(--c-iron2)"/><circle cx="${n(x2 - 2)}" cy="${n(y - 2.6)}" r="3.4" fill="var(--c-iron2)"/>`;
    return `<rect x="${n(x1)}" y="${n(y)}" width="${n(x2 - x1)}" height="3.6" fill="var(--c-iron)"/><rect x="${n(x1)}" y="${n(y + rh - 2.6)}" width="${n(x2 - x1)}" height="2.8" fill="var(--c-iron)"/><path d="${bars}" stroke="var(--c-iron)" stroke-width="2.2" fill="none" opacity=".92"/><path d="M${n(x1 + 5)} ${n(y + 5)} h${n(x2 - x1 - 10)}" stroke="var(--c-iron2)" stroke-width="2.4" stroke-dasharray="3 7" fill="none" opacity=".85"/>${rings}`;
  };
  let out = `<rect x="${n(x)}" y="${n(top)}" width="${n(w)}" height="${h}" fill="${fill}"/>`;
  out += `<rect x="${n(x + w * 0.84)}" y="${n(top)}" width="${n(w * 0.16)}" height="${h}" fill="var(--c-dark)" opacity=".14"/>`;
  out += `<rect x="${n(x - 6)}" y="${n(top - 10)}" width="${n(w + 12)}" height="14" rx="2" fill="var(--c-trim)"/>`;
  out += `<rect x="${n(x - 6)}" y="${n(top - 10)}" width="${n(w + 12)}" height="4" fill="var(--c-stone2)" opacity=".6"/>`;
  out += `<path d="M${n(x - 10)} ${n(top - 10)} L${n(x + 16)} ${n(top - 48)} H${n(x + w - 16)} L${n(x + w + 10)} ${n(top - 10)} Z" fill="${roofFill}"/>`;
  out += `<path d="M${n(x + w * 0.56)} ${n(top - 10)} L${n(x + w * 0.6)} ${n(top - 48)} H${n(x + w - 16)} L${n(x + w + 10)} ${n(top - 10)} Z" fill="var(--c-dark)" opacity=".18"/>`;
  out += `<path d="M${n(x - 10)} ${n(top - 10)} L${n(x + 16)} ${n(top - 48)}" fill="none" stroke="var(--c-light)" stroke-width="3" opacity=".3"/>`;
  for (let i = 0; i < 3; i += 1) {
    const dx = x + w * (0.26 + i * 0.24);
    const dy = top - 38;
    out += `<rect x="${n(dx - 15)}" y="${n(dy)}" width="30" height="26" fill="var(--c-trim)"/><path d="M${n(dx - 19)} ${n(dy + 1)} L${n(dx)} ${n(dy - 14)} L${n(dx + 19)} ${n(dy + 1)} Z" fill="${roofFill}"/><rect class="win-glass" x="${n(dx - 9)}" y="${n(dy + 6)}" width="18" height="16"/><rect class="win-lit" x="${n(dx - 9)}" y="${n(dy + 6)}" width="18" height="16"/>`;
  }
  out += `<rect x="${n(x + w * 0.14)}" y="${n(top - 72)}" width="18" height="42" fill="var(--c-stone2)"/><rect x="${n(x + w * 0.14 - 3)}" y="${n(top - 78)}" width="24" height="7" fill="var(--c-stone)"/>`;
  out += `<rect x="${n(x + w * 0.82)}" y="${n(top - 70)}" width="16" height="40" fill="var(--c-stone2)"/><rect x="${n(x + w * 0.82 - 3)}" y="${n(top - 76)}" width="22" height="7" fill="var(--c-stone)"/>`;
  for (let f = 1; f <= 2; f += 1) {
    const fy = base - (f + 1) * fh;
    const cols = Math.max(2, Math.floor(w / 72));
    const cell = w / cols;
    for (let c = 0; c < cols; c += 1) {
      const wx = x + c * cell + cell * 0.5 - 17;
      for (let k = 0; k < 2; k += 1) {
        const wxx = wx + k * 22;
        out += `<rect x="${n(wxx - 3)}" y="${n(fy + 12)}" width="20" height="42" rx="9 9 0 0" fill="var(--c-trim)"/><rect class="win-glass" x="${n(wxx)}" y="${n(fy + 15)}" width="14" height="37" rx="7 7 0 0"/><rect class="win-lit" x="${n(wxx)}" y="${n(fy + 15)}" width="14" height="37" rx="7 7 0 0"/><path d="M${n(wxx + 7)} ${n(fy + 15)} v37 M${n(wxx)} ${n(fy + 32)} h14" stroke="var(--c-trim)" stroke-width="1.8"/>`;
      }
      out += `<rect x="${n(wx - 10)}" y="${n(fy + 14)}" width="7" height="38" fill="${shutter}"/><rect x="${n(wx + 45)}" y="${n(fy + 14)}" width="7" height="38" fill="${shutter}"/>`;
    }
    const gy = fy + fh - 10;
    out += `<rect x="${n(x - 20)}" y="${n(gy)}" width="${n(w + 40)}" height="7" rx="2" fill="var(--c-gallery)"/>`;
    out += `<rect x="${n(x - 20)}" y="${n(gy + 7)}" width="${n(w + 40)}" height="4" fill="var(--c-dark)" opacity=".22"/>`;
    out += rail(x - 18, x + w + 18, gy - 30, 30);
    out += `<path d="M${n(x - 16)} ${n(gy + 7)} v12 M${n(x + w * 0.25)} ${n(gy + 7)} v10 M${n(x + w * 0.5)} ${n(gy + 7)} v10 M${n(x + w * 0.75)} ${n(gy + 7)} v10 M${n(x + w + 16)} ${n(gy + 7)} v12" stroke="var(--c-iron)" stroke-width="3"/>`;
    for (let i = 0; i < 6; i += 1) {
      const fx = x - 8 + i * ((w + 16) / 5);
      const fy2 = gy - 34;
      out += `<g fill="var(--c-green)"><circle cx="${n(fx - 6)}" cy="${n(fy2)}" r="7"/><circle cx="${n(fx)}" cy="${n(fy2 - 6)}" r="8"/><circle cx="${n(fx + 7)}" cy="${n(fy2)}" r="6.5"/></g><g fill="var(--c-green2)"><circle cx="${n(fx - 2)}" cy="${n(fy2 - 2)}" r="4"/><circle cx="${n(fx + 4)}" cy="${n(fy2 + 1)}" r="3.6"/></g>`;
    }
    for (const lx of [x + w * 0.2, x + w * 0.5, x + w * 0.8]) out += `<path d="M${n(lx)} ${n(gy + 7)} v8" stroke="var(--c-iron)" stroke-width="2"/><circle class="lamp" cx="${n(lx)}" cy="${n(gy + 18)}" r="4"/>`;
  }
  const arcCount = Math.max(3, Math.floor(w / 44));
  out += arcade(x + 8, base - 56, w - 16, 56, arcCount, "var(--c-iron)", 0.66);
  out += `<g class="lights-layer" fill="var(--window-glow)">${arcade(x + 8, base - 56, w - 16, 56, arcCount, "var(--window-glow)", 0.66)}</g>`;
  const ax = x + w * 0.1;
  const aw = w * 0.46;
  let stripes = "";
  for (let i = 0; i < 8; i += 1) stripes += `<path d="M${n(ax + (i * aw) / 8)} ${n(base - 50)} L${n(ax + 6 + (i * aw) / 8)} ${n(base - 66)} H${n(ax + 6 + ((i + 1) * aw) / 8)} L${n(ax + ((i + 1) * aw) / 8)} ${n(base - 50)} Z" fill="${i % 2 === 0 ? shutter : "var(--c-trim)"}"/>`;
  out += stripes + `<path d="M${n(ax)} ${n(base - 50)} H${n(ax + aw)}" stroke="var(--c-dark)" stroke-width="2.4" opacity=".4"/>`;
  out += `<rect x="${n(x + w * 0.68)}" y="${n(base - 52)}" width="34" height="52" rx="3" fill="var(--c-wood2)"/><rect class="win-lit" x="${n(x + w * 0.68 + 5)}" y="${n(base - 46)}" width="24" height="26" rx="2"/>`;
  out += `<path d="M${n(x + w - 34)} ${n(base - 62)} h-30" stroke="var(--c-iron)" stroke-width="3"/><rect x="${n(x + w - 62)}" y="${n(base - 60)}" width="26" height="18" rx="2" fill="var(--c-accent2)"/><circle class="lamp" cx="${n(x + w - 49)}" cy="${n(base - 46)}" r="3"/>`;
  return out;
}

function newOrleansArt() {
  const random = rng(1886);
  const paints = ["var(--c-h1)", "var(--c-h2)", "var(--c-h3)", "var(--c-h4)", "var(--c-h5)", "var(--c-h6)"];
  const ironRail = (x1, x2, y, rh) => {
    let bars = "";
    for (let bx = x1 + 5; bx < x2 - 3; bx += 10) bars += `M${n(bx)} ${n(y)} v${rh} `;
    const rr = Math.max(2.2, rh * 0.17);
    let rings = "";
    for (let bx = x1 + 10; bx < x2 - 8; bx += 20) rings += `<circle cx="${n(bx)}" cy="${n(y + rh * 0.52)}" r="${n(rr)}" fill="none" stroke="var(--c-iron)" stroke-width="1.7"/>`;
    const mx = (x1 + x2) / 2;
    rings += `<path d="M${n(mx)} ${n(y + rh * 0.2)} L${n(mx + rr * 1.3)} ${n(y + rh * 0.55)} L${n(mx)} ${n(y + rh * 0.9)} L${n(mx - rr * 1.3)} ${n(y + rh * 0.55)} Z" fill="var(--c-iron)"/><circle cx="${n(x1 + 2)}" cy="${n(y - 2.4)}" r="3.2" fill="var(--c-iron2)"/><circle cx="${n(x2 - 2)}" cy="${n(y - 2.4)}" r="3.2" fill="var(--c-iron2)"/>`;
    return `<rect x="${n(x1)}" y="${n(y)}" width="${n(x2 - x1)}" height="3.2" fill="var(--c-iron)"/><rect x="${n(x1)}" y="${n(y + rh - 2.4)}" width="${n(x2 - x1)}" height="2.6" fill="var(--c-iron)"/><path d="${bars}" stroke="var(--c-iron)" stroke-width="2" opacity=".9" fill="none"/><path d="M${n(x1 + 6)} ${n(y + 2)} h${n(x2 - x1 - 12)}" stroke="var(--c-iron2)" stroke-width="2" stroke-dasharray="4 6" opacity=".8" fill="none"/>${rings}`;
  };
  const creoleHouse = (x, base, w, floors, fill, seed, o = {}) => {
    const fh = 52;
    const h = floors * fh;
    const top = base - h;
    const roofFill = o.roof ?? "var(--c-roof)";
    let out = `<rect x="${x}" y="${top}" width="${w}" height="${h}" fill="${fill}"/>`;
    out += `<rect x="${x + w * 0.84}" y="${top}" width="${w * 0.16}" height="${h}" fill="var(--c-dark)" opacity=".14"/>`;
    out += `<rect x="${x - 4}" y="${top - 6}" width="${w + 8}" height="10" rx="2" fill="var(--c-trim)"/>`;
    out += `<rect x="${x - 4}" y="${top - 6}" width="${w + 8}" height="3" fill="var(--c-stone2)" opacity=".55"/>`;
    out += `<path d="M${x - 3} ${top - 6} L${x + 10} ${top - 28} H${x + w - 10} L${x + w + 3} ${top - 6} Z" fill="${roofFill}"/>`;
    out += `<path d="M${x + w * 0.56} ${top - 6} L${x + w * 0.6} ${top - 28} H${x + w - 10} L${x + w + 3} ${top - 6} Z" fill="var(--c-dark)" opacity=".16"/>`;
    out += `<rect x="${x + w * 0.68}" y="${top - 36}" width="11" height="28" fill="var(--c-stone2)"/><rect x="${x + w * 0.68 - 2}" y="${top - 40}" width="15" height="5" fill="var(--c-stone)"/>`;
    const count = Math.max(2, Math.floor(w / 34));
    out += arcade(x + 5, base - 46, w - 10, 44, count, "var(--c-dark)", 0.62);
    out += `<g class="lights-layer" fill="var(--window-glow)">${arcade(x + 5, base - 46, w - 10, 44, count, "var(--window-glow)", 0.62)}</g>`;
    for (let f = 1; f < floors; f += 1) {
      const fy = base - (f + 1) * fh;
      const gy = fy + fh - 8;
      const cols = Math.max(2, Math.floor(w / 36));
      const cell = w / cols;
      for (let c = 0; c < cols; c += 1) {
        const ww = Math.min(15, cell * 0.42);
        const wx = x + c * cell + (cell - ww) / 2;
        out += `<rect x="${n(wx - 2.6)}" y="${n(fy + 16)}" width="${n(ww + 5.2)}" height="30" rx="7 7 0 0" fill="var(--c-trim)"/><rect class="win-glass" x="${n(wx)}" y="${n(fy + 18.6)}" width="${n(ww)}" height="25.4" rx="5.6 5.6 0 0"/><rect class="win-lit" x="${n(wx)}" y="${n(fy + 18.6)}" width="${n(ww)}" height="25.4" rx="5.6 5.6 0 0"/>`;
        out += `<rect x="${n(wx - 7.5)}" y="${n(fy + 18)}" width="4.6" height="26" fill="var(--c-shutter)"/><rect x="${n(wx + ww + 2.9)}" y="${n(fy + 18)}" width="4.6" height="26" fill="var(--c-shutter)"/>`;
      }
      out += `<rect x="${x - 9}" y="${gy}" width="${w + 18}" height="5.6" rx="1.5" fill="var(--c-gallery)"/>`;
      out += `<rect x="${x - 9}" y="${gy + 5.6}" width="${w + 18}" height="3.2" fill="var(--c-dark)" opacity=".22"/>`;
      out += ironRail(x - 8, x + w + 8, gy - 24, 24);
      out += `<g fill="var(--c-green)"><circle cx="${x + w * 0.24}" cy="${gy - 26}" r="5.5"/><circle cx="${x + w * 0.78}" cy="${gy - 26}" r="5.5"/></g><g fill="var(--c-green2)"><circle cx="${x + w * 0.26}" cy="${gy - 24}" r="3.2"/><circle cx="${x + w * 0.8}" cy="${gy - 24}" r="3.2"/></g>`;
      out += `<path d="M${x + w * 0.5} ${gy + 9} v7" stroke="var(--c-iron)" stroke-width="2"/><circle class="lamp" cx="${x + w * 0.5}" cy="${gy + 19}" r="3.2"/>`;
    }
    return out;
  };
  let farLeft = "";
  let leftX = 10;
  let li = 0;
  while (leftX < 486) {
    const w = Math.min(86 + random() * 38, 492 - leftX);
    const floors = 2 + Math.floor(random() * 2);
    farLeft += creoleHouse(leftX, 746, w, floors, paints[Math.floor(random() * paints.length)], 900 + li, { roof: li % 2 === 0 ? "var(--c-roof)" : "var(--c-roof2)" });
    leftX += w + 3;
    li += 1;
  }
  let farRight = "";
  let rightX = 1078;
  let ri = 0;
  while (rightX < 1600) {
    const w = Math.min(88 + random() * 38, 1614 - rightX);
    const floors = 2 + Math.floor(random() * 2);
    farRight += creoleHouse(rightX, 746, w, floors, paints[Math.floor(random() * paints.length)], 940 + ri, { roof: ri % 2 === 0 ? "var(--c-roof2)" : "var(--c-roof)" });
    rightX += w + 3;
    ri += 1;
  }
  const spanish = (x, w, fill, roofFill) => {
    let out = `<rect x="${x}" y="612" width="${w}" height="134" fill="${fill}"/>`;
    out += `<rect x="${x + w * 0.86}" y="612" width="${w * 0.14}" height="134" fill="var(--c-dark)" opacity=".12"/>`;
    out += `<rect x="${x}" y="612" width="${w}" height="5" fill="var(--c-light)" opacity=".6"/>`;
    out += `<path d="M${x - 6} 614 L${x + 10} 578 H${x + w - 10} L${x + w + 6} 614 Z" fill="${roofFill}"/>`;
    out += `<path d="M${x + w * 0.55} 614 L${x + w * 0.58} 578 H${x + w - 10} L${x + w + 6} 614 Z" fill="var(--c-dark)" opacity=".16"/>`;
    for (const t of [0.2, 0.5, 0.8]) {
      const dx = x + w * t;
      out += `<rect x="${dx - 11}" y="590" width="22" height="20" fill="var(--c-trim)"/><path d="M${dx - 14} 591 L${dx} 578 L${dx + 14} 591 Z" fill="${roofFill}"/><rect class="win-glass" x="${dx - 6}" y="595" width="12" height="12"/><rect class="win-lit" x="${dx - 6}" y="595" width="12" height="12"/>`;
    }
    out += arcade(x + 8, 624, w - 16, 44, 6, "var(--c-dark)", 0.6);
    out += `<rect x="${x - 3}" y="668" width="${w + 6}" height="6" rx="1.5" fill="var(--c-gallery)"/>`;
    out += `<rect x="${x - 3}" y="674" width="${w + 6}" height="3" fill="var(--c-dark)" opacity=".22"/>`;
    out += ironRail(x - 2, x + w + 2, 646, 22);
    out += arcade(x + 8, 682, w - 16, 54, 6, "var(--c-iron)", 0.6);
    out += `<g class="lights-layer" fill="var(--window-glow)">${arcade(x + 8, 682, w - 16, 54, 6, "var(--window-glow)", 0.6)}</g>`;
    out += `<rect x="${x - 3}" y="612" width="${w + 6}" height="5" fill="var(--c-stone2)" opacity=".6"/>`;
    return out;
  };
  const deckWin = (x, y, count, w, h, step) => Array.from({ length: count }, (_, i) => `<rect x="${n(x + i * step)}" y="${y}" width="${w}" height="${h}" rx="2"/>`).join("");
  const rail = (x1, x2, y, h, step = 9) => {
    let bars = "";
    for (let bx = x1; bx <= x2; bx += step) bars += `M${n(bx)} ${n(y)} v${h} `;
    return `<path d="${bars} M${n(x1)} ${n(y)} H${n(x2)} M${n(x1)} ${n(y + h)} H${n(x2)}" stroke="var(--c-iron)" stroke-width="1.8" fill="none" opacity=".9"/>`;
  };
  const win1 = deckWin(-110, -38, 11, 17, 18, 21);
  const win2 = deckWin(-90, -64, 9, 16, 15, 21);
  const win3 = deckWin(-54, -88, 6, 14, 14, 19);
  let boatMist = "";
  for (let i = 0; i < 5; i += 1) boatMist += `<circle cx="${-52 - i * 20}" cy="${-156 - i * 10}" r="${12 + i * 5}" fill="var(--c-light)" opacity="${n(0.34 - i * 0.05)}"/>`;
  return `
<g id="l-city-back">
    <rect x="-40" y="520" width="1680" height="240" fill="var(--c-far2)" opacity=".3"/>
    ${hill([[-40, 606], [160, 588], [380, 600], [600, 584], [840, 602], [1080, 586], [1320, 598], [1660, 588]], 750, "var(--c-far)")}
    ${hill([[-40, 636], [220, 620], [460, 632], [700, 618], [960, 634], [1220, 622], [1460, 632], [1660, 624]], 760, "var(--c-far2)", { opacity: 0.8 })}
    <g opacity=".9">
      <rect x="1130" y="560" width="510" height="8" fill="var(--c-far)"/>
      <path d="M1180 568 v44 M1330 568 v48 M1480 568 v48 M1610 568 v44 M1240 560 v-18 M1390 560 v-22 M1540 560 v-18" stroke="var(--c-far)" stroke-width="7" opacity=".8"/>
      <g fill="none" stroke="var(--c-far2)" stroke-width="2" opacity=".8"><path d="M1240 542 L1120 560 M1240 542 L1360 560 M1390 538 L1240 560 M1390 538 L1560 560 M1540 542 L1400 560 M1540 542 L1660 560"/></g>
    </g>
    ${liveOak(120, 700, 1.24)}
    ${liveOak(330, 710, 0.76)}
    ${liveOak(1486, 702, 1.16)}
    ${liveOak(1296, 712, 0.7)}
    ${birdsFlock(620, 300, 1)}
    ${birdsFlock(1230, 250, 0.8)}
  </g>
  <g id="l-city-far">
    <ellipse class="lamp-glow" cx="787" cy="560" rx="220" ry="170"/>
    ${farLeft}
    ${farRight}
    ${spanish(505, 166, "var(--c-stone)", "var(--c-slate)")}
    ${spanish(903, 166, "var(--c-stone)", "var(--c-slate)")}
    <g transform="translate(787 746) scale(1.07) translate(-787 -746)">
      <rect x="692" y="404" width="58" height="342" fill="var(--c-trim)"/>
      <rect x="692" y="404" width="12" height="342" fill="var(--c-light)" opacity=".55"/>
      <rect x="736" y="404" width="14" height="342" fill="var(--c-dark)" opacity=".12"/>
      <rect x="824" y="404" width="58" height="342" fill="var(--c-trim)"/>
      <rect x="824" y="404" width="12" height="342" fill="var(--c-light)" opacity=".55"/>
      <rect x="868" y="404" width="14" height="342" fill="var(--c-dark)" opacity=".12"/>
      <rect x="686" y="398" width="70" height="9" rx="2" fill="var(--c-trim)"/>
      <rect x="818" y="398" width="70" height="9" rx="2" fill="var(--c-trim)"/>
      <rect x="686" y="398" width="70" height="3" fill="var(--c-stone2)" opacity=".6"/>
      <rect x="818" y="398" width="70" height="3" fill="var(--c-stone2)" opacity=".6"/>
      <path d="M686 406 L721 312 L756 406 Z" fill="var(--c-slate)"/>
      <path d="M818 406 L853 312 L888 406 Z" fill="var(--c-slate)"/>
      <path d="M721 312 L756 406 H738 Z" fill="var(--c-dark)" opacity=".24"/>
      <path d="M853 312 L888 406 H870 Z" fill="var(--c-dark)" opacity=".24"/>
      <path d="M721 314 L698 400 M853 314 L830 400" fill="none" stroke="var(--c-light)" stroke-width="2.4" opacity=".3"/>
      <path d="M721 312 V284 M710 294 H732 M853 312 V284 M842 294 H864" stroke="var(--c-accent2)" stroke-width="3.4" stroke-linecap="round"/>
      <rect x="700" y="500" width="42" height="6" rx="2" fill="var(--c-stone2)"/>
      <rect x="832" y="500" width="42" height="6" rx="2" fill="var(--c-stone2)"/>
      <rect x="700" y="590" width="42" height="6" rx="2" fill="var(--c-stone2)"/>
      <rect x="832" y="590" width="42" height="6" rx="2" fill="var(--c-stone2)"/>
      <g fill="var(--c-dark)" opacity=".6"><path d="M702 478 V440 Q711 426 720 440 V478 Z M726 478 V440 Q735 426 744 440 V478 Z M834 478 V440 Q843 426 852 440 V478 Z M858 478 V440 Q867 426 876 440 V478 Z"/></g>
      <g class="lights-layer" fill="var(--window-glow)"><path d="M702 478 V440 Q711 426 720 440 V478 Z M726 478 V440 Q735 426 744 440 V478 Z M834 478 V440 Q843 426 852 440 V478 Z M858 478 V440 Q867 426 876 440 V478 Z"/></g>
      <g fill="var(--c-glass)"><path d="M702 566 V530 Q711 516 720 530 V566 Z M726 566 V530 Q735 516 744 530 V566 Z M834 566 V530 Q843 516 852 530 V566 Z M858 566 V530 Q867 516 876 530 V566 Z"/></g>
      <g class="win-lit"><path d="M702 566 V530 Q711 516 720 530 V566 Z M726 566 V530 Q735 516 744 530 V566 Z M834 566 V530 Q843 516 852 530 V566 Z M858 566 V530 Q867 516 876 530 V566 Z"/></g>
      <rect x="752" y="330" width="70" height="416" fill="var(--c-trim)"/>
      <rect x="752" y="330" width="12" height="416" fill="var(--c-light)" opacity=".55"/>
      <rect x="808" y="330" width="14" height="416" fill="var(--c-dark)" opacity=".12"/>
      <rect x="746" y="324" width="82" height="10" rx="2" fill="var(--c-trim)"/>
      <rect x="746" y="324" width="82" height="3" fill="var(--c-stone2)" opacity=".6"/>
      <path d="M746 332 L787 226 L828 332 Z" fill="var(--c-slate)"/>
      <path d="M787 226 L746 332 H768 Z" fill="var(--c-light)" opacity=".24"/>
      <path d="M787 226 L828 332 H806 Z" fill="var(--c-dark)" opacity=".24"/>
      <path d="M787 230 L760 330 M787 230 L814 330" fill="none" stroke="var(--c-dark)" stroke-width="2" opacity=".25"/>
      <path d="M787 226 V196 M776 206 H798" stroke="var(--c-accent2)" stroke-width="3.6" stroke-linecap="round"/>
      <rect x="752" y="396" width="70" height="6" rx="2" fill="var(--c-stone2)"/>
      <rect x="752" y="500" width="70" height="6" rx="2" fill="var(--c-stone2)"/>
      <g fill="var(--c-dark)" opacity=".6"><path d="M762 480 V440 Q768 428 774 440 V480 Z M780 480 V438 Q787 424 794 438 V480 Z M798 480 V440 Q804 428 810 440 V480 Z"/></g>
      <g class="lights-layer" fill="var(--window-glow)"><path d="M762 480 V440 Q768 428 774 440 V480 Z M780 480 V438 Q787 424 794 438 V480 Z M798 480 V440 Q804 428 810 440 V480 Z"/></g>
      <rect x="738" y="506" width="98" height="240" fill="var(--c-trim)"/>
      <rect x="738" y="506" width="16" height="240" fill="var(--c-light)" opacity=".5"/>
      <rect x="820" y="506" width="16" height="240" fill="var(--c-dark)" opacity=".14"/>
      <path d="M730 508 L787 470 L844 508 Z" fill="var(--c-trim)"/>
      <path d="M742 504 L787 478 L832 504 Z" fill="var(--c-stone2)" opacity=".45"/>
      <rect x="728" y="504" width="118" height="10" rx="2" fill="var(--c-trim)"/>
      <rect x="728" y="504" width="118" height="3" fill="var(--c-stone2)" opacity=".65"/>
      <circle cx="787" cy="530" r="15" fill="var(--c-glass)" stroke="var(--c-stone2)" stroke-width="4"/>
      <circle class="win-lit" cx="787" cy="530" r="15"/>
      <path d="M787 517 V543 M774 530 H800 M778 521 L796 539 M796 521 L778 539" stroke="var(--c-trim)" stroke-width="2"/>
      <rect x="742" y="556" width="7" height="156" fill="var(--c-stone2)"/><rect x="760" y="556" width="7" height="156" fill="var(--c-stone2)"/><rect x="807" y="556" width="7" height="156" fill="var(--c-stone2)"/><rect x="825" y="556" width="7" height="156" fill="var(--c-stone2)"/>
      <g fill="var(--c-glass)"><path d="M748 662 V624 Q752 612 756 624 V662 Z M818 662 V624 Q822 612 826 624 V662 Z"/></g>
      <g class="win-lit"><path d="M748 662 V624 Q752 612 756 624 V662 Z M818 662 V624 Q822 612 826 624 V662 Z"/></g>
      <path d="M770 746 V692 Q787 668 804 692 V746 Z" fill="var(--c-stone2)"/>
      <path d="M774 746 V694 Q787 676 800 694 V746 Z" fill="var(--c-wood2)"/>
      <path d="M774 746 V694 Q787 676 800 694 V746 Z" fill="none" stroke="var(--c-accent2)" stroke-width="2.4" opacity=".7"/>
      <path d="M787 680 V746" stroke="var(--c-dark)" stroke-width="2" opacity=".5"/>
      <g class="lights-layer" fill="var(--window-glow)"><path d="M776 744 V696 Q787 680 798 696 V744 Z" opacity=".75"/></g>
      <rect x="730" y="668" width="114" height="7" rx="2" fill="var(--c-trim)"/>
      <rect x="730" y="668" width="114" height="3" fill="var(--c-stone2)" opacity=".6"/>
      <rect x="730" y="704" width="114" height="6" rx="2" fill="var(--c-trim)"/>
      <rect x="730" y="704" width="114" height="2.4" fill="var(--c-stone2)" opacity=".6"/>
    </g>
  </g>
  <g id="l-city-mid">
    ${cornerHouse(-34, 744, 236, "var(--c-h6)", "var(--c-shutter)", "var(--c-roof2)")}
    ${cornerHouse(1396, 744, 236, "var(--c-h3)", "var(--c-shutter)", "var(--c-roof)")}
    ${festoon(204, 612, 1396, 602, 44, 24, "var(--c-accent2)")}
    ${festoon(204, 652, 1396, 644, 34, 18, "var(--c-accent3)")}
    ${roundTree(262, 760, 0.72)}
    ${palm(322, 760, 0.58, { flip: true })}
    ${palm(1284, 760, 0.62)}
    ${roundTree(1350, 760, 0.74)}
  </g>
  <g id="l-city-near">
    <rect x="-40" y="742" width="1680" height="14" fill="var(--c-ground)"/>
    <rect x="-40" y="742" width="1680" height="3" fill="var(--c-light)" opacity=".5"/>
    <g stroke="var(--c-ground2)" stroke-width="2" opacity=".4" fill="none"><path d="M40 742 v14 M130 742 v14 M220 742 v14 M310 742 v14 M400 742 v14 M490 742 v14 M580 742 v14 M670 742 v14 M760 742 v14 M850 742 v14 M940 742 v14 M1030 742 v14 M1120 742 v14 M1210 742 v14 M1300 742 v14 M1390 742 v14 M1480 742 v14 M1570 742 v14"/></g>
    <g>
      ${Array.from({ length: 46 }, (_, i) => `<path d="M${518 + i * 12} 724 v20" stroke="var(--c-iron)" stroke-width="2.4" fill="none"/>`).join("")}
      <rect x="510" y="720" width="558" height="3.4" fill="var(--c-iron)"/>
      <rect x="510" y="740" width="558" height="3" fill="var(--c-iron)"/>
      ${Array.from({ length: 46 }, (_, i) => `<circle cx="${518 + i * 12}" cy="719" r="2.4" fill="var(--c-iron)"/>`).join("")}
      <rect x="756" y="708" width="16" height="36" rx="2" fill="var(--c-stone)"/><rect x="752" y="702" width="24" height="8" rx="2" fill="var(--c-stone2)"/>
      <rect x="806" y="708" width="16" height="36" rx="2" fill="var(--c-stone)"/><rect x="802" y="702" width="24" height="8" rx="2" fill="var(--c-stone2)"/>
      <path d="M772 726 Q 789 712 806 726" fill="none" stroke="var(--c-iron)" stroke-width="3"/>
    </g>
    ${palm(548, 754, 0.5, { flip: true })}
    ${palm(1028, 754, 0.52)}
    <rect x="-40" y="756" width="1680" height="56" fill="var(--c-street)"/>
    <rect x="-40" y="756" width="1680" height="4" fill="var(--c-stone2)" opacity=".45"/>
    <rect x="-40" y="806" width="1680" height="6" fill="var(--c-stone2)"/>
    <rect x="-40" y="806" width="1680" height="2.4" fill="var(--c-light)" opacity=".4"/>
    <g fill="none" stroke="var(--c-stone2)" stroke-width="2.6" opacity=".85"><path d="M-40 772 H1640 M-40 778 H1640 M-40 794 H1640 M-40 800 H1640"/></g>
    <g fill="none" stroke="var(--c-iron)" stroke-width="2" opacity=".28"><path d="M-40 775 H1640 M-40 797 H1640"/></g>
    ${puddles([[250, 786, 36, 5], [742, 788, 44, 5.6], [1186, 784, 34, 4.6], [1478, 792, 40, 5.2]])}
    <g transform="translate(430 792)">
      <ellipse cx="0" cy="11" rx="148" ry="7" fill="var(--c-dark)" opacity=".28"/>
      <rect x="-136" y="-46" width="272" height="46" rx="8" fill="var(--c-accent)"/>
      <rect x="-136" y="-46" width="272" height="9" rx="4" fill="var(--c-gallery)" opacity=".35"/>
      <rect x="-128" y="-54" width="256" height="11" rx="5" fill="var(--c-roof)"/>
      <rect x="-124" y="-63" width="248" height="10" rx="5" fill="var(--c-roof2)"/>
      <rect x="-128" y="-54" width="256" height="3" rx="1.5" fill="var(--c-light)" opacity=".3"/>
      <g fill="var(--c-glass)">${Array.from({ length: 9 }, (_, i) => (i === 4 ? "" : `<rect x="${-122 + i * 27}" y="-40" width="21" height="21" rx="3"/>`)).join("")}</g>
      <g class="win-lit">${Array.from({ length: 9 }, (_, i) => (i === 4 ? "" : `<rect x="${-122 + i * 27}" y="-40" width="21" height="21" rx="3"/>`)).join("")}</g>
      <rect x="-13" y="-45" width="26" height="43" rx="2" fill="var(--c-wood2)"/>
      <rect class="win-glass" x="-8" y="-41" width="16" height="18" rx="2"/><rect class="win-lit" x="-8" y="-41" width="16" height="18" rx="2"/>
      <rect x="-136" y="-22" width="272" height="5" fill="var(--c-accent2)"/>
      <rect x="-136" y="-4" width="272" height="5" rx="2" fill="var(--c-dark)"/>
      <rect x="-132" y="0" width="14" height="7" rx="2" fill="var(--c-iron)"/><rect x="118" y="0" width="14" height="7" rx="2" fill="var(--c-iron)"/>
      <circle cx="-88" cy="4" r="11" fill="var(--c-dark)"/><circle cx="-88" cy="4" r="4.4" fill="var(--c-stone2)"/>
      <circle cx="88" cy="4" r="11" fill="var(--c-dark)"/><circle cx="88" cy="4" r="4.4" fill="var(--c-stone2)"/>
      <path d="M0 -63 V-86 L30 -96" stroke="var(--c-iron)" stroke-width="2.6" fill="none" stroke-linecap="round"/>
      <circle class="lamp" cx="-136" cy="-24" r="3.4"/><circle class="lamp" cx="136" cy="-24" r="3.4"/>
      <circle class="lamp" cx="0" cy="-29" r="3.2"/>
    </g>
    ${lampPost(356, 806, 0.95, { side: 1 })}
    ${lampPost(520, 806, 0.9, { side: -1 })}
    ${lampPost(700, 806, 0.88, { side: 1 })}
    ${lampPost(1128, 806, 0.95, { side: 1 })}
    ${lampPost(1318, 806, 0.9, { side: -1 })}
    <g>
      <rect x="890" y="676" width="4" height="130" fill="var(--c-iron)"/>
      <circle cx="892" cy="672" r="4.4" fill="var(--c-brass)"/>
      <path d="M894 684 H934 V744 L914 736 L894 744 Z" fill="var(--c-accent2)"/>
      <path d="M894 684 H934" stroke="var(--c-brass)" stroke-width="3"/>
      <circle cx="914" cy="710" r="9" fill="var(--c-accent3)"/><path d="M914 701 l2.6 5.4 l5.8 0.6 l-4.2 3.8 l1.3 5.6 l-5.5 -3 l-5.5 3 l1.3 -5.6 l-4.2 -3.8 l5.8 -0.6 Z" fill="var(--c-trim)"/>
      <circle class="lamp" cx="892" cy="680" r="4"/>
    </g>
    <g>
      <rect x="1006" y="688" width="4" height="118" fill="var(--c-iron)"/>
      <circle cx="1008" cy="684" r="4.4" fill="var(--c-brass)"/>
      <path d="M1010 696 H1050 V756 L1030 748 L1010 756 Z" fill="var(--c-accent3)"/>
      <path d="M1010 696 H1050" stroke="var(--c-brass)" stroke-width="3"/>
      <circle cx="1030" cy="722" r="9" fill="var(--c-h1)"/><circle cx="1030" cy="722" r="3.6" fill="var(--c-accent2)"/>
    </g>
    <g transform="translate(604 806)"><rect x="-2" y="-86" width="4" height="86" fill="var(--c-iron)"/><path d="M2 -82 H34 V-44 L18 -50 L2 -44 Z" fill="var(--c-h3)"/><circle cx="18" cy="-64" r="6" fill="var(--c-trim)"/><circle class="lamp" cx="0" cy="-90" r="4.4"/><ellipse class="lamp-glow" cx="0" cy="-90" rx="26" ry="22"/></g>
    ${bench(660, 810, 0.9, "var(--c-iron)")}
    ${planter(226, 810, 0.8, "var(--c-wood2)", "var(--c-h2)")}
    ${planter(1230, 810, 0.82, "var(--c-wood2)", "var(--c-accent2)")}
    ${bike(1150, 810, 0.9, "var(--c-accent)")}
    <g>
      ${person(766, 808, 0.82, "var(--c-accent2)")}
      <path d="M776 784 L800 776" stroke="var(--c-brass)" stroke-width="3.4" stroke-linecap="round"/><circle cx="803" cy="775" r="4" fill="var(--c-brass)"/>
      ${person(804, 808, 0.8, "var(--c-accent3)")}
      <path d="M810 782 q 8 10 2 20 l-6 2" fill="none" stroke="var(--c-brass)" stroke-width="3.2" stroke-linecap="round"/>
      ${person(846, 806, 0.84, "var(--c-h2)")}
      <ellipse cx="830" cy="784" rx="12" ry="17" fill="var(--c-wood2)"/><ellipse cx="830" cy="786" rx="6" ry="9" fill="var(--c-wood)"/><path d="M832 768 V740" stroke="var(--c-wood2)" stroke-width="2.6"/><circle cx="832" cy="738" r="3" fill="var(--c-wood2)"/>
      <path d="M776 760 V740 l8 -3 v16 M806 748 v-16 l7 -2 v14" fill="none" stroke="var(--c-dark)" stroke-width="2" opacity=".55"/><circle cx="774" cy="760" r="3.2" fill="var(--c-dark)" opacity=".55"/><circle cx="812" cy="744" r="3" fill="var(--c-dark)" opacity=".55"/>
      <rect x="748" y="800" width="22" height="12" rx="3" fill="var(--c-wood2)"/><rect x="748" y="800" width="22" height="4" rx="2" fill="var(--c-brass)"/>
    </g>
    ${person(282, 808, 0.86)}
    ${person(314, 808, 0.72, "var(--c-accent3)")}
    ${person(702, 804, 0.8)}
    ${person(736, 804, 0.68, "var(--c-h2)")}
    ${person(908, 808, 0.84, "var(--c-trim)")}
    ${person(940, 808, 0.7)}
    ${person(1002, 808, 0.8, "var(--c-h4)")}
    ${person(1036, 808, 0.66, "var(--c-accent2)")}
    ${person(1236, 808, 0.8)}
    ${person(1268, 808, 0.66, "var(--c-h1)")}
    <path d="M1020 780 h16 M1036 777 v7" stroke="var(--c-brass)" stroke-width="3" stroke-linecap="round"/>
  </g>
<g id="l-city-front">
    <rect x="-40" y="812" width="1680" height="92" fill="var(--c-water2)"/>
    <rect x="-40" y="812" width="1680" height="44" fill="var(--c-water)" opacity=".82"/>
    <path d="M-40 815 H1640" stroke="var(--c-light)" stroke-width="2.4" opacity=".35"/>
    <path d="M-40 842 Q 180 836 380 843 T 780 842 T 1180 844 T 1640 840" fill="none" stroke="var(--c-water2)" stroke-width="2.6" opacity=".4"/>
    <path d="M-40 878 Q 260 872 520 879 T 1040 878 T 1640 876" fill="none" stroke="var(--c-water)" stroke-width="2.6" opacity=".45"/>
    <g fill="none" stroke="var(--water-shine)" stroke-width="2.6" stroke-linecap="round" opacity=".5">
      <path class="water-shimmer" style="--delay:-1s" d="M60 846 H132"/>
      <path class="water-shimmer" style="--delay:-2.6s" d="M220 884 H300"/>
      <path class="water-shimmer" style="--delay:-4s" d="M620 832 H692"/>
      <path class="water-shimmer" style="--delay:-1.8s" d="M760 856 H832"/>
      <path class="water-shimmer" style="--delay:-3.4s" d="M900 830 H972"/>
      <path class="water-shimmer" style="--delay:-5s" d="M980 880 H1052"/>
      <path class="water-shimmer" style="--delay:-2.2s" d="M1380 834 H1456"/>
      <path class="water-shimmer" style="--delay:-3s" d="M1500 868 H1580"/>
    </g>
    <g transform="translate(238 876)">
      <rect x="-4" y="-36" width="8" height="48" fill="var(--c-wood2)"/><rect x="-6" y="-40" width="12" height="6" rx="2" fill="var(--c-wood)"/>
      <path d="M-2 -40 C -10 -58 2 -72 16 -74 C 22 -74 26 -70 28 -66 L 46 -60 L 26 -58 C 22 -54 16 -52 10 -52 C 8 -48 4 -42 -2 -40 Z" fill="var(--c-light)"/>
      <path d="M28 -66 L46 -60 L26 -58 Z" fill="var(--c-accent2)"/>
      <path d="M26 -62 C 20 -58 14 -58 10 -58" fill="none" stroke="var(--c-accent3)" stroke-width="2" opacity=".7"/>
      <circle cx="18" cy="-70" r="1.8" fill="var(--c-dark)"/>
      <path d="M-2 -38 h10 M-2 -32 h6" stroke="var(--c-stone2)" stroke-width="2" opacity=".7"/>
    </g>
    <g transform="translate(312 886) scale(.85)">
      <rect x="-4" y="-36" width="8" height="48" fill="var(--c-wood2)"/><rect x="-6" y="-40" width="12" height="6" rx="2" fill="var(--c-wood)"/>
      <path d="M-2 -40 C -10 -58 2 -72 16 -74 C 22 -74 26 -70 28 -66 L 46 -60 L 26 -58 C 22 -54 16 -52 10 -52 C 8 -48 4 -42 -2 -40 Z" fill="var(--c-light)"/>
      <path d="M28 -66 L46 -60 L26 -58 Z" fill="var(--c-accent2)"/>
      <circle cx="18" cy="-70" r="1.8" fill="var(--c-dark)"/>
    </g>
    <g transform="translate(470 890)">
      <ellipse cx="0" cy="4" rx="46" ry="4" fill="var(--c-water2)" opacity=".45"/>
      <path d="M-46 0 C-24 8 24 8 46 0 C24 3 -24 3 -46 0 Z" fill="var(--c-wood2)"/>
      <path d="M-30 -2 C-22 -4 22 -4 30 -2" fill="none" stroke="var(--c-wood)" stroke-width="3"/>
      <path d="M6 -4 L8 -24 L12 -26 L12 -4 Z" fill="var(--c-dark)"/>
      <circle cx="10" cy="-29" r="4.4" fill="var(--c-dark)"/>
      <path d="M-6 -20 L24 -40" stroke="var(--c-wood)" stroke-width="2.4" stroke-linecap="round"/>
    </g>
    <g transform="translate(1060 868)">
      <g class="city-bob" style="--bob-dur:7.8s">
        <ellipse cx="0" cy="20" rx="176" ry="9" fill="var(--c-water2)" opacity=".55"/>
        <circle cx="150" cy="-20" r="36" fill="var(--c-accent3)"/>
        <g stroke="var(--c-wood2)" stroke-width="3.4" fill="none"><path d="M150 -20 V-54 M150 -20 L180 -36 M150 -20 L182 -6 M150 -20 V14 M150 -20 L118 -4 M150 -20 L128 10"/></g>
        <circle cx="150" cy="-20" r="36" fill="none" stroke="var(--c-wood2)" stroke-width="5"/>
        <g fill="var(--c-wood)" stroke="var(--c-wood2)" stroke-width="1.6">${Array.from({ length: 8 }, (_, i) => `<rect x="-6" y="-41" width="12" height="11" transform="translate(150 -20) rotate(${i * 45})"/>`).join("")}</g>
        <circle cx="150" cy="-20" r="7" fill="var(--c-brass)"/>
        <rect x="-104" y="-24" width="52" height="7" rx="2" fill="var(--c-accent2)" opacity=".85"/>
        <path d="M-152 -14 H150 L136 14 H-136 Z" fill="var(--c-light)"/>
        <path d="M-152 -14 H150 L146 -7 H-148 Z" fill="var(--c-wood)"/>
        <path d="M-144 0 H144" stroke="var(--c-accent3)" stroke-width="3"/>
        <path d="M-136 8 H136" stroke="var(--c-accent2)" stroke-width="2.4"/>
        <rect x="-120" y="-44" width="240" height="30" fill="var(--c-trim)"/>
        <rect x="-120" y="-44" width="240" height="5" fill="var(--c-accent2)" opacity=".85"/>
        <g fill="var(--c-glass)">${win1}</g>
        <g class="win-lit">${win1}</g>
        ${rail(-120, 120, -30, 12)}
        <rect x="-98" y="-70" width="196" height="28" fill="var(--c-trim)"/>
        <rect x="-98" y="-70" width="196" height="4" fill="var(--c-accent2)" opacity=".85"/>
        <g fill="var(--c-glass)">${win2}</g>
        <g class="win-lit">${win2}</g>
        ${rail(-98, 98, -50, 10)}
        <rect x="-62" y="-94" width="124" height="26" fill="var(--c-trim)"/>
        <rect x="-62" y="-94" width="124" height="4" fill="var(--c-accent2)" opacity=".85"/>
        <g fill="var(--c-glass)">${win3}</g>
        <g class="win-lit">${win3}</g>
        ${rail(-62, 62, -76, 8)}
        <rect x="-56" y="-160" width="14" height="66" fill="var(--c-dark)"/>
        <path d="M-60 -160 H-38 L-42 -172 H-56 Z" fill="var(--c-dark)"/>
        <rect x="-60" y="-167" width="22" height="4" fill="var(--c-brass)"/>
        <path d="M-49 -174 L-33 -170 L-49 -166 Z" fill="var(--c-accent3)"/>
        <rect x="28" y="-160" width="14" height="66" fill="var(--c-dark)"/>
        <path d="M24 -160 H46 L42 -172 H28 Z" fill="var(--c-dark)"/>
        <rect x="24" y="-167" width="22" height="4" fill="var(--c-brass)"/>
        <path d="M35 -174 L51 -170 L35 -166 Z" fill="var(--c-accent3)"/>
        ${boatMist}
        <rect x="-22" y="-118" width="44" height="26" rx="2" fill="var(--c-trim)"/>
        <g fill="var(--c-glass)"><rect x="-16" y="-113" width="12" height="12" rx="2"/><rect x="-2" y="-113" width="12" height="12" rx="2"/><rect x="12" y="-113" width="6" height="12" rx="2"/></g>
        <g class="win-lit"><rect x="-16" y="-113" width="12" height="12" rx="2"/><rect x="-2" y="-113" width="12" height="12" rx="2"/><rect x="12" y="-113" width="6" height="12" rx="2"/></g>
        <rect x="-28" y="-124" width="56" height="8" rx="2" fill="var(--c-roof)"/>
        <path d="M0 -124 V-138" stroke="var(--c-iron)" stroke-width="2.4"/>
        <g transform="translate(1 -138)"><rect width="22" height="12" fill="var(--c-accent3)"/><rect y="3" width="22" height="3" fill="var(--c-light)"/><rect y="6" width="22" height="3" fill="var(--c-accent3)"/><rect y="9" width="22" height="3" fill="var(--c-light)"/><rect width="9" height="6" fill="var(--c-accent2)"/></g>
        <path d="M-152 8 q -28 4 -46 14 M-146 14 q -24 4 -38 10" fill="none" stroke="var(--c-light)" stroke-width="2.6" opacity=".5" stroke-linecap="round"/>
      </g>
    </g>
    <ellipse id="l-lake-reflection" cx="0" cy="856" rx="64" ry="44" fill="url(#l-glow-reflection)"/>
  </g>
  `;
}

export const AMERICAS_SCENES = [
  {
    id: "lima",
    label: "Lima",
    names: ["lima"],
    country: "PE",
    lat: -12.0464,
    lon: -77.0428,
    radius: 26,
    biome: "desert",
    snowSeason: false,
    snowyPeaks: false,
    petals: false,
    leaves: true,
    reflectionX: null,
    ripples: [{ x: 1000, y: 864, rx: 280, ry: 14, maxR: 24, flat: 0.3 }],
    palette: {
      far: "#b0a79a",
      far2: "#cfc6b6",
      hill: "#b8a98a",
      hill2: "#9c8c6c",
      hill3: "#d4bf96",
      cathedral: "#f0d8b0",
      cathedral2: "#c9a878",
      mid: "#d9c9a8",
      mid2: "#c2b08c",
      cream: "#f0e4c8",
      stone: "#e6d8b8",
      stone2: "#c2b08c",
      light: "#f5eedc",
      dark: "#34303a",
      arch: "#4e4238",
      wood: "#7a5238",
      roof: "#b06a4a",
      h1: "#e9c86a",
      h2: "#f0dcb0",
      h3: "#e9a98a",
      h4: "#a9c9c0",
      accent: "#d95a4a",
      accent2: "#e0b23f",
      accent3: "#5f8fb0",
      ground: "#c2b294",
      ground2: "#9c8c70",
      water: "#7aa6bf",
      water2: "#456e8d",
      glass: "#7f9bb8"
    },
    art: limaArt
  },
  {
    id: "bogota",
    label: "Bogotá",
    names: ["bogota"],
    country: "CO",
    lat: 4.711,
    lon: -74.0721,
    radius: 27,
    biome: "subtropical",
    snowSeason: false,
    snowyPeaks: false,
    petals: true,
    leaves: true,
    reflectionX: null,
    ripples: [{ x: 1000, y: 864, rx: 280, ry: 14, maxR: 24, flat: 0.3 }],
    palette: {
      far: "#9aa8b0",
      far2: "#b9c4c8",
      mount: "#6f8f72",
      mount2: "#4f6f58",
      brick: "#b06a4a",
      brick2: "#8a5138",
      teal: "#4f8a8a",
      bike: "#3f8a6a",
      wood: "#7a5238",
      mid: "#d2c8b8",
      mid2: "#b8ad9a",
      stone: "#e2d8c4",
      stone2: "#b8ab94",
      steel2: "#7f8a98",
      glass: "#8fb2cc",
      glass2: "#6f95b4",
      light: "#f2ece0",
      dark: "#2f3440",
      roof: "#4a5568",
      accent: "#d95a4a",
      accent2: "#e0b23f",
      accent3: "#5f8fb0",
      ground: "#b0a898",
      ground2: "#8c8474",
      water: "#7aa6bf",
      water2: "#456e8d"
    },
    art: bogotaArt
  },
  {
    id: "buenos-aires",
    label: "Buenos Aires",
    names: ["buenos aires"],
    country: "AR",
    lat: -34.6037,
    lon: -58.3816,
    radius: 28,
    biome: "subtropical",
    snowSeason: false,
    snowyPeaks: false,
    petals: true,
    leaves: true,
    reflectionX: null,
    ripples: [{ x: 1000, y: 864, rx: 280, ry: 14, maxR: 24, flat: 0.3 }],
    palette: {
      far: "#9aa8ba",
      far2: "#b9c4d2",
      mid: "#d9cdb8",
      mid2: "#c2b49c",
      cream: "#ece2cc",
      stone: "#e6dcc8",
      stone2: "#c2b59e",
      light: "#f5efe2",
      dark: "#34303c",
      arch: "#4e4238",
      roof: "#b06a52",
      h1: "#e9c95a",
      h2: "#5f9fd0",
      h3: "#d96a5a",
      h4: "#7fb88a",
      h5: "#f0e6d2",
      jacaranda: "#a08ad9",
      jacaranda2: "#7f6bc0",
      mansard: "#5d6b80",
      wood: "#7a5238",
      accent: "#e9c95a",
      accent2: "#4f9aa8",
      accent3: "#d96a5a",
      ground: "#b9ad98",
      ground2: "#978b76",
      water: "#7aa6bf",
      water2: "#456e8d",
      glass: "#7f9bb8"
    },
    art: buenosAiresArt
  },
  {
    id: "santiago",
    label: "Santiago",
    names: ["santiago", "santiago du chili", "santiago de chile"],
    country: "CL",
    lat: -33.4489,
    lon: -70.6693,
    radius: 28,
    biome: "mediterranean",
    snowSeason: false,
    snowyPeaks: true,
    petals: true,
    leaves: true,
    reflectionX: null,
    ripples: [{ x: 1000, y: 864, rx: 280, ry: 14, maxR: 24, flat: 0.3 }],
    palette: {
      far: "#9aa8ba",
      far2: "#b9c4d2",
      peak: "#8f9ab0",
      peak2: "#6f7c96",
      snow: "#f4f8fc",
      hillg: "#6f8f6a",
      hillg2: "#53745a",
      brick: "#b06a4a",
      brick2: "#8a5138",
      teal: "#4f8a8a",
      wood: "#7a5238",
      mid: "#d2c8b8",
      mid2: "#b8ad9a",
      stone: "#e2d8c4",
      stone2: "#b8ab94",
      steel2: "#7f8a98",
      glass: "#8fb2cc",
      glass2: "#6f95b4",
      light: "#f2ece0",
      dark: "#2f3440",
      roof: "#4a5568",
      accent: "#d9b25a",
      accent2: "#c95a4a",
      accent3: "#5f8fb0",
      ground: "#b9ad98",
      ground2: "#978b76",
      water: "#7aa6bf",
      water2: "#456e8d"
    },
    art: santiagoArt
  },
  {
    id: "mexico",
    label: "Mexico",
    names: ["mexico", "mexico city", "ciudad de mexico", "cdmx"],
    country: "MX",
    lat: 19.4326,
    lon: -99.1332,
    radius: 30,
    biome: "subtropical",
    snowSeason: false,
    snowyPeaks: false,
    petals: true,
    leaves: true,
    reflectionX: null,
    ripples: [{ x: 1000, y: 864, rx: 280, ry: 14, maxR: 24, flat: 0.3 }],
    palette: {
      far: "#a3a2b2",
      far2: "#c2c0cc",
      mid: "#d9c9b2",
      mid2: "#c2b098",
      cream: "#ecd9b4",
      stone: "#e2d4bc",
      stone2: "#bca98c",
      light: "#f5ecda",
      dark: "#34303a",
      arch: "#4e4238",
      roof: "#b06a4a",
      dome: "#d98a3f",
      dome2: "#b5652f",
      marble: "#f4ead6",
      green: "#3f7a5a",
      gold: "#e0b23f",
      accent: "#e0b23f",
      accent2: "#e0b23f",
      accent3: "#c95a4a",
      ground: "#c2b29a",
      ground2: "#9c8c74",
      water: "#7aa6bf",
      water2: "#456e8d",
      glass: "#7f9bb8"
    },
    art: mexicoArt
  },
  {
    id: "la-havane",
    label: "La Havane",
    names: ["la havane", "havana", "la habana"],
    country: "CU",
    lat: 23.1136,
    lon: -82.3666,
    radius: 26,
    biome: "tropical",
    snowSeason: false,
    snowyPeaks: false,
    petals: false,
    leaves: true,
    reflectionX: [980, 1330],
    ripples: [{ x: 1120, y: 846, rx: 280, ry: 22, maxR: 32, flat: 0.3 }],
    palette: {
      far: "#9fb4c4",
      far2: "#c2d2de",
      mid: "#e6d2b2",
      mid2: "#d2bc9a",
      h1: "#e9c46a",
      h2: "#8fc9c2",
      h3: "#e9a9a0",
      h4: "#f0e6d2",
      h5: "#a9c9b0",
      stone: "#e9dfc8",
      stone2: "#c6b89c",
      light: "#f7f0e0",
      dark: "#33303a",
      arch: "#4e4038",
      roof: "#b06a4a",
      malc: "#c9b99a",
      accent: "#e07a8a",
      accent2: "#5fb8b0",
      accent3: "#e0b25a",
      ground: "#c9b99a",
      ground2: "#a39378",
      water: "#4fb6c4",
      water2: "#2a86a6",
      glass: "#8fb8d2"
    },
    art: havanaArt
  },
  {
    id: "washington",
    label: "Washington",
    names: ["washington", "washington d c", "washington dc"],
    country: "US",
    lat: 38.9072,
    lon: -77.0369,
    radius: 26,
    biome: "mild",
    snowSeason: false,
    snowyPeaks: false,
    petals: true,
    leaves: true,
    reflectionX: null,
    ripples: [{ x: 950, y: 822, rx: 200, ry: 12, maxR: 20, flat: 0.3 }],
    palette: {
      far: "#9aa8ba",
      far2: "#b9c4d2",
      mid: "#d9d2c2",
      mid2: "#c2b8a4",
      stone: "#e2dccf",
      stone2: "#bfb6a2",
      light: "#f8f4ea",
      dark: "#34343c",
      roof: "#4a5568",
      arch: "#403a3a",
      accent: "#d9b25a",
      accent2: "#d9b25a",
      accent3: "#7aa36b",
      ground: "#9fb08a",
      ground2: "#7f906c",
      water: "#7aa8c4",
      water2: "#4a7a9a",
      glass: "#7f9bb8"
    },
    art: washingtonArt
  },
  {
    id: "toronto",
    label: "Toronto",
    names: ["toronto"],
    country: "CA",
    lat: 43.6532,
    lon: -79.3832,
    radius: 28,
    biome: "mild",
    snowSeason: true,
    snowyPeaks: false,
    petals: true,
    leaves: true,
    reflectionX: [800, 1040],
    ripples: [{ x: 900, y: 830, rx: 220, ry: 20, maxR: 30, flat: 0.3 }],
    palette: {
      far: "#93a3ba",
      far2: "#b2bfd2",
      mid: "#c9c6c2",
      mid2: "#b0aca8",
      stone: "#d2cfc9",
      stone2: "#a8a49e",
      steel2: "#5a6370",
      light: "#eeeae2",
      dark: "#2b303c",
      arch: "#3a3d48",
      roof: "#4a5568",
      accent: "#c94f3d",
      accent2: "#d9b25a",
      accent3: "#5f8fb0",
      tower1: "#7f96b0",
      tower2: "#5f7690",
      glass2: "#6f8fae",
      brick: "#a86a54",
      brick2: "#87513f",
      teal: "#4f8a8a",
      island: "#5f8a62",
      island2: "#44684c",
      ground: "#c6c8ca",
      ground2: "#979ba2",
      water: "#5f86a3",
      water2: "#2f4f6c",
      glass: "#8fb2cc"
    },
    art: torontoArt
  },
  {
    id: "montreal",
    label: "Montréal",
    names: ["montreal"],
    country: "CA",
    lat: 45.5017,
    lon: -73.5673,
    radius: 26,
    biome: "mild",
    snowSeason: true,
    snowyPeaks: false,
    petals: true,
    leaves: true,
    reflectionX: null,
    ripples: [],
    palette: {
      far: "#98a6ba",
      far2: "#b9c4d4",
      mid: "#d2cac0",
      mid2: "#b8b0a4",
      hill: "#7f9480",
      hill2: "#627a68",
      stone: "#c6c0b4",
      stone2: "#a39c8e",
      light: "#e9e3d6",
      dark: "#2f3340",
      arch: "#3e3a44",
      roof: "#4a5a6a",
      copper: "#5c8a78",
      brick: "#9c5a48",
      h1: "#c98f6a",
      h2: "#8fa9b8",
      h3: "#d9c27a",
      h4: "#b98a8a",
      accent: "#d9b25a",
      accent2: "#c94f3d",
      accent3: "#5f8fb0",
      ground: "#c2bfb7",
      ground2: "#938f87",
      water: "#7aa6bf",
      water2: "#456e8d",
      glass: "#7f9bb8"
    },
    art: montrealArt
  },
  {
    id: "chicago",
    label: "Chicago",
    names: ["chicago"],
    country: "US",
    lat: 41.8781,
    lon: -87.6298,
    radius: 28,
    biome: "mild",
    snowSeason: true,
    snowyPeaks: false,
    petals: true,
    leaves: true,
    reflectionX: [800, 1040],
    ripples: [{ x: 900, y: 830, rx: 220, ry: 20, maxR: 30, flat: 0.3 }],
    palette: {
      far: "#93a3ba",
      far2: "#b2bfd2",
      mid: "#c9c6c2",
      mid2: "#b0aca8",
      stone: "#d2cfc9",
      stone2: "#a8a49e",
      steel: "#3f4652",
      steel2: "#5a6370",
      light: "#eeeae2",
      dark: "#262b36",
      roof: "#4a5568",
      accent: "#c94f3d",
      accent2: "#d9b25a",
      accent3: "#5f8fb0",
      ground: "#b0b4ba",
      ground2: "#8a8f96",
      water: "#5f86a3",
      water2: "#2f4f6c",
      glass: "#8fb2cc"
    },
    art: chicagoArt
  },
  {
    id: "miami",
    label: "Miami",
    names: ["miami", "miami beach"],
    country: "US",
    lat: 25.7617,
    lon: -80.1918,
    radius: 28,
    biome: "tropical",
    snowSeason: false,
    snowyPeaks: false,
    petals: false,
    leaves: true,
    reflectionX: [980, 1330],
    ripples: [{ x: 1120, y: 850, rx: 260, ry: 20, maxR: 30, flat: 0.3 }],
    palette: {
      far: "#9fb4c4",
      far2: "#c2d2de",
      mid: "#e6d2c2",
      mid2: "#d2bcae",
      h1: "#f2a9b8",
      h2: "#9fd9c9",
      h3: "#f5e2b0",
      h4: "#a9c9e9",
      h5: "#f2b79a",
      h6: "#f5efe2",
      trim: "#ffffff",
      neon: "#ff7fa8",
      neon2: "#5fe0d0",
      light: "#f7f1e6",
      dark: "#33303c",
      arch: "#3f4550",
      roof: "#4a8a9a",
      stone: "#e2d8c4",
      stone2: "#bcae94",
      sand: "#ecd9b0",
      sand2: "#d2ba8c",
      accent: "#ff7fa8",
      accent2: "#5fe0d0",
      accent3: "#f5c95a",
      ground: "#e6d2b0",
      ground2: "#c2aa88",
      water: "#4fc2c9",
      water2: "#2a8aa6",
      glass: "#8fb8d2"
    },
    art: miamiArt
  },
  {
    id: "new-york",
    label: "New York",
    names: ["new york", "new york city", "nyc"],
    country: "US",
    lat: 40.7128,
    lon: -74.006,
    radius: 32,
    biome: "mild",
    snowSeason: true,
    snowyPeaks: false,
    petals: true,
    leaves: true,
    reflectionX: [820, 1100],
    ripples: [{ x: 880, y: 828, rx: 200, ry: 20, maxR: 30, flat: 0.3 }],
    palette: {
      far: "#93a3ba",
      far2: "#b2bfd2",
      mid: "#c9c4b8",
      mid2: "#b3ada0",
      stone: "#d2cabb",
      stone2: "#ada391",
      glass: "#8fb2cc",
      glass2: "#6f95b4",
      steel: "#c4ced8",
      light: "#eee8dc",
      dark: "#2e3440",
      roof: "#4a5568",
      arch: "#3a3a44",
      accent: "#d9b25a",
      accent2: "#6fae9c",
      accent3: "#c94f3d",
      verdigris: "#6fae9c",
      verdigris2: "#4f8a7a",
      brick: "#a86a54",
      brick2: "#87513f",
      steel2: "#5a6370",
      teal: "#4f8a8a",
      ground: "#9aa3ad",
      ground2: "#6f7a86",
      water: "#5f86a3",
      water2: "#2f4f6c"
    },
    art: newYorkArt
  },
  {
    id: "san-francisco",
    label: "San Francisco",
    names: ["san francisco", "san francisco california", "sf"],
    country: "US",
    lat: 37.7749,
    lon: -122.4194,
    radius: 30,
    biome: "mediterranean",
    snowSeason: false,
    snowyPeaks: false,
    petals: false,
    leaves: true,
    reflectionX: [780, 1140],
    ripples: [{ x: 920, y: 836, rx: 280, ry: 24, maxR: 34, flat: 0.3 }],
    palette: {
      far: "#9aa8ba",
      far2: "#b9c4d2",
      mid: "#d9c9b2",
      mid2: "#c2b098",
      stone: "#e6dcc8",
      stone2: "#c2b59e",
      light: "#f5efe2",
      dark: "#34343c",
      roof: "#8a5a4a",
      hill: "#8fa07a",
      hill2: "#6f8560",
      fog: "#eef3f7",
      accent: "#c9483a",
      accent2: "#a53a30",
      accent3: "#4f8a9a",
      h1: "#e9b7b0",
      h2: "#a9c9d9",
      h3: "#e9d9a9",
      h4: "#b7d4b7",
      h5: "#c9b7d9",
      h6: "#f0e6d2",
      ground: "#b9ad98",
      ground2: "#978b76",
      water: "#5f8fa8",
      water2: "#33607c",
      glass: "#7f9cb5"
    },
    art: sanFranciscoArt
  },
  {
    id: "los-angeles",
    label: "Los Angeles",
    names: ["los angeles", "la"],
    country: "US",
    lat: 34.0522,
    lon: -118.2437,
    radius: 32,
    biome: "mediterranean",
    snowSeason: false,
    snowyPeaks: false,
    petals: true,
    leaves: true,
    reflectionX: null,
    ripples: [{ x: 1000, y: 864, rx: 280, ry: 14, maxR: 24, flat: 0.3 }],
    palette: {
      far: "#a9a2b8",
      far2: "#c7bfd0",
      hill: "#8f9a7a",
      hill2: "#6f7f62",
      mid: "#d9c4a8",
      mid2: "#c2aa8c",
      stone: "#e6d6bc",
      stone2: "#c2ad90",
      light: "#f6efe0",
      dark: "#34303a",
      arch: "#3c3844",
      roof: "#b06c52",
      accent: "#d96a4a",
      accent2: "#3f8a9a",
      accent3: "#e0b25a",
      ground: "#c2b49c",
      ground2: "#9c8d76",
      water: "#7aa6bf",
      water2: "#456e8d",
      glass: "#7f9bb8"
    },
    art: losAngelesArt
  },
  {
    id: "rio-de-janeiro",
    label: "Rio de Janeiro",
    names: ["rio de janeiro", "rio"],
    country: "BR",
    lat: -22.9068,
    lon: -43.1729,
    radius: 22,
    biome: "tropical",
    snowSeason: false,
    snowyPeaks: false,
    petals: false,
    leaves: false,
    reflectionX: [880, 1220],
    ripples: [{ x: 900, y: 826, rx: 420, ry: 34, maxR: 42, flat: 0.3 }],
    palette: {
      far: "#7f9dab",
      far2: "#93b1b8",
      hill: "#3c8a5e",
      hill2: "#2e7354",
      hill3: "#1f5a48",
      rock: "#8d99a3",
      rock2: "#6f7e8a",
      statue: "#ebe4d4",
      statue2: "#b3ab9a",
      stone: "#b7ab97",
      stone2: "#d3c8b4",
      mid: "#e8dfd0",
      mid2: "#d2c5b2",
      dark: "#26323c",
      light: "#faf4e6",
      accent: "#f0b046",
      accent2: "#e2654f",
      accent3: "#3fa7b5",
      roof: "#8a6f5c",
      roof2: "#a45c46",
      sand: "#e9d5a6",
      sand2: "#cfb684",
      water: "#2b7da0",
      water2: "#4fb0be",
      glass: "#7f9bb8"
    },
    art: rioArt
  },
  {
    id: "vancouver",
    label: "Vancouver",
    names: ["vancouver", "vancouver colombie britannique", "vancouver bc", "vancouver british columbia"],
    country: "CA",
    lat: 49.2827,
    lon: -123.1207,
    radius: 26,
    biome: "mild",
    snowSeason: false,
    snowyPeaks: true,
    petals: true,
    leaves: true,
    reflectionX: [740, 1100],
    ripples: [{ x: 900, y: 850, rx: 380, ry: 16, maxR: 26, flat: 0.3 }],
    palette: {
      far: "#9fb2c4",
      far2: "#c2d2e0",
      mountain: "#7f93ad",
      mountain2: "#a9b9cc",
      water: "#5f9cb8",
      water2: "#2f6a8c",
      glass: "#8fc0d8",
      glass2: "#6fa6c4",
      glass3: "#b9dceb",
      steel: "#c9d4de",
      steel2: "#93a2b2",
      concrete: "#d6d2c8",
      concrete2: "#b3aea2",
      mid: "#d2d8de",
      mid2: "#b6c0ca",
      brick: "#b56a55",
      roof: "#5a6b7c",
      light: "#f2f5f6",
      dark: "#28323e",
      accent: "#d9a24a",
      accent2: "#3f8f8a",
      accent3: "#c9563f",
      green: "#4f8f62",
      green2: "#356f4c",
      wood: "#8a5f42",
      wood2: "#6a4630",
      ground: "#b9b6ac",
      ground2: "#8d8a82"
    },
    art: vancouverArt
  },
  {
    id: "boston",
    label: "Boston",
    names: ["boston", "boston massachusetts", "beantown"],
    country: "US",
    lat: 42.3601,
    lon: -71.0589,
    radius: 24,
    biome: "mild",
    snowSeason: true,
    snowyPeaks: false,
    petals: true,
    leaves: true,
    reflectionX: [700, 980],
    ripples: [{ x: 800, y: 852, rx: 380, ry: 16, maxR: 26, flat: 0.3 }],
    palette: {
      far: "#9fa8bc",
      far2: "#bfc7d6",
      mid2: "#b6c0ca",
      brick: "#b5624a",
      brick2: "#8f4a3a",
      brown: "#a9735a",
      brown2: "#875445",
      stone: "#e2d2b4",
      stone2: "#bfa98a",
      granite: "#9a9ca2",
      granite2: "#74777f",
      gold: "#e2b64e",
      gold2: "#f6dc8a",
      glass: "#8fb4cf",
      glass2: "#6b98b8",
      steel: "#c9d2dc",
      steel2: "#93a2b2",
      light: "#f5efe0",
      dark: "#2f3038",
      roof: "#4f5a6c",
      roof2: "#6c7888",
      trim: "#f2ead8",
      green: "#5f8f5c",
      green2: "#3f6f4c",
      accent: "#c9483a",
      accent2: "#3f5f96",
      accent3: "#c9922e",
      door: "#4a3b33",
      wood: "#7a5a40",
      wood2: "#5c4230",
      ground: "#b9ad98",
      ground2: "#93866f",
      water: "#5f8fa8",
      water2: "#33607c"
    },
    art: bostonArt
  },
  {
    id: "quebec",
    label: "Québec",
    names: ["quebec", "quebec city", "ville de quebec", "la ville de quebec"],
    country: "CA",
    lat: 46.8139,
    lon: -71.208,
    radius: 22,
    biome: "mild",
    snowSeason: true,
    snowyPeaks: false,
    petals: true,
    leaves: true,
    reflectionX: [700, 1080],
    ripples: [{ x: 860, y: 852, rx: 420, ry: 16, maxR: 26, flat: 0.3 }],
    palette: {
      far: "#a7b1c4",
      far2: "#c7d0de",
      hill: "#8f9fae",
      hill2: "#b3bfcc",
      mid: "#e6dcc9",
      mid2: "#d2c4ac",
      stone: "#e6d8bc",
      stone2: "#bfa988",
      brick: "#b0624a",
      brick2: "#8c4a38",
      copper: "#5f9a8a",
      copper2: "#3f7a6c",
      copper3: "#8fbfae",
      roof: "#7a6a5c",
      slate: "#4f5a6a",
      light: "#f7efe0",
      dark: "#2e2c34",
      accent: "#d9b25a",
      accent2: "#c9483a",
      accent3: "#3f6f96",
      glass: "#8fb0cc",
      steel2: "#93a2b2",
      wood: "#8a6648",
      wood2: "#5c4230",
      ground: "#c2b6a0",
      ground2: "#958872",
      water: "#5f86a3",
      water2: "#2f4f6c",
      green: "#4f8a5c",
      green2: "#3f6a52"
    },
    art: quebecArt
  },
  {
    id: "new-orleans",
    label: "La Nouvelle-Orléans",
    names: ["new orleans", "nouvelle orleans", "la nouvelle orleans", "nola", "new orleans louisiana"],
    country: "US",
    lat: 29.9511,
    lon: -90.0715,
    radius: 24,
    biome: "subtropical",
    snowSeason: false,
    snowyPeaks: false,
    petals: true,
    leaves: true,
    reflectionX: [760, 1000],
    ripples: [{ x: 880, y: 852, rx: 420, ry: 16, maxR: 26, flat: 0.3 }],
    palette: {
      far: "#a9b4ae",
      far2: "#cbd4cc",
      h1: "#e9c46a",
      h2: "#e5989b",
      h3: "#8fb9a8",
      h4: "#b9a7d0",
      h5: "#f0d9b5",
      h6: "#d98f6a",
      trim: "#f6efe0",
      iron: "#2f3a3c",
      iron2: "#49565a",
      gallery: "#efe4c8",
      shutter: "#3f6f6a",
      roof: "#5f6a6c",
      roof2: "#7a5a4a",
      slate: "#4f5a66",
      stone: "#e2d8c4",
      stone2: "#bcae94",
      light: "#f8f2e2",
      dark: "#2c302e",
      accent: "#7a9a3f",
      accent2: "#d9a24a",
      accent3: "#c9563f",
      green: "#4f8a5c",
      green2: "#356a48",
      wood: "#8a5f42",
      wood2: "#5c4230",
      brass: "#d9b25a",
      glass: "#8fb2b8",
      ground: "#b9b3a2",
      ground2: "#8f8776",
      street: "#6f7472",
      water: "#6f9c8f",
      water2: "#3a6570"
    },
    art: newOrleansArt
  }
];
