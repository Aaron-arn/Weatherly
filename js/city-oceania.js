import { rng, n, facade, skyline, ridge, hill, roundTree, blossomTree, palm, conifer, bush, lampPost, puddles, person, sailboat } from "./cityscape-kit.js";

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

function sydneyArt() {
  const random = rng(1788);
  const shell = (x, base, top, w, h, fill, shade) => {
    const ax = x + w * 0.36;
    let out = `<path d="M${n(x)} ${base} C ${n(x + w * 0.02)} ${n(base - h * 0.52)} ${n(x + w * 0.14)} ${n(top + h * 0.18)} ${n(ax)} ${n(top)} C ${n(x + w * 0.54)} ${n(top + h * 0.32)} ${n(x + w * 0.76)} ${n(top + h * 0.68)} ${n(x + w)} ${base} Z" fill="${fill}"/>`;
    out += `<path d="M${n(ax)} ${n(top)} C ${n(x + w * 0.54)} ${n(top + h * 0.32)} ${n(x + w * 0.76)} ${n(top + h * 0.68)} ${n(x + w)} ${base} L${n(x + w * 0.68)} ${base} C ${n(x + w * 0.58)} ${n(top + h * 0.76)} ${n(x + w * 0.46)} ${n(top + h * 0.46)} ${n(ax)} ${n(top)} Z" fill="${shade}" opacity=".42"/>`;
    out += `<g fill="none" stroke="${shade}" stroke-width="1.8" opacity=".6"><path d="M${n(x + w * 0.12)} ${base} C ${n(x + w * 0.16)} ${n(base - h * 0.5)} ${n(x + w * 0.24)} ${n(top + h * 0.26)} ${n(ax - 3)} ${n(top + 7)}"/><path d="M${n(x + w * 0.28)} ${base} C ${n(x + w * 0.32)} ${n(base - h * 0.46)} ${n(x + w * 0.38)} ${n(top + h * 0.26)} ${n(ax + 2)} ${n(top + 10)}"/><path d="M${n(x + w * 0.44)} ${base} C ${n(x + w * 0.47)} ${n(base - h * 0.42)} ${n(x + w * 0.5)} ${n(top + h * 0.34)} ${n(ax + 6)} ${n(top + 16)}"/></g>`;
    out += `<path d="M${n(x + w * 0.035)} ${base} C ${n(x + w * 0.05)} ${n(base - h * 0.5)} ${n(x + w * 0.17)} ${n(top + h * 0.22)} ${n(ax - 1)} ${n(top + 12)}" fill="none" stroke="${shade}" stroke-width="2.4" opacity=".28"/>`;
    out += `<g fill="none" stroke="${shade}" stroke-width="1.3" opacity=".35"><path d="M${n(x + w * 0.06)} ${n(base - h * 0.16)} C ${n(x + w * 0.2)} ${n(base - h * 0.6)} ${n(x + w * 0.32)} ${n(top + h * 0.4)} ${n(ax + 4)} ${n(top + 24)}"/><path d="M${n(x + w * 0.2)} ${n(base - h * 0.06)} C ${n(x + w * 0.32)} ${n(base - h * 0.42)} ${n(x + w * 0.42)} ${n(top + h * 0.56)} ${n(ax + 9)} ${n(top + 34)}"/></g>`;
    out += `<rect x="${n(x + w * 0.5)}" y="${n(base - h * 0.14)}" width="${n(w * 0.3)}" height="${n(h * 0.12)}" rx="2" fill="var(--c-glass)" opacity=".5"/>`;
    return out;
  };
  const archY = (x) => 566 + ((x - 536) / 196) ** 2 * 126;
  let archWeb = "";
  for (let x = 348; x <= 724; x += 22) {
    const yTop = archY(x);
    archWeb += `<path d="M${n(x)} ${n(yTop)} V${n(yTop + 16)}" stroke="var(--c-steel2)" stroke-width="2"/>`;
    if (x + 22 <= 726) archWeb += `<path d="M${n(x)} ${n(yTop)} L${n(x + 22)} ${n(archY(x + 22) + 16)}" stroke="var(--c-steel)" stroke-width="1.6" opacity=".75"/>`;
  }
  let hangers = "";
  for (let x = 372; x <= 700; x += 22) {
    const yb = archY(x) + 18;
    if (yb < 688) hangers += `<path d="M${n(x)} ${n(yb)} V694" stroke="var(--c-steel2)" stroke-width="1.8" opacity=".8"/>`;
  }
  let chordLights = "";
  for (let x = 360; x <= 712; x += 32) chordLights += `<circle cx="${x}" cy="${n(archY(x) - 7)}" r="3"/>`;
  let deckDashes = "";
  for (let x = 252; x < 826; x += 30) deckDashes += `<rect x="${x}" y="700" width="14" height="2.4" rx="1" fill="var(--c-light)" opacity=".6"/>`;
  let deckLamps = "";
  for (let x = 262; x <= 820; x += 56) deckLamps += `<path d="M${x} 694 V682" stroke="var(--c-steel2)" stroke-width="2.2"/><circle cx="${x}" cy="680" r="2.8"/>`;
  let gulls = "";
  for (const [gx, gy, gs] of [[392, 372, 1], [438, 352, 0.8], [486, 390, 0.9], [742, 300, 0.85], [778, 318, 0.7], [950, 262, 0.9], [1012, 244, 0.75]]) gulls += `<path d="M${n(gx - 11 * gs)} ${n(gy + 3 * gs)} Q ${n(gx - 5 * gs)} ${n(gy - 6 * gs)} ${gx} ${gy} Q ${n(gx + 5 * gs)} ${n(gy - 6 * gs)} ${n(gx + 11 * gs)} ${n(gy + 3 * gs)}" fill="none" stroke="var(--c-white)" stroke-width="${n(2.6 * gs)}" stroke-linecap="round" opacity=".82"/>`;
  let ferryLower = "";
  for (let i = 0; i < 7; i += 1) ferryLower += `<rect x="${-64 + i * 19}" y="-27" width="14" height="11" rx="2"/>`;
  let ferryUpper = "";
  for (let i = 0; i < 5; i += 1) ferryUpper += `<rect x="${-44 + i * 19}" y="-47" width="14" height="8" rx="2"/>`;
  let waveLines = "";
  for (let i = 0; i < 26; i += 1) waveLines += `<path d="M${n(60 + random() * 1500)} ${n(794 + random() * 100)} h${n(26 + random() * 44)}" stroke="var(--c-light)" stroke-width="2.6" stroke-linecap="round" opacity="${n(0.16 + random() * 0.2)}"/>`;
  let glints = "";
  for (let i = 0; i < 30; i += 1) glints += `<circle cx="${n(60 + random() * 1500)}" cy="${n(792 + random() * 100)}" r="${n(1.2 + random() * 1.8)}" fill="var(--c-white)" opacity="${n(0.35 + random() * 0.4)}"/>`;
  let quayJoints = "";
  for (let x = 26; x < 1640; x += 54) quayJoints += `<path d="M${x} 760 V775" stroke="var(--c-ground2)" stroke-width="1.6" opacity=".45"/>`;
  let railPosts = "";
  for (let x = 96; x < 1600; x += 46) railPosts += `<path d="M${x} 761 V774" stroke="var(--c-steel2)" stroke-width="2.6"/>`;
  let quayGulls = "";
  for (const [gx, gy, gf] of [[384, 766, 1], [1128, 768, -1]]) quayGulls += `<g transform="translate(${gx} ${gy}) scale(${gf} 1)"><ellipse cx="0" cy="-8" rx="9" ry="5.5" fill="var(--c-white)"/><path d="M-6 -9 C -2 -14 4 -14 8 -10 Z" fill="var(--c-mid2)"/><circle cx="7" cy="-15" r="4.2" fill="var(--c-white)"/><circle cx="9" cy="-16" r="0.9" fill="var(--c-dark)"/><path d="M11 -15 L17 -14 L11 -12.6 Z" fill="var(--c-accent2)"/><path d="M-7 -5 V0 M-2 -5 V0" stroke="var(--c-accent2)" stroke-width="1.8"/></g>`;
  return `
  <g id="l-city-back">
    ${ridge([[-40, 660], [160, 628], [330, 642], [500, 604], [660, 634], [840, 612], [1000, 640], [1180, 602], [1340, 630], [1500, 608], [1640, 632]], 800, "var(--c-far)")}
    ${ridge([[-40, 700], [140, 676], [320, 688], [500, 668], [680, 682], [860, 670], [1040, 684], [1220, 666], [1400, 682], [1560, 670], [1640, 678]], 800, "var(--c-far2)", { opacity: 0.72 })}
    <g fill="var(--c-far2)" opacity=".8">
      <rect x="286" y="716" width="22" height="44"/><rect x="314" y="706" width="18" height="54"/><rect x="338" y="722" width="26" height="38"/><rect x="770" y="720" width="20" height="40"/><rect x="796" y="708" width="24" height="52"/><rect x="826" y="724" width="18" height="36"/><rect x="1140" y="718" width="22" height="42"/><rect x="1168" y="706" width="18" height="54"/><rect x="1192" y="722" width="26" height="38"/>
    </g>
    ${hill([[-40, 758], [60, 720], [150, 708], [240, 722], [312, 754], [312, 800], [-40, 800]], 800, "var(--c-green2)")}
  </g>
  <g id="l-city-far">
    ${skyline({ x: 800, end: 1150, base: 760, minW: 34, maxW: 60, minH: 70, maxH: 190, fills: ["var(--c-far2)", "var(--c-mid2)", "var(--c-glass)", "var(--c-mid)"], win: true, winX: 15, winY: 21, seed: 901 })}
    <g>
      <ellipse class="lamp-glow" cx="1098" cy="560" rx="56" ry="90" opacity=".45"/>
      <rect x="1080" y="568" width="36" height="192" fill="var(--c-glass)"/>
      <rect x="1080" y="568" width="11" height="192" fill="var(--c-light)" opacity=".35"/>
      <rect x="1108" y="568" width="8" height="192" fill="var(--c-steel2)" opacity=".5"/>
      <path d="M1078 568 L1086 548 H1110 L1118 568 Z" fill="var(--c-steel)"/>
      <path d="M1091 548 V524 M1097 548 V514 M1103 548 V528" stroke="var(--c-steel2)" stroke-width="2.4"/>
      ${facade(1085, 582, 26, 172, { cols: 2, rows: 8, mx: 3.6, my: 5, gx: 4, gy: 7, lit: 0.5, seed: 904 })}
      <g class="lights-layer">${facade(1085, 582, 26, 172, { cols: 2, rows: 8, mx: 3.6, my: 5, gx: 4, gy: 7, lit: 0.8, seed: 905 })}</g>
    </g>
    ${skyline({ x: 1146, end: 1232, base: 760, minW: 28, maxW: 46, minH: 50, maxH: 120, fills: ["var(--c-mid2)", "var(--c-glass)"], win: true, winX: 13, winY: 19, seed: 903 })}
    <g>
      <ellipse class="lamp-glow" cx="1182" cy="452" rx="74" ry="84" opacity=".5"/>
      <rect x="1174" y="486" width="16" height="274" fill="var(--c-steel)"/>
      <rect x="1174" y="486" width="5" height="274" fill="var(--c-light)" opacity=".4"/>
      <rect x="1185" y="486" width="5" height="274" fill="var(--c-steel2)" opacity=".6"/>
      <g stroke="var(--c-steel2)" stroke-width="2" opacity=".5"><path d="M1174 536 H1190 M1174 592 H1190 M1174 650 H1190 M1174 708 H1190"/></g>
      <rect x="1168" y="512" width="28" height="6" rx="2" fill="var(--c-steel2)"/>
      <rect x="1166" y="474" width="32" height="14" fill="var(--c-steel2)"/>
      <rect x="1154" y="466" width="56" height="10" rx="3" fill="var(--c-accent2)"/>
      <rect x="1154" y="466" width="56" height="3" rx="1.5" fill="var(--c-light)" opacity=".5"/>
      <path d="M1158 466 C 1160 440 1170 428 1182 424 C 1194 428 1204 440 1206 466 Z" fill="var(--c-accent2)"/>
      <path d="M1158 466 C 1160 440 1170 428 1182 424" fill="none" stroke="var(--c-light)" stroke-width="3" opacity=".4"/>
      <g stroke="var(--c-accent3)" stroke-width="2" opacity=".55"><path d="M1172 430 V466 M1182 426 V466 M1192 430 V466"/></g>
      <g class="win-glass"><rect x="1166" y="448" width="8" height="9" rx="1.5"/><rect x="1178" y="446" width="8" height="9" rx="1.5"/><rect x="1190" y="448" width="8" height="9" rx="1.5"/></g>
      <g class="win-lit"><rect x="1166" y="448" width="8" height="9" rx="1.5"/><rect x="1178" y="446" width="8" height="9" rx="1.5"/><rect x="1190" y="448" width="8" height="9" rx="1.5"/></g>
      <g class="lights-layer"><circle cx="1160" cy="462" r="2.4" fill="#ffe3a0"/><circle cx="1171" cy="460" r="2.4" fill="#ffe3a0"/><circle cx="1182" cy="459" r="2.4" fill="#ffe3a0"/><circle cx="1193" cy="460" r="2.4" fill="#ffe3a0"/><circle cx="1204" cy="462" r="2.4" fill="#ffe3a0"/></g>
      <path d="M1182 424 V408" stroke="var(--c-steel2)" stroke-width="3"/>
      <rect x="1170" y="408" width="24" height="5" rx="2" fill="var(--c-steel2)"/>
      <path d="M1182 408 V368" stroke="var(--c-steel2)" stroke-width="2.6"/>
      <path d="M1182 392 H1194 M1182 380 H1190" stroke="var(--c-steel2)" stroke-width="2"/>
      <circle class="lamp" cx="1182" cy="364" r="4.4"/>
    </g>
    ${skyline({ x: 1230, end: 1640, base: 760, minW: 32, maxW: 58, minH: 60, maxH: 190, fills: ["var(--c-mid2)", "var(--c-mid)", "var(--c-glass)", "var(--c-far2)"], win: true, winX: 15, winY: 21, seed: 902 })}
  </g>
  <g id="l-city-mid">
    ${gulls}
    <g>
      <ellipse class="lamp-glow" cx="331" cy="626" rx="58" ry="92"/>
      <ellipse class="lamp-glow" cx="741" cy="626" rx="58" ry="92"/>
      <ellipse class="lamp-glow" cx="536" cy="574" rx="150" ry="72" opacity=".5"/>
      <path d="M300 762 L316 586 H346 L362 762 Z" fill="var(--c-stone)"/>
      <path d="M338 762 L346 586 H346 L362 762 Z" fill="var(--c-stone2)" opacity=".55"/>
      <path d="M300 762 L316 586 H323 L312 762 Z" fill="var(--c-light)" opacity=".35"/>
      <path d="M712 762 L726 586 H756 L774 762 Z" fill="var(--c-stone)"/>
      <path d="M750 762 L756 586 H756 L774 762 Z" fill="var(--c-stone2)" opacity=".55"/>
      <path d="M712 762 L726 586 H733 L722 762 Z" fill="var(--c-light)" opacity=".35"/>
      <path d="M322 756 V714 Q331 694 340 714 V756 Z" fill="var(--c-stone2)" opacity=".5"/>
      <path d="M732 756 V714 Q741 694 750 714 V756 Z" fill="var(--c-stone2)" opacity=".5"/>
      <g fill="none" stroke="var(--c-stone2)" stroke-width="2.2" opacity=".5"><path d="M318 626 H348 M316 660 H350 M320 600 H344 M320 692 H350 M728 626 H758 M726 660 H760 M730 600 H754 M730 692 H760"/></g>
      <rect x="312" y="576" width="40" height="10" fill="var(--c-stone2)"/>
      <rect x="722" y="576" width="40" height="10" fill="var(--c-stone2)"/>
      <rect x="316" y="566" width="32" height="10" fill="var(--c-stone)"/>
      <rect x="726" y="566" width="32" height="10" fill="var(--c-stone)"/>
      <path d="M318 566 L332 554 L346 566 Z M728 566 L742 554 L756 566 Z" fill="var(--c-stone2)"/>
      <path d="M332 554 V536 M742 554 V536" stroke="var(--c-steel2)" stroke-width="2.4"/>
      <path d="M334 537 L352 542 L334 548 Z M744 537 L762 542 L744 548 Z" fill="var(--c-accent3)"/>
      <rect x="236" y="694" width="596" height="14" fill="var(--c-steel2)"/>
      <rect x="236" y="694" width="596" height="3.4" fill="var(--c-light)" opacity=".5"/>
      <rect x="236" y="708" width="596" height="8" fill="var(--c-steel3)"/>
      <g stroke="var(--c-steel3)" stroke-width="2" opacity=".8"><path d="M244 712 L262 694 M292 712 L310 694 M340 712 L358 694 M388 712 L406 694 M436 712 L454 694 M484 712 L502 694 M532 712 L550 694 M580 712 L598 694 M628 712 L646 694 M676 712 L694 694 M724 712 L742 694 M772 712 L790 694"/></g>
      <g stroke="var(--c-steel2)" stroke-width="2" opacity=".7"><path d="M248 702 L260 694 M266 702 L278 694 M284 702 L298 694 M776 702 L788 694 M796 702 L808 694 M814 702 L828 694"/></g>
      <g>${deckDashes}</g>
      <g>
        <rect x="392" y="685" width="26" height="9" rx="3" fill="var(--c-accent2)"/><rect x="397" y="682" width="14" height="5" rx="2" fill="var(--c-glass)"/><circle cx="398" cy="694" r="3" fill="var(--c-dark)"/><circle cx="412" cy="694" r="3" fill="var(--c-dark)"/>
        <rect x="598" y="683" width="46" height="11" rx="3" fill="var(--c-ferry)"/><rect x="602" y="686" width="38" height="4" fill="var(--c-accent)"/><rect x="606" y="680" width="24" height="4" rx="2" fill="var(--c-glass)"/><circle cx="608" cy="694" r="3.2" fill="var(--c-dark)"/><circle cx="634" cy="694" r="3.2" fill="var(--c-dark)"/>
        <rect x="664" y="685" width="26" height="9" rx="3" fill="var(--c-accent3)"/><rect x="669" y="682" width="14" height="5" rx="2" fill="var(--c-glass)"/><circle cx="670" cy="694" r="3" fill="var(--c-dark)"/><circle cx="684" cy="694" r="3" fill="var(--c-dark)"/>
      </g>
      <g class="lamp">${deckLamps}</g>
      <g class="lights-layer" fill="#ffe3a0">${deckLamps}</g>
      <path d="M344 700 Q 536 464 728 700" fill="none" stroke="var(--c-steel2)" stroke-width="7"/>
      <path d="M340 692 Q 536 440 732 692" fill="none" stroke="var(--c-steel)" stroke-width="10"/>
      <path d="M340 692 Q 536 440 732 692" fill="none" stroke="var(--c-light)" stroke-width="2.6" opacity=".45"/>
      <g>${archWeb}</g>
      <g>${hangers}</g>
      <g class="lamp">${chordLights}</g>
      <g class="lights-layer" fill="#ffe3a0">${chordLights}</g>
      <g class="lights-layer" fill="none"><path d="M340 692 Q 536 440 732 692" stroke="#ffd98a" stroke-width="3.4" opacity=".7"/><path d="M344 700 Q 536 464 728 700" stroke="#ffd98a" stroke-width="2.4" opacity=".5"/></g>
    </g>
    <g>
      <ellipse cx="1016" cy="762" rx="180" ry="9" fill="var(--c-dark)" opacity=".2"/>
      <path d="M840 762 L862 744 H1180 L1198 762 Z" fill="var(--c-stone2)"/>
      <rect x="864" y="742" width="308" height="6" fill="var(--c-stone)"/>
      <path d="M840 762 L862 744 H1180 L1198 762 Z" fill="none" stroke="var(--c-stone)" stroke-width="3" opacity=".7"/>
      <rect x="880" y="729" width="286" height="18" fill="var(--c-glass)" opacity=".85"/>
      <g class="win-glass"><rect x="888" y="732" width="270" height="15"/></g>
      <g class="win-lit"><rect x="892" y="733" width="20" height="13" rx="1"/><rect x="926" y="733" width="20" height="13" rx="1"/><rect x="980" y="733" width="20" height="13" rx="1"/><rect x="1014" y="733" width="20" height="13" rx="1"/><rect x="1064" y="733" width="20" height="13" rx="1"/><rect x="1098" y="733" width="20" height="13" rx="1"/><rect x="1132" y="733" width="20" height="13" rx="1"/></g>
      <g stroke="var(--c-steel2)" stroke-width="2.2" opacity=".5"><path d="M906 731 V747 M924 731 V747 M942 731 V747 M960 731 V747 M978 731 V747 M996 731 V747 M1014 731 V747 M1032 731 V747 M1050 731 V747 M1068 731 V747 M1086 731 V747 M1104 731 V747 M1122 731 V747 M1140 731 V747 M1158 731 V747"/></g>
      ${shell(838, 746, 684, 92, 62, "var(--c-stone)", "var(--c-stone2)")}
      ${shell(884, 746, 642, 118, 104, "var(--c-light)", "var(--c-stone2)")}
      ${shell(1000, 746, 626, 124, 118, "var(--c-light)", "var(--c-stone2)")}
      ${shell(1112, 746, 668, 96, 80, "var(--c-stone)", "var(--c-stone2)")}
      ${shell(852, 746, 658, 108, 88, "var(--c-white)", "var(--c-stone2)")}
      ${shell(918, 746, 610, 146, 136, "var(--c-white)", "var(--c-stone2)")}
      ${shell(1008, 746, 636, 128, 110, "var(--c-white)", "var(--c-stone2)")}
      ${shell(1098, 746, 678, 92, 72, "var(--c-light)", "var(--c-stone2)")}
      <ellipse class="lamp-glow" cx="1016" cy="672" rx="186" ry="92" opacity=".55"/>
      <g class="lights-layer">
        <path d="M918 744 C 920 706 948 676 972 610 C 1006 660 1030 708 1050 744 Z" fill="#ffe6b0" opacity=".16"/>
        <path d="M1008 744 C 1012 706 1036 668 1054 636 C 1082 676 1104 716 1120 744 Z" fill="#ffe6b0" opacity=".16"/>
        <path d="M852 744 C 856 716 872 682 890 658 C 914 692 932 720 946 744 Z" fill="#ffe6b0" opacity=".13"/>
        <g fill="none" stroke="#ffe6b0" stroke-width="2.2" stroke-linecap="round" opacity=".42"><path d="M890 662 C 908 686 928 716 946 742"/><path d="M972 614 C 996 648 1024 696 1048 744"/><path d="M1054 640 C 1074 672 1096 710 1116 744"/><path d="M1124 680 C 1136 702 1148 724 1160 742"/></g>
      </g>
    </g>
    <g>
      ${roundTree(56, 760, 0.72)}
      ${roundTree(142, 758, 0.58)}
      ${roundTree(226, 760, 0.66)}
      ${bush(98, 762, 0.62)}
      ${bush(186, 762, 0.52)}
    </g>
  </g>
  <g id="l-city-near"></g>
  <g id="l-city-front">
    <defs>
      <linearGradient id="sydney-water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--c-water)"/><stop offset=".55" stop-color="var(--c-water)"/><stop offset="1" stop-color="var(--c-water2)"/></linearGradient>
      <linearGradient id="sydney-deep" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--c-water2)" stop-opacity="0"/><stop offset="1" stop-color="var(--c-water2)" stop-opacity=".55"/></linearGradient>
    </defs>
    <rect x="-40" y="776" width="1680" height="124" fill="url(#sydney-water)"/>
    <g stroke="var(--c-water2)" stroke-width="3" opacity=".3" fill="none"><path d="M-40 794 Q 200 788 440 794 T 920 794 T 1400 794 T 1680 794"/><path d="M-40 830 Q 260 824 560 830 T 1100 830 T 1680 830"/><path d="M-40 872 Q 300 866 640 872 T 1320 872 T 1680 872"/></g>
    <rect x="-40" y="800" width="1680" height="100" fill="url(#sydney-deep)"/>
    <g>${waveLines}</g>
    <g>${glints}</g>
    <g class="lights-layer"><g fill="var(--window-glow)" opacity=".26">
      <rect x="352" y="792" width="7" height="58" rx="3.5"/><rect x="410" y="794" width="5" height="44" rx="2.5"/>
      <rect x="470" y="792" width="8" height="64" rx="4"/><rect x="530" y="794" width="5" height="48" rx="2.5"/>
      <rect x="580" y="792" width="6" height="56" rx="3"/><rect x="636" y="794" width="5" height="46" rx="2.5"/>
      <rect x="690" y="792" width="7" height="62" rx="3.5"/><rect x="742" y="794" width="5" height="44" rx="2.5"/>
      <rect x="840" y="792" width="6" height="52" rx="3"/><rect x="900" y="794" width="5" height="42" rx="2.5"/>
      <rect x="930" y="790" width="16" height="70" rx="7" opacity=".75"/><rect x="986" y="790" width="20" height="76" rx="8" opacity=".8"/>
      <rect x="1040" y="792" width="7" height="58" rx="3.5"/><rect x="1104" y="794" width="6" height="46" rx="3"/>
      <rect x="1148" y="792" width="6" height="54" rx="3"/><rect x="1200" y="794" width="5" height="40" rx="2.5"/>
      <rect x="1300" y="792" width="6" height="50" rx="3"/><rect x="1362" y="794" width="5" height="44" rx="2.5"/>
      <rect x="1450" y="792" width="6" height="46" rx="3"/>
    </g></g>
    <g fill="var(--c-water2)" opacity=".3">
      <rect x="352" y="796" width="7" height="11" rx="3.5"/><rect x="470" y="796" width="8" height="12" rx="4"/><rect x="930" y="794" width="16" height="15" rx="7"/><rect x="1040" y="796" width="7" height="12" rx="3.5"/>
    </g>
    <g transform="translate(524 848) scale(.82)">
      <path d="M-118 14 C -96 4 -70 2 -50 2" fill="none" stroke="var(--c-light)" stroke-width="2.4" opacity=".4"/>
      <ellipse cx="0" cy="14" rx="76" ry="5" fill="var(--c-dark)" opacity=".22"/>
      <path d="M-72 0 H72 L58 16 H-58 Z" fill="var(--c-wood)"/>
      <path d="M-72 0 H72 L69 5 H-69 Z" fill="var(--c-accent2)"/>
      <rect x="-58" y="-26" width="112" height="26" rx="3" fill="var(--c-ferry)"/>
      <rect x="-58" y="-10" width="112" height="5" fill="var(--c-wood)"/>
      <rect x="-44" y="-42" width="86" height="16" rx="3" fill="var(--c-sand)"/>
      <rect x="-48" y="-46" width="94" height="5" rx="2" fill="var(--c-wood)"/>
      <g class="win-glass"><rect x="-50" y="-21" width="12" height="10" rx="2"/><rect x="-31" y="-21" width="12" height="10" rx="2"/><rect x="-12" y="-21" width="12" height="10" rx="2"/><rect x="7" y="-21" width="12" height="10" rx="2"/><rect x="26" y="-21" width="12" height="10" rx="2"/></g>
      <g class="win-lit"><rect x="-50" y="-21" width="12" height="10" rx="2"/><rect x="-31" y="-21" width="12" height="10" rx="2"/><rect x="-12" y="-21" width="12" height="10" rx="2"/><rect x="7" y="-21" width="12" height="10" rx="2"/><rect x="26" y="-21" width="12" height="10" rx="2"/><rect x="-36" y="-38" width="11" height="8" rx="1.5"/><rect x="-19" y="-38" width="11" height="8" rx="1.5"/><rect x="-2" y="-38" width="11" height="8" rx="1.5"/><rect x="15" y="-38" width="11" height="8" rx="1.5"/></g>
      <path d="M38 -46 V-62" stroke="var(--c-dark)" stroke-width="2.6"/>
      <path d="M40 -62 L58 -57 L40 -52 Z" fill="var(--c-accent)"/>
      <g class="lamp"><circle cx="66" cy="-8" r="2.8"/><circle cx="-66" cy="-8" r="2.8"/></g>
    </g>
    <g transform="translate(782 860)">
      <path d="M-70 10 C -50 3 -30 2 -12 2" fill="none" stroke="var(--c-light)" stroke-width="2.2" opacity=".4"/>
      <path d="M-46 0 H46 L36 12 H-36 Z" fill="var(--c-white)"/>
      <path d="M-46 0 H46 L43 4 H-44 Z" fill="var(--c-accent3)"/>
      <path d="M-24 -16 H14 L26 -2 H-32 Z" fill="var(--c-light)"/>
      <rect x="-18" y="-22" width="26" height="7" rx="2" fill="var(--c-accent3)"/>
      <g class="win-glass"><rect x="-22" y="-12" width="9" height="7" rx="1.5"/><rect x="-8" y="-12" width="9" height="7" rx="1.5"/><rect x="6" y="-12" width="9" height="7" rx="1.5"/></g>
      <g class="win-lit"><rect x="-22" y="-12" width="9" height="7" rx="1.5"/><rect x="-8" y="-12" width="9" height="7" rx="1.5"/><rect x="6" y="-12" width="9" height="7" rx="1.5"/></g>
      <circle class="lamp" cx="40" cy="-4" r="2.6"/>
    </g>
    <g transform="translate(126 866)">
      <ellipse cx="0" cy="4" rx="32" ry="4" fill="var(--c-water2)" opacity=".4"/>
      <path d="M-32 0 C -18 7 18 7 32 0 C 20 -5 -20 -5 -32 0 Z" fill="var(--c-accent2)"/>
      <path d="M-30 0 C -16 4 16 4 30 0" fill="none" stroke="var(--c-light)" stroke-width="2" opacity=".5"/>
      <g transform="translate(-8 0)"><circle cx="0" cy="-14" r="5" fill="var(--c-dark)"/><path d="M-5 -8 C -4 -2 4 -2 5 -8 Z" fill="var(--c-ferry2)"/></g>
      <g transform="translate(12 0)"><circle cx="0" cy="-13" r="4.8" fill="var(--c-dark)"/><path d="M-5 -8 C -4 -2 4 -2 5 -8 Z" fill="var(--c-accent3)"/></g>
      <path d="M-24 -8 L-6 -19 M6 -19 L24 -8" stroke="var(--c-dark)" stroke-width="2.2" stroke-linecap="round" opacity=".8"/>
    </g>
    <g transform="translate(900 886)">
      <ellipse cx="0" cy="5" rx="30" ry="4" fill="var(--c-dark)" opacity=".22"/>
      <path d="M-30 0 H30 L22 9 H-22 Z" fill="var(--c-wood)"/>
      <path d="M-30 0 H30 L28 3 H-28 Z" fill="var(--c-accent2)"/>
      <path d="M-14 0 L-2 -14 H8 L16 0 Z" fill="var(--c-ferry)"/>
      <rect class="win-glass" x="-6" y="-11" width="10" height="7" rx="1.5"/>
      <rect class="win-lit" x="-6" y="-11" width="10" height="7" rx="1.5"/>
      <path d="M-4 -14 V-24 M14 0 V-16" stroke="var(--c-steel2)" stroke-width="2.2"/>
      <path d="M18 -4 L34 -14" stroke="var(--c-dark)" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M-20 6 q 8 4 16 0 M4 8 q 8 4 16 0" fill="none" stroke="var(--c-light)" stroke-width="2" opacity=".5"/>
    </g>
    <g transform="translate(1332 858) scale(1.06)">
      <path d="M-138 16 C -112 4 -96 1 -84 0" fill="none" stroke="var(--c-light)" stroke-width="2.6" opacity=".45"/>
      <ellipse cx="0" cy="20" rx="94" ry="7" fill="var(--c-dark)" opacity=".25"/>
      <path d="M-84 0 H84 L68 18 H-70 Z" fill="var(--c-ferry)"/>
      <path d="M-84 0 H84 L80 5 H-82 Z" fill="var(--c-ferry2)"/>
      <path d="M-76 8 H76 L68 18 H-70 Z" fill="var(--c-ferry2)" opacity=".85"/>
      <path d="M-80 5 H80" stroke="var(--c-ferry3)" stroke-width="3"/>
      <rect x="-72" y="-36" width="144" height="36" rx="4" fill="var(--c-ferry)"/>
      <rect x="-72" y="-16" width="144" height="8" fill="var(--c-ferry3)"/>
      <rect x="-72" y="-36" width="144" height="4" rx="2" fill="var(--c-light)" opacity=".6"/>
      <g class="win-glass">${ferryLower}</g>
      <g class="win-lit">${ferryLower}</g>
      <rect x="-56" y="-54" width="112" height="18" rx="4" fill="var(--c-ferry)"/>
      <rect x="-56" y="-54" width="112" height="4" rx="2" fill="var(--c-ferry2)"/>
      <g class="win-lit">${ferryUpper}</g>
      <path d="M-54 -54 V-60 M-30 -54 V-60 M-6 -54 V-60 M18 -54 V-60 M42 -54 V-60 M54 -54 V-60" stroke="var(--c-steel2)" stroke-width="1.6" opacity=".7"/>
      <path d="M-54 -60 H54" stroke="var(--c-steel2)" stroke-width="1.8" opacity=".8"/>
      <rect x="-10" y="-68" width="20" height="14" rx="2" fill="var(--c-ferry2)"/>
      <rect x="-10" y="-63" width="20" height="4" fill="var(--c-ferry3)"/>
      <path d="M58 -54 V-80" stroke="var(--c-steel2)" stroke-width="2.4"/>
      <rect x="58" y="-80" width="26" height="14" fill="var(--c-accent3)"/>
      <path d="M58 -80 h9 v7 h-9 Z" fill="var(--c-accent)" opacity=".85"/>
      <g fill="var(--c-white)"><circle cx="72" cy="-75" r="1.3"/><circle cx="76" cy="-72" r="1.1"/><circle cx="70" cy="-70" r="1.1"/></g>
      <circle cx="-82" cy="-24" r="5" fill="none" stroke="var(--c-accent)" stroke-width="3"/>
      <g class="lamp"><circle cx="-78" cy="-8" r="3.4"/><circle cx="78" cy="-8" r="3.4"/></g>
    </g>
    ${sailboat(272, 860, 0.52, { flip: true })}
    ${sailboat(640, 860, 0.6)}
    ${sailboat(1052, 848, 0.52, { flip: true })}
    ${sailboat(1540, 856, 0.58)}
    <g>
      <path d="M1178 850 V836" stroke="var(--c-dark)" stroke-width="2.4"/>
      <path d="M1172 836 H1184 L1182 828 H1174 Z" fill="var(--c-accent)"/>
      <circle class="lamp" cx="1178" cy="826" r="2.6"/>
    </g>
    <rect x="-40" y="758" width="1680" height="20" fill="var(--c-quay)"/>
    <rect x="-40" y="758" width="1680" height="4" fill="var(--c-light)" opacity=".45"/>
    <rect x="-40" y="776" width="1680" height="5" fill="var(--c-stone2)"/>
    <rect x="-40" y="781" width="1680" height="7" fill="var(--c-dark)" opacity=".22"/>
    <g>${quayJoints}</g>
    <g>${railPosts}</g>
    <path d="M40 762 H1600" stroke="var(--c-steel2)" stroke-width="2.6" opacity=".75"/>
    <g transform="translate(1426 774)">
      <ellipse class="lamp-glow" cx="0" cy="-18" rx="72" ry="34"/>
      <ellipse cx="0" cy="1" rx="52" ry="5" fill="var(--c-dark)" opacity=".18"/>
      <rect x="-40" y="-46" width="80" height="46" fill="var(--c-sand)"/>
      <rect x="-40" y="-46" width="80" height="5" fill="var(--c-light)" opacity=".6"/>
      <rect x="-30" y="-36" width="38" height="22" rx="2" fill="var(--c-arch)"/>
      <rect class="win-lit" x="-28" y="-34" width="34" height="18" rx="2"/>
      <rect x="-28" y="-34" width="34" height="18" rx="2" fill="none" stroke="var(--c-wood)" stroke-width="2.4"/>
      <path d="M-30 -13 H8" stroke="var(--c-wood)" stroke-width="4"/>
      <circle cx="26" cy="-26" r="9" fill="var(--c-white)"/>
      <circle cx="26" cy="-26" r="9" fill="none" stroke="var(--c-accent)" stroke-width="2.6"/>
      <path d="M21 -27 H29 V-23 A4 4 0 0 1 21 -23 Z" fill="var(--c-wood)"/>
      <path d="M29 -26 a3 3 0 0 1 0 5" fill="none" stroke="var(--c-wood)" stroke-width="2"/>
      <path d="M-46 -46 H46 L52 -62 H-52 Z" fill="var(--c-accent2)"/>
      <path d="M-34 -46 L-39 -62 H-29 L-23 -46 Z M-10 -46 L-13 -62 H-3 L1 -46 Z M14 -46 L12 -62 H22 L24 -46 Z" fill="var(--c-white)" opacity=".85"/>
      <g fill="var(--c-accent2)"><circle cx="-38" cy="-45" r="5"/><circle cx="-23" cy="-45" r="5"/><circle cx="-8" cy="-45" r="5"/><circle cx="7" cy="-45" r="5"/><circle cx="22" cy="-45" r="5"/><circle cx="37" cy="-45" r="5"/></g>
      <g fill="var(--c-wood)"><ellipse cx="-50" cy="-15" rx="9" ry="3"/><path d="M-54 0 V-14 M-46 0 V-14" stroke="var(--c-dark)" stroke-width="2.4"/></g>
    </g>
    ${roundTree(70, 798, 0.98)}
    ${roundTree(168, 788, 0.7)}
    ${roundTree(1572, 796, 0.94)}
    ${roundTree(1614, 782, 0.62)}
    ${lampPost(112, 774, 0.9, { side: 1 })}
    ${lampPost(806, 774, 0.88, { side: -1 })}
    ${lampPost(1212, 774, 0.88, { side: 1 })}
    ${lampPost(1528, 774, 0.86, { side: -1 })}
    <g fill="var(--c-steel2)"><rect x="326" y="764" width="7" height="13" rx="2.5"/><rect x="596" y="764" width="7" height="13" rx="2.5"/><rect x="940" y="764" width="7" height="13" rx="2.5"/><rect x="1150" y="764" width="7" height="13" rx="2.5"/><rect x="1340" y="764" width="7" height="13" rx="2.5"/></g>
    <g fill="var(--c-wood)"><rect x="186" y="765" width="46" height="4" rx="1.5"/><rect x="188" y="770" width="42" height="3" rx="1.5"/><rect x="190" y="773" width="5" height="4"/><rect x="224" y="773" width="5" height="4"/><rect x="696" y="765" width="46" height="4" rx="1.5"/><rect x="698" y="770" width="42" height="3" rx="1.5"/><rect x="700" y="773" width="5" height="4"/><rect x="734" y="773" width="5" height="4"/></g>
    ${person(206, 772, 0.72)}
    ${person(238, 774, 0.6, "var(--c-accent2)")}
    ${person(438, 772, 0.74, "var(--c-accent3)")}
    ${person(472, 774, 0.62)}
    ${person(884, 772, 0.72)}
    ${person(940, 774, 0.74, "var(--c-accent)")}
    ${person(962, 774, 0.46)}
    ${person(1012, 772, 0.68)}
    ${person(1052, 774, 0.58, "var(--c-accent2)")}
    ${person(1168, 772, 0.7)}
    ${person(1392, 774, 0.64)}
    ${quayGulls}
    <ellipse id="l-lake-reflection" cx="0" cy="838" rx="66" ry="106" fill="url(#l-glow-reflection)"/>
  </g>`;
}

