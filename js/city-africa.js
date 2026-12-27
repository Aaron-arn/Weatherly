import { rng, n, facade, skyline, ridge, hill, roundTree, blossomTree, palm, acacia, lampPost, puddles, person, sailboat, bush } from "./cityscape-kit.js";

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

function cairoArt() {
  const random = rng(969);
  const pyr = (ax, ay, l, r, base, light, shade) => {
    const h = base - ay;
    const wl = ax - l;
    const wr = r - ax;
    let out = `<path d="M${ax} ${ay} L${l} ${base} L${ax} ${base} Z" fill="${light}"/>`;
    out += `<path d="M${ax} ${ay} L${ax} ${base} L${r} ${base} Z" fill="${shade}"/>`;
    out += `<path d="M${ax} ${ay} L${ax} ${base} L${n(ax + wr * 0.06)} ${base} L${n(ax + 1.6)} ${ay} Z" fill="var(--c-arch)" opacity=".22"/>`;
    const courses = 12;
    for (let i = 1; i < courses; i += 1) {
      const t = i / courses;
      const y = ay + h * t;
      out += `<path d="M${n(ax - wl * t)} ${n(y)} H${ax}" stroke="${shade}" stroke-width="${n(1 + t * 2.2)}" opacity=".42"/>`;
      out += `<path d="M${ax} ${n(y)} H${n(ax + wr * t)}" stroke="var(--c-arch)" stroke-width="${n(1 + t * 2.2)}" opacity=".24"/>`;
      if (i % 2 === 0) {
        out += `<path d="M${n(ax - wl * t - 8)} ${n(y + 5 + t * 3)} h${n(wl * t * 0.5)} M${n(ax + wr * t * 0.2)} ${n(y + 5 + t * 3)} h${n(wr * t * 0.6)}" stroke="var(--c-arch)" stroke-width="1.6" opacity=".2"/>`;
      }
    }
    const ct = 0.12;
    const cy = ay + h * ct;
    out += `<path d="M${ax} ${ay} L${n(ax - wl * ct)} ${n(cy)} H${ax} Z" fill="var(--c-light)" opacity=".85"/>`;
    out += `<path d="M${ax} ${ay} L${ax} ${n(cy)} H${n(ax + wr * ct)} Z" fill="var(--c-pyr)" opacity=".8"/>`;
    out += `<path d="M${ax} ${n(cy)} H${n(ax - wl * ct)}" stroke="${shade}" stroke-width="2.4" opacity=".65"/>`;
    out += `<path d="M${ax} ${n(cy)} H${n(ax + wr * ct)}" stroke="var(--c-arch)" stroke-width="2.4" opacity=".4"/>`;
    out += `<path d="M${ax} ${ay} L${l} ${base}" stroke="var(--c-light)" stroke-width="3" opacity=".6"/>`;
    out += `<path d="M${ax} ${ay} L${r} ${base}" stroke="var(--c-arch)" stroke-width="2.4" opacity=".3"/>`;
    out += `<rect x="${n(ax - 34)}" y="${n(base - 7)}" width="68" height="7" fill="${shade}" opacity=".5"/>`;
    out += `<path d="M${n(l - 14)} ${base} q ${n(wl * 0.4)} -12 ${n(wl * 0.8)} -5 q ${n(wl * 0.3)} 4 ${n(wl * 0.7)} 5 Z" fill="var(--c-dune)" opacity=".85"/>`;
    return out;
  };
  const felucca = (x, y, s, flip) => `
    <g transform="translate(${x} ${y}) scale(${s * (flip ? -1 : 1)} ${s})">
      <g class="city-bob" style="--bob-dur:${(5 + (x % 5) * 0.3).toFixed(2)}s">
        <ellipse cx="0" cy="8" rx="70" ry="5" fill="var(--c-water2)" opacity=".4"/>
        <path d="M-64 -4 C -54 8 54 8 68 -8 L56 -12 H-56 Z" fill="var(--c-wood)"/>
        <path d="M-60 -5 C -50 4 50 4 64 -8 L60 -10 H-52 Z" fill="var(--c-camel)" opacity=".75"/>
        <path d="M-64 -4 C -54 8 54 8 68 -8" fill="none" stroke="var(--c-light)" stroke-width="2.4" opacity=".45"/>
        <path d="M-2 -8 V-118" stroke="var(--c-wood2)" stroke-width="4" stroke-linecap="round"/>
        <path d="M-6 -26 L-54 -112 L-10 -108 Z" fill="var(--c-light)"/>
        <path d="M2 -30 L72 -104 L8 -102 Z" fill="var(--c-light)" opacity=".92"/>
        <path d="M-6 -26 L-54 -112 M2 -30 L72 -104" stroke="var(--c-stone2)" stroke-width="2.4" opacity=".7"/>
        <path d="M-6 -26 L-54 -112 L-10 -108 Z M2 -30 L72 -104 L8 -102 Z" fill="none" stroke="var(--c-stone2)" stroke-width="1.6" opacity=".45"/>
        <path d="M-2 -118 l18 5 l-18 6 Z" fill="var(--c-accent)"/>
        <circle cx="48" cy="-14" r="5.4" fill="var(--c-dark)" opacity=".8"/><path d="M41 -9 q 7 -5 14 0 l2 8 h-18 Z" fill="var(--c-dark)" opacity=".8"/>
        <path d="M34 -8 l-26 6" stroke="var(--c-wood)" stroke-width="2.4" stroke-linecap="round"/>
        <circle class="lamp" cx="-50" cy="-12" r="3"/><g class="lamp-glow"><circle cx="-50" cy="-12" r="14"/></g>
      </g>
    </g>`;
  const camel = (x, y, s, saddle) => `
    <g transform="translate(${x} ${y}) scale(${s})">
      <ellipse cx="2" cy="3" rx="46" ry="6" fill="var(--c-dark)" opacity=".2"/>
      <path d="M-34 -38 C-30 -56 -14 -60 -6 -52 C0 -66 14 -66 20 -52 C32 -54 38 -44 36 -36 C22 -30 -18 -30 -34 -38 Z" fill="var(--c-camel)"/>
      <path d="M-30 -36 V0 M-14 -34 V0 M14 -34 V0 M28 -36 V0" stroke="var(--c-camel)" stroke-width="6.4" stroke-linecap="round"/>
      <path d="M-30 -16 V-2 M-14 -14 V-2 M14 -14 V-2 M28 -16 V-2" stroke="var(--c-camel2)" stroke-width="2.4" opacity=".5"/>
      <path d="M-34 -40 C-44 -44 -46 -56 -42 -66" fill="none" stroke="var(--c-camel2)" stroke-width="4.4" stroke-linecap="round"/>
      <path d="M32 -44 C44 -46 50 -58 48 -72" fill="none" stroke="var(--c-camel)" stroke-width="9.6" stroke-linecap="round"/>
      <path d="M36 -48 C46 -48 52 -56 50 -64" fill="none" stroke="var(--c-camel2)" stroke-width="2.6" opacity=".5"/>
      <ellipse cx="48" cy="-76" rx="11" ry="6.6" fill="var(--c-camel)"/>
      <path d="M55 -80 l5 -3 l-3 5 Z" fill="var(--c-camel2)"/>
      <path d="M41 -82 l-4 -8 M48 -83 l0 -9" stroke="var(--c-camel)" stroke-width="3.4" stroke-linecap="round"/>
      <circle cx="51" cy="-78" r="1.8" fill="var(--c-dark)"/>
      <path d="M-10 -56 C-2 -68 14 -68 22 -56 C14 -50 -2 -50 -10 -56 Z" fill="${saddle}"/>
      <path d="M-12 -54 C-2 -44 14 -44 24 -54 L20 -44 C10 -38 -2 -38 -8 -44 Z" fill="${saddle}" opacity=".75"/>
      <path d="M-10 -52 L-18 -40 M22 -52 L30 -40" stroke="var(--c-accent3)" stroke-width="3" stroke-linecap="round"/>
      <circle cx="-18" cy="-38" r="4.4" fill="var(--c-accent3)"/>
      <path d="M-4 -62 C0 -70 10 -72 16 -64" fill="none" stroke="var(--c-accent)" stroke-width="4" stroke-linecap="round"/>
    </g>`;
  const tent = (x, y, s) => `
    <g transform="translate(${x} ${y}) scale(${s})">
      <ellipse cx="0" cy="3" rx="112" ry="9" fill="var(--c-dark)" opacity=".22"/>
      <path d="M-96 0 C-84 -22 -64 -44 -10 -54 C 40 -60 78 -40 98 0 Z" fill="var(--c-tent)"/>
      <path d="M-54 0 C-42 -28 -12 -46 22 -48 C 54 -46 74 -26 86 0 Z" fill="var(--c-tent2)"/>
      <path d="M-96 0 C-84 -22 -64 -44 -10 -54" fill="none" stroke="var(--c-light)" stroke-width="3" opacity=".45"/>
      <path d="M-58 -22 C-30 -34 8 -38 38 -34 M-40 -36 C-14 -46 16 -48 46 -44" fill="none" stroke="var(--c-accent)" stroke-width="5" stroke-linecap="round" opacity=".85"/>
      <path d="M-36 0 C-30 -16 -16 -24 -2 -22 C 10 -18 16 -8 18 0 Z" fill="var(--c-dark)"/>
      <path d="M-24 0 C-20 -12 -10 -16 0 -14 C 8 -12 12 -5 13 0 Z" fill="var(--c-accent3)" opacity=".25"/>
      <path d="M-90 -2 L-118 6 M94 -2 L122 6" stroke="var(--c-camel2)" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M-118 6 l-5 6 M-116 -4 V6 M122 6 l5 6 M120 -4 V6" stroke="var(--c-camel2)" stroke-width="3.4" stroke-linecap="round"/>
      <rect x="-102" y="-10" width="7" height="12" rx="2" fill="var(--c-camel2)"/><rect x="95" y="-10" width="7" height="12" rx="2" fill="var(--c-camel2)"/>
      <g><ellipse cx="-74" cy="-4" rx="12" ry="5" fill="var(--c-accent)"/><ellipse cx="-52" cy="-3" rx="10" ry="4.4" fill="var(--c-accent2)"/><ellipse cx="-32" cy="-2" rx="8" ry="3.6" fill="var(--c-accent3)"/></g>
      <path d="M-64 -12 h14 v7 h-14 Z M-50 -12 l3 -4 l3 4" fill="var(--c-accent3)"/>
      <path d="M98 -2 C 106 -14 108 -30 100 -44" fill="none" stroke="var(--c-camel2)" stroke-width="3" stroke-linecap="round"/>
      <g class="lamp-glow"><circle cx="112" cy="-30" r="26"/></g>
      <g class="lamp"><ellipse cx="110" cy="-30" rx="7" ry="9"/></g>
      <rect x="105" y="-42" width="10" height="4" rx="1.5" fill="var(--c-accent3)"/>
      <rect x="105" y="-22" width="10" height="4" rx="1.5" fill="var(--c-accent3)"/>
    </g>`;
  let sand = "";
  for (let i = 0; i < 34; i += 1) sand += `<path d="M${n(-30 + random() * 1660)} ${n(796 + random() * 96)} h${n(30 + random() * 60)}" stroke="var(--c-ground2)" stroke-width="2.4" stroke-linecap="round" opacity=".4"/>`;
  let ripplesSand = "";
  for (let i = 0; i < 9; i += 1) ripplesSand += `<path d="M${n(40 + i * 185)} ${n(786 + (i % 3) * 34)} q 60 -10 120 0 t 120 0" fill="none" stroke="var(--c-dune2)" stroke-width="3" opacity=".5"/>`;
  let stones = "";
  for (let i = 0; i < 12; i += 1) stones += `<ellipse cx="${n(30 + random() * 1560)}" cy="${n(808 + random() * 84)}" rx="${n(4 + random() * 6)}" ry="${n(2 + random() * 2.4)}" fill="var(--c-stone2)" opacity=".55"/>`;
  let merlons = "";
  for (let x = 400; x < 560; x += 18) merlons += `<rect x="${x}" y="696" width="10" height="8" fill="var(--c-mid2)"/>`;
  let mqWindows = "";
  for (let i = 0; i < 3; i += 1) {
    const wx = 428 + i * 30;
    mqWindows += `<path d="M${wx} 744 V722 Q${wx + 8} 708 ${wx + 16} 722 V744 Z"/>`;
  }
  let town = "";
  for (let i = 0; i < 12; i += 1) {
    const tx = 566 + i * 42 + random() * 10;
    const tw = 30 + random() * 14;
    const th = 26 + random() * 30;
    const top = 758 - th;
    town += `<rect x="${n(tx)}" y="${n(top)}" width="${n(tw)}" height="${n(th)}" fill="${i % 2 ? "var(--c-stone)" : "var(--c-mid)"}"/>`;
    town += `<rect x="${n(tx)}" y="${n(top)}" width="${n(tw)}" height="4" fill="var(--c-stone2)" opacity=".7"/>`;
    town += `<rect x="${n(tx + tw * 0.82)}" y="${n(top + 4)}" width="${n(tw * 0.18)}" height="${n(th - 4)}" fill="var(--c-arch)" opacity=".16"/>`;
    town += `<rect x="${n(tx + 4)}" y="${n(top + 10)}" width="6" height="8" fill="var(--c-arch)" opacity=".55"/>`;
  }
  let townLights = "";
  for (let i = 0; i < 12; i += 1) {
    const tx = 570 + i * 42;
    townLights += `<rect x="${n(tx + 4 + random() * 14)}" y="${n(712 + random() * 16)}" width="7" height="9" rx="1.5"/>`;
    townLights += `<rect x="${n(tx + 18 + random() * 10)}" y="${n(716 + random() * 14)}" width="6" height="9" rx="1.5"/>`;
  }
  let towerLattice = "";
  for (let i = 0; i < 6; i += 1) {
    const y1 = 500 + i * 42;
    const y2 = y1 + 42;
    const w1 = 18 - i * 1.5;
    const w2 = 18 - (i + 1) * 1.5;
    towerLattice += `<path d="M${n(1332 - w1)} ${y1} L${n(1332 + w2)} ${y2} M${n(1332 + w1)} ${y1} L${n(1332 - w2)} ${y2}" stroke="var(--c-stone2)" stroke-width="2" opacity=".55"/>`;
  }
  return `
  <g id="l-city-back">
    ${ridge([[-40, 650], [160, 642], [340, 660], [520, 668], [700, 676], [900, 672], [1120, 664], [1320, 668], [1500, 650], [1640, 640]], 790, "var(--c-dune)")}
    ${ridge([[-40, 676], [220, 662], [460, 676], [700, 684], [940, 674], [1180, 682], [1420, 668], [1640, 676]], 790, "var(--c-dune2)", { opacity: 0.55 })}
    ${pyr(290, 670, 254, 330, 764, "var(--c-dune2)", "var(--c-mid2)")}
    ${pyr(1534, 656, 1484, 1584, 764, "var(--c-dune2)", "var(--c-mid2)")}
    ${pyr(1196, 664, 1160, 1234, 764, "var(--c-dune2)", "var(--c-mid2)")}
    ${pyr(438, 684, 420, 458, 764, "var(--c-dune2)", "var(--c-mid2)")}
    ${ridge([[-40, 708], [260, 692], [520, 706], [780, 712], [1040, 702], [1300, 708], [1640, 694]], 790, "var(--c-dune2)", { opacity: 0.85 })}
    <g fill="var(--c-dune2)" opacity=".55"><ellipse cx="824" cy="760" rx="60" ry="6"/><ellipse cx="940" cy="754" rx="46" ry="5"/><ellipse cx="1090" cy="760" rx="70" ry="6"/></g>
    ${camel(856, 754, 0.34, "var(--c-accent2)")}
    ${camel(902, 758, 0.3, "var(--c-accent)")}
    ${camel(942, 756, 0.26, "var(--c-accent3)")}
    <ellipse class="lamp-glow" cx="740" cy="640" rx="330" ry="180"/>
    ${pyr(694, 498, 540, 852, 764, "var(--c-pyr)", "var(--c-pyr2)")}
    <path d="M664 764 V734 Q 676 722 688 734 V764 Z" fill="var(--c-arch)" opacity=".8"/>
    <g class="lights-layer" fill="#ffd98a"><path d="M664 764 V734 Q 676 722 688 734 V764 Z"/></g>
    <path d="M694 498 L694 764" stroke="var(--c-pyr2)" stroke-width="1.8" opacity=".3"/>
    ${pyr(1008, 566, 902, 1120, 764, "var(--c-pyr)", "var(--c-pyr2)")}
    <path d="M964 764 V742 Q 972 732 980 742 V764 Z" fill="var(--c-arch)" opacity=".75"/>
    ${pyr(1182, 640, 1128, 1262, 764, "var(--c-pyr)", "var(--c-pyr2)")}
    ${pyr(478, 690, 452, 508, 764, "var(--c-pyr)", "var(--c-pyr2)")}
    ${pyr(1310, 690, 1284, 1340, 764, "var(--c-pyr)", "var(--c-pyr2)")}
    <path d="M440 764 Q 520 748 610 760 Q 700 772 800 758 Q 900 744 1010 760 Q 1120 772 1230 756 Q 1320 746 1370 760 L 1370 768 H 440 Z" fill="var(--c-dune)"/>
    <path d="M440 764 Q 520 748 610 760 Q 700 772 800 758 Q 900 744 1010 760 Q 1120 772 1230 756 Q 1320 746 1370 760" fill="none" stroke="var(--c-light)" stroke-width="3" opacity=".45"/>
    <g class="night-soft">
      <path d="M694 498 L540 764 H694 Z M1008 566 L902 764 H1008 Z M1182 640 L1128 764 H1182 Z"/>
    </g>
    <g class="night-gold" opacity=".22"><path d="M694 498 L540 764 H694 Z M1008 566 L902 764 H1008 Z M1182 640 L1128 764 H1182 Z M478 690 L452 764 H478 Z M1310 690 L1284 764 H1310 Z"/></g>
  </g>
  <g id="l-city-far">
    ${skyline({ x: 372, end: 520, base: 758, minW: 30, maxW: 48, minH: 50, maxH: 118, fills: ["var(--c-far2)", "var(--c-mid)", "var(--c-glass)"], win: true, winX: 14, winY: 20, seed: 621 })}
    ${town}
    <g>
      <rect x="1124" y="704" width="54" height="54" fill="var(--c-mid)"/>
      <path d="M1120 706 C 1120 680 1151 666 1151 666 C 1151 666 1182 680 1182 706 Z" fill="var(--c-stone)"/>
      <path d="M1138 706 C 1138 690 1151 680 1151 680 C 1151 680 1164 690 1164 706 Z" fill="var(--c-stone2)" opacity=".45"/>
      <rect x="1196" y="640" width="14" height="118" fill="var(--c-stone)"/>
      <rect x="1190" y="660" width="26" height="7" fill="var(--c-stone2)"/>
      <rect x="1190" y="700" width="26" height="6" fill="var(--c-stone2)" opacity=".8"/>
      <path d="M1194 640 L1203 612 L1212 640 Z" fill="var(--c-accent2)"/>
      <path d="M1203 612 V600" stroke="var(--c-accent3)" stroke-width="2.4"/>
      <rect x="1240" y="690" width="62" height="68" fill="var(--c-mid2)"/>
      <path d="M1236 692 C 1236 668 1271 654 1271 654 C 1271 654 1306 668 1306 692 Z" fill="var(--c-stone)"/>
      <path d="M1258 692 C 1258 678 1271 668 1271 668 C 1271 668 1284 678 1284 692 Z" fill="var(--c-stone2)" opacity=".4"/>
      <g class="lights-layer" fill="#ffd98a"><path d="M1136 758 V738 Q 1144 726 1152 738 V758 Z M1162 758 V738 Q 1170 726 1178 738 V758 Z M1200 686 V670 Q 1203 662 1206 670 V686 Z M1200 724 V708 Q 1203 700 1206 708 V724 Z M1254 758 V740 Q 1263 728 1272 740 V758 Z M1284 758 V740 Q 1293 728 1302 740 V758 Z"/></g>
      <path d="M1124 716 H1178 M1240 702 H1302" stroke="var(--c-stone2)" stroke-width="4" opacity=".7"/>
    </g>
    <g>
      <rect x="1372" y="604" width="44" height="154" fill="var(--c-mid)"/>
      <rect x="1372" y="604" width="12" height="154" fill="var(--c-light)" opacity=".4"/>
      <path d="M1370 606 L1394 580 L1418 606 Z" fill="var(--c-glass)"/>
      <rect x="1378" y="620" width="32" height="6" fill="var(--c-stone2)" opacity=".7"/>
      ${facade(1378, 634, 32, 116, { cols: 3, rows: 6, mx: 3, my: 4, gx: 4, gy: 7, lit: 0.45, seed: 623 })}
      <g class="lights-layer">${facade(1378, 634, 32, 116, { cols: 3, rows: 6, mx: 3, my: 4, gx: 4, gy: 7, lit: 0.8, seed: 624 })}</g>
    </g>
    <g fill="var(--c-mid)">
      <rect x="842" y="708" width="46" height="50"/>
      <path d="M838 710 C 838 686 865 674 865 674 C 865 674 892 686 892 710 Z"/>
      <rect x="906" y="656" width="12" height="102"/>
      <rect x="901" y="676" width="22" height="6"/>
      <path d="M904 656 Q 912 634 920 656 Z" fill="var(--c-accent2)"/>
      <rect x="650" y="718" width="40" height="40"/>
      <path d="M646 720 C 646 700 670 692 670 692 C 670 692 694 700 694 720 Z"/>
      <path d="M670 694 V684" stroke="var(--c-accent3)" stroke-width="3"/>
    </g>
    <g class="lights-layer" fill="#ffd98a">
      ${townLights}
      <path d="M850 750 V738 Q 858 728 866 738 V750 Z M872 750 V738 Q 880 728 888 738 V750 Z"/>
      <path d="M658 756 V744 Q 664 734 670 744 V756 Z M678 756 V744 Q 684 734 690 744 V756 Z"/>
      <path d="M908 700 V686 Q 912 678 916 686 V700 Z"/>
      <circle cx="865" cy="694" r="4"/>
      <circle cx="670" cy="708" r="3.4"/>
    </g>
    <g>
      <ellipse class="lamp-glow" cx="1332" cy="460" rx="60" ry="70" opacity=".5"/>
      <path d="M1322 760 L1324 500 H1340 L1342 760 Z" fill="var(--c-stone)"/>
      <path d="M1322 760 L1324 500 H1329 L1328 760 Z" fill="var(--c-light)" opacity=".5"/>
      ${towerLattice}
      <path d="M1306 500 C 1312 480 1326 472 1332 472 C 1338 472 1352 480 1358 500 L 1346 512 H 1318 Z" fill="var(--c-stone2)"/>
      <path d="M1314 470 H1350 M1318 478 H1346" stroke="var(--c-stone2)" stroke-width="4"/>
      <path d="M1332 470 V444" stroke="var(--c-steel2)" stroke-width="3"/>
      <g class="lights-layer">
        <path d="M1310 500 C 1316 482 1327 476 1332 476 C 1337 476 1348 482 1354 500 Z" fill="#ffd98a"/>
        <circle cx="1332" cy="560" r="3" fill="#ffd98a"/><circle cx="1332" cy="604" r="3" fill="#ffd98a"/><circle cx="1332" cy="648" r="3" fill="#ffd98a"/><circle cx="1332" cy="692" r="3" fill="#ffd98a"/>
      </g>
    </g>
    <g>
      <ellipse class="lamp-glow" cx="478" cy="650" rx="60" ry="50" opacity=".5"/>
      <rect x="420" y="706" width="116" height="52" fill="var(--c-stone)"/>
      <rect x="420" y="706" width="116" height="7" fill="var(--c-light)" opacity=".6"/>
      <g fill="var(--c-arch)">${mqWindows}</g>
      <g class="lights-layer" fill="#ffd98a">${mqWindows}</g>
      <rect x="442" y="688" width="72" height="20" fill="var(--c-stone)"/>
      <path d="M440 688 C 440 656 462 642 478 640 C 494 642 516 656 516 688 Z" fill="var(--c-light)"/>
      <path d="M478 640 V632" stroke="var(--c-accent3)" stroke-width="2.6"/>
      <rect x="406" y="632" width="8" height="76" fill="var(--c-light)"/>
      <rect x="402" y="622" width="16" height="12" fill="var(--c-stone2)"/>
      <path d="M406 622 Q 410 604 414 622 Z" fill="var(--c-accent2)"/>
      <rect x="542" y="632" width="8" height="76" fill="var(--c-light)"/>
      <rect x="538" y="622" width="16" height="12" fill="var(--c-stone2)"/>
      <path d="M542 622 Q 546 604 550 622 Z" fill="var(--c-accent2)"/>
      ${merlons}
    </g>
    ${skyline({ x: 1360, end: 1640, base: 758, minW: 32, maxW: 58, minH: 64, maxH: 186, fills: ["var(--c-mid)", "var(--c-mid2)", "var(--c-glass)", "var(--c-brick)"], win: true, winX: 14, winY: 20, seed: 622 })}
  </g>
  <g id="l-city-mid">
    <g transform="translate(1246 762) scale(1.08)">
      <ellipse cx="8" cy="6" rx="164" ry="12" fill="var(--c-dark)" opacity=".24"/>
      <path d="M-120 4 C -104 -8 -76 -16 -36 -16 L 128 -12 C 146 -10 154 2 146 8 Z" fill="var(--c-sph2)" opacity=".5"/>
      <path d="M-84 0 C -92 -20 -82 -44 -58 -52 C -46 -56 -28 -52 -18 -40 C -6 -30 10 -28 34 -28 C 82 -28 118 -24 138 -6 L 142 2 L -84 2 Z" fill="var(--c-sph)"/>
      <path d="M-84 0 C -90 -14 -90 -30 -78 -40 L -62 -38 C -70 -26 -70 -12 -64 0 Z" fill="var(--c-sph2)" opacity=".6"/>
      <path d="M-66 2 C -58 -14 -34 -20 -8 -18 L 14 -12 C -8 -8 -28 0 -38 4 Z" fill="var(--c-light)" opacity=".45"/>
      <path d="M-18 -40 C -6 -30 10 -28 34 -28 C 82 -28 118 -24 138 -6 L 142 2 L 104 2 C 104 -12 84 -22 54 -24 C 26 -26 6 -30 -8 -44 Z" fill="var(--c-sph2)" opacity=".45"/>
      <path d="M-72 -52 C -72 -78 -62 -98 -48 -106 C -34 -98 -22 -78 -22 -52 Z" fill="var(--c-sph)"/>
      <path d="M-72 -52 C -72 -78 -62 -98 -48 -106 C -40 -100 -36 -92 -34 -84 C -44 -86 -56 -78 -60 -52 Z" fill="var(--c-arch)" opacity=".2"/>
      <path d="M-74 -50 C -78 -62 -74 -76 -64 -84 M-22 -50 C -18 -62 -22 -76 -32 -84" fill="none" stroke="var(--c-sph2)" stroke-width="4" stroke-linecap="round" opacity=".65"/>
      <path d="M-64 -100 C -56 -102 -46 -96 -42 -86 L -40 -60 C -46 -54 -58 -54 -64 -60 L -66 -86 C -66 -92 -66 -98 -64 -100 Z" fill="var(--c-light)"/>
      <path d="M-62 -88 l20 -2 M-62 -80 l20 -2 M-61 -72 l18 -2" stroke="var(--c-arch)" stroke-width="2" opacity=".38"/>
      <path d="M-58 -86 l3 -4 l3 4 Z" fill="var(--c-arch)" opacity=".5"/>
      <path d="M-55 -70 l-3 3" stroke="var(--c-arch)" stroke-width="2" stroke-linecap="round" opacity=".6"/>
      <path d="M-74 -58 C -66 -50 -40 -50 -24 -56" fill="none" stroke="var(--c-arch)" stroke-width="3" opacity=".45"/>
      <path d="M-84 -2 C -74 2 -50 4 -30 2" fill="none" stroke="var(--c-sph2)" stroke-width="3" opacity=".5"/>
      <path d="M-30 2 C -26 -10 -10 -18 8 -16 C 24 -12 30 -2 30 4 Z" fill="var(--c-sph2)" opacity=".8"/>
      <path d="M-26 0 C -22 -8 -8 -14 6 -12" fill="none" stroke="var(--c-light)" stroke-width="3" opacity=".55"/>
      <path d="M-110 4 l12 8 M-96 4 l10 8" stroke="var(--c-sph2)" stroke-width="3" stroke-linecap="round" opacity=".6"/>
    </g>
    ${palm(1078, 762, 0.62, { flip: true })}
    ${palm(1464, 764, 0.74)}
    ${palm(1538, 768, 0.8)}
    ${palm(1610, 762, 0.66, { flip: true })}
    ${bush(1452, 768, 0.6)}
    ${bush(1580, 771, 0.74)}
    ${lampPost(1016, 754, 0.84, { side: 1 })}
    ${lampPost(1424, 754, 0.84, { side: -1 })}
  </g>
  <g id="l-city-near"></g>
  <g id="l-city-front">
    <defs>
      <linearGradient id="cairo-ground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--c-ground)"/><stop offset="1" stop-color="var(--c-ground2)"/></linearGradient>
    </defs>
    <rect x="-40" y="756" width="1680" height="148" fill="url(#cairo-ground)"/>
    <path d="M-40 760 H1640" stroke="var(--c-light)" stroke-width="5" opacity=".35"/>
    <path d="M-40 824 Q 200 808 420 820 Q 660 834 900 816 Q 1160 800 1400 820 Q 1540 830 1640 818 L 1640 858 Q 1400 870 1140 854 Q 880 840 620 858 Q 340 874 -40 854 Z" fill="var(--c-dune)" opacity=".5"/>
    <g>${ripplesSand}</g>
    <g>${sand}</g>
    <g>${stones}</g>
    <g fill="none" stroke="var(--c-arch)" stroke-width="2.2" stroke-linecap="round" opacity=".2">
      <path d="M-20 806 q 50 -8 100 -2 M840 810 q 60 -8 120 0 M1340 800 q 60 -8 120 0 M460 840 q 40 -6 80 -2"/>
    </g>
    ${puddles([[770, 836, 44, 6], [1006, 840, 64, 8], [1180, 834, 38, 5], [900, 846, 48, 7]])}
    ${tent(240, 844, 1.0)}
    ${camel(704, 832, 0.92, "var(--c-accent)")}
    ${camel(792, 838, 1.02, "var(--c-accent2)")}
    ${camel(884, 834, 0.86, "var(--c-accent3)")}
    ${person(944, 840, 0.94)}
    ${person(978, 844, 0.8)}
    ${person(1124, 842, 0.9)}
    ${person(1160, 846, 0.72)}
    <g transform="translate(470 854)">
      <ellipse cx="0" cy="4" rx="34" ry="5" fill="var(--c-dark)" opacity=".2"/>
      <path d="M-22 2 C -24 -12 -14 -22 -2 -24 H 8 C 6 -12 10 -6 14 2 Z" fill="var(--c-accent)"/>
      <path d="M-20 -8 C -14 -18 0 -20 8 -18" fill="none" stroke="var(--c-light)" stroke-width="3" opacity=".5"/>
      <rect x="-8" y="-30" width="7" height="8" fill="var(--c-stone2)"/>
      <path d="M22 2 C 24 -8 30 -14 32 -22 M26 2 C 28 -6 34 -10 36 -16" fill="none" stroke="var(--c-camel2)" stroke-width="3.4" stroke-linecap="round"/>
    </g>
    <g transform="translate(1470 852)">
      <ellipse cx="0" cy="3" rx="26" ry="4" fill="var(--c-dark)" opacity=".18"/>
      <path d="M-16 2 C -18 -8 -10 -16 -2 -16 C 6 -16 14 -8 14 2 Z" fill="var(--c-accent2)"/>
      <rect x="-5" y="-20" width="9" height="6" rx="1.5" fill="var(--c-stone2)"/>
    </g>
    <g transform="translate(592 838)">
      <path d="M-36 0 L-30 -58 M36 0 L30 -58" stroke="var(--c-wood)" stroke-width="3.4"/>
      <path d="M-38 -60 Q 0 -76 38 -60 L30 -48 H-30 Z" fill="var(--c-accent2)"/>
      <path d="M-14 -62 l10 -5 l10 5 l10 -5 l10 5 l10 -5" fill="none" stroke="var(--c-cream)" stroke-width="4"/>
      <rect x="-38" y="-22" width="76" height="8" rx="2" fill="var(--c-wood)"/>
      <rect x="-34" y="-14" width="68" height="12" fill="var(--c-cream)" opacity=".85"/>
      <g fill="var(--c-accent)"><circle cx="-24" cy="-24" r="4.6"/><circle cx="-12" cy="-25" r="4.6"/><circle cx="0" cy="-24" r="4.6"/><circle cx="12" cy="-25" r="4.6"/><circle cx="24" cy="-24" r="4.6"/></g>
      <g fill="var(--c-wood2)"><rect x="-34" y="-38" width="10" height="8" rx="1.5"/><rect x="-22" y="-38" width="10" height="8" rx="1.5"/><rect x="-10" y="-38" width="10" height="8" rx="1.5"/></g>
      <g fill="var(--c-accent2)"><rect x="2" y="-38" width="10" height="8" rx="1.5"/><rect x="14" y="-38" width="10" height="8" rx="1.5"/><rect x="26" y="-38" width="10" height="8" rx="1.5"/></g>
      <g class="lamp"><circle cx="38" cy="-56" r="4"/></g><g class="lamp-glow"><circle cx="38" cy="-56" r="20"/></g>
      ${person(62, 2, 0.82, "var(--c-cream)")}
    </g>
    ${palm(520, 786, 0.86)}
    ${palm(1516, 788, 0.92, { flip: true })}
    <g class="lamp-glow"><circle cx="357" cy="822" r="70"/></g>
    <rect x="-40" y="856" width="1680" height="44" fill="var(--c-water)"/>
    <rect x="-40" y="880" width="1680" height="20" fill="var(--c-water2)" opacity=".5"/>
    <path d="M-40 858 H1640" stroke="var(--c-light)" stroke-width="3.4" opacity=".65"/>
    <path d="M-40 863 H1640" stroke="var(--c-stone2)" stroke-width="5" opacity=".4"/>
    <g fill="none" stroke="var(--c-light)" stroke-width="2.8" stroke-linecap="round" opacity=".5">
      <path d="M20 870 q 16 -5 32 0 M160 886 q 18 -5 36 0 M360 874 q 16 -5 32 0 M560 890 q 18 -5 36 0 M1080 878 q 16 -5 32 0 M1320 890 q 18 -5 36 0 M1520 872 q 16 -5 32 0"/>
    </g>
    <g fill="none" stroke="var(--c-green2)" stroke-width="2.6" stroke-linecap="round" opacity=".8">
      <path d="M120 858 l-4 -16 M124 858 l1 -20 M128 858 l4 -15 M640 858 l-4 -14 M644 858 l1 -18 M648 858 l4 -13 M1436 858 l-4 -14 M1440 858 l1 -18 M1444 858 l4 -13"/>
    </g>
    <g class="water-shimmer" fill="none" stroke="var(--water-shine)" stroke-width="2.6" stroke-linecap="round" opacity=".5">
      <path style="--delay:-1s" d="M620 870 H700"/><path style="--delay:-3.2s" d="M1120 876 H1196"/><path style="--delay:-2.1s" d="M1010 890 H1090"/><path style="--delay:-4.3s" d="M300 888 H370"/><path style="--delay:-1.6s" d="M1440 872 H1510"/><path style="--delay:-2.7s" d="M760 894 H830"/>
    </g>
    <ellipse id="l-lake-reflection" cx="0" cy="878" rx="60" ry="58" fill="url(#l-glow-reflection)"/>
    ${felucca(938, 892, 1.0, false)}
    ${felucca(1340, 884, 0.72, true)}
    <g transform="translate(256 886)">
      <g class="city-bob" style="--bob-dur:4.8s">
        <ellipse cx="0" cy="6" rx="48" ry="5" fill="var(--c-water2)" opacity=".4"/>
        <path d="M-44 -2 C -34 6 34 6 46 -6 L38 -9 H-38 Z" fill="var(--c-wood)"/>
        <path d="M-40 -3 C -32 3 30 3 42 -6 L38 -8 H-36 Z" fill="var(--c-camel)" opacity=".7"/>
        <path d="M-30 -4 V-32 M0 -4 V-38 M28 -6 V-30" stroke="var(--c-dark)" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M-18 -4 l6 14 M12 -4 l-6 14" stroke="var(--c-wood2)" stroke-width="2.6" stroke-linecap="round"/>
      </g>
    </g>
  </g>`;
}

function marrakechArt() {
  const random = rng(1070);
  const atlasPts = [[-40, 622], [110, 590], [210, 548], [300, 566], [415, 604], [540, 520], [650, 588], [790, 540], [905, 598], [1050, 512], [1170, 586], [1300, 544], [1400, 590], [1500, 540], [1640, 590]];
  const peakPts = [[210, 548], [300, 566], [540, 520], [790, 540], [1050, 512], [1300, 544], [1500, 540]];
  let peaks = "";
  let peakCracks = "";
  for (const [px, py] of peakPts) {
    peaks += `<path d="M${px} ${py} L${px + 28} ${py + 42} L${px + 13} ${py + 36} L${px + 2} ${py + 46} L${px - 12} ${py + 32} Z" fill="var(--c-light)" opacity=".26"/>`;
    peaks += `<path d="M${px} ${py} L${px - 30} ${py + 50} L${px - 10} ${py + 38} L${px + 2} ${py + 46} Z" fill="var(--c-atlas2)" opacity=".55"/>`;
    peakCracks += `<path d="M${px + 2} ${py + 14} L${px + 12} ${py + 40} M${px - 4} ${py + 20} L${px - 16} ${py + 44} M${px + 16} ${py + 34} L${px + 32} ${py + 56}" fill="none" stroke="var(--c-arch)" stroke-width="2.2" opacity=".22"/>`;
  }
  let atlasShade = "";
  for (let i = 0; i < 10; i += 1) atlasShade += `<path d="M${n(60 + i * 160)} ${n(668 + (i % 3) * 8)} L${n(104 + i * 160)} 704" stroke="var(--c-arch)" stroke-width="3" opacity=".16"/>`;
  let foothillTrees = "";
  const footRandom = rng(1071);
  for (let i = 0; i < 30; i += 1) {
    const tx = -20 + footRandom() * 1640;
    const ty = 672 + footRandom() * 26;
    const ts = 0.7 + footRandom() * 0.8;
    foothillTrees += `<g transform="translate(${n(tx)} ${n(ty)}) scale(${n(ts)})"><rect x="-1.6" y="-14" width="3.2" height="15" fill="var(--c-wood)"/><ellipse cx="0" cy="-24" rx="13" ry="15" fill="var(--c-oasis)"/><ellipse cx="-7" cy="-20" rx="8" ry="10" fill="var(--c-oasis2)" opacity=".7"/><ellipse cx="6" cy="-30" rx="7" ry="8" fill="var(--c-leaf)" opacity=".7"/></g>`;
  }
  let wallDetail = "";
  for (const wx of [62, 190, 322, 420, 560, 650, 800, 1060, 1160, 1290, 1336, 1470, 1560]) wallDetail += `<path d="M${wx} 722 v20 M${wx + 8} 722 v20" stroke="var(--c-dark)" stroke-width="3" stroke-linecap="round" opacity=".34"/>`;
  let wallBands = `<g fill="var(--c-light)" opacity=".14"><rect x="-40" y="712" width="1680" height="2.6"/><rect x="-40" y="730" width="1680" height="2.2"/><rect x="-40" y="744" width="1680" height="2.2"/></g><g fill="var(--c-arch)" opacity=".12"><rect x="-40" y="714.6" width="1680" height="2"/><rect x="-40" y="732.2" width="1680" height="2"/></g>`;
  let wallLamps = "";
  for (const lx of [196, 384, 620, 760, 1090, 1186, 1312, 1470]) wallLamps += `<g><path d="M${lx} 692 v12" stroke="var(--c-dark)" stroke-width="2.4"/><path d="M${lx - 4} 704 h8 l2 12 h-12 Z" fill="var(--c-accent3)"/><g class="lamp"><path d="M${lx - 4} 704 h8 l2 12 h-12 Z"/></g><g class="lamp-glow"><circle cx="${lx}" cy="711" r="20"/></g></g>`;
  let wallFlags = "";
  for (const [fx, fy] of [[352, 662], [700, 664], [1432, 650]]) wallFlags += `<g><path d="M${fx} 690 V${fy}" stroke="var(--c-wood)" stroke-width="3"/><path d="M${fx + 1} ${fy} l24 7 l-24 8 Z" fill="var(--c-accent)"/></g>`;
  let wallVines = `<g fill="var(--c-leaf)" opacity=".85"><ellipse cx="448" cy="698" rx="18" ry="8"/><ellipse cx="462" cy="692" rx="12" ry="7"/><ellipse cx="90" cy="696" rx="16" ry="7"/><ellipse cx="1262" cy="698" rx="18" ry="8"/><ellipse cx="1246" cy="692" rx="11" ry="7"/></g><g fill="var(--c-accent)"><circle cx="442" cy="694" r="3.4"/><circle cx="454" cy="690" r="3"/><circle cx="466" cy="688" r="3.2"/><circle cx="86" cy="691" r="3"/><circle cx="96" cy="694" r="2.8"/><circle cx="1258" cy="692" r="3.2"/><circle cx="1270" cy="694" r="2.8"/></g>`;
  let wallText = `<g fill="none" stroke="var(--c-arch)" stroke-width="2" opacity=".38"><path d="M104 760 l14 -14 l14 14 l-14 14 Z M160 760 l14 -14 l14 14 l-14 14 Z M580 760 l12 -12 l12 12 l-12 12 Z M620 760 l12 -12 l12 12 l-12 12 Z M660 760 l12 -12 l12 12 l-12 12 Z M700 760 l12 -12 l12 12 l-12 12 Z M740 760 l12 -12 l12 12 l-12 12 Z M780 760 l12 -12 l12 12 l-12 12 Z"/></g>`;
  const hf = ["var(--c-pink)", "var(--c-cream)", "var(--c-ocre)", "var(--c-glazed)"];
  let row = "";
  let hx = 396;
  let hi = 0;
  while (hx < 1560) {
    if (hx > 850 && hx < 968) { hx = 968; continue; }
    const hw = 54 + random() * 20;
    const hh = 60 + random() * 34;
    const top = 740 - hh;
    row += `<rect x="${n(hx)}" y="${n(top)}" width="${n(hw)}" height="${n(hh)}" fill="${hf[hi % hf.length]}"/>`;
    row += `<rect x="${n(hx + hw * 0.84)}" y="${n(top)}" width="${n(hw * 0.16)}" height="${n(hh)}" fill="var(--c-dark)" opacity=".14"/>`;
    for (let m = 0; m < 4; m += 1) row += `<rect x="${n(hx + 3 + m * (hw / 4))}" y="${n(top - 7)}" width="${n(hw / 7)}" height="7" fill="${hf[hi % hf.length]}"/>`;
    row += facade(hx + 6, top + 12, hw - 12, hh - 26, { cols: 3, rows: 2, mx: 5, my: 5, gx: 6, gy: 7, lit: 0.56, seed: 1100 + hi });
    row += `<rect x="${n(hx + 6)}" y="${n(top + 10)}" width="${n(hw - 12)}" height="4" fill="var(--c-light)" opacity=".4"/>`;
    hx += hw + 2;
    hi += 1;
  }
  let merlons = "";
  for (let x = -30; x < 1630; x += 26) merlons += `<rect x="${x}" y="688" width="14" height="12" fill="var(--c-ocre2)"/>`;
  let minaretArches = "";
  for (let i = 0; i < 3; i += 1) minaretArches += `<path d="M${878 + i * 17} 500 V478 Q${885 + i * 17} 466 ${892 + i * 17} 478 V500 Z"/>`;
  let minaretArches2 = "";
  for (let i = 0; i < 3; i += 1) minaretArches2 += `<path d="M${878 + i * 17} 596 V574 Q${885 + i * 17} 562 ${892 + i * 17} 574 V596 Z"/>`;
  let zTiles = "";
  for (let i = 0; i < 8; i += 1) zTiles += `<rect x="${868 + i * 8}" y="422" width="7" height="10" fill="${i % 2 ? "var(--c-glazed)" : "var(--c-cream)"}"/><rect x="${868 + i * 8}" y="652" width="7" height="10" fill="${i % 2 ? "var(--c-accent3)" : "var(--c-glazed)"}"/>`;
  let gateMerlons = "";
  for (let i = 0; i < 5; i += 1) gateMerlons += `<rect x="${104 + i * 20}" y="640" width="12" height="12" fill="var(--c-ocre)"/>`;
  let towerMerlons = "";
  for (let i = 0; i < 4; i += 1) towerMerlons += `<rect x="${237 + i * 16}" y="650" width="10" height="8" fill="var(--c-ocre2)"/>`;
  for (let i = 0; i < 4; i += 1) towerMerlons += `<rect x="${1376 + i * 18}" y="636" width="11" height="8" fill="var(--c-ocre2)"/>`;
  let stallStripes = "";
  for (let i = 0; i < 6; i += 1) stallStripes += `<path d="M${-66 + i * 22} -46 L${-56 + i * 22} -66 H${-34 + i * 22} L${-44 + i * 22} -46 Z" fill="${i % 2 ? "var(--c-cream)" : "var(--c-accent)"}"/>`;
  const lantern = (x, base, s) => `
    <g transform="translate(${x} ${base}) scale(${s})">
      <ellipse cx="0" cy="2" rx="14" ry="3" fill="var(--c-dark)" opacity=".22"/>
      <rect x="-9" y="-6" width="18" height="6" rx="2" fill="var(--c-dark)"/>
      <path d="M0 -6 V-112" stroke="var(--c-dark)" stroke-width="5"/>
      <path d="M0 -112 H34 M34 -112 V-96" fill="none" stroke="var(--c-dark)" stroke-width="4" stroke-linecap="round"/>
      <path d="M14 -112 l20 -14 l20 14 Z" fill="var(--c-dark)"/>
      <g class="lamp-glow"><ellipse cx="34" cy="-74" rx="36" ry="44"/></g>
      <path d="M22 -96 H46 L42 -58 H26 Z" fill="var(--c-accent3)"/>
      <g class="lamp" fill="var(--c-accent3)"><path d="M22 -96 H46 L42 -58 H26 Z"/></g>
      <path d="M24 -96 L28 -58 M36 -96 L32 -58 M46 -96 L42 -58 M22 -96 L36 -58" stroke="var(--c-dark)" stroke-width="2" opacity=".55" fill="none"/>
      <path d="M22 -96 H46 M26 -58 H42" stroke="var(--c-dark)" stroke-width="4"/>
      <path d="M34 -58 V-46 M34 -46 l-4 8 M34 -46 l4 8" stroke="var(--c-dark)" stroke-width="2.4" stroke-linecap="round" fill="none"/>
    </g>`;
  const orangeTree = (x, base, s) => `
    <g transform="translate(${x} ${base}) scale(${s})">
      <ellipse cx="2" cy="2" rx="40" ry="7" fill="var(--c-dark)" opacity=".2"/>
      <path d="M-6 0 C-4 -26 -6 -44 -2 -66 L6 -66 C8 -44 6 -26 10 0 Z" fill="var(--c-wood)"/>
      <circle cx="-28" cy="-78" r="28" fill="var(--c-leaf)"/>
      <circle cx="26" cy="-82" r="30" fill="var(--c-leaf)"/>
      <circle cx="0" cy="-104" r="32" fill="var(--c-leaf2)"/>
      <circle cx="-10" cy="-82" r="26" fill="var(--c-leaf)"/>
      <g fill="var(--c-orange)"><circle cx="-30" cy="-86" r="5"/><circle cx="-12" cy="-108" r="5"/><circle cx="8" cy="-92" r="5"/><circle cx="24" cy="-74" r="5"/><circle cx="34" cy="-96" r="4.6"/><circle cx="-2" cy="-122" r="4.6"/><circle cx="14" cy="-112" r="4.4"/><circle cx="-22" cy="-70" r="4.6"/></g>
      <g fill="var(--c-light)" opacity=".55"><circle cx="-32" cy="-88" r="1.6"/><circle cx="-14" cy="-110" r="1.6"/><circle cx="6" cy="-94" r="1.6"/><circle cx="22" cy="-76" r="1.6"/><circle cx="-4" cy="-124" r="1.6"/></g>
    </g>`;
  const rugStall = (x, y, s) => `
    <g transform="translate(${x} ${y}) scale(${s})">
      <ellipse cx="0" cy="6" rx="86" ry="6" fill="var(--c-dark)" opacity=".2"/>
      <path d="M-72 4 V-66 M72 4 V-66" stroke="var(--c-wood)" stroke-width="6"/>
      <path d="M-82 -66 Q 0 -86 82 -66" fill="none" stroke="var(--c-wood)" stroke-width="7" stroke-linecap="round"/>
      <path d="M-70 -68 l20 -14 l28 2 l28 -2 l26 14 l-10 10 h-82 Z" fill="var(--c-accent2)"/>
      <path d="M-62 -58 H-26 V-8 H-62 Z" fill="var(--c-accent)"/>
      <path d="M-56 -52 H-32 V-14 H-56 Z" fill="var(--c-cream)"/>
      <path d="M-44 -48 L-37 -34 L-44 -20 L-51 -34 Z" fill="var(--c-accent)"/>
      <path d="M-20 -58 H18 V-8 H-20 Z" fill="var(--c-accent3)"/>
      <path d="M-14 -52 H12 V-14 H-14 Z" fill="var(--c-glazed)"/>
      <path d="M-1 -46 L11 -34 L-1 -22 L-13 -34 Z" fill="var(--c-cream)"/>
      <path d="M24 -58 H60 V-8 H24 Z" fill="var(--c-glazed)"/>
      <path d="M30 -52 H54 V-14 H30 Z" fill="var(--c-cream)"/>
      <path d="M42 -48 L50 -34 L42 -20 L34 -34 Z" fill="var(--c-accent)"/>
      <g fill="var(--c-accent3)"><circle cx="-62" cy="-58" r="3"/><circle cx="-26" cy="-58" r="3"/><circle cx="-20" cy="-58" r="3"/><circle cx="18" cy="-58" r="3"/><circle cx="24" cy="-58" r="3"/><circle cx="60" cy="-58" r="3"/></g>
      <path d="M-62 -58 V-8 M-26 -58 V-8 M-20 -58 V-8 M18 -58 V-8 M24 -58 V-8 M60 -58 V-8" stroke="var(--c-wood)" stroke-width="3" opacity=".5"/>
      <g class="lamp-glow"><circle cx="0" cy="-40" r="46"/></g>
      <g class="lamp"><circle cx="-4" cy="-76" r="5"/><circle cx="22" cy="-74" r="5"/></g>
      <path d="M-4 -71 V-66 M22 -69 V-64" stroke="var(--c-dark)" stroke-width="2"/>
    </g>`;
  const fountain = (x, y, s) => `
    <g transform="translate(${x} ${y}) scale(${s})">
      <ellipse cx="0" cy="5" rx="126" ry="14" fill="var(--c-dark)" opacity=".2"/>
      <path d="M-110 -8 L-92 -46 H92 L110 -8 Z" fill="var(--c-stone)"/>
      <path d="M-110 -8 L-92 -46 H-70 L-86 -8 Z" fill="var(--c-light)" opacity=".55"/>
      <path d="M-92 -46 H92 L98 -30 H-98 Z" fill="var(--c-stone2)" opacity=".45"/>
      <g fill="var(--c-glazed)"><rect x="-86" y="-24" width="14" height="9" rx="2"/><rect x="-66" y="-24" width="14" height="9" rx="2"/><rect x="-46" y="-24" width="14" height="9" rx="2"/><rect x="-26" y="-24" width="14" height="9" rx="2"/><rect x="-6" y="-24" width="14" height="9" rx="2"/><rect x="14" y="-24" width="14" height="9" rx="2"/><rect x="34" y="-24" width="14" height="9" rx="2"/><rect x="54" y="-24" width="14" height="9" rx="2"/><rect x="74" y="-24" width="14" height="9" rx="2"/></g>
      <g fill="var(--c-accent3)"><rect x="-76" y="-24" width="10" height="9" rx="2"/><rect x="-36" y="-24" width="10" height="9" rx="2"/><rect x="4" y="-24" width="10" height="9" rx="2"/><rect x="44" y="-24" width="10" height="9" rx="2"/></g>
      <ellipse cx="0" cy="-46" rx="94" ry="13" fill="var(--c-stone2)"/>
      <ellipse cx="0" cy="-44" rx="86" ry="10" fill="var(--c-water)"/>
      <ellipse cx="0" cy="-44" rx="60" ry="6" fill="var(--c-water2)" opacity=".5"/>
      <path d="M0 -44 V-84" stroke="var(--c-stone2)" stroke-width="8"/>
      <ellipse cx="0" cy="-86" rx="30" ry="7" fill="var(--c-stone)"/>
      <ellipse cx="0" cy="-88" rx="22" ry="5" fill="var(--c-water)"/>
      <path d="M0 -88 C -8 -100 -10 -110 -8 -118 M0 -88 C 8 -100 12 -108 14 -116 M0 -88 V-120" fill="none" stroke="var(--c-light)" stroke-width="3" stroke-linecap="round" opacity=".8"/>
      <g fill="var(--c-light)" opacity=".7"><circle cx="-14" cy="-114" r="2.4"/><circle cx="16" cy="-112" r="2.2"/><circle cx="2" cy="-124" r="2"/></g>
    </g>`;
  let zellige = "";
  for (let i = 0; i < 40; i += 1) {
    const zx = -20 + i * 42;
    zellige += `<rect x="${zx}" y="796" width="18" height="10" fill="${["var(--c-glazed)", "var(--c-accent3)", "var(--c-accent)", "var(--c-cream)"][i % 4]}" opacity=".8"/><rect x="${zx + 22}" y="796" width="14" height="10" fill="${["var(--c-cream)", "var(--c-glazed)", "var(--c-accent)", "var(--c-accent3)"][i % 4]}" opacity=".7"/>`;
  }
  let paving = "";
  for (let i = 0; i < 28; i += 1) paving += `<rect x="${n(-16 + random() * 1650)}" y="${n(804 + random() * 86)}" width="${n(12 + random() * 12)}" height="${n(5 + random() * 4)}" fill="var(--c-ground2)" opacity=".35"/>`;
  return `
  <g id="l-city-back">
    ${ridge([[-40, 646], [120, 612], [260, 628], [420, 604], [560, 622], [720, 600], [880, 622], [1040, 604], [1200, 616], [1360, 600], [1500, 616], [1640, 604]], 820, "var(--c-far)")}
    ${ridge([[-40, 592], [170, 560], [310, 580], [470, 550], [640, 592], [840, 556], [1020, 590], [1210, 558], [1390, 586], [1560, 556], [1640, 572]], 820, "var(--c-far2)", { opacity: 0.55 })}
    ${ridge(atlasPts, 820, "var(--c-atlas)")}
    <g>${peaks}</g>
    <g>${peakCracks}</g>
    ${ridge([[-40, 690], [190, 664], [400, 676], [600, 652], [820, 676], [1040, 652], [1260, 676], [1440, 656], [1640, 668]], 820, "var(--c-oasis)", { opacity: 0.62 })}
    ${ridge([[-40, 700], [220, 672], [460, 692], [700, 670], [940, 696], [1180, 674], [1400, 694], [1640, 672]], 820, "var(--c-atlas2)")}
    <g>${atlasShade}</g>
    <g>${foothillTrees}</g>
  </g>
  <g id="l-city-far">
    ${row}
    <g>
      <rect x="594" y="666" width="92" height="50" fill="var(--c-cream)"/>
      <rect x="594" y="666" width="12" height="50" fill="var(--c-light)" opacity=".5"/>
      <rect x="594" y="664" width="92" height="6" fill="var(--c-stone2)"/>
      <path d="M604 716 V690 Q616 678 628 690 V716 Z M650 716 V690 Q662 678 674 690 V716 Z" fill="var(--c-arch)"/>
      <path d="M612 668 C 612 636 630 622 640 618 C 650 622 668 636 668 668 Z" fill="var(--c-glazed)"/>
      <path d="M620 666 C 620 640 632 628 640 622" fill="none" stroke="var(--c-light)" stroke-width="2.6" opacity=".3"/>
      <path d="M640 618 V602" stroke="var(--c-accent3)" stroke-width="2.6"/>
      <circle cx="640" cy="600" r="3.4" fill="var(--c-accent3)"/>
      <g class="lights-layer" fill="#ffd98a"><path d="M604 716 V690 Q616 678 628 690 V716 Z M650 716 V690 Q662 678 674 690 V716 Z"/></g>
    </g>
    <g>
      <ellipse class="lamp-glow" cx="903" cy="560" rx="86" ry="150" opacity=".5"/>
      <rect x="862" y="736" width="80" height="22" fill="var(--c-ocre2)"/>
      <rect x="862" y="736" width="80" height="5" fill="var(--c-light)" opacity=".3"/>
      <path d="M854 738 h96 v-10 h-96 Z" fill="var(--c-stone2)"/><path d="M860 728 h84" stroke="var(--c-light)" stroke-width="2.4" opacity=".5"/>
      <rect x="878" y="380" width="48" height="356" fill="var(--c-ocre)"/>
      <rect x="878" y="380" width="14" height="356" fill="var(--c-light)" opacity=".3"/>
      <rect x="916" y="380" width="10" height="356" fill="var(--c-ocre2)" opacity=".6"/>
      <rect x="884" y="392" width="5" height="334" fill="var(--c-ocre2)" opacity=".45"/>
      <rect x="908" y="392" width="5" height="334" fill="var(--c-ocre2)" opacity=".45"/>
      <rect x="870" y="410" width="64" height="8" fill="var(--c-ocre2)"/>
      <rect x="870" y="436" width="64" height="4" fill="var(--c-ocre2)" opacity=".8"/>
      <rect x="870" y="548" width="64" height="8" fill="var(--c-ocre2)"/>
      <rect x="870" y="616" width="64" height="4" fill="var(--c-ocre2)" opacity=".8"/>
      <rect x="870" y="642" width="64" height="8" fill="var(--c-ocre2)"/>
      <rect x="870" y="704" width="64" height="8" fill="var(--c-ocre2)"/>
      <rect x="874" y="382" width="56" height="8" fill="var(--c-ocre2)"/>
      <g fill="var(--c-stone2)" opacity=".65"><rect x="890" y="446" width="8" height="30" rx="1"/><rect x="904" y="446" width="8" height="30" rx="1"/><rect x="890" y="562" width="8" height="32" rx="1"/><rect x="904" y="562" width="8" height="32" rx="1"/><rect x="890" y="654" width="8" height="24" rx="1"/><rect x="904" y="654" width="8" height="24" rx="1"/></g>
      <g fill="var(--c-arch)"><path d="M892 476 V452 Q894 444 896 452 V476 Z M908 476 V452 Q910 444 912 452 V476 Z M892 594 V572 Q894 564 896 572 V594 Z M908 594 V572 Q910 564 912 572 V594 Z"/></g>
      <g>${zTiles}</g>
      <g fill="none" stroke="var(--c-glazed)" stroke-width="2.4" opacity=".8"><path d="M870 540 H934 M870 608 H934 M870 636 H934"/></g>
      <g fill="var(--c-accent3)"><circle cx="902" cy="498" r="3"/><circle cx="902" cy="530" r="3"/><circle cx="902" cy="624" r="3"/></g>
      <g fill="var(--c-arch)">${minaretArches}${minaretArches2}</g>
      <g class="lights-layer" fill="#ffd98a">${minaretArches}${minaretArches2}</g>
      <rect x="886" y="336" width="32" height="46" fill="var(--c-ocre)"/>
      <rect x="886" y="336" width="9" height="46" fill="var(--c-light)" opacity=".3"/>
      <path d="M882 338 L902 306 L922 338 Z" fill="var(--c-glazed)"/>
      <path d="M886 336 L902 310 L906 336 Z" fill="var(--c-light)" opacity=".22"/>
      <path d="M890 378 V354 Q896 344 902 354 V378 Z M904 378 V354 Q910 344 916 354 V378 Z" fill="var(--c-arch)"/>
      <g class="lights-layer" fill="#ffd98a"><path d="M890 378 V354 Q896 344 902 354 V378 Z M904 378 V354 Q910 344 916 354 V378 Z"/></g>
      <path d="M902 306 V286" stroke="var(--c-accent3)" stroke-width="2.6"/>
      <circle cx="902" cy="284" r="5" fill="var(--c-accent3)"/>
      <circle cx="902" cy="274" r="3.8" fill="var(--c-accent3)"/>
      <circle cx="902" cy="266" r="2.8" fill="var(--c-accent3)"/>
      <path d="M900 280 l-1 -11 M905 280 l1 -11" stroke="var(--c-accent3)" stroke-width="2.4" stroke-linecap="round"/>
    </g>
    <rect x="-40" y="700" width="1680" height="58" fill="var(--c-ocre2)"/>
    <path d="M-40 706 H1640" stroke="var(--c-light)" stroke-width="4" opacity=".35"/>
    <path d="M-40 700 H1640" stroke="var(--c-dark)" stroke-width="6" opacity=".14"/>
    ${wallBands}
    ${wallDetail}
    ${wallText}
    <g stroke="var(--c-arch)" stroke-width="2" opacity=".18"><path d="M240 760 V712 M520 760 V712 M1140 760 V712 M1370 760 V712"/></g>
    <g>${merlons}</g>
    <g>${towerMerlons}</g>
    ${wallFlags}
    ${wallVines}
    ${wallLamps}
    <g fill="var(--c-ocre2)"><rect x="240" y="664" width="54" height="94"/><rect x="236" y="654" width="62" height="12"/><rect x="1380" y="650" width="62" height="108"/><rect x="1374" y="640" width="74" height="12"/></g>
    <rect x="1380" y="650" width="14" height="108" fill="var(--c-light)" opacity=".22"/>
    <rect x="240" y="664" width="12" height="94" fill="var(--c-light)" opacity=".22"/>
    <rect x="238" y="688" width="58" height="8" fill="var(--c-glazed)" opacity=".8"/>
    <rect x="1376" y="674" width="70" height="9" fill="var(--c-glazed)" opacity=".8"/>
    <path d="M262 722 V696 Q267 686 272 696 V722 Z M1410 720 V692 Q1418 678 1426 692 V720 Z" fill="var(--c-arch)"/>
    <g class="lights-layer" fill="#ffd98a"><path d="M262 722 V696 Q267 686 272 696 V722 Z M1410 720 V692 Q1418 678 1426 692 V720 Z"/><path d="M1400 744 V726 Q1406 716 1412 726 V744 Z"/></g>
    <g>
      <rect x="104" y="652" width="92" height="106" fill="var(--c-ocre)"/>
      <rect x="104" y="652" width="20" height="106" fill="var(--c-light)" opacity=".25"/>
      <rect x="176" y="652" width="20" height="106" fill="var(--c-ocre2)" opacity=".6"/>
      <g>${gateMerlons}</g>
      <rect x="100" y="666" width="100" height="9" fill="var(--c-cream)"/>
      <g fill="var(--c-glazed)"><rect x="104" y="668" width="10" height="6"/><rect x="124" y="668" width="10" height="6"/><rect x="144" y="668" width="10" height="6"/><rect x="164" y="668" width="10" height="6"/><rect x="184" y="668" width="10" height="6"/></g>
      <path d="M126 758 V716 C 126 680 174 680 174 716 V758 Z" fill="var(--c-arch)"/>
      <path d="M136 758 V720 C 136 696 164 696 164 720 V758 Z" fill="var(--c-accent2)" opacity=".45"/>
      <path d="M150 758 V728" stroke="var(--c-arch)" stroke-width="4" opacity=".6"/>
      <g class="lamp-glow"><circle cx="121" cy="702" r="22"/><circle cx="179" cy="702" r="22"/></g>
      <g class="lamp"><ellipse cx="121" cy="702" rx="6" ry="8"/><ellipse cx="179" cy="702" rx="6" ry="8"/></g>
      <path d="M121 690 V694 M121 710 V714 M179 690 V694 M179 710 V714" stroke="var(--c-accent3)" stroke-width="3"/>
    </g>
    <rect x="-40" y="748" width="1680" height="12" fill="var(--c-stone2)"/>
  </g>
  <g id="l-city-mid">
    ${palm(560, 766, 0.74, { flip: true })}
    ${palm(684, 762, 0.54)}
    ${orangeTree(466, 764, 0.62)}
    ${palm(1016, 766, 0.68)}
    ${blossomTree(1146, 764, 0.66)}
    ${palm(1258, 768, 0.76)}
    ${orangeTree(1392, 764, 0.62)}
    ${palm(1488, 764, 0.6)}
    ${orangeTree(1594, 764, 0.66)}
    ${lantern(770, 758, 0.92)}
    ${lampPost(836, 756, 0.84, { side: 1 })}
    ${lampPost(1034, 756, 0.84, { side: -1 })}
    ${lantern(1316, 756, 0.9)}
  </g>
  <g id="l-city-near"></g>
  <g id="l-city-front">
    <defs>
      <linearGradient id="marrakech-ground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--c-ground)"/><stop offset="1" stop-color="var(--c-ground2)"/></linearGradient>
    </defs>
    <rect x="-40" y="756" width="1680" height="148" fill="url(#marrakech-ground)"/>
    <path d="M-40 760 H1640" stroke="var(--c-light)" stroke-width="5" opacity=".35"/>
    <rect x="-40" y="790" width="1680" height="4" fill="var(--c-stone2)" opacity=".5"/>
    <g>${zellige}</g>
    <rect x="-40" y="806" width="1680" height="4" fill="var(--c-stone2)" opacity=".5"/>
    <g stroke="var(--c-ground2)" stroke-width="2" opacity=".26"><path d="M-40 852 H1640 M-40 890 H1640 M200 760 L140 900 M460 760 L430 900 M720 760 L710 900 M980 760 L990 900 M1240 760 L1270 900 M1500 760 L1550 900"/></g>
    <g>${paving}</g>
    ${puddles([[770, 868, 44, 7], [1006, 884, 64, 9], [1180, 876, 38, 6], [900, 892, 48, 8]])}
    ${rugStall(214, 862, 0.94)}
    ${rugStall(1552, 872, 0.78)}
    ${fountain(424, 882, 1.06)}
    <g>
      <path d="M560 786 Q 800 834 1064 790" fill="none" stroke="var(--c-wood)" stroke-width="2.6" opacity=".75"/>
      <path d="M560 786 l-10 -22 M1064 790 l10 -22" stroke="var(--c-wood)" stroke-width="4" stroke-linecap="round"/>
      ${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const t = (i + 0.5) / 8; const lx = n(560 + t * 504); const ly = n(786 + Math.sin(Math.PI * t) * 27 + 10); return `<g><path d="M${lx} ${n(ly - 12)} v6" stroke="var(--c-dark)" stroke-width="2"/><path class="lamp" d="M${n(lx - 5)} ${n(ly - 6)} h10 l3 12 h-16 Z"/><path d="M${n(lx - 5)} ${n(ly - 6)} h10 l3 12 h-16 Z" fill="var(--c-accent3)"/><g class="lamp-glow"><circle cx="${lx}" cy="${n(ly + 2)}" r="20"/></g></g>`; }).join("")}
    </g>
    <g transform="translate(836 872)">
      <ellipse cx="0" cy="8" rx="58" ry="6" fill="var(--c-dark)" opacity=".22"/>
      <rect x="-44" y="-24" width="88" height="26" rx="3" fill="var(--c-wood)"/>
      <rect x="-48" y="-28" width="96" height="6" rx="2" fill="var(--c-stone2)"/>
      <circle cx="-30" cy="2" r="11" fill="var(--c-dark)"/><circle cx="-30" cy="2" r="4.4" fill="var(--c-stone)"/>
      <circle cx="30" cy="2" r="11" fill="var(--c-dark)"/><circle cx="30" cy="2" r="4.4" fill="var(--c-stone)"/>
      <path d="M-40 -28 V-58 M40 -28 V-58" stroke="var(--c-wood)" stroke-width="4"/>
      <path d="M-46 -58 L-40 -74 H40 L46 -58 Z" fill="var(--c-accent2)"/>
      <path d="M-46 -58 L-40 -74 H-16 L-22 -58 Z" fill="var(--c-light)" opacity=".35"/>
      <g fill="var(--c-orange)"><circle cx="-26" cy="-34" r="6"/><circle cx="-14" cy="-36" r="6"/><circle cx="-2" cy="-34" r="6"/><circle cx="10" cy="-36" r="6"/><circle cx="22" cy="-34" r="6"/><circle cx="-20" cy="-42" r="5.6"/><circle cx="-8" cy="-44" r="5.6"/><circle cx="4" cy="-42" r="5.6"/><circle cx="16" cy="-44" r="5.6"/><circle cx="-14" cy="-50" r="5.2"/><circle cx="-2" cy="-52" r="5.2"/><circle cx="10" cy="-50" r="5.2"/></g>
      <g fill="var(--c-leaf)"><ellipse cx="-2" cy="-57" rx="11" ry="4"/></g>
      <rect x="-44" y="-16" width="88" height="4" fill="var(--c-light)" opacity=".3"/>
      <g fill="var(--c-light)"><rect x="30" y="-22" width="7" height="10" rx="1.5"/><rect x="39" y="-22" width="7" height="10" rx="1.5"/></g>
      <path d="M-70 -34 L-46 -38 V-20 L-70 -16 Z" fill="var(--c-accent3)"/>
      <path d="M-70 -34 L-46 -38" stroke="var(--c-light)" stroke-width="2" opacity=".5"/>
    </g>
    <g>
      <g transform="translate(716 876)">
        <ellipse cx="0" cy="4" rx="20" ry="4" fill="var(--c-dark)" opacity=".2"/>
        <path d="M-15 -30 q 8 -10 15 -1 q 7 -9 15 1" fill="none" stroke="var(--c-wood)" stroke-width="5" stroke-linecap="round"/>
        <rect x="-10" y="-8" width="20" height="10" rx="3" fill="var(--c-accent)"/><rect x="-10" y="-8" width="20" height="3" rx="1.5" fill="var(--c-light)" opacity=".5"/>
      </g>
      ${person(684, 880, 0.88, "var(--c-cream)")}
      ${person(752, 882, 0.84, "var(--c-glazed)")}
      ${person(716, 884, 0.62, "var(--c-accent3)")}
      ${person(668, 874, 0.6, "var(--c-accent2)")}
    </g>
    <g transform="translate(1152 852)">
      <ellipse cx="0" cy="8" rx="84" ry="6" fill="var(--c-dark)" opacity=".2"/>
      <rect x="-66" y="-44" width="132" height="44" fill="var(--c-wood)"/>
      <rect x="-70" y="-50" width="140" height="8" rx="2" fill="var(--c-stone2)"/>
      <path d="M-62 -50 V9 M62 -50 V9" stroke="var(--c-dark)" stroke-width="5"/>
      <g>${stallStripes}</g>
      <path d="M-56 -66 H34" stroke="var(--c-dark)" stroke-width="3"/>
      <path d="M-48 -60 V-48 M-26 -60 V-48 M-4 -60 V-48 M18 -60 V-48" stroke="var(--c-dark)" stroke-width="2"/>
      <g class="lamp"><circle cx="-48" cy="-42" r="5"/><circle cx="-26" cy="-42" r="5"/><circle cx="-4" cy="-42" r="5"/><circle cx="18" cy="-42" r="5"/></g>
      <g class="lamp-glow"><circle cx="-48" cy="-42" r="10"/><circle cx="-26" cy="-42" r="10"/><circle cx="-4" cy="-42" r="10"/><circle cx="18" cy="-42" r="10"/></g>
      <path d="M-30 -34 h12 v12 h-12 Z M4 -34 h12 v10 h-12 Z" fill="var(--c-accent2)"/>
      <circle cx="-24" cy="-42" r="4" fill="var(--c-accent3)"/>
    </g>
    ${person(1040, 856, 0.86)}
    ${person(1004, 860, 0.72)}
    ${person(1262, 862, 0.9)}
    ${person(568, 870, 0.92)}
    ${person(606, 874, 0.76)}
    ${person(944, 858, 0.88)}
    ${person(978, 862, 0.72)}
    ${person(1408, 872, 0.9)}
    ${person(1444, 876, 0.74)}
    ${person(1296, 874, 0.86, "var(--c-glazed)")}
    ${person(1328, 878, 0.66, "var(--c-cream)")}
    ${person(1616, 884, 0.84, "var(--c-accent2)")}
    ${person(1046, 884, 0.7, "var(--c-accent3)")}
    ${palm(664, 786, 0.86)}
    ${bush(592, 792, 0.72)}
    ${bush(760, 790, 0.66)}
    ${orangeTree(1500, 806, 0.86)}
    <g class="lamp-glow"><circle cx="424" cy="868" r="60"/></g>
  </g>`;
}

function casablancaArt() {
  const random = rng(1956);
  let hallArches = arcade(1034, 690, 248, 52, 9, "var(--c-arch)", 0.6);
  let hallArchesLit = arcade(1034, 690, 248, 52, 9, "#ffd98a", 0.6);
  let waveLines = "";
  for (let i = 0; i < 22; i += 1) waveLines += `<path d="M${n(360 + random() * 1270)} ${n(806 + random() * 82)} q ${n(10 + random() * 8)} -5 ${n(20 + random() * 10)} 0" fill="none" stroke="var(--c-light)" stroke-width="3" stroke-linecap="round" opacity="${n(0.2 + random() * 0.2)}"/>`;
  let crest = "";
  for (let i = 0; i < 9; i += 1) {
    const cx0 = 420 + i * 140;
    crest += `<path d="M${cx0} 800 q 18 -10 36 -2 q 14 6 28 0" fill="none" stroke="var(--c-light)" stroke-width="4" stroke-linecap="round" opacity=".5"/>`;
  }
  let minaretTiles = "";
  for (let i = 0; i < 7; i += 1) minaretTiles += `<rect x="${948 + i * 8.4}" y="446" width="7" height="10" fill="${i % 2 ? "var(--c-accent2)" : "var(--c-cream)"}"/><rect x="${948 + i * 8.4}" y="590" width="7" height="10" fill="${i % 2 ? "var(--c-cream)" : "var(--c-accent2)"}"/><rect x="${948 + i * 8.4}" y="696" width="7" height="10" fill="${i % 2 ? "var(--c-accent3)" : "var(--c-accent2)"}"/>`;
  let minaretRow = "";
  for (let i = 0; i < 3; i += 1) minaretRow += `<path d="M${955 + i * 15.5} 556 V532 Q${961.5 + i * 15.5} 520 ${968 + i * 15.5} 532 V556 Z"/>`;
  let minaretRow2 = "<path d=\"M956 668 V634 Q966 616 976 634 V668 Z M978 668 V634 Q988 616 998 634 V668 Z\"/>";
  const gull = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="var(--c-dark)" stroke-width="2.6" stroke-linecap="round" opacity=".55"><path d="M-11 0 Q -5 -8 0 -1 Q 5 -8 11 0"/></g>`;
  const kiosk = (x, y, s) => `
    <g transform="translate(${x} ${y}) scale(${s})">
      <ellipse cx="0" cy="4" rx="86" ry="7" fill="var(--c-dark)" opacity=".2"/>
      <rect x="-58" y="-64" width="116" height="64" fill="var(--c-cream)"/>
      <rect x="-58" y="-64" width="14" height="64" fill="var(--c-light)" opacity=".55"/>
      <rect x="-58" y="-64" width="116" height="7" fill="var(--c-stone2)" opacity=".6"/>
      <rect x="-66" y="-82" width="132" height="20" rx="3" fill="var(--c-roof)"/>
      <g fill="var(--c-light)" opacity=".32"><rect x="-56" y="-82" width="10" height="20"/><rect x="-32" y="-82" width="10" height="20"/><rect x="-8" y="-82" width="10" height="20"/><rect x="16" y="-82" width="10" height="20"/><rect x="40" y="-82" width="10" height="20"/></g>
      <path d="M-66 -82 Q -70 -90 -64 -94 H64 Q 70 -90 66 -82 Z" fill="var(--c-accent2)"/>
      <rect x="-46" y="-52" width="64" height="28" rx="3" fill="var(--c-stone2)"/>
      <rect class="win-glass" x="-42" y="-48" width="56" height="22" rx="2"/>
      <rect class="win-lit" x="-42" y="-48" width="56" height="22" rx="2"/>
      <path d="M-42 -34 H14" stroke="var(--c-stone2)" stroke-width="2.4" opacity=".55"/>
      <g fill="var(--c-accent3)"><circle cx="-32" cy="-40" r="4.4"/><circle cx="-19" cy="-41" r="4"/><circle cx="-6" cy="-40" r="4.4"/><circle cx="6" cy="-41" r="4"/><ellipse cx="-28" cy="-28" rx="7" ry="3.4"/><ellipse cx="-8" cy="-28" rx="7" ry="3.4"/><ellipse cx="4" cy="-28" rx="5" ry="3"/></g>
      <path d="M-56 -22 H30" stroke="var(--c-stone2)" stroke-width="5"/>
      <g class="lamp"><circle cx="44" cy="-56" r="5"/></g>
      <g class="lamp-glow"><circle cx="44" cy="-56" r="24"/></g>
      <g transform="translate(92 2)">
        <path d="M-24 0 V-28 M24 0 V-28" stroke="var(--c-dark)" stroke-width="4"/>
        <ellipse cx="0" cy="-28" rx="28" ry="8" fill="var(--c-light)"/>
        <ellipse cx="0" cy="-28" rx="24" ry="6" fill="var(--c-stone)"/>
        <path d="M-18 -28 h6 v5 h-6 Z M0 -27 h6 v5 h-6 Z" fill="var(--c-accent)"/>
      </g>
      <g transform="translate(128 4)">
        <circle cx="0" cy="-34" r="2.6" fill="var(--c-dark)"/>
        <path d="M-6 -26 Q 0 -34 6 -26 L 9 0 H -9 Z" fill="var(--c-accent2)"/>
        <path d="M-8 -14 H8" stroke="var(--c-light)" stroke-width="3" opacity=".5"/>
      </g>
    </g>`;
  const bench = (x, y, s) => `
    <g transform="translate(${x} ${y}) scale(${s})">
      <ellipse cx="0" cy="2" rx="34" ry="4" fill="var(--c-dark)" opacity=".2"/>
      <rect x="-30" y="-16" width="60" height="6" rx="2" fill="var(--c-wood)"/>
      <rect x="-30" y="-30" width="60" height="6" rx="2" fill="var(--c-wood)"/>
      <rect x="-30" y="-10" width="60" height="6" rx="2" fill="var(--c-wood)"/>
      <path d="M-26 -30 V-14 M26 -30 V-14 M-26 -6 V2 M26 -6 V2" stroke="var(--c-dark)" stroke-width="3.4" stroke-linecap="round"/>
    </g>`;
  const fisherBoat = (x, y, s, hull, trim) => `
    <g transform="translate(${x} ${y}) scale(${s})">
      <g class="city-bob" style="--bob-dur:${5 + (x % 7) * 0.3}s">
        <ellipse cx="0" cy="10" rx="66" ry="6" fill="var(--c-water2)" opacity=".35"/>
        <path d="M-58 -4 L56 -4 L44 10 H-42 Z" fill="${hull}"/>
        <path d="M-58 -4 L56 -4 L52 2 H-55 Z" fill="${trim}"/>
        <rect x="-26" y="-26" width="48" height="22" rx="3" fill="var(--c-cream)"/>
        <rect x="-30" y="-30" width="56" height="6" rx="2" fill="${trim}"/>
        <g class="win-glass"><rect x="-20" y="-22" width="10" height="10" rx="2"/><rect x="-6" y="-22" width="10" height="10" rx="2"/><rect x="8" y="-22" width="10" height="10" rx="2"/></g>
        <g class="win-lit"><rect x="-20" y="-22" width="10" height="10" rx="2"/><rect x="-6" y="-22" width="10" height="10" rx="2"/><rect x="8" y="-22" width="10" height="10" rx="2"/></g>
        <path d="M-40 -4 V-34" stroke="var(--c-dark)" stroke-width="3"/>
        <path d="M-40 -34 L-24 -30 L-40 -24 Z" fill="var(--c-accent3)"/>
        <path d="M24 -30 V-52" stroke="var(--c-dark)" stroke-width="3"/>
        <circle class="lamp" cx="24" cy="-54" r="3.4"/>
        <g class="lamp-glow"><circle cx="24" cy="-54" r="14"/></g>
      </g>
    </g>`;
  const decoHouse = (x, top, w, base, wall, trim) => {
    let out = `<rect x="${n(x)}" y="${n(top)}" width="${n(w)}" height="${n(base - top)}" fill="${wall}"/>`;
    out += `<rect x="${n(x + w * 0.82)}" y="${n(top)}" width="${n(w * 0.18)}" height="${n(base - top)}" fill="var(--c-dark)" opacity=".12"/>`;
    out += `<rect x="${n(x - 4)}" y="${n(top - 10)}" width="${n(w + 8)}" height="12" rx="3" fill="${trim}"/>`;
    out += `<rect x="${n(x - 4)}" y="${n(top - 10)}" width="${n(w + 8)}" height="3" rx="1.5" fill="var(--c-light)" opacity=".6"/>`;
    out += `<rect x="${n(x + w * 0.2)}" y="${n(top - 26)}" width="${n(w * 0.6)}" height="18" rx="3" fill="${wall}"/>`;
    out += `<rect x="${n(x + w * 0.22)}" y="${n(top - 22)}" width="${n(w * 0.56)}" height="10" rx="2" fill="${trim}" opacity=".7"/>`;
    out += `<path d="M${n(x + w * 0.5)} ${n(top - 26)} V${n(top - 40)}" stroke="var(--c-steel2)" stroke-width="3"/><circle class="lamp" cx="${n(x + w * 0.5)}" cy="${n(top - 42)}" r="3.4"/>`;
    const floors = Math.max(3, Math.round((base - top - 56) / 44));
    const fh = (base - top - 56) / floors;
    for (let f = 0; f < floors; f += 1) {
      const wy = top + 14 + f * fh;
      out += `<rect x="${n(x - 2)}" y="${n(wy + fh * 0.58)}" width="${n(w + 4)}" height="3" fill="${trim}" opacity=".55"/>`;
      const cols = Math.max(2, Math.floor(w / 42));
      for (let c = 0; c < cols; c += 1) {
        const wx = x + 12 + c * ((w - 24) / cols);
        const ww = Math.min(22, (w - 24) / cols - 10);
        out += `<rect x="${n(wx - 2)}" y="${n(wy - 2)}" width="${n(ww + 4)}" height="${n(fh * 0.5 + 4)}" rx="2" fill="${trim}" opacity=".75"/>`;
        out += winPane(wx, wy, ww, fh * 0.5, (f + c) % 3 !== 0, 1);
        if (f === 1) out += `<rect x="${n(wx - 7)}" y="${n(wy + fh * 0.5 - 2)}" width="${n(ww + 14)}" height="5" rx="2.5" fill="var(--c-light)" opacity=".85"/>`;
      }
    }
    const awn = Math.max(3, Math.floor(w / 28));
    for (let i = 0; i < awn; i += 1) out += `<path d="M${n(x + 6 + i * ((w - 12) / awn))} ${n(base - 26)} L${n(x + 8 + i * ((w - 12) / awn))} ${n(base - 38)} H${n(x + 8 + (i + 1) * ((w - 12) / awn))} L${n(x + 6 + (i + 1) * ((w - 12) / awn))} ${n(base - 26)} Z" fill="${i % 2 === 0 ? trim : "var(--c-light)"}"/>`;
    out += `<rect x="${n(x + 10)}" y="${n(base - 26)}" width="${n(w - 20)}" height="24" fill="var(--c-arch)" opacity=".8"/>`;
    out += `<rect class="win-lit" x="${n(x + 12)}" y="${n(base - 24)}" width="${n(w - 24)}" height="20"/>`;
    out += `<path d="M${n(x + w * 0.34)} ${n(base - 24)} v20 M${n(x + w * 0.66)} ${n(base - 24)} v20" stroke="var(--c-arch)" stroke-width="2.4" opacity=".8"/>`;
    out += `<rect x="${n(x + w * 0.12)}" y="${n(top + 20)}" width="6" height="${n(base - top - 70)}" fill="${trim}" opacity=".5"/>`;
    out += `<rect x="${n(x + w * 0.86)}" y="${n(top + 20)}" width="6" height="${n(base - top - 70)}" fill="${trim}" opacity=".5"/>`;
    return out;
  };
  return `
  <g id="l-city-back">
    ${ridge([[-40, 690], [260, 674], [560, 690], [860, 676], [1160, 692], [1440, 678], [1640, 688]], 800, "var(--c-far)", { opacity: 0.55 })}
    ${ridge([[-40, 712], [260, 704], [560, 712], [860, 704], [1160, 712], [1440, 704], [1640, 710]], 800, "var(--c-far2)", { opacity: 0.65 })}
    <g fill="var(--c-far2)" opacity=".8">
      <rect x="60" y="676" width="34" height="36"/><rect x="100" y="684" width="24" height="28"/><rect x="338" y="668" width="30" height="40"/><rect x="374" y="678" width="44" height="30"/><rect x="1340" y="672" width="36" height="36"/><rect x="1382" y="680" width="48" height="28"/><rect x="1560" y="674" width="34" height="34"/>
      <rect x="112" y="650" width="7" height="30"/><path d="M108 650 L115.5 640 L123 650 Z"/>
      <rect x="1412" y="652" width="7" height="30"/><path d="M1408 652 L1415.5 642 L1423 652 Z"/>
    </g>
  </g>
  <g id="l-city-far">
    ${skyline({ x: 420, end: 900, base: 762, minW: 34, maxW: 62, minH: 64, maxH: 180, fills: ["var(--c-mid2)", "var(--c-mid)", "var(--c-glass)"], win: true, winX: 15, winY: 21, seed: 631, antenna: true, antennaChance: 0.25 })}
    ${skyline({ x: 1320, end: 1640, base: 762, minW: 32, maxW: 56, minH: 46, maxH: 140, fills: ["var(--c-mid)", "var(--c-brick)", "var(--c-mid2)", "var(--c-glass)"], win: true, winX: 14, winY: 20, seed: 632, antenna: true, antennaChance: 0.22 })}
    <g>
      <rect x="640" y="432" width="64" height="330" fill="var(--c-glass)"/>
      <rect x="640" y="432" width="18" height="330" fill="var(--c-light)" opacity=".35"/>
      <rect x="692" y="432" width="12" height="330" fill="var(--c-mid2)" opacity=".5"/>
      <rect x="644" y="404" width="56" height="32" fill="var(--c-glass)"/>
      <path d="M644 404 L672 372 L700 404 Z" fill="var(--c-steel)"/>
      <path d="M672 372 V352" stroke="var(--c-steel)" stroke-width="3"/>
      <g stroke="var(--c-steel2)" stroke-width="2.4" opacity=".5"><path d="M640 468 H704 M640 508 H704 M640 548 H704 M640 588 H704 M640 628 H704 M640 668 H704 M640 708 H704"/></g>
      ${facade(646, 444, 52, 300, { cols: 3, rows: 10, mx: 4, my: 5, gx: 6, gy: 8, lit: 0.45, seed: 633 })}
      <g class="lights-layer">${facade(646, 444, 52, 300, { cols: 3, rows: 10, mx: 4, my: 5, gx: 6, gy: 8, lit: 0.8, seed: 634 })}</g>
      <rect x="756" y="516" width="58" height="246" fill="var(--c-glass)"/>
      <rect x="756" y="516" width="16" height="246" fill="var(--c-light)" opacity=".35"/>
      <rect x="762" y="506" width="46" height="12" fill="var(--c-glass)"/>
      ${facade(762, 526, 46, 222, { cols: 3, rows: 8, mx: 4, my: 5, gx: 5, gy: 7, lit: 0.45, seed: 635 })}
      <g class="lights-layer">${facade(762, 526, 46, 222, { cols: 3, rows: 8, mx: 4, my: 5, gx: 5, gy: 7, lit: 0.8, seed: 636 })}</g>
    </g>
    ${gull(646, 470, 1.1)}${gull(704, 446, 0.8)}${gull(1196, 408, 0.9)}${gull(1262, 430, 1.2)}${gull(560, 520, 0.7)}${gull(900, 520, 0.8)}${gull(1380, 470, 0.75)}
    <g>
      <ellipse class="lamp-glow" cx="1100" cy="640" rx="200" ry="90" opacity=".5"/>
      <rect x="852" y="706" width="84" height="56" fill="var(--c-cream)"/>
      <rect x="852" y="706" width="84" height="6" fill="var(--c-light)" opacity=".6"/>
      <g fill="var(--c-arch)"><path d="M860 762 V738 Q870 722 880 738 V762 Z M892 762 V738 Q902 722 912 738 V762 Z M922 762 V738 Q929 726 936 738 V762 Z"/></g>
      <g class="lights-layer" fill="#ffd98a"><path d="M860 762 V738 Q870 722 880 738 V762 Z M892 762 V738 Q902 722 912 738 V762 Z M922 762 V738 Q929 726 936 738 V762 Z"/></g>
      <rect x="1012" y="664" width="290" height="98" fill="var(--c-stone)"/>
      <rect x="1012" y="664" width="290" height="8" fill="var(--c-light)" opacity=".65"/>
      <path d="M1012 692 H1302" stroke="var(--c-stone2)" stroke-width="2" opacity=".5"/>
      ${hallArches}
      <g class="lights-layer" fill="#ffd98a">${hallArchesLit}</g>
      <path d="M1012 664 L1038 630 H 1240 L 1266 664 Z" fill="var(--c-roof)"/>
      <path d="M1012 664 L1038 630 H 1058 L 1038 664 Z" fill="var(--c-light)" opacity=".22"/>
      <g stroke="var(--c-arch)" stroke-width="2" opacity=".24"><path d="M1060 630 L1046 662 M1088 630 L1078 662 M1116 630 L1110 662 M1144 630 L1142 662 M1172 630 L1174 662 M1200 630 L1206 662 M1228 630 L1238 662"/></g>
      <path d="M1036 630 H 1242" stroke="var(--c-accent2)" stroke-width="5"/>
      <g fill="var(--c-accent3)"><circle cx="1060" cy="624" r="3.6"/><circle cx="1140" cy="624" r="3.6"/><circle cx="1220" cy="624" r="3.6"/></g>
      <rect x="1258" y="640" width="50" height="24" fill="var(--c-stone)"/>
      <path d="M1252 640 C 1252 600 1270 584 1283 580 C 1296 584 1314 600 1314 640 Z" fill="var(--c-roof)"/>
      <path d="M1260 638 C 1260 604 1274 590 1283 584" fill="none" stroke="var(--c-light)" stroke-width="3" opacity=".3"/>
      <g fill="none" stroke="var(--c-arch)" stroke-width="2" opacity=".3"><path d="M1272 640 C 1272 608 1278 592 1283 584 M1296 640 C 1296 608 1290 592 1283 584"/></g>
      <path d="M1283 580 V566" stroke="var(--c-accent3)" stroke-width="2.6"/>
      <circle cx="1283" cy="564" r="3.8" fill="var(--c-accent3)"/>
      <circle cx="1283" cy="553" r="2.8" fill="var(--c-accent3)"/>
      <rect x="1012" y="670" width="290" height="9" fill="var(--c-tile)"/>
      <g fill="var(--c-accent3)" opacity=".85"><path d="M1030 674.5 l6 -4 l6 4 l-6 4 Z M1062 674.5 l6 -4 l6 4 l-6 4 Z M1094 674.5 l6 -4 l6 4 l-6 4 Z M1126 674.5 l6 -4 l6 4 l-6 4 Z M1158 674.5 l6 -4 l6 4 l-6 4 Z M1190 674.5 l6 -4 l6 4 l-6 4 Z M1222 674.5 l6 -4 l6 4 l-6 4 Z M1254 674.5 l6 -4 l6 4 l-6 4 Z"/></g>
      <g fill="var(--c-stone2)" opacity=".5"><rect x="1012" y="692" width="290" height="2.4"/><rect x="1012" y="708" width="290" height="2.4"/><rect x="1012" y="724" width="290" height="2.4"/><rect x="1012" y="740" width="290" height="2.4"/></g>
      <g fill="var(--c-stone2)" opacity=".4"><rect x="1030" y="694" width="3" height="64"/><rect x="1050" y="694" width="3" height="64"/><rect x="1110" y="694" width="3" height="64"/><rect x="1076" y="694" width="3" height="64"/><rect x="1176" y="694" width="3" height="64"/><rect x="1240" y="694" width="3" height="64"/></g>
      <path d="M1236 632 C 1238 612 1256 598 1283 590 C 1310 598 1328 612 1330 632 Z" fill="var(--c-tile)" opacity=".22"/>
      <rect x="922" y="736" width="104" height="26" fill="var(--c-stone)"/>
      <rect x="922" y="736" width="104" height="6" fill="var(--c-light)" opacity=".6"/>
      <rect x="922" y="736" width="16" height="26" fill="var(--c-light)" opacity=".3"/>
      <rect x="946" y="380" width="60" height="356" fill="var(--c-stone)"/>
      <rect x="946" y="380" width="17" height="356" fill="var(--c-light)" opacity=".32"/>
      <rect x="994" y="380" width="12" height="356" fill="var(--c-stone2)" opacity=".5"/>
      <rect x="938" y="408" width="76" height="9" fill="var(--c-stone2)"/>
      <rect x="938" y="432" width="76" height="5" fill="var(--c-stone2)" opacity=".8"/>
      <rect x="938" y="480" width="76" height="6" fill="var(--c-stone2)" opacity=".8"/>
      <rect x="938" y="576" width="76" height="6" fill="var(--c-stone2)" opacity=".8"/>
      <rect x="938" y="634" width="76" height="8" fill="var(--c-stone2)"/>
      <rect x="938" y="690" width="76" height="6" fill="var(--c-stone2)" opacity=".8"/>
      <rect x="938" y="732" width="76" height="8" fill="var(--c-stone2)"/>
      <rect x="940" y="382" width="72" height="9" fill="var(--c-stone2)"/>
      <g>${minaretTiles}</g>
      <g fill="var(--c-tile)" opacity=".85"><rect x="938" y="462" width="76" height="12"/><rect x="938" y="598" width="76" height="10"/><rect x="946" y="366" width="60" height="10"/><rect x="938" y="432" width="76" height="4"/><rect x="938" y="482" width="76" height="4"/><rect x="938" y="660" width="76" height="4"/><rect x="938" y="676" width="76" height="4"/></g>
      <g fill="var(--c-accent3)"><path d="M944 468 l5 -4 l5 4 l-5 4 Z M960 468 l5 -4 l5 4 l-5 4 Z M976 468 l5 -4 l5 4 l-5 4 Z M992 468 l5 -4 l5 4 l-5 4 Z M1006 468 l5 -4 l5 4 l-5 4 Z"/></g>
      <g fill="var(--c-stone2)" opacity=".65"><rect x="946" y="490" width="4" height="42"/><rect x="966" y="490" width="4" height="42"/><rect x="986" y="490" width="4" height="42"/><rect x="946" y="614" width="4" height="42"/><rect x="966" y="614" width="4" height="42"/><rect x="986" y="614" width="4" height="42"/></g>
      <g fill="var(--c-stone2)" opacity=".5"><rect x="938" y="538" width="76" height="4"/><rect x="938" y="556" width="76" height="4"/><rect x="938" y="666" width="76" height="3"/><rect x="938" y="682" width="76" height="3"/></g>
      <g fill="var(--c-arch)">${minaretRow}${minaretRow2}<path d="M962 762 V728 Q976 708 990 728 V762 Z"/></g>
      <g class="lights-layer" fill="#ffd98a">${minaretRow}${minaretRow2}<path d="M966 762 V732 Q976 716 986 732 V762 Z"/></g>
      <rect x="952" y="332" width="48" height="50" fill="var(--c-stone)"/>
      <rect x="952" y="332" width="14" height="50" fill="var(--c-light)" opacity=".32"/>
      <rect x="944" y="326" width="64" height="10" fill="var(--c-stone2)"/>
      <g fill="var(--c-arch)"><path d="M958 378 V352 Q965 340 972 352 V378 Z M980 378 V352 Q987 340 994 352 V378 Z"/></g>
      <g class="lights-layer" fill="#ffd98a"><path d="M958 378 V352 Q965 340 972 352 V378 Z M980 378 V352 Q987 340 994 352 V378 Z"/></g>
      <path d="M946 328 L976 296 L1006 328 Z" fill="var(--c-roof)"/>
      <path d="M952 326 L976 300 L982 326 Z" fill="var(--c-light)" opacity=".25"/>
      <path d="M976 296 V276" stroke="var(--c-accent3)" stroke-width="3"/>
      <circle cx="976" cy="274" r="6" fill="var(--c-accent3)"/>
      <circle cx="976" cy="260" r="4.4" fill="var(--c-accent3)"/>
      <circle cx="976" cy="249" r="3.2" fill="var(--c-accent3)"/>
      <path d="M974 264 l-1 -11 M979 264 l1 -11" stroke="var(--c-accent3)" stroke-width="2.4" stroke-linecap="round"/>
    </g>
  </g>
  <g id="l-city-mid">
    ${decoHouse(36, 566, 150, 756, "var(--c-cream)", "var(--c-accent2)")}
    ${decoHouse(196, 618, 124, 756, "var(--c-white)", "var(--c-accent3)")}
    ${decoHouse(330, 648, 112, 756, "var(--c-mid)", "var(--c-accent)")}
    ${decoHouse(1474, 640, 88, 756, "var(--c-white)", "var(--c-accent2)")}
    ${decoHouse(1568, 614, 84, 756, "var(--c-cream)", "var(--c-accent3)")}
    ${palm(462, 762, 0.5, { flip: true })}
    ${palm(850, 758, 0.46)}
    ${palm(1452, 762, 0.56)}
    ${lampPost(470, 756, 0.8, { side: 1 })}
    ${lampPost(1460, 756, 0.8, { side: -1 })}
    ${person(140, 757, 0.66, "var(--c-accent)")}
    ${person(256, 757, 0.6, "var(--c-accent2)")}
    ${person(384, 757, 0.64, "var(--c-accent3)")}
    ${person(1524, 757, 0.64, "var(--c-accent)")}
    ${person(1606, 757, 0.58, "var(--c-accent3)")}
  </g>
  <g id="l-city-near"></g>
  <g id="l-city-front">
    <defs>
      <linearGradient id="casablanca-water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--c-water)"/><stop offset="1" stop-color="var(--c-water2)"/></linearGradient>
    </defs>
    <rect x="-40" y="788" width="1680" height="112" fill="url(#casablanca-water)"/>
    <rect x="-40" y="836" width="1680" height="64" fill="var(--c-water2)" opacity=".38"/>
    <g fill="none" stroke="var(--c-light)" stroke-width="3.4" stroke-linecap="round" opacity=".55">
      <path d="M-20 808 q 26 -6 52 0 t 52 0 t 52 0 t 52 0 t 52 0 t 52 0 t 52 0 t 52 0"/>
      <path d="M560 814 q 26 -6 52 0 t 52 0 t 52 0 t 52 0 t 52 0 t 52 0"/>
      <path d="M1020 810 q 26 -6 52 0 t 52 0 t 52 0 t 52 0 t 52 0 t 52 0"/>
      <path d="M1380 818 q 26 -6 52 0 t 52 0 t 52 0"/>
    </g>
    <g>${crest}</g>
    <g>${waveLines}</g>
    <g transform="translate(700 792)">
      <path d="M-4 15 C 30 4 62 6 96 12 C 130 4 164 8 190 14" fill="none" stroke="var(--c-light)" stroke-width="4" stroke-linecap="round" opacity=".55"/>
      <path d="M-20 22 C 20 12 60 16 104 22 C 140 16 176 18 206 24" fill="none" stroke="var(--c-light)" stroke-width="3" stroke-linecap="round" opacity=".35"/>
    </g>
    <rect x="-40" y="758" width="1680" height="30" fill="var(--c-ground)"/>
    <path d="M-40 762 H1640" stroke="var(--c-light)" stroke-width="3" opacity=".35"/>
    <path d="M-40 790 H1640" stroke="var(--c-light)" stroke-width="4" opacity=".5"/>
    <g stroke="var(--c-ground2)" stroke-width="2" opacity=".4"><path d="M-40 772 H1240 M-40 778 H1240"/></g>
    <g fill="var(--c-stone2)"><rect x="-36" y="766" width="4" height="22"/><rect x="14" y="766" width="4" height="22"/><rect x="64" y="766" width="4" height="22"/><rect x="114" y="766" width="4" height="22"/><rect x="164" y="766" width="4" height="22"/><rect x="214" y="766" width="4" height="22"/><rect x="264" y="766" width="4" height="22"/><rect x="314" y="766" width="4" height="22"/><rect x="364" y="766" width="4" height="22"/><rect x="414" y="766" width="4" height="22"/><rect x="664" y="766" width="4" height="22"/><rect x="714" y="766" width="4" height="22"/><rect x="764" y="766" width="4" height="22"/><rect x="814" y="766" width="4" height="22"/><rect x="864" y="766" width="4" height="22"/><rect x="914" y="766" width="4" height="22"/><rect x="964" y="766" width="4" height="22"/><rect x="1014" y="766" width="4" height="22"/><rect x="1064" y="766" width="4" height="22"/><rect x="1114" y="766" width="4" height="22"/><rect x="1164" y="766" width="4" height="22"/><rect x="1214" y="766" width="4" height="22"/></g>
    <path d="M-40 768 H1236 M-40 778 H1236" stroke="var(--c-stone2)" stroke-width="3.4" opacity=".85"/>
    <g opacity=".85">${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29].map((i) => `<rect x="${-32 + i * 42}" y="771" width="16" height="6" rx="1.5" fill="${["var(--c-tile)", "var(--c-accent3)", "var(--c-accent2)", "var(--c-cream)"][i % 4]}"/>`).join("")}</g>
    <g transform="translate(150 786)">
      <rect x="-2" y="-64" width="4" height="64" fill="var(--c-wood)"/>
      <path d="M-44 -60 Q 0 -84 44 -60 Q 22 -53 0 -60 Q -22 -53 -44 -60 Z" fill="var(--c-accent2)"/>
      <path d="M-22 -62 Q 0 -84 22 -62 Q 0 -55 -22 -62 Z" fill="var(--c-light)"/>
      <path d="M-44 -60 H44" stroke="var(--c-light)" stroke-width="2" opacity=".45"/>
      <ellipse cx="0" cy="-26" rx="20" ry="6" fill="var(--c-light)"/>
      <ellipse cx="0" cy="-28" rx="17" ry="4.6" fill="var(--c-cream)"/>
      <rect x="-2" y="-26" width="4" height="26" fill="var(--c-steel2)"/>
      <g fill="var(--c-accent3)"><circle cx="-12" cy="-31" r="3.6"/><circle cx="0" cy="-32" r="3.6"/><circle cx="12" cy="-31" r="3.6"/></g>
    </g>
    <g transform="translate(268 786)">
      <rect x="-2" y="-64" width="4" height="64" fill="var(--c-wood)"/>
      <path d="M-42 -60 Q 0 -82 42 -60 Q 21 -53 0 -60 Q -21 -53 -42 -60 Z" fill="var(--c-accent)"/>
      <path d="M-21 -62 Q 0 -82 21 -62 Q 0 -55 -21 -62 Z" fill="var(--c-light)"/>
      <path d="M-42 -60 H42" stroke="var(--c-light)" stroke-width="2" opacity=".45"/>
      <ellipse cx="0" cy="-26" rx="20" ry="6" fill="var(--c-light)"/>
      <ellipse cx="0" cy="-28" rx="17" ry="4.6" fill="var(--c-cream)"/>
      <rect x="-2" y="-26" width="4" height="26" fill="var(--c-steel2)"/>
      <g fill="var(--c-accent2)"><circle cx="-12" cy="-31" r="3.6"/><circle cx="0" cy="-32" r="3.6"/><circle cx="12" cy="-31" r="3.6"/></g>
    </g>
    <g>
      <path d="M1236 794 Q 1286 776 1334 788 Q 1380 774 1430 786 Q 1490 774 1550 786 Q 1600 778 1640 784 L 1640 812 Q 1580 820 1520 808 Q 1460 818 1400 808 Q 1340 816 1280 806 Q 1254 804 1236 800 Z" fill="var(--c-stone2)"/>
      <path d="M1236 794 Q 1286 776 1334 788 Q 1380 774 1430 786 Q 1490 774 1550 786 Q 1600 778 1640 784 L 1640 790 Q 1580 786 1520 792 Q 1460 782 1400 792 Q 1340 782 1280 792 Q 1256 792 1236 798 Z" fill="var(--c-light)" opacity=".35"/>
      <path d="M1236 802 Q 1290 810 1348 804 Q 1410 816 1478 806 Q 1540 818 1640 810" fill="none" stroke="var(--c-light)" stroke-width="4" stroke-linecap="round" opacity=".7"/>
      <g class="lamp-glow"><circle cx="1442" cy="712" r="52"/></g>
      <path d="M1424 796 L1428 720 H1452 L1456 796 Z" fill="var(--c-cream)"/>
      <path d="M1424 796 L1428 720 H1436 L1434 796 Z" fill="var(--c-light)" opacity=".6"/>
      <rect x="1427" y="748" width="27" height="18" fill="var(--c-accent)"/>
      <rect x="1427" y="772" width="28" height="14" fill="var(--c-accent2)" opacity=".5"/>
      <rect x="1418" y="714" width="44" height="9" rx="2" fill="var(--c-stone2)"/>
      <rect x="1427" y="696" width="26" height="18" fill="var(--c-arch)"/>
      <rect class="win-lit" x="1427" y="696" width="26" height="18"/>
      <path d="M1423 696 Q 1440 676 1457 696 Z" fill="var(--c-roof)"/>
      <path d="M1440 678 V664" stroke="var(--c-accent3)" stroke-width="2.6"/>
      <circle cx="1440" cy="662" r="3.4" fill="var(--c-accent3)"/>
      <g class="lamp"><circle cx="1440" cy="706" r="4"/></g>
    </g>
    ${palm(392, 784, 0.72)}
    ${palm(668, 786, 0.64, { flip: true })}
    ${kiosk(520, 786, 0.96)}
    ${bench(720, 786, 0.9)}
    ${lampPost(776, 776, 0.84, { side: 1 })}
    ${palm(824, 786, 0.6)}
    ${bench(1116, 786, 0.9)}
    ${palm(1164, 784, 0.62, { flip: true })}
    ${lampPost(1212, 776, 0.84, { side: -1 })}
    ${person(916, 774, 0.74)}
    ${person(948, 776, 0.64)}
    ${person(982, 774, 0.7)}
    ${person(684, 776, 0.68)}
    ${person(1042, 776, 0.72, "var(--c-accent)")}
    ${person(216, 778, 0.7, "var(--c-accent2)")}
    ${person(310, 778, 0.62, "var(--c-accent3)")}
    ${person(420, 777, 0.68)}
    ${lampPost(70, 776, 0.8, { side: 1 })}
    ${lampPost(334, 776, 0.76, { side: -1 })}
    ${lampPost(1000, 776, 0.8, { side: 1 })}
    ${lampPost(1436, 776, 0.76, { side: -1 })}
    ${fisherBoat(636, 850, 0.95, "var(--c-accent2)", "var(--c-accent3)")}
    ${fisherBoat(1220, 866, 0.82, "var(--c-accent)", "var(--c-cream)")}
    ${sailboat(1052, 854, 0.6)}
    <g transform="translate(1368 862)">
      <ellipse cx="0" cy="16" rx="86" ry="6" fill="var(--c-dark)" opacity=".25"/>
      <path d="M-82 0 H82 L68 18 H-70 Z" fill="var(--c-cream)"/>
      <path d="M-82 0 H82 L78 6 H-80 Z" fill="var(--c-roof)"/>
      <rect x="-70" y="-32" width="140" height="32" rx="4" fill="var(--c-cream)"/>
      <rect x="-70" y="-13" width="140" height="7" fill="var(--c-roof)"/>
      <rect x="-52" y="-50" width="104" height="18" rx="4" fill="var(--c-light)"/>
      <rect x="-52" y="-50" width="104" height="4" rx="2" fill="var(--c-roof)"/>
      <rect x="-8" y="-62" width="16" height="12" rx="2" fill="var(--c-accent)"/>
      <g class="win-glass"><rect x="-64" y="-27" width="13" height="11" rx="2"/><rect x="-46" y="-27" width="13" height="11" rx="2"/><rect x="-28" y="-27" width="13" height="11" rx="2"/><rect x="-10" y="-27" width="13" height="11" rx="2"/><rect x="8" y="-27" width="13" height="11" rx="2"/><rect x="26" y="-27" width="13" height="11" rx="2"/><rect x="44" y="-27" width="13" height="11" rx="2"/></g>
      <g class="win-lit"><rect x="-64" y="-27" width="13" height="11" rx="2"/><rect x="-46" y="-27" width="13" height="11" rx="2"/><rect x="-28" y="-27" width="13" height="11" rx="2"/><rect x="-10" y="-27" width="13" height="11" rx="2"/><rect x="8" y="-27" width="13" height="11" rx="2"/><rect x="26" y="-27" width="13" height="11" rx="2"/><rect x="44" y="-27" width="13" height="11" rx="2"/></g>
      <g class="win-lit"><rect x="-44" y="-46" width="12" height="8" rx="2"/><rect x="-26" y="-46" width="12" height="8" rx="2"/><rect x="-8" y="-46" width="12" height="8" rx="2"/><rect x="10" y="-46" width="12" height="8" rx="2"/><rect x="28" y="-46" width="12" height="8" rx="2"/></g>
      <path d="M58 -46 V-68" stroke="var(--c-dark)" stroke-width="2.6"/>
      <path d="M60 -68 L80 -62 L60 -56 Z" fill="var(--c-accent)"/>
      <circle class="lamp" cx="-76" cy="-8" r="3.4"/>
    </g>
    <g>
      <path d="M-40 900 V872 Q 20 856 80 872 Q 130 860 190 878 Q 236 870 268 886 L 276 900 Z" fill="var(--c-stone2)"/>
      <path d="M-40 872 Q 20 856 80 872 Q 130 860 190 878 Q 236 870 268 886" fill="none" stroke="var(--c-light)" stroke-width="5" opacity=".45"/>
      <g fill="none" stroke="var(--c-arch)" stroke-width="2.4" opacity=".3"><path d="M6 886 Q 34 872 62 884"/><path d="M96 888 Q 128 872 164 886"/><path d="M186 890 Q 214 878 246 890"/></g>
      <path d="M-40 890 Q 60 878 150 888 Q 210 892 270 898" fill="none" stroke="var(--c-light)" stroke-width="4" opacity=".7"/>
    </g>
    <g transform="translate(470 846)">
      <g class="city-bob" style="--bob-dur:4.2s">
        <ellipse cx="0" cy="14" rx="46" ry="5" fill="var(--c-water2)" opacity=".4"/>
        <path d="M-40 6 L44 2 L34 14 H-32 Z" fill="var(--c-accent3)"/>
        <path d="M-38 8 L42 4 L38 9 H-36 Z" fill="var(--c-light)" opacity=".45"/>
        <path d="M-2 2 L16 -70 L34 0 Z" fill="var(--c-accent2)"/>
        <path d="M2 -10 L16 -70 L24 -8 Z" fill="var(--c-light)" opacity=".45"/>
        <path d="M-2 2 L34 0" stroke="var(--c-steel2)" stroke-width="2.6"/>
        <circle cx="6" cy="-10" r="4.4" fill="var(--c-dark)"/><path d="M0 -4 q 6 -4 12 0 l1 8 h-14 Z" fill="var(--c-accent)"/>
        <path d="M2 -14 l14 -12" stroke="var(--c-dark)" stroke-width="2.4" stroke-linecap="round"/>
      </g>
    </g>
    <g class="water-shimmer" fill="none" stroke="var(--water-shine)" stroke-width="2.6" stroke-linecap="round" opacity=".5">
      <path style="--delay:-1s" d="M520 812 H600"/><path style="--delay:-3.2s" d="M820 828 H900"/><path style="--delay:-2.1s" d="M1130 840 H1210"/><path style="--delay:-4.3s" d="M478 876 H548"/><path style="--delay:-1.6s" d="M980 886 H1060"/><path style="--delay:-2.7s" d="M1450 848 H1520"/><path style="--delay:-3.8s" d="M700 892 H770"/>
    </g>
    ${gull(540, 820, 0.7)}${gull(960, 834, 0.6)}${gull(1560, 838, 0.55)}
    <g transform="translate(836 860)">
      <ellipse cx="0" cy="12" rx="64" ry="5" fill="var(--c-dark)" opacity=".22"/>
      <path d="M-58 0 L58 0 L46 14 H-46 Z" fill="var(--c-accent2)"/>
      <path d="M-44 -24 H16 L28 -4 H-52 Z" fill="var(--c-cream)"/>
      <rect x="-34" y="-30" width="38" height="7" rx="2" fill="var(--c-accent)"/>
      <g class="win-lit"><rect x="-40" y="-20" width="11" height="9" rx="2"/><rect x="-25" y="-20" width="11" height="9" rx="2"/><rect x="-10" y="-20" width="11" height="9" rx="2"/></g>
      <g class="win-glass"><rect x="-40" y="-20" width="11" height="9" rx="2"/><rect x="-25" y="-20" width="11" height="9" rx="2"/><rect x="-10" y="-20" width="11" height="9" rx="2"/></g>
      <path d="M22 -26 V-50" stroke="var(--c-dark)" stroke-width="3"/>
      <path d="M24 -50 L44 -44 L24 -38 Z" fill="var(--c-accent)"/>
      <circle class="lamp" cx="50" cy="-6" r="3.4"/>
    </g>
    <ellipse id="l-lake-reflection" cx="0" cy="838" rx="66" ry="106" fill="url(#l-glow-reflection)"/>
  </g>`;
}

function leCapArt() {
  const random = rng(1652);
  const hf = ["var(--c-h1)", "var(--c-h2)", "var(--c-h3)", "var(--c-h4)", "var(--c-h5)"];
  let bokaap = "";
  let flowerBoxes = "";
  let hx = 300;
  let hi = 0;
  while (hx < 792) {
    const hw = 54 + random() * 18;
    const hh = 98 + random() * 34;
    const top = 754 - hh;
    const fill = hf[hi % hf.length];
    const cx0 = hx + hw / 2;
    bokaap += `<rect x="${n(hx)}" y="${n(top)}" width="${n(hw)}" height="${n(hh)}" fill="${fill}"/>`;
    bokaap += `<rect x="${n(hx)}" y="${n(top)}" width="${n(hw * 0.22)}" height="${n(hh)}" fill="var(--c-light)" opacity=".25"/>`;
    bokaap += `<rect x="${n(hx + hw * 0.84)}" y="${n(top)}" width="${n(hw * 0.16)}" height="${n(hh)}" fill="var(--c-dark)" opacity=".14"/>`;
    bokaap += `<path d="M${n(hx - 2)} ${n(top + 1)} L${n(cx0)} ${n(top - 24)} L${n(hx + hw + 2)} ${n(top + 1)} Z" fill="var(--c-cream)"/>`;
    bokaap += `<path d="M${n(hx + 5)} ${n(top - 1)} L${n(cx0)} ${n(top - 17)} L${n(hx + hw - 5)} ${n(top - 1)} Z" fill="${fill}"/>`;
    bokaap += `<circle cx="${n(cx0)}" cy="${n(top - 7)}" r="4" fill="var(--c-cream)"/>`;
    bokaap += `<rect x="${n(hx - 1)}" y="${n(top - 1)}" width="${n(hw + 2)}" height="5" fill="var(--c-cream)" opacity=".85"/>`;
    bokaap += facade(hx + 7, top + 10, hw - 14, 26, { cols: 2, rows: 1, mx: 4, my: 5, gx: 8, gy: 6, lit: 0.58, seed: 1300 + hi });
    bokaap += `<rect x="${n(hx + 4)}" y="${n(top + 9)}" width="4" height="28" fill="var(--c-cream)" opacity=".8"/><rect x="${n(hx + hw - 8)}" y="${n(top + 9)}" width="4" height="28" fill="var(--c-cream)" opacity=".8"/>`;
    bokaap += `<rect x="${n(hx + 5)}" y="${n(top + 40)}" width="${n(hw - 10)}" height="4" fill="var(--c-cream)" opacity=".85"/>`;
    bokaap += `<path d="M${n(hx + 5)} ${n(top + 44)} H${n(hx + hw - 5)}" stroke="var(--c-cream)" stroke-width="3"/>`;
    bokaap += `<g stroke="var(--c-cream)" stroke-width="2" opacity=".75">${[0, 1, 2, 3, 4].map((k) => `<path d="M${n(hx + 9 + k * ((hw - 18) / 4))} ${n(top + 44)} V${n(top + 56)}"/>`).join("")}</g>`;
    bokaap += facade(hx + 7, top + 58, hw - 14, 20, { cols: 2, rows: 1, mx: 4, my: 4, gx: 8, gy: 5, lit: 0.6, seed: 1340 + hi });
    bokaap += `<path d="M${n(cx0 - 9)} 754 V730 Q${n(cx0)} 716 ${n(cx0 + 9)} 730 V754 Z" fill="var(--c-arch)"/>`;
    bokaap += `<path d="M${n(cx0 - 9)} 732 Q${n(cx0)} 718 ${n(cx0 + 9)} 732 Z" fill="var(--c-accent3)" opacity=".8"/>`;
    bokaap += `<g class="lights-layer" fill="#ffd98a"><path d="M${n(cx0 - 7)} 754 V732 H${n(cx0 + 7)} V754 Z"/></g>`;
    bokaap += `<rect x="${n(cx0 - 13)}" y="751" width="26" height="5" rx="1.5" fill="var(--c-stone)"/>`;
    bokaap += `<path d="M${n(cx0 - 16)} 754 v-4 h32 v4 Z" fill="var(--c-cream)" opacity=".85"/><rect x="${n(hx + hw * 0.62)}" y="${n(top - 36)}" width="11" height="14" fill="var(--c-stone2)"/><rect x="${n(hx + hw * 0.62 - 2)}" y="${n(top - 39)}" width="15" height="4" rx="1" fill="var(--c-dark)" opacity=".4"/>`;
    bokaap += `<rect x="${n(hx + 3)}" y="${n(top + 2)}" width="${n(hw - 6)}" height="3" fill="var(--c-light)" opacity=".55"/><rect x="${n(hx + 3)}" y="${n(top + 57)}" width="${n(hw - 6)}" height="3" fill="var(--c-light)" opacity=".4"/>`;
    flowerBoxes += `<g fill="var(--c-leaf)"><rect x="${n(hx + 12)}" y="${n(top + 36)}" width="${n(hw - 24)}" height="5" rx="2"/></g><g fill="var(--c-accent)"><circle cx="${n(hx + 16)}" cy="${n(top + 35)}" r="3"/><circle cx="${n(hx + 24)}" cy="${n(top + 34)}" r="3"/><circle cx="${n(cx0)}" cy="${n(top + 35)}" r="3"/><circle cx="${n(hx + hw - 22)}" cy="${n(top + 34)}" r="3"/><circle cx="${n(hx + hw - 15)}" cy="${n(top + 35)}" r="3"/></g>`;
    hx += hw + 1;
    hi += 1;
  }
  bokaap += flowerBoxes;
  let rocks = "";
  const rockRandom = rng(1653);
  for (let i = 0; i < 22; i += 1) {
    const rx0 = 548 + rockRandom() * 420;
    const ry0 = 490 + rockRandom() * 60;
    rocks += `<path d="M${n(rx0)} ${n(ry0)} l4 22 M${n(rx0 + 7)} ${n(ry0 + 8)} l3 26 M${n(rx0 + 14)} ${n(ry0 + 2)} l4 30" stroke="var(--c-cliff)" stroke-width="3" opacity=".34" fill="none"/>`;
  }
  let tableTrees = "";
  const treeRandom = rng(1654);
  for (let i = 0; i < 46; i += 1) {
    const sx = 20 + treeRandom() * 1560;
    const sy = 692 + treeRandom() * 40;
    const sr = 7 + treeRandom() * 9;
    tableTrees += `<circle cx="${n(sx)}` + `" cy="${n(sy)}" r="${n(sr)}" fill="${i % 3 === 0 ? "var(--c-forest2)" : i % 3 === 1 ? "var(--c-forest)" : "var(--c-forest2)"}" opacity="${n(0.55 + treeRandom() * 0.3)}"/>`;
  }
  let cliffStreaks = "";
  for (let i = 0; i < 13; i += 1) {
    const sx = 560 + i * 34;
    cliffStreaks += `<path d="M${sx} 486 l${i % 2 === 0 ? 8 : -6} 28 M${sx + 10} 510 l${i % 3 === 0 ? 12 : -4} 34" stroke="var(--c-cliff)" stroke-width="2.6" opacity=".3" fill="none"/>`;
  }
  let shrubs = "";
  for (let i = 0; i < 30; i += 1) {
    const sx = 60 + ((i * 67) % 1540);
    const sy = 706 + (i % 4) * 7;
    shrubs += `<circle cx="${sx}" cy="${sy}" r="${5 + (i % 3) * 2}" fill="${i % 2 === 0 ? "var(--c-slope)" : "var(--c-forest)"}" opacity=".92"/>`;
  }
  let cloth = "";
  for (let i = 0; i < 5; i += 1) cloth += `<path d="M${430 + i * 96} ${452 - (i % 2) * 6} q 46 -11 96 0 q 20 4 42 -2" fill="none" stroke="var(--c-cloud)" stroke-width="${9 - (i % 2) * 3}" stroke-linecap="round" opacity=".44"/>`;
  cloth += `<ellipse cx="764" cy="450" rx="176" ry="9" fill="var(--c-cloud)" opacity=".42"/><ellipse cx="612" cy="458" rx="88" ry="7" fill="var(--c-cloud)" opacity=".36"/>`;
  let wheelSpokes = "";
  for (let i = 0; i < 12; i += 1) {
    const a = (i / 12) * Math.PI * 2;
    wheelSpokes += `<path d="M962 668 L${n(962 + Math.cos(a) * 54)} ${n(668 + Math.sin(a) * 54)}" stroke="var(--c-steel)" stroke-width="2.2" opacity=".8"/>`;
  }
  let wheelCabs = "";
  for (let i = 0; i < 12; i += 1) {
    const a = (i / 12) * Math.PI * 2 + 0.26;
    const gx = n(962 + Math.cos(a) * 59);
    const gy = n(668 + Math.sin(a) * 59);
    wheelCabs += `<circle cx="${gx}" cy="${gy}" r="6" fill="${["var(--c-accent3)", "var(--c-accent2)", "var(--c-h2)", "var(--c-accent)"][i % 4]}"/><circle class="lamp" cx="${gx}" cy="${gy}" r="2.4"/><g class="lamp-glow"><circle cx="${gx}" cy="${gy}" r="10"/></g>`;
  }
  let waveLines = "";
  for (let i = 0; i < 20; i += 1) waveLines += `<path d="M${n(360 + random() * 1270)} ${n(810 + random() * 76)} q ${n(10 + random() * 8)} -5 ${n(20 + random() * 10)} 0" fill="none" stroke="var(--c-light)" stroke-width="3" stroke-linecap="round" opacity="${n(0.2 + random() * 0.2)}"/>`;
  let crest = "";
  for (let i = 0; i < 9; i += 1) {
    const cx0 = 420 + i * 140;
    crest += `<path d="M${cx0} 798 q 18 -10 36 -2 q 14 6 28 0" fill="none" stroke="var(--c-light)" stroke-width="4" stroke-linecap="round" opacity=".5"/>`;
  }
  let railPosts = "";
  for (let i = 0; i < 24; i += 1) railPosts += `<rect x="${-30 + i * 52}" y="766" width="4" height="22" fill="var(--c-stone2)"/>`;
  return `
  <g id="l-city-back">
    ${ridge([[-40, 616], [60, 594], [120, 570], [176, 524], [224, 470], [258, 434], [286, 408], [312, 434], [346, 484], [392, 538], [440, 578], [500, 610], [560, 630]], 810, "var(--c-mid2)", { opacity: 0.42 })}
    ${ridge([[-40, 648], [70, 616], [140, 592], [200, 548], [250, 470], [286, 404], [316, 438], [352, 502], [392, 556], [436, 614], [470, 658]], 810, "var(--c-table)")}
    <path d="M286 404 C 304 452 306 520 288 590 C 322 636 372 664 420 700 L 330 700 C 302 662 280 612 268 560 C 256 508 262 454 286 404 Z" fill="var(--c-cliff)" opacity=".5"/>
    <path d="M258 430 C 244 470 236 516 240 562 C 226 530 230 478 258 430 Z" fill="var(--c-light)" opacity=".2"/>
    <path d="M290 414 C 300 458 300 512 288 560 M270 452 C 262 496 262 540 270 580 M304 458 C 308 508 304 560 292 604" fill="none" stroke="var(--c-cliff)" stroke-width="3" opacity=".42"/>
    <path d="M-40 664 C 60 640 140 630 210 604 C 250 590 290 584 330 602 C 380 624 420 650 470 672 L 470 704 L -40 704 Z" fill="var(--c-forest)" opacity=".88"/>
    <path d="M-40 682 C 80 660 170 648 260 624 C 320 610 380 630 450 676 L 450 704 L -40 704 Z" fill="var(--c-forest2)" opacity=".8"/>
    <g fill="var(--c-forest)" opacity=".9"><ellipse cx="196" cy="630" rx="24" ry="11"/><ellipse cx="352" cy="636" rx="28" ry="12"/><ellipse cx="92" cy="654" rx="30" ry="11"/></g>
    ${ridge([[-40, 664], [90, 648], [200, 630], [300, 614], [400, 588], [470, 560], [540, 500], [620, 462], [680, 448], [900, 444], [960, 458], [1030, 492], [1080, 546], [1120, 600], [1170, 640], [1240, 650]], 810, "var(--c-table)")}
    <path d="M540 500 L620 462 L680 448 H900 L960 458 L1030 492 L1080 546 L1060 560 C 1010 516 960 490 900 478 L690 478 C 650 484 600 512 560 548 Z" fill="var(--c-cliff)" opacity=".55"/>
    <path d="M680 448 H900 L960 458" fill="none" stroke="var(--c-light)" stroke-width="4" opacity=".34"/>
    <g stroke="var(--c-light)" stroke-width="3" opacity=".22" fill="none"><path d="M560 548 L620 462 M640 478 L660 500 M720 478 L716 520 M800 478 L808 528 M880 478 L872 520 M940 482 L990 514 M1010 480 L1060 560"/></g>
    <g>${cliffStreaks}</g>
    <g>${rocks}</g>
    <g fill="var(--c-cliff)" opacity=".45"><rect x="540" y="556" width="520" height="20" rx="3"/><rect x="582" y="604" width="452" height="16" rx="3"/><rect x="610" y="648" width="420" height="14" rx="3"/></g>
    <g fill="var(--c-cliff)" opacity=".28"><rect x="556" y="544" width="490" height="8" rx="3"/><rect x="600" y="594" width="420" height="7" rx="3"/><rect x="630" y="640" width="384" height="6" rx="3"/></g>
    <g stroke="var(--c-dark)" stroke-width="2.2" opacity=".22" fill="none"><path d="M560 590 q 60 -10 120 -2 M760 600 q 70 -8 130 0 M640 640 q 70 -8 140 0 M840 650 q 50 -6 100 0 M540 682 q 80 -8 160 0 M900 692 q 60 -6 120 0"/></g>
    <g fill="var(--c-forest)" opacity=".8"><ellipse cx="500" cy="696" rx="80" ry="22"/><ellipse cx="640" cy="704" rx="90" ry="20"/><ellipse cx="800" cy="700" rx="96" ry="22"/><ellipse cx="960" cy="702" rx="88" ry="20"/><ellipse cx="1060" cy="700" rx="60" ry="18"/><ellipse cx="430" cy="708" rx="56" ry="16"/></g>
    <g fill="var(--c-forest2)" opacity=".8"><ellipse cx="560" cy="704" rx="50" ry="12"/><ellipse cx="760" cy="708" rx="56" ry="12"/><ellipse cx="930" cy="708" rx="50" ry="12"/></g>
    <g>${tableTrees}</g>
    <g>${cloth}</g>
    <path d="M1150 648 C 1172 600 1214 532 1244 494 C 1256 480 1268 478 1278 488 C 1300 520 1330 590 1352 652 Z" fill="var(--c-cliff)"/>
    <path d="M1244 494 C 1228 528 1208 570 1194 616 C 1214 578 1238 546 1262 526 Z" fill="var(--c-light)" opacity=".22"/>
    <path d="M1264 500 C 1280 536 1300 588 1316 648" fill="none" stroke="var(--c-table)" stroke-width="4" opacity=".55"/>
    <path d="M1270 494 C 1264 482 1262 470 1268 462 C 1278 468 1284 480 1282 494 Z" fill="var(--c-cliff)"/>
    ${hill([[-40, 700], [150, 664], [310, 678], [470, 694], [640, 686], [820, 700], [1020, 692], [1240, 702], [1460, 696], [1640, 704]], 810, "var(--c-slope)")}
    ${hill([[-40, 732], [260, 712], [520, 700], [780, 708], [1040, 700], [1300, 710], [1640, 708]], 810, "var(--c-slope)", { opacity: 0.75 })}
    <g>${shrubs}</g>
  </g>
  <g id="l-city-far">
    ${skyline({ x: 420, end: 746, base: 762, minW: 34, maxW: 62, minH: 50, maxH: 150, fills: ["var(--c-mid2)", "var(--c-mid)", "var(--c-glass)"], win: true, winX: 15, winY: 21, seed: 641 })}
    <g>
      <ellipse class="lamp-glow" cx="790" cy="520" rx="80" ry="160" opacity=".4"/>
      <rect x="752" y="420" width="76" height="342" fill="var(--c-glass)"/>
      <rect x="752" y="420" width="20" height="342" fill="var(--c-light)" opacity=".35"/>
      <rect x="810" y="420" width="18" height="342" fill="var(--c-steel2)" opacity=".5"/>
      <path d="M752 420 L772 396 H808 L828 420 Z" fill="var(--c-glass)"/>
      <path d="M772 396 L790 382 L808 396 Z" fill="var(--c-steel)"/>
      <path d="M790 382 V358" stroke="var(--c-steel)" stroke-width="3"/>
      <g stroke="var(--c-steel)" stroke-width="2.4" opacity=".5"><path d="M752 462 H828 M752 504 H828 M752 546 H828 M752 588 H828 M752 630 H828 M752 672 H828 M752 714 H828"/></g>
      ${facade(758, 432, 64, 316, { cols: 4, rows: 11, mx: 5, my: 6, gx: 6, gy: 8, lit: 0.48, seed: 1451 })}
      <g class="lights-layer">${facade(758, 432, 64, 316, { cols: 4, rows: 11, mx: 5, my: 6, gx: 6, gy: 8, lit: 0.8, seed: 1452 })}</g>
    </g>
    ${skyline({ x: 832, end: 1620, base: 762, minW: 34, maxW: 62, minH: 50, maxH: 176, fills: ["var(--c-mid2)", "var(--c-mid)", "var(--c-glass)", "var(--c-far2)"], win: true, winX: 15, winY: 21, seed: 642 })}
    <g>
      <rect x="1052" y="752" width="150" height="10" fill="var(--c-stone2)"/>
      <path d="M1054 752 C 1054 690 1086 660 1127 660 C 1168 660 1200 690 1200 752 Z" fill="var(--c-white)"/>
      <path d="M1054 752 C 1054 690 1086 660 1127 660" fill="none" stroke="var(--c-light)" stroke-width="4" opacity=".6"/>
      <ellipse cx="1127" cy="676" rx="52" ry="14" fill="var(--c-stone2)" opacity=".55"/>
      <g fill="none" stroke="var(--c-steel2)" stroke-width="2.6" opacity=".5"><path d="M1078 748 C 1080 706 1100 686 1127 682 M1127 682 C 1154 686 1174 706 1176 748 M1102 752 C 1104 716 1114 696 1127 688 M1152 752 C 1150 716 1140 696 1127 688"/></g>
      <g fill="var(--c-steel2)" opacity=".65"><rect x="1076" y="752" width="8" height="10"/><rect x="1123" y="752" width="8" height="10"/><rect x="1170" y="752" width="8" height="10"/></g>
      <g class="lights-layer" fill="#fff2c8"><path d="M1084 748 C 1086 712 1102 692 1127 686 C 1152 692 1168 712 1170 748 Z" opacity=".8"/></g>
    </g>
    <g>
      <ellipse class="lamp-glow" cx="962" cy="668" rx="86" ry="86" opacity=".5"/>
      <path d="M944 760 L962 668 L980 760" fill="none" stroke="var(--c-steel)" stroke-width="6" stroke-linecap="round"/>
      <path d="M922 760 L962 700 L1002 760" fill="none" stroke="var(--c-steel2)" stroke-width="4" stroke-linecap="round" opacity=".7"/>
      <rect x="916" y="754" width="92" height="9" fill="var(--c-stone2)"/>
      <circle cx="962" cy="668" r="54" fill="none" stroke="var(--c-steel)" stroke-width="5"/>
      <circle cx="962" cy="668" r="44" fill="none" stroke="var(--c-steel2)" stroke-width="2.4" opacity=".6"/>
      <g>${wheelSpokes}</g>
      <g>${wheelCabs}</g>
      <circle cx="962" cy="668" r="7" fill="var(--c-steel2)"/>
    </g>
    <g>
      <path d="M1500 760 L1512 690 H1524 L1520 760 M1560 760 L1548 690 H1536 L1540 760" fill="none" stroke="var(--c-accent3)" stroke-width="5"/>
      <path d="M1502 760 L1570 700 H1564 L1508 760 Z" fill="var(--c-accent3)"/>
      <path d="M1516 706 L1544 706 M1552 700 L1544 716 M1544 716 V736" fill="none" stroke="var(--c-accent3)" stroke-width="4"/>
    </g>
  </g>
  <g id="l-city-mid">
    ${bokaap}
    ${blossomTree(822, 760, 0.5)}
    ${palm(858, 760, 0.54, { flip: true })}
    ${palm(1340, 762, 0.54)}
    ${roundTree(1510, 764, 0.6)}
    ${lampPost(802, 754, 0.84, { side: 1 })}
    ${lampPost(1310, 754, 0.84, { side: -1 })}
    ${person(316, 760, 0.62, "var(--c-accent3)")}
    ${person(392, 760, 0.56, "var(--c-accent)")}
    ${person(486, 760, 0.6, "var(--c-accent2)")}
    ${person(656, 760, 0.58, "var(--c-h4)")}
    ${person(742, 760, 0.62, "var(--c-accent3)")}
  </g>
  <g id="l-city-near"></g>
  <g id="l-city-front">
    <defs>
      <linearGradient id="lecap-water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--c-water)"/><stop offset="1" stop-color="var(--c-water2)"/></linearGradient>
    </defs>
    <rect x="-40" y="788" width="1680" height="112" fill="url(#lecap-water)"/>
    <g>${crest}</g>
    <g>${waveLines}</g>
    <rect x="-40" y="758" width="1680" height="30" fill="var(--c-ground)"/>
    <path d="M-40 762 H1640" stroke="var(--c-light)" stroke-width="3" opacity=".35"/>
    <path d="M-40 790 H1640" stroke="var(--c-light)" stroke-width="4" opacity=".5"/>
    <g stroke="var(--c-ground2)" stroke-width="2" opacity=".4"><path d="M-40 774 H1640"/></g>
    <g>${railPosts}</g>
    <path d="M-40 768 H1200 M-40 778 H1200" stroke="var(--c-stone2)" stroke-width="3.4" opacity=".85"/>
    <g fill="none" stroke="var(--c-dark)" stroke-width="2.6" stroke-linecap="round" opacity=".5"><path d="M636 506 q 6 -8 11 -1 q 5 -7 11 1 M708 474 q 6 -8 11 -1 q 5 -7 11 1 M1472 522 q 6 -8 11 -1 q 5 -7 11 1 M864 542 q 5 -7 9 -1 q 4 -6 9 1"/></g>
    <g transform="translate(620 862)">
      <g class="city-bob" style="--bob-dur:5.2s">
        <ellipse cx="0" cy="10" rx="62" ry="6" fill="var(--c-water2)" opacity=".35"/>
        <path d="M-56 -4 L54 -4 L42 10 H-42 Z" fill="var(--c-accent2)"/>
        <path d="M-56 -4 L54 -4 L50 2 H-53 Z" fill="var(--c-cream)"/>
        <rect x="-24" y="-24" width="44" height="20" rx="3" fill="var(--c-cream)"/>
        <rect x="-28" y="-28" width="52" height="6" rx="2" fill="var(--c-accent)"/>
        <g class="win-glass"><rect x="-18" y="-20" width="9" height="9" rx="2"/><rect x="-5" y="-20" width="9" height="9" rx="2"/><rect x="8" y="-20" width="9" height="9" rx="2"/></g>
        <g class="win-lit"><rect x="-18" y="-20" width="9" height="9" rx="2"/><rect x="-5" y="-20" width="9" height="9" rx="2"/><rect x="8" y="-20" width="9" height="9" rx="2"/></g>
        <path d="M20 -28 V-48" stroke="var(--c-dark)" stroke-width="3"/>
        <path d="M22 -48 L40 -42 L22 -36 Z" fill="var(--c-accent3)"/>
      </g>
    </g>
    <g transform="translate(1512 866)">
      <g class="city-bob" style="--bob-dur:6s">
        <ellipse cx="0" cy="14" rx="84" ry="6" fill="var(--c-water2)" opacity=".35"/>
        <path d="M-78 0 L78 0 L66 16 H-66 Z" fill="var(--c-cream)"/>
        <path d="M-78 0 L78 0 L74 6 H-76 Z" fill="var(--c-accent2)"/>
        <path d="M-62 -28 H14 L26 -6 H-70 Z" fill="var(--c-cream)"/>
        <path d="M-52 -42 H2 L12 -26 H-58 Z" fill="var(--c-light)"/>
        <g class="win-glass"><rect x="-56" y="-22" width="11" height="9" rx="2"/><rect x="-41" y="-22" width="11" height="9" rx="2"/><rect x="-26" y="-22" width="11" height="9" rx="2"/><rect x="-11" y="-22" width="11" height="9" rx="2"/><rect x="4" y="-22" width="11" height="9" rx="2"/></g>
        <g class="win-lit"><rect x="-56" y="-22" width="11" height="9" rx="2"/><rect x="-41" y="-22" width="11" height="9" rx="2"/><rect x="-26" y="-22" width="11" height="9" rx="2"/><rect x="-11" y="-22" width="11" height="9" rx="2"/><rect x="4" y="-22" width="11" height="9" rx="2"/></g>
        <g class="win-lit"><rect x="-46" y="-38" width="10" height="8" rx="2"/><rect x="-30" y="-38" width="10" height="8" rx="2"/><rect x="-14" y="-38" width="10" height="8" rx="2"/></g>
        <path d="M-40 -42 V-56 H-30 V-42" fill="var(--c-accent3)"/>
        <path d="M52 -6 V-34" stroke="var(--c-dark)" stroke-width="3"/>
        <path d="M54 -34 L74 -28 L54 -22 Z" fill="var(--c-accent)"/>
      </g>
    </g>
    <g transform="translate(742 786)">
      <ellipse cx="0" cy="4" rx="56" ry="5" fill="var(--c-dark)" opacity=".16"/>
      <path d="M-44 -2 V-70 M44 -2 V-70" stroke="var(--c-wood)" stroke-width="5"/>
      <path d="M-52 -72 Q 0 -92 52 -72 L44 -58 H-44 Z" fill="var(--c-accent)"/>
      <path d="M-26 -74 l10 -6 l10 6 l10 -6 l10 6 l10 -6 l10 6 l10 -6" fill="none" stroke="var(--c-cream)" stroke-width="6"/>
      <rect x="-52" y="-24" width="104" height="10" rx="3" fill="var(--c-wood)"/>
      <rect x="-54" y="-26" width="108" height="5" rx="2" fill="var(--c-cream)" opacity=".7"/>
      <g>
        <path d="M-44 -16 H-24 L-27 2 H-41 Z" fill="var(--c-stone2)"/>
        <path d="M-20 -16 H0 L-3 2 H-17 Z" fill="var(--c-stone2)"/>
        <path d="M4 -16 H24 L21 2 H7 Z" fill="var(--c-stone2)"/>
        <path d="M28 -16 H46 L43 2 H31 Z" fill="var(--c-stone2)"/>
      </g>
      <g fill="var(--c-leaf)"><circle cx="-36" cy="-22" r="8"/><circle cx="-12" cy="-22" r="8"/><circle cx="12" cy="-22" r="8"/><circle cx="36" cy="-22" r="8"/></g>
      <g fill="var(--c-accent3)"><circle cx="-36" cy="-28" r="4"/><circle cx="-24" cy="-26" r="3.4"/><circle cx="-12" cy="-29" r="4"/><circle cx="0" cy="-26" r="3.4"/><circle cx="12" cy="-28" r="4"/><circle cx="24" cy="-26" r="3.4"/><circle cx="36" cy="-29" r="4"/><circle cx="44" cy="-26" r="3"/></g>
      <g fill="var(--c-h2)"><circle cx="-28" cy="-24" r="3"/><circle cx="-4" cy="-25" r="3"/><circle cx="20" cy="-24" r="3"/></g>
    </g>
    ${palm(834, 786, 0.7)}
    ${palm(1326, 784, 0.76)}
    ${palm(1546, 778, 0.6, { flip: true })}
    ${bush(560, 792, 0.78)}
    ${bush(616, 790, 0.66)}
    ${person(880, 776, 0.74)}
    ${person(914, 778, 0.64)}
    ${person(962, 776, 0.7)}
    ${person(1064, 777, 0.72)}
    ${person(1178, 776, 0.66)}
    ${person(1164, 778, 0.62, "var(--c-accent3)")}
    ${person(1236, 778, 0.68, "var(--c-accent2)")}
    ${person(1444, 776, 0.7, "var(--c-accent)")}
    ${sailboat(1262, 852, 0.64)}
    ${sailboat(1120, 872, 0.52, { flip: true, dur: 5.6 })}
    <g transform="translate(1012 860)">
      <ellipse cx="0" cy="12" rx="62" ry="5" fill="var(--c-dark)" opacity=".22"/>
      <path d="M-56 0 L56 0 L44 14 H-44 Z" fill="var(--c-accent2)"/>
      <path d="M-42 -24 H14 L26 -4 H-50 Z" fill="var(--c-cream)"/>
      <rect x="-32" y="-30" width="38" height="7" rx="2" fill="var(--c-accent)"/>
      <g class="win-glass"><rect x="-38" y="-20" width="11" height="9" rx="2"/><rect x="-23" y="-20" width="11" height="9" rx="2"/><rect x="-8" y="-20" width="11" height="9" rx="2"/></g>
      <g class="win-lit"><rect x="-38" y="-20" width="11" height="9" rx="2"/><rect x="-23" y="-20" width="11" height="9" rx="2"/><rect x="-8" y="-20" width="11" height="9" rx="2"/></g>
      <path d="M20 -26 V-50" stroke="var(--c-dark)" stroke-width="3"/>
      <path d="M22 -50 L42 -44 L22 -38 Z" fill="var(--c-accent)"/>
      <circle class="lamp" cx="48" cy="-6" r="3.4"/>
    </g>
    <ellipse id="l-lake-reflection" cx="0" cy="838" rx="66" ry="106" fill="url(#l-glow-reflection)"/>
  </g>`;
}

function nairobiArt() {
  const random = rng(1899);
  let grass = "";
  for (let i = 0; i < 52; i += 1) {
    const gx = -20 + random() * 1680;
    const gy = 796 + random() * 98;
    const gh = 10 + random() * 15;
    grass += `<path d="M${n(gx)} ${n(gy)} l-4 -${n(gh)} M${n(gx + 5)} ${n(gy)} l0 -${n(gh + 4)} M${n(gx + 10)} ${n(gy)} l4 -${n(gh)}" stroke="var(--c-grass)" stroke-width="2.4" stroke-linecap="round" fill="none" opacity=".8"/>`;
  }
  let flowers = "";
  for (let i = 0; i < 22; i += 1) {
    const fx = 30 + random() * 1540;
    const fy = 812 + random() * 78;
    flowers += `<circle cx="${n(fx)}" cy="${n(fy)}" r="${n(2.6 + random() * 2)}" fill="${["var(--c-accent2)", "var(--c-light)", "var(--c-accent)"][i % 3]}" opacity=".85"/>`;
  }
  const giraffe = (x, y, s) => `
    <g transform="translate(${x} ${y}) scale(${s})">
      <ellipse cx="2" cy="4" rx="46" ry="7" fill="var(--c-dark)" opacity=".22"/>
      <path d="M-26 -74 L-30 0 M-14 -76 L-10 0 M-2 -74 L-2 0 M26 -70 L30 0 M38 -64 L44 0" stroke="var(--c-gir)" stroke-width="6.6" stroke-linecap="round"/>
      <path d="M-26 -74 L-30 0 M-14 -76 L-10 0" stroke="var(--c-gir2)" stroke-width="2.2" opacity=".4" fill="none"/>
      <path d="M-38 -80 C-30 -96 -8 -100 8 -94 C 28 -98 44 -86 46 -70 C 34 -58 10 -58 -8 -62 C -22 -64 -32 -70 -38 -80 Z" fill="var(--c-gir)"/>
      <path d="M8 -94 C 28 -98 44 -86 46 -70 C 42 -66 36 -62 30 -60 C 30 -74 22 -86 8 -94 Z" fill="var(--c-gir2)" opacity=".32"/>
      <path d="M-36 -82 C-48 -76 -50 -62 -46 -48" fill="none" stroke="var(--c-gir)" stroke-width="4.4" stroke-linecap="round"/>
      <path d="M-46 -48 C-52 -42 -52 -34 -48 -30 C-42 -34 -42 -42 -46 -48 Z" fill="var(--c-gir2)"/>
      <path d="M36 -88 C 46 -112 48 -140 50 -160" fill="none" stroke="var(--c-gir)" stroke-width="12" stroke-linecap="round"/>
      <path d="M40 -94 C 50 -114 52 -140 54 -158" fill="none" stroke="var(--c-gir2)" stroke-width="3" opacity=".5"/>
      <ellipse cx="53" cy="-166" rx="12" ry="7" fill="var(--c-gir)"/>
      <path d="M61 -170 l6 -3 l-3 6 Z" fill="var(--c-gir2)"/>
      <path d="M46 -172 l-5 -9 M54 -173 l0 -10" stroke="var(--c-gir)" stroke-width="3.6" stroke-linecap="round"/>
      <circle cx="48" cy="-174" r="3.4" fill="var(--c-gir)"/>
      <circle cx="57" cy="-167" r="1.9" fill="var(--c-dark)"/>
      <g fill="var(--c-gir2)" opacity=".8"><ellipse cx="-16" cy="-84" rx="7" ry="5"/><ellipse cx="2" cy="-76" rx="7" ry="5"/><ellipse cx="18" cy="-86" rx="6" ry="4.6"/><ellipse cx="26" cy="-74" rx="5.6" ry="4.4"/><ellipse cx="-24" cy="-72" rx="5" ry="4"/><ellipse cx="34" cy="-84" rx="5" ry="3.8"/><ellipse cx="40" cy="-104" rx="4.6" ry="3.6"/><ellipse cx="42" cy="-124" rx="4.2" ry="3.2"/><ellipse cx="44" cy="-142" rx="3.8" ry="3"/></g>
    </g>`;
  const zebra = (x, y, s, flip) => `
    <g transform="translate(${x} ${y}) scale(${s * flip} ${s})">
      <ellipse cx="0" cy="3" rx="40" ry="6" fill="var(--c-dark)" opacity=".2"/>
      <path d="M-24 -56 V0 M-12 -56 V0 M12 -54 V0 M24 -50 V0" stroke="var(--c-white)" stroke-width="6" stroke-linecap="round"/>
      <path d="M-24 -56 V-30 M-12 -56 V-32 M12 -54 V-28 M24 -50 V-26" stroke="var(--c-dark)" stroke-width="3.2" opacity=".8"/>
      <path d="M-36 -60 C-32 -82 -6 -88 12 -84 C 30 -86 42 -74 42 -60 C 34 -50 8 -48 -10 -52 C -22 -54 -30 -56 -36 -60 Z" fill="var(--c-white)"/>
      <g stroke="var(--c-dark)" stroke-width="4.4" fill="none" opacity=".82"><path d="M-26 -80 l3 24 M-14 -85 l2 32 M-2 -86 l1 34 M10 -86 l1 34 M22 -82 l2 30 M32 -76 l3 22"/></g>
      <path d="M-32 -66 C-44 -56 -48 -44 -44 -32" fill="none" stroke="var(--c-white)" stroke-width="4.6" stroke-linecap="round"/>
      <path d="M-44 -32 l-5 10 M-44 -32 l4 10" stroke="var(--c-dark)" stroke-width="3" stroke-linecap="round"/>
      <path d="M34 -74 C 44 -92 46 -100 50 -112" fill="none" stroke="var(--c-white)" stroke-width="13" stroke-linecap="round"/>
      <g stroke="var(--c-dark)" stroke-width="3.2" fill="none" opacity=".82"><path d="M38 -84 l7 -2 M42 -95 l7 -2 M46 -106 l6 -2"/></g>
      <path d="M46 -118 C 52 -126 62 -124 66 -116 L 70 -104 L 60 -100 L 48 -106 Z" fill="var(--c-white)"/>
      <path d="M64 -108 L70 -104 L60 -100 Z" fill="var(--c-dark)" opacity=".8"/>
      <circle cx="56" cy="-115" r="2" fill="var(--c-dark)"/>
      <path d="M48 -122 C 46 -134 48 -142 52 -148 C 56 -142 57 -132 55 -122 Z" fill="var(--c-dark)"/>
      <path d="M52 -124 l2 -11 l5 9 M58 -122 l6 -8 l1 10" fill="var(--c-white)" stroke="var(--c-dark)" stroke-width="2.2"/>
    </g>`;
  const jeep = (x, y, s) => `
    <g transform="translate(${x} ${y}) scale(${s})">
      <ellipse cx="0" cy="8" rx="78" ry="7" fill="var(--c-dark)" opacity=".22"/>
      <rect x="-68" y="-34" width="136" height="34" rx="6" fill="var(--c-jeep)"/>
      <rect x="-68" y="-22" width="136" height="6" fill="var(--c-accent2)"/>
      <path d="M-52 -34 L-46 -58 H 26 L 34 -34 Z" fill="var(--c-cream)"/>
      <path d="M-50 -38 H 32" stroke="var(--c-jeep2)" stroke-width="5"/>
      <rect x="-22" y="-70" width="66" height="12" rx="3" fill="var(--c-jeep2)"/>
      <path d="M-18 -58 V-70 M40 -58 V-70" stroke="var(--c-dark)" stroke-width="3"/>
      <g class="win-glass"><rect x="-40" y="-50" width="18" height="12" rx="2"/><rect x="-18" y="-50" width="18" height="12" rx="2"/><rect x="4" y="-50" width="16" height="12" rx="2"/><rect x="36" y="-50" width="14" height="12" rx="2"/></g>
      <g class="win-lit"><rect x="-40" y="-50" width="18" height="12" rx="2"/><rect x="-18" y="-50" width="18" height="12" rx="2"/></g>
      <path d="M22 -34 V-12 M-56 -34 V-12" stroke="var(--c-dark)" stroke-width="3" opacity=".4"/>
      <circle cx="-42" cy="0" r="14" fill="var(--c-dark)"/><circle cx="-42" cy="0" r="6" fill="var(--c-stone)"/>
      <circle cx="42" cy="0" r="14" fill="var(--c-dark)"/><circle cx="42" cy="0" r="6" fill="var(--c-stone)"/>
      <rect x="-72" y="-12" width="10" height="8" rx="2" fill="var(--c-accent2)"/>
      <circle class="lamp" cx="70" cy="-14" r="4.6"/><circle class="lamp" cx="-68" cy="-16" r="3.4"/>
      <g class="lamp-glow"><circle cx="72" cy="-14" r="22"/></g>
      <path d="M40 -70 V-92" stroke="var(--c-dark)" stroke-width="2.6"/><circle class="lamp" cx="40" cy="-94" r="3.6"/><g class="lamp-glow"><circle cx="40" cy="-94" r="14"/></g>
    </g>`;
  const balloon = (x, y, s) => `
    <g transform="translate(${x} ${y}) scale(${s})">
      <path d="M0 -122 C 40 -122 58 -92 50 -64 C 44 -44 24 -30 12 -22 H-12 C-24 -30 -44 -44 -50 -64 C-58 -92 -40 -122 0 -122 Z" fill="var(--c-accent3)"/>
      <path d="M-16 -122 C-34 -116 -44 -100 -46 -84 C-30 -90 -18 -104 -12 -122 Z" fill="var(--c-accent2)"/>
      <path d="M16 -122 C 34 -116 44 -100 46 -84 C 30 -90 18 -104 12 -122 Z" fill="var(--c-accent)"/>
      <path d="M-46 -72 C-28 -64 -8 -60 0 -60 C 8 -60 28 -64 46 -72 C 42 -50 24 -34 12 -24 H-12 C-24 -34 -42 -50 -46 -72 Z" fill="var(--c-accent2)" opacity=".7"/>
      <path d="M-50 -66 C-30 -58 -10 -56 0 -56 C 10 -56 30 -58 50 -66" fill="none" stroke="var(--c-cream)" stroke-width="4" opacity=".8"/>
      <path d="M-12 -22 L-8 -8 M12 -22 L8 -8" stroke="var(--c-dark)" stroke-width="2.4"/>
      <rect x="-11" y="-9" width="22" height="15" rx="3" fill="var(--c-wood)"/>
      <path d="M-11 -2 H11" stroke="var(--c-accent3)" stroke-width="3"/>
    </g>`;
  const mound = (x, y, s) => `
    <g transform="translate(${x} ${y}) scale(${s})">
      <ellipse cx="0" cy="2" rx="30" ry="5" fill="var(--c-dark)" opacity=".2"/>
      <path d="M-26 2 C -22 -26 -10 -62 -2 -70 C 4 -62 14 -30 22 2 Z" fill="var(--c-mound)"/>
      <path d="M-2 -70 C 4 -62 14 -30 22 2 H 6 C 4 -24 2 -50 -2 -70 Z" fill="var(--c-mound2)" opacity=".6"/>
      <path d="M-8 -40 q 8 4 14 0 M-12 -20 q 10 4 20 0" fill="none" stroke="var(--c-mound2)" stroke-width="2.4" opacity=".6"/>
    </g>`;
  const signpost = (x, y, s) => `
    <g transform="translate(${x} ${y}) scale(${s})">
      <ellipse cx="0" cy="2" rx="16" ry="3" fill="var(--c-dark)" opacity=".2"/>
      <rect x="-4" y="-92" width="8" height="94" fill="var(--c-wood)"/>
      <path d="M-34 -88 H34 L48 -74 L34 -60 H-34 Z" fill="var(--c-wood2)"/>
      <path d="M-26 -80 H22 M-26 -74 H14 M-26 -68 H20" stroke="var(--c-cream)" stroke-width="3" opacity=".7"/>
      <path d="M-34 -88 H34 L48 -74 L34 -60 H-34 Z" fill="none" stroke="var(--c-cream)" stroke-width="2" opacity=".35"/>
      <path d="M-14 -60 V-40 M14 -60 V-40" stroke="var(--c-wood2)" stroke-width="4" opacity=".5"/>
    </g>`;
  const ostrich = (x, y, s, flip) => `
    <g transform="translate(${x} ${y}) scale(${s * (flip ? -1 : 1)} ${s})">
      <ellipse cx="0" cy="3" rx="27" ry="4.6" fill="var(--c-dark)" opacity=".24"/>
      <path d="M-12 -44 L-19 0 M0 -44 L-3 0 M8 -40 L14 0" stroke="var(--c-dark)" stroke-width="5.6" stroke-linecap="round"/>
      <path d="M-12 -44 L-19 0 M0 -44 L-3 0" stroke="var(--c-wood)" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M-26 -52 C -24 -78 -4 -86 16 -80 C 32 -76 36 -62 30 -50 C 14 -38 -10 -40 -26 -52 Z" fill="var(--c-dark)"/>
      <path d="M-22 -56 C -14 -74 0 -80 14 -76 C 4 -72 -8 -66 -14 -52 Z" fill="var(--c-wood)" opacity=".55"/>
      <path d="M-8 -46 q 10 6 22 2 M-2 -54 q 10 6 20 2 M6 -62 q 8 4 14 2" fill="none" stroke="var(--c-light)" stroke-width="2.4" stroke-linecap="round" opacity=".35"/>
      <path d="M14 -76 C 23 -94 21 -114 19 -128" fill="none" stroke="var(--c-stone)" stroke-width="7.4" stroke-linecap="round"/>
      <path d="M15 -78 C 24 -94 22 -114 20 -128" fill="none" stroke="var(--c-wood)" stroke-width="2.2" opacity=".5"/>
      <ellipse cx="19" cy="-132" rx="8.4" ry="5.6" fill="var(--c-stone)"/>
      <path d="M25 -133 l9 2 l-9 4 Z" fill="var(--c-accent2)"/>
      <circle cx="22" cy="-134" r="1.7" fill="var(--c-dark)"/>
      <path d="M-24 -54 C -36 -50 -40 -38 -34 -28" fill="none" stroke="var(--c-stone)" stroke-width="4" stroke-linecap="round"/>
      <path d="M-36 -30 l-3 7 M-34 -29 l3 7" stroke="var(--c-dark)" stroke-width="2.4" stroke-linecap="round"/>
    </g>`;
  const ranger = (x, y, s, hat) => `
    <g transform="translate(${x} ${y}) scale(${s})">
      <ellipse cx="0" cy="1" rx="14" ry="3.4" fill="var(--c-dark)" opacity=".28"/>
      <circle cx="0" cy="-49" r="6.6" fill="var(--c-gir2)"/>
      <ellipse cx="0" cy="-55" rx="12.4" ry="3.6" fill="${hat}"/><path d="M-7 -55 Q 0 -65 7 -55 Z" fill="${hat}"/>
      <path d="M-7 -41 C-9 -30 -7 -18 -6 -12 H-1 L0 -26 L1 -12 H6 C7 -20 9 -30 7 -41 C4 -44 -4 -44 -7 -41 Z" fill="var(--c-stone)"/>
      <path d="M-7 -30 H7 M0 -41 V-12" stroke="var(--c-wood2)" stroke-width="1.8" opacity=".5"/>
      <path d="M6 -38 L13 -32 L10 -20" fill="none" stroke="var(--c-gir2)" stroke-width="3.4" stroke-linecap="round"/>
    </g>`;
  return `
  <g id="l-city-back">
    ${ridge([[-40, 650], [160, 604], [330, 636], [520, 590], [700, 630], [900, 600], [1120, 636], [1310, 594], [1480, 628], [1640, 606]], 800, "var(--c-far)")}
    ${ridge([[-40, 690], [200, 668], [440, 682], [660, 664], [900, 674], [1140, 662], [1360, 676], [1540, 660], [1640, 668]], 800, "var(--c-far2)", { opacity: 0.6 })}
    ${ridge([[-40, 708], [240, 692], [520, 706], [800, 700], [1080, 710], [1360, 698], [1640, 708]], 800, "var(--c-ground2)", { opacity: 0.6 })}
    <g fill="none" stroke="var(--c-dark)" stroke-width="2.6" stroke-linecap="round" opacity=".5">
      <path d="M560 250 q 8 -9 16 0 q 8 -9 16 0 M604 268 q 7 -8 14 0 q 7 -8 14 0 M640 240 q 6 -7 12 0 q 6 -7 12 0 M1180 286 q 8 -9 16 0 q 8 -9 16 0 M1222 302 q 7 -8 14 0 q 7 -8 14 0 M1480 236 q 7 -8 14 0 q 7 -8 14 0"/>
    </g>
    <g transform="translate(176 742) scale(1.05)">
      <path d="M-12 0 C-8 -38 -14 -74 -6 -104 M10 0 C6 -38 12 -70 8 -100 M-2 -56 C-26 -70 -46 -86 -64 -102 M4 -62 C26 -74 46 -86 64 -102 M0 -78 C-8 -92 -14 -104 -18 -116 M2 -80 C10 -94 20 -104 26 -116" fill="none" stroke="var(--c-wood2)" stroke-width="7" stroke-linecap="round"/>
      <ellipse cx="-44" cy="-110" rx="58" ry="15" fill="var(--c-tree)"/>
      <ellipse cx="46" cy="-114" rx="62" ry="16" fill="var(--c-tree)"/>
      <ellipse cx="0" cy="-132" rx="84" ry="21" fill="var(--c-tree2)"/>
      <ellipse cx="-24" cy="-142" rx="46" ry="11" fill="var(--c-tree2)" opacity=".8"/>
    </g>
    ${balloon(340, 356, 0.9)}
    ${balloon(1308, 286, 0.44)}
  </g>
  <g id="l-city-far">
    ${skyline({ x: 424, end: 700, base: 760, minW: 34, maxW: 60, minH: 60, maxH: 150, fills: ["var(--c-mid2)", "var(--c-mid)", "var(--c-brick)"], win: true, winX: 15, winY: 21, seed: 651 })}
    <g>
      <ellipse class="lamp-glow" cx="772" cy="470" rx="96" ry="120" opacity=".5"/>
      <rect x="738" y="448" width="64" height="312" fill="var(--c-glass)"/>
      <rect x="738" y="448" width="17" height="312" fill="var(--c-light)" opacity=".34"/>
      <rect x="790" y="448" width="12" height="312" fill="var(--c-glass2)" opacity=".6"/>
      <g stroke="var(--c-glass2)" stroke-width="2.6" opacity=".55"><path d="M738 482 H802 M738 514 H802 M738 546 H802 M738 578 H802 M738 610 H802 M738 642 H802 M738 674 H802 M738 706 H802 M738 738 H802"/></g>
      <g stroke="var(--c-brick)" stroke-width="3" opacity=".5"><path d="M738 580 V760 M802 580 V760 M738 760 H802"/></g>
      <rect x="726" y="740" width="88" height="20" fill="var(--c-stone)"/>
      <rect x="726" y="740" width="88" height="5" fill="var(--c-light)" opacity=".5"/>
      ${facade(744, 462, 52, 270, { cols: 3, rows: 10, mx: 4, my: 5, gx: 6, gy: 8, lit: 0.45, seed: 652 })}
      <g class="lights-layer">${facade(744, 462, 52, 270, { cols: 3, rows: 10, mx: 4, my: 5, gx: 6, gy: 8, lit: 0.8, seed: 653 })}</g>
      <ellipse cx="770" cy="450" rx="44" ry="9" fill="var(--c-stone2)"/>
      <path d="M732 450 L770 396 L808 450 Z" fill="var(--c-steel)"/>
      <path d="M744 448 L770 402 L776 448 Z" fill="var(--c-light)" opacity=".3"/>
      <path d="M756 448 L770 404 M770 404 L786 448 M762 448 L770 420 M778 448 L770 420" stroke="var(--c-arch)" stroke-width="1.8" opacity=".35" fill="none"/>
      <path d="M770 396 V380" stroke="var(--c-steel)" stroke-width="3"/>
      <circle class="lamp" cx="770" cy="378" r="3.8"/>
      <rect x="730" y="664" width="22" height="96" fill="var(--c-stone)"/>
      <rect x="786" y="664" width="22" height="96" fill="var(--c-stone2)"/>
      <rect x="730" y="664" width="22" height="5" fill="var(--c-light)" opacity=".5"/><rect x="786" y="664" width="22" height="5" fill="var(--c-light)" opacity=".35"/>
      ${facade(733, 676, 16, 78, { cols: 2, rows: 5, mx: 2, my: 4, gx: 3, gy: 6, lit: 0.5, seed: 654 })}
      ${facade(789, 676, 16, 78, { cols: 2, rows: 5, mx: 2, my: 4, gx: 3, gy: 6, lit: 0.5, seed: 655 })}
      <g class="lights-layer">${facade(733, 676, 16, 78, { cols: 2, rows: 5, mx: 2, my: 4, gx: 3, gy: 6, lit: 0.8, seed: 656 })}${facade(789, 676, 16, 78, { cols: 2, rows: 5, mx: 2, my: 4, gx: 3, gy: 6, lit: 0.8, seed: 657 })}</g>
      <rect x="812" y="692" width="46" height="68" fill="var(--c-stone)"/>
      <path d="M810 694 L835 656 L860 694 Z" fill="var(--c-steel)"/>
      <path d="M810 694 H860" stroke="var(--c-stone2)" stroke-width="5"/>
      <path d="M824 760 V724 Q 835 712 846 724 V760 Z" fill="var(--c-arch)"/>
      <g class="lights-layer" fill="#ffd98a"><path d="M824 760 V724 Q 835 712 846 724 V760 Z"/></g>
    </g>
    ${skyline({ x: 852, end: 1640, base: 760, minW: 32, maxW: 60, minH: 56, maxH: 186, fills: ["var(--c-brick)", "var(--c-mid)", "var(--c-mid2)", "var(--c-glass)"], win: true, winX: 15, winY: 21, seed: 654 })}
    <g>
      <ellipse class="lamp-glow" cx="1474" cy="470" rx="80" ry="140" opacity=".45"/>
      <rect x="1446" y="430" width="56" height="330" fill="var(--c-glass)"/>
      <rect x="1446" y="430" width="15" height="330" fill="var(--c-light)" opacity=".34"/>
      <rect x="1488" y="430" width="14" height="330" fill="var(--c-glass2)" opacity=".55"/>
      <rect x="1458" y="400" width="32" height="34" fill="var(--c-glass2)"/>
      <rect x="1464" y="374" width="20" height="28" fill="var(--c-glass)"/>
      <path d="M1464 374 L1474 344 L1484 374 Z" fill="var(--c-steel)"/>
      <path d="M1474 344 V318" stroke="var(--c-steel)" stroke-width="3"/>
      <g stroke="var(--c-glass2)" stroke-width="2.4" opacity=".5"><path d="M1446 466 H1502 M1446 502 H1502 M1446 538 H1502 M1446 574 H1502 M1446 610 H1502 M1446 646 H1502 M1446 682 H1502 M1446 718 H1502"/></g>
      ${facade(1452, 442, 44, 300, { cols: 3, rows: 11, mx: 4, my: 5, gx: 5, gy: 7, lit: 0.45, seed: 1461 })}
      <g class="lights-layer">${facade(1452, 442, 44, 300, { cols: 3, rows: 11, mx: 4, my: 5, gx: 5, gy: 7, lit: 0.8, seed: 1462 })}</g>
    </g>
    <g fill="var(--c-tree2)" opacity=".85">
      <circle cx="486" cy="752" r="14"/><circle cx="504" cy="748" r="16"/><circle cx="524" cy="752" r="13"/><circle cx="874" cy="752" r="15"/><circle cx="896" cy="748" r="17"/><circle cx="918" cy="752" r="14"/><circle cx="1226" cy="752" r="14"/><circle cx="1246" cy="748" r="16"/><circle cx="1266" cy="752" r="13"/>
    </g>
  </g>
  <g id="l-city-mid">
    ${acacia(452, 764, 0.92)}
    ${acacia(898, 762, 0.62)}
    ${acacia(1372, 764, 1.0)}
    ${acacia(1524, 766, 0.8)}
    ${acacia(268, 760, 0.56)}
    ${bush(1420, 770, 0.8)}
    ${bush(650, 764, 0.7)}
    ${bush(1010, 766, 0.62)}
    ${signpost(556, 764, 1.0)}
    ${mound(1196, 766, 0.62)}
  </g>
  <g id="l-city-near"></g>
  <g id="l-city-front">
    <defs>
      <linearGradient id="nairobi-ground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--c-ground)"/><stop offset="1" stop-color="var(--c-ground2)"/></linearGradient>
      <linearGradient id="nairobi-track" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--c-track)"/><stop offset="1" stop-color="var(--c-track2)"/></linearGradient>
    </defs>
    <rect x="-40" y="750" width="1680" height="154" fill="url(#nairobi-ground)"/>
    <path d="M-40 752 H1640" stroke="var(--c-light)" stroke-width="5" opacity=".32"/>
    <path d="M-40 772 Q 240 758 480 774 Q 720 790 960 772 Q 1220 754 1460 772 Q 1560 780 1640 772 L 1640 792 Q 1420 800 1200 786 Q 960 802 720 820 Q 480 834 240 816 Q 100 806 -40 814 Z" fill="var(--c-ground2)" opacity=".38"/>
    <g fill="var(--c-tree2)" opacity=".28">
      <ellipse cx="150" cy="806" rx="120" ry="16"/><ellipse cx="520" cy="830" rx="150" ry="18"/><ellipse cx="900" cy="816" rx="130" ry="15"/><ellipse cx="1330" cy="838" rx="160" ry="18"/><ellipse cx="1600" cy="810" rx="90" ry="12"/>
    </g>
    <ellipse cx="1012" cy="842" rx="104" ry="18" fill="var(--c-lake)"/>
    <ellipse cx="1012" cy="840" rx="92" ry="13" fill="var(--c-lake2)" opacity=".65"/>
    <ellipse cx="988" cy="836" rx="54" ry="5" fill="var(--c-light)" opacity=".35"/>
    <path d="M916 842 q 16 -6 32 0 M1042 848 q 16 -6 32 0 M982 852 q 14 -5 28 0" fill="none" stroke="var(--c-light)" stroke-width="2.6" stroke-linecap="round" opacity=".55"/>
    <g fill="var(--c-green2)"><ellipse cx="896" cy="840" rx="12" ry="16"/><path d="M896 848 V824 M890 838 l6 -12 l6 12 M888 830 l8 -10 l8 10" stroke="var(--c-green2)" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>
    <g fill="var(--c-green2)"><ellipse cx="1130" cy="846" rx="10" ry="14"/><path d="M1130 852 V832 M1125 842 l5 -10 l5 10" stroke="var(--c-green2)" stroke-width="2.2" fill="none" stroke-linecap="round"/></g>
    <path d="M-40 882 Q 160 866 360 878 Q 580 892 800 874 Q 1020 856 1240 872 Q 1440 886 1640 868 L 1640 900 L-40 900 Z" fill="url(#nairobi-track)"/>
    <path d="M-40 890 Q 180 876 380 886 Q 600 898 820 882 Q 1040 866 1260 880 Q 1460 892 1640 878" fill="none" stroke="var(--c-track2)" stroke-width="3" opacity=".65"/>
    <path d="M-40 898 Q 200 884 400 894 M840 890 Q 1060 874 1280 888 Q 1480 898 1640 886" fill="none" stroke="var(--c-light)" stroke-width="2.4" opacity=".4" stroke-dasharray="22 16"/>
    <g>${grass}</g>
    <g>${flowers}</g>
    ${puddles([[250, 862, 40, 5], [742, 868, 44, 5.6], [1250, 860, 38, 5]])}
    ${mound(620, 836, 0.9)}
    ${mound(1560, 838, 0.66)}
    <g fill="none" stroke="var(--c-dark)" stroke-width="2.2" stroke-linecap="round" opacity=".5">
      <path d="M1090 806 q 8 -9 16 0 q 8 -9 16 0 M1150 792 q 7 -8 14 0 q 7 -8 14 0"/>
    </g>
    ${ostrich(1250, 868, 0.86, true)}
    ${ostrich(455, 846, 0.78, false)}
    ${zebra(640, 848, 1.0, 1)}
    ${zebra(720, 858, 0.86, 1)}
    ${zebra(548, 842, 0.76, -1)}
    ${zebra(1560, 840, 0.86, -1)}
    ${jeep(304, 856, 0.92)}
    ${jeep(1418, 876, 0.72)}
    ${giraffe(1160, 862, 1.16)}
    ${giraffe(1306, 852, 0.84)}
    ${giraffe(1466, 858, 0.76)}
    ${giraffe(170, 842, 0.9)}
    ${ranger(884, 826, 0.82, "var(--c-accent2)")}
    ${ranger(922, 830, 0.7, "var(--c-wood)")}
    ${person(962, 832, 0.82, "var(--c-accent)")}
    ${person(1004, 846, 0.74, "var(--c-accent2)")}
    ${bush(470, 792, 0.9)}
    ${bush(700, 786, 0.7)}
    ${bush(1392, 794, 0.84)}
    ${bush(1606, 792, 0.9)}
    <g fill="var(--c-tree2)" opacity=".8">
      <path d="M-20 900 C -10 872 6 860 14 846 C 20 862 28 878 40 900 Z"/><path d="M52 900 C 58 880 68 868 76 858 C 82 872 88 886 96 900 Z"/>
      <path d="M1548 900 C 1558 876 1572 862 1580 850 C 1588 866 1598 882 1612 900 Z"/><path d="M1620 900 C 1626 886 1634 876 1642 868 L 1648 900 Z"/>
    </g>
  </g>`;
}

function winPane(x, y, w, h, lit = true, rx = 1) {
  return `<rect class="win-glass" x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${rx}"/>${lit ? `<rect class="win-lit" x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${rx}"/>` : ""}`;
}

function dakarArt() {
  const random = rng(2217);
  const dkBuild = [];
  const gull = (x, y, s) => `<path d="M${n(x - 11 * s)} ${n(y)} Q ${n(x - 5 * s)} ${n(y - 8 * s)} ${n(x)} ${n(y - s)} Q ${n(x + 5 * s)} ${n(y - 8 * s)} ${n(x + 11 * s)} ${n(y)}" fill="none" stroke="var(--c-dark)" stroke-width="${n(2.4 * s)}" stroke-linecap="round" opacity=".42"/>`;
  const pirogue = (x, y, s, hull, band, flip) => `
    <g transform="translate(${x} ${y}) scale(${s * (flip ? -1 : 1)} ${s})">
      <g class="city-bob" style="--bob-dur:${(5.2 + (x % 5) * 0.35).toFixed(2)}s">
        <ellipse cx="0" cy="14" rx="96" ry="7" fill="var(--c-water2)" opacity=".45"/>
        <path d="M-88 -6 L92 -10 L80 12 H-74 Z" fill="${hull}"/>
        <path d="M-88 -6 L92 -10 L90 -1 L-88 2 Z" fill="${band}"/>
        <path d="M-74 12 H80 L78 17 H-70 Z" fill="var(--c-dark)" opacity=".3"/>
        <path d="M-88 -6 C -112 -24 -124 -62 -116 -104 L -104 -102 C -106 -68 -94 -34 -78 -14 Z" fill="${hull}"/>
        <path d="M-116 -104 L -104 -102 L -106 -92 Q -112 -96 -117 -94 Z" fill="${band}"/>
        <path d="M-110 -84 C -108 -60 -100 -36 -88 -18" fill="none" stroke="${band}" stroke-width="5" opacity=".9"/>
        <path d="M-84 -4 L 86 -8" stroke="var(--c-light)" stroke-width="2.4" opacity=".4"/>
        <circle cx="-82" cy="-1" r="5.4" fill="var(--c-light)"/><circle cx="-82" cy="-1" r="2.6" fill="var(--c-dark)"/>
        <path d="M-60 0 V-12 M-30 0 V-12 M0 -2 V-14 M30 -2 V-14 M58 -4 V-16" stroke="var(--c-dark)" stroke-width="2" opacity=".35"/>
        <path d="M80 -10 L104 -18 L98 -6 Z" fill="${band}"/>
        <path d="M86 -12 V-92" stroke="var(--c-dark)" stroke-width="3"/>
        <path d="M88 -92 L116 -82 L88 -66 Z" fill="${band}"/>
        <path d="M-54 -14 C -50 -36 -22 -44 4 -36 C 22 -30 34 -18 42 -6" fill="none" stroke="var(--c-light)" stroke-width="2.2" opacity=".55"/>
        <path d="M-48 -16 C -42 -30 -20 -34 2 -28" fill="none" stroke="var(--c-light)" stroke-width="1.8" opacity=".4"/>
        <g fill="var(--c-accent2)"><circle cx="-42" cy="-28" r="4.2"/><circle cx="-24" cy="-37" r="4.2"/><circle cx="-4" cy="-39" r="4.2"/><circle cx="16" cy="-34" r="3.8"/></g>
        <g fill="var(--c-accent3)"><circle cx="-33" cy="-24" r="3"/><circle cx="-12" cy="-32" r="3"/></g>
        <g fill="var(--c-dark)" opacity=".55"><circle cx="-22" cy="-26" r="4.4"/><path d="M-29 -20 Q -22 -25 -15 -20 L -13 -8 H -31 Z"/><circle cx="4" cy="-28" r="4.4"/><path d="M-3 -22 Q 4 -27 11 -22 L 13 -8 H -5 Z"/></g>
        <path d="M-40 -14 L22 4 M12 -12 L52 6" stroke="var(--c-wood)" stroke-width="2.6" stroke-linecap="round"/>
      </g>
    </g>`;
  const skiff = (x, y, s, fill) => `
    <g transform="translate(${x} ${y}) scale(${s})">
      <g class="city-bob" style="--bob-dur:4.6s">
        <ellipse cx="0" cy="8" rx="46" ry="5" fill="var(--c-water2)" opacity=".4"/>
        <path d="M-42 -4 L44 -6 L34 8 H-32 Z" fill="${fill}"/>
        <path d="M-42 -4 L44 -6 L42 0 L-40 2 Z" fill="var(--c-light)" opacity=".35"/>
        <path d="M-24 -4 V-18 H6 V-4 Z" fill="var(--c-light)"/>
        <path d="M-20 -14 H2 V-7 H-20 Z" fill="var(--c-arch)" opacity=".7"/>
        <path d="M14 -6 V-24" stroke="var(--c-dark)" stroke-width="2.6"/>
        <path d="M16 -24 L30 -19 L16 -14 Z" fill="var(--c-accent2)"/>
        <ellipse cx="-8" cy="-22" rx="6" ry="4" fill="var(--c-dark)" opacity=".55"/>
      </g>
    </g>`;
  const carRapide = (x, y, s, flip) => `
    <g transform="translate(${x} ${y}) scale(${s * (flip ? -1 : 1)} ${s})">
      <ellipse cx="0" cy="1" rx="122" ry="7" fill="var(--c-dark)" opacity=".24"/>
      <rect x="-110" y="-98" width="218" height="84" rx="12" fill="var(--c-bus)"/>
      <rect x="-110" y="-46" width="218" height="15" fill="var(--c-bus2)"/>
      <rect x="-110" y="-33" width="218" height="6" fill="var(--c-accent)"/>
      <rect x="-110" y="-78" width="218" height="6" fill="var(--c-light)" opacity=".18"/>
      <rect x="-110" y="-18" width="218" height="6" fill="var(--c-dark)" opacity=".35"/>
      <path d="M-102 -94 H92" stroke="var(--c-bus2)" stroke-width="5" stroke-linecap="round"/>
      <path d="M-94 -98 V-110 M-40 -98 V-112 M20 -98 V-110 M82 -98 V-110" stroke="var(--c-dark)" stroke-width="3.4"/>
      <path d="M-100 -110 H90" stroke="var(--c-dark)" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="-62" cy="-114" rx="22" ry="9" fill="var(--c-accent)"/>
      <ellipse cx="-32" cy="-118" rx="17" ry="10" fill="var(--c-bus2)"/>
      <rect x="-6" y="-122" width="34" height="18" rx="4" fill="var(--c-stone)"/>
      <rect x="-6" y="-122" width="34" height="5" rx="2" fill="var(--c-light)" opacity=".5"/>
      <ellipse cx="52" cy="-114" rx="26" ry="8" fill="var(--c-accent3)"/>
      <path d="M40 -118 L64 -110 M44 -110 L60 -118" stroke="var(--c-light)" stroke-width="2" opacity=".55"/>
      <path d="M-110 -92 L-114 -58 H-108 V-92 Z" fill="var(--c-accent)"/>
      <g class="win-glass"><rect x="-92" y="-86" width="32" height="30" rx="5"/><rect x="-54" y="-86" width="32" height="30" rx="5"/><rect x="-16" y="-86" width="32" height="30" rx="5"/><rect x="22" y="-86" width="32" height="30" rx="5"/><rect x="62" y="-86" width="28" height="30" rx="5"/></g>
      <g class="win-lit"><rect x="-92" y="-86" width="32" height="30" rx="5"/><rect x="-54" y="-86" width="32" height="30" rx="5"/><rect x="-16" y="-86" width="32" height="30" rx="5"/><rect x="22" y="-86" width="32" height="30" rx="5"/><rect x="62" y="-86" width="28" height="30" rx="5"/></g>
      <path d="M-84 -64 L-72 -84 M-46 -64 L-32 -84 M-8 -64 L6 -84 M30 -64 L44 -84 M70 -64 L82 -84" stroke="var(--c-accent2)" stroke-width="2.6" opacity=".55"/>
      <circle cx="-78" cy="-70" r="6" fill="var(--c-dark)" opacity=".5"/>
      <rect x="-114" y="-60" width="7" height="10" rx="2" fill="var(--c-light)"/>
      <rect x="106" y="-60" width="6" height="10" rx="2" fill="var(--c-accent)"/>
      <g fill="var(--c-accent2)"><path d="M-96 -42 l10 -8 l10 8 l-10 8 Z"/><path d="M-66 -42 l10 -8 l10 8 l-10 8 Z"/><path d="M-36 -42 l10 -8 l10 8 l-10 8 Z"/><path d="M-6 -42 l10 -8 l10 8 l-10 8 Z"/><path d="M24 -42 l10 -8 l10 8 l-10 8 Z"/><path d="M54 -42 l10 -8 l10 8 l-10 8 Z"/><path d="M84 -42 l8 -7 l8 7 l-8 7 Z"/></g>
      <g fill="var(--c-accent)"><circle cx="-81" cy="-56" r="4"/><circle cx="-21" cy="-56" r="4"/><circle cx="39" cy="-56" r="4"/><circle cx="99" cy="-56" r="4"/></g>
      <circle cx="-66" cy="-15" r="15" fill="var(--c-dark)"/><circle cx="-66" cy="-15" r="7" fill="var(--c-stone)"/><circle cx="-66" cy="-15" r="2.6" fill="var(--c-dark)"/>
      <circle cx="62" cy="-15" r="15" fill="var(--c-dark)"/><circle cx="62" cy="-15" r="7" fill="var(--c-stone)"/><circle cx="62" cy="-15" r="2.6" fill="var(--c-dark)"/>
      <path d="M-42 -12 H38" stroke="var(--c-dark)" stroke-width="4" opacity=".4"/>
    </g>`;
  const car = (x, y, s, fill, flip) => `
    <g transform="translate(${x} ${y}) scale(${s * (flip ? -1 : 1)} ${s})">
      <ellipse cx="0" cy="1" rx="56" ry="5" fill="var(--c-dark)" opacity=".22"/>
      <path d="M-54 -14 L-50 -28 C -48 -34 -42 -36 -34 -36 H-16 L-6 -54 H26 L38 -36 H46 C 52 -34 56 -26 56 -14 Z" fill="${fill}"/>
      <path d="M-16 -36 L-8 -52 H8 L2 -36 Z" class="win-glass"/><path d="M6 -36 L12 -52 H24 L32 -36 Z" class="win-glass"/>
      <path d="M-16 -36 L-8 -52 H8 L2 -36 Z" class="win-lit"/><path d="M6 -36 L12 -52 H24 L32 -36 Z" class="win-lit"/>
      <path d="M-54 -20 H56" stroke="var(--c-dark)" stroke-width="2" opacity=".3"/>
      <rect x="-57" y="-26" width="7" height="8" rx="2" fill="var(--c-light)"/>
      <rect x="52" y="-26" width="6" height="7" rx="2" fill="var(--c-accent)"/>
      <circle cx="-32" cy="-13" r="13" fill="var(--c-dark)"/><circle cx="-32" cy="-13" r="5.6" fill="var(--c-stone)"/>
      <circle cx="32" cy="-13" r="13" fill="var(--c-dark)"/><circle cx="32" cy="-13" r="5.6" fill="var(--c-stone)"/>
      <path d="M-14 -58 H26" stroke="var(--c-dark)" stroke-width="4" stroke-linecap="round"/>
      <rect x="-10" y="-64" width="22" height="6" rx="2" fill="var(--c-accent2)"/>
    </g>`;
  const stall = (x, y, s) => `
    <g transform="translate(${x} ${y}) scale(${s})">
      <ellipse cx="0" cy="2" rx="60" ry="6" fill="var(--c-dark)" opacity=".22"/>
      <path d="M-54 -34 V0 M54 -34 V0 M-54 -34 H54" stroke="var(--c-wood)" stroke-width="5" stroke-linecap="round"/>
      <path d="M-60 -36 L-56 -58 H56 L60 -36 Z" fill="var(--c-accent2)"/>
      <path d="M-58 -48 L-4 -58 L-4 -36 L-60 -36 Z" fill="var(--c-light)" opacity=".35"/>
      <path d="M-44 -36 L-40 -58 M-22 -36 L-20 -58 M0 -36 L0 -58 M22 -36 L20 -58 M44 -36 L40 -58" stroke="var(--c-accent)" stroke-width="4" opacity=".85"/>
      <path d="M-58 -58 Q 0 -76 58 -58 Z" fill="var(--c-accent)"/>
      <rect x="-52" y="-34" width="104" height="10" rx="2" fill="var(--c-wood)"/>
      <g fill="var(--c-accent2)"><circle cx="-38" cy="-37" r="6"/><circle cx="-24" cy="-36" r="6"/><circle cx="-10" cy="-37" r="6"/></g>
      <g fill="var(--c-accent)"><circle cx="6" cy="-37" r="6"/><circle cx="20" cy="-36" r="6"/><circle cx="34" cy="-37" r="6"/></g>
      <g fill="var(--c-green)"><ellipse cx="-32" cy="-44" rx="10" ry="4"/><ellipse cx="0" cy="-45" rx="11" ry="4"/><ellipse cx="30" cy="-44" rx="10" ry="4"/></g>
      <rect x="-58" y="-26" width="116" height="26" fill="var(--c-accent3)"/>
      <rect x="-58" y="-18" width="116" height="3" fill="var(--c-accent2)"/>
      <path d="M-58 -26 H58" stroke="var(--c-light)" stroke-width="2.4" opacity=".45"/>
      <g class="lamp-glow"><circle cx="46" cy="-52" r="26"/></g>
      <g class="lamp"><circle cx="46" cy="-52" r="4.6"/></g>
      <path d="M46 -34 V-48" stroke="var(--c-dark)" stroke-width="2.4"/>
      ${person(78, 2, 0.8, "var(--c-accent)")}
    </g>`;
  const baobab = (x, y, s) => `
    <g transform="translate(${x} ${y}) scale(${s})">
      <g class="tree-sway" style="--delay:-1.4s">
        <ellipse cx="4" cy="2" rx="62" ry="9" fill="var(--c-dark)" opacity=".22"/>
        <path d="M-34 0 C -40 -30 -38 -66 -24 -92 C -18 -104 -8 -114 -4 -126 L 6 -126 C 8 -112 16 -100 20 -88 C 30 -62 34 -28 30 0 Z" fill="var(--trunk)"/>
        <path d="M2 -126 C 6 -100 16 -70 12 -20 C 10 -10 18 -4 30 0 L 30 -8 C 22 -30 24 -62 8 -112 Z" fill="var(--trunk-dark)" opacity=".5"/>
        <path d="M-26 -46 C -12 -52 8 -54 26 -50 M-30 -20 C -14 -26 12 -28 30 -24 M-20 -72 C -8 -78 6 -80 16 -76" fill="none" stroke="var(--trunk-dark)" stroke-width="2.6" opacity=".4"/>
        <path d="M-8 -112 C -34 -130 -58 -140 -84 -150 M2 -116 C 16 -142 40 -156 66 -164 M-2 -124 C -12 -150 -14 -168 -8 -186 M0 -122 C 12 -148 26 -160 40 -170" fill="none" stroke="var(--trunk)" stroke-width="9" stroke-linecap="round"/>
        <path d="M-84 -150 C -96 -160 -112 -160 -122 -154 M-84 -150 C -88 -168 -84 -180 -74 -190 M66 -164 C 80 -176 96 -176 108 -168 M66 -164 C 62 -182 66 -194 76 -204 M-8 -186 C -20 -198 -34 -202 -46 -198 M-8 -186 C 6 -202 22 -204 34 -198 M40 -170 C 52 -182 64 -184 74 -180" fill="none" stroke="var(--trunk)" stroke-width="5" stroke-linecap="round"/>
        <g class="foliage-3"><ellipse cx="-116" cy="-168" rx="34" ry="14"/><ellipse cx="-70" cy="-200" rx="40" ry="16"/><ellipse cx="-16" cy="-206" rx="42" ry="16"/><ellipse cx="44" cy="-208" rx="38" ry="15"/><ellipse cx="104" cy="-182" rx="36" ry="14"/><ellipse cx="72" cy="-186" rx="30" ry="12"/></g>
        <g class="foliage-2" opacity=".8"><ellipse cx="-86" cy="-196" rx="26" ry="10"/><ellipse cx="8" cy="-214" rx="30" ry="10"/><ellipse cx="86" cy="-188" rx="24" ry="9"/></g>
        <g class="foliage-light" opacity=".45"><ellipse cx="-56" cy="-208" rx="20" ry="7"/><ellipse cx="36" cy="-214" rx="18" ry="6"/></g>
      </g>
    </g>`;
  let corniche = "";
  let cbx = -36;
  let cbi = 0;
  const bodyFills = ["var(--c-mid)", "var(--c-mid2)", "var(--c-white)", "var(--c-stone)"];
  while (cbx < 656) {
    const bw = 70 + random() * 44;
    const bh = 74 + random() * 62;
    const top = 752 - bh;
    const fill = bodyFills[cbi % bodyFills.length];
    corniche += `<rect x="${n(cbx)}" y="${n(top)}" width="${n(bw)}" height="${n(bh)}" fill="${fill}"/>`;
    corniche += `<rect x="${n(cbx + bw * 0.82)}" y="${n(top)}" width="${n(bw * 0.18)}" height="${n(bh)}" fill="var(--c-dark)" opacity=".1"/>`;
    corniche += `<rect x="${n(cbx - 3)}" y="${n(top - 6)}" width="${n(bw + 6)}" height="7" rx="1.5" fill="var(--c-stone2)"/>`;
    corniche += `<rect x="${n(cbx - 3)}" y="${n(top - 6)}" width="${n(bw + 6)}" height="2.4" fill="var(--c-light)" opacity=".5"/>`;
    corniche += `<rect x="${n(cbx)}" y="${n(top + 4)}" width="${n(bw)}" height="3" fill="var(--c-light)" opacity=".35"/>`;
    if (cbi % 2 === 0) corniche += `<rect x="${n(cbx + bw * 0.2)}" y="${n(top - 20)}" width="16" height="14" rx="2" fill="var(--c-stone2)"/><rect x="${n(cbx + bw * 0.2)}" y="${n(top - 22)}" width="16" height="4" rx="1" fill="var(--c-dark)" opacity=".35"/>`;
    else corniche += `<path d="M${n(cbx + bw * 0.26)} ${n(top - 6)} v-18 M${n(cbx + bw * 0.26 - 9)} ${n(top - 18)} H${n(cbx + bw * 0.26 + 9)} M${n(cbx + bw * 0.26 - 5)} ${n(top - 22)} H${n(cbx + bw * 0.26 + 5)}" stroke="var(--c-arch)" stroke-width="2.4"/>`;
    const cols = Math.max(2, Math.floor((bw - 12) / 22));
    const floors = Math.max(2, Math.round(bh / 32));
    const fh = (bh - 30) / floors;
    for (let f = 0; f < floors - 1; f += 1) {
      const wy = top + 13 + f * fh;
      for (let c = 0; c < cols; c += 1) {
        const wx = cbx + 9 + c * ((bw - 18) / cols);
        const ww = Math.min(13, (bw - 18) / cols - 6);
        corniche += `<rect x="${n(wx - 1.4)}" y="${n(wy - 1.4)}" width="${n(ww + 2.8)}" height="${n(fh * 0.56 + 2.8)}" fill="var(--c-stone2)" opacity=".7"/>`;
        corniche += winPane(wx, wy, ww, fh * 0.56, (cbi * 3 + f * 5 + c * 7) % 10 < 5, 0.6);
        if ((cbi + c) % 2 === 0) corniche += `<rect x="${n(wx - 5)}" y="${n(wy)}" width="3.4" height="${n(fh * 0.56)}" fill="var(--c-accent3)" opacity=".75"/><rect x="${n(wx + ww + 1.6)}" y="${n(wy)}" width="3.4" height="${n(fh * 0.56)}" fill="var(--c-accent3)" opacity=".75"/>`;
      }
      corniche += `<rect x="${n(cbx - 2)}" y="${n(wy + fh * 0.56 + 4)}" width="${n(bw + 4)}" height="3" fill="var(--c-stone2)" opacity=".5"/>`;
    }
    const shopFill = cbi % 3 === 0 ? "var(--c-accent)" : cbi % 3 === 1 ? "var(--c-accent2)" : "var(--c-accent3)";
    corniche += `<rect x="${n(cbx + 7)}" y="${n(752 - 26)}" width="${n(bw - 14)}" height="26" fill="var(--c-arch)" opacity=".8"/>`;
    corniche += `<rect class="win-lit" x="${n(cbx + 9)}" y="${n(752 - 24)}" width="${n(bw - 18)}" height="20"/>`;
    corniche += `<path d="M${n(cbx + 3)} ${n(752 - 25)} H${n(cbx + bw - 3)} L${n(cbx + bw + 10)} ${n(752 - 36)} H${n(cbx + 12)} Z" fill="${shopFill}"/>`;
    corniche += `<path d="M${n(cbx + 14)} ${n(752 - 36)} L${n(cbx + 6)} ${n(752 - 25)} M${n(cbx + bw * 0.4)} ${n(752 - 36)} L${n(cbx + bw * 0.34)} ${n(752 - 25)} M${n(cbx + bw * 0.66)} ${n(752 - 36)} L${n(cbx + bw * 0.64)} ${n(752 - 25)} M${n(cbx + bw - 14)} ${n(752 - 36)} L${n(cbx + bw - 6)} ${n(752 - 25)}" stroke="var(--c-light)" stroke-width="2.4" opacity=".4"/>`;
    corniche += `<path d="M${n(cbx + 2)} ${n(752 - 25)} H${n(cbx + bw - 2)}" stroke="var(--c-dark)" stroke-width="2.6" opacity=".3"/>`;
    cbx += bw + 2;
    cbi += 1;
  }
  let mosqueWindows = "";
  for (let i = 0; i < 5; i += 1) {
    const wx = 802 + i * 25;
    mosqueWindows += `<path d="M${wx} 632 V614 Q ${wx + 8} 600 ${wx + 16} 614 V632 Z" fill="var(--c-arch)"/><path class="win-lit" d="M${wx} 632 V614 Q ${wx + 8} 600 ${wx + 16} 614 V632 Z"/><path d="M${wx - 3} 633 V612 Q ${wx - 3} 596 ${wx + 8} 594 Q ${wx + 19} 596 ${wx + 19} 612 V633" fill="none" stroke="var(--c-stone2)" stroke-width="2.4"/>`;
  }
  let dkWavesLight = "";
  let dkWavesDark = "";
  for (let i = 0; i < 24; i += 1) {
    const wx = -30 + random() * 1600;
    const wy = 812 + random() * 82;
    const wl = 26 + random() * 44;
    dkWavesLight += `<path d="M${n(wx)} ${n(wy)} q ${n(wl * 0.25)} -6 ${n(wl * 0.5)} 0 t ${n(wl * 0.5)} 0" opacity="${n(0.22 + random() * 0.25)}"/>`;
    if (i % 2 === 0) dkWavesDark += `<path d="M${n(wx + 30)} ${n(wy + 9)} q ${n(wl * 0.25)} -5 ${n(wl * 0.5)} 0 t ${n(wl * 0.5)} 0" opacity=".45"/>`;
  }
  dkBuild.push(`<g id="l-city-back">
    ${hill([[-40, 648], [130, 612], [280, 592], [430, 604], [560, 634], [680, 668]], 750, "var(--c-far)")}
    ${hill([[-40, 684], [180, 660], [400, 650], [600, 668], [760, 696]], 750, "var(--c-far2)", { opacity: 0.65 })}
    <g>
      ${hill([[1040, 738], [1150, 712], [1230, 700], [1330, 704], [1440, 720], [1560, 738]], 762, "var(--c-far2)", { opacity: 0.9 })}
      <path d="M1214 700 L1226 664 H1262 L1272 700 Z" fill="var(--c-rock)" opacity=".8"/>
      <path d="M1226 664 L1236 634 H1252 L1262 664 Z" fill="var(--c-rock2)" opacity=".8"/>
      <path d="M1238 652 C 1228 604 1228 548 1240 490 C 1246 458 1252 428 1258 402 C 1266 428 1274 462 1280 496 C 1286 552 1284 610 1274 652 Z" fill="var(--c-bronze)"/>
      <path d="M1258 402 C 1266 428 1274 462 1280 496 C 1286 552 1284 610 1274 652 L 1262 652 C 1270 606 1270 548 1264 496 C 1260 462 1258 430 1258 402 Z" fill="var(--c-bronze2)" opacity=".7"/>
      <path d="M1244 540 C 1226 520 1214 496 1206 468" fill="none" stroke="var(--c-bronze)" stroke-width="11" stroke-linecap="round"/>
      <circle cx="1204" cy="462" r="7" fill="var(--c-bronze)"/>
      <circle cx="1258" cy="392" r="10" fill="var(--c-bronze)"/>
      <path d="M1250 366 C 1254 356 1262 356 1266 366 Z" fill="var(--c-bronze)"/>
      <path d="M1228 656 H1268 M1222 672 H1274 M1224 690 H1272" stroke="var(--c-bronze2)" stroke-width="3" opacity=".6"/>
    </g>
    <g fill="var(--c-far)" opacity=".8">
      <ellipse cx="1508" cy="714" rx="52" ry="7"/><ellipse cx="1558" cy="706" rx="26" ry="6"/>
      <path d="M1500 702 q 12 -18 26 -2 q 10 -12 20 0 Z"/>
    </g>
    ${gull(498, 392, 1.05)}${gull(560, 356, 0.8)}${gull(952, 430, 0.9)}${gull(1396, 318, 0.95)}${gull(1470, 348, 0.7)}${gull(334, 332, 0.72)}
  </g>`);
  dkBuild.push(`<g id="l-city-far">
    <rect x="-40" y="706" width="1680" height="52" fill="var(--c-far2)" opacity=".85"/>
    <path d="M-40 707 H1640" stroke="var(--c-light)" stroke-width="2.4" opacity=".55"/>
    <g stroke="var(--c-light)" stroke-width="2.2" stroke-linecap="round" opacity=".35">
      <path d="M700 724 H760 M820 736 H880 M1330 726 H1400 M1460 740 H1510 M960 744 H1010"/>
    </g>
    <g>
      <path d="M-40 754 L-40 706 C 30 700 90 676 140 644 C 176 620 222 588 268 574 C 322 560 380 578 432 612 C 486 648 552 686 620 708 L 668 754 Z" fill="var(--c-head)"/>
      <path d="M268 574 C 322 560 380 578 432 612 C 486 648 552 686 620 708 L 668 754 L 420 754 C 392 706 344 654 296 620 C 282 606 272 590 268 574 Z" fill="var(--c-rock2)" opacity=".42"/>
      <path d="M-40 714 C 40 706 96 682 144 650 M120 724 C 190 690 240 640 300 610 M380 614 C 430 646 490 686 560 712 M240 706 C 300 692 360 700 430 734" fill="none" stroke="var(--c-light)" stroke-width="2.4" opacity=".25"/>
      <g stroke="var(--c-dark)" stroke-width="2" opacity=".22" fill="none">
        <path d="M30 742 q 40 -14 80 -8 M150 700 q 30 -14 60 -6 M230 650 q 24 -12 46 -4 M340 622 q 26 -10 48 0 M450 666 q 30 2 56 20 M520 720 q 34 0 66 14"/>
      </g>
      <g fill="var(--c-green)" opacity=".8">
        <ellipse cx="150" cy="682" rx="24" ry="9"/><ellipse cx="210" cy="652" rx="20" ry="8"/><ellipse cx="356" cy="608" rx="26" ry="9"/><ellipse cx="470" cy="666" rx="22" ry="8"/><ellipse cx="560" cy="712" rx="24" ry="8"/>
      </g>
      <g fill="var(--c-green2)" opacity=".7">
        <ellipse cx="170" cy="678" rx="14" ry="6"/><ellipse cx="370" cy="604" rx="16" ry="6"/><ellipse cx="486" cy="662" rx="14" ry="5"/>
      </g>
      <g fill="var(--c-rock2)" opacity=".32"><path d="M40 738 l38 -24 l28 8 l-32 26 Z M186 696 l38 -30 l34 8 l-36 32 Z M420 692 l42 -26 l36 10 l-36 28 Z M540 726 l40 -22 l32 10 l-32 24 Z M-40 752 l30 -20 l30 10 l-24 18 Z"/></g>
      <g fill="none" stroke="var(--c-rock2)" stroke-width="4.4" stroke-linecap="round" opacity=".4"><path d="M-30 742 C 30 722 80 700 128 660 M70 750 C 140 716 200 664 268 606 M330 750 C 366 714 420 686 492 672 M508 752 C 546 728 600 714 654 706"/></g>
      <g fill="var(--c-green)" opacity=".85"><ellipse cx="94" cy="700" rx="24" ry="9"/><ellipse cx="142" cy="674" rx="18" ry="7"/><ellipse cx="402" cy="638" rx="22" ry="8"/><ellipse cx="588" cy="688" rx="22" ry="8"/><ellipse cx="516" cy="712" rx="18" ry="7"/></g>
      <path d="M236 558 C 248 566 244 590 256 600 C 272 588 262 566 280 574 C 294 586 282 612 300 620 C 320 608 310 582 330 590" fill="none" stroke="var(--c-light)" stroke-width="4" stroke-linecap="round" opacity=".6" stroke-dasharray="2 9"/>
      <g fill="none" stroke="var(--c-light)" stroke-width="3.4" stroke-linecap="round" opacity=".75"><path d="M-20 744 C 20 736 50 740 74 750 M130 728 C 170 716 210 718 240 732 M300 724 C 336 710 372 714 400 728"/></g>
      <g>
        <rect x="296" y="530" width="56" height="34" fill="var(--c-white)"/>
        <rect x="296" y="530" width="56" height="6" fill="var(--c-roof)"/>
        <rect x="296" y="556" width="56" height="8" fill="var(--c-stone2)" opacity=".6"/>
        ${winPane(308, 540, 10, 12)}${winPane(330, 540, 10, 12)}
        <rect x="264" y="552" width="120" height="8" rx="2" fill="var(--c-stone)"/>
        <path d="M268 552 L278 320 H310 L320 552 Z" fill="var(--c-white)"/>
        <path d="M268 552 L278 320 H286 L278 552 Z" fill="var(--c-light)"/>
        <path d="M310 320 L320 552 L312 552 L304 320 Z" fill="var(--c-stone2)" opacity=".55"/>
        <rect x="275" y="314" width="38" height="10" fill="var(--c-accent)"/>
        <rect x="270" y="392" width="48" height="12" rx="3" fill="var(--c-stone)"/>
        <path d="M270 404 v10 M278 404 v10 M286 404 v10 M294 404 v10 M302 404 v10 M310 404 v10 M318 404 v10" stroke="var(--c-stone2)" stroke-width="2.4"/>
        <path d="M270 392 L276 380 H312 L318 392 Z" fill="var(--c-stone2)"/>
        <rect x="280" y="440" width="8" height="16" rx="4" fill="var(--c-arch)"/><rect x="298" y="470" width="8" height="16" rx="4" fill="var(--c-arch)"/>
        <rect class="win-lit" x="280" y="440" width="8" height="16" rx="4"/><rect class="win-lit" x="298" y="470" width="8" height="16" rx="4"/>
        <rect x="278" y="284" width="32" height="30" fill="var(--c-arch)"/>
        <rect x="281" y="288" width="26" height="24" class="win-glass"/>
        <rect x="272" y="280" width="44" height="7" rx="2" fill="var(--c-stone2)"/>
        <path d="M274 280 Q 294 248 314 280 Z" fill="var(--c-accent)"/>
        <path d="M294 254 V236" stroke="var(--c-arch)" stroke-width="3"/>
        <circle class="lamp" cx="294" cy="298" r="5"/>
        <ellipse class="lamp-glow" cx="294" cy="298" rx="46" ry="46"/>
        <g class="lights-layer">
          <path d="M286 296 L-40 236 L-40 300 Z" fill="var(--c-accent2)" fill-opacity=".24"/>
          <path d="M302 296 L1640 262 L1640 326 Z" fill="var(--c-accent2)" fill-opacity=".18"/>
        </g>
        <path d="M240 574 V530 M352 574 V530 M236 532 H356" stroke="var(--c-stone2)" stroke-width="3" opacity=".7"/>
      </g>
    </g>
    <g>
      ${skyline({ x: 760, end: 1300, base: 750, minW: 24, maxW: 46, minH: 34, maxH: 92, fills: ["var(--c-far)", "var(--c-far2)", "var(--c-mid)"], win: true, winX: 13, winY: 18, seed: 912, lit: 0.3, antenna: true, antennaChance: 0.3 })}
      <rect x="1054" y="626" width="26" height="124" rx="5" fill="var(--c-far)"/>
      <path d="M1067 626 V590" stroke="var(--c-far)" stroke-width="4"/>
      <circle cx="1067" cy="614" r="13" fill="var(--c-mid)" opacity=".85"/>
      <path d="M916 750 V700 Q 940 676 964 700 V750 Z" fill="var(--c-far2)" opacity=".7"/>
    </g>
    <g fill="var(--c-light)" opacity=".8">
      <path d="M690 716 l14 -22 l4 22 Z"/><path d="M1412 714 l12 -18 l4 18 Z"/><path d="M1486 720 l10 -14 l3 14 Z"/>
    </g>
  </g>`);
  let dkVillas = "";
  const villaSpecs = [[1096, 668, 94, 88, "var(--c-mid)", "var(--c-roof)", "var(--c-accent3)"], [1210, 642, 112, 114, "var(--c-stone)", "var(--c-accent)", "var(--c-accent3)"], [1344, 676, 88, 80, "var(--c-white)", "var(--c-bus)", "var(--c-accent)"]];
  for (const [hx, htop, hw, hh, hfill, hroof, hacc] of villaSpecs) {
    const hbase = htop + hh;
    dkVillas += `<rect x="${hx}" y="${htop}" width="${hw}" height="${hh}" fill="${hfill}"/>`;
    dkVillas += `<rect x="${n(hx + hw * 0.82)}" y="${htop}" width="${n(hw * 0.18)}" height="${hh}" fill="var(--c-dark)" opacity=".12"/>`;
    dkVillas += `<path d="M${hx - 5} ${htop} L${hx + hw / 2} ${htop - 24} L${hx + hw + 5} ${htop} Z" fill="${hroof}"/>`;
    dkVillas += `<path d="M${hx - 5} ${htop} L${hx + hw / 2} ${htop - 24} L${hx + hw / 2} ${htop} Z" fill="var(--c-light)" opacity=".15"/>`;
    dkVillas += `<rect x="${hx - 2}" y="${htop + 3}" width="${hw + 4}" height="4" fill="var(--c-light)" opacity=".35"/>`;
    const doorX = hx + hw / 2 - 10;
    dkVillas += `<path d="M${doorX} ${hbase} V${hbase - 34} Q ${doorX + 10} ${hbase - 48} ${doorX + 20} ${hbase - 34} V${hbase} Z" fill="${hacc}"/>`;
    dkVillas += `<path d="M${doorX + 6} ${hbase} V${hbase - 32} Q ${doorX + 10} ${hbase - 40} ${doorX + 14} ${hbase - 32} V${hbase} Z" fill="var(--c-dark)" opacity=".28"/>`;
    dkVillas += `<rect x="${hx + 10}" y="${htop + 20}" width="16" height="20" rx="1" fill="var(--c-stone2)" opacity=".75"/>${winPane(hx + 12, htop + 22, 12, 16)}`;
    dkVillas += `<rect x="${hx + hw - 26}" y="${htop + 20}" width="16" height="20" rx="1" fill="var(--c-stone2)" opacity=".75"/>${winPane(hx + hw - 24, htop + 22, 12, 16)}`;
    dkVillas += `<rect x="${hx + 5}" y="${htop + 12}" width="4.4" height="20" fill="${hacc}" opacity=".85"/><rect x="${hx + hw - 9.4}" y="${htop + 12}" width="4.4" height="20" fill="${hacc}" opacity=".85"/>`;
    dkVillas += `<rect x="${n(hx + 10)}" y="${n(htop + 48)}" width="${n(hw - 20)}" height="6" rx="2" fill="var(--c-stone2)"/><path d="M${n(hx + 10)} ${n(htop + 48)} v-12 M${n(hx + hw * 0.3)} ${n(htop + 48)} v-12 M${n(hx + hw * 0.5)} ${n(htop + 48)} v-12 M${n(hx + hw * 0.7)} ${n(htop + 48)} v-12 M${n(hx + hw - 10)} ${n(htop + 48)} v-12" stroke="var(--c-stone2)" stroke-width="2.4" opacity=".85"/>`;
    dkVillas += `<rect x="${n(hx + 12)}" y="${n(htop + 62)}" width="${n(hw * 0.3)}" height="14" rx="1" fill="var(--c-stone2)" opacity=".7"/>${winPane(hx + 14, htop + 64, hw * 0.3 - 4, 10)}<rect x="${n(hx + hw * 0.58)}" y="${n(htop + 62)}" width="${n(hw * 0.3)}" height="14" rx="1" fill="var(--c-stone2)" opacity=".7"/>${winPane(hx + hw * 0.58 + 2, htop + 64, hw * 0.3 - 4, 10)}`;
    dkVillas += `<rect x="${n(hx + hw * 0.78)}" y="${n(htop - 44)}" width="16" height="22" fill="var(--c-stone)"/><rect x="${n(hx + hw * 0.78 - 2)}" y="${n(htop - 47)}" width="20" height="5" rx="1.5" fill="var(--c-dark)" opacity=".4"/>`;
    dkVillas += `<path d="M${n(hx + 8)} ${n(hbase - 30)} H${n(hx + 8 + (hw - 16) * 0.46)} L${n(hx + 4)} ${n(hbase - 20)} Z" fill="${hacc}" opacity=".8"/>`;
    dkVillas += `<g fill="var(--c-accent)"><circle cx="${hx + 14}" cy="${htop - 4}" r="5"/><circle cx="${hx + 24}" cy="${htop - 3}" r="4"/><circle cx="${hx + hw - 16}" cy="${htop - 4}" r="5"/></g>`;
    dkVillas += `<g fill="var(--c-green)"><ellipse cx="${hx + 19}" cy="${htop - 1}" rx="10" ry="4"/><ellipse cx="${hx + hw - 16}" cy="${htop - 1}" rx="9" ry="4"/></g>`;
  }
  dkBuild.push(`<g id="l-city-mid">
    <ellipse class="lamp-glow" cx="860" cy="560" rx="250" ry="170"/>
    ${corniche}
    ${palm(96, 754, 0.56)}${palm(338, 754, 0.6)}${palm(604, 754, 0.62, { flip: true })}
    <g>
      <path d="M690 756 L712 736 C 736 708 776 696 818 698 L 906 700 C 956 700 1000 720 1030 748 L 1048 756 Z" fill="var(--c-rock)"/>
      <path d="M712 736 C 736 708 776 696 818 698 L 906 700 C 956 700 1000 720 1030 748 L 1010 748 C 986 726 950 710 902 710 L 820 708 C 782 706 748 716 724 740 Z" fill="var(--c-light)" opacity=".22"/>
      <path d="M760 712 q 24 10 18 34 M880 706 q -10 20 8 42 M990 726 q -12 12 -2 26 M706 744 q 16 2 24 10" fill="none" stroke="var(--c-dark)" stroke-width="2.4" opacity=".28" stroke-linecap="round"/>
      <rect x="742" y="694" width="292" height="16" rx="2" fill="var(--c-stone)"/>
      <rect x="742" y="694" width="292" height="4" fill="var(--c-light)" opacity=".6"/>
      <path d="M786 640 V560" stroke="var(--c-arch)" stroke-width="3"/>
      <rect x="788" y="560" width="12" height="26" fill="var(--c-green)"/><rect x="800" y="560" width="12" height="26" fill="var(--c-accent2)"/><rect x="812" y="560" width="12" height="26" fill="var(--c-accent)"/>
      <rect x="788" y="600" width="146" height="96" fill="var(--c-white)"/>
      <rect x="788" y="600" width="146" height="6" fill="var(--c-light)"/>
      <rect x="918" y="606" width="16" height="90" fill="var(--c-stone2)" opacity=".35"/>
      <rect x="788" y="646" width="146" height="4" fill="var(--c-stone2)" opacity=".5"/>
      <path d="M784 600 v-8 h12 v8 h10 v-8 h12 v8 h10 v-8 h12 v8 h10 v-8 h12 v8 h10 v-8 h12 v8 h10 v-8 h12 v8 h10 v-8 h12 v8 h10 v-8 h12 v8 h10 v-8 h12 v8 h12 v-8 h12 v10 H784 Z" fill="var(--c-white)"/>
      ${mosqueWindows}
      <path d="M846 696 V656 Q 861 634 876 656 V696 Z" fill="var(--c-arch)"/>
      <path d="M850 696 V658 Q 861 642 872 658 V696 Z" class="win-lit"/>
      <path d="M861 642 V696" stroke="var(--c-stone2)" stroke-width="2" opacity=".7"/>
      <rect x="814" y="588" width="94" height="14" rx="2" fill="var(--c-stone)"/>
      <path d="M818 588 C 818 556 838 538 861 522 C 884 538 904 556 904 588 Z" fill="var(--c-dome)"/>
      <path d="M826 586 C 827 560 842 544 858 530" fill="none" stroke="var(--c-light)" stroke-width="4" opacity=".35" stroke-linecap="round"/>
      <path d="M900 588 C 898 560 884 542 866 528" fill="none" stroke="var(--c-dome2)" stroke-width="5" opacity=".6" stroke-linecap="round"/>
      <path d="M861 522 C 850 542 844 562 844 588 M861 522 C 872 542 878 562 878 588 M840 566 Q 861 556 882 566" fill="none" stroke="var(--c-dome2)" stroke-width="2" opacity=".55"/>
      <path d="M861 522 V500" stroke="var(--c-gold)" stroke-width="3"/>
      <circle cx="861" cy="498" r="5" fill="var(--c-gold)"/>
      <path d="M855 492 Q 861 480 867 492" fill="none" stroke="var(--c-gold)" stroke-width="2.6"/>
      <rect x="936" y="652" width="42" height="44" fill="var(--c-white)"/>
      <rect x="936" y="652" width="42" height="4" fill="var(--c-light)"/>
      <path d="M932 652 C 932 624 948 612 957 600 C 966 612 982 624 982 652 Z" fill="var(--c-dome)"/>
      <path d="M940 650 C 941 628 950 616 957 606" fill="none" stroke="var(--c-light)" stroke-width="3" opacity=".35"/>
      <path d="M957 600 V586" stroke="var(--c-gold)" stroke-width="2.6"/><circle cx="957" cy="584" r="4" fill="var(--c-gold)"/>
      <path d="M947 696 V668 Q 957 654 967 668 V696 Z" fill="var(--c-arch)"/>
      <path d="M947 696 V668 Q 957 654 967 668 V696 Z" class="win-lit"/>
      <g>
        <rect x="716" y="646" width="66" height="110" fill="var(--c-white)"/>
        <rect x="766" y="646" width="16" height="110" fill="var(--c-stone2)" opacity=".35"/>
        <rect x="712" y="640" width="74" height="10" rx="2" fill="var(--c-stone)"/>
        <rect x="722" y="330" width="54" height="320" fill="var(--c-white)"/>
        <rect x="724" y="330" width="12" height="320" fill="var(--c-light)"/>
        <rect x="764" y="330" width="12" height="320" fill="var(--c-stone2)" opacity=".45"/>
        <rect x="719" y="452" width="60" height="10" fill="var(--c-stone2)"/>
        <rect x="719" y="560" width="60" height="8" fill="var(--c-stone2)"/>
        <rect x="720" y="626" width="58" height="10" fill="var(--c-dome)" opacity=".7"/>
        <rect x="724" y="404" width="50" height="8" fill="var(--c-dome)" opacity=".7"/>
        <path d="M736 500 V468 Q 749 450 762 468 V500 Z" fill="var(--c-arch)"/>
        <path d="M736 500 V468 Q 749 450 762 468 V500 Z" class="win-lit"/>
        <path d="M740 596 V568 Q 749 554 758 568 V596 Z" fill="var(--c-arch)"/>
        <path d="M740 596 V568 Q 749 554 758 568 V596 Z" class="win-lit"/>
        <rect x="708" y="414" width="82" height="10" rx="3" fill="var(--c-stone)"/>
        <path d="M708 424 v14 M718 424 v14 M728 424 v14 M738 424 v14 M748 424 v14 M758 424 v14 M768 424 v14 M778 424 v14" stroke="var(--c-stone2)" stroke-width="2.6"/>
        <rect x="708" y="424" width="82" height="3" fill="var(--c-stone2)"/>
        <rect x="714" y="336" width="70" height="10" rx="3" fill="var(--c-stone)"/>
        <path d="M714 346 v14 M724 346 v14 M734 346 v14 M744 346 v14 M754 346 v14 M764 346 v14 M774 346 v14" stroke="var(--c-stone2)" stroke-width="2.6"/>
        <rect x="722" y="306" width="54" height="26" fill="var(--c-white)"/>
        <g fill="var(--c-arch)"><path d="M728 332 V316 Q 734 306 740 316 V332 Z M746 332 V316 Q 752 306 758 316 V332 Z M764 332 V316 Q 770 306 776 316 V332 Z"/></g>
        <g class="lights-layer"><path d="M728 332 V316 Q 734 306 740 316 V332 Z M746 332 V316 Q 752 306 758 316 V332 Z M764 332 V316 Q 770 306 776 316 V332 Z" fill="var(--c-accent2)" fill-opacity=".6"/></g>
        <rect x="716" y="300" width="66" height="8" rx="2" fill="var(--c-stone)"/>
        <path d="M720 300 C 722 282 738 272 749 262 C 760 272 776 282 778 300 Z" fill="var(--c-dome)"/>
        <path d="M728 298 C 730 284 740 276 748 268" fill="none" stroke="var(--c-light)" stroke-width="2.4" opacity=".35"/>
        <path d="M749 262 V244" stroke="var(--c-gold)" stroke-width="2.6"/>
        <circle cx="749" cy="242" r="4.6" fill="var(--c-gold)"/>
        <path d="M744 236 Q 749 224 754 236" fill="none" stroke="var(--c-gold)" stroke-width="2.4"/>
        <ellipse class="lamp-glow" cx="749" cy="418" rx="52" ry="52"/>
        <g class="lamp"><circle cx="749" cy="420" r="5"/></g>
      </g>
      ${palm(1016, 752, 0.56)}${palm(676, 754, 0.5, { flip: true })}${palm(784, 704, 0.36)}
    </g>
    <g>
      <path d="M1040 756 C 1080 730 1120 712 1180 706 C 1260 700 1340 712 1420 704 C 1500 698 1580 706 1640 716 L 1640 756 Z" fill="var(--c-green2)" opacity=".8"/>
      <path d="M1040 756 C 1090 736 1160 720 1240 716 C 1340 712 1440 718 1540 712" fill="none" stroke="var(--c-green)" stroke-width="4" opacity=".55"/>
      ${dkVillas}
      ${palm(1058, 756, 0.58)}${baobab(1480, 754, 0.86)}${palm(1600, 754, 0.62, { flip: true })}
    </g>
    ${gull(640, 560, 0.8)}${gull(1060, 520, 0.7)}${gull(1120, 470, 0.55)}
  </g>`);
  let dkJoints = "";
  for (let jx = -24; jx < 1640; jx += 46) dkJoints += `<path d="M${jx} 750 V764 M${jx + 20} 766 V786"/>`;
  let dkBollards = "";
  for (let bx = 26; bx < 1630; bx += 92) {
    if (bx > 620 && bx < 730) continue;
    dkBollards += `<rect x="${bx}" y="752" width="7" height="12" rx="3" fill="var(--c-stone2)"/><rect x="${bx - 1}" y="750" width="9" height="4" rx="2" fill="var(--c-light)" opacity=".6"/>`;
  }
  dkBuild.push(`<g id="l-city-near">
    <rect x="-40" y="750" width="1680" height="14" fill="var(--c-ground)"/>
    <rect x="-40" y="750" width="1680" height="3" fill="var(--c-light)" opacity=".45"/>
    <g stroke="var(--c-ground2)" stroke-width="2" opacity=".4">${dkJoints}</g>
    <rect x="-40" y="764" width="1680" height="3" fill="var(--c-stone)"/>
    <rect x="-40" y="767" width="1680" height="19" fill="var(--c-ground2)"/>
    <rect x="-40" y="767" width="1680" height="3" fill="var(--c-dark)" opacity=".22"/>
    <path d="M-40 777 H1640" stroke="var(--c-accent2)" stroke-width="2.4" stroke-dasharray="26 22" opacity=".6"/>
    <path d="M-40 784 H1640" stroke="var(--c-light)" stroke-width="2" opacity=".35"/>
    <g fill="var(--c-stone2)">${dkBollards}</g>
    ${puddles([[548, 779, 34, 3.4], [1002, 778, 26, 3], [1392, 780, 38, 3.6]])}
    ${stall(636, 764, 0.78)}
    ${lampPost(120, 764, 0.8, { side: 1 })}${lampPost(470, 764, 0.76, { side: -1 })}${lampPost(760, 764, 0.78, { side: 1 })}${lampPost(1076, 764, 0.76, { side: -1 })}${lampPost(1424, 764, 0.8, { side: 1 })}${lampPost(1592, 764, 0.74, { side: -1 })}
    ${palm(36, 764, 0.56)}${palm(746, 764, 0.58, { flip: true })}${palm(1010, 764, 0.56)}${palm(1636, 764, 0.64, { flip: true })}
    ${person(88, 764, 0.72, "var(--c-accent)")}${person(150, 764, 0.6, "var(--c-accent2)")}${person(512, 764, 0.7)}${person(552, 764, 0.6, "var(--c-accent3)")}${person(708, 764, 0.66, "var(--c-accent)")}${person(1040, 764, 0.68)}${person(1120, 764, 0.6, "var(--c-accent2)")}${person(1548, 764, 0.64, "var(--c-accent3)")}
    ${carRapide(296, 786, 0.92, false)}
    ${car(1246, 786, 0.86, "var(--c-accent2)", false)}
    ${car(1466, 786, 0.78, "var(--c-white)", true)}
  </g>`);
  dkBuild.push(`<g id="l-city-front">
    <rect x="-40" y="806" width="1680" height="94" fill="var(--c-water)"/>
    <rect x="-40" y="846" width="1680" height="54" fill="var(--c-water2)" opacity=".5"/>
    <rect x="-40" y="786" width="1680" height="22" fill="var(--c-sand)"/>
    <path d="M-40 790 q 60 -5 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0" fill="none" stroke="var(--c-light)" stroke-width="3" opacity=".55"/>
    <rect x="-40" y="786" width="1680" height="4" fill="var(--c-light)" opacity=".45"/>
    <rect x="-40" y="803" width="1680" height="5" fill="var(--c-stone2)" opacity=".75"/>
    <g fill="var(--c-stone2)" opacity=".55">${Array.from({ length: 26 }, (_, i) => `<ellipse cx="${n(-10 + i * 64 + (i % 3) * 11)}" cy="${n(793 + (i % 4) * 3)}" rx="${n(3 + (i % 3) * 1.6)}" ry="1.8"/>`).join("")}</g>
    <g fill="none" stroke="var(--c-ground2)" stroke-width="2.2" stroke-linecap="round" opacity=".55">
      <path d="M120 798 l10 -6 M132 796 l10 -6 M144 796 l10 -6 M760 794 l10 -6 M772 796 l12 -7 M1104 798 l10 -6 M1118 796 l10 -6"/>
    </g>
    <g fill="none" stroke="var(--c-green2)" stroke-width="2.6" stroke-linecap="round" opacity=".8">
      <path d="M56 806 l-4 -14 M60 806 l1 -18 M64 806 l4 -13 M584 806 l-4 -14 M588 806 l1 -18 M592 806 l4 -13 M1450 806 l-4 -14 M1454 806 l1 -18 M1458 806 l4 -13"/>
    </g>
    <g fill="none" stroke="var(--c-light)" stroke-width="3" stroke-linecap="round">${dkWavesLight}</g>
    <g fill="none" stroke="var(--c-water2)" stroke-width="2.6" stroke-linecap="round">${dkWavesDark}</g>
    <g fill="none" stroke="var(--c-light)" stroke-width="3.4" stroke-linecap="round" opacity=".6">
      <path d="M-20 806 q 26 -6 52 0 t 52 0 t 52 0 t 52 0 t 52 0 t 52 0 t 52 0 t 52 0 t 52 0 t 52 0 t 52 0 t 52 0"/>
      <path d="M636 806 q 26 -6 52 0 t 52 0 t 52 0 t 52 0"/>
      <path d="M1060 806 q 26 -6 52 0 t 52 0 t 52 0 t 52 0 t 52 0 t 52 0 t 52 0 t 52 0 t 52 0 t 52 0 t 52 0"/>
    </g>
    <g>
      <path d="M706 800 L722 812 L748 820 L780 814 L814 826 L852 818 L886 828 L926 818 L960 826 L996 812 L1024 800 Z" fill="var(--c-rock2)"/>
      <path d="M722 812 L748 820 L780 814 L814 826 L852 818 L886 828 L926 818 L960 826 L996 812" fill="none" stroke="var(--c-rock)" stroke-width="4" opacity=".8"/>
      <path d="M752 802 q 18 6 36 2 M846 804 q 22 -6 44 0 M918 802 q 16 4 32 0" fill="none" stroke="var(--c-dark)" stroke-width="2.2" opacity=".25"/>
      <g fill="none" stroke="var(--c-light)" stroke-width="3.4" stroke-linecap="round" opacity=".75">
        <path d="M690 816 C 704 806 720 808 730 816 M732 830 C 748 820 768 822 780 832 M866 836 C 886 826 910 828 926 838 M996 824 C 1010 814 1030 814 1044 822 M772 846 C 786 838 804 840 814 848 M930 850 C 946 842 964 844 974 852"/>
      </g>
      <g fill="var(--c-light)" opacity=".55"><circle cx="702" cy="808" r="2.4"/><circle cx="744" cy="812" r="2"/><circle cx="872" cy="822" r="2.4"/><circle cx="1012" cy="806" r="2.2"/><circle cx="960" cy="842" r="2"/></g>
    </g>
    <g class="water-shimmer" fill="none" stroke="var(--water-shine)" stroke-width="2.6" stroke-linecap="round" opacity=".5">
      <path style="--delay:-1s" d="M560 814 H640"/><path style="--delay:-3.2s" d="M1110 820 H1200"/><path style="--delay:-2.1s" d="M1040 848 H1130"/><path style="--delay:-4.3s" d="M600 874 H670"/><path style="--delay:-1.6s" d="M1460 818 H1540"/><path style="--delay:-3.8s" d="M1240 890 H1330"/><path style="--delay:-2.7s" d="M700 892 H760"/>
    </g>
    <ellipse id="l-lake-reflection" cx="0" cy="852" rx="58" ry="90" fill="url(#l-glow-reflection)"/>
    ${pirogue(316, 862, 1.16, "var(--c-accent)", "var(--c-accent2)", false)}
    ${pirogue(1296, 850, 1.04, "var(--c-accent2)", "var(--c-accent)", true)}
    ${pirogue(1516, 880, 0.78, "var(--c-accent3)", "var(--c-light)", false)}
    ${skiff(628, 884, 0.96, "var(--c-accent3)")}
    <g transform="translate(508 802)">
      <ellipse cx="0" cy="2" rx="44" ry="5" fill="var(--c-dark)" opacity=".22"/>
      <path d="M-40 -2 L42 -4 L32 8 H-30 Z" fill="var(--c-accent2)"/>
      <path d="M-40 -2 L42 -4 L40 2 L-38 4 Z" fill="var(--c-light)" opacity=".4"/>
      <path d="M-6 -4 V-34" stroke="var(--c-wood)" stroke-width="3"/>
      <path d="M-28 -30 C -18 -52 12 -54 30 -34" fill="none" stroke="var(--c-light)" stroke-width="2.4" opacity=".7"/>
      <g fill="none" stroke="var(--c-wood)" stroke-width="2" opacity=".65"><path d="M-28 -30 l8 16 M-14 -38 l4 24 M2 -42 l-2 28 M18 -38 l-8 22"/></g>
      <g fill="var(--c-accent)"><circle cx="-20" cy="-22" r="3.4"/><circle cx="-6" cy="-28" r="3.4"/><circle cx="8" cy="-30" r="3.4"/><circle cx="22" cy="-24" r="3"/></g>
    </g>
    <g transform="translate(700 806)">
      <ellipse cx="0" cy="2" rx="18" ry="4" fill="var(--c-dark)" opacity=".22"/>
      <circle cx="0" cy="-44" r="6.4" fill="var(--c-bronze2)"/>
      <path d="M-10 -50 Q 0 -58 10 -50 Z" fill="var(--c-accent2)"/>
      <path d="M-7 -36 C-9 -24 -6 -12 -5 -6 H0 L0 -20 L2 -6 H7 C8 -16 9 -26 7 -36 C4 -39 -4 -39 -7 -36 Z" fill="var(--c-accent3)"/>
      <path d="M6 -34 L24 -44 M24 -44 l-2 -12 M24 -44 l12 -2 M24 -44 l10 10 M24 -44 l-10 10" fill="none" stroke="var(--c-wood)" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M24 -56 C 38 -44 42 -26 34 -8 L 12 -8 C 6 -24 10 -42 24 -56 Z" fill="none" stroke="var(--c-light)" stroke-width="2" opacity=".55"/>
    </g>
    <g transform="translate(880 806)">
      <ellipse cx="0" cy="2" rx="14" ry="3.4" fill="var(--c-dark)" opacity=".22"/>
      <path d="M-12 0 L-10 -26 H10 L12 0 Z" fill="var(--c-wood)" opacity=".8"/>
      <g fill="var(--c-accent2)"><ellipse cx="-5" cy="-28" rx="6" ry="4"/><ellipse cx="5" cy="-28" rx="6" ry="4"/><ellipse cx="0" cy="-33" rx="6" ry="4"/></g>
    </g>
  </g>`);

  return dkBuild.join("");
}

function zanzibarArt() {
  const random = rng(3389);
  const znBuild = [];
  const gull = (x, y, s) => `<path d="M${n(x - 11 * s)} ${n(y)} Q ${n(x - 5 * s)} ${n(y - 8 * s)} ${n(x)} ${n(y - s)} Q ${n(x + 5 * s)} ${n(y - 8 * s)} ${n(x + 11 * s)} ${n(y)}" fill="none" stroke="var(--c-dark)" stroke-width="${n(2.4 * s)}" stroke-linecap="round" opacity=".42"/>`;
  const dhow = (x, y, s, flip, sailFill, flagFill, dur, patch) => `
    <g transform="translate(${x} ${y}) scale(${s * (flip ? -1 : 1)} ${s})">
      <g class="city-bob" style="--bob-dur:${dur}s">
        <ellipse cx="0" cy="14" rx="104" ry="7" fill="var(--c-water2)" opacity=".4"/>
        <path d="M-96 -8 L98 -12 L84 12 H-80 Z" fill="var(--c-wood)"/>
        <path d="M-96 -8 L98 -12 L94 -2 L-96 2 Z" fill="var(--c-coral)"/>
        <path d="M-84 8 H88 L84 13 H-78 Z" fill="var(--c-dark)" opacity=".35"/>
        <path d="M-96 -8 C -122 -30 -134 -66 -124 -104 L -110 -100 C -112 -70 -100 -40 -84 -18 Z" fill="var(--c-wood)"/>
        <path d="M-124 -104 L-110 -100 L-112 -90 Q -118 -94 -125 -92 Z" fill="var(--c-coral)"/>
        <path d="M-116 -82 C -112 -58 -104 -38 -92 -22" fill="none" stroke="var(--c-wood2)" stroke-width="4" opacity=".7"/>
        <path d="M96 -12 C 116 -24 132 -44 140 -66 L 132 -72 C 122 -52 108 -36 92 -24 Z" fill="var(--c-wood)"/>
        <path d="M-64 -8 L-60 -26 H52 L56 -10 Z" fill="var(--c-coral2)"/>
        <path d="M-54 -26 V-42 H40 V-26 Z" fill="var(--c-wood2)" opacity=".6"/>
        <path d="M-42 -34 H-30 M-16 -34 H-4 M10 -34 H22" stroke="var(--c-accent2)" stroke-width="3.4" opacity=".75"/>
        <path d="M-80 -4 L84 -8" stroke="var(--c-light)" stroke-width="2.4" opacity=".4"/>
        <path d="M-6 -190 C 36 -170 72 -122 92 -62 L -56 -70 C -40 -112 -22 -156 2 -194 Z" fill="${sailFill}"/>
        <path d="M-6 -190 C 36 -170 72 -122 92 -62" fill="none" stroke="var(--c-stone2)" stroke-width="3" opacity=".5"/>
        <path d="M-40 -112 C -28 -142 -12 -172 -2 -190 M-12 -72 C 10 -110 34 -150 58 -170 M28 -68 C 44 -98 60 -126 74 -144" fill="none" stroke="var(--c-stone2)" stroke-width="2" opacity=".35"/>
        ${patch ? `<path d="M24 -132 l22 8 l-7 22 l-22 -8 Z" fill="var(--c-accent2)" opacity=".8"/><path d="M44 -96 l14 5 l-5 14 l-14 -5 Z" fill="var(--c-coral)" opacity=".7"/>` : ""}
        <path d="M-70 -72 L8 -206" stroke="var(--c-wood2)" stroke-width="5" stroke-linecap="round"/>
        <path d="M-56 -70 L92 -62" stroke="var(--c-wood2)" stroke-width="4" stroke-linecap="round"/>
        <path d="M-10 -8 L-6 -200" stroke="var(--c-wood2)" stroke-width="5"/>
        <path d="M-6 -196 L-108 -52 M-6 -196 L-100 -34 M-6 -128 L92 -56" fill="none" stroke="var(--c-dark)" stroke-width="1.6" opacity=".4"/>
        <path d="M-6 -200 L-32 -206 L-8 -216 Z" fill="${flagFill}"/>
        <g fill="var(--c-dark)" opacity=".6"><circle cx="-36" cy="-24" r="4.4"/><path d="M-43 -18 Q -36 -23 -29 -18 L -27 -8 H -45 Z"/><circle cx="62" cy="-22" r="4.4"/><path d="M55 -16 Q 62 -21 69 -16 L 72 -8 H 53 Z"/></g>
        <path d="M-52 -14 L4 4 M48 -14 L86 2" stroke="var(--c-wood)" stroke-width="2.6" stroke-linecap="round"/>
      </g>
    </g>`;
  const ngalawa = (x, y, s, flip) => `
    <g transform="translate(${x} ${y}) scale(${s * (flip ? -1 : 1)} ${s})">
      <g class="city-bob" style="--bob-dur:4.2s">
        <ellipse cx="0" cy="8" rx="58" ry="5" fill="var(--c-water2)" opacity=".4"/>
        <path d="M-50 -2 C -58 -18 -66 -38 -58 -62 L -48 -60 C -52 -40 -46 -20 -38 -4 Z" fill="var(--c-wood)"/>
        <path d="M-50 -2 L52 -4 L40 8 H-40 Z" fill="var(--c-coral2)"/>
        <path d="M-50 -2 L52 -4 L50 2 L-48 4 Z" fill="var(--c-coral)"/>
        <path d="M-10 8 L-36 20 M10 8 L36 20" stroke="var(--c-wood2)" stroke-width="4" stroke-linecap="round"/>
        <path d="M-66 20 Q 0 30 66 20 L 62 27 Q 0 38 -62 27 Z" fill="var(--c-wood)"/>
        <path d="M-60 22 Q 0 32 60 22" fill="none" stroke="var(--c-coral)" stroke-width="3" opacity=".7"/>
        <path d="M2 -4 V-56" stroke="var(--c-wood2)" stroke-width="4"/>
        <path d="M4 -56 L28 -40 L22 -22 L4 -36 Z" fill="var(--c-light)" opacity=".92"/>
        <path d="M4 -56 L28 -40" stroke="var(--c-stone2)" stroke-width="2.4"/>
        <path d="M4 -56 L-10 -62 L-10 -48 Z" fill="var(--c-accent3)"/>
        <ellipse cx="-16" cy="-26" rx="6.5" ry="4.4" fill="var(--c-dark)" opacity=".55"/>
        <path d="M-22 -20 Q -16 -25 -10 -20 L -8 -6 H -24 Z" fill="var(--c-dark)" opacity=".6"/>
        <path d="M-36 -14 L16 2" stroke="var(--c-wood2)" stroke-width="2.6" stroke-linecap="round"/>
      </g>
    </g>`;
  const foodStall = (x, y, s, cloth) => `
    <g transform="translate(${x} ${y}) scale(${s})">
      <ellipse cx="0" cy="2" rx="64" ry="6" fill="var(--c-dark)" opacity=".22"/>
      <path d="M-58 -36 V0 M58 -36 V0 M-58 -36 H58" stroke="var(--c-wood2)" stroke-width="5" stroke-linecap="round"/>
      <path d="M-62 -36 L-56 -62 H56 L62 -36 Z" fill="${cloth}"/>
      <path d="M-58 -50 L-4 -62 L-4 -36 L-60 -36 Z" fill="var(--c-light)" opacity=".3"/>
      <path d="M-44 -36 L-40 -62 M-22 -36 L-20 -62 M0 -36 L0 -62 M22 -36 L20 -62 M44 -36 L40 -62" stroke="var(--c-light)" stroke-width="4" opacity=".4"/>
      <rect x="-60" y="-36" width="120" height="9" rx="2" fill="var(--c-wood)"/>
      <rect x="-48" y="-52" width="32" height="16" rx="2" fill="var(--c-dark)"/>
      <rect x="-44" y="-48" width="24" height="8" rx="1" fill="var(--c-accent3)" opacity=".8"/>
      <path d="M-56 -66 q 8 -12 16 -4 q 8 -10 16 -2" fill="none" stroke="var(--c-light)" stroke-width="3" opacity=".4" stroke-linecap="round"/>
      <path d="M-40 -72 q 8 -12 16 -4 q 8 -10 16 -2" fill="none" stroke="var(--c-light)" stroke-width="2.6" opacity=".28" stroke-linecap="round"/>
      <g fill="var(--c-accent2)"><circle cx="4" cy="-40" r="4.6"/><circle cx="16" cy="-40" r="4.6"/><circle cx="28" cy="-40" r="4.6"/><circle cx="40" cy="-40" r="4.6"/></g>
      <g stroke="var(--c-wood2)" stroke-width="2.4"><path d="M4 -40 v-14 M16 -40 v-16 M28 -40 v-14 M40 -40 v-16"/></g>
      <path d="M-60 -27 H60" stroke="var(--c-coral)" stroke-width="3" opacity=".8"/>
      <g class="lamp-glow"><circle cx="52" cy="-56" r="26"/></g>
      <g class="lamp"><circle cx="52" cy="-56" r="4.6"/></g>
      <path d="M52 -36 V-52" stroke="var(--c-wood2)" stroke-width="2.4"/>
      ${person(80, 2, 0.8, cloth)}
    </g>`;
  const cannon = (x, y, s, flip) => `
    <g transform="translate(${x} ${y}) scale(${s * (flip ? -1 : 1)} ${s})">
      <ellipse cx="0" cy="2" rx="46" ry="5" fill="var(--c-dark)" opacity=".22"/>
      <path d="M-34 0 L-26 -22 H26 L34 0 Z" fill="var(--c-wood2)"/>
      <path d="M-26 -22 H26" stroke="var(--c-wood)" stroke-width="4"/>
      <circle cx="-20" cy="-4" r="10" fill="var(--c-wood)"/><circle cx="20" cy="-4" r="10" fill="var(--c-wood)"/>
      <circle cx="-20" cy="-4" r="3.4" fill="var(--c-dark)"/><circle cx="20" cy="-4" r="3.4" fill="var(--c-dark)"/>
      <path d="M-36 -26 L44 -42 L46 -34 L-34 -18 Z" fill="var(--c-dark)"/>
      <ellipse cx="45" cy="-38" rx="4" ry="6" fill="var(--c-arch)"/>
      <path d="M-32 -22 L-28 -34" stroke="var(--c-dark)" stroke-width="3"/>
      <g fill="var(--c-dark)"><circle cx="-30" cy="-6" r="5.4"/><circle cx="-19" cy="-6" r="5.4"/><circle cx="-8" cy="-6" r="5.4"/><circle cx="-25" cy="-16" r="5.4"/><circle cx="-14" cy="-16" r="5.4"/><circle cx="-19.5" cy="-26" r="5.4"/></g>
      <g fill="var(--c-light)" opacity=".25"><circle cx="-31" cy="-8" r="2"/><circle cx="-20" cy="-8" r="2"/><circle cx="-9" cy="-8" r="2"/><circle cx="-26" cy="-18" r="2"/><circle cx="-15" cy="-18" r="2"/></g>
    </g>`;
  const townhouse = (x, top, w, h, wall, opts = {}) => {
    const base = top + h;
    const shutter = opts.shutter || "var(--c-shutter)";
    const doorW = Math.min(34, w * 0.3);
    const doorX = x + w * (opts.door ?? 0.5) - doorW / 2;
    let out = `<rect x="${n(x)}" y="${n(top)}" width="${n(w)}" height="${n(h)}" fill="${wall}"/>`;
    out += `<rect x="${n(x + w * 0.84)}" y="${n(top)}" width="${n(w * 0.16)}" height="${n(h)}" fill="var(--c-dark)" opacity=".1"/>`;
    out += `<rect x="${n(x - 3)}" y="${n(top - 6)}" width="${n(w + 6)}" height="7" rx="1.5" fill="var(--c-stone2)"/>`;
    out += `<rect x="${n(x - 3)}" y="${n(top - 6)}" width="${n(w + 6)}" height="2.4" fill="var(--c-light)" opacity=".55"/>`;
    out += `<rect x="${n(x)}" y="${n(top + 3)}" width="${n(w)}" height="3" fill="var(--c-light)" opacity=".3"/>`;
    const gTop = base - 46;
    out += `<rect x="${n(x)}" y="${n(gTop)}" width="${n(w)}" height="46" fill="var(--c-coral)"/>`;
    out += `<rect x="${n(x)}" y="${n(gTop)}" width="${n(w)}" height="4" fill="var(--c-light)" opacity=".35"/>`;
    out += `<path d="M${n(x)} ${n(gTop + 12)} H${n(x + w)} M${n(x)} ${n(gTop + 24)} H${n(x + w)} M${n(x)} ${n(gTop + 34)} H${n(x + w)}" stroke="var(--c-coral2)" stroke-width="1.6" opacity=".45"/>`;
    out += `<path d="M${n(doorX - 3)} ${base} V${n(base - 34)} Q ${n(doorX + doorW / 2)} ${n(base - 52)} ${n(doorX + doorW + 3)} ${n(base - 34)} V${base} Z" fill="var(--c-stone)"/>`;
    out += `<path d="M${n(doorX)} ${base} V${n(base - 32)} Q ${n(doorX + doorW / 2)} ${n(base - 46)} ${n(doorX + doorW)} ${n(base - 32)} V${base} Z" fill="${opts.doorFill || "var(--c-wood)"}"/>`;
    out += `<path d="M${n(doorX + doorW / 2)} ${n(base - 42)} V${base}" stroke="var(--c-wood2)" stroke-width="2.4"/>`;
    for (let s = 0; s < 3; s += 1) out += `<circle cx="${n(doorX + doorW / 2 - 6)}" cy="${n(base - 34 + s * 10)}" r="2" fill="var(--c-gold)"/><circle cx="${n(doorX + doorW / 2 + 6)}" cy="${n(base - 34 + s * 10)}" r="2" fill="var(--c-gold)"/>`;
    out += `<rect x="${n(doorX - 4)}" y="${n(base - 2)}" width="${n(doorW + 8)}" height="4" rx="1.5" fill="var(--c-stone2)"/>`;
    const sideW = Math.min(20, (w * 0.5 - doorW) * 0.42);
    if (sideW > 8) {
      for (const sx of [x + w * 0.1, x + w * 0.9 - sideW]) {
        out += `<rect x="${n(sx - 1.4)}" y="${n(gTop + 11)}" width="${n(sideW + 2.8)}" height="21" rx="1" fill="var(--c-stone2)" opacity=".6"/>${winPane(sx, gTop + 12.4, sideW, 18)}`;
      }
    }
    const floors = h > 125 ? 2 : 1;
    const areaTop = top + 14;
    const areaH = gTop - areaTop - 6;
    const fh = areaH / floors;
    const cols = Math.max(2, Math.floor((w - 16) / 30));
    for (let f = 0; f < floors; f += 1) {
      const rowY = areaTop + f * fh + fh * 0.16;
      const wh = fh * 0.56;
      for (let c = 0; c < cols; c += 1) {
        const cell = (w - 22) / cols;
        const ww = Math.min(18, cell - 12);
        const wx = x + 11 + c * cell + (cell - ww) / 2;
        out += `<rect x="${n(wx - 3)}" y="${n(rowY - 3)}" width="${n(ww + 6)}" height="${n(wh + 6)}" rx="2" fill="var(--c-stone2)" opacity=".55"/>`;
        out += `<path d="M${n(wx + 2)} ${n(rowY + wh)} V${n(rowY + wh * 0.34)} Q ${n(wx + ww / 2)} ${n(rowY + 1)} ${n(wx + ww - 2)} ${n(rowY + wh * 0.34)} V${n(rowY + wh)} Z" fill="var(--c-arch)" opacity=".78"/>`;
        out += `<path class="win-lit" d="M${n(wx + 2)} ${n(rowY + wh)} V${n(rowY + wh * 0.34)} Q ${n(wx + ww / 2)} ${n(rowY + 1)} ${n(wx + ww - 2)} ${n(rowY + wh * 0.34)} V${n(rowY + wh)} Z"/>`;
        out += `<rect x="${n(wx - 5.6)}" y="${n(rowY)}" width="4.6" height="${n(wh)}" rx="1" fill="${shutter}"/><rect x="${n(wx + ww + 1)}" y="${n(rowY)}" width="4.6" height="${n(wh)}" rx="1" fill="${shutter}"/>`;
      }
      if (opts.veranda && f === floors - 1) {
        const vy = areaTop + f * fh + fh * 0.82;
        out += `<rect x="${n(x - 4)}" y="${n(vy)}" width="${n(w + 8)}" height="5" rx="1.5" fill="var(--c-wood)"/>`;
        out += `<path d="M${n(x - 4)} ${n(vy + 5)} V${n(vy + 19)} M${n(x + w * 0.2)} ${n(vy)} V${n(vy + 19)} M${n(x + w * 0.5)} ${n(vy)} V${n(vy + 19)} M${n(x + w * 0.8)} ${n(vy)} V${n(vy + 19)} M${n(x + w + 4)} ${n(vy + 5)} V${n(vy + 19)}" stroke="var(--c-wood)" stroke-width="3.4"/>`;
        out += `<path d="M${n(x - 4)} ${n(vy + 19)} H${n(x + w + 4)}" stroke="var(--c-wood2)" stroke-width="3"/>`;
        for (let bx = x; bx < x + w + 2; bx += 9) out += `<path d="M${n(bx)} ${n(vy + 6)} V${n(vy + 19)}" stroke="var(--c-wood)" stroke-width="1.6" opacity=".8"/>`;
      }
    }
    if (opts.roofGarden) {
      out += `<g fill="var(--c-green)"><ellipse cx="${n(x + w * 0.2)}" cy="${n(top - 9)}" rx="14" ry="7"/><ellipse cx="${n(x + w * 0.3)}" cy="${n(top - 10)}" rx="11" ry="6"/></g>`;
      out += `<g fill="var(--c-accent3)"><circle cx="${n(x + w * 0.24)}" cy="${n(top - 14)}" r="3.4"/><circle cx="${n(x + w * 0.34)}" cy="${n(top - 14)}" r="3"/></g>`;
      out += `<g fill="var(--c-accent2)"><circle cx="${n(x + w * 0.74)}" cy="${n(top - 13)}" r="3.2"/><circle cx="${n(x + w * 0.8)}" cy="${n(top - 12)}" r="2.6"/></g>`;
    }
    return out;
  };
  const laundry = (x, y, x2, y2, colors) => {
    const sag = 14;
    let out = `<path d="M${x} ${y} Q ${n((x + x2) / 2)} ${n((y + y2) / 2 + sag)} ${x2} ${y2}" fill="none" stroke="var(--c-wood2)" stroke-width="2.4" opacity=".8"/>`;
    for (let i = 0; i < 6; i += 1) {
      const t = (i + 0.7) / 7;
      const px = n(x + (x2 - x) * t);
      const py = n(y + (y2 - y) * t + Math.sin(Math.PI * t) * sag);
      const w = 12 + (i % 3) * 4;
      const h = 16 + (i % 2) * 6;
      out += `<path d="M${px} ${py} l0 4 h${w} l0 -4 Z" fill="${colors[i % colors.length]}"/><path d="M${px + 1.5} ${py + 4} l-1 ${h} h${n(w * 0.45)} l1 -${h} Z" fill="${colors[i % colors.length]}"/><path d="M${n(px + w * 0.55)} ${py + 4} l-1 ${h + 2} h${n(w * 0.45)} l1 -${h + 2} Z" fill="${colors[(i + 1) % colors.length]}" opacity=".88"/>`;
    }
    return out;
  };
  let fortMerlons = "";
  for (let mx = 70; mx < 444; mx += 22) fortMerlons += `<rect x="${mx}" y="596" width="13" height="13" fill="var(--c-fort)"/><rect x="${mx}" y="596" width="13" height="3" fill="var(--c-light)" opacity=".25"/>`;
  let fortBlocks = "";
  for (let i = 0; i < 28; i += 1) fortBlocks += `<rect x="${n(74 + random() * 356)}" y="${n(634 + random() * 98)}" width="${n(10 + random() * 22)}" height="7" rx="1.5" fill="var(--c-fort2)" opacity="${n(0.18 + random() * 0.22)}"/>`;
  let towerMerlons = "";
  for (let i = 0; i < 5; i += 1) towerMerlons += `<rect x="${n(66 + i * 13)}" y="592" width="8" height="10" fill="var(--c-fort2)"/><rect x="${n(414 + i * 13)}" y="592" width="8" height="10" fill="var(--c-fort2)"/>`;
  const howX = 570;
  const howW = 400;
  let howRails = "";
  for (let i = 0; i < 12; i += 1) {
    const rx = howX + 26 + i * ((howW - 52) / 12);
    howRails += `<path d="M${n(rx + 12)} 600 V630 M${n(rx + 12)} 660 V692" stroke="var(--c-stone2)" stroke-width="3.4" opacity=".7"/>`;
  }
  let znSlabs = "";
  for (let row = 0; row < 4; row += 1) znSlabs += `<path d="M-40 ${758 + row * 9} H1640" stroke="var(--c-ground2)" stroke-width="1.8" opacity=".35"/>`;
  for (let i = 0; i < 26; i += 1) znSlabs += `<path d="M${n(-30 + i * 66 + (i % 2) * 20)} 750 V786" stroke="var(--c-ground2)" stroke-width="1.8" opacity=".3"/>`;
  let znWavesLight = "";
  let znWavesDark = "";
  for (let i = 0; i < 26; i += 1) {
    const wx = -30 + random() * 1600;
    const wy = 812 + random() * 82;
    const wl = 26 + random() * 46;
    znWavesLight += `<path d="M${n(wx)} ${n(wy)} q ${n(wl * 0.25)} -6 ${n(wl * 0.5)} 0 t ${n(wl * 0.5)} 0" opacity="${n(0.22 + random() * 0.26)}"/>`;
    if (i % 2 === 0) znWavesDark += `<path d="M${n(wx + 26)} ${n(wy + 9)} q ${n(wl * 0.25)} -5 ${n(wl * 0.5)} 0 t ${n(wl * 0.5)} 0" opacity=".45"/>`;
  }
  let flagTz = `<rect x="790" y="268" width="13" height="30" fill="var(--c-flagG)"/><rect x="803" y="268" width="13" height="30" fill="var(--c-flagY)"/><rect x="816" y="268" width="13" height="30" fill="var(--c-dark)"/><rect x="829" y="268" width="13" height="30" fill="var(--c-flagB)"/>`;
  let farTown = "";
  let ftx = -30;
  let fti = 0;
  while (ftx < 520) {
    const w = 34 + random() * 34;
    const h = 34 + random() * 46;
    const top = 752 - h;
    farTown += `<rect x="${n(ftx)}" y="${n(top)}" width="${n(w)}" height="${n(h)}" fill="${fti % 3 === 0 ? "var(--c-mid2)" : fti % 3 === 1 ? "var(--c-far2)" : "var(--c-mid)"}"/>`;
    farTown += `<rect x="${n(ftx - 2)}" y="${n(top - 4)}" width="${n(w + 4)}" height="5" fill="var(--c-stone2)" opacity=".7"/>`;
    if (fti % 2 === 0) farTown += winPane(ftx + 6, top + 9, 7, 9, fti % 4 === 0, 0.5) + winPane(ftx + w - 14, top + 9, 7, 9, fti % 3 === 0, 0.5);
    if (fti % 3 === 1) farTown += `<path d="M${n(ftx + 8)} ${n(top - 4)} v-30" stroke="var(--c-stone2)" stroke-width="3"/><circle cx="${n(ftx + 8)}" cy="${n(top - 38)}" r="5" fill="var(--c-stone2)"/>`;
    ftx += w + 3;
    fti += 1;
  }
  const horizonDhow = (x, y, s, flip) => `<g transform="translate(${x} ${y}) scale(${s * (flip ? -1 : 1)} ${s})"><path d="M-34 0 L36 -2 L28 6 H-28 Z" fill="var(--c-wood)" opacity=".8"/><path d="M-2 0 V-40" stroke="var(--c-wood)" stroke-width="3"/><path d="M-22 -14 L0 -42 L26 -16 L2 -6 Z" fill="var(--c-light)" opacity=".85"/><path d="M-2 -40 L-16 -44 L-2 -48 Z" fill="var(--c-accent3)" opacity=".8"/></g>`;
  let farPalms = "";
  for (const px of [560, 606, 654, 1332, 1392, 1452, 1518, 1592]) {
    const py = px % 2 === 0 ? 700 : 706;
    farPalms += `<path d="M${px} 752 q ${px % 3 === 0 ? -6 : 5} -22 0 -44" fill="none" stroke="var(--c-far)" stroke-width="5" stroke-linecap="round"/><g fill="var(--c-far)"><ellipse cx="${px - 15}" cy="${py}" rx="21" ry="6" transform="rotate(-18 ${px - 15} ${py})"/><ellipse cx="${px + 15}" cy="${py}" rx="21" ry="6" transform="rotate(18 ${px + 15} ${py})"/><ellipse cx="${px}" cy="${py - 6}" rx="12" ry="6"/><ellipse cx="${px - 6}" cy="${py + 8}" rx="16" ry="5" transform="rotate(-40 ${px - 6} ${py + 8})"/><ellipse cx="${px + 6}" cy="${py + 8}" rx="16" ry="5" transform="rotate(40 ${px + 6} ${py + 8})"/></g>`;
  }
  znBuild.push(`<g id="l-city-back">
    <rect x="-40" y="706" width="1680" height="52" fill="var(--c-far2)" opacity=".72"/>
    ${hill([[-40, 690], [180, 678], [420, 686], [640, 698], [820, 710]], 760, "var(--c-far)")}
    ${hill([[1400, 712], [1490, 696], [1570, 690], [1640, 694]], 760, "var(--c-far)", { opacity: 0.85 })}
    <g fill="var(--c-far2)" opacity=".85">
      <rect x="70" y="668" width="46" height="38"/><rect x="124" y="678" width="34" height="24"/><rect x="330" y="660" width="40" height="42"/><rect x="378" y="670" width="52" height="30"/>
      <rect x="96" y="628" width="9" height="44"/><path d="M92 628 L100 616 L109 628 Z"/>
      <rect x="446" y="640" width="10" height="40"/><path d="M442 640 L451 628 L460 640 Z"/>
    </g>
    <g fill="var(--c-green2)" opacity=".6"><ellipse cx="190" cy="716" rx="60" ry="12"/><ellipse cx="280" cy="720" rx="50" ry="10"/><ellipse cx="700" cy="720" rx="70" ry="10"/></g>
    <g fill="none" stroke="var(--c-dark)" stroke-width="2.4" stroke-linecap="round" opacity=".4">${gull(240, 380, 0.9)}${gull(310, 340, 0.7)}${gull(900, 360, 0.85)}${gull(1000, 410, 0.65)}${gull(1380, 330, 0.9)}${gull(1470, 300, 0.7)}</g>
  </g>`);
  znBuild.push(`<g id="l-city-far">
    <rect x="520" y="706" width="1120" height="52" fill="var(--c-far2)" opacity=".9"/>
    <path d="M-40 707 H1640" stroke="var(--c-light)" stroke-width="2.4" opacity=".5"/>
    <g stroke="var(--c-light)" stroke-width="2.2" stroke-linecap="round" opacity=".35">
      <path d="M620 724 H690 M760 736 H840 M1000 722 H1080 M1180 740 H1250 M1380 726 H1470 M1520 744 H1580"/>
    </g>
    ${farTown}
    <g>
      <rect x="46" y="584" width="34" height="168" fill="var(--c-mid)"/>
      <rect x="46" y="584" width="9" height="168" fill="var(--c-light)" opacity=".4"/>
      <rect x="40" y="576" width="46" height="10" fill="var(--c-stone2)"/>
      <path d="M44 576 L63 552 L82 576 Z" fill="var(--c-mid2)"/>
      <path d="M63 552 V538" stroke="var(--c-gold)" stroke-width="2.4"/><circle cx="63" cy="536" r="3.4" fill="var(--c-gold)"/>
      <path d="M56 606 V592 Q 63 582 70 592 V606 Z M56 644 V630 Q 63 620 70 630 V644 Z M56 682 V668 Q 63 658 70 668 V682 Z" fill="var(--c-arch)"/>
      <g class="lights-layer"><path d="M56 606 V592 Q 63 582 70 592 V606 Z M56 644 V630 Q 63 620 70 630 V644 Z M56 682 V668 Q 63 658 70 668 V682 Z" fill="var(--c-accent2)" fill-opacity=".55"/></g>
      <rect x="398" y="624" width="26" height="128" fill="var(--c-mid2)"/>
      <rect x="393" y="618" width="36" height="8" fill="var(--c-stone2)"/>
      <path d="M396 618 L411 598 L426 618 Z" fill="var(--c-coral)"/>
      <path d="M411 598 V586" stroke="var(--c-gold)" stroke-width="2"/>
      <path d="M404 650 V636 Q 411 628 418 636 V650 Z M404 692 V678 Q 411 670 418 678 V692 Z" fill="var(--c-arch)"/>
    </g>
    ${horizonDhow(690, 722, 0.62, false)}${horizonDhow(862, 734, 0.5, true)}${horizonDhow(1166, 720, 0.68, false)}${horizonDhow(1466, 730, 0.52, true)}
    <g>
      <path d="M986 744 H1090 L1078 752 H996 Z" fill="var(--c-mid)"/>
      <rect x="1004" y="730" width="70" height="14" fill="var(--c-light)"/>
      <rect x="1016" y="720" width="34" height="10" fill="var(--c-mid)"/>
      <path d="M1032 720 V706" stroke="var(--c-stone2)" stroke-width="2.4"/>
      <g class="win-glass"><rect x="1010" y="733" width="9" height="7" rx="1"/><rect x="1024" y="733" width="9" height="7" rx="1"/><rect x="1038" y="733" width="9" height="7" rx="1"/><rect x="1052" y="733" width="9" height="7" rx="1"/></g>
      <path d="M1048 736 q 18 4 34 2" fill="none" stroke="var(--c-light)" stroke-width="2.6" opacity=".5"/>
    </g>
    ${farPalms}
  </g>`);
  znBuild.push(`<g id="l-city-mid">
    <ellipse class="lamp-glow" cx="268" cy="692" rx="150" ry="110"/>
    <g>
      <rect x="104" y="606" width="324" height="146" fill="var(--c-fort)"/>
      <rect x="62" y="596" width="66" height="156" fill="var(--c-fort2)"/>
      <rect x="404" y="596" width="66" height="156" fill="var(--c-fort2)"/>
      <rect x="62" y="596" width="66" height="156" fill="var(--c-dark)" opacity=".12"/>
      <rect x="404" y="596" width="66" height="156" fill="var(--c-dark)" opacity=".12"/>
      ${towerMerlons}${fortMerlons}
      <rect x="104" y="612" width="324" height="9" fill="var(--c-dark)" opacity=".24"/>
      <rect x="62" y="606" width="66" height="9" fill="var(--c-dark)" opacity=".28"/>
      <rect x="404" y="606" width="66" height="9" fill="var(--c-dark)" opacity=".28"/>
      <rect x="104" y="606" width="324" height="4" fill="var(--c-light)" opacity=".34"/>
      <rect x="62" y="630" width="66" height="4" fill="var(--c-light)" opacity=".22"/><rect x="404" y="630" width="66" height="4" fill="var(--c-light)" opacity=".22"/>
      <path d="M104 640 H428 M104 672 H428 M104 704 H428 M104 736 H428 M62 668 H128 M62 708 H128 M404 668 H470 M404 708 H470" stroke="var(--c-fort2)" stroke-width="2" opacity=".4"/>
      <g fill="var(--c-dark)" opacity=".13"><rect x="104" y="654" width="324" height="3"/><rect x="104" y="688" width="324" height="3"/><rect x="104" y="720" width="324" height="3"/><rect x="62" y="648" width="66" height="2.6"/><rect x="62" y="688" width="66" height="2.6"/><rect x="62" y="728" width="66" height="2.6"/><rect x="404" y="648" width="66" height="2.6"/><rect x="404" y="688" width="66" height="2.6"/><rect x="404" y="728" width="66" height="2.6"/></g>
      <g stroke="var(--c-arch)" stroke-width="3.4" stroke-linecap="round" opacity=".68"><path d="M140 644 v18 M170 644 v18 M350 644 v18 M378 644 v18 M84 672 v14 M108 672 v14 M426 672 v14 M450 672 v14"/></g>
      <g fill="var(--c-wood)"><path d="M332 752 V718 Q 343 704 354 718 V752 Z"/><path d="M337 752 V721 Q 343 712 349 721 V752 Z" fill="var(--c-wood2)"/><circle cx="347" cy="732" r="2.4" fill="var(--c-gold)"/><circle cx="347" cy="742" r="2.4" fill="var(--c-gold)"/></g>
      <path d="M328 752 h30 v-4 h4 v-3 h-38 v3 h4 Z" fill="var(--c-stone)"/>
      <g class="lamp-glow"><circle cx="150" cy="690" r="24"/><circle cx="382" cy="690" r="24"/></g>
      <g class="lamp"><rect x="144" y="680" width="12" height="16" rx="3"/><rect x="376" y="680" width="12" height="16" rx="3"/></g>
      <path d="M150 680 v-8 M382 680 v-8" stroke="var(--c-wood2)" stroke-width="2.6"/>
      <g fill="var(--c-accent2)"><circle cx="150" cy="672" r="3"/><circle cx="382" cy="672" r="3"/></g>
      <g fill="var(--c-green2)" opacity=".78"><ellipse cx="72" cy="664" rx="14" ry="26"/><ellipse cx="86" cy="634" rx="10" ry="16"/><ellipse cx="460" cy="690" rx="14" ry="24"/></g>
      <g fill="var(--c-accent3)"><circle cx="70" cy="648" r="3.4"/><circle cx="78" cy="668" r="3.2"/><circle cx="84" cy="628" r="3"/><circle cx="456" cy="676" r="3.2"/><circle cx="464" cy="696" r="3"/></g>
      ${fortBlocks}
      <path d="M128 606 V752 M404 606 V752" stroke="var(--c-dark)" stroke-width="2.4" opacity=".2"/>
      <g fill="var(--c-arch)" opacity=".8">
        <path d="M154 700 V666 Q 162 654 170 666 V700 Z M190 700 V666 Q 198 654 206 666 V700 Z M334 700 V666 Q 342 654 350 666 V700 Z M370 700 V666 Q 378 654 386 666 V700 Z"/>
        <path d="M84 688 V656 Q 95 642 106 656 V688 Z M426 688 V656 Q 437 642 448 656 V688 Z"/>
      </g>
      <g class="lights-layer">
        <path d="M84 688 V656 Q 95 642 106 656 V688 Z M426 688 V656 Q 437 642 448 656 V688 Z" fill="var(--c-accent2)" fill-opacity=".6"/>
      </g>
      <path d="M232 752 V676 Q 268 634 304 676 V752 Z" fill="var(--c-stone)"/>
      <path d="M236 752 V678 Q 268 642 300 678 V752 Z" fill="var(--c-light)" opacity=".35"/>
      <path d="M244 752 V682 Q 268 654 292 682 V752 Z" fill="var(--c-arch)"/>
      <path d="M248 752 V684 Q 268 660 288 684 V752 Z" fill="var(--c-wood)"/>
      <path d="M268 662 V752" stroke="var(--c-wood2)" stroke-width="3"/>
      <path d="M256 690 V746 M280 690 V746" stroke="var(--c-wood2)" stroke-width="2" opacity=".6"/>
      <g fill="var(--c-gold)"><circle cx="260" cy="688" r="2.4"/><circle cx="260" cy="706" r="2.4"/><circle cx="260" cy="724" r="2.4"/><circle cx="276" cy="688" r="2.4"/><circle cx="276" cy="706" r="2.4"/><circle cx="276" cy="724" r="2.4"/></g>
      <rect x="224" y="748" width="88" height="6" rx="2" fill="var(--c-stone2)"/>
      <g class="lamp-glow"><circle cx="268" cy="654" r="42"/></g>
      <g class="lamp"><circle cx="268" cy="654" r="5"/></g>
      <path d="M268 636 V650" stroke="var(--c-dark)" stroke-width="2.6"/>
      <path d="M95 596 V532" stroke="var(--c-wood2)" stroke-width="3"/>
      <rect x="97" y="532" width="12" height="24" fill="var(--c-flagG)"/><rect x="109" y="532" width="12" height="24" fill="var(--c-flagY)"/><rect x="121" y="532" width="12" height="24" fill="var(--c-flagB)"/>
      <path d="M437 596 V544" stroke="var(--c-wood2)" stroke-width="3"/>
      <path d="M439 544 L468 552 L439 564 Z" fill="var(--c-accent3)"/>
    </g>
    <ellipse class="lamp-glow" cx="770" cy="640" rx="270" ry="170"/>
    <g>
      <rect x="734" y="300" width="80" height="270" fill="var(--c-white)"/>
      <rect x="734" y="300" width="14" height="270" fill="var(--c-light)"/>
      <rect x="798" y="300" width="16" height="270" fill="var(--c-stone2)" opacity=".45"/>
      ${winPane(752, 478, 12, 20, true, 5)}${winPane(782, 478, 12, 20, true, 5)}
      ${winPane(752, 524, 12, 18, true, 5)}${winPane(782, 524, 12, 18, true, 5)}
      <rect x="726" y="336" width="96" height="9" fill="var(--c-stone2)"/>
      <rect x="726" y="466" width="96" height="9" fill="var(--c-stone2)"/>
      <rect x="730" y="462" width="88" height="6" rx="2" fill="var(--c-light)" opacity=".5"/>
      <rect x="720" y="446" width="108" height="8" rx="3" fill="var(--c-stone)"/>
      <path d="M720 454 v16 M732 454 v16 M744 454 v16 M756 454 v16 M768 454 v16 M780 454 v16 M792 454 v16 M804 454 v16 M816 454 v16 M828 454 v16" stroke="var(--c-stone2)" stroke-width="2.6"/>
      <rect x="720" y="454" width="108" height="3" fill="var(--c-stone2)"/>
      <circle cx="774" cy="396" r="30" fill="var(--c-stone2)"/>
      <circle cx="774" cy="396" r="25" fill="var(--c-light)"/>
      <circle cx="774" cy="396" r="25" fill="none" stroke="var(--c-gold)" stroke-width="3"/>
      <g stroke="var(--c-arch)" stroke-width="2"><path d="M774 374 V380 M774 412 V418 M752 396 H758 M790 396 H796 M758 380 l4 4 M790 412 l-4 -4 M790 380 l-4 4 M758 412 l4 -4"/></g>
      <path d="M774 396 L774 380 M774 396 L787 402" stroke="var(--c-arch)" stroke-width="3.4" stroke-linecap="round"/>
      <circle cx="774" cy="396" r="3" fill="var(--c-arch)"/>
      <g class="lamp-glow"><circle cx="774" cy="396" r="44"/></g>
      <rect x="774" y="394" width="26" height="26" fill="var(--c-accent2)" opacity=".22"/>
      <rect x="724" y="288" width="100" height="14" rx="2" fill="var(--c-stone)"/>
      <path d="M726 288 h9 v-10 h8 v10 h9 v-10 h8 v10 h9 v-10 h8 v10 h9 v-10 h8 v10 h9 v-10 h8 v10 h9 Z" fill="var(--c-stone2)"/>
      <rect x="752" y="258" width="44" height="32" fill="var(--c-white)"/>
      <g fill="var(--c-arch)"><path d="M758 290 V270 Q 765 258 772 270 V290 Z M778 290 V270 Q 785 258 792 270 V290 Z"/></g>
      <g class="lights-layer"><path d="M758 290 V270 Q 765 258 772 270 V290 Z M778 290 V270 Q 785 258 792 270 V290 Z" fill="var(--c-accent2)" fill-opacity=".65"/></g>
      <rect x="748" y="254" width="52" height="7" rx="2" fill="var(--c-stone)"/>
      <path d="M752 254 C 754 236 766 228 774 218 C 782 228 794 236 796 254 Z" fill="var(--c-accent)"/>
      <path d="M758 252 C 760 240 768 232 774 224" fill="none" stroke="var(--c-light)" stroke-width="2.4" opacity=".4"/>
      <path d="M774 218 V196" stroke="var(--c-wood2)" stroke-width="3"/>
      <circle cx="774" cy="194" r="4" fill="var(--c-gold)"/>
      <rect x="776" y="168" width="54" height="26" fill="var(--c-flagB)"/>
      <path d="M776 168 H800 L776 180 Z" fill="var(--c-flagG)"/>
      <path d="M776 190 L814 168 H820 L776 194 Z" fill="var(--c-flagY)"/>
      <path d="M776 186 L808 168 H814 L776 190 Z" fill="var(--c-dark)"/>
      <rect x="570" y="566" width="400" height="186" fill="var(--c-white)"/>
      <rect x="570" y="566" width="400" height="6" fill="var(--c-light)"/>
      <g fill="var(--c-stone2)" opacity=".45"><rect x="570" y="584" width="400" height="3"/><rect x="570" y="644" width="400" height="3"/><rect x="570" y="708" width="400" height="3"/></g>
      <g fill="var(--c-green2)"><ellipse cx="588" cy="626" rx="14" ry="10"/><ellipse cx="600" cy="622" rx="10" ry="8"/><ellipse cx="952" cy="626" rx="14" ry="10"/><ellipse cx="940" cy="622" rx="10" ry="8"/></g>
      <g fill="var(--c-accent3)"><circle cx="584" cy="618" r="3"/><circle cx="594" cy="616" r="3"/><circle cx="948" cy="618" r="3"/><circle cx="958" cy="616" r="3"/></g>
      <rect x="942" y="572" width="28" height="180" fill="var(--c-stone2)" opacity=".32"/>
      <rect x="744" y="566" width="60" height="186" fill="var(--c-stone2)" opacity=".14"/>
      <path d="M566 566 v-8 h12 v8 h10 v-8 h12 v8 h10 v-8 h12 v8 h10 v-8 h12 v8 h10 v-8 h12 v8 h10 v-8 h12 v8 h10 v-8 h12 v8 h10 v-8 h12 v8 h10 v-8 h12 v8 h10 v-8 h12 v8 h10 v-8 h12 v8 h10 v-8 h12 v8 h10 v-8 h12 v8 h10 v-8 h12 v8 h10 v-8 h12 v8 h10 v-8 h12 v8 h12 v-8 h12 v10 H566 Z" fill="var(--c-white)"/>
      ${arcade(596, 586, 348, 44, 12, "var(--c-arch)", 0.62)}
      ${arcade(596, 648, 348, 46, 12, "var(--c-arch)", 0.62)}
      ${arcade(596, 712, 348, 40, 10, "var(--c-arch)", 0.6)}
      <g class="lights-layer">
        ${arcade(596, 586, 348, 44, 12, "var(--c-accent2)", 0.62)}
        ${arcade(596, 648, 348, 46, 12, "var(--c-accent2)", 0.62)}
        ${arcade(596, 712, 348, 40, 10, "var(--c-accent2)", 0.6)}
      </g>
      ${howRails}
      <rect x="570" y="632" width="400" height="5" fill="var(--c-stone2)"/><rect x="570" y="637" width="400" height="3" fill="var(--c-light)" opacity=".5"/>
      <rect x="570" y="698" width="400" height="5" fill="var(--c-stone2)"/><rect x="570" y="703" width="400" height="3" fill="var(--c-light)" opacity=".5"/>
      <rect x="570" y="750" width="400" height="4" fill="var(--c-stone2)" opacity=".7"/>
      <rect x="728" y="744" width="92" height="8" rx="2" fill="var(--c-stone)"/>
      <rect x="720" y="746" width="108" height="6" rx="2" fill="var(--c-light)" opacity=".35"/>
      <path d="M590 560 V512" stroke="var(--c-wood2)" stroke-width="3"/><path d="M592 512 L620 520 L592 532 Z" fill="var(--c-accent3)"/>
      <path d="M950 560 V500" stroke="var(--c-wood2)" stroke-width="3"/><rect x="952" y="500" width="12" height="24" fill="var(--c-flagG)"/><rect x="964" y="500" width="12" height="24" fill="var(--c-flagY)"/><rect x="976" y="500" width="12" height="24" fill="var(--c-flagB)"/>
    </g>
    ${townhouse(1010, 622, 140, 130, "var(--c-cream)", { shutter: "var(--c-shutter)", veranda: true, roofGarden: true, door: 0.4 })}
    ${townhouse(1156, 656, 116, 96, "var(--c-white)", { shutter: "var(--c-accent2)", roofGarden: true, door: 0.5 })}
    ${townhouse(1278, 604, 154, 148, "var(--c-mid)", { shutter: "var(--c-shutter)", veranda: true, door: 0.6, doorFill: "var(--c-coral2)" })}
    ${townhouse(1438, 636, 206, 116, "var(--c-cream)", { shutter: "var(--c-shutter)", roofGarden: true, door: 0.35, veranda: true })}
    ${townhouse(60, 690, 86, 62, "var(--c-white)", { shutter: "var(--c-shutter)", door: 0.5 })}
    ${townhouse(486, 700, 84, 52, "var(--c-cream)", { shutter: "var(--c-accent2)", door: 0.48 })}
    ${laundry(1016, 648, 1126, 650, ["var(--c-accent3)", "var(--c-accent2)", "var(--c-white)", "var(--c-accent)"])}
    ${laundry(1290, 632, 1412, 638, ["var(--c-accent2)", "var(--c-white)", "var(--c-accent3)", "var(--c-accent)"])}
    ${laundry(1456, 664, 1626, 668, ["var(--c-accent)", "var(--c-light)", "var(--c-flagB)", "var(--c-accent2)"])}
    ${palm(514, 754, 0.62)}${palm(1002, 754, 0.58, { flip: true })}${palm(1258, 754, 0.5)}${palm(1636, 754, 0.66, { flip: true })}
    ${gull(600, 560, 0.7)}${gull(1040, 540, 0.6)}${gull(1120, 490, 0.5)}
  </g>`);
  const znBench = (x, y, s) => `
    <g transform="translate(${x} ${y}) scale(${s})">
      <ellipse cx="0" cy="2" rx="34" ry="4" fill="var(--c-dark)" opacity=".2"/>
      <rect x="-30" y="-16" width="60" height="6" rx="2" fill="var(--c-wood)"/>
      <rect x="-30" y="-30" width="60" height="6" rx="2" fill="var(--c-wood)"/>
      <rect x="-30" y="-10" width="60" height="6" rx="2" fill="var(--c-wood)"/>
      <path d="M-26 -30 V-14 M26 -30 V-14 M-26 -6 V2 M26 -6 V2" stroke="var(--c-wood2)" stroke-width="3.4" stroke-linecap="round"/>
    </g>`;
  const crate = (x, y, s, fill, fruit) => `
    <g transform="translate(${x} ${y}) scale(${s})">
      <ellipse cx="0" cy="1" rx="26" ry="4" fill="var(--c-dark)" opacity=".2"/>
      <rect x="-22" y="-14" width="44" height="14" rx="2" fill="${fill}"/>
      <path d="M-22 -9 H22 M-8 -14 V0 M8 -14 V0" stroke="var(--c-dark)" stroke-width="1.8" opacity=".3"/>
      <g fill="${fruit}"><circle cx="-14" cy="-16" r="4.4"/><circle cx="-4" cy="-17" r="4.4"/><circle cx="6" cy="-16" r="4.4"/><circle cx="16" cy="-17" r="4.4"/><circle cx="-9" cy="-21" r="4"/><circle cx="2" cy="-22" r="4"/><circle cx="12" cy="-21" r="4"/></g>
    </g>`;
  znBuild.push(`<g id="l-city-near">
    <rect x="-40" y="750" width="1680" height="36" fill="var(--c-ground)"/>
    <rect x="-40" y="750" width="1680" height="3" fill="var(--c-light)" opacity=".5"/>
    ${znSlabs}
    <rect x="-40" y="782" width="1680" height="4" fill="var(--c-stone2)" opacity=".65"/>
    <g fill="var(--c-stone2)" opacity=".55"><rect x="-10" y="758" width="30" height="18" rx="3"/><rect x="322" y="762" width="26" height="14" rx="3"/><rect x="906" y="760" width="34" height="16" rx="3"/><rect x="1398" y="758" width="28" height="18" rx="3"/></g>
    ${puddles([[330, 776, 34, 3.6], [712, 778, 26, 3.2], [1180, 776, 38, 3.8]])}
    ${foodStall(146, 766, 0.88, "var(--c-accent3)")}
    ${foodStall(1300, 766, 0.86, "var(--c-accent)")}
    ${foodStall(1508, 766, 0.9, "var(--c-accent2)")}
    ${crate(232, 764, 0.9, "var(--c-wood)", "var(--c-accent2)")}
    ${crate(252, 770, 0.74, "var(--c-coral)", "var(--c-accent3)")}
    ${crate(430, 766, 0.84, "var(--c-wood)", "var(--c-green)")}
    ${crate(1146, 766, 0.86, "var(--c-wood)", "var(--c-accent2)")}
    ${cannon(560, 764, 0.92, false)}
    ${znBench(352, 764, 0.9)}${znBench(982, 766, 0.86)}
    ${lampPost(58, 764, 0.82, { side: 1 })}${lampPost(340, 764, 0.78, { side: -1 })}${lampPost(700, 764, 0.8, { side: 1 })}${lampPost(1010, 764, 0.78, { side: -1 })}${lampPost(1370, 764, 0.8, { side: 1 })}${lampPost(1612, 764, 0.76, { side: -1 })}
    ${palm(22, 764, 0.58)}${palm(944, 764, 0.56, { flip: true })}${palm(1226, 764, 0.54)}${palm(1642, 764, 0.62, { flip: true })}
    ${crate(760, 778, 0.86, "var(--c-wood)", "var(--c-accent2)")}
    ${crate(782, 774, 0.68, "var(--c-coral)", "var(--c-accent3)")}
    ${crate(1030, 776, 0.8, "var(--c-wood)", "var(--c-green)")}
    ${crate(1402, 776, 0.74, "var(--c-coral)", "var(--c-accent2)")}
    ${person(86, 766, 0.72, "var(--c-accent)")}${person(126, 766, 0.62, "var(--c-accent2)")}${person(268, 766, 0.66)}${person(300, 766, 0.58, "var(--c-accent3)")}${person(494, 766, 0.68)}${person(520, 766, 0.58, "var(--c-accent2)")}${person(640, 766, 0.72)}${person(676, 766, 0.6, "var(--c-accent)")}${person(786, 766, 0.66)}${person(834, 766, 0.58, "var(--c-accent3)")}${person(1086, 766, 0.7)}${person(1130, 766, 0.6)}${person(1420, 766, 0.66, "var(--c-accent)")}${person(1570, 766, 0.6)}
    ${person(742, 766, 0.62, "var(--c-flagG)")}${person(902, 766, 0.68, "var(--c-accent2)")}${person(944, 766, 0.5)}${person(1058, 766, 0.64, "var(--c-accent3)")}${person(1176, 766, 0.58, "var(--c-accent)")}${person(1356, 764, 0.56, "var(--c-flagB)")}${person(1452, 766, 0.62, "var(--c-accent2)")}${person(1600, 766, 0.56)}
    <g transform="translate(836 774) scale(0.5)"><ellipse cx="0" cy="1" rx="12" ry="3" fill="var(--c-dark)" opacity=".22"/><circle cx="0" cy="-31" r="6.5" fill="var(--c-accent2)"/><path d="M-7 -23 C-8 -13 -6 -4 -5 0 H-1 L0 -11 L1 0 H5 C6 -7 8 -14 7 -23 C4 -26 -4 -26 -7 -23 Z" fill="var(--c-accent3)"/></g>
  </g>`);
  znBuild.push(`<g id="l-city-front">
    <rect x="-40" y="798" width="1680" height="102" fill="var(--c-water)"/>
    <rect x="-40" y="842" width="1680" height="58" fill="var(--c-water2)" opacity=".5"/>
    <rect x="-40" y="786" width="1680" height="16" fill="var(--c-stone2)"/>
    <rect x="-40" y="786" width="1680" height="4" fill="var(--c-light)" opacity=".5"/>
    <rect x="-40" y="794" width="1680" height="7" fill="var(--c-green2)" opacity=".45"/>
    <rect x="-40" y="799" width="1680" height="4" fill="var(--c-dark)" opacity=".28"/>
    <g fill="var(--c-coral)" opacity=".55"><rect x="-30" y="789" width="46" height="9" rx="2"/><rect x="86" y="790" width="34" height="8" rx="2"/><rect x="226" y="789" width="52" height="9" rx="2"/><rect x="420" y="790" width="38" height="8" rx="2"/><rect x="640" y="789" width="50" height="9" rx="2"/><rect x="840" y="790" width="34" height="8" rx="2"/><rect x="1030" y="789" width="54" height="9" rx="2"/><rect x="1210" y="790" width="36" height="8" rx="2"/><rect x="1410" y="789" width="48" height="9" rx="2"/><rect x="1560" y="790" width="44" height="8" rx="2"/></g>
    <g fill="var(--c-stone)" opacity=".3"><rect x="64" y="787" width="5" height="14"/><rect x="164" y="787" width="5" height="14"/><rect x="286" y="787" width="5" height="14"/><rect x="380" y="787" width="5" height="14"/><rect x="470" y="787" width="5" height="14"/><rect x="580" y="787" width="5" height="14"/><rect x="700" y="787" width="5" height="14"/><rect x="786" y="787" width="5" height="14"/><rect x="890" y="787" width="5" height="14"/><rect x="990" y="787" width="5" height="14"/><rect x="1096" y="787" width="5" height="14"/><rect x="1180" y="787" width="5" height="14"/><rect x="1300" y="787" width="5" height="14"/><rect x="1380" y="787" width="5" height="14"/><rect x="1470" y="787" width="5" height="14"/><rect x="1540" y="787" width="5" height="14"/></g>
    <g fill="none" stroke="var(--c-light)" stroke-width="3" stroke-linecap="round">${znWavesLight}</g>
    <g fill="none" stroke="var(--c-water2)" stroke-width="2.6" stroke-linecap="round">${znWavesDark}</g>
    <g fill="none" stroke="var(--c-light)" stroke-width="3.4" stroke-linecap="round" opacity=".65">
      <path d="M-20 806 q 26 -6 52 0 t 52 0 t 52 0 t 52 0 t 52 0 t 52 0 t 52 0 t 52 0 t 52 0 t 52 0 t 52 0 t 52 0"/>
      <path d="M640 806 q 26 -6 52 0 t 52 0 t 52 0 t 52 0 t 52 0 t 52 0 t 52 0"/>
      <path d="M1090 806 q 26 -6 52 0 t 52 0 t 52 0 t 52 0 t 52 0 t 52 0 t 52 0 t 52 0 t 52 0 t 52 0"/>
    </g>
    <g>
      <path d="M-40 900 V872 Q 16 858 58 868 Q 96 856 140 874 Q 166 874 180 892 L 186 900 Z" fill="var(--c-rock2)"/>
      <path d="M-40 872 Q 16 858 58 868 Q 96 856 140 874 Q 166 874 180 892" fill="none" stroke="var(--c-coral)" stroke-width="5" opacity=".6"/>
      <g fill="none" stroke="var(--c-light)" stroke-width="3.2" stroke-linecap="round" opacity=".7"><path d="M170 892 q 22 -10 44 -2 M60 896 q 22 -8 44 0 M188 878 q 18 -8 36 -2"/></g>
    </g>
    <g fill="var(--c-light)" opacity=".12"><rect x="598" y="804" width="10" height="22" rx="5"/><rect x="758" y="804" width="12" height="20" rx="6"/><rect x="1030" y="804" width="9" height="18" rx="4.5"/><rect x="1292" y="804" width="11" height="22" rx="5.5"/><rect x="1445" y="804" width="9" height="18" rx="4.5"/></g>
    <g class="lights-layer" fill="#ffd98a" opacity=".2"><path d="M600 806 q 3 6 0 12 q -3 5 1 8 M761 806 q 3 5 0 10 q -3 5 1 7 M1033 806 q 3 4 0 9 q -3 4 1 7 M1296 806 q 3 6 0 11 q -3 5 1 8 M1448 806 q 3 4 0 9 q -3 4 1 7 M901 806 q 3 4 0 8 q -3 4 1 6 M1161 806 q 3 4 0 8 q -3 4 1 6" fill="none" stroke="#ffd98a" stroke-width="3.6" stroke-linecap="round"/><rect x="598" y="804" width="6" height="24" rx="3" opacity=".5"/><rect x="758" y="804" width="7" height="22" rx="3.5" opacity=".5"/><rect x="1292" y="804" width="7" height="24" rx="3.5" opacity=".5"/></g>
    <g fill="var(--c-accent2)" opacity=".75"><rect x="574" y="792" width="392" height="5" opacity=".45"/></g>
    <g class="water-shimmer" fill="none" stroke="var(--water-shine)" stroke-width="2.6" stroke-linecap="round" opacity=".5">
      <path style="--delay:-1s" d="M600 816 H676"/><path style="--delay:-3.2s" d="M1120 822 H1200"/><path style="--delay:-2.1s" d="M1050 852 H1130"/><path style="--delay:-4.3s" d="M590 878 H660"/><path style="--delay:-1.6s" d="M1480 818 H1550"/><path style="--delay:-3.8s" d="M1230 892 H1310"/><path style="--delay:-2.7s" d="M690 894 H750"/><path style="--delay:-1.2s" d="M830 826 H900"/><path style="--delay:-4.8s" d="M260 824 H330"/><path style="--delay:-2.4s" d="M1610 868 H1660"/>
    </g>
    <ellipse id="l-lake-reflection" cx="0" cy="848" rx="58" ry="94" fill="url(#l-glow-reflection)"/>
    ${dhow(330, 856, 1.02, false, "var(--c-light)", "var(--c-accent3)", 5.6, false)}
    ${dhow(1288, 846, 0.9, true, "var(--c-light)", "var(--c-flagG)", 6.3, true)}
    ${dhow(742, 878, 0.56, false, "var(--c-cream)", "var(--c-accent2)", 4.8, false)}
    ${ngalawa(946, 886, 0.86, false)}
    ${dhow(1082, 882, 0.62, false, "var(--c-cream)", "var(--c-accent3)", 5.2, false)}
    ${ngalawa(1502, 884, 0.74, true)}
    ${gull(540, 822, 0.7)}${gull(1040, 834, 0.6)}
  </g>`);
  return znBuild.join("");
}

function tunisArt() {
  const random = rng(4471);
  const tnBuild = [];
  const gull = (x, y, s) => `<path d="M${n(x - 11 * s)} ${n(y)} Q ${n(x - 5 * s)} ${n(y - 8 * s)} ${n(x)} ${n(y - s)} Q ${n(x + 5 * s)} ${n(y - 8 * s)} ${n(x + 11 * s)} ${n(y)}" fill="none" stroke="var(--c-dark)" stroke-width="${n(2.4 * s)}" stroke-linecap="round" opacity=".42"/>`;
  const bougain = (x, y, s, flip) => `
    <g transform="translate(${x} ${y}) scale(${s * (flip ? -1 : 1)} ${s})">
      <g fill="var(--c-green)"><ellipse cx="0" cy="0" rx="30" ry="16"/><ellipse cx="26" cy="10" rx="22" ry="12"/><ellipse cx="-22" cy="12" rx="20" ry="12"/></g>
      <g fill="var(--c-accent)"><ellipse cx="-10" cy="-6" rx="20" ry="12"/><ellipse cx="16" cy="-2" rx="22" ry="13"/><ellipse cx="36" cy="12" rx="16" ry="10"/><ellipse cx="-28" cy="10" rx="16" ry="10"/><ellipse cx="4" cy="18" rx="18" ry="10"/><ellipse cx="22" cy="24" rx="12" ry="8"/><ellipse cx="-14" cy="26" rx="10" ry="7"/></g>
      <g fill="var(--c-pink)"><circle cx="-14" cy="-10" r="4"/><circle cx="6" cy="-8" r="4.4"/><circle cx="24" cy="-4" r="4"/><circle cx="-28" cy="4" r="3.4"/><circle cx="36" cy="8" r="3.6"/><circle cx="0" cy="12" r="4"/><circle cx="16" cy="18" r="3.4"/><circle cx="-10" cy="22" r="3.2"/><circle cx="40" cy="18" r="3"/></g>
    </g>`;
  const sbHouse = (x, top, w, h, wall, opts = {}) => {
    const base = top + h;
    let out = `<rect x="${n(x)}" y="${n(top)}" width="${n(w)}" height="${n(h)}" fill="${wall}"/>`;
    out += `<rect x="${n(x + w * 0.84)}" y="${n(top)}" width="${n(w * 0.16)}" height="${n(h)}" fill="var(--c-stone2)" opacity=".22"/>`;
    out += `<rect x="${n(x - 4)}" y="${n(top - 7)}" width="${n(w + 8)}" height="8" rx="1.5" fill="var(--c-white)"/>`;
    out += `<rect x="${n(x - 4)}" y="${n(top - 7)}" width="${n(w + 8)}" height="2.6" fill="var(--c-blue)" opacity=".9"/>`;
    out += `<rect x="${n(x - 4)}" y="${n(top + 1)}" width="${n(w + 8)}" height="2.6" fill="var(--c-stone2)" opacity=".55"/>`;
    out += `<rect x="${n(x)}" y="${n(top + 6)}" width="${n(w)}" height="2.6" fill="var(--c-light)" opacity=".5"/>`;
    if (opts.mash) {
      const mx = x + w * 0.12;
      const mw = Math.min(76, w * 0.52);
      const my = top + 22;
      out += `<rect x="${n(mx)}" y="${n(my)}" width="${n(mw)}" height="52" rx="2" fill="var(--c-blue3)"/>`;
      out += `<rect x="${n(mx + 4)}" y="${n(my + 4)}" width="${n(mw - 8)}" height="44" fill="var(--c-blue2)"/>`;
      out += `<g stroke="var(--c-blue3)" stroke-width="2.2" opacity=".85">`;
      for (let i = 1; i < 5; i += 1) out += `<path d="M${n(mx + 4 + (i * (mw - 8)) / 5)} ${n(my + 4)} V${n(my + 48)}"/>`;
      for (let j = 1; j < 4; j += 1) out += `<path d="M${n(mx + 4)} ${n(my + 4 + (j * 44) / 4)} H${n(mx + mw - 4)}"/>`;
      out += `</g>`;
      out += `<path d="M${n(mx - 4)} ${n(my)} L${n(mx + mw / 2)} ${n(my - 12)} L${n(mx + mw + 4)} ${n(my)} Z" fill="var(--c-blue)"/>`;
      out += `<rect x="${n(mx - 3)}" y="${n(my + 52)}" width="${n(mw + 6)}" height="6" rx="2" fill="var(--c-blue3)"/>`;
      out += `<path d="M${n(mx + 6)} ${n(my + 58)} v10 M${n(mx + mw - 6)} ${n(my + 58)} v10 M${n(mx + mw / 2)} ${n(my + 58)} v10" stroke="var(--c-blue3)" stroke-width="3"/>`;
      out += `<g class="lamp-glow"><circle cx="${n(mx + mw / 2)}" cy="${n(my + 30)}" r="30"/></g>`;
    }
    const areaTop = top + 18;
    const areaBot = base - 52;
    const floors = Math.max(1, Math.round((areaBot - areaTop) / 56));
    const cols = Math.max(1, Math.floor((w - 24) / 38));
    for (let f = 0; f < floors; f += 1) {
      const fh = (areaBot - areaTop) / floors;
      const wy = areaTop + f * fh + fh * 0.18;
      const wh = fh * 0.52;
      for (let c = 0; c < cols; c += 1) {
        const cell = (w - 24) / cols;
        const ww = Math.min(22, cell - 16);
        const wx = x + 12 + c * cell + (cell - ww) / 2;
        if (opts.mash && f === floors - 1 && c === 0) continue;
        out += `<rect x="${n(wx - 3.4)}" y="${n(wy - 3.4)}" width="${n(ww + 6.8)}" height="${n(wh + 6.8)}" rx="2" fill="var(--c-blue)"/>`;
        out += `<path d="M${n(wx)} ${n(wy + wh)} V${n(wy + ww * 0.42)} Q ${n(wx + ww / 2)} ${n(wy - ww * 0.2)} ${n(wx + ww)} ${n(wy + ww * 0.42)} V${n(wy + wh)} Z" fill="var(--c-light)"/>`;
        out += `<path class="win-lit" d="M${n(wx)} ${n(wy + wh)} V${n(wy + ww * 0.42)} Q ${n(wx + ww / 2)} ${n(wy - ww * 0.2)} ${n(wx + ww)} ${n(wy + ww * 0.42)} V${n(wy + wh)} Z"/>`;
        out += `<path d="M${n(wx + ww / 2)} ${n(wy + 2)} V${n(wy + wh)} M${n(wx)} ${n(wy + wh * 0.55)} H${n(wx + ww)}" stroke="var(--c-blue)" stroke-width="1.8" opacity=".8"/>`;
      }
    }
    const doorW = Math.min(34, w * 0.26);
    const doorX = x + w * (opts.door ?? 0.5) - doorW / 2;
    out += `<path d="M${n(doorX - 4)} ${base} V${n(base - 42)} Q ${n(doorX + doorW / 2)} ${n(base - 62)} ${n(doorX + doorW + 4)} ${n(base - 42)} V${base} Z" fill="var(--c-stone2)"/>`;
    out += `<path d="M${n(doorX)} ${base} V${n(base - 40)} Q ${n(doorX + doorW / 2)} ${n(base - 56)} ${n(doorX + doorW)} ${n(base - 40)} V${base} Z" fill="${opts.doorFill || "var(--c-blue)"}"/>`;
    out += `<path d="M${n(doorX + doorW / 2)} ${n(base - 52)} V${base}" stroke="var(--c-blue3)" stroke-width="2.6"/>`;
    out += `<g fill="var(--c-gold)"><circle cx="${n(doorX + doorW / 2 - 6)}" cy="${n(base - 36)}" r="2"/><circle cx="${n(doorX + doorW / 2 - 6)}" cy="${n(base - 24)}" r="2"/><circle cx="${n(doorX + doorW / 2 - 6)}" cy="${n(base - 12)}" r="2"/></g>`;
    out += `<path d="M${n(doorX - 2)} ${n(base - 2)} H${n(doorX + doorW + 6)} V${base + 2} H${n(doorX - 6)} Z" fill="var(--c-stone)"/>`;
    out += `<path d="M${n(doorX - 6)} ${base + 2} H${n(doorX + doorW + 10)} V${base + 5} H${n(doorX - 10)} Z" fill="var(--c-stone2)" opacity=".7"/>`;
    if (opts.dome) {
      const dx = x + w * (opts.domeX ?? 0.72);
      out += `<rect x="${n(dx - 24)}" y="${n(top - 18)}" width="48" height="12" rx="2" fill="var(--c-white)"/>`;
      out += `<path d="M${n(dx - 22)} ${n(top - 18)} C ${n(dx - 22)} ${n(top - 40)} ${n(dx - 10)} ${n(top - 52)} ${n(dx)} ${n(top - 62)} C ${n(dx + 10)} ${n(top - 52)} ${n(dx + 22)} ${n(top - 40)} ${n(dx + 22)} ${n(top - 18)} Z" fill="var(--c-white)"/>`;
      out += `<path d="M${n(dx - 22)} ${n(top - 18)} C ${n(dx - 22)} ${n(top - 40)} ${n(dx - 10)} ${n(top - 52)} ${n(dx)} ${n(top - 62)} C ${n(dx + 10)} ${n(top - 52)} ${n(dx + 22)} ${n(top - 40)} ${n(dx + 22)} ${n(top - 18)} Z" fill="none" stroke="var(--c-stone2)" stroke-width="2" opacity=".55"/>`;
      out += `<path d="M${n(dx - 22)} ${n(top - 18)} H${n(dx + 22)}" stroke="var(--c-blue)" stroke-width="3"/>`;
      out += `<path d="M${n(dx)} ${n(top - 62)} V${n(top - 76)}" stroke="var(--c-gold)" stroke-width="2.4"/><circle cx="${n(dx)}" cy="${n(top - 78)}" r="3.4" fill="var(--c-gold)"/>`;
    }
    if (opts.terrace) {
      for (let tx = x + 2; tx < x + w - 2; tx += 14) out += `<path d="M${n(tx)} ${n(top - 7)} v-15" stroke="var(--c-blue)" stroke-width="2.6"/>`;
      out += `<path d="M${n(x - 4)} ${n(top - 22)} H${n(x + w + 4)}" stroke="var(--c-blue)" stroke-width="3"/>`;
      out += `<g fill="var(--c-green)"><ellipse cx="${n(x + w * 0.16)}" cy="${n(top - 12)}" rx="11" ry="6"/><ellipse cx="${n(x + w * 0.88)}" cy="${n(top - 11)}" rx="9" ry="5"/></g>`;
      out += `<g fill="var(--c-accent)"><circle cx="${n(x + w * 0.12)}" cy="${n(top - 15)}" r="3"/><circle cx="${n(x + w * 0.2)}" cy="${n(top - 15)}" r="3"/><circle cx="${n(x + w * 0.86)}" cy="${n(top - 14)}" r="2.6"/></g>`;
    }
    return out;
  };
  const pot = (x, y, s, flower) => `
    <g transform="translate(${x} ${y}) scale(${s})">
      <ellipse cx="0" cy="1" rx="12" ry="3" fill="var(--c-dark)" opacity=".2"/>
      <path d="M-11 0 L-8 -18 H8 L11 0 Z" fill="var(--c-blue)"/>
      <rect x="-12" y="-22" width="24" height="5" rx="2" fill="var(--c-blue2)"/>
      <g fill="var(--c-green)"><ellipse cx="-8" cy="-30" rx="10" ry="8"/><ellipse cx="8" cy="-32" rx="10" ry="9"/><ellipse cx="0" cy="-42" rx="11" ry="9"/></g>
      <g fill="${flower}"><circle cx="-10" cy="-36" r="4"/><circle cx="4" cy="-44" r="4.4"/><circle cx="12" cy="-32" r="3.8"/><circle cx="-2" cy="-28" r="3.6"/></g>
    </g>`;
  const bistroTable = (x, y, s) => `
    <g transform="translate(${x} ${y}) scale(${s})">
      <ellipse cx="0" cy="1" rx="30" ry="4" fill="var(--c-dark)" opacity=".2"/>
      <path d="M-3 -26 V0 M3 -26 V0 M-12 -4 H12" stroke="var(--c-blue3)" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="0" cy="-28" rx="24" ry="7" fill="var(--c-light)"/>
      <ellipse cx="0" cy="-28" rx="20" ry="5.4" fill="var(--c-blue2)"/>
      <rect x="-4" y="-38" width="8" height="8" rx="2" fill="var(--c-light)"/>
      <g fill="none" stroke="var(--c-blue3)" stroke-width="3" stroke-linecap="round"><path d="M-36 -4 L-32 -22 H-20 L-16 -4 M-28 -24 V-2 M-21 -24 V-2 M-28 -22 H-21"/><path d="M36 -4 L32 -22 H20 L16 -4 M28 -24 V-2 M21 -24 V-2 M28 -22 H21"/></g>
      <path d="M-33 -22 H-19 M33 -22 H19" stroke="var(--c-blue2)" stroke-width="5" stroke-linecap="round"/>
    </g>`;
  const parasol = (x, y, s, colA, colB) => `
    <g transform="translate(${x} ${y}) scale(${s})">
      <rect x="-2" y="-70" width="4" height="70" fill="var(--c-wood)"/>
      <path d="M-52 -66 Q 0 -94 52 -66 Q 26 -58 0 -66 Q -26 -58 -52 -66 Z" fill="${colA}"/>
      <path d="M-18 -68 Q 0 -94 18 -68 Q 0 -60 -18 -68 Z" fill="${colB}"/>
      <path d="M-52 -66 Q -26 -90 0 -86 Q 26 -90 52 -66" fill="none" stroke="${colB}" stroke-width="2.6"/>
      <path d="M-34 -80 L-40 -66 M0 -87 V-66 M34 -80 L40 -66" stroke="${colB}" stroke-width="2.2" opacity=".6"/>
      <path d="M-52 -66 l-3 7 M-26 -63 l-2 7 M0 -66 l0 7 M26 -63 l2 7 M52 -66 l3 7" stroke="${colA}" stroke-width="3" stroke-linecap="round"/>
    </g>`;
  const yacht = (x, y, s, flip, stripe, dur) => `
    <g transform="translate(${x} ${y}) scale(${s * (flip ? -1 : 1)} ${s})">
      <g class="city-bob" style="--bob-dur:${dur}s">
        <ellipse cx="0" cy="14" rx="116" ry="8" fill="var(--c-water2)" opacity=".45"/>
        <path d="M-108 -8 L128 -12 L108 12 H-94 Z" fill="var(--c-white)"/>
        <path d="M-108 -8 L128 -12 L124 -3 L-108 0 Z" fill="${stripe}"/>
        <path d="M-98 6 H114 L108 12 H-94 Z" fill="var(--c-stone2)" opacity=".45"/>
        <path d="M-64 -12 L-58 -34 H24 L44 -12 Z" fill="var(--c-mid)"/>
        <path d="M-64 -12 L-58 -34 H-44 L-50 -12 Z" fill="var(--c-light)"/>
        <path d="M-50 -30 H16 L30 -14 H-54 Z" fill="var(--c-blue3)" opacity=".85"/>
        <path d="M-46 -27 H12 L22 -17 H-49 Z" class="win-glass"/>
        <path d="M-46 -27 H12 L22 -17 H-49 Z" class="win-lit"/>
        <g stroke="var(--c-blue3)" stroke-width="2.4"><path d="M-26 -30 V-14 M-6 -30 V-14 M14 -30 V-14"/></g>
        <path d="M30 -12 L44 -26 H70 L80 -12 Z" fill="var(--c-white)"/>
        <path d="M34 -14 L46 -24 H68 L76 -14 Z" fill="var(--c-blue3)" opacity=".55"/>
        <path d="M-20 -32 V-120" stroke="var(--c-stone2)" stroke-width="4"/>
        <path d="M-16 -110 H62" stroke="var(--c-stone2)" stroke-width="4" stroke-linecap="round"/>
        <path d="M-12 -100 C 14 -96 38 -96 58 -100 L56 -84 C 36 -82 12 -82 -10 -86 Z" fill="var(--c-blue)"/>
        <path d="M-20 -120 L-96 -10 M-20 -120 L90 -10 M-16 -110 L-84 -14" fill="none" stroke="var(--c-dark)" stroke-width="1.6" opacity=".35"/>
        <path d="M-20 -120 V-134" stroke="var(--c-stone2)" stroke-width="3"/>
        <path d="M-18 -134 L10 -128 L-18 -122 Z" fill="var(--c-red)"/>
        <circle cx="48" cy="-24" r="9" fill="none" stroke="var(--c-stone2)" stroke-width="3"/>
        <path d="M40 -30 Q 48 -42 56 -30" fill="var(--c-stone2)"/>
        <path d="M-40 -12 V6 M-16 -12 V6 M30 -12 V6" stroke="var(--c-stone2)" stroke-width="3" opacity=".8"/>
        <ellipse cx="-52" cy="-2" rx="5" ry="8" fill="var(--c-accent2)"/><ellipse cx="-42" cy="-2" rx="5" ry="8" fill="var(--c-accent2)"/>
        <path d="M-112 4 q 22 -6 44 0" fill="none" stroke="var(--c-light)" stroke-width="3" opacity=".6"/>
        <path d="M-96 -10 q -12 8 -18 22" fill="none" stroke="var(--c-stone2)" stroke-width="2"/>
      </g>
    </g>`;
  const blueBoat = (x, y, s, flip, dur) => `
    <g transform="translate(${x} ${y}) scale(${s * (flip ? -1 : 1)} ${s})">
      <g class="city-bob" style="--bob-dur:${dur}s">
        <ellipse cx="0" cy="10" rx="76" ry="6" fill="var(--c-water2)" opacity=".4"/>
        <path d="M-72 -6 C -66 10 66 10 76 -6 L64 -12 H-62 Z" fill="var(--c-blue)"/>
        <path d="M-72 -6 C -66 10 66 10 76 -6 L72 -2 C 60 10 -58 10 -68 -2 Z" fill="var(--c-blue3)" opacity=".5"/>
        <path d="M-64 -12 H66 L60 -20 H-58 Z" fill="var(--c-white)"/>
        <path d="M-52 -20 H54 L50 -28 H-48 Z" fill="var(--c-white)"/>
        <path d="M-48 -28 H50" stroke="var(--c-blue2)" stroke-width="4"/>
        <path d="M-30 -20 V-8 M0 -20 V-8 M30 -20 V-8" stroke="var(--c-blue3)" stroke-width="3" opacity=".6"/>
        <path d="M-56 -14 L-92 -28 M52 -14 L90 -30" stroke="var(--c-wood)" stroke-width="3.4" stroke-linecap="round"/>
        <ellipse cx="-96" cy="-27" rx="7" ry="4" fill="var(--c-wood)"/><ellipse cx="94" cy="-29" rx="7" ry="4" fill="var(--c-wood)"/>
        <path d="M-50 -8 L-50 -40" stroke="var(--c-wood)" stroke-width="3"/>
        <path d="M-48 -40 L-22 -32 L-48 -26 Z" fill="var(--c-red)"/>
        <path d="M64 -8 V-34" stroke="var(--c-dark)" stroke-width="3"/>
        <path d="M66 -34 L84 -30 L66 -24 Z" fill="var(--c-accent2)"/>
        <path d="M-70 -8 q 12 -4 24 0" fill="none" stroke="var(--c-light)" stroke-width="2.6" opacity=".7"/>
      </g>
    </g>`;
  let farTown = "";
  let ftx = -30;
  let fti = 0;
  while (ftx < 860) {
    const w = 40 + random() * 44;
    const base = 720 + Math.round((ftx / 860) * 26);
    const h = 30 + random() * 34;
    const top = base - h;
    farTown += `<rect x="${n(ftx)}" y="${n(top)}" width="${n(w)}" height="${n(h)}" fill="${["var(--c-mid)", "var(--c-far2)", "var(--c-mid2)"][fti % 3]}"/>`;
    farTown += `<rect x="${n(ftx - 2)}" y="${n(top - 4)}" width="${n(w + 4)}" height="5" fill="var(--c-white)" opacity=".85"/>`;
    farTown += `<rect x="${n(ftx - 2)}" y="${n(top - 4)}" width="${n(w + 4)}" height="2" fill="var(--c-blue)" opacity=".7"/>`;
    if (fti % 2 === 0) farTown += `<rect x="${n(ftx + 8)}" y="${n(top + 9)}" width="6" height="9" fill="var(--c-blue)" opacity=".75"/><rect x="${n(ftx + w - 15)}" y="${n(top + 9)}" width="6" height="9" fill="var(--c-blue)" opacity=".75"/>`;
    if (fti % 3 === 1) farTown += `<path d="M${n(ftx + w * 0.3)} ${n(top - 4)} v-26" stroke="var(--c-white)" stroke-width="5"/><path d="M${n(ftx + w * 0.3 - 7)} ${n(top - 30)} L${n(ftx + w * 0.3)} ${n(top - 42)} L${n(ftx + w * 0.3 + 7)} ${n(top - 30)} Z" fill="var(--c-tile)"/>`;
    ftx += w + 4;
    fti += 1;
  }
  let tnCobbles = "";
  for (let i = 0; i < 72; i += 1) tnCobbles += `<ellipse cx="${n(-20 + random() * 1640)}" cy="${n(753 + random() * 26)}" rx="${n(8 + random() * 8)}" ry="${n(1.8 + random() * 1.6)}" fill="var(--c-ground2)" opacity="${n(0.25 + random() * 0.25)}"/>`;
  let tnWavesLight = "";
  let tnWavesDark = "";
  for (let i = 0; i < 26; i += 1) {
    const wx = -30 + random() * 1600;
    const wy = 812 + random() * 82;
    const wl = 26 + random() * 46;
    tnWavesLight += `<path d="M${n(wx)} ${n(wy)} q ${n(wl * 0.25)} -6 ${n(wl * 0.5)} 0 t ${n(wl * 0.5)} 0" opacity="${n(0.22 + random() * 0.26)}"/>`;
    if (i % 2 === 0) tnWavesDark += `<path d="M${n(wx + 26)} ${n(wy + 9)} q ${n(wl * 0.25)} -5 ${n(wl * 0.5)} 0 t ${n(wl * 0.5)} 0" opacity=".45"/>`;
  }
  tnBuild.push(`<g id="l-city-back">
    ${hill([[-40, 590], [160, 556], [340, 540], [520, 556], [680, 598], [840, 656]], 760, "var(--c-far2)")}
    ${hill([[-40, 652], [150, 628], [330, 616], [510, 630], [680, 664], [820, 702]], 760, "var(--c-hill)", { opacity: 0.5 })}
    ${hill([[860, 718], [1010, 704], [1180, 694], [1360, 700], [1500, 688], [1640, 694]], 762, "var(--c-far)", { opacity: 0.85 })}
    <g fill="var(--c-hill2)" opacity=".45"><ellipse cx="120" cy="628" rx="44" ry="12"/><ellipse cx="220" cy="614" rx="36" ry="10"/><ellipse cx="470" cy="600" rx="40" ry="10"/></g>
    ${hill([[980, 722], [1080, 702], [1180, 682], [1270, 674], [1340, 690], [1404, 722]], 760, "var(--c-far2)", { opacity: 0.9 })}
    <g fill="none" stroke="var(--c-dark)" stroke-width="2.4" stroke-linecap="round" opacity=".4">${gull(300, 340, 0.9)}${gull(360, 310, 0.7)}${gull(980, 360, 0.8)}${gull(1120, 330, 0.95)}${gull(1420, 320, 0.75)}${gull(1520, 360, 0.6)}${gull(720, 380, 0.62)}${gull(660, 340, 0.5)}</g>
  </g>`);
  tnBuild.push(`<g id="l-city-far">
    <rect x="840" y="706" width="800" height="54" fill="var(--c-far2)" opacity=".92"/>
    <path d="M840 707 H1640" stroke="var(--c-light)" stroke-width="2.4" opacity=".5"/>
    <g stroke="var(--c-light)" stroke-width="2.2" stroke-linecap="round" opacity=".35">
      <path d="M900 724 H960 M1040 736 H1110 M1190 722 H1260 M1370 738 H1440 M1510 726 H1580"/>
    </g>
    <g fill="var(--c-light)" opacity=".85">
      <path d="M978 722 l16 -26 l5 26 Z"/><path d="M1094 734 l12 -18 l4 18 Z"/><path d="M1548 726 l14 -22 l5 22 Z"/>
    </g>
    ${farTown}
    <g>
      ${hill([[1060, 752], [1130, 716], [1210, 696], [1290, 692], [1350, 712], [1400, 752]], 752, "var(--c-far)")}
      <rect x="1214" y="656" width="60" height="42" fill="var(--c-far2)"/>
      <rect x="1214" y="656" width="14" height="42" fill="var(--c-light)" opacity=".5"/>
      <path d="M1210 656 h12 v-8 h8 v8 h10 v-8 h8 v8 h10 v-8 h8 v8 h12 v6 h-68 Z" fill="var(--c-far2)"/>
      <rect x="1204" y="634" width="14" height="64" fill="var(--c-mid)"/><path d="M1201 634 L1211 620 L1221 634 Z" fill="var(--c-far2)"/>
      <rect x="1270" y="634" width="14" height="64" fill="var(--c-mid)"/><path d="M1267 634 L1277 620 L1287 634 Z" fill="var(--c-far2)"/>
      <rect x="1232" y="644" width="26" height="16" fill="var(--c-mid)"/>
      <path d="M1228 644 C 1228 624 1238 614 1245 606 C 1252 614 1262 624 1262 644 Z" fill="var(--c-far2)"/>
      <path d="M1245 606 V596" stroke="var(--c-far2)" stroke-width="2"/>
      <path d="M1226 692 V670 Q 1233 660 1240 670 V692 Z M1250 692 V670 Q 1257 660 1264 670 V692 Z M1211 656 V644 Q 1211 638 1211 638 M1208 646 V640" stroke="var(--c-mid)" stroke-width="3" fill="none" opacity=".7"/>
      <circle cx="1245" cy="660" r="7" fill="var(--c-far)" opacity=".85"/>
      <path d="M1245 648 V640" stroke="var(--c-far2)" stroke-width="2.6"/>
      <path d="M1242 674 V692 Q 1245 684 1248 692 V674 Z" fill="var(--c-mid2)" opacity=".75"/>
      <path d="M1200 696 h92 v4 h-92 Z M1206 700 h80 v4 h-80 Z" fill="var(--c-light)" opacity=".55"/>
      <path d="M1211 638 V650 M1277 638 V650" stroke="var(--c-far2)" stroke-width="4" stroke-linecap="round"/>
      <path d="M1211 638 l-4 -6 M1211 638 l4 -6 M1277 638 l-4 -6 M1277 638 l4 -6" stroke="var(--c-far2)" stroke-width="2.4" stroke-linecap="round"/>
    </g>
    <g>
      <rect x="868" y="706" width="168" height="14" fill="var(--c-far)" opacity=".9"/>
      <g fill="var(--c-far2)"><rect x="882" y="674" width="9" height="34"/><rect x="902" y="674" width="9" height="34"/><rect x="922" y="674" width="9" height="34"/><rect x="878" y="666" width="60" height="8" rx="2"/></g>
      <g fill="var(--c-far)" opacity=".75"><path d="M875 666 h10 v-5 h-10 Z M896 666 h10 v-5 h-10 Z M917 666 h10 v-5 h-10 Z"/></g>
      <g fill="var(--c-far2)" opacity=".92"><path d="M952 708 V690 Q 968 672 984 690 V708 Z M988 708 V694 Q 1002 680 1016 694 V708 Z"/><rect x="946" y="706" width="84" height="8" rx="2"/><rect x="1020" y="684" width="10" height="26"/></g>
      <g fill="var(--c-far)" opacity=".7"><path d="M1032 710 h56 v-4 h-56 Z"/></g>
    </g>
    <g>
      <rect x="1396" y="722" width="40" height="30" fill="var(--c-mid)"/><rect x="1392" y="718" width="48" height="5" fill="var(--c-white)"/>
      <rect x="1442" y="712" width="46" height="40" fill="var(--c-white)"/><rect x="1438" y="708" width="54" height="5" fill="var(--c-mid2)"/>
      <rect x="1494" y="726" width="38" height="26" fill="var(--c-cream)"/><rect x="1490" y="722" width="46" height="5" fill="var(--c-mid2)"/>
      <rect x="1538" y="716" width="44" height="36" fill="var(--c-mid)"/><rect x="1534" y="712" width="52" height="5" fill="var(--c-white)"/>
      <rect x="1588" y="724" width="44" height="28" fill="var(--c-white)"/><rect x="1584" y="720" width="52" height="5" fill="var(--c-mid2)"/>
      <g fill="var(--c-blue)" opacity=".75"><rect x="1408" y="730" width="6" height="9"/><rect x="1456" y="722" width="6" height="10"/><rect x="1472" y="722" width="6" height="10"/><rect x="1506" y="734" width="6" height="9"/><rect x="1552" y="726" width="6" height="10"/><rect x="1602" y="732" width="6" height="9"/></g>
      <path d="M1424 722 v-18 M1470 712 v-22 M1556 716 v-20 M1610 724 v-16" stroke="var(--c-blue2)" stroke-width="2.6" opacity=".7"/>
    </g>
  </g>`);
  let cafeAwning = "";
  for (let i = 0; i < 13; i += 1) {
    const ax = 546 + i * 12;
    cafeAwning += `<path d="M${ax} 712 L${ax + 3} 694 H${ax + 15} L${ax + 12} 712 Z" fill="${i % 2 === 0 ? "var(--c-blue)" : "var(--c-light)"}"/>`;
  }
  tnBuild.push(`<g id="l-city-mid">
    <ellipse class="lamp-glow" cx="628" cy="692" rx="180" ry="110"/>
    <ellipse class="lamp-glow" cx="880" cy="620" rx="170" ry="150"/>
    ${sbHouse(-20, 612, 150, 140, "var(--c-white)", { mash: true, terrace: true, door: 0.36 })}
    ${sbHouse(134, 636, 120, 116, "var(--c-mid)", { door: 0.5, terrace: true })}
    <g>
      <path d="M210 752 h40 v-8 h-8 v-8 h-8 v-8 h-8 v-8 h-8 v-8 h-8 Z" fill="var(--c-blue2)" opacity=".85"/>
      <path d="M242 752 v-40 h8 v40 Z" fill="var(--c-light)" opacity=".45"/>
      <path d="M206 752 V696 M250 752 V696" stroke="var(--c-blue3)" stroke-width="4"/>
      <path d="M206 712 H250 M206 726 H250 M206 740 H250" stroke="var(--c-blue3)" stroke-width="3"/>
      <path d="M206 694 L228 680 L250 694" fill="none" stroke="var(--c-blue3)" stroke-width="4" stroke-linecap="round"/>
      <g fill="var(--c-green)"><ellipse cx="254" cy="690" rx="11" ry="7"/></g><g fill="var(--c-accent)"><circle cx="250" cy="687" r="3"/><circle cx="259" cy="686" r="3"/><circle cx="254" cy="683" r="2.6"/></g>
      <g fill="var(--c-blue)"><circle cx="206" cy="694" r="4"/><circle cx="250" cy="694" r="4"/></g>
      ${pot(160, 710, 0.5, "var(--c-accent)")}${pot(182, 710, 0.44, "var(--c-accent2)")}
      ${pot(290, 630, 0.5, "var(--c-accent2)")}${pot(378, 630, 0.46, "var(--c-accent)")}
    </g>
    ${sbHouse(258, 592, 142, 160, "var(--c-white)", { dome: true, domeX: 0.76, door: 0.3 })}
    ${sbHouse(404, 626, 132, 126, "var(--c-cream)", { terrace: true, mash: true, door: 0.58 })}
    <g>
      <rect x="540" y="640" width="170" height="112" fill="var(--c-white)"/>
      <rect x="684" y="640" width="26" height="112" fill="var(--c-stone2)" opacity=".22"/>
      <rect x="536" y="633" width="178" height="8" rx="1.5" fill="var(--c-white)"/>
      <rect x="536" y="633" width="178" height="2.6" fill="var(--c-blue)"/>
      <rect x="536" y="641" width="178" height="2.6" fill="var(--c-stone2)" opacity=".55"/>
      <g>
        <rect x="556" y="650" width="24" height="26" rx="2" fill="var(--c-blue)"/><path d="M559 676 V660 Q 568 648 577 660 V676 Z" fill="var(--c-light)"/><path class="win-lit" d="M559 676 V660 Q 568 648 577 660 V676 Z"/><path d="M568 650 V676" stroke="var(--c-blue)" stroke-width="2"/>
        <rect x="600" y="650" width="24" height="26" rx="2" fill="var(--c-blue)"/><path d="M603 676 V660 Q 612 648 621 660 V676 Z" fill="var(--c-light)"/><path class="win-lit" d="M603 676 V660 Q 612 648 621 660 V676 Z"/><path d="M612 650 V676" stroke="var(--c-blue)" stroke-width="2"/>
        <rect x="644" y="650" width="24" height="26" rx="2" fill="var(--c-blue)"/><path d="M647 676 V660 Q 656 648 665 660 V676 Z" fill="var(--c-light)"/><path class="win-lit" d="M647 676 V660 Q 656 648 665 660 V676 Z"/><path d="M656 650 V676" stroke="var(--c-blue)" stroke-width="2"/>
      </g>
      <rect x="546" y="680" width="140" height="4" rx="2" fill="var(--c-blue)"/>
      <path d="M548 684 v9 M560 684 v9 M572 684 v9 M584 684 v9 M596 684 v9 M608 684 v9 M620 684 v9 M632 684 v9 M644 684 v9 M656 684 v9 M668 684 v9 M678 684 v9" stroke="var(--c-blue3)" stroke-width="2.4"/>
      ${cafeAwning}
      <path d="M546 712 H702" stroke="var(--c-blue3)" stroke-width="3" opacity=".6"/>
      <path d="M598 752 V728 Q 620 706 642 728 V752 Z" fill="var(--c-blue)"/>
      <path d="M603 752 V730 Q 620 712 637 730 V752 Z" fill="var(--c-arch)"/>
      <path class="win-lit" d="M606 752 V732 Q 620 718 634 732 V752 Z"/>
      <rect x="656" y="722" width="34" height="26" rx="2" fill="var(--c-blue)"/><rect x="659" y="725" width="28" height="20" class="win-glass"/><rect x="659" y="725" width="28" height="20" class="win-lit"/>
      <path d="M690 668 H710" stroke="var(--c-blue3)" stroke-width="3"/>
      <path d="M698 668 V676" stroke="var(--c-blue3)" stroke-width="2.4"/>
      <rect x="688" y="676" width="22" height="18" rx="2" fill="var(--c-blue3)"/>
      <path d="M693 682 H705 V688 Q 705 691 699 691 Q 693 691 693 688 Z" fill="var(--c-gold)"/><path d="M705 683 q 4 1 0 5" fill="none" stroke="var(--c-gold)" stroke-width="1.8"/>
      <g class="lamp-glow"><circle cx="560" cy="700" r="22"/><circle cx="700" cy="704" r="22"/></g>
      <g class="lamp"><circle cx="560" cy="700" r="4.4"/><circle cx="700" cy="704" r="4.4"/></g>
      <path d="M544 728 Q 620 748 704 728" fill="none" stroke="var(--c-blue3)" stroke-width="2.4"/>
      ${[0, 1, 2, 3, 4].map((i) => { const t = (i + 0.5) / 5; const lx = n(544 + t * 160); const ly = n(728 + Math.sin(Math.PI * t) * 12); return `<g class="lamp-glow"><circle cx="${lx}" cy="${n(ly + 10)}" r="16"/></g><g class="lamp"><rect x="${n(lx - 4)}" y="${n(ly + 3)}" width="8" height="12" rx="3"/></g><path d="M${lx} ${n(ly)} v3" stroke="var(--c-blue3)" stroke-width="2"/>`; }).join("")}
    </g>
    ${sbHouse(714, 654, 84, 98, "var(--c-white)", { door: 0.5, mash: true })}
    <g>
      <rect x="802" y="664" width="142" height="88" fill="var(--c-white)"/>
      <rect x="920" y="664" width="24" height="88" fill="var(--c-stone2)" opacity=".25"/>
      <rect x="798" y="658" width="150" height="7" rx="1.5" fill="var(--c-white)"/>
      <rect x="798" y="658" width="150" height="2.6" fill="var(--c-blue)"/>
      <rect x="802" y="668" width="142" height="2.6" fill="var(--c-light)"/>
      <path d="M812 706 V688 Q 820 674 828 688 V706 Z" fill="var(--c-blue)"/><path class="win-lit" d="M814 704 V690 Q 820 680 826 690 V704 Z"/>
      <path d="M856 706 V688 Q 864 674 872 688 V706 Z" fill="var(--c-blue)"/><path class="win-lit" d="M858 704 V690 Q 864 680 870 690 V704 Z"/>
      <path d="M828 752 V730 Q 838 712 848 730 V752 Z" fill="var(--c-blue)"/><path class="win-lit" d="M832 752 V732 Q 838 720 844 732 V752 Z"/>
      <rect x="890" y="712" width="28" height="40" fill="var(--c-white)"/>
      <rect x="886" y="706" width="36" height="7" rx="1.5" fill="var(--c-white)"/><rect x="886" y="706" width="36" height="2.6" fill="var(--c-blue)"/>
      <path d="M893 752 V732 Q 904 718 915 732 V752 Z" fill="var(--c-blue)"/>
      <rect x="812" y="650" width="50" height="10" rx="2" fill="var(--c-white)"/><rect x="812" y="650" width="50" height="3" fill="var(--c-blue)"/>
      <path d="M816 650 C 816 628 828 616 837 606 C 846 616 858 628 858 650 Z" fill="var(--c-white)"/>
      <path d="M816 650 C 816 628 828 616 837 606 C 846 616 858 628 858 650 Z" fill="none" stroke="var(--c-stone2)" stroke-width="2.4" opacity=".55"/>
      <path d="M820 644 C 822 626 830 616 836 610" fill="none" stroke="var(--c-light)" stroke-width="3" opacity=".6"/>
      <path d="M812 644 H862" stroke="var(--c-blue)" stroke-width="3"/>
      <path d="M837 606 V590" stroke="var(--c-gold)" stroke-width="2.6"/><circle cx="837" cy="587" r="4" fill="var(--c-gold)"/>
      <g>
        <rect x="868" y="700" width="64" height="52" fill="var(--c-white)"/>
        <rect x="868" y="700" width="64" height="4" fill="var(--c-light)"/>
        <rect x="870" y="330" width="56" height="422" fill="var(--c-white)"/>
        <rect x="874" y="330" width="10" height="422" fill="var(--c-light)"/>
        <rect x="912" y="330" width="14" height="422" fill="var(--c-stone2)" opacity=".45"/>
        <rect x="870" y="340" width="56" height="8" fill="var(--c-blue)"/>
        <rect x="864" y="452" width="64" height="9" fill="var(--c-stone2)"/>
        <rect x="864" y="600" width="64" height="8" fill="var(--c-stone2)"/>
        <rect x="870" y="660" width="56" height="8" fill="var(--c-blue)" opacity=".7"/>
        <path d="M886 508 V476 Q 898 458 910 476 V508 Z" fill="var(--c-blue)"/><path class="win-lit" d="M888 506 V478 Q 898 464 908 478 V506 Z"/>
        <path d="M888 628 V604 Q 898 590 908 604 V628 Z" fill="var(--c-blue)"/><path class="win-lit" d="M890 626 V606 Q 898 596 906 606 V626 Z"/>
        <rect x="858" y="420" width="76" height="10" rx="3" fill="var(--c-white)"/>
        <rect x="858" y="420" width="76" height="3" fill="var(--c-blue)"/>
        <path d="M860 430 v16 M870 430 v16 M880 430 v16 M890 430 v16 M900 430 v16 M910 430 v16 M920 430 v16 M930 430 v16" stroke="var(--c-blue3)" stroke-width="2.6"/>
        <rect x="858" y="444" width="76" height="3" fill="var(--c-blue3)"/>
        <rect x="874" y="302" width="48" height="32" fill="var(--c-white)"/>
        <g fill="var(--c-blue)"><path d="M880 334 V316 Q 886 304 892 316 V334 Z M900 334 V316 Q 906 304 912 316 V334 Z"/></g>
        <g class="lights-layer"><path d="M880 334 V316 Q 886 304 892 316 V334 Z M900 334 V316 Q 906 304 912 316 V334 Z" fill="var(--c-accent2)" fill-opacity=".7"/></g>
        <rect x="866" y="296" width="64" height="8" rx="2" fill="var(--c-white)"/>
        <path d="M868 296 C 872 278 888 266 898 252 C 908 266 924 278 928 296 Z" fill="var(--c-tile)"/>
        <path d="M876 294 C 880 280 890 270 896 260" fill="none" stroke="var(--c-light)" stroke-width="2.6" opacity=".4"/>
        <path d="M898 252 C 906 268 918 280 924 294" fill="none" stroke="var(--c-tile2)" stroke-width="4" opacity=".6"/>
        <path d="M898 252 V234" stroke="var(--c-gold)" stroke-width="2.8"/>
        <circle cx="898" cy="232" r="4.6" fill="var(--c-gold)"/>
        <path d="M892 226 Q 898 214 904 226" fill="none" stroke="var(--c-gold)" stroke-width="2.4"/>
        <ellipse class="lamp-glow" cx="898" cy="426" rx="54" ry="54"/>
        <g class="lamp"><circle cx="898" cy="428" r="5"/></g>
      </g>
    </g>
    <g>
      <rect x="944" y="706" width="66" height="46" fill="var(--c-white)"/>
      <rect x="940" y="700" width="74" height="8" rx="1.5" fill="var(--c-white)"/>
      <rect x="940" y="700" width="74" height="2.6" fill="var(--c-blue)"/>
      <path d="M958 752 V728 Q 970 710 982 728 V752 Z" fill="var(--c-blue)"/>
      <path d="M963 752 V730 Q 970 718 977 730 V752 Z" fill="var(--c-blue3)"/>
      <g fill="var(--c-gold)"><circle cx="967" cy="736" r="1.8"/><circle cx="973" cy="736" r="1.8"/></g>
    </g>
    ${bougain(250, 634, 0.95, false)}${bougain(528, 664, 0.82, true)}${bougain(792, 674, 0.76, false)}${bougain(1006, 716, 0.9, false)}${bougain(60, 632, 0.72, true)}${bougain(934, 706, 0.78, true)}
    ${palm(28, 754, 0.6)}${palm(474, 754, 0.54, { flip: true })}${palm(1012, 754, 0.6, { flip: true })}
  </g>`);
  tnBuild.push(`<g id="l-city-near">
    <rect x="-40" y="750" width="1680" height="34" fill="var(--c-ground)"/>
    <rect x="-40" y="750" width="1680" height="3" fill="var(--c-light)" opacity=".5"/>
    <g>${tnCobbles}</g>
    <rect x="-40" y="780" width="1680" height="5" fill="var(--c-stone2)" opacity=".55"/>
    ${puddles([[250, 770, 34, 3.4], [800, 772, 28, 3], [1390, 770, 36, 3.6]])}
    ${parasol(576, 778, 1, "var(--c-blue)", "var(--c-light)")}
    ${parasol(676, 778, 0.96, "var(--c-blue2)", "var(--c-light)")}
    ${bistroTable(576, 779, 0.9)}${bistroTable(676, 779, 0.9)}${bistroTable(626, 780, 0.8)}
    ${person(544, 779, 0.68, "var(--c-white)")}${person(606, 779, 0.62, "var(--c-blue)")}${person(650, 779, 0.66, "var(--c-accent3)")}${person(708, 779, 0.6, "var(--c-blue2)")}
    ${pot(180, 779, 0.9, "var(--c-accent)")}${pot(360, 779, 0.86, "var(--c-accent2)")}${pot(486, 779, 0.9, "var(--c-accent)")}${pot(752, 779, 0.84, "var(--c-accent2)")}${pot(1010, 779, 0.9, "var(--c-accent)")}${pot(1500, 779, 0.86, "var(--c-accent2)")}${pot(1626, 779, 0.92, "var(--c-accent)")}
    ${lampPost(92, 778, 0.8, { side: 1 })}${lampPost(420, 778, 0.76, { side: -1 })}${lampPost(760, 778, 0.78, { side: 1 })}${lampPost(1080, 778, 0.76, { side: -1 })}${lampPost(1396, 778, 0.8, { side: 1 })}${lampPost(1572, 778, 0.74, { side: -1 })}
    ${palm(44, 778, 0.62)}${palm(454, 778, 0.58, { flip: true })}${palm(1000, 778, 0.56)}${palm(1638, 778, 0.64, { flip: true })}
    ${person(118, 779, 0.7, "var(--c-blue)")}${person(158, 779, 0.6, "var(--c-white)")}${person(250, 779, 0.68, "var(--c-red)")}${person(300, 779, 0.6, "var(--c-blue2)")}${person(478, 779, 0.66, "var(--c-accent2)")}${person(742, 779, 0.62, "var(--c-blue)")}${person(976, 779, 0.68, "var(--c-white)")}${person(1040, 779, 0.6, "var(--c-blue2)")}${person(1230, 779, 0.64, "var(--c-red)")}${person(1462, 779, 0.66, "var(--c-accent2)")}${person(1524, 779, 0.58, "var(--c-blue)")}
    ${person(1272, 779, 0.8, "var(--c-white)")}${person(1310, 779, 0.66, "var(--c-accent3)")}${person(1338, 779, 0.48, "var(--c-blue)")}${person(866, 779, 0.72, "var(--c-blue2)")}${person(928, 779, 0.6, "var(--c-accent2)")}${person(318, 779, 0.44, "var(--c-accent3)")}
    <g transform="translate(1118 779)">
      <path d="M-18 0 L-10 -32 M14 0 L8 -32 M-24 -24 L16 -32" stroke="var(--c-wood)" stroke-width="3.4" stroke-linecap="round"/>
      <rect x="-28" y="-46" width="24" height="20" rx="1.5" fill="var(--c-light)" stroke="var(--c-wood)" stroke-width="2.4"/>
      <path d="M-24 -36 q 6 -8 12 -3 M-22 -29 h14 M-25 -41 q 8 4 18 -2" fill="none" stroke="var(--c-blue)" stroke-width="2"/>
      <ellipse cx="26" cy="-1" rx="12" ry="3" fill="var(--c-dark)" opacity=".22"/>
      <circle cx="26" cy="-46" r="6" fill="var(--c-accent3)"/><path d="M20 -38 C 18 -28 20 -18 21 -12 H25 L26 -26 L27 -12 H31 C 32 -20 33 -30 31 -38 C 28 -41 23 -41 20 -38 Z" fill="var(--c-white)"/>
      <path d="M30 -34 L40 -42" stroke="var(--c-accent3)" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M20 -44 Q 26 -54 32 -44 Z" fill="var(--c-accent2)"/>
    </g>
  </g>`);
  const cat = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="1" rx="16" ry="3" fill="var(--c-dark)" opacity=".18"/><path d="M-14 0 C -18 -10 -10 -18 0 -18 C 12 -18 18 -8 14 0 Z" fill="var(--c-light)"/><path d="M8 -16 C 14 -22 20 -22 26 -18" fill="none" stroke="var(--c-light)" stroke-width="5" stroke-linecap="round"/><circle cx="12" cy="-24" r="8" fill="var(--c-light)"/><path d="M6 -30 l-1 -9 l8 5 Z M16 -30 l4 -8 l3 8 Z" fill="var(--c-accent3)"/><path d="M4 -22 q 4 3 8 0" fill="none" stroke="var(--c-accent3)" stroke-width="4" opacity=".7"/><circle cx="9" cy="-25" r="1.4" fill="var(--c-dark)"/><circle cx="16" cy="-25" r="1.4" fill="var(--c-dark)"/><path d="M12 -21 l-2 2 l4 0 Z" fill="var(--c-accent)"/></g>`;
  tnBuild.push(`<g id="l-city-front">
    <rect x="-40" y="792" width="1680" height="108" fill="var(--c-water)"/>
    <rect x="-40" y="838" width="1680" height="62" fill="var(--c-water2)" opacity=".48"/>
    <rect x="-40" y="780" width="1680" height="14" fill="var(--c-white)"/>
    <rect x="-40" y="778" width="1680" height="4" fill="var(--c-light)"/>
    <rect x="-40" y="778" width="1680" height="2.6" fill="var(--c-blue)"/>
    <rect x="-40" y="786" width="1680" height="2.6" fill="var(--c-stone2)" opacity=".5"/>
    <rect x="-40" y="789" width="1680" height="4" fill="var(--c-stone2)" opacity=".7"/>
    <rect x="-40" y="793" width="1680" height="4" fill="var(--c-green2)" opacity=".45"/>
    <g stroke="var(--c-stone2)" stroke-width="2" opacity=".35"><path d="M-10 783 V789 M70 783 V789 M150 783 V789 M230 783 V789 M310 783 V789 M390 783 V789 M470 783 V789 M550 783 V789 M630 783 V789 M710 783 V789 M790 783 V789 M870 783 V789 M950 783 V789 M1030 783 V789 M1110 783 V789 M1190 783 V789 M1270 783 V789 M1350 783 V789 M1430 783 V789 M1510 783 V789 M1590 783 V789"/></g>
    <g fill="var(--c-blue)" opacity=".85">
      <path d="M40 783 l7 7 l-7 7 l-7 -7 Z"/><path d="M190 783 l7 7 l-7 7 l-7 -7 Z"/><path d="M340 783 l7 7 l-7 7 l-7 -7 Z"/><path d="M490 783 l7 7 l-7 7 l-7 -7 Z"/><path d="M640 783 l7 7 l-7 7 l-7 -7 Z"/><path d="M790 783 l7 7 l-7 7 l-7 -7 Z"/><path d="M940 783 l7 7 l-7 7 l-7 -7 Z"/><path d="M1090 783 l7 7 l-7 7 l-7 -7 Z"/><path d="M1240 783 l7 7 l-7 7 l-7 -7 Z"/><path d="M1390 783 l7 7 l-7 7 l-7 -7 Z"/><path d="M1540 783 l7 7 l-7 7 l-7 -7 Z"/>
    </g>
    <g fill="none" stroke="var(--c-light)" stroke-width="3" stroke-linecap="round">${tnWavesLight}</g>
    <g fill="none" stroke="var(--c-water2)" stroke-width="2.6" stroke-linecap="round">${tnWavesDark}</g>
    <g fill="none" stroke="var(--c-light)" stroke-width="3.4" stroke-linecap="round" opacity=".65">
      <path d="M-20 804 q 26 -6 52 0 t 52 0 t 52 0 t 52 0 t 52 0 t 52 0 t 52 0 t 52 0 t 52 0 t 52 0 t 52 0 t 52 0"/>
      <path d="M640 804 q 26 -6 52 0 t 52 0 t 52 0 t 52 0 t 52 0 t 52 0 t 52 0"/>
      <path d="M1100 804 q 26 -6 52 0 t 52 0 t 52 0 t 52 0 t 52 0 t 52 0 t 52 0 t 52 0 t 52 0 t 52 0"/>
    </g>
    <g fill="var(--c-white)" opacity=".16"><rect x="572" y="795" width="14" height="22" rx="5"/><rect x="742" y="795" width="18" height="20" rx="6"/><rect x="1030" y="795" width="12" height="18" rx="5"/><rect x="1290" y="795" width="16" height="22" rx="6"/><rect x="1452" y="795" width="12" height="18" rx="5"/></g>
    <g fill="none" stroke="var(--c-light)" stroke-width="2.8" stroke-linecap="round" opacity=".6">
      <path d="M-20 808 q 22 -6 44 0 t 44 0 M300 812 q 22 -6 44 0 t 44 0 M840 810 q 22 -6 44 0 t 44 0 M1240 816 q 22 -6 44 0 t 44 0 M1540 812 q 22 -6 44 0 t 44 0"/>
    </g>
    <g>
      <rect x="1010" y="846" width="630" height="9" fill="var(--c-wood)"/>
      <rect x="1010" y="846" width="630" height="3" fill="var(--c-light)" opacity=".4"/>
      <path d="M1034 855 v14 M1112 855 v14 M1190 855 v14 M1268 855 v14 M1346 855 v14 M1424 855 v14 M1502 855 v14 M1580 855 v14" stroke="var(--c-wood)" stroke-width="6"/>
      <g fill="var(--c-accent2)"><rect x="1030" y="840" width="8" height="8" rx="2"/><rect x="1264" y="840" width="8" height="8" rx="2"/><rect x="1420" y="840" width="8" height="8" rx="2"/><rect x="1576" y="840" width="8" height="8" rx="2"/></g>
    </g>
    <g class="water-shimmer" fill="none" stroke="var(--water-shine)" stroke-width="2.6" stroke-linecap="round" opacity=".5">
      <path style="--delay:-1s" d="M560 818 H640"/><path style="--delay:-3.2s" d="M1100 822 H1180"/><path style="--delay:-2.1s" d="M520 850 H600"/><path style="--delay:-4.3s" d="M820 870 H900"/><path style="--delay:-1.6s" d="M1460 818 H1540"/><path style="--delay:-3.8s" d="M1220 892 H1300"/><path style="--delay:-2.7s" d="M690 892 H760"/><path style="--delay:-1.2s" d="M880 826 H950"/><path style="--delay:-4.8s" d="M330 834 H400"/><path style="--delay:-2.4s" d="M1590 878 H1650"/>
    </g>
    <ellipse id="l-lake-reflection" cx="0" cy="850" rx="56" ry="92" fill="url(#l-glow-reflection)"/>
    <g>
      <path d="M-40 900 V840 H 196 V852 H 226 V866 H 252 V900 Z" fill="var(--c-white)"/>
      <path d="M-40 846 H190 V858 H220 V872 H246" fill="none" stroke="var(--c-stone2)" stroke-width="3" opacity=".55"/>
      <path d="M-40 838 H198 M198 850 H228 M228 864 H254" stroke="var(--c-blue)" stroke-width="5" stroke-linecap="round"/>
      <path d="M-40 872 H120 M-40 886 H120" stroke="var(--c-stone2)" stroke-width="2" opacity=".35"/>
      <path d="M124 900 V874 Q 158 854 192 874 V900 Z" fill="var(--c-blue)"/>
      <path d="M130 900 V878 Q 158 862 186 878 V900 Z" fill="var(--c-blue3)"/>
      <path d="M158 870 V900" stroke="var(--c-blue2)" stroke-width="3"/>
      <circle cx="172" cy="888" r="2.6" fill="var(--c-gold)"/>
      ${bougain(-14, 842, 1.05, false)}
      <g fill="none" stroke="var(--c-light)" stroke-width="3.2" stroke-linecap="round" opacity=".7"><path d="M256 874 q 22 8 44 4 M30 878 q 22 8 44 4 M204 892 q 16 6 32 2"/></g>
    </g>
    ${blueBoat(470, 868, 0.95, false, 4.6)}
    ${blueBoat(640, 884, 0.78, true, 5.2)}
    ${sailboat(310, 876, 0.56)}
    ${yacht(1250, 862, 1.02, false, "var(--c-blue)", 5.4)}
    ${yacht(1500, 874, 0.9, true, "var(--c-blue2)", 6.2)}
    ${yacht(1060, 888, 0.64, false, "var(--c-blue3)", 4.4)}
    ${cat(336, 779, 0.95)}
    ${gull(604, 824, 0.65)}${gull(960, 838, 0.55)}
  </g>`);
  return tnBuild.join("");
}

export const AFRICA_SCENES = [
  {
    id: "le-cap",
    label: "Le Cap",
    names: ["le cap", "cape town", "le cap ville"],
    country: "ZA",
    lat: -33.9249,
    lon: 18.4241,
    radius: 26,
    biome: "mediterranean",
    snowSeason: false,
    snowyPeaks: false,
    petals: true,
    leaves: true,
    reflectionX: [900, 1320],
    ripples: [{ x: 1100, y: 846, rx: 280, ry: 20, maxR: 30, flat: 0.3 }],
    palette: {
      far: "#b9c2cc",
      far2: "#d2dae2",
      table: "#7d90a4",
      cliff: "#5d6f86",
      slope: "#6f8f7a",
      rock: "#4e5f74",
      forest: "#3f6b55",
      forest2: "#2f5244",
      cloud: "#f7f9fb",
      mid: "#d2c8b8",
      mid2: "#b8ad9a",
      stone: "#e6dcc8",
      stone2: "#c2b59e",
      cream: "#f0e6d2",
      light: "#f6f1e6",
      dark: "#2c3340",
      arch: "#4a4450",
      roof: "#b06a52",
      h1: "#e8787a",
      h2: "#ecc054",
      h3: "#48b6ae",
      h4: "#5f93d6",
      h5: "#d488b8",
      glass: "#8fb2cc",
      steel: "#b9c4d0",
      steel2: "#8c99a8",
      white: "#f4f6f8",
      wood: "#7a5238",
      leaf: "#4f8a5c",
      accent: "#e9c95a",
      accent2: "#2f8f9a",
      accent3: "#d95a4a",
      ground: "#c2b59e",
      ground2: "#9c8f78",
      water: "#3f9fc4",
      water2: "#246f96"
    },
    art: leCapArt
  },
  {
    id: "nairobi",
    label: "Nairobi",
    names: ["nairobi"],
    country: "KE",
    lat: -1.2921,
    lon: 36.8219,
    radius: 25,
    biome: "desert",
    snowSeason: false,
    snowyPeaks: false,
    petals: false,
    leaves: true,
    reflectionX: null,
    ripples: [{ x: 880, y: 870, rx: 240, ry: 12, maxR: 20, flat: 0.3 }],
    palette: {
      far: "#9fb0b8",
      far2: "#c2ced2",
      mid: "#cbc6b2",
      mid2: "#a8a48c",
      brick: "#b26b4c",
      brick2: "#8a4a34",
      lake: "#5fa8c4",
      lake2: "#2f7f9e",
      glass: "#5f90b4",
      glass2: "#3f6f94",
      steel: "#7a8794",
      stone: "#e2d8c4",
      stone2: "#bcae94",
      cream: "#f0e6d2",
      light: "#f4f0e2",
      dark: "#2c3430",
      roof: "#4f8a6a",
      white: "#f4f1e6",
      jeep: "#4f7a3c",
      jeep2: "#2f5428",
      tree: "#2f6b3c",
      tree2: "#1f4f30",
      green2: "#3a6e40",
      mound: "#a8764a",
      mound2: "#7c5430",
      wood: "#6e472a",
      wood2: "#4a2e1a",
      arch: "#3a3f36",
      track: "#c99e5e",
      track2: "#9a7440",
      gir: "#dc9a3c",
      gir2: "#8f5622",
      grass: "#7fa03e",
      accent: "#d9533c",
      accent2: "#e8b23a",
      accent3: "#4f84b0",
      ground: "#8fa94e",
      ground2: "#56743a",
      water: "#7aa6bf",
      water2: "#456e8d"
    },
    art: nairobiArt
  },
  {
    id: "casablanca",
    label: "Casablanca",
    names: ["casablanca", "dar el beida"],
    country: "MA",
    lat: 33.5731,
    lon: -7.5898,
    radius: 25,
    biome: "mediterranean",
    snowSeason: false,
    snowyPeaks: false,
    petals: false,
    leaves: true,
    reflectionX: [980, 1330],
    ripples: [{ x: 1120, y: 846, rx: 280, ry: 20, maxR: 30, flat: 0.3 }],
    palette: {
      far: "#9fb0c0",
      far2: "#c2ced8",
      mid: "#d9d2c2",
      mid2: "#c2b9a6",
      stone: "#ece4d2",
      stone2: "#c6bca6",
      cream: "#f2ead8",
      white: "#f9f4e8",
      brick: "#b86a52",
      tile: "#3f8a7a",
      steel: "#8f9aa8",
      steel2: "#6f7a8a",
      roof: "#4f8a6a",
      wood: "#7a5238",
      light: "#f8f2e2",
      dark: "#2f3440",
      arch: "#4a4a52",
      accent: "#c95a4a",
      accent2: "#3f8f8a",
      accent3: "#e0b23f",
      ground: "#c9bca2",
      ground2: "#a89a80",
      water: "#3f9fc4",
      water2: "#226f96",
      glass: "#6f9cc0"
    },
    art: casablancaArt
  },
  {
    id: "le-caire",
    label: "Le Caire",
    names: ["le caire", "cairo", "al qahira"],
    country: "EG",
    lat: 30.0444,
    lon: 31.2357,
    radius: 30,
    biome: "desert",
    snowSeason: false,
    snowyPeaks: false,
    petals: false,
    leaves: true,
    reflectionX: [560, 1380],
    ripples: [{ x: 1000, y: 880, rx: 620, ry: 9, maxR: 18, flat: 0.3 }],
    palette: {
      far: "#e3c894",
      far2: "#efd9ac",
      mid: "#d3ac78",
      mid2: "#b88e58",
      brick: "#b07a54",
      dune: "#e6cb94",
      dune2: "#c9a262",
      pyr: "#f2d498",
      pyr2: "#b07a34",
      sph: "#e6c07c",
      sph2: "#b98a48",
      wood: "#7a5238",
      wood2: "#4e3220",
      cream: "#f0dbb0",
      green2: "#3f6f44",
      stone: "#e2c690",
      stone2: "#bc9a62",
      light: "#f7e8c2",
      dark: "#3a2c22",
      arch: "#5e4630",
      roof: "#b88650",
      camel: "#c99a5a",
      camel2: "#a87c44",
      tent: "#d9a86a",
      tent2: "#a87448",
      steel2: "#8a7a5e",
      accent: "#c95a4a",
      accent2: "#5f8fb0",
      accent3: "#e0b23f",
      ground: "#dcc088",
      ground2: "#b89a60",
      water: "#4fa6c4",
      water2: "#2a6f96",
      glass: "#8fb8d2"
    },
    art: cairoArt
  },
  {
    id: "marrakech",
    label: "Marrakech",
    names: ["marrakech", "marrakesh"],
    country: "MA",
    lat: 31.6295,
    lon: -7.9811,
    radius: 26,
    biome: "desert",
    snowSeason: false,
    snowyPeaks: false,
    petals: true,
    leaves: true,
    reflectionX: null,
    ripples: [{ x: 1000, y: 868, rx: 280, ry: 14, maxR: 22, flat: 0.3 }],
    palette: {
      far: "#d9b8a0",
      far2: "#ecd0b8",
      atlas: "#c08e76",
      atlas2: "#96705e",
      oasis: "#6f9460",
      oasis2: "#4a6e4a",
      ocre: "#d98a5a",
      ocre2: "#c27448",
      pink: "#e6a882",
      cream: "#f0dcb8",
      glazed: "#3f8f7a",
      stone: "#e9c99a",
      stone2: "#c2905e",
      wood: "#7a5238",
      leaf: "#4f8a5c",
      leaf2: "#6aa06a",
      orange: "#f09a3a",
      light: "#f7e8cc",
      dark: "#3a2a24",
      arch: "#5a3c2a",
      roof: "#b86a44",
      accent: "#c95a4a",
      accent2: "#3f8f7a",
      accent3: "#e0b23f",
      ground: "#d9b48c",
      ground2: "#b08a64",
      water: "#5fb3c4",
      water2: "#2f86a0",
      glass: "#8fb8d2"
    },
    art: marrakechArt
  },
  {
    id: "dakar",
    label: "Dakar",
    names: ["dakar", "ndar"],
    country: "SN",
    lat: 14.7167,
    lon: -17.4677,
    radius: 22,
    biome: "tropical",
    snowSeason: false,
    snowyPeaks: false,
    petals: false,
    leaves: true,
    reflectionX: [740, 1460],
    ripples: [{ x: 1100, y: 846, rx: 420, ry: 26, maxR: 32, flat: 0.3 }],
    palette: {
      far: "#a9bcc9",
      far2: "#c8d8e0",
      head: "#8a94a0",
      mid: "#e6d6b8",
      mid2: "#c8b08c",
      white: "#f6f1e4",
      sand: "#e2cfa2",
      stone: "#e0d0b0",
      stone2: "#b8a17c",
      rock: "#7a6c5c",
      rock2: "#544a40",
      roof: "#b5643f",
      dome: "#3f9a8a",
      dome2: "#2c7568",
      bronze: "#a86a3c",
      bronze2: "#d99a5c",
      light: "#fbf4e2",
      dark: "#2b3038",
      arch: "#3d444e",
      wood: "#8a5a34",
      gold: "#e6bf5a",
      accent: "#d4533c",
      accent2: "#e7b23c",
      accent3: "#2f7fb0",
      green: "#4f8f5a",
      green2: "#3a6e48",
      ground: "#c8b48f",
      ground2: "#96805f",
      water: "#2f9dc0",
      water2: "#1c6f96",
      glass: "#8fb8d2",
      bus: "#2f6da8",
      bus2: "#f2c94a"
    },
    art: dakarArt
  },
  {
    id: "zanzibar",
    label: "Zanzibar",
    names: ["zanzibar", "zanzibar city", "stone town", "zanzibar town"],
    country: "TZ",
    lat: -6.1659,
    lon: 39.2026,
    radius: 24,
    biome: "tropical",
    snowSeason: false,
    snowyPeaks: false,
    petals: false,
    leaves: true,
    reflectionX: [760, 1480],
    ripples: [{ x: 1100, y: 846, rx: 430, ry: 26, maxR: 32, flat: 0.3 }],
    palette: {
      far: "#a4b8c6",
      far2: "#c6d8e2",
      mid: "#efe8d8",
      mid2: "#d4c9b4",
      white: "#f8f4ea",
      cream: "#eadfc8",
      stone: "#e2d6be",
      stone2: "#b9a888",
      coral: "#c9966a",
      coral2: "#a4764e",
      fort: "#b98a62",
      fort2: "#8f674a",
      wood: "#6e4526",
      wood2: "#4a2c16",
      dark: "#2b2d34",
      light: "#fcf7ea",
      arch: "#463a32",
      rock2: "#544a40",
      roof: "#b26a4a",
      roof2: "#8a523a",
      gold: "#dcb35c",
      accent: "#3fa8b8",
      accent2: "#e8b84a",
      accent3: "#d95a4a",
      green: "#4f8f58",
      green2: "#3a7048",
      ground: "#cdbfa4",
      ground2: "#9f9178",
      water: "#3fc0c8",
      water2: "#1f8aa0",
      glass: "#8fc2d8",
      shutter: "#3f8f9a",
      flagG: "#2f8f5c",
      flagY: "#e8c23f",
      flagB: "#2f6fb0"
    },
    art: zanzibarArt
  },
  {
    id: "tunis",
    label: "Tunis",
    names: ["tunis", "sidi bou said"],
    country: "TN",
    lat: 36.8065,
    lon: 10.1815,
    radius: 20,
    biome: "mediterranean",
    snowSeason: false,
    snowyPeaks: false,
    petals: true,
    leaves: true,
    reflectionX: [900, 1560],
    ripples: [{ x: 1240, y: 846, rx: 360, ry: 26, maxR: 30, flat: 0.3 }],
    palette: {
      far: "#a9bac9",
      far2: "#cbd9e3",
      hill: "#8fa48f",
      hill2: "#6f8a74",
      mid: "#f1ebdd",
      mid2: "#dcd2bf",
      white: "#faf6ec",
      cream: "#efe6d2",
      stone: "#e4d9c2",
      stone2: "#bcae94",
      dark: "#2c2f3a",
      light: "#fdf8ee",
      arch: "#3f3c48",
      blue: "#2f5fa8",
      blue2: "#4f82c2",
      blue3: "#1f3f78",
      tile: "#3f8f86",
      tile2: "#2c6f6a",
      roof: "#b26a4a",
      wood: "#6e4a2e",
      gold: "#dcb35c",
      red: "#c9433a",
      pink: "#e08aa8",
      accent: "#c9497a",
      accent2: "#e8b84a",
      accent3: "#c9563f",
      green: "#4f8f58",
      green2: "#3a7048",
      ground: "#d8ccb5",
      ground2: "#a89c86",
      water: "#3fb2c8",
      water2: "#1f82a2",
      glass: "#8fc2d8",
      sand: "#e6d6ae"
    },
    art: tunisArt
  }
];