function melbourneArt() {
  const random = rng(1835);
  let stationArches = arcade(456, 702, 292, 48, 9, "var(--c-arch)", 0.6);
  let stationArchesLit = arcade(456, 702, 292, 48, 9, "#ffd98a", 0.6);
  let stationWindows = "";
  for (let i = 0; i < 9; i += 1) stationWindows += `<rect x="${464 + i * 32}" y="672" width="14" height="16" rx="2"/>`;
  let balustrade = "";
  for (let x = 438; x < 776; x += 14) balustrade += `<rect x="${x}" y="646" width="5" height="9" rx="1.5" fill="var(--c-sand2)"/>`;
  let tramWindows = "";
  for (let i = 0; i < 8; i += 1) tramWindows += `<rect x="${-99 + i * 25}" y="-64" width="19" height="23" rx="3"/>`;
  let tramStreaks = "";
  for (let i = 0; i < 8; i += 1) tramStreaks += `<path d="M${-95 + i * 25} -43 L${-84 + i * 25} -63" stroke="var(--c-light)" stroke-width="2" opacity=".35"/>`;
  let sleepers = "";
  for (let i = 0; i < 22; i += 1) sleepers += `<rect x="${388 + i * 58}" y="842" width="16" height="26" rx="2" fill="var(--c-ground2)" opacity=".5"/>`;
  let zebra = "";
  for (let i = 0; i < 7; i += 1) zebra += `<rect x="${1406 + i * 28}" y="882" width="16" height="18" rx="2" fill="var(--c-line)" opacity=".4"/>`;
  let paving = "";
  for (let i = 0; i < 22; i += 1) paving += `<ellipse cx="${n(400 + random() * 1220)}" cy="${n(778 + random() * 30)}" rx="${n(9 + random() * 12)}" ry="${n(2 + random() * 2)}" fill="var(--c-ground2)" opacity=".4"/>`;
  let terraceTiles = "";
  for (let i = 0; i < 9; i += 1) terraceTiles += `<path d="M${-40 + i * 50} 774 V900" stroke="var(--c-ground2)" stroke-width="1.6" opacity=".3"/>`;
  for (let j = 0; j < 4; j += 1) terraceTiles += `<path d="M-40 ${798 + j * 30} H372" stroke="var(--c-ground2)" stroke-width="1.6" opacity=".3"/>`;
  let lightBulbs = "";
  for (let i = 0; i <= 10; i += 1) {
    const t = i / 10;
    lightBulbs += `<circle cx="${n(16 + t * 340)}" cy="${n(734 + 4 * t * (1 - t) * 38)}" r="3"/>`;
  }
  let signLetters = "";
  for (let i = 0; i < 15; i += 1) signLetters += `<rect x="${n(505 + i * 13 + (i > 6 ? 5 : 0) + (i > 10 ? 5 : 0))}" y="694.6" width="7" height="3.6" rx="1"/>`;
  return `
  <g id="l-city-back">
    ${ridge([[-40, 650], [200, 620], [420, 640], [660, 606], [900, 632], [1140, 600], [1360, 630], [1520, 610], [1640, 628]], 800, "var(--c-far)")}
    ${ridge([[-40, 704], [260, 684], [540, 696], [820, 686], [1100, 696], [1380, 684], [1640, 692]], 800, "var(--c-far2)", { opacity: 0.65 })}
  </g>
  <g id="l-city-far">
    ${skyline({ x: 196, end: 420, base: 760, minW: 28, maxW: 46, minH: 34, maxH: 88, fills: ["var(--c-far2)", "var(--c-mid2)"], win: true, winX: 13, winY: 19, seed: 916 })}
    ${skyline({ x: 796, end: 1214, base: 760, minW: 34, maxW: 62, minH: 60, maxH: 190, fills: ["var(--c-far2)", "var(--c-mid2)", "var(--c-glass)", "var(--c-mid)", "var(--c-stone)"], win: true, winX: 15, winY: 21, seed: 911 })}
    <g>
      <rect x="1014" y="514" width="62" height="246" fill="var(--c-glass2)"/>
      <rect x="1014" y="514" width="16" height="246" fill="var(--c-dark)" opacity=".28"/>
      <rect x="1014" y="514" width="8" height="246" fill="var(--c-light)" opacity=".25"/>
      <rect x="1008" y="506" width="74" height="9" fill="var(--c-steel2)"/>
      <rect x="1022" y="484" width="46" height="23" fill="var(--c-glass2)"/>
      <rect x="1022" y="484" width="46" height="4" fill="var(--c-light)" opacity=".4"/>
      <rect x="1030" y="464" width="30" height="21" fill="var(--c-steel)"/>
      <path d="M1045 464 V442" stroke="var(--c-steel2)" stroke-width="3"/>
      <g fill="none" stroke="var(--c-light)" stroke-width="1.6" opacity=".25"><path d="M1014 560 H1076 M1014 610 H1076 M1014 660 H1076 M1014 710 H1076"/></g>
      ${facade(1020, 522, 50, 230, { cols: 5, rows: 14, mx: 3, my: 5, gx: 4, gy: 7, lit: 0.5, seed: 931 })}
      <g class="lights-layer">${facade(1020, 522, 50, 230, { cols: 5, rows: 14, mx: 3, my: 5, gx: 4, gy: 7, lit: 0.86, seed: 932 })}</g>
      <circle class="lamp" cx="1045" cy="440" r="3"/>
    </g>
    <g>
      <ellipse class="lamp-glow" cx="1242" cy="520" rx="64" ry="110" opacity=".45"/>
      <rect x="1219" y="438" width="46" height="322" fill="var(--c-glass)"/>
      <rect x="1219" y="438" width="14" height="322" fill="var(--c-light)" opacity=".32"/>
      <rect x="1256" y="438" width="9" height="322" fill="var(--c-steel2)" opacity=".5"/>
      <g stroke="var(--c-steel2)" stroke-width="2" opacity=".45"><path d="M1219 490 H1265 M1219 540 H1265 M1219 590 H1265 M1219 640 H1265 M1219 690 H1265 M1219 736 H1265"/></g>
      <rect x="1219" y="438" width="46" height="9" fill="var(--c-accent2)"/>
      <rect x="1223" y="424" width="38" height="14" fill="var(--c-light)"/>
      <rect x="1231" y="412" width="22" height="12" fill="var(--c-light)"/>
      <path d="M1242 412 V390" stroke="var(--c-steel2)" stroke-width="2.6"/>
      ${facade(1226, 458, 32, 292, { cols: 3, rows: 10, mx: 3.6, my: 5, gx: 4, gy: 6, lit: 0.5, seed: 913 })}
      <g class="lights-layer">${facade(1226, 458, 32, 292, { cols: 3, rows: 10, mx: 3.6, my: 5, gx: 4, gy: 6, lit: 0.8, seed: 914 })}</g>
      <g class="lights-layer" fill="#ffd98a"><rect x="1223" y="426" width="38" height="3" opacity=".8"/></g>
    </g>
    ${skyline({ x: 1268, end: 1464, base: 760, minW: 32, maxW: 58, minH: 56, maxH: 176, fills: ["var(--c-mid2)", "var(--c-glass)", "var(--c-mid)", "var(--c-far2)", "var(--c-stone)"], win: true, winX: 15, winY: 21, seed: 915 })}
    <g>
      <rect x="1316" y="556" width="58" height="204" fill="var(--c-stone)"/>
      <rect x="1362" y="556" width="12" height="204" fill="var(--c-dark)" opacity=".18"/>
      <rect x="1316" y="556" width="10" height="204" fill="var(--c-light)" opacity=".3"/>
      <rect x="1310" y="548" width="70" height="9" fill="var(--c-sand2)"/>
      <rect x="1318" y="534" width="54" height="15" fill="var(--c-sand)"/>
      <path d="M1316 536 L1345 512 L1374 536 Z" fill="var(--c-roof)"/>
      <path d="M1345 512 V494" stroke="var(--c-steel2)" stroke-width="2.4"/>
      <path d="M1347 495 L1366 500 L1347 506 Z" fill="var(--c-accent3)"/>
      <rect x="1316" y="590" width="58" height="4" fill="var(--c-sand2)" opacity=".7"/>
      <rect x="1316" y="642" width="58" height="4" fill="var(--c-sand2)" opacity=".7"/>
      ${facade(1322, 564, 46, 188, { cols: 4, rows: 9, mx: 3, my: 4, gx: 5, gy: 8, lit: 0.48, seed: 933 })}
      <g class="lights-layer">${facade(1322, 564, 46, 188, { cols: 4, rows: 9, mx: 3, my: 4, gx: 5, gy: 8, lit: 0.85, seed: 934 })}</g>
    </g>
    ${skyline({ x: 1494, end: 1640, base: 760, minW: 30, maxW: 50, minH: 50, maxH: 130, fills: ["var(--c-mid2)", "var(--c-far2)", "var(--c-glass2)"], win: true, winX: 14, winY: 20, seed: 912 })}
    <g>
      <ellipse class="lamp-glow" cx="1488" cy="420" rx="70" ry="86" opacity=".45"/>
      <path d="M1466 760 L1484 420 M1510 760 L1492 420" stroke="var(--c-steel)" stroke-width="5" fill="none"/>
      <path d="M1468 760 L1484 420 M1508 760 L1492 420" stroke="var(--c-steel2)" stroke-width="2" fill="none" opacity=".6"/>
      <g stroke="var(--c-steel2)" stroke-width="2.2" opacity=".8" fill="none"><path d="M1472 700 L1504 664 M1504 700 L1472 664 M1476 636 L1500 600 M1500 636 L1476 600 M1479 574 L1497 540 M1497 574 L1479 540 M1482 512 L1494 482 M1494 512 L1482 482"/></g>
      <ellipse cx="1488" cy="415" rx="48" ry="9" fill="var(--c-steel2)"/>
      <ellipse cx="1488" cy="407" rx="52" ry="12" fill="var(--c-steel)"/>
      <ellipse cx="1488" cy="404" rx="52" ry="12" fill="none" stroke="var(--c-light)" stroke-width="2" opacity=".6"/>
      <ellipse cx="1488" cy="400" rx="20" ry="5" fill="var(--c-steel2)" opacity=".8"/>
      <path d="M1454 402 L1486 360 M1522 402 L1490 360" stroke="var(--c-steel)" stroke-width="4.4" fill="none"/>
      <path d="M1454 402 L1486 360 M1522 402 L1490 360" stroke="var(--c-light)" stroke-width="1.4" fill="none" opacity=".5"/>
      <path d="M1466 392 L1506 372 M1510 392 L1470 372 M1474 380 L1502 368 M1502 380 L1474 368" stroke="var(--c-steel2)" stroke-width="2" opacity=".8"/>
      <path d="M1488 360 V286" stroke="var(--c-steel)" stroke-width="3.4"/>
      <path d="M1488 340 V286" stroke="var(--c-light)" stroke-width="1.4" opacity=".65"/>
      <path d="M1488 330 V312" stroke="var(--c-accent2)" stroke-width="2.2" opacity=".85"/>
      <circle cx="1488" cy="346" r="3" fill="var(--c-steel2)"/>
      <g class="win-lit"><rect x="1452" y="401" width="10" height="5" rx="2"/><rect x="1468" y="401" width="10" height="5" rx="2"/><rect x="1484" y="401" width="10" height="5" rx="2"/><rect x="1500" y="401" width="10" height="5" rx="2"/><rect x="1516" y="401" width="8" height="5" rx="2"/></g>
      <circle class="lamp" cx="1488" cy="278" r="3.6"/>
      <g class="lights-layer" fill="#ffe3a0"><circle cx="1454" cy="418" r="2"/><circle cx="1472" cy="420" r="2"/><circle cx="1488" cy="421" r="2"/><circle cx="1504" cy="420" r="2"/><circle cx="1522" cy="418" r="2"/><circle cx="1488" cy="308" r="2"/><circle cx="1488" cy="330" r="2"/></g>
    </g>
  </g>
  <g id="l-city-mid">
    <g>
      <ellipse class="lamp-glow" cx="600" cy="616" rx="196" ry="112" opacity=".55"/>
      <ellipse class="lamp-glow" cx="690" cy="586" rx="70" ry="80" opacity=".55"/>
      <ellipse cx="606" cy="762" rx="198" ry="8" fill="var(--c-dark)" opacity=".2"/>
      <rect x="420" y="750" width="378" height="12" fill="var(--c-stone2)"/>
      <g stroke="var(--c-sand2)" stroke-width="1.8" opacity=".6"><path d="M420 754 H798 M420 758 H798"/></g>
      <rect x="432" y="662" width="348" height="90" fill="var(--c-sand)"/>
      <rect x="432" y="662" width="348" height="7" fill="var(--c-light)" opacity=".55"/>
      <rect x="432" y="686" width="348" height="8" fill="var(--c-sand2)"/>
      <rect x="432" y="694" width="348" height="4" fill="var(--c-sand2)" opacity=".6"/>
      <rect x="432" y="722" width="348" height="6" fill="var(--c-sand2)" opacity=".5"/>
      <g fill="var(--c-light)" opacity=".55"><rect x="428" y="660" width="9" height="92"/><rect x="462" y="660" width="7" height="92"/><rect x="494" y="660" width="7" height="92"/><rect x="526" y="660" width="7" height="92"/><rect x="558" y="660" width="7" height="92"/><rect x="590" y="660" width="7" height="92"/><rect x="622" y="660" width="7" height="92"/><rect x="654" y="660" width="7" height="92"/><rect x="686" y="660" width="7" height="92"/><rect x="718" y="660" width="7" height="92"/><rect x="750" y="660" width="7" height="92"/><rect x="776" y="660" width="9" height="92"/></g>
      <g fill="var(--c-arch)">${stationWindows}</g>
      <g class="lights-layer" fill="#ffd98a">${stationWindows}</g>
      ${stationArches}
      <g class="lights-layer" fill="#ffd98a">${stationArchesLit}</g>
      <g fill="var(--c-sand2)" opacity=".85"><rect x="456" y="698" width="7" height="8"/><rect x="488" y="698" width="7" height="8"/><rect x="738" y="698" width="7" height="8"/><rect x="770" y="698" width="7" height="8"/></g>
      <rect x="572" y="697" width="84" height="12" rx="2" fill="var(--c-arch)"/>
      <g fill="var(--c-accent2)"><rect x="578" y="701" width="8" height="4" rx="1"/><rect x="590" y="701" width="8" height="4" rx="1"/><rect x="602" y="701" width="8" height="4" rx="1"/><rect x="614" y="701" width="8" height="4" rx="1"/><rect x="626" y="701" width="8" height="4" rx="1"/><rect x="638" y="701" width="6" height="4" rx="1"/></g>
      <rect x="426" y="650" width="360" height="12" fill="var(--c-sand2)"/>
      <rect x="426" y="648" width="360" height="4" fill="var(--c-light)" opacity=".55"/>
      <g>${balustrade}</g>
      <rect x="430" y="630" width="60" height="20" fill="var(--c-sand)"/>
      <path d="M428 632 L460 614 L492 632 Z" fill="var(--c-sand2)"/>
      <rect x="672" y="630" width="70" height="20" fill="var(--c-sand)"/>
      <path d="M670 632 L707 614 L744 632 Z" fill="var(--c-sand2)"/>
      <g fill="var(--c-accent3)"><path d="M446 650 V628 H450 V650 Z"/><path d="M478 650 V628 H482 V650 Z"/><path d="M698 650 V628 H702 V650 Z"/><path d="M730 650 V628 H734 V650 Z"/></g>
      <rect x="530" y="626" width="64" height="26" fill="var(--c-sand)"/>
      <g fill="var(--c-arch)"><rect x="538" y="632" width="8" height="12" rx="4"/><rect x="558" y="632" width="8" height="12" rx="4"/><rect x="578" y="632" width="8" height="12" rx="4"/></g>
      <path d="M522 628 C 522 588 540 570 562 560 C 584 570 602 588 602 628 Z" fill="var(--c-dome)"/>
      <path d="M562 560 C 546 586 546 608 550 628 H522 C 522 588 540 570 562 560 Z" fill="var(--c-light)" opacity=".22"/>
      <g fill="none" stroke="var(--c-dome2)" stroke-width="2" opacity=".55"><path d="M534 626 C 534 592 546 576 562 562 M562 626 V562 M590 626 C 590 592 578 576 562 562"/></g>
      <rect x="552" y="540" width="20" height="22" fill="var(--c-light)"/>
      <rect class="win-lit" x="556" y="544" width="12" height="12" rx="2"/>
      <path d="M548 542 Q 562 520 576 542 Z" fill="var(--c-dome)"/>
      <path d="M562 522 V504" stroke="var(--c-accent2)" stroke-width="2.6"/>
      <circle cx="562" cy="502" r="3.8" fill="var(--c-accent2)"/>
      <rect x="672" y="560" width="36" height="70" fill="var(--c-sand)"/>
      <rect x="672" y="560" width="10" height="70" fill="var(--c-light)" opacity=".4"/>
      <g stroke="var(--c-sand2)" stroke-width="2.4" opacity=".7"><path d="M672 616 H708 M672 630 H708 M672 644 H708"/></g>
      <rect x="666" y="556" width="48" height="9" fill="var(--c-sand2)"/>
      <rect x="675" y="528" width="30" height="28" fill="var(--c-sand)"/>
      <g fill="var(--c-arch)"><path d="M679 552 V540 Q684 532 689 540 V552 Z M691 552 V540 Q696 532 701 540 V552 Z"/></g>
      <g class="lights-layer" fill="#ffd98a"><path d="M679 552 V540 Q684 532 689 540 V552 Z M691 552 V540 Q696 532 701 540 V552 Z"/></g>
      <rect x="668" y="524" width="44" height="7" fill="var(--c-sand2)"/>
      <path d="M668 524 Q 682 506 690 498 Q 698 506 712 524 Z" fill="var(--c-dome)"/>
      <path d="M690 498 V486" stroke="var(--c-accent2)" stroke-width="2.4"/>
      <circle cx="690" cy="484" r="3.2" fill="var(--c-accent2)"/>
      <circle cx="690" cy="592" r="16" fill="var(--c-light)"/>
      <circle cx="690" cy="592" r="16" fill="none" stroke="var(--c-accent3)" stroke-width="3.4"/>
      <circle cx="690" cy="592" r="16" fill="none" stroke="var(--c-sand2)" stroke-width="1.2"/>
      <g fill="var(--c-sand2)"><rect x="688" y="579" width="4" height="4"/><rect x="688" y="601" width="4" height="4"/><rect x="677" y="590" width="4" height="4"/><rect x="699" y="590" width="4" height="4"/></g>
      <path d="M690 592 V582 M690 592 L698 596" stroke="var(--c-dark)" stroke-width="2.6" stroke-linecap="round"/>
      <g class="lights-layer"><circle cx="690" cy="592" r="14" fill="#ffe6b0"/><path d="M690 592 V582 M690 592 L698 596" stroke="var(--c-dark)" stroke-width="2.6" stroke-linecap="round"/><circle cx="678" cy="584" r="2" fill="var(--c-dark)"/><circle cx="702" cy="584" r="2" fill="var(--c-dark)"/><circle cx="678" cy="600" r="2" fill="var(--c-dark)"/><circle cx="702" cy="600" r="2" fill="var(--c-dark)"/></g>
      <path d="M690 484 V448" stroke="var(--c-steel2)" stroke-width="2.8"/>
      <path d="M690 466 H704" stroke="var(--c-steel2)" stroke-width="2"/>
      <path d="M692 462 L708 468 L692 474 Z" fill="var(--c-accent3)"/>
      <circle cx="690" cy="446" r="3" fill="var(--c-accent2)"/>
      <path d="M676 556 H686 V568 H676 Z M694 556 H704 V568 H694 Z" fill="var(--c-arch)" opacity=".7"/>
      <path d="M530 612 C 546 600 578 600 594 612 M526 600 C 546 586 578 586 598 600" fill="none" stroke="var(--c-dome2)" stroke-width="2" opacity=".45"/>
      <circle cx="450" cy="678" r="9" fill="var(--c-sand2)"/><circle cx="450" cy="678" r="5.4" fill="var(--c-light)" opacity=".7"/>
      <circle cx="762" cy="678" r="9" fill="var(--c-sand2)"/><circle cx="762" cy="678" r="5.4" fill="var(--c-light)" opacity=".7"/>
      <rect x="496" y="691" width="220" height="10" rx="2" fill="var(--c-green)"/>
      <rect x="496" y="691" width="220" height="3" rx="1.5" fill="var(--c-light)" opacity=".4"/>
      <g fill="var(--c-accent2)">${signLetters}</g>
      <g class="lights-layer" fill="#ffe3a0"><rect x="496" y="691" width="220" height="3" rx="1.5" opacity=".7"/><g>${signLetters}</g></g>
      <path d="M450 648 V622 M770 648 V622" stroke="var(--c-dark)" stroke-width="2.4"/>
      <path d="M452 623 L474 629 L452 636 Z" fill="var(--c-accent3)"/>
      <path d="M772 623 L794 629 L772 636 Z" fill="var(--c-accent3)"/>
      <path d="M444 644 V654 M466 644 V654 M488 644 V654 M510 644 V654 M736 644 V654 M758 644 V654" stroke="var(--c-accent2)" stroke-width="2.4"/>
    </g>
    <g>
      <ellipse cx="916" cy="764" rx="116" ry="8" fill="var(--c-dark)" opacity=".18"/>
      <path d="M806 760 L826 700 L868 672 L896 760 Z" fill="var(--c-mid2)"/>
      <path d="M826 700 L868 672 L880 712 Z" fill="var(--c-glass2)" opacity=".75"/>
      <path d="M896 760 L912 692 L964 676 L986 760 Z" fill="var(--c-mid)"/>
      <path d="M912 692 L964 676 L954 716 Z" fill="var(--c-glass2)" opacity=".7"/>
      <path d="M868 672 L906 648 L912 692 Z" fill="var(--c-glass)"/>
      <path d="M986 760 L1002 716 L1038 728 L1048 760 Z" fill="var(--c-mid2)"/>
      <path d="M1002 716 L1038 728 L1030 742 Z" fill="var(--c-glass2)" opacity=".7"/>
      <g fill="none" stroke="var(--c-light)" stroke-width="2.4" opacity=".55"><path d="M806 760 L826 700 L868 672 L896 760 M896 760 L912 692 L964 676 L986 760 M868 672 L906 648 L912 692"/></g>
      <path d="M906 648 V632" stroke="var(--c-steel2)" stroke-width="2.4"/>
      <path d="M908 633 L926 638 L908 645 Z" fill="var(--c-accent3)"/>
      <rect x="920" y="710" width="32" height="42" fill="var(--c-arch)"/>
      <g class="win-lit"><rect x="924" y="714" width="24" height="34"/></g>
      <g class="lights-layer" fill="#ffe3a0"><circle cx="836" cy="724" r="2.2"/><circle cx="858" cy="742" r="2.2"/><circle cx="938" cy="700" r="2.2"/><circle cx="970" cy="730" r="2.2"/><circle cx="1012" cy="740" r="2.2"/></g>
    </g>
    ${lampPost(1012, 758, 0.8, { side: 1 })}
    ${lampPost(1320, 756, 0.84, { side: -1 })}
  </g>
  <g id="l-city-near"></g>
  <g id="l-city-front">
    <defs>
      <linearGradient id="melbourne-ground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--c-ground)"/><stop offset="1" stop-color="var(--c-ground2)"/></linearGradient>
      <linearGradient id="melbourne-glass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--c-glass)" stop-opacity=".55"/><stop offset="1" stop-color="var(--c-glass)" stop-opacity=".15"/></linearGradient>
    </defs>
    <path d="M372 714 Q 700 708 1016 714 T 1640 712" fill="none" stroke="var(--c-dark)" stroke-width="2" opacity=".4"/>
    <rect x="-40" y="756" width="1680" height="148" fill="url(#melbourne-ground)"/>
    <rect x="-40" y="756" width="1680" height="16" fill="var(--c-mid2)"/>
    <rect x="-40" y="756" width="1680" height="3" fill="var(--c-light)" opacity=".4"/>
    <g stroke="var(--c-ground2)" stroke-width="1.8" opacity=".45"><path d="M20 756 V772 M92 756 V772 M164 756 V772 M236 756 V772 M308 756 V772 M420 756 V772 M492 756 V772 M564 756 V772 M636 756 V772 M708 756 V772 M780 756 V772 M852 756 V772 M924 756 V772 M996 756 V772 M1068 756 V772 M1140 756 V772 M1212 756 V772 M1284 756 V772 M1356 756 V772 M1428 756 V772 M1500 756 V772 M1572 756 V772"/></g>
    <rect x="-40" y="772" width="1680" height="5" fill="var(--c-line)" opacity=".5"/>
    <rect x="-40" y="777" width="1680" height="4" fill="var(--c-dark)" opacity=".3"/>
    <g>${paving}</g>
    <g stroke="var(--c-line)" stroke-width="4" stroke-dasharray="34 28" opacity=".35"><path d="M392 800 H1640 M424 888 H1380"/></g>
    <g fill="var(--c-wood)" opacity=".8"><ellipse cx="712" cy="878" rx="17" ry="5"/><ellipse cx="1484" cy="884" rx="16" ry="5"/></g>
    <g fill="none" stroke="var(--c-mid2)" stroke-width="2" opacity=".6"><path d="M698 877 H726 M704 881 H720 M1470 883 H1498 M1476 887 H1492"/></g>
    <g fill="none" stroke="var(--c-line)" stroke-width="4" stroke-linecap="round" opacity=".4"><path d="M1178 874 V892 M1170 880 L1178 872 L1186 880"/></g>
    <g fill="var(--c-line)" opacity=".35"><rect x="1226" y="786" width="30" height="6" rx="2"/><rect x="1226" y="878" width="30" height="6" rx="2"/></g>
    <g>${sleepers}</g>
    <path d="M380 840 H1640 M380 854 H1640" stroke="var(--c-dark)" stroke-width="3.2" opacity=".55"/>
    <path d="M380 838 H1640 M380 852 H1640" stroke="var(--c-line)" stroke-width="1.4" opacity=".3"/>
    <g>${zebra}</g>
    ${puddles([[700, 886, 46, 7], [1180, 886, 50, 8], [1540, 884, 40, 6], [540, 890, 38, 6]])}
    <rect x="-40" y="776" width="412" height="124" fill="var(--c-terrace)"/>
    <rect x="364" y="776" width="10" height="124" fill="var(--c-line)" opacity=".55"/>
    <rect x="364" y="776" width="3" height="124" fill="var(--c-dark)" opacity=".3"/>
    <g>${terraceTiles}</g>
    <path d="M16 734 V782 M356 734 V782" stroke="var(--c-wood)" stroke-width="4.4"/>
    <path d="M16 734 Q 186 772 356 734" fill="none" stroke="var(--c-dark)" stroke-width="2" opacity=".65"/>
    <ellipse class="lamp-glow" cx="186" cy="748" rx="190" ry="44"/>
    <g class="lamp">${lightBulbs}</g>
    <g class="lights-layer" fill="#ffe3a0">${lightBulbs}</g>
    <g>
      <ellipse cx="452" cy="808" rx="30" ry="4" fill="var(--c-dark)" opacity=".25"/>
      <path d="M426 800 C 428 794 434 790 446 790 C 456 790 464 794 466 800 L 478 802 V806 H424 Z" fill="var(--c-glass2)"/>
      <path d="M438 790 L442 781 H454 L458 790 Z" fill="var(--c-light)"/>
      <circle cx="436" cy="807" r="5" fill="var(--c-dark)"/><circle cx="464" cy="807" r="5" fill="var(--c-dark)"/>
      <circle cx="470" cy="803" r="1.8" fill="var(--c-accent2)"/>
    </g>
    <g transform="translate(1254 812)">
      <ellipse cx="0" cy="-4" rx="38" ry="4" fill="var(--c-dark)" opacity=".25"/>
      <path d="M-36 -10 C -34 -20 -26 -26 -12 -26 C 2 -26 12 -22 16 -14 L 34 -12 C 38 -10 38 -6 34 -6 H -38 Z" fill="var(--c-accent2)"/>
      <path d="M-20 -26 C -16 -34 -12 -38 -2 -38 C 8 -38 12 -34 14 -26 Z" fill="var(--c-accent2)"/>
      <path d="M-17 -27 C -14 -33 -10 -35 -2 -35 C 6 -35 10 -32 12 -27 Z" fill="var(--c-glass)"/>
      <rect x="-10" y="-46" width="20" height="8" rx="2" fill="var(--c-accent2)"/>
      <g class="win-lit"><rect x="-7" y="-44" width="14" height="4" rx="1.5"/></g>
      <rect x="-38" y="-18" width="76" height="4" fill="var(--c-dark)" opacity=".35"/>
      <circle cx="-22" cy="-4" r="7" fill="var(--c-dark)"/><circle cx="-22" cy="-4" r="3" fill="var(--c-mid)"/>
      <circle cx="22" cy="-4" r="7" fill="var(--c-dark)"/><circle cx="22" cy="-4" r="3" fill="var(--c-mid)"/>
      <circle class="lamp" cx="35" cy="-14" r="3"/>
    </g>
    <g transform="translate(1546 812)">
      <ellipse cx="0" cy="-4" rx="34" ry="4" fill="var(--c-dark)" opacity=".25"/>
      <path d="M-32 -6 C -32 -14 -26 -20 -14 -20 C -2 -20 6 -16 10 -8 L 30 -8 C 34 -8 34 -6 30 -6 Z" fill="var(--c-red)"/>
      <path d="M-20 -20 C -16 -30 -4 -30 2 -20 Z" fill="var(--c-red)"/>
      <path d="M-16 -21 C -13 -27 -5 -27 -1 -21 Z" fill="var(--c-glass)"/>
      <circle cx="-18" cy="-3" r="6" fill="var(--c-dark)"/><circle cx="-18" cy="-3" r="2.6" fill="var(--c-mid)"/>
      <circle cx="18" cy="-3" r="6" fill="var(--c-dark)"/><circle cx="18" cy="-3" r="2.6" fill="var(--c-mid)"/>
      <circle class="lamp" cx="-32" cy="-9" r="2.6"/>
    </g>
    <g>
      <ellipse cx="660" cy="848" rx="92" ry="5" fill="var(--c-dark)" opacity=".2"/>
      <rect x="566" y="838" width="188" height="10" rx="3" fill="var(--c-light)"/>
      <rect x="570" y="834" width="52" height="4" fill="var(--c-accent2)"/>
      <path d="M580 838 V726 M736 838 V726" stroke="var(--c-steel2)" stroke-width="5"/>
      <rect x="572" y="716" width="172" height="12" rx="4" fill="var(--c-accent2)"/>
      <rect x="572" y="716" width="172" height="4" rx="2" fill="var(--c-light)" opacity=".6"/>
      <rect x="588" y="728" width="140" height="52" fill="url(#melbourne-glass)"/>
      <g fill="none" stroke="var(--c-steel2)" stroke-width="2.4" opacity=".7"><path d="M620 728 V780 M654 728 V780 M688 728 V780 M722 728 V780 M588 780 H728"/></g>
      <rect x="612" y="798" width="56" height="6" rx="2" fill="var(--c-wood)"/>
      <rect x="616" y="804" width="4" height="10" fill="var(--c-dark)"/><rect x="660" y="804" width="4" height="10" fill="var(--c-dark)"/>
      <g fill="var(--c-accent2)"><rect x="720" y="692" width="30" height="10" rx="2"/><rect x="724" y="695" width="6" height="4" fill="var(--c-dark)"/><rect x="733" y="695" width="6" height="4" fill="var(--c-dark)"/><rect x="742" y="695" width="5" height="4" fill="var(--c-dark)"/></g>
      <path d="M735 692 V716" stroke="var(--c-steel2)" stroke-width="3"/>
      <g class="lights-layer"><rect x="578" y="720" width="160" height="4" rx="2" fill="#ffe3a0"/></g>
      <ellipse class="lamp-glow" cx="658" cy="752" rx="84" ry="36"/>
    </g>
    <g transform="translate(1016 838) scale(1.06)">
      <ellipse cx="0" cy="14" rx="118" ry="8" fill="var(--c-dark)" opacity=".28"/>
      <rect x="-104" y="-92" width="208" height="20" rx="9" fill="var(--c-cream)"/>
      <rect x="-58" y="-99" width="36" height="9" rx="3" fill="var(--c-mid2)"/>
      <rect x="14" y="-99" width="30" height="9" rx="3" fill="var(--c-mid2)"/>
      <rect x="-108" y="-72" width="216" height="72" rx="10" fill="var(--c-cream)"/>
      <rect x="-108" y="-28" width="216" height="28" rx="6" fill="var(--c-green)"/>
      <rect x="-108" y="-36" width="216" height="7" fill="var(--c-accent2)"/>
      <rect x="-108" y="-72" width="216" height="7" rx="3" fill="var(--c-light)" opacity=".6"/>
      <g class="win-glass">${tramWindows}</g>
      <g class="win-lit">${tramWindows}</g>
      <g fill="none" stroke="var(--c-arch)" stroke-width="2" opacity=".45"><rect x="-99" y="-64" width="19" height="23" rx="3"/><rect x="-74" y="-64" width="19" height="23" rx="3"/><rect x="-49" y="-64" width="19" height="23" rx="3"/><rect x="-24" y="-64" width="19" height="23" rx="3"/><rect x="1" y="-64" width="19" height="23" rx="3"/><rect x="26" y="-64" width="19" height="23" rx="3"/><rect x="51" y="-64" width="19" height="23" rx="3"/><rect x="76" y="-64" width="19" height="23" rx="3"/></g>
      <g>${tramStreaks}</g>
      <rect x="-104" y="-66" width="8" height="62" rx="2" fill="var(--c-mid2)"/>
      <rect x="96" y="-66" width="8" height="60" rx="2" fill="var(--c-mid2)"/>
      <rect x="-36" y="-82" width="72" height="12" rx="2" fill="var(--c-arch)"/>
      <g fill="var(--c-accent2)"><rect x="-30" y="-79" width="9" height="5" rx="1"/><rect x="-18" y="-79" width="9" height="5" rx="1"/><rect x="-6" y="-79" width="9" height="5" rx="1"/><rect x="6" y="-79" width="9" height="5" rx="1"/><rect x="18" y="-79" width="10" height="5" rx="1"/></g>
      <g class="win-lit"><rect x="-30" y="-79" width="58" height="5" rx="1"/></g>
      <ellipse cx="-2" cy="-16" rx="26" ry="7" fill="var(--c-accent2)" opacity=".9"/>
      <g fill="var(--c-green)"><circle cx="-16" cy="-16" r="4"/><circle cx="2" cy="-16" r="4"/><circle cx="20" cy="-16" r="4"/></g>
      <path d="M-30 -92 L0 -114 L30 -92 M0 -114 V-126" fill="none" stroke="var(--c-dark)" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M-16 -103 H16" stroke="var(--c-dark)" stroke-width="2.4"/>
      <path d="M-14 -126 H14" stroke="var(--c-dark)" stroke-width="3.8" stroke-linecap="round"/>
      <rect x="-78" y="-2" width="44" height="12" rx="4" fill="var(--c-dark)"/>
      <rect x="34" y="-2" width="44" height="12" rx="4" fill="var(--c-dark)"/>
      <circle class="lamp" cx="104" cy="-18" r="4.6"/>
      <circle class="lamp" cx="-104" cy="-18" r="3.4"/>
      <ellipse class="lamp-glow" cx="114" cy="-18" rx="34" ry="22"/>
    </g>
    <g transform="translate(1338 792)">
      <ellipse cx="0" cy="0" rx="30" ry="4" fill="var(--c-dark)" opacity=".22"/>
      <circle cx="-16" cy="-12" r="12" fill="none" stroke="var(--c-dark)" stroke-width="3.4"/>
      <circle cx="16" cy="-12" r="12" fill="none" stroke="var(--c-dark)" stroke-width="3.4"/>
      <path d="M-16 -12 L-4 -34 L10 -34 L16 -12 M-4 -34 L0 -12 L10 -34" fill="none" stroke="var(--c-accent3)" stroke-width="3" stroke-linecap="round"/>
      <path d="M-2 -34 L6 -48" stroke="var(--c-dark)" stroke-width="4" stroke-linecap="round"/>
      <circle cx="8" cy="-52" r="5.4" fill="var(--c-dark)"/>
      <path d="M6 -46 L16 -36" stroke="var(--c-dark)" stroke-width="4" stroke-linecap="round"/>
    </g>
    <g transform="translate(96 864)">
      <ellipse cx="0" cy="34" rx="52" ry="6" fill="var(--c-dark)" opacity=".16"/>
      <path d="M0 34 V-58" stroke="var(--c-dark)" stroke-width="4"/>
      <path d="M-48 -56 Q 0 -98 48 -56 Q 24 -49 0 -56 Q -24 -49 -48 -56 Z" fill="var(--c-accent)"/>
      <path d="M-17 -58 Q 0 -94 17 -58 Q 0 -51 -17 -58 Z" fill="var(--c-cream)"/>
      <g fill="var(--c-accent)"><circle cx="-36" cy="-55" r="5"/><circle cx="-18" cy="-55" r="5"/><circle cx="0" cy="-55" r="5"/><circle cx="18" cy="-55" r="5"/><circle cx="36" cy="-55" r="5"/></g>
      <ellipse cx="0" cy="-2" rx="30" ry="7" fill="var(--c-cream)"/>
      <rect x="-3" y="4" width="6" height="28" fill="var(--c-steel2)"/>
      <ellipse cx="0" cy="32" rx="16" ry="4" fill="var(--c-steel2)"/>
      <ellipse cx="-10" cy="-6" rx="5" ry="2.4" fill="var(--c-wood)"/>
      <path d="M-24 30 V14 H-14 V30 M24 30 V14 H14 V30" fill="none" stroke="var(--c-wood)" stroke-width="3"/>
    </g>
    <g transform="translate(252 868)">
      <ellipse cx="0" cy="30" rx="46" ry="5" fill="var(--c-dark)" opacity=".16"/>
      <path d="M0 30 V-54" stroke="var(--c-dark)" stroke-width="3.6"/>
      <path d="M-42 -52 Q 0 -90 42 -52 Q 21 -46 0 -52 Q -21 -46 -42 -52 Z" fill="var(--c-accent2)"/>
      <path d="M-14 -54 Q 0 -86 14 -54 Q 0 -48 -14 -54 Z" fill="var(--c-cream)"/>
      <ellipse cx="0" cy="-2" rx="26" ry="6" fill="var(--c-cream)"/>
      <rect x="-3" y="3" width="6" height="24" fill="var(--c-steel2)"/>
      <ellipse cx="0" cy="28" rx="14" ry="4" fill="var(--c-steel2)"/>
      <path d="M-20 26 V12 H-11 V26" fill="none" stroke="var(--c-wood)" stroke-width="3"/>
    </g>
    ${roundTree(20, 902, 0.88)}
    ${blossomTree(334, 792, 0.62)}
    ${roundTree(1456, 794, 0.74)}
    ${roundTree(1596, 796, 0.86)}
    ${lampPost(396, 896, 1.1, { side: 1 })}
    ${lampPost(1184, 892, 1.08, { side: 1 })}
    ${person(60, 866, 0.8)}
    ${person(140, 862, 0.72, "var(--c-accent2)")}
    ${person(302, 856, 0.74, "var(--c-accent3)")}
    ${person(486, 892, 0.92)}
    ${person(524, 896, 0.78, "var(--c-accent2)")}
    ${person(614, 840, 0.72)}
    ${person(766, 842, 0.66, "var(--c-accent3)")}
    ${person(1196, 886, 0.9)}
    ${person(1440, 892, 0.86)}
    ${person(1478, 896, 0.72, "var(--c-accent)")}
    ${person(236, 884, 0.72, "var(--c-accent3)")}
    ${person(560, 895, 0.82)}
    ${person(590, 892, 0.58, "var(--c-accent2)")}
    ${person(846, 886, 0.8, "var(--c-accent3)")}
    ${person(1162, 892, 0.78)}
    ${person(1238, 890, 0.66, "var(--c-accent)")}
    ${person(1524, 894, 0.8, "var(--c-red)")}
    ${person(1586, 890, 0.62)}
    <g transform="translate(616 892)">
      <ellipse cx="0" cy="1" rx="16" ry="3" fill="var(--c-dark)" opacity=".2"/>
      <path d="M-13 -8 C -10 -14 -2 -15 4 -12 L11 -14 L10 -8 L14 -5 L8 -3 L5 0 H-11 Z" fill="var(--c-accent3)"/>
      <path d="M11 -13 L14 -20 L17 -12" fill="var(--c-accent3)"/>
      <path d="M-11 0 V-5 M-4 0 V-5 M4 0 V-6" stroke="var(--c-dark)" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="6" cy="-12" r="1" fill="var(--c-dark)"/>
    </g>
    <g transform="translate(812 852)">
      <rect x="-2" y="0" width="4" height="42" fill="var(--c-steel2)"/>
      <rect x="-13" y="-14" width="26" height="18" rx="3" fill="var(--c-accent2)"/>
      <rect x="-9" y="-10" width="18" height="4" rx="1" fill="var(--c-dark)" opacity=".75"/><rect x="-9" y="-4" width="12" height="3" rx="1" fill="var(--c-dark)" opacity=".6"/>
    </g>
    <g transform="translate(1256 897)">
      <ellipse cx="0" cy="2" rx="30" ry="3" fill="var(--c-dark)" opacity=".2"/>
      <g fill="none" stroke="var(--c-dark)" stroke-width="2.8"><circle cx="-18" cy="-2" r="11"/><circle cx="18" cy="-2" r="11"/><path d="M-18 -2 L-4 -18 L12 -18 L18 -2 M-4 -18 L0 -2 L12 -18 M12 -18 L16 -27 M-8 -27 H-1"/></g>
      <path d="M-4 -20 L6 -38 L16 -34" fill="none" stroke="var(--c-accent3)" stroke-width="5" stroke-linecap="round"/>
      <circle cx="12" cy="-47" r="5.4" fill="var(--c-accent2)"/>
      <path d="M16 -34 L27 -29" stroke="var(--c-accent2)" stroke-width="4" stroke-linecap="round"/>
    </g>
    <g>
      <ellipse cx="906" cy="771" rx="6" ry="4" fill="var(--c-mid2)"/><circle cx="912" cy="768" r="2.6" fill="var(--c-mid2)"/><circle cx="913" cy="767" r="0.7" fill="var(--c-dark)"/>
      <ellipse cx="928" cy="770" rx="5" ry="3.4" fill="var(--c-mid2)"/><circle cx="933" cy="767" r="2.2" fill="var(--c-mid2)"/>
      <ellipse cx="884" cy="770" rx="5" ry="3.4" fill="var(--c-light)"/><circle cx="889" cy="767" r="2.2" fill="var(--c-light)"/>
    </g>
  </g>`;
}

function aucklandArt() {
  const random = rng(1840);
  let lavaStreaks = "";
  for (const [lx, ly, lw] of [[1160, 620, 5], [1146, 648, 6], [1178, 636, 4], [1192, 630, 5], [1124, 690, 6], [1150, 672, 4], [1186, 664, 5], [1210, 672, 5], [1096, 722, 5], [1132, 724, 4], [1176, 706, 5], [1212, 712, 5], [1244, 728, 5], [1080, 744, 4], [1282, 742, 4]]) lavaStreaks += `<path d="M${lx} ${ly} C ${lx - 8} ${ly + 22} ${lx - 14} ${ly + 44} ${lx - 22} ${ly + 64}" fill="none" stroke="var(--c-hill2)" stroke-width="${lw}" stroke-linecap="round" opacity=".45"/>`;
  let forestPatches = "";
  for (const [fx, fy, frx, fry] of [[1112, 714, 20, 8], [1152, 700, 16, 7], [1052, 752, 22, 7], [1236, 716, 20, 8], [1272, 742, 20, 7], [1100, 676, 14, 6]]) forestPatches += `<ellipse cx="${fx}" cy="${fy}" rx="${frx}" ry="${fry}" fill="var(--c-green)" opacity=".55"/>`;
  const canopyRandom = rng(1846);
  let canopy = "";
  for (let i = 0; i < 26; i += 1) {
    const cx = 1028 + canopyRandom() * 300;
    const topY = 764 - Math.max(0, 1 - Math.abs(cx - 1178) / 176) * 164;
    const cy = topY + 30 + canopyRandom() * Math.max(6, (756 - topY - 30) * 0.86);
    const rr = 6 + canopyRandom() * 7;
    canopy += `<ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${n(rr * 1.35)}" ry="${n(rr * 0.6)}" fill="${i % 3 === 0 ? "var(--c-green)" : "var(--c-hill2)"}" opacity="${n(0.3 + canopyRandom() * 0.28)}"/>`;
  }
  let ridgeTrees = "";
  for (const [tx, ty, ts] of [[1104, 684, 0.9], [1124, 656, 0.8], [1232, 656, 0.86], [1254, 690, 0.92], [1066, 732, 0.9], [1298, 736, 0.86], [1216, 670, 0.8], [1140, 676, 0.78]]) ridgeTrees += `<ellipse cx="${tx}" cy="${ty}" rx="${n(14 * ts)}" ry="${n(7 * ts)}" fill="var(--c-hill2)"/><ellipse cx="${n(tx - 4)}" cy="${n(ty - 3)}" rx="${n(8 * ts)}" ry="${n(4 * ts)}" fill="var(--c-green)" opacity=".65"/>`;
  let skyBands = "";
  for (let i = 0; i < 7; i += 1) skyBands += `<path d="M${n(945 + i * 0.4)} ${n(516 + i * 34)} H${n(971 - i * 0.4)}" stroke="var(--c-glass2)" stroke-width="2" opacity=".5"/>`;
  let podWindows = "";
  for (let i = 0; i < 6; i += 1) podWindows += `<rect x="${932 + i * 9}" y="443" width="6.4" height="10" rx="1.5"/>`;
  let podDots = "";
  for (let i = 0; i < 6; i += 1) podDots += `<circle cx="${935 + i * 9}" cy="438" r="2.2"/>`;
  let ferryLower = "";
  for (let i = 0; i < 7; i += 1) ferryLower += `<rect x="${-64 + i * 19}" y="-27" width="14" height="11" rx="2"/>`;
  let ferryUpper = "";
  for (let i = 0; i < 5; i += 1) ferryUpper += `<rect x="${-44 + i * 19}" y="-47" width="14" height="8" rx="2"/>`;
  let waveLines = "";
  for (let i = 0; i < 26; i += 1) waveLines += `<path d="M${n(60 + random() * 1500)} ${n(794 + random() * 100)} h${n(26 + random() * 44)}" stroke="var(--c-light)" stroke-width="2.6" stroke-linecap="round" opacity="${n(0.16 + random() * 0.2)}"/>`;
  let glints = "";
  for (let i = 0; i < 28; i += 1) glints += `<circle cx="${n(60 + random() * 1500)}" cy="${n(792 + random() * 100)}" r="${n(1.2 + random() * 1.8)}" fill="var(--c-white)" opacity="${n(0.35 + random() * 0.4)}"/>`;
  let quayJoints = "";
  for (let x = 26; x < 1640; x += 54) quayJoints += `<path d="M${x} 760 V775" stroke="var(--c-ground2)" stroke-width="1.6" opacity=".45"/>`;
  let railPosts = "";
  for (let x = 96; x < 1600; x += 46) railPosts += `<path d="M${x} 761 V774" stroke="var(--c-steel2)" stroke-width="2.6"/>`;
  let gulls = "";
  for (const [gx, gy, gs] of [[300, 350, 1], [352, 330, 0.8], [640, 300, 0.85], [1090, 330, 0.8], [1250, 356, 0.9], [1320, 338, 0.7]]) gulls += `<path d="M${n(gx - 11 * gs)} ${n(gy + 3 * gs)} Q ${n(gx - 5 * gs)} ${n(gy - 6 * gs)} ${gx} ${gy} Q ${n(gx + 5 * gs)} ${n(gy - 6 * gs)} ${n(gx + 11 * gs)} ${n(gy + 3 * gs)}" fill="none" stroke="var(--c-white)" stroke-width="${n(2.6 * gs)}" stroke-linecap="round" opacity=".82"/>`;
  let quayGulls = "";
  for (const [gx, gy, gf] of [[384, 766, 1], [1132, 768, -1]]) quayGulls += `<g transform="translate(${gx} ${gy}) scale(${gf} 1)"><ellipse cx="0" cy="-8" rx="9" ry="5.5" fill="var(--c-white)"/><path d="M-6 -9 C -2 -14 4 -14 8 -10 Z" fill="var(--c-mid2)"/><circle cx="7" cy="-15" r="4.2" fill="var(--c-white)"/><circle cx="9" cy="-16" r="0.9" fill="var(--c-dark)"/><path d="M11 -15 L17 -14 L11 -12.6 Z" fill="var(--c-accent2)"/><path d="M-7 -5 V0 M-2 -5 V0" stroke="var(--c-accent2)" stroke-width="1.8"/></g>`;
  const crane = (cx, s) => `
    <g transform="translate(${cx} 760) scale(${s})">
      <path d="M-22 0 L-9 -74 M22 0 L9 -74 M-12 0 L-6 -74 M12 0 L6 -74" stroke="var(--c-blue)" stroke-width="4.2" fill="none"/>
      <path d="M-18 -30 L18 -56 M18 -30 L-18 -56 M-6 -74 L0 -100 L6 -74" stroke="var(--c-blue)" stroke-width="2.6" fill="none" opacity=".85"/>
      <rect x="-14" y="-88" width="30" height="16" rx="2" fill="var(--c-white)"/>
      <rect x="-9" y="-85" width="14" height="8" rx="1.5" class="win-glass"/>
      <rect x="-9" y="-85" width="14" height="8" rx="1.5" class="win-lit"/>
      <path d="M6 -76 L72 -132 M12 -72 L78 -128" stroke="var(--c-accent)" stroke-width="4" fill="none"/>
      <path d="M18 -92 L64 -126 M30 -102 L44 -98 M46 -112 L60 -110" stroke="var(--c-accent)" stroke-width="2" fill="none" opacity=".8"/>
      <path d="M72 -130 V-78 M75 -130 V-78" stroke="var(--c-steel2)" stroke-width="1.4"/>
      <rect x="64" y="-80" width="18" height="7" rx="1.5" fill="var(--c-accent2)"/>
      <path d="M-14 -88 L-30 -96 M-16 -78 L-30 -78" stroke="var(--c-blue)" stroke-width="3"/>
      <circle class="lamp" cx="76" cy="-134" r="3"/>
    </g>`;
  return `
  <g id="l-city-back">
    ${ridge([[-40, 660], [180, 640], [400, 654], [640, 640], [900, 656], [1180, 644], [1400, 652], [1640, 640]], 800, "var(--c-far)")}
    <path d="M-40 764 C 20 744 66 738 108 752 C 140 744 180 748 212 764 Z" fill="var(--c-hill)" opacity=".85"/>
    <path d="M1008 764 C 1072 730 1120 662 1158 606 C 1170 590 1190 588 1204 602 C 1246 652 1288 724 1348 764 Z" fill="var(--c-hill)"/>
    <path d="M1200 602 C 1238 650 1282 720 1324 764 H1348 C 1300 716 1256 650 1214 606 Z" fill="var(--c-hill2)" opacity=".6"/>
    <path d="M1146 618 C 1164 602 1198 602 1216 622 C 1196 634 1166 634 1146 618 Z" fill="var(--c-hill2)"/>
    <path d="M1160 614 C 1172 606 1190 606 1202 616" fill="none" stroke="var(--c-light)" stroke-width="3" stroke-linecap="round" opacity=".3"/>
    <g>${lavaStreaks}</g>
    <g>${forestPatches}</g>
    <g>${canopy}</g>
    <g>${ridgeTrees}</g>
    <g fill="var(--c-arch)" opacity=".42"><path d="M1022 756 l14 -10 l18 3 l12 13 Z"/><path d="M1312 758 l16 -9 l16 4 l8 10 Z"/><path d="M1262 750 l10 -8 l14 3 l6 9 Z"/><path d="M1078 764 l10 -7 l12 2 l6 8 Z"/></g>
    <path d="M1168 752 C 1158 704 1172 662 1178 616" fill="none" stroke="var(--c-light)" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="4 6" opacity=".34"/>
    <g fill="var(--c-hill2)"><ellipse cx="1030" cy="760" rx="26" ry="6"/><ellipse cx="1322" cy="760" rx="30" ry="6"/><ellipse cx="1288" cy="760" rx="22" ry="5"/></g>
    <path d="M1176 602 C 1134 648 1094 720 1040 762 H1106 C 1138 708 1160 650 1184 604 Z" fill="var(--c-light)" opacity=".14"/>
  </g>
  <g id="l-city-far">
    ${skyline({ x: 420, end: 900, base: 760, minW: 34, maxW: 60, minH: 60, maxH: 180, fills: ["var(--c-far2)", "var(--c-stone)", "var(--c-glass)", "var(--c-mid)", "var(--c-glass2)"], win: true, winX: 15, winY: 21, seed: 921 })}
    <g>
      <ellipse class="lamp-glow" cx="502" cy="560" rx="52" ry="96" opacity=".4"/>
      <rect x="474" y="532" width="58" height="228" fill="var(--c-glass2)"/>
      <rect x="474" y="532" width="15" height="228" fill="var(--c-dark)" opacity=".25"/>
      <rect x="474" y="532" width="7" height="228" fill="var(--c-light)" opacity=".3"/>
      <path d="M470 534 L502 502 L534 534 Z" fill="var(--c-steel)"/>
      <path d="M502 502 V486" stroke="var(--c-steel2)" stroke-width="2.6"/>
      <path d="M486 522 L518 512" stroke="var(--c-light)" stroke-width="2.4" opacity=".5"/>
      ${facade(481, 544, 44, 208, { cols: 4, rows: 12, mx: 3, my: 5, gx: 4, gy: 7, lit: 0.5, seed: 941 })}
      <g class="lights-layer">${facade(481, 544, 44, 208, { cols: 4, rows: 12, mx: 3, my: 5, gx: 4, gy: 7, lit: 0.86, seed: 942 })}</g>
    </g>
    <g>
      <rect x="604" y="574" width="56" height="186" fill="var(--c-stone)"/>
      <rect x="650" y="574" width="10" height="186" fill="var(--c-dark)" opacity=".2"/>
      <rect x="604" y="574" width="9" height="186" fill="var(--c-light)" opacity=".35"/>
      <rect x="598" y="566" width="68" height="9" fill="var(--c-stone2)"/>
      <rect x="606" y="552" width="52" height="14" fill="var(--c-cream)"/>
      <path d="M604 554 L632 530 L660 554 Z" fill="var(--c-roof)"/>
      <path d="M632 530 V510" stroke="var(--c-steel2)" stroke-width="2.4"/>
      <rect x="604" y="606" width="56" height="4" fill="var(--c-stone2)" opacity=".7"/>
      <rect x="604" y="656" width="56" height="4" fill="var(--c-stone2)" opacity=".7"/>
      ${facade(610, 580, 44, 172, { cols: 4, rows: 8, mx: 3, my: 4, gx: 5, gy: 8, lit: 0.48, seed: 943 })}
      <g class="lights-layer">${facade(610, 580, 44, 172, { cols: 4, rows: 8, mx: 3, my: 4, gx: 5, gy: 8, lit: 0.85, seed: 944 })}</g>
    </g>
    <g>
      <ellipse class="lamp-glow" cx="863" cy="500" rx="54" ry="86" opacity=".45"/>
      <rect x="840" y="512" width="46" height="248" fill="var(--c-glass)"/>
      <rect x="840" y="512" width="14" height="248" fill="var(--c-light)" opacity=".32"/>
      <rect x="878" y="512" width="8" height="248" fill="var(--c-steel2)" opacity=".5"/>
      <path d="M838 514 Q 863 486 888 514 Z" fill="var(--c-white)"/>
      <path d="M863 494 V474" stroke="var(--c-steel2)" stroke-width="2.6"/>
      <g stroke="var(--c-steel2)" stroke-width="2" opacity=".45"><path d="M840 560 H886 M840 610 H886 M840 660 H886 M840 710 H886"/></g>
      ${facade(845, 524, 34, 228, { cols: 3, rows: 9, mx: 3.6, my: 5, gx: 4, gy: 6, lit: 0.5, seed: 926 })}
      <g class="lights-layer">${facade(845, 524, 34, 228, { cols: 3, rows: 9, mx: 3.6, my: 5, gx: 4, gy: 6, lit: 0.8, seed: 927 })}</g>
    </g>
    <g>
      <ellipse class="lamp-glow" cx="958" cy="440" rx="76" ry="86" opacity=".5"/>
      <rect x="922" y="726" width="72" height="34" fill="var(--c-stone2)"/>
      <rect x="922" y="726" width="72" height="6" fill="var(--c-light)" opacity=".5"/>
      <g fill="var(--c-arch)"><rect x="930" y="736" width="12" height="16" rx="2"/><rect x="950" y="736" width="12" height="16" rx="2"/><rect x="970" y="736" width="14" height="16" rx="2"/></g>
      <g class="lights-layer" fill="#ffd98a"><rect x="930" y="736" width="12" height="16" rx="2"/><rect x="950" y="736" width="12" height="16" rx="2"/><rect x="970" y="736" width="14" height="16" rx="2"/></g>
      <path d="M942 728 L944 470 H972 L974 728 Z" fill="var(--c-steel2)"/>
      <path d="M942 728 L944 470 H952 L950 728 Z" fill="var(--c-light)" opacity=".5"/>
      <path d="M966 470 H972 L974 728 H966 Z" fill="var(--c-steel2)" opacity=".8"/>
      <path d="M956 486 H962 V722 H956 Z" fill="var(--c-glass2)" opacity=".85"/>
      <path d="M952 728 L955 470 M970 728 L967 470" stroke="var(--c-light)" stroke-width="1.6" opacity=".35" fill="none"/>
      <g stroke="var(--c-steel2)" stroke-width="2.4" opacity=".55"><path d="M944 506 H972 M944 562 H972 M943 620 H973 M943 680 H973"/></g>
      <g stroke="var(--c-dark)" stroke-width="1.6" opacity=".22"><path d="M943 490 H973 M943 534 H973 M943 590 H973 M943 650 H973 M943 704 H973"/></g>
      <g>${skyBands}</g>
      <rect x="936" y="716" width="44" height="14" fill="var(--c-stone2)"/>
      <rect x="936" y="716" width="44" height="4" fill="var(--c-light)" opacity=".5"/>
      <path d="M918 462 H998 V454 H918 Z" fill="var(--c-steel2)"/>
      <path d="M922 454 C 922 432 936 420 958 414 C 980 420 994 432 994 454 Z" fill="var(--c-steel)"/>
      <path d="M958 414 C 974 420 986 432 990 454 H970 C 968 434 964 422 958 414 Z" fill="var(--c-steel2)" opacity=".55"/>
      <path d="M922 454 C 922 434 936 420 958 414" fill="none" stroke="var(--c-light)" stroke-width="3" opacity=".5"/>
      <g fill="none" stroke="var(--c-steel2)" stroke-width="1.8" opacity=".5"><path d="M936 420 L940 454 M948 416 L950 454 M968 416 L966 454 M980 420 L976 454"/></g>
      <g class="win-glass">${podWindows}</g>
      <g class="win-lit">${podWindows}</g>
      <rect x="926" y="408" width="64" height="10" rx="4" fill="var(--c-steel2)"/>
      <rect x="930" y="404" width="56" height="6" rx="3" fill="var(--c-light)" opacity=".45"/>
      <path d="M936 406 C 936 392 946 384 958 380 C 970 384 980 392 980 406 Z" fill="var(--c-steel)"/>
      <path d="M958 380 C 970 384 978 392 980 406 H968 C 967 392 963 384 958 380 Z" fill="var(--c-steel2)" opacity=".5"/>
      <g class="win-lit"><rect x="945" y="394" width="6" height="8" rx="1.5"/><rect x="955" y="392" width="6" height="8" rx="1.5"/><rect x="965" y="394" width="6" height="8" rx="1.5"/></g>
      <path d="M950 380 L954 340 H962 L966 380 Z" fill="var(--c-steel2)"/>
      <path d="M958 340 V300" stroke="var(--c-steel2)" stroke-width="3.2"/>
      <path d="M958 300 V270" stroke="var(--c-steel2)" stroke-width="2"/>
      <g stroke="var(--c-red)" stroke-width="3" opacity=".85"><path d="M958 332 V324 M958 314 V306"/></g>
      <path d="M948 322 H968 M952 310 H964" stroke="var(--c-steel2)" stroke-width="2.4"/>
      <circle class="lamp" cx="958" cy="268" r="4.4"/>
      <g class="lights-layer" fill="#ffe3a0">${podDots}<rect x="920" y="454" width="76" height="4" rx="2"/><rect x="928" y="409" width="60" height="3" rx="1.5"/><rect x="957" y="486" width="4" height="240" opacity=".7"/><path d="M959 490 V716" stroke="#7fe3e0" stroke-width="3.4" opacity=".6"/><rect x="940" y="472" width="36" height="3" rx="1.5"/></g>
    </g>
    <g>
      <rect x="1366" y="520" width="50" height="240" fill="var(--c-glass)"/>
      <rect x="1366" y="520" width="14" height="240" fill="var(--c-light)" opacity=".35"/>
      <rect x="1406" y="520" width="10" height="240" fill="var(--c-dark)" opacity=".22"/>
      <rect x="1360" y="512" width="62" height="9" fill="var(--c-white)"/>
      <rect x="1374" y="488" width="34" height="25" fill="var(--c-white)"/>
      <rect x="1374" y="488" width="34" height="4" fill="var(--c-steel2)" opacity=".5"/>
      <path d="M1391 488 V458" stroke="var(--c-steel2)" stroke-width="2.8"/>
      ${facade(1373, 532, 36, 220, { cols: 4, rows: 13, mx: 3, my: 5, gx: 4, gy: 6, lit: 0.5, seed: 945 })}
      <g class="lights-layer">${facade(1373, 532, 36, 220, { cols: 4, rows: 13, mx: 3, my: 5, gx: 4, gy: 6, lit: 0.85, seed: 946 })}</g>
      <circle class="lamp" cx="1391" cy="456" r="2.8"/>
    </g>
    ${skyline({ x: 1432, end: 1640, base: 760, minW: 32, maxW: 58, minH: 56, maxH: 170, fills: ["var(--c-mid2)", "var(--c-glass2)", "var(--c-mid)", "var(--c-far2)"], win: true, winX: 15, winY: 21, seed: 923 })}
  </g>
  <g id="l-city-mid">
    ${gulls}
    <g>
      <rect x="1316" y="742" width="30" height="18" fill="var(--c-accent3)"/>
      <rect x="1348" y="742" width="30" height="18" fill="var(--c-accent)"/>
      <rect x="1380" y="742" width="30" height="18" fill="var(--c-accent2)"/>
      <rect x="1412" y="742" width="30" height="18" fill="var(--c-red)"/>
      <rect x="1332" y="724" width="30" height="18" fill="var(--c-mid2)"/>
      <rect x="1364" y="724" width="30" height="18" fill="var(--c-accent)"/>
      <rect x="1396" y="724" width="30" height="18" fill="var(--c-accent3)"/>
      <rect x="1348" y="706" width="30" height="18" fill="var(--c-accent2)"/>
      <rect x="1380" y="706" width="30" height="18" fill="var(--c-blue)"/>
      <g fill="none" stroke="var(--c-dark)" stroke-width="1.6" opacity=".32"><path d="M1324 742 v18 M1336 742 v18 M1340 742 v18 M1352 742 v18 M1356 742 v18 M1368 742 v18 M1372 742 v18 M1384 742 v18 M1388 742 v18 M1400 742 v18 M1404 742 v18 M1416 742 v18 M1420 742 v18 M1432 742 v18 M1340 724 v18 M1352 724 v18 M1356 724 v18 M1368 724 v18 M1372 724 v18 M1384 724 v18 M1388 724 v18 M1400 724 v18 M1404 724 v18 M1416 724 v18 M1356 706 v18 M1368 706 v18 M1372 706 v18 M1384 706 v18"/></g>
      ${crane(1466, 0.98)}
      ${crane(1566, 1.04)}
    </g>
    <g>
      <rect x="1194" y="728" width="104" height="34" fill="var(--c-mid2)"/>
      <rect x="1194" y="728" width="104" height="6" fill="var(--c-light)" opacity=".5"/>
      <path d="M1188 730 L1246 706 L1304 730 Z" fill="var(--c-roof)"/>
      <rect x="1246" y="742" width="30" height="20" fill="var(--c-arch)" opacity=".75"/>
      ${facade(1202, 738, 38, 18, { cols: 4, rows: 2, mx: 3, my: 3, gx: 4, gy: 4, lit: 0.55, seed: 947 })}
      <rect class="win-glass" x="1286" y="738" width="10" height="14"/>
      <rect class="win-lit" x="1286" y="738" width="10" height="14"/>
      <rect x="1200" y="720" width="16" height="8" fill="var(--c-accent)"/>
      <rect x="1220" y="720" width="16" height="8" fill="var(--c-accent2)"/>
      <rect x="1240" y="720" width="16" height="8" fill="var(--c-red)"/>
    </g>
    <g>
      <ellipse cx="1540" cy="764" rx="128" ry="8" fill="var(--c-dark)" opacity=".16"/>
      <path d="M1316 760 V748 H1446 V760 Z" fill="var(--c-mid2)"/>
      <path d="M1316 748 H1446" stroke="var(--c-light)" stroke-width="3" opacity=".45"/>
    </g>
  </g>
  <g id="l-city-near"></g>
  <g id="l-city-front">
    <defs>
      <linearGradient id="auckland-water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--c-water)"/><stop offset=".55" stop-color="var(--c-water)"/><stop offset="1" stop-color="var(--c-water2)"/></linearGradient>
      <linearGradient id="auckland-deep" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--c-water2)" stop-opacity="0"/><stop offset="1" stop-color="var(--c-water2)" stop-opacity=".55"/></linearGradient>
    </defs>
    <rect x="-40" y="776" width="1680" height="124" fill="url(#auckland-water)"/>
    <g stroke="var(--c-water2)" stroke-width="3" opacity=".3" fill="none"><path d="M-40 794 Q 200 788 440 794 T 920 794 T 1400 794 T 1680 794"/><path d="M-40 830 Q 260 824 560 830 T 1100 830 T 1680 830"/><path d="M-40 872 Q 300 866 640 872 T 1320 872 T 1680 872"/></g>
    <rect x="-40" y="800" width="1680" height="100" fill="url(#auckland-deep)"/>
    <g>${waveLines}</g>
    <g>${glints}</g>
    <g class="lights-layer"><g fill="var(--window-glow)" opacity=".28">
      <rect x="430" y="796" width="6" height="50" rx="3"/><rect x="468" y="798" width="5" height="38" rx="2.5"/>
      <rect x="500" y="796" width="7" height="60" rx="3.5"/><rect x="548" y="798" width="5" height="42" rx="2.5"/>
      <rect x="582" y="796" width="6" height="54" rx="3"/><rect x="626" y="798" width="5" height="40" rx="2.5"/>
      <rect x="654" y="796" width="6" height="48" rx="3"/><rect x="700" y="798" width="5" height="38" rx="2.5"/>
      <rect x="760" y="796" width="6" height="52" rx="3"/><rect x="820" y="798" width="5" height="42" rx="2.5"/>
      <rect x="880" y="796" width="6" height="46" rx="3"/><rect x="918" y="798" width="5" height="56" rx="2.5"/>
      <rect x="956" y="796" width="26" height="64" rx="9" opacity=".85"/>
      <rect x="1376" y="796" width="6" height="48" rx="3"/><rect x="1414" y="798" width="24" height="52" rx="8" opacity=".7"/>
    </g></g>
    <g fill="var(--c-water2)" opacity=".3">
      <rect x="500" y="800" width="7" height="11" rx="3.5"/><rect x="956" y="800" width="26" height="15" rx="7.5"/><rect x="582" y="800" width="6" height="9" rx="3"/>
    </g>
    <g transform="translate(742 874)">
      <ellipse cx="0" cy="8" rx="26" ry="4" fill="var(--c-dark)" opacity=".22"/>
      <path d="M-28 0 H28 L20 9 H-20 Z" fill="var(--c-red)"/>
      <path d="M-28 0 H28 L26 3 H-26 Z" fill="var(--c-cream)"/>
      <path d="M-8 0 L0 -14 L8 0" fill="none" stroke="var(--c-wood)" stroke-width="2.6"/>
      <circle cx="16" cy="-4" r="2.6" class="lamp"/>
    </g>
    <g transform="translate(176 866)">
      <ellipse cx="0" cy="6" rx="36" ry="4" fill="var(--c-water2)" opacity=".45"/>
      <path d="M-36 0 C -22 9 22 9 36 0 C 24 -6 -24 -6 -36 0 Z" fill="var(--c-wood)"/>
      <path d="M-33 0 C -20 4 20 4 33 0" fill="none" stroke="var(--c-light)" stroke-width="2" opacity=".45"/>
      <path d="M-22 -2 V-10 M22 -2 V-10 M-22 -10 H22" stroke="var(--c-wood)" stroke-width="3"/>
      <rect x="-14" y="-10" width="20" height="8" rx="1.5" fill="var(--c-cream)"/>
      <path d="M30 -2 L46 -16" stroke="var(--c-dark)" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="24" cy="-9" r="4.6" fill="var(--c-accent2)"/>
      <path d="M20 -6 C 20 -10 28 -10 28 -6 Z" fill="var(--c-red)"/>
    </g>
    <g transform="translate(382 884)">
      <ellipse cx="0" cy="5" rx="30" ry="4" fill="var(--c-dark)" opacity=".22"/>
      <path d="M-30 0 H30 L22 9 H-22 Z" fill="var(--c-white)"/>
      <path d="M-30 0 H30 L28 3 H-28 Z" fill="var(--c-blue)"/>
      <path d="M-12 0 L-2 -12 H8 L14 0 Z" fill="var(--c-accent)"/>
      <rect class="win-glass" x="-6" y="-9" width="10" height="6" rx="1.5"/>
      <rect class="win-lit" x="-6" y="-9" width="10" height="6" rx="1.5"/>
      <path d="M8 0 V-16 M14 0 V-14" stroke="var(--c-steel2)" stroke-width="2"/>
      <path d="M-20 6 q 8 4 16 0 M4 8 q 8 4 16 0" fill="none" stroke="var(--c-light)" stroke-width="2" opacity=".5"/>
    </g>
    ${sailboat(640, 860, 0.68)}
    ${sailboat(850, 846, 0.42)}
    ${sailboat(1466, 852, 0.56, { flip: true })}
    <g transform="translate(1090 858) scale(1.04)">
      <path d="M-138 16 C -112 4 -96 1 -84 0" fill="none" stroke="var(--c-light)" stroke-width="2.6" opacity=".45"/>
      <ellipse cx="0" cy="20" rx="94" ry="7" fill="var(--c-dark)" opacity=".25"/>
      <path d="M-84 0 H84 L68 18 H-70 Z" fill="var(--c-ferry)"/>
      <path d="M-84 0 H84 L80 5 H-82 Z" fill="var(--c-blue)"/>
      <path d="M-76 8 H76 L68 18 H-70 Z" fill="var(--c-blue)" opacity=".9"/>
      <path d="M-80 5 H80" stroke="var(--c-accent)" stroke-width="3"/>
      <rect x="-72" y="-36" width="144" height="36" rx="4" fill="var(--c-ferry)"/>
      <rect x="-72" y="-16" width="144" height="8" fill="var(--c-accent)"/>
      <rect x="-72" y="-36" width="144" height="4" rx="2" fill="var(--c-light)" opacity=".6"/>
      <g class="win-glass">${ferryLower}</g>
      <g class="win-lit">${ferryLower}</g>
      <rect x="-56" y="-54" width="112" height="18" rx="4" fill="var(--c-ferry)"/>
      <rect x="-56" y="-54" width="112" height="4" rx="2" fill="var(--c-blue)"/>
      <g class="win-lit">${ferryUpper}</g>
      <path d="M-54 -54 V-60 M-30 -54 V-60 M-6 -54 V-60 M18 -54 V-60 M42 -54 V-60 M54 -54 V-60" stroke="var(--c-steel2)" stroke-width="1.6" opacity=".7"/>
      <path d="M-54 -60 H54" stroke="var(--c-steel2)" stroke-width="1.8" opacity=".8"/>
      <rect x="-10" y="-68" width="20" height="14" rx="2" fill="var(--c-accent2)"/>
      <rect x="-10" y="-63" width="20" height="4" fill="var(--c-blue)"/>
      <path d="M58 -54 V-80" stroke="var(--c-steel2)" stroke-width="2.4"/>
      <rect x="58" y="-80" width="26" height="14" fill="var(--c-blue)"/>
      <path d="M58 -80 h9 v7 h-9 Z" fill="var(--c-red)" opacity=".9"/>
      <g fill="var(--c-red)"><circle cx="73" cy="-75" r="1.4"/><circle cx="77" cy="-72" r="1.2"/><circle cx="71" cy="-70" r="1.2"/></g>
      <circle cx="-82" cy="-24" r="5" fill="none" stroke="var(--c-accent3)" stroke-width="3"/>
      <g class="lamp"><circle cx="-78" cy="-8" r="3.4"/><circle cx="78" cy="-8" r="3.4"/></g>
    </g>
    <rect x="-40" y="758" width="1680" height="20" fill="var(--c-quay)"/>
    <rect x="-40" y="758" width="1680" height="4" fill="var(--c-light)" opacity=".45"/>
    <rect x="-40" y="776" width="1680" height="5" fill="var(--c-stone2)"/>
    <rect x="-40" y="781" width="1680" height="7" fill="var(--c-dark)" opacity=".22"/>
    <g>${quayJoints}</g>
    <g>${railPosts}</g>
    <path d="M40 762 H1600" stroke="var(--c-steel2)" stroke-width="2.6" opacity=".75"/>
    <g transform="translate(1310 774)">
      <ellipse class="lamp-glow" cx="0" cy="-18" rx="72" ry="34"/>
      <ellipse cx="0" cy="1" rx="52" ry="5" fill="var(--c-dark)" opacity=".18"/>
      <rect x="-40" y="-46" width="80" height="46" fill="var(--c-cream)"/>
      <rect x="-40" y="-46" width="80" height="5" fill="var(--c-light)" opacity=".6"/>
      <rect x="-30" y="-36" width="38" height="22" rx="2" fill="var(--c-arch)"/>
      <rect class="win-lit" x="-28" y="-34" width="34" height="18" rx="2"/>
      <rect x="-28" y="-34" width="34" height="18" rx="2" fill="none" stroke="var(--c-wood)" stroke-width="2.4"/>
      <path d="M-30 -13 H8" stroke="var(--c-wood)" stroke-width="4"/>
      <circle cx="26" cy="-26" r="9" fill="var(--c-white)"/>
      <circle cx="26" cy="-26" r="9" fill="none" stroke="var(--c-accent)" stroke-width="2.6"/>
      <path d="M19 -24 H33 L29 -19 H22 Z" fill="var(--c-blue)"/>
      <path d="M26 -26 V-33 L32 -27 Z" fill="var(--c-blue)"/>
      <path d="M-46 -46 H46 L52 -62 H-52 Z" fill="var(--c-accent)"/>
      <path d="M-34 -46 L-39 -62 H-29 L-23 -46 Z M-10 -46 L-13 -62 H-3 L1 -46 Z M14 -46 L12 -62 H22 L24 -46 Z" fill="var(--c-white)" opacity=".85"/>
      <g fill="var(--c-accent)"><circle cx="-38" cy="-45" r="5"/><circle cx="-23" cy="-45" r="5"/><circle cx="-8" cy="-45" r="5"/><circle cx="7" cy="-45" r="5"/><circle cx="22" cy="-45" r="5"/><circle cx="37" cy="-45" r="5"/></g>
      <g fill="var(--c-wood)"><ellipse cx="-50" cy="-15" rx="9" ry="3"/><path d="M-54 0 V-14 M-46 0 V-14" stroke="var(--c-dark)" stroke-width="2.4"/></g>
    </g>
    ${roundTree(66, 902, 0.9)}
    ${roundTree(474, 778, 0.64)}
    ${blossomTree(1212, 780, 0.56)}
    ${lampPost(164, 776, 0.9, { side: 1 })}
    ${lampPost(700, 774, 0.88, { side: -1 })}
    ${lampPost(1060, 774, 0.86, { side: 1 })}
    ${lampPost(1400, 774, 0.86, { side: -1 })}
    <g fill="var(--c-steel2)"><rect x="322" y="764" width="7" height="13" rx="2.5"/><rect x="596" y="764" width="7" height="13" rx="2.5"/><rect x="936" y="764" width="7" height="13" rx="2.5"/><rect x="1150" y="764" width="7" height="13" rx="2.5"/><rect x="1318" y="764" width="7" height="13" rx="2.5"/></g>
    <g fill="var(--c-wood)"><rect x="184" y="765" width="46" height="4" rx="1.5"/><rect x="186" y="770" width="42" height="3" rx="1.5"/><rect x="188" y="773" width="5" height="4"/><rect x="222" y="773" width="5" height="4"/></g>
    ${person(262, 772, 0.7)}
    ${person(296, 774, 0.6, "var(--c-accent2)")}
    ${person(440, 772, 0.72, "var(--c-accent3)")}
    ${person(668, 772, 0.66)}
    ${person(886, 772, 0.7)}
    ${person(956, 772, 0.72, "var(--c-accent)")}
    ${person(978, 774, 0.46)}
    ${person(1014, 772, 0.66)}
    ${person(1108, 774, 0.6, "var(--c-blue)")}
    ${person(1244, 774, 0.56)}
    ${person(1468, 772, 0.68)}
    ${person(1586, 774, 0.6, "var(--c-accent3)")}
    ${person(544, 774, 0.66, "var(--c-red)")}
    <g transform="translate(574 772)">
      <ellipse cx="0" cy="1" rx="14" ry="3" fill="var(--c-dark)" opacity=".2"/>
      <circle cx="0" cy="-27" r="5.4" fill="var(--c-accent2)"/>
      <path d="M-6 -21 C -7 -12 -6 -6 -5 0 H5 C 6 -8 8 -14 6 -21 C 3 -24 -3 -24 -6 -21 Z" fill="var(--c-accent)"/>
      <ellipse cx="10" cy="-12" rx="7" ry="8.4" fill="var(--c-wood)"/><circle cx="10" cy="-13" r="2.6" fill="var(--c-dark)"/>
      <path d="M12 -20 L20 -30" stroke="var(--c-wood)" stroke-width="3" stroke-linecap="round"/>
      <rect x="-24" y="-2" width="22" height="6" rx="2" fill="var(--c-dark)" opacity=".55"/>
      <g fill="var(--c-accent2)"><circle cx="-14" cy="-6" r="1.6"/><circle cx="-6" cy="-8" r="1.6"/></g>
    </g>
    <g transform="translate(324 776) scale(.8)">
      <g fill="none" stroke="var(--c-dark)" stroke-width="2.8"><circle cx="-18" cy="-2" r="11"/><circle cx="18" cy="-2" r="11"/><path d="M-18 -2 L-4 -18 L12 -18 L18 -2 M-4 -18 L0 -2 L12 -18 M12 -18 L16 -27 M-8 -27 H-1"/></g>
      <path d="M-4 -20 L6 -38 L16 -34" fill="none" stroke="var(--c-accent3)" stroke-width="5" stroke-linecap="round"/>
      <circle cx="12" cy="-47" r="5.4" fill="var(--c-accent2)"/>
      <path d="M16 -34 L27 -29" stroke="var(--c-accent2)" stroke-width="4" stroke-linecap="round"/>
    </g>
    ${quayGulls}
    <ellipse id="l-lake-reflection" cx="0" cy="838" rx="66" ry="106" fill="url(#l-glow-reflection)"/>
  </g>`;
}

function wellyHouse(x, base, w, h, fill, roofFill, seed = 0) {
  const top = base - h;
  let out = `<rect x="${n(x)}" y="${n(top)}" width="${n(w)}" height="${n(h)}" fill="${fill}"/>`;
  out += `<rect x="${n(x + w * 0.78)}" y="${n(top)}" width="${n(w * 0.22)}" height="${n(h)}" fill="var(--c-dark)" opacity=".16"/>`;
  out += `<path d="M${n(x - 2)} ${n(top + 1)} L${n(x + w / 2)} ${n(top - h * 0.46)} L${n(x + w + 2)} ${n(top + 1)} Z" fill="${roofFill}"/>`;
  const ww = Math.max(2, w * 0.2);
  const wh = Math.max(2.4, h * 0.3);
  out += `<rect class="win-glass" x="${n(x + w * 0.18)}" y="${n(top + h * 0.32)}" width="${n(ww)}" height="${n(wh)}"/>`;
  out += `<rect class="win-glass" x="${n(x + w * 0.6)}" y="${n(top + h * 0.32)}" width="${n(ww)}" height="${n(wh)}"/>`;
  if (seed % 4 === 0) out += `<rect class="win-lit" x="${n(x + w * 0.18)}" y="${n(top + h * 0.32)}" width="${n(ww)}" height="${n(wh)}"/>`;
  if (seed % 5 === 0) out += `<rect class="win-lit" x="${n(x + w * 0.6)}" y="${n(top + h * 0.32)}" width="${n(ww)}" height="${n(wh)}"/>`;
  return out;
}

function wellingtonArt() {
  return `
  ${wellingtonBack()}
  ${wellingtonFar()}
  ${wellingtonMid()}
  ${wellingtonNear()}
  ${wellingtonFront()}`;
}

function wellingtonBack() {
  return `<g id="l-city-back">
    ${ridge([[-40, 590], [180, 550], [390, 570], [560, 524], [760, 556], [940, 528], [1130, 552], [1320, 512], [1500, 538], [1640, 520]], 780, "var(--c-far)")}
    ${ridge([[-40, 640], [200, 608], [430, 624], [650, 590], [870, 614], [1090, 594], [1300, 616], [1640, 592]], 780, "var(--c-far2)", { opacity: 0.78 })}
    ${hill([[-40, 650], [240, 620], [520, 606], [780, 592], [980, 568], [1120, 520], [1260, 470], [1380, 432], [1520, 422], [1640, 438]], 800, "var(--c-hill)")}
    <path d="M980 568 C 1080 542 1180 500 1260 470 C 1288 520 1250 612 1150 700 L 980 770 Z" fill="var(--c-hill2)" opacity=".6"/>
    <path d="M1380 432 C 1450 420 1560 420 1640 438 L 1640 530 C 1560 508 1450 492 1392 512 Z" fill="var(--c-hill3)" opacity=".55"/>
    <path d="M-40 684 C 200 660 460 664 720 682 C 900 694 1060 700 1220 716 L 1220 800 L -40 800 Z" fill="var(--c-hill2)" opacity=".5"/>
    <g fill="none" stroke="var(--c-hill3)" stroke-width="4" opacity=".4" stroke-linecap="round"><path d="M1000 600 C 1080 580 1160 548 1260 502"/><path d="M1120 606 C 1200 578 1280 532 1360 488"/><path d="M1240 618 C 1320 588 1400 542 1480 472"/></g>
    <g fill="var(--c-leaf)" opacity=".62"><ellipse cx="1076" cy="578" rx="20" ry="9"/><ellipse cx="1140" cy="556" rx="18" ry="8"/><ellipse cx="1238" cy="524" rx="22" ry="9"/><ellipse cx="1318" cy="490" rx="19" ry="8"/><ellipse cx="1428" cy="454" rx="20" ry="8"/><ellipse cx="1560" cy="450" rx="24" ry="9"/><ellipse cx="1010" cy="608" rx="18" ry="8"/></g>
    <g fill="var(--c-hill3)" opacity=".85"><ellipse cx="1068" cy="574" rx="9" ry="4.4"/><ellipse cx="1228" cy="520" rx="10" ry="4.6"/><ellipse cx="1308" cy="486" rx="9" ry="4.4"/><ellipse cx="1416" cy="450" rx="10" ry="4.4"/><ellipse cx="1548" cy="446" rx="11" ry="4.6"/></g>
    <g fill="var(--c-far2)" opacity=".7">
      <rect x="58" y="676" width="20" height="30"/><rect x="86" y="664" width="16" height="42"/><rect x="126" y="682" width="24" height="26"/><rect x="170" y="670" width="18" height="38"/><rect x="212" y="684" width="22" height="26"/>
      <rect x="334" y="690" width="18" height="24"/><rect x="368" y="680" width="22" height="34"/><rect x="410" y="692" width="18" height="24"/>
    </g>
    <g fill="var(--c-far)" opacity=".7">
      <path d="M64 676 l10 -10 l10 10 Z M130 682 l12 -11 l12 11 Z M174 670 l9 -9 l9 9 Z M372 680 l11 -10 l11 10 Z"/>
    </g>
  </g>`;
}

function wellingtonFar() {
  const random = rng(1839);
  const houseFills = ["var(--c-white)", "var(--c-mid)", "var(--c-yellow)", "var(--c-mid2)", "var(--c-red)", "var(--c-stone)"];
  const roofFills = ["var(--c-roof)", "var(--c-roof2)", "var(--c-dark)", "var(--c-teal)"];
  const hillProfile = [[980, 568], [1120, 520], [1260, 470], [1380, 432], [1520, 422], [1640, 438]];
  const surface = (x) => {
    if (x <= hillProfile[0][0]) return hillProfile[0][1];
    for (let i = 1; i < hillProfile.length; i += 1) {
      const [x0, y0] = hillProfile[i - 1];
      const [x1, y1] = hillProfile[i];
      if (x <= x1) {
        const t = (x - x0) / (x1 - x0);
        return y0 + (y1 - y0) * t * t * (3 - 2 * t);
      }
    }
    return hillProfile[hillProfile.length - 1][1];
  };
  const trackY = (x) => 648 - (x - 1150) * (208 / 280);
  const tx1 = 1150;
  const ty1 = 648;
  const tx2 = 1430;
  const ty2 = 440;
  let houses = "";
  for (let i = 0; i < 56; i += 1) {
    const hx = 1094 + random() * 528;
    const sy = surface(hx);
    if (hx < 1474 && Math.abs(sy - trackY(hx)) < 34) continue;
    const hw = 15 + random() * 14;
    const hh = 13 + random() * 12;
    const row = random() < 0.5 ? 1 : 0;
    const base = sy + 11 + row * 21;
    if (base > 752) continue;
    houses += wellyHouse(hx - hw / 2, base, hw, hh, houseFills[i % houseFills.length], roofFills[(i + 1) % roofFills.length], i + row);
  }
  const hillRoad = `<path d="M1090 566 C 1170 548 1244 512 1326 480 C 1410 452 1500 440 1612 448" fill="none" stroke="var(--c-light)" stroke-width="3" opacity=".3"/><path d="M1108 590 C 1196 574 1272 540 1352 508 C 1430 480 1520 468 1612 472" fill="none" stroke="var(--c-light)" stroke-width="2.4" opacity=".2"/>`;
  let track = "";
  for (let i = 0; i <= 28; i += 1) {
    const t = i / 28;
    const px = tx1 + (tx2 - tx1) * t;
    const py = ty1 + (ty2 - ty1) * t;
    track += `<path d="M${n(px - 4)} ${n(py - 5)} L${n(px + 4)} ${n(py + 5)}" stroke="var(--c-dark)" stroke-width="2.2" opacity=".55"/>`;
  }
  track += `<path d="M${tx1 - 3} ${ty1 - 4} L${tx2 - 3} ${ty2 - 4} M${tx1 + 3} ${ty1 + 4} L${tx2 + 3} ${ty2 + 4}" stroke="var(--c-steel2)" stroke-width="3" fill="none"/>`;
  track += `<path d="M${tx1} ${ty1 - 8} L${tx2} ${ty2 - 8}" stroke="var(--c-dark)" stroke-width="1.6" opacity=".55" fill="none"/>`;
  const cableCar = (t, side) => {
    const cx = tx1 + (tx2 - tx1) * t + side * 3;
    const cy = ty1 + (ty2 - ty1) * t + side * 3;
    return `<g transform="translate(${n(cx)} ${n(cy)}) rotate(-36.6) scale(1.14)">
      <rect x="-34" y="-24" width="68" height="40" rx="6" fill="var(--c-cable)"/>
      <rect x="-34" y="-24" width="68" height="7" rx="3" fill="var(--c-light)" opacity=".35"/>
      <rect x="-34" y="6" width="68" height="10" rx="4" fill="var(--c-dark)" opacity=".32"/>
      <g class="win-glass"><rect x="-27" y="-15" width="15" height="15" rx="2"/><rect x="-8" y="-15" width="15" height="15" rx="2"/><rect x="11" y="-15" width="15" height="15" rx="2"/></g>
      <g class="win-lit"><rect x="-27" y="-15" width="15" height="15" rx="2"/><rect x="-8" y="-15" width="15" height="15" rx="2"/><rect x="11" y="-15" width="15" height="15" rx="2"/></g>
      <rect x="-30" y="2" width="60" height="4" rx="2" fill="var(--c-yellow)"/>
      <path d="M-18 -24 V-31 H18 V-24 M0 -31 V-39" fill="none" stroke="var(--c-dark)" stroke-width="2.8"/>
      <circle class="lamp" cx="27" cy="-7" r="2.6"/>
    </g>`;
  };
  return `<g id="l-city-far">
    ${skyline({ x: 420, end: 1010, base: 746, minW: 26, maxW: 54, minH: 54, maxH: 180, fills: ["var(--c-far2)", "var(--c-mid2)", "var(--c-far)"], win: true, winX: 14, winY: 21, seed: 1839 })}
    <g>
      <rect x="742" y="452" width="54" height="294" fill="var(--c-glass2)"/>
      <rect x="742" y="452" width="16" height="294" fill="var(--c-light)" opacity=".35"/>
      <rect x="784" y="452" width="12" height="294" fill="var(--c-dark)" opacity=".2"/>
      <path d="M742 452 L769 420 L796 452 Z" fill="var(--c-steel)"/>
      <path d="M769 420 V392" stroke="var(--c-steel2)" stroke-width="2.6"/>
      <circle class="lamp" cx="769" cy="389" r="3.2"/>
      ${facade(748, 468, 42, 266, { cols: 3, rows: 14, mx: 3, my: 5, gx: 4, gy: 6, lit: 0.45, seed: 1841 })}
      <g class="lights-layer">${facade(748, 468, 42, 266, { cols: 3, rows: 14, mx: 3, my: 5, gx: 4, gy: 6, lit: 0.85, seed: 1842 })}</g>
    </g>
    <g>
      <rect x="598" y="486" width="42" height="260" fill="var(--c-mid)"/>
      <rect x="598" y="486" width="12" height="260" fill="var(--c-light)" opacity=".4"/>
      <path d="M598 486 L619 462 L640 486 Z" fill="var(--c-roof)"/>
      <rect x="602" y="470" width="34" height="10" fill="var(--c-steel)"/>
      ${facade(603, 500, 32, 234, { cols: 3, rows: 12, mx: 3, my: 5, gx: 3.6, gy: 6, lit: 0.42, seed: 1844 })}
    </g>
    <g>
      <rect x="852" y="560" width="70" height="186" fill="var(--c-mid2)"/>
      <rect x="852" y="560" width="70" height="7" fill="var(--c-light)" opacity=".4"/>
      <rect x="852" y="560" width="14" height="186" fill="var(--c-light)" opacity=".2"/>
      ${facade(858, 574, 58, 164, { cols: 5, rows: 8, mx: 3, my: 4, gx: 4, gy: 6, lit: 0.45, seed: 1846 })}
      <g class="lights-layer">${facade(858, 574, 58, 164, { cols: 5, rows: 8, mx: 3, my: 4, gx: 4, gy: 6, lit: 0.85, seed: 1847 })}</g>
    </g>
    <g>
      <rect x="930" y="608" width="86" height="138" fill="var(--c-mid)"/>
      <rect x="930" y="608" width="86" height="6" fill="var(--c-light)" opacity=".45"/>
      <path d="M926 608 H1020 L1008 592 H938 Z" fill="var(--c-roof)"/>
      ${facade(938, 622, 70, 116, { cols: 6, rows: 6, mx: 3, my: 4, gx: 4, gy: 6, lit: 0.48, seed: 1848 })}
    </g>
    ${hillRoad}
    <g>
      <rect x="1130" y="634" width="66" height="30" fill="var(--c-mid)"/>
      <rect x="1130" y="634" width="66" height="5" fill="var(--c-light)" opacity=".5"/>
      <path d="M1124 636 L1163 614 L1202 636 Z" fill="var(--c-roof2)"/>
      <rect class="win-glass" x="1138" y="644" width="18" height="12"/>
      <rect class="win-lit" x="1138" y="644" width="18" height="12"/>
      <rect x="1166" y="642" width="20" height="22" fill="var(--c-dark)" opacity=".7"/>
      <rect x="1142" y="626" width="42" height="8" rx="2" fill="var(--c-cable)"/>
      <g fill="var(--c-light)"><rect x="1147" y="628" width="5" height="4" rx="1"/><rect x="1156" y="628" width="5" height="4" rx="1"/><rect x="1165" y="628" width="5" height="4" rx="1"/><rect x="1174" y="628" width="5" height="4" rx="1"/></g>
    </g>
    ${houses}
    ${track}
    ${cableCar(0.3, -1)}
    ${cableCar(0.68, 1)}
    <g>
      <rect x="1424" y="396" width="64" height="40" fill="var(--c-white)"/>
      <rect x="1424" y="396" width="64" height="5" fill="var(--c-light)" opacity=".7"/>
      <path d="M1416 398 L1456 372 L1496 398 Z" fill="var(--c-roof2)"/>
      <rect class="win-glass" x="1434" y="408" width="14" height="14"/><rect class="win-glass" x="1460" y="408" width="14" height="14"/>
      <rect class="win-lit" x="1434" y="408" width="14" height="14"/><rect class="win-lit" x="1460" y="408" width="14" height="14"/>
      <rect x="1408" y="436" width="96" height="8" fill="var(--c-stone2)"/>
    </g>
    <g>
      <rect x="1112" y="614" width="56" height="34" fill="var(--c-stone)"/>
      <path d="M1104 616 L1140 592 L1176 616 Z" fill="var(--c-roof)"/>
      <rect class="win-glass" x="1120" y="624" width="16" height="14"/><rect class="win-lit" x="1120" y="624" width="16" height="14"/>
      <rect class="win-glass" x="1144" y="624" width="16" height="14"/>
    </g>
  </g>`;
}

function wellingtonMid() {
  let gulls = "";
  for (const [gx, gy, gs] of [[420, 316, 1], [472, 292, 0.78], [530, 328, 0.9], [742, 258, 0.85], [1092, 306, 0.8], [1154, 282, 0.66], [868, 342, 0.7], [300, 250, 0.9], [1360, 280, 0.8], [610, 300, 0.6]]) {
    gulls += `<path d="M${n(gx - 11 * gs)} ${n(gy + 3 * gs)} Q${n(gx - 5 * gs)} ${n(gy - 6 * gs)} ${gx} ${gy} Q${n(gx + 5 * gs)} ${n(gy - 6 * gs)} ${n(gx + 11 * gs)} ${n(gy + 3 * gs)}" fill="none" stroke="var(--c-white)" stroke-width="${n(2.6 * gs)}" stroke-linecap="round" opacity=".82"/>`;
  }
  return `<g id="l-city-mid">
    ${gulls}
    <g>
      <ellipse class="lamp-glow" cx="660" cy="672" rx="230" ry="96" opacity=".5"/>
      <rect x="450" y="722" width="432" height="8" fill="var(--c-stone2)"/>
      <rect x="450" y="722" width="432" height="3" fill="var(--c-light)" opacity=".5"/>
      <rect x="458" y="730" width="416" height="10" fill="var(--c-stone)"/>
      <rect x="466" y="640" width="54" height="82" fill="var(--c-stone2)"/>
      <rect x="466" y="640" width="54" height="6" fill="var(--c-light)" opacity=".4"/>
      <g fill="var(--c-stone)"><path d="M474 712 V682 Q487 670 500 682 V712 Z"/><path d="M506 712 V682 Q519 670 532 682 V712 Z"/></g>
      <path d="M520 722 L520 648 C 580 612 640 596 700 598 C 770 600 822 624 848 660 L848 722 Z" fill="var(--c-stone)"/>
      <path d="M700 598 C 770 600 822 624 848 660 L848 722 L780 722 C 790 692 776 650 700 620 Z" fill="var(--c-stone2)" opacity=".55"/>
      <path d="M514 650 C 576 612 640 592 700 594 C 772 596 826 620 854 660" fill="none" stroke="var(--c-dark)" stroke-width="5" opacity=".5"/>
      <path d="M520 652 C 580 616 640 598 700 600 C 770 602 820 626 846 662" fill="none" stroke="var(--c-light)" stroke-width="3" opacity=".5"/>
      <g fill="var(--c-dark)" opacity=".55">${[0, 1, 2, 3, 4, 5, 6].map((i) => `<rect x="${n(660 + i * 13)}" y="628" width="8.5" height="8" rx="1.6"/>`).join("")}</g>
      <g class="lights-layer" fill="#ffe3a0">${[0, 1, 2, 3, 4, 5, 6].map((i) => `<rect x="${n(660 + i * 13)}" y="628" width="8.5" height="8" rx="1.6"/>`).join("")}</g>
      ${facade(548, 646, 276, 60, { cols: 13, rows: 2, mx: 4, my: 4, gx: 4, gy: 5, lit: 0.5, seed: 1850 })}
      <g fill="var(--c-dark)" opacity=".3"><rect x="540" y="648" width="6" height="64"/><rect x="826" y="654" width="6" height="58"/><rect x="684" y="644" width="5" height="66"/></g>
      <rect x="558" y="662" width="12" height="44" fill="var(--c-accent3)"/>
      <rect x="574" y="662" width="12" height="44" fill="var(--c-yellow)"/>
      <rect x="590" y="662" width="12" height="44" fill="var(--c-teal)"/>
      <rect x="606" y="662" width="12" height="44" fill="var(--c-red)"/>
      <rect x="622" y="704" width="150" height="8" rx="3" fill="var(--c-dark)"/>
      <rect x="622" y="704" width="150" height="3" rx="1.5" fill="var(--c-light)" opacity=".5"/>
      <path d="M634 712 V724 M760 712 V724" stroke="var(--c-dark)" stroke-width="4"/>
      <rect class="win-glass" x="638" y="708" width="118" height="14"/>
      <rect class="win-lit" x="638" y="708" width="118" height="14"/>
      <rect x="800" y="710" width="34" height="12" fill="var(--c-dark)" opacity=".7"/>
      <circle class="lamp" cx="817" cy="716" r="3"/>
      <path d="M852 722 V686" stroke="var(--c-steel2)" stroke-width="3"/>
      <path d="M852 688 L888 694 L852 702 Z" fill="var(--c-teal)"/>
    </g>
    <g>
      <ellipse class="lamp-glow" cx="986" cy="666" rx="86" ry="96" opacity=".5"/>
      <rect x="918" y="734" width="136" height="8" fill="var(--c-stone2)"/>
      <rect x="918" y="734" width="136" height="3" fill="var(--c-light)" opacity=".5"/>
      <rect x="927" y="696" width="118" height="38" rx="17" fill="var(--c-stone)"/>
      <rect x="1002" y="696" width="43" height="38" rx="17" fill="var(--c-dark)" opacity=".16"/>
      <rect x="937" y="664" width="98" height="34" rx="15" fill="var(--c-stone)"/>
      <rect x="997" y="664" width="38" height="34" rx="15" fill="var(--c-dark)" opacity=".16"/>
      <rect x="947" y="636" width="78" height="30" rx="13" fill="var(--c-stone)"/>
      <rect x="957" y="612" width="58" height="26" rx="11" fill="var(--c-stone)"/>
      <rect x="967" y="592" width="38" height="22" rx="10" fill="var(--c-stone)"/>
      <ellipse cx="986" cy="592" rx="19" ry="5" fill="var(--c-stone2)"/>
      <path d="M986 588 V554" stroke="var(--c-steel2)" stroke-width="2.6"/>
      <path d="M986 556 L1012 562 L986 570 Z" fill="var(--c-blue)"/>
      <g fill="var(--c-red)"><circle cx="991" cy="562" r="1.6"/><circle cx="996" cy="565" r="1.3"/><circle cx="1002" cy="562.6" r="1.2"/></g>
      <g class="win-glass"><rect x="938" y="706" width="84" height="7" rx="3.5"/><rect x="948" y="674" width="68" height="6" rx="3"/><rect x="957" y="646" width="52" height="6" rx="3"/><rect x="966" y="622" width="36" height="5" rx="2.5"/></g>
      <g class="win-lit"><rect x="938" y="706" width="84" height="7" rx="3.5"/><rect x="948" y="674" width="68" height="6" rx="3"/><rect x="957" y="646" width="52" height="6" rx="3"/><rect x="966" y="622" width="36" height="5" rx="2.5"/><rect x="972" y="600" width="28" height="5" rx="2.5"/></g>
      <path d="M927 696 H1045 M937 664 H1035 M947 636 H1025 M957 612 H1015" stroke="var(--c-light)" stroke-width="2" opacity=".55"/>
      <path d="M931 734 V744 M1041 734 V744" stroke="var(--c-stone2)" stroke-width="4"/>
    </g>
    <g>
      <rect x="1076" y="628" width="58" height="122" fill="var(--c-glass2)"/>
      <rect x="1076" y="628" width="58" height="6" fill="var(--c-light)" opacity=".5"/>
      <rect x="1076" y="628" width="13" height="122" fill="var(--c-light)" opacity=".25"/>
      ${facade(1082, 640, 46, 104, { cols: 4, rows: 5, mx: 3, my: 4, gx: 4, gy: 6, lit: 0.5, seed: 1854 })}
      <rect x="1070" y="736" width="70" height="8" fill="var(--c-dark)" opacity=".55"/>
    </g>
  </g>`;
}

function wellingtonNear() {
  const random = rng(1840);
  let joints = "";
  for (let x = 24; x < 1640; x += 58) joints += `<path d="M${x} 744 V760 M${x + 29} 796 V812" stroke="var(--c-ground2)" stroke-width="1.6" opacity=".42"/>`;
  let dashes = "";
  for (let x = -10; x < 1640; x += 76) dashes += `<rect x="${x}" y="775" width="38" height="3.4" rx="1.6" fill="var(--c-light)" opacity=".55"/>`;
  const table = (tx, ty, s) => `<g transform="translate(${tx} ${ty}) scale(${s})">
      <ellipse cx="0" cy="1" rx="15" ry="3" fill="var(--c-dark)" opacity=".2"/>
      <rect x="-2" y="-14" width="4" height="14" fill="var(--c-dark)"/>
      <ellipse cx="0" cy="-15" rx="15" ry="4.4" fill="var(--c-light)"/>
      <ellipse cx="0" cy="-16.4" rx="14" ry="3.8" fill="var(--c-teal)"/>
      <rect x="-3" y="-23" width="6" height="7" rx="1.5" fill="var(--c-light)" opacity=".85"/>
      <path d="M-22 -3 L-19 -11 H-10 L-7 -3 M-8 -12 V-2 M-19.5 -12 V-2 M-19 -11 H-10" stroke="var(--c-dark)" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M22 -3 L19 -11 H10 L7 -3 M8 -12 V-2 M19.5 -12 V-2 M19 -11 H10" stroke="var(--c-dark)" stroke-width="2" fill="none" stroke-linecap="round"/>
    </g>`;
  const parasol = (px, py, s) => `<g transform="translate(${px} ${py}) scale(${s})">
      <rect x="-1.5" y="-52" width="3" height="52" fill="var(--c-steel2)"/>
      <path d="M-36 -50 Q 0 -72 36 -50 Q 18 -44 0 -50 Q -18 -44 -36 -50 Z" fill="var(--c-red)"/>
      <path d="M-12 -52 Q 0 -70 12 -52 Q 0 -46 -12 -52 Z" fill="var(--c-light)"/>
      <circle class="lamp" cx="0" cy="-43" r="3"/>
      <ellipse class="lamp-glow" cx="0" cy="-44" rx="28" ry="18"/>
    </g>`;
  const bench = (bx, by) => `<g transform="translate(${bx} ${by})"><ellipse cx="0" cy="1" rx="34" ry="4" fill="var(--c-dark)" opacity=".18"/><rect x="-32" y="-16" width="64" height="5" rx="2" fill="var(--c-wood)"/><rect x="-32" y="-24" width="64" height="5" rx="2" fill="var(--c-wood)"/><path d="M-26 0 V-18 M26 0 V-18 M-26 -18 V-25 M26 -18 V-25" stroke="var(--c-dark)" stroke-width="3.4" stroke-linecap="round"/></g>`;
  return `<g id="l-city-near">
    <rect x="-40" y="740" width="1680" height="20" fill="var(--c-quay)"/>
    <rect x="-40" y="740" width="1680" height="4" fill="var(--c-light)" opacity=".5"/>
    <rect x="-40" y="760" width="1680" height="4" fill="var(--c-stone2)"/>
    <rect x="-40" y="764" width="1680" height="26" fill="var(--c-ground2)"/>
    <rect x="-40" y="764" width="1680" height="2.4" fill="var(--c-dark)" opacity=".25"/>
    <rect x="-40" y="790" width="1680" height="4" fill="var(--c-stone2)"/>
    <rect x="-40" y="794" width="1680" height="20" fill="var(--c-quay)"/>
    <rect x="-40" y="794" width="1680" height="4" fill="var(--c-light)" opacity=".5"/>
    <g>${joints}</g>
    <g>${dashes}</g>
    ${puddles([[468, 806, 34, 4], [806, 808, 38, 4.4], [1206, 805, 30, 3.8]])}
    <g>
      <ellipse cx="188" cy="810" rx="150" ry="6" fill="var(--c-dark)" opacity=".18"/>
      <rect x="46" y="756" width="288" height="54" fill="var(--c-wood)"/>
      <rect x="46" y="756" width="288" height="6" fill="var(--c-light)" opacity=".3"/>
      <path d="M38 758 L70 734 H310 L342 758 Z" fill="var(--c-roof)"/>
      <path d="M38 758 L70 734 H310 L342 758" fill="none" stroke="var(--c-light)" stroke-width="3" opacity=".4"/>
      <rect x="60" y="762" width="70" height="34" rx="2" fill="var(--c-dark)" opacity=".7"/>
      <rect class="win-glass" x="63" y="765" width="64" height="28" rx="1.5"/>
      <rect class="win-lit" x="63" y="765" width="64" height="28" rx="1.5"/>
      <rect x="144" y="762" width="84" height="34" rx="2" fill="var(--c-dark)" opacity=".7"/>
      <rect class="win-glass" x="147" y="765" width="78" height="28" rx="1.5"/>
      <rect class="win-lit" x="147" y="765" width="78" height="28" rx="1.5"/>
      <path d="M186 765 V793" stroke="var(--c-dark)" stroke-width="2.4" opacity=".7"/>
      <rect x="244" y="760" width="34" height="50" fill="var(--c-dark)" opacity=".75"/>
      <rect x="250" y="766" width="22" height="20" fill="var(--c-wood)"/>
      <rect class="win-glass" x="250" y="766" width="22" height="20"/>
      <rect class="win-lit" x="250" y="766" width="22" height="20"/>
      <rect x="292" y="766" width="30" height="14" rx="2" fill="var(--c-yellow)"/>
      <rect x="292" y="766" width="30" height="4" rx="2" fill="var(--c-light)" opacity=".5"/>
      <ellipse class="lamp-glow" cx="180" cy="776" rx="130" ry="34"/>
    </g>
    <g transform="translate(600 788)">
      <ellipse cx="0" cy="1" rx="112" ry="6" fill="var(--c-dark)" opacity=".25"/>
      <rect x="-108" y="-44" width="216" height="40" rx="7" fill="var(--c-yellow)"/>
      <rect x="-108" y="-44" width="216" height="8" rx="4" fill="var(--c-light)" opacity=".5"/>
      <rect x="-108" y="-18" width="216" height="8" fill="var(--c-dark)" opacity=".75"/>
      <g class="win-glass"><rect x="-98" y="-36" width="26" height="16" rx="2"/><rect x="-68" y="-36" width="26" height="16" rx="2"/><rect x="-38" y="-36" width="26" height="16" rx="2"/><rect x="-8" y="-36" width="26" height="16" rx="2"/><rect x="22" y="-36" width="26" height="16" rx="2"/><rect x="52" y="-36" width="26" height="16" rx="2"/></g>
      <g class="win-lit"><rect x="-98" y="-36" width="26" height="16" rx="2"/><rect x="-68" y="-36" width="26" height="16" rx="2"/><rect x="-38" y="-36" width="26" height="16" rx="2"/><rect x="-8" y="-36" width="26" height="16" rx="2"/><rect x="22" y="-36" width="26" height="16" rx="2"/><rect x="52" y="-36" width="26" height="16" rx="2"/></g>
      <rect x="84" y="-38" width="20" height="24" rx="2" fill="var(--c-dark)" opacity=".75"/>
      <rect class="win-glass" x="86" y="-35" width="16" height="18" rx="1.5"/>
      <rect class="win-lit" x="86" y="-35" width="16" height="18" rx="1.5"/>
      <circle cx="-84" cy="-1" r="10" fill="var(--c-dark)"/><circle cx="-84" cy="-1" r="4.4" fill="var(--c-steel)"/>
      <circle cx="84" cy="-1" r="10" fill="var(--c-dark)"/><circle cx="84" cy="-1" r="4.4" fill="var(--c-steel)"/>
      <circle class="lamp" cx="104" cy="-12" r="3.4"/>
      <circle class="lamp" cx="-104" cy="-12" r="3.2"/>
    </g>
    <g>
      <ellipse cx="420" cy="812" rx="38" ry="4.4" fill="var(--c-dark)" opacity=".2"/>
      <rect x="388" y="798" width="64" height="14" rx="1.5" fill="var(--c-stone2)"/>
      <rect x="388" y="798" width="64" height="4" rx="1.5" fill="var(--c-light)" opacity=".45"/>
      <path d="M422 798 C 420 784 410 772 396 766 C 384 760 376 748 382 736 C 388 724 404 720 416 726 C 430 733 434 750 424 760 C 416 768 402 766 398 756 C 395 748 402 742 410 744" fill="none" stroke="var(--c-teal)" stroke-width="7" stroke-linecap="round"/>
      <path d="M422 798 C 420 784 410 772 396 766 C 384 760 376 748 382 736 C 388 724 404 720 416 726" fill="none" stroke="var(--c-light)" stroke-width="2" stroke-linecap="round" opacity=".45"/>
      <path d="M408 798 V782 C 408 774 426 774 426 784 V798 Z" fill="var(--c-steel2)"/>
      <rect x="408" y="800" width="24" height="5" rx="1.5" fill="var(--c-accent2)"/>
    </g>
    ${parasol(586, 808, 0.82)}
    ${table(568, 810, 0.72)}
    ${table(606, 810, 0.72)}
    <g transform="translate(1016 812)">
      <ellipse cx="0" cy="2" rx="30" ry="4" fill="var(--c-dark)" opacity=".2"/>
      <rect x="-26" y="-28" width="52" height="28" rx="4" fill="var(--c-teal)"/>
      <rect x="-26" y="-28" width="52" height="6" rx="3" fill="var(--c-light)" opacity=".4"/>
      <rect class="win-glass" x="-22" y="-20" width="22" height="12" rx="2"/>
      <path d="M-30 -28 H30 L26 -40 H-26 Z" fill="var(--c-red)"/>
      <circle cx="-14" cy="0" r="6.5" fill="var(--c-dark)"/><circle cx="14" cy="0" r="6.5" fill="var(--c-dark)"/>
      <circle cx="-14" cy="0" r="2.6" fill="var(--c-steel)"/><circle cx="14" cy="0" r="2.6" fill="var(--c-steel)"/>
      <rect x="12" y="-18" width="8" height="12" rx="1.5" fill="var(--c-accent2)"/>
      <circle class="lamp" cx="22" cy="-34" r="3"/>
      <ellipse class="lamp-glow" cx="0" cy="-26" rx="34" ry="22"/>
    </g>
    ${bench(946, 812)}
    ${bench(1434, 812)}
    ${wellingtonNearDecor()}
    <path d="M${-40} 812 H${1640}" stroke="var(--c-dark)" stroke-width="2" opacity=".25"/>
  </g>`;
}

function wellingtonNearDecor() {
  let bollards = "";
  for (let x = 76; x < 1620; x += 92) bollards += `<rect x="${x}" y="800" width="7" height="12" rx="2.5" fill="var(--c-steel2)"/><rect x="${x - 1}" y="798" width="9" height="4" rx="2" fill="var(--c-steel)"/>`;
  const gull = (gx, gy, gf) => `<g transform="translate(${gx} ${gy}) scale(${gf} 1)"><ellipse cx="0" cy="-8" rx="9" ry="5.5" fill="var(--c-white)"/><path d="M-6 -9 C -2 -14 4 -14 8 -10 Z" fill="var(--c-mid2)"/><circle cx="7" cy="-15" r="4.2" fill="var(--c-white)"/><circle cx="9" cy="-16" r="0.9" fill="var(--c-dark)"/><path d="M11 -15 L17 -14 L11 -12.6 Z" fill="var(--c-accent2)"/><path d="M-7 -5 V0 M-2 -5 V0" stroke="var(--c-accent2)" stroke-width="1.8"/></g>`;
  return `
    <g>${bollards}</g>
    ${roundTree(14, 812, 0.62)}
    ${blossomTree(356, 812, 0.54)}
    ${roundTree(860, 812, 0.52)}
    ${blossomTree(1108, 812, 0.58)}
    ${roundTree(1300, 812, 0.56)}
    ${roundTree(1502, 812, 0.66)}
    ${roundTree(1594, 812, 0.8)}
    ${lampPost(270, 812, 0.8, { side: 1 })}
    ${lampPost(462, 812, 0.82, { side: -1 })}
    ${lampPost(816, 812, 0.8, { side: 1 })}
    ${lampPost(1040, 812, 0.8, { side: -1 })}
    ${lampPost(1236, 812, 0.82, { side: 1 })}
    ${lampPost(1468, 812, 0.8, { side: -1 })}
    ${lampPost(1560, 812, 0.86, { side: 1 })}
    ${person(380, 812, 0.78)}
    ${person(448, 813, 0.66, "var(--c-teal)")}
    ${person(500, 811, 0.72)}
    ${person(742, 812, 0.76, "var(--c-red)")}
    ${person(778, 811, 0.62, "var(--c-yellow)")}
    ${person(904, 812, 0.7)}
    ${person(984, 813, 0.62, "var(--c-teal)")}
    ${person(1052, 811, 0.72)}
    ${person(1176, 812, 0.68, "var(--c-red)")}
    ${person(1266, 812, 0.62)}
    ${person(1386, 812, 0.76, "var(--c-yellow)")}
    ${person(1452, 811, 0.6)}
    ${person(1538, 812, 0.7, "var(--c-teal)")}
    ${gull(728, 806, 1)}
    ${gull(1416, 806, -1)}
    ${gull(1558, 803, 0.8)}
    ${gull(96, 806, 0.9)}
  `;
}

function wellingtonFront() {
  const random = rng(1842);
  let waves = "";
  for (let i = 0; i < 24; i += 1) waves += `<path d="M${n(40 + random() * 1500)} ${n(828 + random() * 66)} h${n(24 + random() * 40)}" stroke="var(--c-water2)" stroke-width="2.4" stroke-linecap="round" opacity="${n(0.2 + random() * 0.2)}"/>`;
  let glints = "";
  for (let i = 0; i < 26; i += 1) glints += `<circle cx="${n(50 + random() * 1500)}" cy="${n(822 + random() * 72)}" r="${n(1.2 + random() * 1.8)}" fill="var(--c-white)" opacity="${n(0.35 + random() * 0.4)}"/>`;
  let railPosts = "";
  for (let x = 28; x < 1620; x += 42) railPosts += `<path d="M${x} 800 V814" stroke="var(--c-steel2)" stroke-width="2.4"/>`;
  let ferryLower = "";
  for (let i = 0; i < 7; i += 1) ferryLower += `<rect x="${-64 + i * 19}" y="-27" width="14" height="11" rx="2"/>`;
  let ferryUpper = "";
  for (let i = 0; i < 5; i += 1) ferryUpper += `<rect x="${-44 + i * 19}" y="-47" width="14" height="8" rx="2"/>`;
  return `<g id="l-city-front">
    <rect x="-40" y="814" width="1680" height="90" fill="var(--c-water)"/>
    <rect x="-40" y="814" width="1680" height="6" fill="var(--c-light)" opacity=".25"/>
    <rect x="-40" y="850" width="1680" height="54" fill="var(--c-water2)" opacity=".55"/>
    <g fill="none" stroke="var(--c-water2)" stroke-width="3" opacity=".32">
      <path d="M-40 832 Q 200 826 440 832 T 920 832 T 1400 832 T 1680 832"/>
      <path d="M-40 866 Q 260 860 560 866 T 1100 866 T 1680 866"/>
    </g>
    <g fill="none" stroke="var(--water-shine)" stroke-width="2.4" stroke-linecap="round" opacity=".5">
      <path class="water-shimmer" style="--delay:-1s" d="M128 842 H210"/>
      <path class="water-shimmer" style="--delay:-3.2s" d="M300 860 H372"/>
      <path class="water-shimmer" style="--delay:-2s" d="M470 836 H540"/>
      <path class="water-shimmer" style="--delay:-4.4s" d="M560 874 H638"/>
      <path class="water-shimmer" style="--delay:-1.7s" d="M820 844 H886"/>
      <path class="water-shimmer" style="--delay:-5s" d="M1230 850 H1310"/>
      <path class="water-shimmer" style="--delay:-2.8s" d="M1400 840 H1480"/>
      <path class="water-shimmer" style="--delay:-3.8s" d="M1492 876 H1568"/>
      <path class="water-shimmer" style="--delay:-2.4s" d="M90 878 H162"/>
    </g>
    <g>${waves}</g>
    <g>${glints}</g>
    <ellipse id="l-lake-reflection" cx="0" cy="858" rx="66" ry="94" fill="url(#l-glow-reflection)"/>
    <g>${railPosts}</g>
    <path d="M-40 800 H1640" stroke="var(--c-steel2)" stroke-width="2.2" opacity=".75"/>
    <g transform="translate(1034 878) scale(1.12)">
      <path d="M-132 10 C -104 2 -86 0 -74 0" fill="none" stroke="var(--c-light)" stroke-width="2.6" opacity=".45"/>
      <ellipse cx="0" cy="18" rx="104" ry="7" fill="var(--c-dark)" opacity=".25"/>
      <path d="M-92 0 H92 L76 17 H-78 Z" fill="var(--c-ferry)"/>
      <path d="M-92 0 H92 L88 5 H-90 Z" fill="var(--c-ferry2)"/>
      <path d="M-78 12 H76 L70 17 H-72 Z" fill="var(--c-ferry2)" opacity=".9"/>
      <path d="M-88 5 H88" stroke="var(--c-ferry3)" stroke-width="3"/>
      <rect x="-80" y="-34" width="160" height="34" rx="4" fill="var(--c-ferry)"/>
      <rect x="-80" y="-14" width="160" height="8" fill="var(--c-ferry2)"/>
      <rect x="-80" y="-34" width="160" height="4" rx="2" fill="var(--c-light)" opacity=".6"/>
      <g class="win-glass">${ferryLower}</g>
      <g class="win-lit">${ferryLower}</g>
      <rect x="-62" y="-52" width="124" height="18" rx="4" fill="var(--c-ferry)"/>
      <rect x="-62" y="-52" width="124" height="4" rx="2" fill="var(--c-ferry3)"/>
      <g class="win-lit">${ferryUpper}</g>
      <path d="M-60 -52 V-58 M-36 -52 V-58 M-12 -52 V-58 M12 -52 V-58 M36 -52 V-58 M60 -52 V-58" stroke="var(--c-steel2)" stroke-width="1.6" opacity=".7"/>
      <path d="M-60 -58 H60" stroke="var(--c-steel2)" stroke-width="1.8" opacity=".8"/>
      <rect x="-12" y="-66" width="24" height="14" rx="2" fill="var(--c-ferry2)"/>
      <rect x="-4" y="-61" width="8" height="4" fill="var(--c-ferry3)"/>
      <path d="M64 -52 V-78" stroke="var(--c-steel2)" stroke-width="2.4"/>
      <rect x="64" y="-78" width="26" height="14" fill="var(--c-ferry2)"/>
      <path d="M64 -78 h9 v7 h-9 Z" fill="var(--c-ferry3)" opacity=".9"/>
      <circle cx="-82" cy="-24" r="5" fill="none" stroke="var(--c-ferry3)" stroke-width="3"/>
      <g class="lamp"><circle cx="-76" cy="-8" r="3.2"/><circle cx="76" cy="-8" r="3.2"/></g>
    </g>
    ${sailboat(300, 872, 0.64)}
    ${sailboat(1372, 886, 0.5, { flip: true })}
    ${sailboat(760, 892, 0.36)}
    <g transform="translate(640 888)">
      <ellipse cx="0" cy="6" rx="34" ry="5" fill="var(--c-dark)" opacity=".22"/>
      <path d="M-34 0 C -20 8 20 8 34 0 C 22 -4 -22 -4 -34 0 Z" fill="var(--c-yellow)"/>
      <path d="M-34 0 C -20 4 20 4 34 0" fill="none" stroke="var(--c-dark)" stroke-width="2.4"/>
      <circle cx="2" cy="-18" r="6" fill="var(--c-dark)"/>
      <path d="M-4 -12 C -2 -6 6 -6 8 -12 L 12 -2 H -8 Z" fill="var(--c-red)"/>
      <path d="M14 -24 L28 2" stroke="var(--c-dark)" stroke-width="3" stroke-linecap="round"/>
    </g>
  </g>`;
}

function blackSwan(x, y, s = 1, flip = false) {
  const f = flip ? -1 : 1;
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${n(s * f)} ${n(s)})">
    <ellipse cx="0" cy="10" rx="40" ry="5" fill="var(--c-water2)" opacity=".45"/>
    <path d="M-36 2 C -30 -12 -10 -18 8 -14 C 22 -11 32 -4 40 2 C 26 8 2 10 -18 8 C -26 8 -32 6 -36 2 Z" fill="var(--c-dark)"/>
    <path d="M-22 -4 C -12 -12 4 -13 16 -8 C 6 -6 -8 -4 -20 0 Z" fill="var(--c-light)" opacity=".22"/>
    <path d="M-28 -2 C -40 -10 -44 -26 -38 -38 C -34 -46 -24 -48 -20 -42 C -17 -37 -20 -32 -25 -32 C -28 -32 -30 -28 -28 -22 C -25 -14 -20 -8 -14 -4 Z" fill="var(--c-dark)"/>
    <path d="M-39 -40 L-52 -37 L-40 -33 Z" fill="var(--c-red)"/>
    <circle cx="-34" cy="-42" r="1.6" fill="var(--c-light)"/>
    <path d="M-30 4 C -34 10 -40 12 -46 12" fill="none" stroke="var(--c-dark)" stroke-width="3" stroke-linecap="round"/>
  </g>`;
}

function eucalyptus(x, base, s = 1, o = {}) {
  const flip = o.flip ? -1 : 1;
  const delay = o.delay ?? -((x * 0.011) % 4).toFixed(2);
  const blobs = [[-58, -196, 40, 20], [-18, -222, 46, 22], [36, -204, 44, 21], [66, -170, 34, 17], [-44, -158, 36, 16], [10, -166, 42, 18], [-10, -244, 28, 14], [58, -132, 26, 13]];
  let leaves = "";
  blobs.forEach(([cx, cy, rx, ry], index) => {
    const cls = index % 3 === 0 ? "var(--c-euca3)" : index % 3 === 1 ? "var(--c-euca)" : "var(--c-euca2)";
    leaves += `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${cls}"/>`;
  });
  leaves += `<ellipse cx="-24" cy="-228" rx="20" ry="8" fill="var(--c-euca3)" opacity=".7"/><ellipse cx="30" cy="-210" rx="22" ry="8" fill="var(--c-euca3)" opacity=".55"/>`;
  let drips = "";
  for (const [dx, dy, len] of [[-74, -186, 34], [-36, -206, 30], [4, -204, 36], [42, -188, 30], [72, -160, 28], [-52, -148, 26], [22, -150, 28]]) {
    drips += `<path d="M${dx} ${dy} q -4 ${len * 0.5} 2 ${len}" fill="none" stroke="var(--c-euca2)" stroke-width="3" stroke-linecap="round" opacity=".85"/>`;
  }
  return `<g transform="translate(${n(x)} ${n(base)}) scale(${n(s * flip)} ${n(s)})"><g class="tree-sway" style="--delay:${delay}s"><ellipse cx="6" cy="2" rx="52" ry="8" fill="var(--c-dark)" opacity=".2"/><path d="M-12 0 C -8 -48 -18 -96 -8 -140 C -4 -164 6 -186 14 -206 M10 0 C 8 -52 16 -98 12 -142 C 10 -170 8 -188 14 -206" fill="none" stroke="var(--c-trunk)" stroke-width="9" stroke-linecap="round"/><path d="M-4 -40 C -2 -84 -10 -118 -4 -146" fill="none" stroke="var(--c-dark)" stroke-width="3" stroke-linecap="round" opacity=".25"/><path d="M2 -70 C -22 -92 -40 -112 -54 -136 M8 -104 C 30 -122 48 -144 58 -164 M12 -150 C 30 -168 46 -180 56 -196 M-2 -112 C -22 -128 -36 -144 -44 -162" fill="none" stroke="var(--c-trunk)" stroke-width="6" stroke-linecap="round"/>${leaves}${drips}</g></g>`;
}

function perthArt() {
  return `
  ${perthBack()}
  ${perthFar()}
  ${perthMid()}
  ${perthNear()}
  ${perthFront()}`;
}

function perthBack() {
  return `<g id="l-city-back">
    ${ridge([[-40, 590], [200, 560], [420, 580], [640, 548], [860, 574], [1080, 546], [1300, 570], [1640, 552]], 800, "var(--c-far)")}
    ${ridge([[-40, 652], [220, 622], [460, 638], [700, 608], [940, 632], [1180, 606], [1420, 630], [1640, 612]], 800, "var(--c-far2)", { opacity: 0.75 })}
    ${hill([[-40, 620], [140, 592], [320, 560], [500, 540], [620, 560], [720, 630], [780, 700], [800, 800], [-40, 800]], 800, "var(--c-hill)")}
    <path d="M-40 662 C 160 632 340 602 520 582 C 610 594 690 646 760 730 L 780 800 L -40 800 Z" fill="var(--c-hill2)" opacity=".55"/>
    <path d="M-40 620 C 140 592 320 560 500 540 C 556 548 604 566 644 594 C 516 578 340 602 140 654 L -40 692 Z" fill="var(--c-euca3)" opacity=".45"/>
  </g>`;
}

function perthFar() {
  const farGum = (x, y, s) => `<g transform="translate(${n(x)} ${n(y)}) scale(${n(s)})"><rect x="-2.5" y="-30" width="5" height="30" fill="var(--c-trunk)" opacity=".8"/><ellipse cx="-12" cy="-40" rx="18" ry="12" fill="var(--c-euca2)"/><ellipse cx="12" cy="-46" rx="20" ry="13" fill="var(--c-euca)"/><ellipse cx="0" cy="-58" rx="16" ry="11" fill="var(--c-euca3)" opacity=".85"/></g>`;
  const farGums = [[118, 600, 0.7], [166, 588, 0.86], [216, 574, 0.7], [262, 566, 0.8], [344, 558, 0.76], [396, 548, 0.9], [446, 542, 0.78], [498, 542, 0.88], [548, 552, 0.72], [596, 570, 0.82], [634, 594, 0.7]];
  let gumMarkup = "";
  for (const [gx, gy, gs] of farGums) gumMarkup += farGum(gx, gy, gs);
  return `<g id="l-city-far">
    <g>
      <rect x="40" y="708" width="330" height="34" fill="var(--c-water)" opacity=".9"/>
      <path d="M40 710 H370" stroke="var(--c-light)" stroke-width="2" opacity=".4"/>
      <path d="M60 742 H380" stroke="var(--c-water2)" stroke-width="3" opacity=".4"/>
      <rect x="70" y="700" width="12" height="42" fill="var(--c-far2)"/><rect x="330" y="700" width="12" height="42" fill="var(--c-far2)"/>
      <path d="M46 712 H364" stroke="var(--c-far2)" stroke-width="7"/>
      <path d="M76 712 Q 206 628 336 712" fill="none" stroke="var(--c-steel)" stroke-width="5"/>
      <path d="M108 712 L118 680 M142 712 L150 662 M172 712 L178 650 M206 712 V642 M240 712 L234 650 M270 712 L262 662 M304 712 L294 680" stroke="var(--c-steel)" stroke-width="2" opacity=".7"/>
      <rect x="52" y="720" width="20" height="10" rx="3" fill="var(--c-light)"/><rect x="120" y="726" width="24" height="8" rx="3" fill="var(--c-mid)"/>
    </g>
    ${gumMarkup}
    <g opacity=".9">
      <rect x="286" y="550" width="34" height="10" fill="var(--c-stone)"/>
      <rect x="294" y="536" width="18" height="14" fill="var(--c-stone2)"/>
      <path d="M296 536 L303 506 L310 536 Z" fill="var(--c-stone)"/>
      <rect x="300" y="530" width="6" height="10" fill="var(--c-accent3)"/>
    </g>
    ${perthTowers()}
    <g>
      <rect x="1064" y="684" width="70" height="62" fill="var(--c-mid2)"/>
      <rect x="1064" y="684" width="70" height="6" fill="var(--c-light)" opacity=".5"/>
      <rect x="1064" y="702" width="70" height="4" fill="var(--c-stone2)" opacity=".7"/>
      ${facade(1072, 694, 54, 46, { cols: 5, rows: 3, mx: 3, my: 3, gx: 4, gy: 4, lit: 0.46, seed: 2210 })}
      <path d="M1138 746 V712 L1152 698 L1166 712 V746 Z" fill="var(--c-mid)"/>
      <path d="M1134 714 L1152 694 L1170 714 Z" fill="var(--c-roof)"/>
      ${facade(1144, 720, 16, 20, { cols: 2, rows: 2, mx: 2, my: 2, gx: 3, gy: 3, lit: 0.5, seed: 2212 })}
      <rect x="1180" y="708" width="58" height="38" fill="var(--c-stone)"/>
      <rect x="1180" y="708" width="58" height="5" fill="var(--c-light)" opacity=".55"/>
      <path d="M1180 716 H1238" stroke="var(--c-stone2)" stroke-width="2" opacity=".7"/>
      ${facade(1186, 720, 46, 22, { cols: 5, rows: 2, mx: 3, my: 3, gx: 4, gy: 4, lit: 0.5, seed: 2214 })}
      <rect x="1238" y="722" width="40" height="24" fill="var(--c-far2)"/>
      <rect x="1244" y="688" width="46" height="58" fill="var(--c-glass2)" opacity=".85"/>
      ${facade(1248, 696, 38, 44, { cols: 4, rows: 3, mx: 2.4, my: 3, gx: 3.4, gy: 4, lit: 0.42, seed: 2216 })}
      <path d="M1244 688 L1267 672 L1290 688 Z" fill="var(--c-mid2)"/>
      <rect x="1300" y="716" width="30" height="30" fill="var(--c-mid2)"/>
    </g>
    <g fill="var(--c-far2)" opacity=".7">
      <rect x="380" y="700" width="30" height="46"/>
    </g>
    <g fill="var(--c-euca2)" opacity=".75">
      <ellipse cx="1120" cy="740" rx="18" ry="9"/><ellipse cx="1204" cy="742" rx="20" ry="8"/><ellipse cx="1310" cy="741" rx="18" ry="8"/>
    </g>
  </g>`;
}

function perthTowers() {
  const towerSpecs = [
    [486, 42, 190, 3, "var(--c-stone)"],
    [534, 34, 146, 1, "var(--c-glass2)"],
    [574, 48, 230, 0, "var(--c-glass)"],
    [628, 38, 172, 4, "var(--c-mid)"],
    [672, 60, 320, 0, "var(--c-stone)"],
    [738, 42, 236, 2, "var(--c-glass2)"],
    [786, 36, 166, 1, "var(--c-mid2)"],
    [828, 52, 280, 3, "var(--c-glass)"],
    [886, 42, 200, 5, "var(--c-mid)"],
    [934, 36, 252, 2, "var(--c-glass2)"],
    [976, 48, 156, 4, "var(--c-stone)"]
  ];
  let towers = "";
  towerSpecs.forEach(([x, w, h, crown, fill], index) => {
    const top = 746 - h;
    const shade = index % 2 === 0 ? "var(--c-glass2)" : "var(--c-mid2)";
    towers += `<rect x="${x}" y="${top}" width="${w}" height="${h}" fill="${fill}"/>`;
    towers += `<rect x="${x}" y="${top}" width="${n(w * 0.22)}" height="${h}" fill="var(--c-light)" opacity=".32"/>`;
    towers += `<rect x="${n(x + w * 0.78)}" y="${top}" width="${n(w * 0.22)}" height="${h}" fill="var(--c-dark)" opacity=".2"/>`;
    if (crown === 0) {
      towers += `<rect x="${x - 3}" y="${top - 6}" width="${w + 6}" height="7" fill="var(--c-light)" opacity=".55"/>`;
      towers += `<rect x="${n(x + w * 0.22)}" y="${top - 24}" width="${n(w * 0.56)}" height="19" fill="${shade}"/>`;
      towers += `<rect x="${n(x + w * 0.22)}" y="${top - 24}" width="${n(w * 0.56)}" height="4" fill="var(--c-light)" opacity=".45"/>`;
      towers += `<rect x="${n(x + w * 0.47)}" y="${top - 48}" width="3.4" height="25" fill="var(--c-steel2)"/>`;
      towers += `<circle class="lamp" cx="${n(x + w * 0.5)}" cy="${top - 50}" r="2.6"/>`;
    } else if (crown === 1) {
      towers += `<rect x="${x - 2}" y="${top - 5}" width="${w + 4}" height="6" fill="var(--c-light)" opacity=".5"/>`;
      towers += `<path d="M${x - 2} ${top + 2} L${n(x + w / 2)} ${top - 26} L${x + w + 2} ${top + 2} Z" fill="var(--c-roof)"/>`;
      towers += `<path d="M${x - 2} ${top + 2} L${n(x + w / 2)} ${top - 26} L${n(x + w * 0.5)} ${top + 2} Z" fill="var(--c-dark)" opacity=".22"/>`;
      towers += `<rect x="${n(x + w * 0.46)}" y="${top - 48}" width="3.2" height="24" fill="var(--c-steel2)"/>`;
    } else if (crown === 2) {
      towers += `<path d="M${x - 2} ${top + 4} L${x + w + 2} ${top - 24} L${x + w + 2} ${top + 4} Z" fill="${shade}"/>`;
      towers += `<path d="M${x - 2} ${top + 4} L${x + w + 2} ${top - 24}" fill="none" stroke="var(--c-light)" stroke-width="3" opacity=".55"/>`;
      towers += `<rect x="${x - 3}" y="${top - 2}" width="${w + 6}" height="6" fill="var(--c-light)" opacity=".45"/>`;
      towers += `<rect x="${n(x + w * 0.2)}" y="${top - 12}" width="2.8" height="12" fill="var(--c-steel2)"/>`;
    } else if (crown === 3) {
      towers += `<rect x="${n(x + w * 0.12)}" y="${top - 14}" width="${n(w * 0.76)}" height="15" fill="${shade}"/>`;
      towers += `<rect x="${n(x + w * 0.26)}" y="${top - 28}" width="${n(w * 0.48)}" height="15" fill="${fill}"/>`;
      towers += `<rect x="${n(x + w * 0.26)}" y="${top - 28}" width="${n(w * 0.48)}" height="4" fill="var(--c-light)" opacity=".55"/>`;
      towers += `<path d="M${n(x + w * 0.5)} ${top - 28} V${top - 62}" stroke="var(--c-steel2)" stroke-width="2.6"/>`;
      towers += `<path d="M${n(x + w * 0.5)} ${top - 44} H${n(x + w * 0.5 + 10)}" stroke="var(--c-steel2)" stroke-width="2"/>`;
    } else if (crown === 4) {
      towers += `<rect x="${x - 3}" y="${top - 5}" width="${w + 6}" height="6" fill="var(--c-steel2)"/>`;
      towers += `<path d="M${n(x + w * 0.1)} ${top} L${n(x + w / 2)} ${top - 30} L${n(x + w * 0.9)} ${top} Z" fill="var(--c-roof)"/>`;
      towers += `<path d="M${n(x + w / 2)} ${top - 30} V${top - 46}" stroke="var(--c-steel2)" stroke-width="2.4"/>`;
    } else {
      towers += `<rect x="${x - 3}" y="${top - 6}" width="${w + 6}" height="7" fill="var(--c-light)" opacity=".6"/>`;
      towers += `<path d="M${x} ${top} Q ${n(x + w / 2)} ${top - 34} ${x + w} ${top} Z" fill="${shade}"/>`;
      towers += `<path d="M${n(x + w * 0.08)} ${top - 2} Q ${n(x + w / 2)} ${top - 30} ${n(x + w * 0.92)} ${top - 2}" fill="none" stroke="var(--c-light)" stroke-width="2.4" opacity=".55"/>`;
      towers += `<rect x="${n(x + w * 0.28)}" y="${top - 30}" width="2.6" height="22" fill="var(--c-steel2)"/><rect x="${n(x + w * 0.68)}" y="${top - 30}" width="2.6" height="22" fill="var(--c-steel2)"/>`;
      towers += `<rect x="${n(x + w * 0.28)}" y="${top - 34}" width="${n(w * 0.4 + 2.6)}" height="5" fill="var(--c-steel2)" opacity=".8"/>`;
    }
    const cols = Math.max(2, Math.floor((w - 6) / 11));
    const rows = Math.max(3, Math.floor((h - 14) / 16));
    towers += facade(x + 3, top + 8, w - 6, h - 14, { cols, rows, mx: 2, my: 3, gx: 3, gy: 4, lit: 0.44, seed: 2000 + index * 37 });
    towers += `<g stroke="var(--c-light)" stroke-width="1.4" opacity=".2"><path d="M${x} ${n(top + h * 0.24)} H${x + w}"/><path d="M${x} ${n(top + h * 0.5)} H${x + w}"/><path d="M${x} ${n(top + h * 0.76)} H${x + w}"/></g>`;
  });
  return `<g>${towers}</g>`;
}

function perthMid() {
  let gulls = "";
  for (const [gx, gy, gs] of [[420, 330, 1], [468, 306, 0.8], [1268, 300, 0.9], [1322, 324, 0.72], [1578, 336, 0.85]]) {
    gulls += `<path d="M${n(gx - 11 * gs)} ${n(gy + 3 * gs)} Q ${n(gx - 5 * gs)} ${n(gy - 6 * gs)} ${gx} ${gy} Q ${n(gx + 5 * gs)} ${n(gy - 6 * gs)} ${n(gx + 11 * gs)} ${n(gy + 3 * gs)}" fill="none" stroke="var(--c-light)" stroke-width="${n(2.6 * gs)}" stroke-linecap="round" opacity=".82"/>`;
  }
  return `<g id="l-city-mid">
    <g>${gulls}</g>
    <g>
      <rect x="196" y="676" width="120" height="62" fill="var(--c-mid)"/>
      <rect x="196" y="676" width="120" height="5" fill="var(--c-light)" opacity=".5"/>
      <path d="M188 678 L256 656 L324 678 Z" fill="var(--c-roof)"/>
      ${facade(204, 688, 104, 40, { cols: 7, rows: 2, mx: 4, my: 4, gx: 5, gy: 5, lit: 0.5, seed: 2110 })}
      <rect x="324" y="690" width="152" height="48" fill="var(--c-stone)"/>
      <rect x="324" y="690" width="152" height="5" fill="var(--c-light)" opacity=".5"/>
      <path d="M316 692 L400 668 L484 692 Z" fill="var(--c-steel)"/>
      ${facade(332, 700, 136, 30, { cols: 9, rows: 1, mx: 4, my: 4, gx: 5, gy: 4, lit: 0.5, seed: 2112 })}
      <rect x="324" y="734" width="152" height="8" fill="var(--c-stone2)"/>
      <rect x="400" y="676" width="4" height="14" fill="var(--c-steel2)"/>
    </g>
    <g>
      <rect x="900" y="640" width="64" height="98" fill="var(--c-glass)"/>
      <rect x="900" y="640" width="16" height="98" fill="var(--c-light)" opacity=".3"/>
      <rect x="900" y="640" width="64" height="6" fill="var(--c-light)" opacity=".55"/>
      ${facade(906, 652, 52, 82, { cols: 4, rows: 5, mx: 3, my: 4, gx: 4, gy: 5, lit: 0.5, seed: 2114 })}
      <g class="lights-layer">${facade(906, 652, 52, 82, { cols: 4, rows: 5, mx: 3, my: 4, gx: 4, gy: 5, lit: 0.85, seed: 2115 })}</g>
    </g>
    <g>
      <path d="M556 732 H874 V744 H556 Z" fill="var(--c-water)"/>
      <path d="M566 738 h30 M640 738 h44 M740 738 h36 M820 738 h30" stroke="var(--c-light)" stroke-width="2" opacity=".45" stroke-linecap="round"/>
      <rect x="556" y="730" width="318" height="8" fill="var(--c-stone)"/>
      <rect x="556" y="730" width="318" height="3" fill="var(--c-light)" opacity=".6"/>
      <path d="M566 730 Q 714 588 862 730" fill="none" stroke="var(--c-steel)" stroke-width="7"/>
      <path d="M572 720 Q 714 590 858 722" fill="none" stroke="var(--c-light)" stroke-width="2.4" opacity=".6"/>
      <path d="M600 730 L606 702 M636 730 L640 676 M672 730 L674 656 M714 730 V644 M756 730 L754 656 M792 730 L788 676 M828 730 L822 702" stroke="var(--c-steel2)" stroke-width="2.2" opacity=".8"/>
      <path d="M566 730 V742 M862 730 V742" stroke="var(--c-stone2)" stroke-width="6"/>
      <path d="M560 730 H868" stroke="var(--c-steel2)" stroke-width="2.4"/>
    </g>
    ${perthBellTower()}
  </g>`;
}

function perthBellTower() {
  const sail = (bx1, bx2, baseY, tipX, tipY, fill, hi, bulge) => {
    const mx = (bx1 + bx2) / 2;
    const c1x = mx + (tipX - mx) * 0.16 - bulge;
    const c1y = baseY - (baseY - tipY) * 0.44;
    const c2x = tipX - bulge * 0.6 - (tipX - mx) * 0.08;
    const c2y = tipY + (baseY - tipY) * 0.26;
    return `<path d="M${n(bx1)} ${baseY} C ${n(c1x)} ${n(c1y)} ${n(c2x)} ${n(c2y)} ${n(tipX)} ${n(tipY)} C ${n(c2x + 10)} ${n(c2y + 9)} ${n(c1x + 13)} ${n(c1y + 12)} ${n(bx2)} ${baseY} Z" fill="${fill}" opacity=".9"/>` +
      `<path d="M${n(bx1)} ${baseY} C ${n(c1x)} ${n(c1y)} ${n(c2x)} ${n(c2y)} ${n(tipX)} ${n(tipY)}" fill="none" stroke="${hi}" stroke-width="2.2" opacity=".6"/>` +
      `<path d="M${n(mx)} ${baseY - 2} C ${n(mx + (tipX - mx) * 0.42 - bulge * 0.4)} ${n(baseY - (baseY - tipY) * 0.52)} ${n(tipX - 2)} ${n(tipY + 22)} ${n(tipX - 1)} ${n(tipY + 8)}" fill="none" stroke="${hi}" stroke-width="1.5" opacity=".45"/>`;
  };
  let mullions = "";
  for (let i = 0; i < 4; i += 1) mullions += `<path d="M${n(1398 + i * 8)} ${n(726 - i * 7)} V${n(668 + i * 2)}" stroke="var(--c-copper2)" stroke-width="1.6" opacity=".7"/>`;
  let shaftGlass = "";
  for (let i = 0; i < 3; i += 1) shaftGlass += `<rect class="win-glass" x="${1398 + i * 11}" y="672" width="8" height="50"/><rect class="win-lit" x="${1398 + i * 11}" y="672" width="8" height="50"/>`;
  const bell = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-7 0 C -7 -6 -5 -9 -4 -13 H4 C 5 -9 7 -6 7 0 Z" fill="var(--c-accent2)"/><path d="M-8 0 H8 V2.6 H-8 Z" fill="var(--c-accent3)"/><circle cx="0" cy="3.4" r="1.6" fill="var(--c-accent2)"/><circle cx="0" cy="-14" r="1.6" fill="var(--c-accent3)"/></g>`;
  return `<g>
    <ellipse class="lamp-glow" cx="1410" cy="592" rx="104" ry="118" opacity=".4"/>
    <rect x="1332" y="732" width="156" height="10" fill="var(--c-stone2)"/>
    <rect x="1332" y="732" width="156" height="3.4" fill="var(--c-light)" opacity=".55"/>
    <rect x="1348" y="718" width="124" height="14" fill="var(--c-stone)"/>
    <rect x="1348" y="718" width="124" height="4" fill="var(--c-light)" opacity=".5"/>
    ${sail(1352, 1362, 724, 1312, 574, "var(--c-copper2)", "var(--c-accent3)", -12)}
    ${sail(1458, 1468, 724, 1508, 580, "var(--c-copper2)", "var(--c-accent3)", 12)}
    ${sail(1376, 1386, 706, 1334, 530, "var(--c-copper)", "var(--c-light)", -8)}
    ${sail(1434, 1444, 706, 1486, 524, "var(--c-copper)", "var(--c-light)", 8)}
    ${sail(1394, 1402, 682, 1364, 494, "var(--c-copper)", "var(--c-light)", -4)}
    ${sail(1418, 1426, 682, 1458, 490, "var(--c-copper)", "var(--c-light)", 4)}
    ${sail(1404, 1416, 668, 1410, 466, "var(--c-copper2)", "var(--c-light)", 0)}
    <path d="M1392 730 L1384 662 L1392 600 H1428 L1436 662 L1428 730 Z" fill="var(--c-copper2)"/>
    <path d="M1398 730 L1392 662 L1398 602 H1416 L1420 662 L1418 730 Z" fill="var(--c-glass2)"/>
    <path d="M1398 730 L1392 662 L1398 602 H1404 L1402 662 L1408 730 Z" fill="var(--c-light)" opacity=".32"/>
    ${mullions}
    ${shaftGlass}
    <g stroke="var(--c-copper2)" stroke-width="2.2"><path d="M1394 668 H1426 M1393 700 H1427"/></g>
    <rect x="1382" y="594" width="56" height="72" rx="4" fill="var(--c-copper)"/>
    <rect x="1386" y="598" width="48" height="64" rx="3" fill="var(--c-dark)" opacity=".78"/>
    <g stroke="var(--c-copper2)" stroke-width="2.6"><path d="M1392 598 V662 M1404 598 V662 M1416 598 V662 M1428 598 V662"/></g>
    <g stroke="var(--c-copper2)" stroke-width="2.4"><path d="M1386 604 H1434 M1392 606 V616 M1404 606 V620 M1416 606 V618 M1428 606 V614"/></g>
    ${bell(1394, 626, 0.8)}${bell(1406, 630, 0.95)}${bell(1418, 624, 0.86)}${bell(1428, 618, 0.72)}${bell(1410, 656, 1.15)}
    <g class="lights-layer"><circle cx="1410" cy="630" r="26" fill="var(--window-glow)" opacity=".28"/>${bell(1394, 626, 0.8)}${bell(1406, 630, 0.95)}${bell(1418, 624, 0.86)}${bell(1428, 618, 0.72)}${bell(1410, 656, 1.15)}</g>
    <rect x="1378" y="586" width="64" height="9" rx="3" fill="var(--c-copper2)"/>
    <rect x="1378" y="586" width="64" height="3" rx="1.5" fill="var(--c-light)" opacity=".4"/>
    ${sail(1398, 1404, 592, 1380, 522, "var(--c-copper)", "var(--c-light)", -3)}
    ${sail(1416, 1422, 592, 1440, 518, "var(--c-copper)", "var(--c-light)", 3)}
    <circle cx="1410" cy="566" r="5" fill="var(--c-copper2)"/>
    <path d="M1410 500 V442" stroke="var(--c-steel2)" stroke-width="2.6"/>
    <path d="M1404 470 H1416 M1406 456 H1414" stroke="var(--c-steel2)" stroke-width="2"/>
    <circle class="lamp" cx="1410" cy="439" r="3.2"/>
    <path d="M1348 732 V724 M1472 732 V724" stroke="var(--c-stone2)" stroke-width="5"/>
  </g>`;
}

function perthNear() {
  const random = rng(1831);
  let joints = "";
  for (let x = 24; x < 1640; x += 56) joints += `<path d="M${x} 768 V812" stroke="var(--c-ground2)" stroke-width="1.6" opacity=".4"/>`;
  joints += `<path d="M-40 790 H1640" stroke="var(--c-ground2)" stroke-width="2" opacity=".45"/>`;
  let dashes = "";
  for (let x = -10; x < 1640; x += 72) dashes += `<rect x="${x}" y="748" width="34" height="3.4" rx="1.6" fill="var(--c-light)" opacity=".5"/>`;
  let flowers = "";
  for (let i = 0; i < 18; i += 1) {
    const fx = 84 + random() * 322;
    const fy = 792 + random() * 16;
    flowers += `<path d="M${n(fx)} ${n(fy)} v-14" stroke="var(--c-green2)" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="${n(fx)}" cy="${n(fy - 17)}" rx="4.2" ry="6.4" fill="var(--c-red)"/><ellipse cx="${n(fx)}" cy="${n(fy - 11)}" rx="3.2" ry="3" fill="var(--c-green)"/>`;
  }
  const bench = (bx, by) => `<g transform="translate(${bx} ${by})"><ellipse cx="0" cy="1" rx="34" ry="4" fill="var(--c-dark)" opacity=".18"/><rect x="-32" y="-16" width="64" height="5" rx="2" fill="var(--c-trunk)"/><rect x="-32" y="-24" width="64" height="5" rx="2" fill="var(--c-trunk)"/><path d="M-26 0 V-18 M26 0 V-18 M-26 -18 V-25 M26 -18 V-25" stroke="var(--c-dark)" stroke-width="3.4" stroke-linecap="round"/></g>`;
  return `<g id="l-city-near">
    <rect x="-40" y="740" width="1680" height="20" fill="var(--c-ground2)"/>
    <rect x="-40" y="740" width="1680" height="4" fill="var(--c-stone2)"/>
    <rect x="-40" y="760" width="1680" height="4" fill="var(--c-stone2)"/>
    <rect x="-40" y="764" width="1680" height="50" fill="var(--c-quay)"/>
    <rect x="-40" y="764" width="1680" height="4" fill="var(--c-light)" opacity=".5"/>
    <g>${joints}</g>
    <g>${dashes}</g>
    ${puddles([[520, 800, 34, 4], [900, 804, 40, 4.6], [1310, 798, 30, 4]])}
    <path d="M64 790 H430 V808 Q430 814 422 814 H72 Q64 814 64 808 Z" fill="var(--c-green2)"/>
    <path d="M64 792 H430" stroke="var(--c-green)" stroke-width="3" opacity=".8"/>
    <g>${flowers}</g>
    <g transform="translate(640 759)">
      <ellipse cx="0" cy="1" rx="112" ry="5" fill="var(--c-dark)" opacity=".22"/>
      <rect x="-108" y="-42" width="216" height="38" rx="7" fill="var(--c-red)"/>
      <rect x="-108" y="-42" width="216" height="7" rx="3.5" fill="var(--c-light)" opacity=".45"/>
      <rect x="-108" y="-20" width="216" height="7" fill="var(--c-light)" opacity=".85"/>
      <g class="win-glass"><rect x="-98" y="-34" width="24" height="13" rx="2"/><rect x="-70" y="-34" width="24" height="13" rx="2"/><rect x="-42" y="-34" width="24" height="13" rx="2"/><rect x="-14" y="-34" width="24" height="13" rx="2"/><rect x="14" y="-34" width="24" height="13" rx="2"/></g>
      <g class="win-lit"><rect x="-98" y="-34" width="24" height="13" rx="2"/><rect x="-70" y="-34" width="24" height="13" rx="2"/><rect x="-42" y="-34" width="24" height="13" rx="2"/><rect x="-14" y="-34" width="24" height="13" rx="2"/><rect x="14" y="-34" width="24" height="13" rx="2"/></g>
      <rect x="46" y="-36" width="18" height="22" rx="2" fill="var(--c-dark)" opacity=".7"/>
      <rect x="84" y="-34" width="18" height="24" rx="2" fill="var(--c-dark)" opacity=".7"/>
      <rect class="win-glass" x="86" y="-31" width="14" height="18" rx="1.5"/>
      <circle cx="-82" cy="-1" r="9" fill="var(--c-dark)"/><circle cx="-82" cy="-1" r="4" fill="var(--c-steel)"/>
      <circle cx="82" cy="-1" r="9" fill="var(--c-dark)"/><circle cx="82" cy="-1" r="4" fill="var(--c-steel)"/>
      <circle class="lamp" cx="-103" cy="-10" r="3"/>
      <circle class="lamp" cx="103" cy="-10" r="3"/>
    </g>
    <g transform="translate(244 759) scale(.92)">
      <rect x="-100" y="-40" width="200" height="36" rx="7" fill="var(--c-accent2)"/>
      <rect x="-100" y="-40" width="200" height="6" rx="3" fill="var(--c-light)" opacity=".45"/>
      <g class="win-glass"><rect x="-90" y="-32" width="22" height="12" rx="2"/><rect x="-64" y="-32" width="22" height="12" rx="2"/><rect x="-38" y="-32" width="22" height="12" rx="2"/><rect x="-12" y="-32" width="22" height="12" rx="2"/><rect x="14" y="-32" width="22" height="12" rx="2"/></g>
      <circle cx="-76" cy="-1" r="8" fill="var(--c-dark)"/><circle cx="-76" cy="-1" r="3.6" fill="var(--c-steel)"/>
      <circle cx="76" cy="-1" r="8" fill="var(--c-dark)"/><circle cx="76" cy="-1" r="3.6" fill="var(--c-steel)"/>
    </g>
    ${bench(466, 812)}
    ${bench(1226, 812)}
    ${perthNearDecor()}
  </g>`;
}

function perthNearDecor() {
  let bollards = "";
  for (let x = 70; x < 1620; x += 96) bollards += `<rect x="${x}" y="802" width="7" height="12" rx="2.5" fill="var(--c-steel2)"/><rect x="${x - 1}" y="800" width="9" height="4" rx="2" fill="var(--c-steel)"/>`;
  let railPosts = "";
  for (let x = 28; x < 1620; x += 44) railPosts += `<path d="M${x} 800 V814" stroke="var(--c-steel2)" stroke-width="2.4"/>`;
  const gull = (gx, gy, gf) => `<g transform="translate(${gx} ${gy}) scale(${gf} 1)"><ellipse cx="0" cy="-8" rx="9" ry="5.5" fill="var(--c-light)"/><path d="M-6 -9 C -2 -14 4 -14 8 -10 Z" fill="var(--c-mid2)"/><circle cx="7" cy="-15" r="4.2" fill="var(--c-light)"/><circle cx="9" cy="-16" r="0.9" fill="var(--c-dark)"/><path d="M11 -15 L17 -14 L11 -12.6 Z" fill="var(--c-accent2)"/><path d="M-7 -5 V0 M-2 -5 V0" stroke="var(--c-accent2)" stroke-width="1.8"/></g>`;
  return `
    <g>${bollards}</g>
    <g>${railPosts}</g>
    <path d="M-40 800 H1640" stroke="var(--c-steel2)" stroke-width="2.2" opacity=".75"/>
    ${eucalyptus(150, 808, 0.62)}
    ${eucalyptus(332, 808, 0.72, { flip: true })}
    ${palm(566, 808, 0.58)}
    ${palm(1010, 808, 0.54, { flip: true })}
    ${palm(1546, 808, 0.6)}
    ${roundTree(1596, 810, 0.72)}
    ${lampPost(470, 808, 0.8, { side: 1 })}
    ${lampPost(704, 808, 0.8, { side: -1 })}
    ${lampPost(948, 808, 0.78, { side: 1 })}
    ${lampPost(1150, 808, 0.8, { side: -1 })}
    ${lampPost(1292, 808, 0.82, { side: 1 })}
    <g>
      <path d="M238 800 L316 797 L332 808 L252 811 Z" fill="var(--c-red)" opacity=".9"/>
      <path d="M250 800 L262 804 M270 799 L282 803 M290 799 L302 802 M308 798 L320 801 M248 806 L260 808 M278 806 L290 808 M306 805 L318 807" stroke="var(--c-light)" stroke-width="1.8" opacity=".55"/>
      <g transform="translate(286 802)"><ellipse cx="2" cy="2" rx="12" ry="3" fill="var(--c-dark)" opacity=".22"/><path d="M-8 2 C -9 -6 -6 -12 0 -13 C 6 -12 9 -6 8 2 Z" fill="var(--c-accent2)"/><circle cx="0" cy="-17" r="4" fill="var(--c-accent3)"/></g>
      <g transform="translate(316 801)"><ellipse cx="2" cy="2" rx="11" ry="3" fill="var(--c-dark)" opacity=".22"/><path d="M-7 2 C -8 -5 -5 -11 0 -12 C 5 -11 8 -5 7 2 Z" fill="var(--c-blue)"/><circle cx="0" cy="-16" r="3.8" fill="var(--c-accent2)"/></g>
      <rect x="340" y="798" width="18" height="12" rx="2" fill="var(--c-accent2)"/><path d="M343 798 C 343 789 355 789 355 798" fill="none" stroke="var(--c-dark)" stroke-width="2"/>
      <path d="M340 804 H358" stroke="var(--c-accent3)" stroke-width="2" opacity=".8"/>
    </g>
    <g transform="translate(862 810)">
      <ellipse cx="0" cy="2" rx="30" ry="3" fill="var(--c-dark)" opacity=".2"/>
      <g fill="none" stroke="var(--c-dark)" stroke-width="2.8"><circle cx="-18" cy="-2" r="11"/><circle cx="18" cy="-2" r="11"/><path d="M-18 -2 L-4 -18 L12 -18 L18 -2 M-4 -18 L0 -2 L12 -18 M12 -18 L16 -27 M-8 -27 H-1"/></g>
      <path d="M-4 -20 L6 -38 L16 -34" fill="none" stroke="var(--c-accent3)" stroke-width="5" stroke-linecap="round"/>
      <circle cx="12" cy="-47" r="5.4" fill="var(--c-accent2)"/>
      <path d="M16 -34 L27 -29" stroke="var(--c-accent2)" stroke-width="4" stroke-linecap="round"/>
      <path d="M-20 -32 L-2 -34" stroke="var(--c-steel2)" stroke-width="3"/>
    </g>
    <g transform="translate(1254 811)">
      <ellipse cx="0" cy="2" rx="16" ry="3" fill="var(--c-dark)" opacity=".2"/>
      <path d="M-13 -8 C -10 -14 -2 -15 4 -12 L11 -14 L10 -8 L14 -5 L8 -3 L5 0 H-11 Z" fill="var(--c-accent3)"/>
      <path d="M11 -13 L14 -20 L17 -12" fill="var(--c-accent3)"/>
      <path d="M-11 0 V-5 M-4 0 V-5 M4 0 V-6" stroke="var(--c-dark)" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="6" cy="-12" r="1" fill="var(--c-dark)"/>
    </g>
    ${person(252, 808, 0.74)}
    ${person(420, 812, 0.8, "var(--c-accent2)")}
    ${person(498, 811, 0.7)}
    ${person(526, 812, 0.6, "var(--c-blue)")}
    ${person(700, 810, 0.72)}
    ${person(834, 811, 0.76, "var(--c-red)")}
    ${person(864, 812, 0.62)}
    ${person(1084, 811, 0.7, "var(--c-accent2)")}
    ${person(1150, 812, 0.66)}
    ${person(1290, 810, 0.74, "var(--c-blue)")}
    ${person(1340, 812, 0.6)}
    ${person(1492, 810, 0.72, "var(--c-red)")}
    ${person(1570, 811, 0.66)}
    ${gull(728, 811, 1)}
    ${gull(1388, 806, -1)}
    ${gull(1604, 804, 0.85)}
    ${gull(556, 805, 0.9)}
    ${gull(1016, 804, -0.85)}
  `;
}

function perthFront() {
  const random = rng(1833);
  let waves = "";
  for (let i = 0; i < 24; i += 1) waves += `<path d="M${n(40 + random() * 1500)} ${n(830 + random() * 64)} h${n(24 + random() * 40)}" stroke="var(--c-water2)" stroke-width="2.4" stroke-linecap="round" opacity="${n(0.2 + random() * 0.2)}"/>`;
  let glints = "";
  for (let i = 0; i < 26; i += 1) glints += `<circle cx="${n(50 + random() * 1500)}" cy="${n(824 + random() * 70)}" r="${n(1.2 + random() * 1.8)}" fill="var(--c-light)" opacity="${n(0.35 + random() * 0.4)}"/>`;
  let ferryLower = "";
  for (let i = 0; i < 7; i += 1) ferryLower += `<rect x="${-76 + i * 22}" y="-28" width="16" height="12" rx="2"/>`;
  let ferryUpper = "";
  for (let i = 0; i < 5; i += 1) ferryUpper += `<rect x="${-52 + i * 22}" y="-47" width="16" height="8" rx="2"/>`;
  return `<g id="l-city-front">
    <rect x="-40" y="814" width="1680" height="90" fill="var(--c-water)"/>
    <rect x="-40" y="814" width="1680" height="8" fill="var(--c-water3)" opacity=".45"/>
    <rect x="-40" y="856" width="1680" height="48" fill="var(--c-water2)" opacity=".5"/>
    <g fill="none" stroke="var(--c-water2)" stroke-width="3" opacity=".3">
      <path d="M-40 834 Q 200 828 440 834 T 920 834 T 1400 834 T 1680 834"/>
      <path d="M-40 868 Q 260 862 560 868 T 1100 868 T 1680 868"/>
    </g>
    <g fill="none" stroke="var(--water-shine)" stroke-width="2.4" stroke-linecap="round" opacity=".5">
      <path class="water-shimmer" style="--delay:-1s" d="M110 842 H190"/>
      <path class="water-shimmer" style="--delay:-3.2s" d="M300 854 H372"/>
      <path class="water-shimmer" style="--delay:-2s" d="M486 838 H556"/>
      <path class="water-shimmer" style="--delay:-4.4s" d="M840 846 H910"/>
      <path class="water-shimmer" style="--delay:-1.7s" d="M1060 838 H1130"/>
      <path class="water-shimmer" style="--delay:-5s" d="M1150 874 H1226"/>
      <path class="water-shimmer" style="--delay:-2.8s" d="M1480 842 H1560"/>
      <path class="water-shimmer" style="--delay:-3.8s" d="M126 878 H200"/>
      <path class="water-shimmer" style="--delay:-2.4s" d="M600 886 H672"/>
    </g>
    <g>${waves}</g>
    <g>${glints}</g>
    <g class="lights-layer"><g fill="var(--window-glow)" opacity=".3">
      <rect x="520" y="820" width="7" height="58" rx="3.5"/><rect x="572" y="822" width="5" height="40" rx="2.5"/>
      <rect x="632" y="820" width="8" height="66" rx="4"/><rect x="676" y="822" width="5" height="46" rx="2.5"/>
      <rect x="720" y="820" width="6" height="54" rx="3"/><rect x="786" y="822" width="5" height="42" rx="2.5"/>
      <rect x="842" y="820" width="7" height="60" rx="3.5"/><rect x="902" y="822" width="5" height="40" rx="2.5"/>
      <rect x="958" y="820" width="7" height="56" rx="3.5"/><rect x="1002" y="822" width="5" height="44" rx="2.5"/>
      <rect x="1080" y="822" width="5" height="44" rx="2.5"/><rect x="1150" y="820" width="6" height="52" rx="3"/>
      <rect x="1214" y="822" width="5" height="40" rx="2.5"/><rect x="1262" y="820" width="6" height="48" rx="3"/>
      <rect x="1396" y="820" width="24" height="52" rx="8" opacity=".8"/>
    </g></g>
    <g fill="var(--c-water2)" opacity=".32">
      <rect x="520" y="824" width="7" height="10" rx="3.5"/><rect x="632" y="824" width="8" height="12" rx="4"/><rect x="958" y="824" width="7" height="10" rx="3.5"/><rect x="1396" y="824" width="24" height="14" rx="7"/>
    </g>
    <ellipse id="l-lake-reflection" cx="0" cy="858" rx="68" ry="94" fill="url(#l-glow-reflection)"/>
    ${blackSwan(420, 878, 0.62)}
    ${blackSwan(520, 887, 0.46, true)}
    ${blackSwan(1186, 868, 0.5)}
    ${sailboat(1002, 876, 0.56)}
    ${sailboat(206, 866, 0.46, { flip: true })}
    <g transform="translate(700 872) scale(0.92)">
      <path d="M-162 12 C -132 3 -114 1 -100 1" fill="none" stroke="var(--c-light)" stroke-width="2.6" opacity=".45"/>
      <ellipse cx="0" cy="18" rx="118" ry="8" fill="var(--c-dark)" opacity=".25"/>
      <path d="M-104 0 H104 L86 16 H-88 Z" fill="var(--c-light)"/>
      <path d="M-104 0 H104 L100 5 H-102 Z" fill="var(--c-blue)"/>
      <path d="M-88 12 H86 L80 16 H-82 Z" fill="var(--c-blue2)"/>
      <rect x="-88" y="-34" width="176" height="34" rx="4" fill="var(--c-light)"/>
      <rect x="-88" y="-34" width="176" height="5" rx="2" fill="var(--c-light)" opacity=".6"/>
      <rect x="-88" y="-16" width="176" height="7" fill="var(--c-blue)"/>
      <g class="win-glass">${ferryLower}</g>
      <g class="win-lit">${ferryLower}</g>
      <rect x="-66" y="-52" width="132" height="18" rx="4" fill="var(--c-light)"/>
      <rect x="-66" y="-52" width="132" height="4" rx="2" fill="var(--c-blue)"/>
      <g class="win-glass">${ferryUpper}</g>
      <g class="win-lit">${ferryUpper}</g>
      <rect x="-10" y="-64" width="24" height="12" rx="2" fill="var(--c-accent2)"/>
      <path d="M68 -34 V-64" stroke="var(--c-steel2)" stroke-width="2.4"/>
      <path d="M68 -64 L94 -58 L68 -50 Z" fill="var(--c-accent3)"/>
      <circle cx="-96" cy="-22" r="5" fill="none" stroke="var(--c-accent3)" stroke-width="3"/>
      <g class="lamp"><circle cx="-84" cy="-8" r="3"/><circle cx="84" cy="-8" r="3"/></g>
    </g>
    <g transform="translate(1268 886)">
      <ellipse cx="0" cy="4" rx="34" ry="4" fill="var(--c-water2)" opacity=".4"/>
      <path d="M-34 0 C -20 8 20 8 34 0 C 22 -5 -22 -5 -34 0 Z" fill="var(--c-accent2)"/>
      <path d="M-32 0 C -18 4 18 4 32 0" fill="none" stroke="var(--c-light)" stroke-width="2" opacity=".5"/>
      <g transform="translate(-8 0)"><circle cx="0" cy="-15" r="5.2" fill="var(--c-dark)"/><path d="M-5 -9 C -4 -3 4 -3 5 -9 Z" fill="var(--c-red)"/></g>
      <g transform="translate(14 0)"><circle cx="0" cy="-14" r="5" fill="var(--c-dark)"/><path d="M-5 -8 C -4 -2 4 -2 5 -8 Z" fill="var(--c-accent)"/></g>
      <path d="M-26 -8 L-6 -20 M6 -20 L26 -8" stroke="var(--c-dark)" stroke-width="2.2" stroke-linecap="round" opacity=".8"/>
    </g>
    <g transform="translate(92 890)">
      <ellipse cx="0" cy="5" rx="30" ry="4" fill="var(--c-dark)" opacity=".22"/>
      <path d="M-30 0 H30 L22 9 H-22 Z" fill="var(--c-light)"/>
      <path d="M-30 0 H30 L28 3 H-28 Z" fill="var(--c-accent)"/>
      <path d="M-12 0 L-2 -12 H8 L14 0 Z" fill="var(--c-accent2)"/>
      <rect class="win-glass" x="-6" y="-9" width="10" height="6" rx="1.5"/>
      <rect class="win-lit" x="-6" y="-9" width="10" height="6" rx="1.5"/>
      <path d="M-20 6 q 8 4 16 0 M4 8 q 8 4 16 0" fill="none" stroke="var(--c-light)" stroke-width="2" opacity=".5"/>
    </g>
    ${perthBoatShed()}
  </g>`;
}

function perthBoatShed() {
  return `<g transform="translate(1392 872) scale(0.92)">
    <ellipse cx="0" cy="12" rx="96" ry="9" fill="var(--c-water2)" opacity=".45"/>
    <rect x="-78" y="2" width="176" height="10" rx="3" fill="var(--c-trunk)"/>
    <rect x="-78" y="2" width="176" height="3" rx="1.5" fill="var(--c-light)" opacity=".4"/>
    <path d="M-66 2 V-10 M28 2 V-10 M66 2 V-10 M-30 12 V24 M34 12 V24" stroke="var(--c-dark)" stroke-width="4"/>
    <rect x="-56" y="-58" width="112" height="60" fill="var(--c-boat)"/>
    <rect x="-56" y="-58" width="112" height="6" fill="var(--c-light)" opacity=".35"/>
    <g fill="none" stroke="var(--c-light)" stroke-width="2" opacity=".45"><path d="M-56 -44 H56 M-56 -30 H56 M-56 -16 H56"/></g>
    <path d="M-64 -58 L0 -96 L64 -58 Z" fill="var(--c-light)"/>
    <path d="M-64 -58 L0 -96 L0 -58 Z" fill="var(--c-dark)" opacity=".14"/>
    <path d="M-64 -58 L0 -96 L64 -58" fill="none" stroke="var(--c-boat)" stroke-width="5" stroke-linejoin="round"/>
    <rect x="-12" y="-46" width="24" height="48" fill="var(--c-light)"/>
    <rect class="win-glass" x="-8" y="-42" width="16" height="16"/>
    <rect class="win-lit" x="-8" y="-42" width="16" height="16"/>
    <rect x="-40" y="-44" width="18" height="16" fill="var(--c-light)"/><rect class="win-glass" x="-37" y="-41" width="12" height="10"/><rect class="win-lit" x="-37" y="-41" width="12" height="10"/>
    <rect x="22" y="-44" width="18" height="16" fill="var(--c-light)"/><rect class="win-glass" x="25" y="-41" width="12" height="10"/><rect class="win-lit" x="25" y="-41" width="12" height="10"/>
    <rect x="-58" y="-2" width="116" height="4" fill="var(--c-dark)" opacity=".3"/>
    <path d="M0 -96 V-118" stroke="var(--c-steel2)" stroke-width="2.4"/>
    <path d="M0 -118 L20 -112 L0 -106 Z" fill="var(--c-accent2)"/>
    <ellipse class="lamp-glow" cx="0" cy="-24" rx="86" ry="40"/>
  </g>`;
}

export const OCEANIA_SCENES = [
  {
    id: "melbourne",
    label: "Melbourne",
    names: ["melbourne"],
    country: "AU",
    lat: -37.8136,
    lon: 144.9631,
    radius: 28,
    biome: "mild",
    snowSeason: false,
    snowyPeaks: false,
    petals: true,
    leaves: true,
    reflectionX: null,
    ripples: [{ x: 1000, y: 866, rx: 280, ry: 14, maxR: 24, flat: 0.3 }],
    palette: {
      far: "#a8b4c0",
      far2: "#c6d0da",
      mid: "#d2cac0",
      mid2: "#b8b0a4",
      sand: "#d9c48a",
      sand2: "#bcae74",
      dome: "#4f9a8a",
      dome2: "#3a7a6e",
      cream: "#f0e6c8",
      stone: "#e2d8c4",
      stone2: "#bcae94",
      light: "#f7f2e2",
      dark: "#2c3038",
      arch: "#3f3a3a",
      wood: "#7a5238",
      roof: "#4f9a8a",
      glass: "#8fb8d4",
      glass2: "#6f98b8",
      green: "#3f8a5c",
      accent: "#3f8a5c",
      accent2: "#e8b84a",
      accent3: "#d97a3a",
      line: "#f5f2ea",
      ground: "#9aa0a8",
      ground2: "#767c86",
      terrace: "#cfc4ae",
      red: "#c9563f",
      steel: "#c4ccd4",
      steel2: "#8f9aa8",
      water: "#7aa6bf",
      water2: "#456e8d"
    },
    art: melbourneArt
  },
  {
    id: "auckland",
    label: "Auckland",
    names: ["auckland"],
    country: "NZ",
    lat: -36.8485,
    lon: 174.7633,
    radius: 26,
    biome: "mild",
    snowSeason: false,
    snowyPeaks: false,
    petals: true,
    leaves: true,
    reflectionX: [900, 1250],
    ripples: [{ x: 1060, y: 846, rx: 280, ry: 20, maxR: 30, flat: 0.3 }],
    palette: {
      far: "#a8b4c0",
      far2: "#c6d0da",
      mid: "#d2cac0",
      mid2: "#b8b0a4",
      hill: "#5f8a6a",
      hill2: "#4a6f56",
      steel: "#cfd6de",
      steel2: "#9aa6b4",
      glass: "#8fb8d4",
      glass2: "#6f98b8",
      white: "#f5f2ea",
      stone: "#e2d8c4",
      stone2: "#bcae94",
      light: "#f5f2ea",
      dark: "#2c3240",
      roof: "#4f9a7a",
      green: "#5f9a5c",
      accent: "#2f8f9a",
      accent2: "#e8b84a",
      accent3: "#d97a3a",
      cream: "#f0e6c8",
      wood: "#7a5238",
      arch: "#3f3a3a",
      red: "#c9563f",
      blue: "#3f6fa8",
      ferry: "#f2f0e8",
      quay: "#d2c8b4",
      ground: "#d2c8b4",
      ground2: "#aca28c",
      water: "#3f9fc4",
      water2: "#246f96"
    },
    art: aucklandArt
  },
  {
    id: "sydney",
    label: "Sydney",
    names: ["sydney"],
    country: "AU",
    lat: -33.8688,
    lon: 151.2093,
    radius: 28,
    biome: "mild",
    snowSeason: false,
    snowyPeaks: false,
    petals: true,
    leaves: true,
    reflectionX: [900, 1400],
    ripples: [{ x: 1060, y: 846, rx: 280, ry: 20, maxR: 30, flat: 0.3 }],
    palette: {
      far: "#a8b8c4",
      far2: "#c6d4de",
      mid: "#d2cac0",
      mid2: "#b8b0a4",
      glass: "#8fb8d4",
      steel: "#8f9aa8",
      steel2: "#6f7a8a",
      white: "#f5f2ea",
      stone: "#e2d8c4",
      stone2: "#bcae94",
      light: "#f7f4ec",
      dark: "#2c3240",
      roof: "#4f9a7a",
      accent: "#d97a3a",
      accent2: "#e8b84a",
      accent3: "#2f8f9a",
      ferry: "#f2f0e8",
      ferry2: "#2f8f5a",
      ferry3: "#e8c23f",
      steel3: "#55606f",
      arch: "#3f3a3a",
      wood: "#7a5238",
      cream: "#f0e6c8",
      sand: "#e6d8b0",
      green: "#5f9a5c",
      green2: "#3f7a56",
      quay: "#d2c8b4",
      ground: "#d2c8b4",
      ground2: "#aca28c",
      water: "#3f9fc4",
      water2: "#246f96"
    },
    art: sydneyArt
  },
  {
    id: "wellington",
    label: "Wellington",
    names: ["wellington", "te whanganui a tara", "wellington city"],
    country: "NZ",
    lat: -41.2865,
    lon: 174.7762,
    radius: 24,
    biome: "mild",
    snowSeason: false,
    snowyPeaks: false,
    petals: true,
    leaves: true,
    reflectionX: [700, 1200],
    ripples: [{ x: 800, y: 860, rx: 640, ry: 16, maxR: 26, flat: 0.3 }],
    palette: {
      far: "#9fb0c0",
      far2: "#c4d0dc",
      hill: "#5f8a6a",
      hill2: "#446b55",
      hill3: "#84a685",
      leaf: "#3f7a56",
      mid: "#d6cabb",
      mid2: "#b8ab98",
      stone: "#ddd6c8",
      stone2: "#b6ac9a",
      light: "#f6f2e7",
      dark: "#2b303b",
      roof: "#55707f",
      roof2: "#b0694f",
      teal: "#2f7f8a",
      red: "#c8563f",
      yellow: "#e3b23c",
      cable: "#c23b32",
      glass2: "#6f96b4",
      steel: "#c9d1d9",
      steel2: "#8e9aa8",
      white: "#f4f1e8",
      wood: "#7a5a3e",
      blue: "#3a5a94",
      accent: "#2f8f9a",
      accent2: "#e2b04a",
      accent3: "#d0763f",
      quay: "#cfc6b2",
      ground2: "#9b9281",
      water: "#4f9bbd",
      water2: "#2a6a8e",
      ferry: "#f2f0e8",
      ferry2: "#2f6fa8",
      ferry3: "#c8483a"
    },
    art: wellingtonArt
  },
  {
    id: "perth",
    label: "Perth",
    names: ["perth"],
    country: "AU",
    lat: -31.9505,
    lon: 115.8605,
    radius: 26,
    biome: "mediterranean",
    snowSeason: false,
    snowyPeaks: false,
    petals: true,
    leaves: true,
    reflectionX: [820, 1220],
    ripples: [{ x: 800, y: 862, rx: 640, ry: 18, maxR: 28, flat: 0.3 }],
    palette: {
      far: "#a7b7c4",
      far2: "#c8d6df",
      hill: "#6f9270",
      hill2: "#4d7058",
      euca: "#7f9a8a",
      euca2: "#5d7a6b",
      euca3: "#a6bba9",
      trunk: "#b3a288",
      mid: "#d8cfc0",
      mid2: "#bbb09c",
      stone: "#e4ddcf",
      stone2: "#beb4a0",
      light: "#f8f4e9",
      dark: "#2a3038",
      glass: "#8fc0d8",
      glass2: "#6aa0bc",
      steel: "#cbd3da",
      steel2: "#909ca8",
      roof: "#55707f",
      accent: "#2f8f9a",
      accent2: "#e2b04a",
      accent3: "#cf6a3f",
      copper: "#b5764a",
      copper2: "#8a5636",
      blue: "#2f7fae",
      blue2: "#1f5f86",
      boat: "#2f7fae",
      green: "#4f8a5c",
      green2: "#3a6b4c",
      quay: "#d3cab6",
      ground2: "#9e9584",
      water: "#3f9fc4",
      water2: "#246f96",
      water3: "#78c4dc",
      red: "#c8483a"
    },
    art: perthArt
  }
];
