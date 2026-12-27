import { rng, n, facade, skyline, gableRoof, ridge, hill, roundTree, cypress, umbrellaPine, conifer, palm, blossomTree, bush, sailboat, lampPost, puddles, person } from "./cityscape-kit.js";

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

function onionDome(cx, base, w, h, fill, stripe) {
  const hw = w / 2;
  const d = `M${n(cx - hw)} ${n(base)} C${n(cx - hw * 1.26)} ${n(base - h * 0.34)} ${n(cx - hw * 0.7)} ${n(base - h * 0.52)} ${n(cx - hw * 0.34)} ${n(base - h * 0.68)} C${n(cx - hw * 0.18)} ${n(base - h * 0.8)} ${n(cx - hw * 0.3)} ${n(base - h * 0.9)} ${n(cx)} ${n(base - h)} C${n(cx + hw * 0.3)} ${n(base - h * 0.9)} ${n(cx + hw * 0.18)} ${n(base - h * 0.8)} ${n(cx + hw * 0.34)} ${n(base - h * 0.68)} C${n(cx + hw * 0.7)} ${n(base - h * 0.52)} ${n(cx + hw * 1.26)} ${n(base - h * 0.34)} ${n(cx + hw)} ${n(base)} Z`;
  let out = `<path d="${d}" fill="${fill}"/>`;
  if (stripe) out += `<path d="${d}" fill="none" stroke="${stripe}" stroke-width="3" stroke-dasharray="4 8" opacity=".85"/>`;
  out += `<path d="M${n(cx)} ${n(base - h)} V${n(base - h - 18)} M${n(cx - 6)} ${n(base - h - 10)} H${n(cx + 6)}" stroke="var(--c-accent)" stroke-width="2.6" stroke-linecap="round"/>`;
  return out;
}

function minaret(x, base, top, s = 1) {
  const mw = 5 * s;
  const capY = top + 32 * s;
  let out = `<rect x="${n(x - mw - 2.4 * s)}" y="${n(base - 14 * s)}" width="${n(mw * 2 + 4.8 * s)}" height="${n(14 * s)}" fill="var(--c-stone2)"/>`;
  out += `<rect x="${n(x - mw)}" y="${n(top)}" width="${n(mw * 2)}" height="${n(base - top)}" fill="var(--c-stone)"/>`;
  out += `<rect x="${n(x - mw + 1.5 * s)}" y="${n(top)}" width="${n(mw * 0.6)}" height="${n(base - top)}" fill="var(--c-light)" opacity=".3"/>`;
  out += `<rect x="${n(x + mw - 2.4 * s)}" y="${n(top)}" width="${n(2.4 * s)}" height="${n(base - top)}" fill="var(--c-dark)" opacity=".14"/>`;
  for (const by of [capY + 14 * s, top + 64 * s, top + 98 * s]) {
    out += `<rect x="${n(x - mw - 4 * s)}" y="${n(by)}" width="${n(mw * 2 + 8 * s)}" height="${n(4 * s)}" rx="${n(1.6 * s)}" fill="var(--c-stone2)"/><rect x="${n(x - mw - 5 * s)}" y="${n(by + 4 * s)}" width="${n(mw * 2 + 10 * s)}" height="${n(2.4 * s)}" fill="var(--c-stone)"/>`;
  }
  out += `<rect x="${n(x - mw - 3 * s)}" y="${n(capY + 4 * s)}" width="${n(mw * 2 + 6 * s)}" height="${n(3 * s)}" fill="var(--c-stone2)"/>`;
  out += `<path d="M${n(x - mw - 2 * s)} ${n(top + 2 * s)} L${n(x - mw + 1 * s)} ${n(top - 10 * s)} H${n(x + mw - 1 * s)} L${n(x + mw + 2 * s)} ${n(top + 2 * s)} Z" fill="var(--c-stone2)"/>`;
  out += `<path d="M${n(x - mw)} ${n(top - 8 * s)} L${n(x)} ${n(top - 34 * s)} L${n(x + mw)} ${n(top - 8 * s)} Z" fill="var(--c-dome2)"/>`;
  out += `<path d="M${n(x - mw)} ${n(top - 8 * s)} L${n(x)} ${n(top - 34 * s)} L${n(x - 1 * s)} ${n(top - 8 * s)} Z" fill="var(--c-light)" opacity=".16"/>`;
  out += `<path d="M${n(x)} ${n(top - 34 * s)} V${n(top - 46 * s)}" stroke="var(--c-accent2)" stroke-width="${n(2.2 * s)}"/><circle cx="${n(x)}" cy="${n(top - 48 * s)}" r="${n(2.8 * s)}" fill="var(--c-accent2)"/>`;
  out += `<circle class="lamp" cx="${n(x)}" cy="${n(capY + 16 * s)}" r="${n(2.6 * s)}"/><circle class="lamp" cx="${n(x)}" cy="${n(top + 66 * s)}" r="${n(2.2 * s)}"/>`;
  return out;
}

function londonArt() {
  const eyeX = 786;
  const eyeY = 466;
  const eyeR = 116;
  let spokes = "";
  let pods = "";
  for (let i = 0; i < 24; i += 1) {
    const a = (i / 24) * Math.PI * 2;
    const px = eyeX + Math.cos(a) * eyeR;
    const py = eyeY + Math.sin(a) * eyeR;
    spokes += `M${n(eyeX)} ${n(eyeY)} L${n(px)} ${n(py)} `;
    pods += `<g transform="translate(${n(px)} ${n(py)}) rotate(${n((a * 180) / Math.PI + 90)})"><ellipse class="win-glass" rx="8" ry="10"/><ellipse class="win-lit" rx="8" ry="10"/></g>`;
  }
  let palaceGlass = "";
  for (let i = 0; i < 11; i += 1) {
    const wx = 1070 + i * 30;
    palaceGlass += `<path d="M${wx} 708 V652 Q${wx + 8} 632 ${wx + 16} 652 V708 Z"/>`;
  }
  let pinnacles = "";
  for (let i = 0; i < 14; i += 1) {
    const px = 1064 + i * 25;
    pinnacles += `<path d="M${px} 622 L${px + 5} 592 L${px + 10} 622 Z"/><rect x="${px + 3}" y="622" width="4" height="12"/>`;
  }
  let tallWindows = "";
  for (let i = 0; i < 5; i += 1) {
    const wy = 612 - i * 32;
    tallWindows += `<path d="M1454 ${wy + 20} V${wy} Q1459 ${wy - 9} 1464 ${wy} V${wy + 20} Z M1478 ${wy + 20} V${wy} Q1483 ${wy - 9} 1488 ${wy} V${wy + 20} Z"/>`;
  }
  const spans = [[-40, 272], [296, 552], [578, 832], [858, 1044]];
  const bridgePiers = [284, 566, 846];
  let bridgeArcs = "";
  for (const [a, b] of spans) {
    const mid = (a + b) / 2;
    bridgeArcs += `<path d="M${a} 754 H${b} V870 Q${n(mid)} 664 ${a} 870 Z" fill="var(--c-stone)"/>`;
    bridgeArcs += `<path d="M${a} 870 Q${n(mid)} 664 ${b} 870" fill="none" stroke="var(--c-stone2)" stroke-width="6"/>`;
    bridgeArcs += `<path d="M${a} 754 H${b} V764 H${a} Z" fill="var(--c-dark)" opacity=".2"/>`;
    for (let rx = a + 18; rx < b - 12; rx += 24) {
      const t = (rx - a) / (b - a);
      const archY = 870 - 2 * t * (1 - t) * 206;
      bridgeArcs += `<path d="M${n(rx)} 768 V${n(Math.min(866, archY - 4))}" stroke="var(--c-stone2)" stroke-width="1.6" opacity=".35"/>`;
    }
  }
  for (const px of bridgePiers) {
    bridgeArcs += `<rect x="${px - 14}" y="748" width="28" height="140" fill="var(--c-stone2)"/>`;
    bridgeArcs += `<rect x="${px - 14}" y="748" width="9" height="140" fill="var(--c-light)" opacity=".28"/>`;
    bridgeArcs += `<rect x="${px - 19}" y="742" width="38" height="8" rx="2" fill="var(--c-stone)"/>`;
    bridgeArcs += `<rect x="${px - 14}" y="840" width="28" height="10" fill="var(--c-dark)" opacity=".22"/>`;
  }
  let balustrade = "";
  for (let bx = -36, bi = 0; bx < 1036; bx += 14, bi += 1) {
    balustrade += `<rect x="${bx}" y="725" width="3.2" height="15" fill="${bi % 2 === 0 ? "var(--c-stone)" : "var(--c-stone2)"}"/>`;
    if (bi % 4 === 0) balustrade += `<circle cx="${bx + 1.6}" cy="722.6" r="2.8" fill="var(--c-stone2)"/>`;
  }
  let gothic = "";
  for (let gx = 1066; gx < 1432; gx += 31) {
    gothic += `<rect x="${gx}" y="628" width="5.4" height="114" fill="var(--c-stone2)" opacity=".85"/>`;
    gothic += `<path d="M${gx - 2.4} 628 L${gx + 2.7} 606 L${gx + 7.8} 628 Z" fill="var(--c-stone2)"/>`;
    gothic += `<path d="M${gx + 12} 652 V742" stroke="var(--c-dark)" stroke-width="1.4" opacity=".16"/>`;
  }
  gothic += `<rect x="1052" y="622" width="390" height="7" fill="var(--c-dark)" opacity=".28"/>`;
  let westminsterFar = "";
  for (const [bx, bw, bh, bf] of [[418, 64, 96, "var(--c-far2)"], [486, 52, 126, "var(--c-far)"], [544, 70, 84, "var(--c-far2)"]]) {
    westminsterFar += `<rect x="${bx}" y="${730 - bh}" width="${bw}" height="${bh}" fill="${bf}"/><path d="M${bx - 2} ${731 - bh} L${bx + bw / 2} ${730 - bh - 22} L${bx + bw + 2} ${731 - bh} Z" fill="var(--c-roof)" opacity=".7"/><rect x="${n(bx + bw * 0.3)}" y="${730 - bh - 26}" width="8" height="20" fill="${bf}"/>`;
  }
  let busWindows = "";
  for (let i = 0; i < 5; i += 1) busWindows += `<rect class="win-lit" x="${604 + i * 15}" y="694" width="11" height="13" rx="2"/>`;
  for (let i = 0; i < 4; i += 1) busWindows += `<rect class="win-lit" x="${604 + i * 18}" y="715" width="13" height="13" rx="2"/>`;
  let palaceRibs = "";
  for (let i = 0; i < 24; i += 1) {
    const rx = 1058 + i * 16.2;
    palaceRibs += `<path d="M${n(rx)} 626 V664 M${n(rx)} 718 V740" stroke="var(--c-stone)" stroke-width="2" opacity=".55"/>`;
  }
  let roofCrest = "";
  for (let i = 0; i < 30; i += 1) roofCrest += `<rect x="${1082 + i * 12}" y="566" width="3" height="7" fill="var(--c-stone2)"/>`;
  let terraceLamps = "";
  for (let i = 0; i < 10; i += 1) terraceLamps += `<circle class="lamp" cx="${1086 + i * 36}" cy="736" r="3"/>`;
  return `
  <g id="l-city-back">
    <rect x="-40" y="520" width="1680" height="260" fill="var(--c-far2)" opacity=".28"/>
    ${skyline({ x: -30, end: 640, base: 730, minW: 28, maxW: 58, minH: 30, maxH: 104, fills: ["var(--c-far)", "var(--c-far2)"], win: true, winX: 14, winY: 20, seed: 31 })}
    ${westminsterFar}
    <g>
      <rect x="40" y="566" width="324" height="164" fill="var(--c-far2)"/>
      <rect x="34" y="558" width="336" height="10" fill="var(--c-far)"/>
      <rect x="170" y="538" width="64" height="24" fill="var(--c-far)"/>
      <path d="M164 540 L202 516 L240 540 Z" fill="var(--c-far2)"/>
      <rect x="30" y="556" width="12" height="174" fill="var(--c-far)"/><rect x="362" y="556" width="12" height="174" fill="var(--c-far)"/>
      <rect x="60" y="580" width="284" height="8" fill="var(--c-light)" opacity=".3"/>
      <g fill="var(--c-far)"><rect x="176" y="560" width="52" height="8"/><rect x="168" y="566" width="68" height="6"/><rect x="34" y="712" width="336" height="7"/></g>
      <g fill="var(--c-far)" opacity=".85"><rect x="96" y="598" width="10" height="112"/><rect x="150" y="598" width="10" height="112"/><rect x="236" y="598" width="10" height="112"/><rect x="296" y="598" width="10" height="112"/></g>
      <g opacity=".9">${facade(52, 594, 300, 112, { cols: 11, rows: 4, mx: 6, my: 8, gx: 9, gy: 10, lit: 0.5, seed: 311 })}</g>
      <rect x="64" y="714" width="52" height="16" fill="var(--c-stone)" opacity=".7"/>
    </g>
    <g stroke="var(--c-steel)" fill="none">
      <circle cx="${eyeX}" cy="${eyeY}" r="${eyeR}" stroke-width="6"/>
      <circle cx="${eyeX}" cy="${eyeY}" r="${eyeR - 13}" stroke-width="2.4" opacity=".8"/>
      <path d="${spokes}" stroke-width="1.6" opacity=".85"/>
      <path d="M${eyeX} ${eyeY} L${eyeX - 86} 728 M${eyeX} ${eyeY} L${eyeX + 92} 728 M${eyeX - 86} 728 H${eyeX + 92} M${eyeX - 42} 600 H${eyeX + 46}" stroke-width="6" stroke-linecap="round"/>
    </g>
    <circle cx="${eyeX}" cy="${eyeY}" r="7" fill="var(--c-steel)"/>
    ${pods}
  </g>
  <g id="l-city-far">
    <rect x="1052" y="622" width="390" height="120" fill="var(--c-stone2)"/>
    <rect x="1052" y="614" width="390" height="10" fill="var(--c-light)" opacity=".28"/>
    <rect x="1052" y="600" width="390" height="16" fill="var(--c-stone)"/>
    <path d="M1052 600 L1080 572 H1428 L1448 600 Z" fill="var(--c-roof)"/>
    ${roofCrest}
    <g fill="var(--c-stone2)">
      <rect x="1234" y="512" width="58" height="90"/>
      <rect x="1228" y="504" width="70" height="12"/>
      <path d="M1240 504 L1263 448 L1286 504 Z" fill="var(--c-roof)"/>
      <path d="M1246 504 L1263 462 L1280 504 Z" fill="var(--c-light)" opacity=".18"/>
    </g>
    <g fill="var(--c-glass)"><path d="M1246 552 V534 Q1251 524 1256 534 V552 Z M1260 552 V534 Q1265 524 1270 534 V552 Z M1274 552 V534 Q1279 524 1284 534 V552 Z"/></g>
    <g class="lights-layer" fill="#ffd98a"><path d="M1246 552 V534 Q1251 524 1256 534 V552 Z M1260 552 V534 Q1265 524 1270 534 V552 Z M1274 552 V534 Q1279 524 1284 534 V552 Z"/></g>
    <path d="M1263 448 V420" stroke="var(--c-stone2)" stroke-width="2.6"/>
    <path d="M1263 422 L1286 428 L1263 436 Z" fill="var(--c-red)"/>
    <path d="M1232 504 V486 M1294 504 V486" stroke="var(--c-stone2)" stroke-width="4" stroke-linecap="round"/>
    ${palaceRibs}
    <rect x="1040" y="742" width="432" height="12" fill="var(--c-stone2)"/>
    <rect x="1040" y="740" width="432" height="4" fill="var(--c-light)" opacity=".4"/>
    <g class="lights-layer">${terraceLamps}</g>
    ${gothic}
    <g fill="var(--c-roof)">${pinnacles}</g>
    <g fill="var(--c-glass)">${palaceGlass}</g>
    <g class="lights-layer" fill="#ffd98a">${palaceGlass}</g>
    <rect x="1440" y="470" width="62" height="274" fill="var(--c-stone)"/>
    <rect x="1440" y="470" width="16" height="274" fill="var(--c-light)" opacity=".22"/>
    <g fill="var(--c-stone2)" opacity=".8"><rect x="1446" y="478" width="3" height="262"/><rect x="1474" y="478" width="3" height="262"/><rect x="1494" y="478" width="3" height="262"/><rect x="1436" y="520" width="70" height="5"/><rect x="1436" y="590" width="70" height="5"/><rect x="1436" y="660" width="70" height="5"/></g>
    <rect x="1432" y="462" width="78" height="12" fill="var(--c-stone2)"/>
    <path d="M1432 462 h10 v-9 h8 v9 h10 v-9 h9 v9 h10 v-9 h9 v9 h10 Z" fill="var(--c-stone2)"/>
    <path d="M1471 462 V418" stroke="var(--c-stone2)" stroke-width="2.6"/>
    <path d="M1471 420 L1500 428 L1471 438 Z" fill="var(--c-red)"/>
    <g fill="var(--c-glass)">${tallWindows}</g>
    <g class="lights-layer" fill="#ffd98a">${tallWindows}</g>
    <rect x="1000" y="306" width="54" height="438" fill="var(--c-stone)"/>
    <rect x="1000" y="306" width="15" height="438" fill="var(--c-light)" opacity=".22"/>
    <rect x="1040" y="306" width="14" height="438" fill="var(--c-dark)" opacity=".16"/>
    <g class="win-glass">${facade(1006, 460, 42, 266, { cols: 2, rows: 7, lit: 0, seed: 53, my: 6, gy: 8 })}</g>
    <g class="lights-layer">${facade(1006, 460, 42, 266, { cols: 2, rows: 7, lit: 0.72, seed: 54, my: 6, gy: 8 })}</g>
    <rect x="994" y="322" width="66" height="62" fill="var(--c-stone)"/>
    <rect x="994" y="318" width="66" height="8" fill="var(--c-stone2)"/>
    <rect x="994" y="380" width="66" height="8" fill="var(--c-stone2)"/>
    <circle cx="1027" cy="352" r="19" fill="var(--c-clock)"/>
    <circle cx="1027" cy="352" r="19" fill="none" stroke="var(--c-stone2)" stroke-width="4"/>
    <path d="M1027 352 V339 M1027 352 L1037 357" stroke="var(--c-dark)" stroke-width="3" stroke-linecap="round"/>
    <g class="lights-layer"><circle cx="1027" cy="352" r="19" fill="var(--c-clock)"/><path d="M1027 352 V339 M1027 352 L1037 357" stroke="var(--c-dark)" stroke-width="3" stroke-linecap="round"/></g>
    <rect x="1004" y="394" width="46" height="52" fill="var(--c-roof)" opacity=".85"/>
    <path d="M1010 446 V402 M1016 446 V402 M1022 446 V402 M1034 446 V402 M1040 446 V402 M1046 446 V402" stroke="var(--c-stone2)" stroke-width="2.6" opacity=".7"/>
    <rect x="994" y="300" width="66" height="10" fill="var(--c-stone2)"/>
    <path d="M994 300 L1001 262 H1053 L1060 300 Z" fill="var(--c-roof)"/>
    <path d="M1027 262 V214" stroke="var(--c-roof)" stroke-width="3"/>
    <circle cx="1027" cy="210" r="4.4" fill="var(--c-accent)"/>
    <path d="M990 306 L990 284 L1000 306 Z M1064 306 L1064 284 L1054 306 Z" fill="var(--c-stone2)"/>
  </g>
  <g id="l-city-mid">
    ${roundTree(1490, 744, 0.5)}
    ${roundTree(1566, 748, 0.64)}
    ${roundTree(1626, 742, 0.48)}
    <rect x="1404" y="668" width="34" height="78" rx="3" fill="var(--c-red)"/>
    <rect x="1404" y="660" width="34" height="9" rx="3" fill="var(--c-red2)"/>
    <rect class="win-glass" x="1410" y="676" width="22" height="30" rx="2"/>
    <rect class="win-lit" x="1410" y="676" width="22" height="30" rx="2"/>
    <rect x="1406" y="738" width="30" height="6" fill="var(--c-dark)" opacity=".5"/>
    ${lampPost(962, 746, 0.72, { side: 1 })}
  </g>
  <g id="l-city-near"></g>
  <g id="l-city-front">
    <rect x="-40" y="752" width="1680" height="150" fill="var(--c-water)"/>
    <rect x="-40" y="802" width="1680" height="100" fill="var(--c-water2)" opacity=".55"/>
    <rect x="-40" y="740" width="1680" height="14" fill="var(--c-stone2)"/>
    <path d="M-40 744 H1640" stroke="var(--c-light)" stroke-width="3" opacity=".28"/>
    <g stroke="var(--c-light)" stroke-linecap="round" opacity=".26">
      <path d="M1150 792 h56 M1240 806 h74 M1350 794 h44 M1180 848 h70 M1320 866 h58 M1430 834 h64 M1120 876 h50" stroke-width="3"/>
    </g>
    <g transform="translate(1318 826)">
      <g class="city-bob" style="--bob-dur:6.2s">
        <ellipse cx="0" cy="14" rx="96" ry="7" fill="var(--c-water2)" opacity=".45"/>
        <path d="M-92 -8 H88 L72 14 H-72 Z" fill="var(--c-light)"/>
        <path d="M-92 -8 H88 L84 -1 H-89 Z" fill="var(--c-red)"/>
        <rect x="-56" y="-30" width="92" height="22" rx="4" fill="var(--c-stone)"/>
        <rect class="win-lit" x="-48" y="-25" width="16" height="11" rx="2"/>
        <rect class="win-lit" x="-28" y="-25" width="16" height="11" rx="2"/>
        <rect class="win-lit" x="-8" y="-25" width="16" height="11" rx="2"/>
        <rect class="win-lit" x="12" y="-25" width="16" height="11" rx="2"/>
        <rect x="38" y="-52" width="12" height="30" rx="2" fill="var(--c-stone2)"/>
        <rect x="-70" y="-58" width="10" height="30" rx="2" fill="var(--c-stone2)"/>
        <path d="M-92 -8 V-28 M-80 -8 V-28 M-68 -8 V-28 M-56 -8 V-28 M-44 -8 V-28 M-32 -8 V-28 M-20 -8 V-28 M-8 -8 V-28 M4 -8 V-28 M16 -8 V-28 M28 -8 V-28 M40 -8 V-28 M52 -8 V-28 M64 -8 V-28 M76 -8 V-28" stroke="var(--c-stone2)" stroke-width="1.6" opacity=".75"/>
        <path d="M-92 -28 H84" stroke="var(--c-stone2)" stroke-width="2.2"/>
        <circle cx="-66" cy="-2" r="5" fill="var(--c-light)" opacity=".8"/><circle cx="-66" cy="-2" r="2.2" fill="var(--c-red)"/>
        <path d="M-92 -8 V-46" stroke="var(--c-dark)" stroke-width="2.4"/><rect x="-90" y="-46" width="22" height="13" fill="var(--c-red)"/><path d="M-84 -46 V-33 M-75 -46 V-33 M-90 -39.5 H-68" stroke="var(--c-light)" stroke-width="3"/>
        <rect x="-60" y="-2" width="130" height="10" fill="var(--c-stone2)" opacity=".5"/>
        <rect class="win-lit" x="-44" y="-1" width="12" height="7" rx="1.5"/>
        <rect class="win-lit" x="-24" y="-1" width="12" height="7" rx="1.5"/>
        <rect class="win-lit" x="-4" y="-1" width="12" height="7" rx="1.5"/>
        <rect class="win-lit" x="16" y="-1" width="12" height="7" rx="1.5"/>
      </g>
    </g>
    ${bridgeArcs}
    <rect x="-40" y="720" width="1080" height="5" fill="var(--c-stone2)"/>
    <path d="M-40 721.6 H1040" stroke="var(--c-light)" stroke-width="1.8" opacity=".5"/>
    ${balustrade}
    <rect x="-40" y="738" width="1080" height="4.2" fill="var(--c-stone2)"/>
    <rect x="-40" y="742" width="1080" height="12" fill="var(--c-stone)"/>
    <path d="M-40 744 H1040" stroke="var(--c-light)" stroke-width="2.6" opacity=".45"/>
    <path d="M-40 753 H1040" stroke="var(--c-dark)" stroke-width="2" opacity=".25"/>
    <g>
      <rect x="590" y="686" width="98" height="56" rx="7" fill="var(--c-red)"/>
      <rect x="590" y="710" width="98" height="5" fill="var(--c-red2)"/>
      ${busWindows}
      <rect class="lamp" x="678" y="722" width="10" height="7" rx="2"/>
      <circle cx="612" cy="742" r="10" fill="var(--c-dark)"/><circle cx="612" cy="742" r="4" fill="var(--c-stone2)"/>
      <circle cx="668" cy="742" r="10" fill="var(--c-dark)"/><circle cx="668" cy="742" r="4" fill="var(--c-stone2)"/>
    </g>
    <g transform="translate(536 740)">
      <path d="M-44 0 V-18 Q-44 -26 -32 -28 L-18 -42 Q-8 -48 12 -48 Q30 -46 38 -34 L48 -26 Q52 -18 50 -4 V0 Z" fill="var(--c-dark)"/>
      <path d="M-16 -40 Q-6 -44 10 -44 Q26 -42 32 -32 H-22 Z" fill="var(--c-glass)"/>
      <rect class="win-lit" x="-16" y="-40" width="22" height="9" rx="2"/>
      <path d="M-44 -18 H50" stroke="var(--c-stone2)" stroke-width="2.4" opacity=".6"/>
      <circle cx="-28" cy="2" r="10" fill="var(--c-dark)"/><circle cx="-28" cy="2" r="4.4" fill="var(--c-stone2)"/>
      <circle cx="32" cy="2" r="10" fill="var(--c-dark)"/><circle cx="32" cy="2" r="4.4" fill="var(--c-stone2)"/>
      <circle class="lamp" cx="46" cy="-12" r="3.4"/>
    </g>
    <g transform="translate(1540 842) scale(.6)"><g class="city-bob" style="--bob-dur:5.2s">
      <ellipse cx="0" cy="16" rx="88" ry="7" fill="var(--c-water2)" opacity=".45"/>
      <path d="M-86 0 H84 L68 16 H-70 Z" fill="var(--c-light)"/>
      <path d="M-86 0 H84 L80 5 H-84 Z" fill="var(--c-red2)"/>
      <rect x="-58" y="-28" width="94" height="24" rx="4" fill="var(--c-stone)"/>
      <rect class="win-lit" x="-50" y="-22" width="16" height="11" rx="2"/><rect class="win-lit" x="-30" y="-22" width="16" height="11" rx="2"/><rect class="win-lit" x="-10" y="-22" width="16" height="11" rx="2"/><rect class="win-lit" x="10" y="-22" width="16" height="11" rx="2"/>
      <rect x="14" y="-44" width="10" height="18" rx="2" fill="var(--c-stone2)"/>
      <path d="M58 -28 V-52" stroke="var(--c-dark)" stroke-width="3"/><path d="M60 -52 L82 -46 L60 -40 Z" fill="var(--c-red)"/>
    </g></g>
    ${lampPost(120, 744, 0.86, { side: 1 })}
    ${lampPost(340, 744, 0.86, { side: 1 })}
    ${lampPost(468, 744, 0.86, { side: 1 })}
    ${lampPost(840, 744, 0.86, { side: 1 })}
    ${person(352, 746, 0.84)}
    ${person(388, 746, 0.72)}
    ${person(742, 746, 0.8)}
    ${person(770, 746, 0.66)}
    <ellipse id="l-lake-reflection" cx="0" cy="836" rx="70" ry="120" fill="url(#l-glow-reflection)"/>
  </g>`;
}

function romeArt() {
  const random = rng(1517);
  const colCx = 836;
  const dipAt = (cx) => 24 * ((cx - colCx) / 214) ** 2;
  const tiers = [[604, 654], [656, 704], [708, 760]];
  let colArches = "";
  let colLights = "";
  let colPilasters = "";
  let colAttic = "";
  for (let i = 0; i < 10; i += 1) {
    const cx = 642 + i * 43;
    const dip = dipAt(cx);
    for (let t = 0; t < 3; t += 1) {
      const [ty, by] = tiers[t];
      const top = ty + dip * (1 - t * 0.16);
      const bot = by + dip * (1 - t * 0.16);
      const r = t === 2 ? 11 : 12.5;
      colArches += `<path d="M${n(cx - r)} ${n(bot)} V${n(top + r + 2)} A${n(r)} ${n(r)} 0 0 1 ${n(cx + r)} ${n(top + r + 2)} V${n(bot)} Z" fill="var(--c-arch)"/>`;
      if ((i + t * 2) % 5 === 1) colLights += `<path d="M${n(cx - r + 3)} ${n(bot - 2)} V${n(top + r + 6)} A${n(r - 3)} ${n(r - 3)} 0 0 1 ${n(cx + r - 3)} ${n(top + r + 6)} V${n(bot - 2)} Z"/>`;
    }
    colPilasters += `<rect x="${n(cx + 15)}" y="${n(602 + dip)}" width="6" height="${n(158 - dip)}" fill="var(--c-stone2)" opacity=".7"/><rect x="${n(cx + 15)}" y="${n(602 + dip)}" width="2" height="${n(158 - dip)}" fill="var(--c-light)" opacity=".5"/>`;
    if (i < 8) {
      const ro = dipAt(cx + 21.5) * 0.55;
      colAttic += `<rect x="${n(cx + 15.5)}" y="${n(566 + ro)}" width="5" height="${n(32 - ro * 0.3)}" fill="var(--c-stone2)" opacity=".75"/><rect x="${n(cx + 8)}" y="${n(576 + ro)}" width="11" height="15" rx="1.5" fill="var(--c-arch)" opacity=".8"/>`;
    }
  }
  let rubble = "";
  for (let i = 0; i < 18; i += 1) {
    const rx = 760 + random() * 420;
    const ry = 772 + random() * 22;
    rubble += `<ellipse cx="${n(rx)}" cy="${n(ry)}" rx="${n(4 + random() * 8)}" ry="${n(2.5 + random() * 3)}" fill="var(--c-stone2)" opacity=".55"/>`;
  }
  let cobbles = "";
  for (let i = 0; i < 46; i += 1) {
    cobbles += `<ellipse cx="${n(-20 + random() * 1680)}" cy="${n(808 + random() * 96)}" rx="${n(9 + random() * 14)}" ry="${n(2 + random() * 2)}" fill="var(--c-ground2)" opacity=".4"/>`;
  }
  let balusters = "";
  for (let bx = -20; bx < 1640; bx += 26) balusters += `<path d="M${bx} 880 h12 v3 q-2 4 0 8 v9 h-12 v-9 q2 -4 0 -8 Z"/>`;
  return `
  <g id="l-city-back">
    ${ridge([[-40, 650], [200, 612], [430, 630], [680, 664], [900, 676], [1160, 648], [1400, 630], [1640, 652]], 790, "var(--c-far)")}
    ${ridge([[-40, 700], [260, 672], [520, 690], [780, 704], [1080, 686], [1360, 694], [1640, 678]], 790, "var(--c-far2)", { opacity: 0.82 })}
    <g fill="var(--c-far2)">
      <rect x="1316" y="604" width="48" height="88"/>
      <path d="M1312 604 C1312 566 1340 548 1340 548 C1340 548 1368 566 1368 604 Z"/>
      <rect x="1334" y="526" width="12" height="24"/>
    </g>
    <g fill="var(--c-far)" opacity=".8">
      <ellipse cx="240" cy="650" rx="86" ry="30"/>
      <rect x="236" y="650" width="8" height="40"/>
      <ellipse cx="1460" cy="628" rx="96" ry="34"/>
      <rect x="1456" y="628" width="8" height="46"/>
    </g>
  </g>
  <g id="l-city-far">
    ${skyline({ x: 6, end: 336, base: 760, minW: 30, maxW: 54, minH: 40, maxH: 98, fills: ["var(--c-far2)", "var(--c-mid2)"], win: true, winX: 14, winY: 20, seed: 73 })}
    ${skyline({ x: 470, end: 790, base: 760, minW: 34, maxW: 62, minH: 46, maxH: 120, fills: ["var(--c-mid)", "var(--c-far2)"], win: true, winX: 15, winY: 21, seed: 71 })}
    ${skyline({ x: 1262, end: 1640, base: 760, minW: 34, maxW: 64, minH: 44, maxH: 122, fills: ["var(--c-far2)", "var(--c-mid2)"], win: true, winX: 15, winY: 21, seed: 72 })}
    <g transform="translate(836 760) scale(1.13) translate(-836 -760)">
      <ellipse class="lamp-glow" cx="836" cy="650" rx="230" ry="110"/>
      <path d="M622 760 V586 C 702 552 970 552 1050 586 V760 Z" fill="var(--c-stone)"/>
      <path d="M836 566 C 900 560 982 568 1050 586 V760 H836 Z" fill="var(--c-dark)" opacity=".13"/>
      <path d="M622 586 C 702 552 970 552 1050 586 L1050 598 C 970 566 702 566 622 598 Z" fill="var(--c-stone2)" opacity=".5"/>
      ${colAttic}
      ${colPilasters}
      ${colArches}
      <path d="M622 602 C 702 572 970 572 1050 602 M622 654 C 702 626 970 626 1050 654 M622 706 C 702 680 970 680 1050 706" fill="none" stroke="var(--c-stone2)" stroke-width="4" opacity=".8"/>
      <path d="M622 596 C 702 566 970 566 1050 596" fill="none" stroke="var(--c-light)" stroke-width="2" opacity=".45"/>
      <path d="M986 566 l10 8 l-6 12 l12 8" fill="none" stroke="var(--c-stone2)" stroke-width="4" opacity=".65"/>
      <path d="M616 760 H1056" stroke="var(--c-stone2)" stroke-width="6" opacity=".7"/>
      <g class="lights-layer" fill="#ffd98a">${colLights}</g>
    </g>
    <g>
      <rect x="1090" y="672" width="136" height="88" fill="var(--c-stone)"/>
      <rect x="1090" y="672" width="136" height="8" fill="var(--c-light)" opacity=".45"/>
      <rect x="1084" y="656" width="148" height="18" fill="var(--c-stone2)"/>
      <rect x="1084" y="648" width="148" height="9" fill="var(--c-stone)"/>
      <path d="M1108 760 V706 Q1118 692 1128 706 V760 Z M1146 760 V700 Q1158 682 1170 700 V760 Z M1188 760 V706 Q1198 692 1208 706 V760 Z" fill="var(--c-arch)"/>
      <g class="lights-layer" fill="#ffd98a"><path d="M1108 760 V706 Q1118 692 1128 706 V760 Z M1146 760 V700 Q1158 682 1170 700 V760 Z M1188 760 V706 Q1198 692 1208 706 V760 Z"/></g>
      <g fill="var(--c-stone2)"><rect x="1130" y="690" width="8" height="70"/><rect x="1172" y="690" width="8" height="70"/><rect x="1092" y="690" width="8" height="70"/><rect x="1214" y="690" width="8" height="70"/></g>
      <g fill="var(--c-arch)" opacity=".8"><rect x="1112" y="662" width="22" height="10" rx="1"/><rect x="1150" y="662" width="16" height="10" rx="1"/><rect x="1184" y="662" width="22" height="10" rx="1"/></g>
      <rect x="1080" y="756" width="156" height="6" fill="var(--c-stone2)"/>
      <rect x="1146" y="640" width="24" height="18" fill="var(--c-stone2)"/>
    </g>
    <g opacity=".9">
      ${cypress(754, 760, 0.72)}
      ${cypress(1196, 760, 0.62)}
    </g>
  </g>
  <g id="l-city-mid">
    <g>
      <ellipse cx="496" cy="762" rx="90" ry="6" fill="var(--c-dark)" opacity=".16"/>
      <rect x="416" y="748" width="160" height="12" fill="var(--c-stone2)"/>
      <rect x="424" y="738" width="144" height="10" fill="var(--c-stone)"/>
      <g fill="var(--c-stone)"><rect x="432" y="692" width="11" height="48"/><rect x="455" y="692" width="11" height="48"/><rect x="478" y="692" width="11" height="48"/><rect x="501" y="692" width="11" height="48"/><rect x="524" y="692" width="11" height="48"/><rect x="545" y="692" width="11" height="48"/></g>
      <g fill="var(--c-stone2)"><rect x="428" y="688" width="19" height="6"/><rect x="451" y="688" width="19" height="6"/><rect x="474" y="688" width="19" height="6"/><rect x="497" y="688" width="19" height="6"/><rect x="520" y="688" width="19" height="6"/><rect x="541" y="688" width="19" height="6"/></g>
      <path d="M424 678 L496 644 L568 678 Z" fill="var(--c-stone2)"/>
      <path d="M434 676 L496 650 L558 676 Z" fill="var(--c-stone)" opacity=".7"/>
      <rect x="424" y="676" width="144" height="12" fill="var(--c-stone)"/>
      <circle cx="496" cy="670" r="5" fill="var(--c-accent)"/>
      <g fill="var(--c-arch)" opacity=".45"><rect x="440" y="700" width="4" height="36"/><rect x="485" y="700" width="4" height="36"/><rect x="530" y="700" width="4" height="36"/></g>
      <g fill="var(--c-stone2)"><rect x="572" y="706" width="12" height="54"/><rect x="570" y="700" width="16" height="7"/><ellipse cx="578" cy="758" rx="10" ry="4"/></g>
    </g>
    ${umbrellaPine(458, 762, 1.12)}
    ${umbrellaPine(1312, 758, 0.9)}
    ${umbrellaPine(1518, 770, 1.18)}
    ${cypress(372, 760, 0.8)}
    ${cypress(548, 760, 0.76)}
    ${cypress(1392, 760, 0.72)}
    ${cypress(1608, 760, 0.68)}
    <g transform="translate(696 758)">
      <ellipse cx="0" cy="3" rx="34" ry="5" fill="var(--c-dark)" opacity=".2"/>
      <rect x="-26" y="-28" width="52" height="28" rx="3" fill="var(--c-accent3)"/>
      <rect x="-22" y="-18" width="44" height="14" rx="2" fill="var(--c-arch)" opacity=".75"/>
      <path d="M-32 -28 Q 0 -58 32 -28 Z" fill="var(--c-accent)"/>
      <path d="M-16 -28 Q 0 -56 16 -28 Z" fill="var(--c-light)"/>
      <circle cx="-22" cy="2" r="7" fill="var(--c-dark)"/><circle cx="22" cy="2" r="7" fill="var(--c-dark)"/>
      <circle cx="-22" cy="2" r="2.6" fill="var(--c-stone2)"/><circle cx="22" cy="2" r="2.6" fill="var(--c-stone2)"/>
    </g>
    <g transform="translate(1424 758)">
      <ellipse cx="0" cy="3" rx="34" ry="5" fill="var(--c-dark)" opacity=".2"/>
      <rect x="-26" y="-28" width="52" height="28" rx="3" fill="var(--c-stone2)"/>
      <rect x="-22" y="-18" width="44" height="14" rx="2" fill="var(--c-arch)" opacity=".75"/>
      <path d="M-32 -28 Q 0 -58 32 -28 Z" fill="var(--c-accent2)"/>
      <path d="M-16 -28 Q 0 -56 16 -28 Z" fill="var(--c-light)"/>
      <circle cx="-22" cy="2" r="7" fill="var(--c-dark)"/><circle cx="22" cy="2" r="7" fill="var(--c-dark)"/>
      <circle cx="-22" cy="2" r="2.6" fill="var(--c-stone2)"/><circle cx="22" cy="2" r="2.6" fill="var(--c-stone2)"/>
    </g>
  </g>
  <g id="l-city-near"></g>
  <g id="l-city-front">
    <defs>
      <linearGradient id="rome-ground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--c-ground)"/><stop offset="1" stop-color="var(--c-ground2)"/></linearGradient>
    </defs>
    <rect x="-40" y="756" width="1680" height="150" fill="url(#rome-ground)"/>
    <path d="M-40 764 C 240 752 520 768 800 760 C 1080 752 1360 766 1640 758" fill="none" stroke="var(--c-light)" stroke-width="3" opacity=".22"/>
    ${rubble}
    ${puddles([[770, 856, 44, 7], [1006, 876, 62, 9], [1180, 848, 38, 6], [610, 884, 46, 7]])}
    ${lampPost(700, 846, 1.06, { side: 1 })}
    ${lampPost(1270, 842, 1.06, { side: -1 })}
    ${bush(510, 790, 0.9)}
    ${bush(1600, 800, 1)}
    ${person(884, 846, 0.92)}
    ${person(924, 850, 0.78)}
    ${person(1082, 832, 0.84)}
    ${cobbles}
    <g fill="none" stroke="var(--c-ground2)" stroke-width="2.4" opacity=".28">
      <path d="M160 892 Q 236 842 312 892 M332 892 Q 408 842 484 892 M504 892 Q 580 842 656 892 M676 892 Q 752 842 828 892 M848 892 Q 924 842 1000 892 M1020 892 Q 1096 842 1172 892 M1192 892 Q 1268 842 1344 892 M1364 892 Q 1440 842 1516 892"/>
    </g>
    <g>
      <ellipse cx="330" cy="832" rx="86" ry="8" fill="var(--c-dark)" opacity=".16"/>
      <rect x="252" y="824" width="156" height="10" fill="var(--c-stone2)"/>
      <rect x="262" y="722" width="20" height="102" fill="var(--c-stone)"/><rect x="262" y="722" width="6" height="102" fill="var(--c-light)" opacity=".5"/>
      <path d="M268 730 V816 M274 730 V816" stroke="var(--c-stone2)" stroke-width="1.6" opacity=".5"/>
      <rect x="318" y="746" width="20" height="78" fill="var(--c-stone)"/><rect x="318" y="746" width="6" height="78" fill="var(--c-light)" opacity=".5"/>
      <path d="M324 754 V816 M330 754 V816" stroke="var(--c-stone2)" stroke-width="1.6" opacity=".5"/>
      <rect x="374" y="730" width="20" height="94" fill="var(--c-stone)"/><rect x="374" y="730" width="6" height="94" fill="var(--c-light)" opacity=".5"/>
      <path d="M380 738 V816 M386 738 V816" stroke="var(--c-stone2)" stroke-width="1.6" opacity=".5"/>
      <rect x="254" y="712" width="36" height="11" rx="2" fill="var(--c-stone2)"/><rect x="310" y="736" width="36" height="11" rx="2" fill="var(--c-stone2)"/><rect x="366" y="720" width="36" height="11" rx="2" fill="var(--c-stone2)"/>
      <path d="M254 712 L260 708 H284 L290 712 M310 736 L316 732 H340 L346 736 M366 720 L372 716 H396 L402 720" stroke="var(--c-light)" stroke-width="2.4" opacity=".45" fill="none"/>
      <path d="M270 712 V690 M279 712 V696 M328 736 V720 M336 736 V726 M384 720 V692 M393 720 V700" stroke="var(--c-stone2)" stroke-width="2.4" opacity=".4"/>
      <path d="M258 758 C 280 748 300 748 314 756" fill="none" stroke="var(--c-accent2)" stroke-width="5" opacity=".7"/>
      <g fill="var(--c-accent2)"><circle cx="266" cy="754" r="6"/><circle cx="288" cy="748" r="7"/><circle cx="304" cy="752" r="5"/></g>
    </g>
    <g>
      <rect x="534" y="782" width="64" height="26" rx="3" fill="var(--c-roof)"/>
      <rect x="530" y="776" width="72" height="8" rx="3" fill="var(--c-accent3)"/>
      <g fill="var(--c-accent2)"><circle cx="546" cy="774" r="7"/><circle cx="566" cy="770" r="8"/><circle cx="586" cy="774" r="7"/></g>
      <g fill="var(--c-accent)"><circle cx="556" cy="768" r="5"/><circle cx="576" cy="766" r="5"/><circle cx="594" cy="770" r="4"/></g>
    </g>
    ${person(612, 862, 0.8)}
    ${person(1010, 842, 0.72)}
    ${person(1468, 850, 0.86)}
    ${person(650, 856, 0.7, "var(--c-accent)")}
    ${person(952, 870, 0.82)}
    ${person(1064, 868, 0.68, "var(--c-accent2)")}
    ${person(1338, 858, 0.78)}
    ${person(1372, 862, 0.64, "var(--c-accent)")}
    ${person(1548, 868, 0.74)}
    <g transform="translate(1250 838)">
      <ellipse cx="0" cy="8" rx="44" ry="9" fill="var(--c-dark)" opacity=".16"/>
      <ellipse cx="0" cy="2" rx="42" ry="11" fill="var(--c-stone2)"/>
      <ellipse cx="0" cy="-1" rx="36" ry="7" fill="var(--c-water)"/>
      <rect x="-6" y="-22" width="12" height="22" fill="var(--c-stone)"/>
      <path d="M0 -22 V-44" stroke="var(--c-light)" stroke-width="3" opacity=".85"/>
      <path d="M0 -44 q -14 8 -20 16 M0 -44 q 14 8 20 16 M0 -50 q -6 4 -8 10 M0 -50 q 6 4 8 10" fill="none" stroke="var(--c-light)" stroke-width="2.4" opacity=".7" stroke-linecap="round"/>
    </g>
    <g transform="translate(960 860)">
      <ellipse cx="0" cy="10" rx="34" ry="5" fill="var(--c-dark)" opacity=".2"/>
      <rect x="-26" y="-28" width="52" height="28" rx="4" fill="var(--c-light)"/>
      <rect x="-26" y="-22" width="52" height="8" fill="var(--c-accent)"/>
      <path d="M-32 -28 Q 0 -52 32 -28 Z" fill="var(--c-accent2)"/>
      <path d="M-16 -28 Q 0 -50 16 -28 Z" fill="var(--c-light)"/>
      <circle cx="-18" cy="4" r="9" fill="var(--c-dark)"/><circle cx="18" cy="4" r="9" fill="var(--c-dark)"/>
      <circle cx="-18" cy="4" r="3" fill="var(--c-stone2)"/><circle cx="18" cy="4" r="3" fill="var(--c-stone2)"/>
      <path d="M34 -30 V-54" stroke="var(--c-dark)" stroke-width="3"/><circle class="lamp" cx="34" cy="-56" r="4"/>
    </g>
    <g>
      <rect x="-40" y="870" width="1680" height="9" fill="var(--c-stone)"/>
      <rect x="-40" y="879" width="1680" height="4" fill="var(--c-stone2)" opacity=".8"/>
      <g fill="var(--c-stone2)">${balusters}</g>
      <rect x="-40" y="888" width="1680" height="14" fill="var(--c-ground2)"/>
      <path d="M-40 871 H1640" stroke="var(--c-light)" stroke-width="2.6" opacity=".5"/>
    </g>
    <g stroke="var(--c-ground2)" stroke-width="2" opacity=".32">
      <path d="M-40 800 H1640 M-40 836 H1640 M-40 876 H1640 M120 760 L60 900 M360 760 L330 900 M600 760 L590 900 M840 760 L850 900 M1080 760 L1110 900 M1320 760 L1370 900 M1560 760 L1630 900"/>
    </g>
  </g>`;
}

function veniceArt() {
  const random = rng(697);
  const poleSpecs = [[86, 1.0, "var(--c-accent2)", "var(--c-light)"], [300, 0.86, "var(--c-accent)", "var(--c-light)"], [588, 0.95, "var(--c-accent)", "var(--c-light)"], [632, 1.1, "var(--c-accent3)", "var(--c-light)"], [1372, 1.0, "var(--c-accent)", "var(--c-light)"], [1420, 0.84, "var(--c-accent3)", "var(--c-light)"], [1560, 0.92, "var(--c-accent)", "var(--c-light)"]];
  let poles = "";
  for (const [px, s, ca, cb] of poleSpecs) {
    let stripes = "";
    for (let i = 0; i < 6; i += 1) stripes += `<rect x="${n(px - 5 * s)}" y="${n(844 - i * 13 * s)}" width="${n(10 * s)}" height="${n(13 * s)}" fill="${i % 2 === 0 ? ca : cb}"/>`;
    poles += `${stripes}<ellipse cx="${px}" cy="${n(844 - 78 * s)}" rx="${n(6 * s)}" ry="${n(4 * s)}" fill="${ca}"/>`;
  }
  let quatrefoils = "";
  let diamonds = "";
  for (let i = 0; i < 10; i += 1) {
    const qx = 1042 + i * 32.6;
    quatrefoils += `<circle cx="${n(qx)}" cy="644" r="7" fill="var(--c-light)" opacity=".92"/><circle cx="${n(qx)}" cy="644" r="3.2" fill="var(--c-palace2)"/>`;
  }
  for (let row = 0; row < 2; row += 1) {
    for (let i = 0; i < 19; i += 1) {
      const dx = 1024 + i * 18 + (row === 1 ? 9 : 0);
      const dy = 615 + row * 14;
      diamonds += `<path d="M${n(dx)} ${dy - 6} L${n(dx + 8)} ${dy} L${n(dx)} ${dy + 6} L${n(dx - 8)} ${dy} Z" fill="var(--c-palace2)" opacity=".75"/>`;
    }
  }
  let merlons = "";
  for (let mx = 1022; mx < 1356; mx += 21) merlons += `<path d="M${mx} 604 V592 h6 v6 h8 v-6 h7 v12 Z" fill="var(--c-light)"/>`;
  let quayShimmer = "";
  for (let i = 0; i < 9; i += 1) {
    const sx = 1080 + random() * 420;
    const sy = 788 + random() * 84;
    quayShimmer += `<path d="M${n(sx)} ${n(sy)} h${n(30 + random() * 46)}" stroke="var(--c-light)" stroke-width="3" stroke-linecap="round" opacity=".24"/>`;
  }
  const goldArches = arcade(1036, 696, 308, 40, 9, "#ffd98a", 0.6) + arcade(1034, 654, 314, 34, 10, "#ffd98a", 0.54);
  const palFills = ["var(--c-palace)", "var(--c-stone)", "var(--c-palace2)", "var(--c-brick)"];
  let palazzi = "";
  let px = 18;
  let pi = 0;
  while (px < 770) {
    const pw = 86 + random() * 34;
    const ph = 116 + random() * 66;
    const top = 740 - ph;
    const fill = palFills[pi % palFills.length];
    palazzi += `<rect x="${n(px)}" y="${n(top)}" width="${n(pw)}" height="${n(ph)}" fill="${fill}"/>`;
    palazzi += `<rect x="${n(px + pw * 0.84)}" y="${n(top)}" width="${n(pw * 0.16)}" height="${n(ph)}" fill="var(--c-dark)" opacity=".13"/>`;
    palazzi += `<rect x="${n(px + pw * 0.07)}" y="${n(top + 9)}" width="${n(pw * 0.86)}" height="6" fill="var(--c-light)" opacity=".55"/>`;
    for (let row = 0; row < 2; row += 1) {
      const wy = top + 26 + row * 36;
      for (let c = 0; c < 3; c += 1) {
        const wx = px + pw * 0.16 + c * pw * 0.26;
        const ww = pw * 0.15;
        const wp = `<path d="M${n(wx)} ${n(wy + 22)} V${n(wy + 6)} Q${n(wx + ww / 2)} ${n(wy - 6)} ${n(wx + ww)} ${n(wy + 6)} V${n(wy + 22)} Z"`;
        palazzi += `${wp} fill="var(--c-arch)" opacity=".85"/>`;
        if ((c + row + pi) % 3 !== 0) palazzi += `${wp} class="win-lit"/>`;
      }
    }
    palazzi += `<rect x="${n(px + pw * 0.14)}" y="${n(top + 44)}" width="${n(pw * 0.72)}" height="4" fill="var(--c-stone2)"/>`;
    palazzi += `<rect x="${n(px + pw * 0.32)}" y="${n(top + ph - 46)}" width="${n(pw * 0.36)}" height="16" fill="var(--c-light)" opacity=".55"/>`;
    palazzi += `<g fill="var(--c-arch)" opacity=".55"><path d="M${n(px + pw * 0.24)} ${n(top + 62)} v-10 q 4 -8 8 0 v10 Z M${n(px + pw * 0.4)} ${n(top + 62)} v-10 q 4 -8 8 0 v10 Z M${n(px + pw * 0.56)} ${n(top + 62)} v-10 q 4 -8 8 0 v10 Z"/></g>`;
    palazzi += `<path d="M${n(px + pw * 0.1)} ${n(top + 98)} H${n(px + pw * 0.9)}" stroke="var(--c-stone2)" stroke-width="3" opacity=".65"/><g fill="var(--c-accent)"><circle cx="${n(px + pw * 0.26)}" cy="${n(top + 94)}" r="3.4"/><circle cx="${n(px + pw * 0.34)}" cy="${n(top + 92)}" r="4"/><circle cx="${n(px + pw * 0.42)}" cy="${n(top + 94)}" r="3.4"/></g><g fill="var(--c-accent2)"><circle cx="${n(px + pw * 0.64)}" cy="${n(top + 94)}" r="3.4"/><circle cx="${n(px + pw * 0.72)}" cy="${n(top + 92)}" r="4"/><circle cx="${n(px + pw * 0.8)}" cy="${n(top + 94)}" r="3.4"/></g>`;
    palazzi += `<rect x="${n(px + pw * 0.08)}" y="${n(top - 10)}" width="${n(pw * 0.1)}" height="12" fill="var(--c-roof)"/><rect x="${n(px + pw * 0.64)}" y="${n(top - 16)}" width="${n(pw * 0.09)}" height="18" fill="${fill}"/><rect x="${n(px + pw * 0.62)}" y="${n(top - 20)}" width="${n(pw * 0.13)}" height="5" fill="var(--c-roof)"/>`;
    if (pi % 2 === 0) {
      palazzi += `<path d="M${n(px + pw * 0.2)} ${n(top + 74)} Q ${n(px + pw * 0.5)} ${n(top + 94)} ${n(px + pw * 0.84)} ${n(top + 72)}" fill="none" stroke="var(--c-dark)" stroke-width="1.6" opacity=".6"/>`;
      for (let cl = 0; cl < 5; cl += 1) {
        const clothFill = ["var(--c-accent)", "var(--c-light)", "var(--c-accent3)", "var(--c-accent2)"][(cl + pi) % 4];
        palazzi += `<rect x="${n(px + pw * 0.24 + cl * pw * 0.12)}" y="${n(top + 74 + (2 - Math.abs(cl - 2)) * 4)}" width="${n(pw * 0.08)}" height="12" rx="1.5" fill="${clothFill}"/>`;
      }
    }
    px += pw + 3;
    pi += 1;
  }
  return `
  <g id="l-city-back">
    <rect x="-40" y="676" width="1680" height="80" fill="var(--c-far2)" opacity=".42"/>
    ${ridge([[-40, 712], [200, 700], [420, 710], [640, 702], [900, 714], [1180, 704], [1420, 712], [1640, 704]], 770, "var(--c-far)", { opacity: 0.6 })}
    <g fill="var(--c-far)" opacity=".9">
      <rect x="322" y="640" width="96" height="80"/>
      <path d="M344 640 C344 612 370 602 370 602 C370 602 396 612 396 640 Z"/>
      <rect x="366" y="586" width="8" height="18"/>
      <rect x="432" y="656" width="14" height="64"/>
      <path d="M430 656 L439 618 L448 656 Z"/>
    </g>
  </g>
  <g id="l-city-far">
    ${palazzi}
    <rect x="854" y="640" width="172" height="96" fill="var(--c-stone)"/>
    ${arcade(858, 668, 164, 64, 5, "var(--c-arch)", 0.6)}
    <g class="lights-layer">${arcade(858, 668, 164, 64, 5, "#ffd98a", 0.6)}</g>
    <path d="M858 640 C858 604 876 588 890 588 C904 588 922 604 922 640 Z" fill="var(--c-dome)"/>
    <path d="M896 640 C896 590 914 568 932 568 C950 568 968 590 968 640 Z" fill="var(--c-dome)"/>
    <path d="M950 640 C950 600 966 584 980 584 C994 584 1010 600 1010 640 Z" fill="var(--c-dome)"/>
    <g fill="var(--c-accent2)"><rect x="886" y="566" width="8" height="24"/><rect x="928" y="542" width="8" height="28"/><rect x="976" y="562" width="8" height="24"/><circle cx="890" cy="560" r="3"/><circle cx="932" cy="536" r="3"/><circle cx="980" cy="556" r="3"/></g>
    <g fill="var(--c-accent2)" opacity=".7"><path d="M996 640 C1006 620 1018 610 1022 604 L1022 640 Z"/></g>
    <rect x="814" y="336" width="44" height="400" fill="var(--c-brick)"/>
    <rect x="814" y="336" width="12" height="400" fill="var(--c-light)" opacity=".24"/>
    <rect x="846" y="336" width="12" height="400" fill="var(--c-dark)" opacity=".16"/>
    <g stroke="var(--c-brick2)" stroke-width="2.4" opacity=".55"><path d="M824 338 V732 M836 338 V732 M848 338 V732"/></g>
    <path d="M814 420 H858 M814 520 H858 M814 620 H858 M814 700 H858" stroke="var(--c-light)" stroke-width="4" opacity=".45"/>
    <path d="M816 384 V730 M854 384 V730" stroke="var(--c-stone2)" stroke-width="3" opacity=".65"/>
    <path class="win-glass" d="M830 472 V430 Q836 412 842 430 V472 Z"/><path class="win-lit" d="M830 472 V430 Q836 412 842 430 V472 Z"/>
    <g fill="var(--c-arch)" opacity=".8"><rect x="824" y="560" width="6" height="22" rx="3"/><rect x="834" y="552" width="6" height="30" rx="3"/><rect x="844" y="560" width="6" height="22" rx="3"/></g>
    <g class="lights-layer" fill="#ffd98a"><rect x="834" y="554" width="6" height="26" rx="3"/></g>
    <g>
      <rect x="802" y="686" width="68" height="10" fill="var(--c-stone)"/>
      <rect x="806" y="680" width="60" height="8" fill="var(--c-stone2)"/>
      <rect x="806" y="696" width="60" height="42" fill="var(--c-light)"/>
      ${arcade(809, 700, 54, 36, 3, "var(--c-arch)", 0.62)}
      <g class="lights-layer">${arcade(809, 700, 54, 36, 3, "#ffd98a", 0.62)}</g>
      <g fill="var(--c-stone)"><rect x="820" y="700" width="5" height="38"/><rect x="837" y="700" width="5" height="38"/><rect x="854" y="700" width="5" height="38"/></g>
      <g fill="var(--c-accent2)"><circle cx="818" cy="678" r="5"/><circle cx="845" cy="678" r="5"/><path d="M812 682 H851 V688 H812 Z"/></g>
      <rect x="800" y="736" width="72" height="8" fill="var(--c-stone2)"/>
    </g>
    <rect x="800" y="352" width="72" height="10" fill="var(--c-stone2)"/>
    <rect x="803" y="336" width="66" height="10" fill="var(--c-stone)"/>
    <g fill="var(--c-stone)"><rect x="806" y="326" width="5" height="14"/><rect x="820" y="326" width="5" height="14"/><rect x="835" y="326" width="5" height="14"/><rect x="850" y="326" width="5" height="14"/><rect x="862" y="326" width="5" height="14"/></g>
    <rect x="804" y="300" width="64" height="30" fill="var(--c-light)"/>
    ${arcade(808, 304, 56, 22, 4, "var(--c-arch)", 0.6)}
    <g class="lights-layer">${arcade(808, 304, 56, 22, 4, "#ffd98a", 0.6)}</g>
    <rect x="800" y="292" width="72" height="10" fill="var(--c-stone)"/>
    <rect x="810" y="276" width="52" height="18" fill="var(--c-stone2)"/>
    <path d="M816 280 V290 M828 280 V290 M840 280 V290 M852 280 V290" stroke="var(--c-light)" stroke-width="2.2" opacity=".6"/>
    <path d="M806 278 L836 206 L866 278 Z" fill="var(--c-copper)"/>
    <path d="M836 206 L820 278 H836 Z" fill="var(--c-light)" opacity=".16"/>
    <path d="M836 206 V186" stroke="var(--c-accent2)" stroke-width="3"/>
    <g fill="var(--c-accent2)"><circle cx="836" cy="184" r="5"/><path d="M827 190 L836 176 L845 190 L836 197 Z"/><path d="M828 182 L816 176 L828 179 Z M844 182 L856 176 L844 179 Z"/></g>
    <rect x="1024" y="566" width="330" height="30" fill="var(--c-roof)"/>
    <rect x="1020" y="600" width="340" height="136" fill="var(--c-palace)"/>
    <rect x="1020" y="604" width="340" height="4" fill="var(--c-light)" opacity=".9"/>
    ${diamonds}
    <rect x="1020" y="638" width="340" height="6" fill="var(--c-light)" opacity=".85"/>
    ${quatrefoils}
    <rect x="1020" y="690" width="340" height="6" fill="var(--c-light)" opacity=".85"/>
    ${arcade(1034, 654, 314, 34, 10, "var(--c-arch)", 0.54)}
    ${arcade(1036, 696, 308, 40, 9, "var(--c-arch)", 0.6)}
    <g class="lights-layer">${goldArches}</g>
    ${merlons}
    <g fill="var(--c-light)" opacity=".8">
      <rect x="1030" y="696" width="5" height="40"/><rect x="1064" y="696" width="5" height="40"/><rect x="1098" y="696" width="5" height="40"/><rect x="1132" y="696" width="5" height="40"/><rect x="1166" y="696" width="5" height="40"/><rect x="1200" y="696" width="5" height="40"/><rect x="1234" y="696" width="5" height="40"/><rect x="1268" y="696" width="5" height="40"/><rect x="1302" y="696" width="5" height="40"/><rect x="1336" y="696" width="5" height="40"/>
    </g>
    <g>
      <rect x="1418" y="632" width="222" height="118" fill="var(--c-stone2)"/>
      <rect x="1418" y="632" width="222" height="8" fill="var(--c-light)" opacity=".35"/>
      <path d="M1418 648 H1640 M1418 676 H1640 M1418 704 H1640" stroke="var(--c-dark)" stroke-width="2" opacity=".16"/>
      <g fill="var(--c-arch)" opacity=".8"><rect x="1436" y="660" width="12" height="22" rx="6"/><rect x="1470" y="660" width="12" height="22" rx="6"/><rect x="1504" y="660" width="12" height="22" rx="6"/><rect x="1538" y="660" width="12" height="22" rx="6"/><rect x="1572" y="660" width="12" height="22" rx="6"/><rect x="1606" y="660" width="12" height="22" rx="6"/><rect x="1440" y="692" width="12" height="26" rx="6"/><rect x="1480" y="692" width="12" height="26" rx="6"/><rect x="1520" y="692" width="12" height="26" rx="6"/><rect x="1560" y="692" width="12" height="26" rx="6"/><rect x="1600" y="692" width="12" height="26" rx="6"/></g>
      <g class="lights-layer" fill="#ffd98a"><rect x="1436" y="662" width="12" height="18" rx="6"/><rect x="1470" y="662" width="12" height="18" rx="6"/><rect x="1504" y="662" width="12" height="18" rx="6"/><rect x="1538" y="662" width="12" height="18" rx="6"/><rect x="1572" y="662" width="12" height="18" rx="6"/><rect x="1606" y="662" width="12" height="18" rx="6"/></g>
      <rect x="1414" y="622" width="230" height="11" fill="var(--c-stone)"/>
      <path d="M1414 624 L1422 614 H1636 L1644 624 Z" fill="var(--c-light)" opacity=".8"/>
      <path d="M1360 676 H1424 V704 H1360 Z" fill="var(--c-light)"/>
      <path d="M1360 690 H1424" stroke="var(--c-stone2)" stroke-width="4"/>
      <path d="M1362 676 Q 1346 678 1344 692 Q 1346 706 1362 708" fill="none" stroke="var(--c-stone)" stroke-width="7"/>
      <path d="M1360 676 H1424 V704 H1360" fill="none" stroke="var(--c-stone2)" stroke-width="3"/>
      <g fill="var(--c-arch)"><rect x="1372" y="681" width="9" height="14" rx="2"/><rect x="1390" y="681" width="9" height="14" rx="2"/><rect x="1408" y="681" width="9" height="14" rx="2"/></g>
      <g class="lights-layer" fill="#ffd98a"><rect x="1372" y="683" width="9" height="11" rx="2"/><rect x="1390" y="683" width="9" height="11" rx="2"/></g>
      <path d="M1416 624 l10 -15 h8 l-10 15 Z M1446 624 l10 -15 h8 l-10 15 Z M1476 624 l10 -15 h8 l-10 15 Z" fill="var(--c-stone)"/>
    </g>
  </g>
  <g id="l-city-mid">
    <rect x="-40" y="732" width="1680" height="22" fill="var(--c-quay)"/>
    <path d="M-40 736 H1640" stroke="var(--c-light)" stroke-width="3" opacity=".3"/>
    <g fill="var(--c-stone2)">
      <rect x="592" y="604" width="22" height="6" rx="2"/><rect x="598" y="610" width="10" height="126"/><rect x="590" y="730" width="26" height="8" rx="2"/>
      <rect x="650" y="604" width="22" height="6" rx="2"/><rect x="656" y="610" width="10" height="126"/><rect x="648" y="730" width="26" height="8" rx="2"/>
    </g>
    <g fill="var(--c-accent2)"><circle cx="603" cy="592" r="9"/><path d="M592 604 L599 580 L607 580 L614 604 Z"/><circle cx="661" cy="592" r="9"/><path d="M650 604 L657 580 L665 580 L672 604 Z"/></g>
    ${lampPost(1150, 736, 0.8, { side: 1 })}
    ${lampPost(1516, 736, 0.8, { side: -1 })}
    ${person(760, 738, 0.8)}
    ${person(798, 738, 0.66)}
  </g>
  <g id="l-city-near"></g>
  <g id="l-city-front">
    <defs>
      <linearGradient id="venice-water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--c-water)"/><stop offset="1" stop-color="var(--c-water2)"/></linearGradient>
    </defs>
    <rect x="-40" y="752" width="1680" height="150" fill="url(#venice-water)"/>
    <path d="M-40 756 H1640" stroke="var(--c-light)" stroke-width="3" opacity=".3"/>
    ${quayShimmer}
    <g opacity=".22"><rect x="180" y="758" width="26" height="46" fill="var(--c-palace)"/><rect x="420" y="758" width="30" height="54" fill="var(--c-brick)"/><rect x="640" y="758" width="24" height="40" fill="var(--c-stone)"/><rect x="1060" y="758" width="34" height="58" fill="var(--c-palace)"/><rect x="1200" y="758" width="30" height="50" fill="var(--c-palace2)"/><rect x="840" y="756" width="14" height="70" fill="var(--c-brick)"/></g>
    ${poles}
    <g transform="translate(506 862) scale(.48)"><g class="city-bob" style="--bob-dur:6.9s">
      <ellipse cx="0" cy="8" rx="90" ry="6" fill="var(--c-water2)" opacity=".4"/>
      <path d="M-88 -4 C-66 12 52 12 86 -8 L80 0 C52 14 -60 14 -84 2 Z" fill="var(--c-dark)"/>
      <path d="M-88 -4 C-90 -14 -82 -18 -74 -14 L-72 -6 Z" fill="var(--c-dark)"/>
      <path d="M76 -6 C82 -14 90 -12 88 -4 L80 -2 Z" fill="var(--c-dark)"/>
      <path d="M-30 -6 C-10 -16 14 -16 34 -6 Z" fill="var(--c-accent3)"/>
      <circle cx="48" cy="-24" r="6" fill="var(--c-dark)"/>
      <path d="M40 -20 C40 -10 46 -2 54 -2 L58 -22 Z" fill="var(--c-dark)"/>
      <path d="M44 -42 L66 8" stroke="var(--c-accent2)" stroke-width="4" stroke-linecap="round"/>
    </g></g>
    <g transform="translate(748 852) scale(.56)"><g class="city-bob" style="--bob-dur:6.6s">
      <path d="M-86 -4 C-64 12 52 12 84 -8 L78 0 C50 14 -58 14 -82 2 Z" fill="var(--c-dark)"/>
      <path d="M-86 -4 C-88 -14 -80 -18 -72 -14 L-70 -6 Z" fill="var(--c-dark)"/>
      <path d="M74 -6 C80 -14 88 -12 86 -4 L78 -2 Z" fill="var(--c-dark)"/>
      <circle cx="50" cy="-28" r="7" fill="var(--c-dark)"/>
      <path d="M40 -22 C40 -12 46 -2 54 -2 L58 -24 Z" fill="var(--c-dark)"/>
      <path d="M44 -46 L64 8" stroke="var(--c-accent2)" stroke-width="4" stroke-linecap="round"/>
    </g></g>
    <g transform="translate(996 826)"><g class="city-bob" style="--bob-dur:5.6s">
      <ellipse cx="0" cy="8" rx="90" ry="6" fill="var(--c-water2)" opacity=".45"/>
      <path d="M-88 -4 C-66 12 52 12 86 -8 L80 0 C52 14 -60 14 -84 2 Z" fill="var(--c-dark)"/>
      <path d="M-88 -4 C-90 -14 -82 -18 -74 -14 L-72 -6 Z" fill="var(--c-dark)"/>
      <path d="M76 -6 C82 -14 90 -12 88 -4 L80 -2 Z" fill="var(--c-dark)"/>
      <path d="M-32 -6 C-10 -18 16 -18 38 -6 Z" fill="var(--c-accent)"/>
      <path d="M-8 -8 C-8 -24 6 -24 6 -8 Z" fill="var(--c-palace)"/>
      <circle cx="54" cy="-28" r="6" fill="var(--c-dark)"/>
      <path d="M44 -22 C44 -12 50 -2 58 -2 L62 -24 Z" fill="var(--c-dark)"/>
      <path d="M48 -48 L68 8" stroke="var(--c-accent2)" stroke-width="3.4" stroke-linecap="round"/>
    </g></g>
    <g transform="translate(1236 878) scale(.56)"><g class="city-bob" style="--bob-dur:7.4s">
      <ellipse cx="0" cy="8" rx="90" ry="6" fill="var(--c-water2)" opacity=".45"/>
      <path d="M-88 -4 C-66 12 52 12 86 -8 L80 0 C52 14 -60 14 -84 2 Z" fill="var(--c-dark)"/>
      <path d="M-88 -4 C-90 -14 -82 -18 -74 -14 L-72 -6 Z" fill="var(--c-dark)"/>
      <path d="M76 -6 C82 -14 90 -12 88 -4 L80 -2 Z" fill="var(--c-dark)"/>
      <path d="M-34 -6 C-10 -20 18 -20 40 -6 Z" fill="var(--c-light)"/>
      <path d="M-14 -14 C-6 -22 6 -22 14 -14 Z" fill="var(--c-accent2)"/>
      <circle cx="-52" cy="-26" r="6" fill="var(--c-dark)"/>
      <path d="M-62 -22 C-62 -10 -54 -2 -46 -2 L-44 -24 Z" fill="var(--c-dark)"/>
      <path d="M-58 -48 L-38 8" stroke="var(--c-accent2)" stroke-width="3.8" stroke-linecap="round"/>
      <circle cx="-58" cy="-50" r="4.4" fill="var(--c-accent2)"/>
      <path d="M50 -22 C58 -32 76 -26 78 -12 L54 -12 Z" fill="var(--c-accent)"/>
    </g></g>
    <g transform="translate(150 872) scale(.5)"><g class="city-bob" style="--bob-dur:6.1s">
      <path d="M-86 -4 C-64 12 52 12 84 -8 L78 0 C50 14 -58 14 -82 2 Z" fill="var(--c-dark)"/>
      <path d="M-86 -4 C-88 -14 -80 -18 -72 -14 L-70 -6 Z" fill="var(--c-dark)"/>
      <path d="M74 -6 C80 -14 88 -12 86 -4 L78 -2 Z" fill="var(--c-dark)"/>
      <circle cx="50" cy="-28" r="7" fill="var(--c-dark)"/>
      <path d="M40 -22 C40 -12 46 -2 54 -2 L58 -24 Z" fill="var(--c-dark)"/>
      <path d="M44 -46 L64 8" stroke="var(--c-accent2)" stroke-width="4" stroke-linecap="round"/>
    </g></g>
    <g fill="none" stroke="var(--c-light)" stroke-width="2.6" stroke-linecap="round" opacity=".3"><path d="M340 806 h60 M520 884 h70 M1330 812 h64 M1400 876 h72 M160 834 h50"/></g>
    <ellipse id="l-lake-reflection" cx="0" cy="832" rx="66" ry="110" fill="url(#l-glow-reflection)"/>
  </g>`;
}

function barcelonaArt() {
  const random = rng(1882);
  const spires = [
    { cx: 892, top: 288, bw: 30, tw: 13, fill: "var(--c-stone2)", cap: "var(--c-accent)" },
    { cx: 930, top: 238, bw: 32, tw: 14, fill: "var(--c-stone)", cap: "var(--c-accent3)" },
    { cx: 1006, top: 148, bw: 36, tw: 15, fill: "var(--c-stone)", cap: "var(--c-accent)" },
    { cx: 1070, top: 238, bw: 32, tw: 14, fill: "var(--c-stone)", cap: "var(--c-accent3)" },
    { cx: 1108, top: 288, bw: 30, tw: 13, fill: "var(--c-stone2)", cap: "var(--c-accent)" }
  ];
  let towers = "";
  let holes = "";
  let holeLights = "";
  let holeIndex = 0;
  for (const sp of spires) {
    const total = 640 - sp.top;
    towers += `<path d="M${sp.cx - sp.bw / 2} 640 L${sp.cx - sp.tw / 2} ${sp.top + 22} Q${sp.cx} ${sp.top - 6} ${sp.cx + sp.tw / 2} ${sp.top + 22} L${sp.cx + sp.bw / 2} 640 Z" fill="${sp.fill}"/>`;
    towers += `<path d="M${sp.cx - sp.bw / 2} 640 L${sp.cx - sp.tw / 2} ${sp.top + 22} L${sp.cx - sp.tw / 2 + 7} ${sp.top + 22} L${sp.cx - sp.bw / 2 + 9} 640 Z" fill="var(--c-light)" opacity=".26"/>`;
    towers += `<circle cx="${sp.cx}" cy="${sp.top - 4}" r="8.4" fill="${sp.cap}"/><circle cx="${sp.cx}" cy="${sp.top - 4}" r="8.4" fill="none" stroke="var(--c-light)" stroke-width="2" opacity=".6"/><path d="M${sp.cx} ${sp.top - 12} V${sp.top - 30}" stroke="var(--c-accent)" stroke-width="2.8"/><circle cx="${sp.cx}" cy="${sp.top - 32}" r="4" fill="var(--c-accent)"/>`;
    for (let yy = sp.top + 78; yy < 606; yy += 76) {
      const f = (yy - sp.top) / total;
      const half = sp.tw / 2 + (sp.bw / 2 - sp.tw / 2) * f;
      towers += `<path d="M${n(sp.cx - half)} ${yy} H${n(sp.cx + half)}" stroke="var(--c-stone2)" stroke-width="2.4" opacity=".55"/>`;
    }
    for (let yy = sp.top + 50; yy < 630; yy += 30) {
      const f = (yy - sp.top) / total;
      const spread = 4.5 + f * 8.5;
      const cell = `<rect x="${n(sp.cx - spread)}" y="${yy}" width="4.6" height="10" rx="2.2"/><rect x="${n(sp.cx + spread - 4.6)}" y="${yy}" width="4.6" height="10" rx="2.2"/>`;
      holes += cell;
      if (holeIndex % 3 !== 0) holeLights += cell;
      holeIndex += 1;
    }
    towers += `<path d="M${sp.cx} ${sp.top + 36} V636" stroke="var(--c-stone2)" stroke-width="1.6" opacity=".5"/>`;
    towers += `<path d="M${sp.cx - sp.bw / 2 - 6} 640 V614 L${sp.cx - sp.bw / 2 - 2} 602 L${sp.cx - sp.bw / 2 + 2} 614 V640 Z M${sp.cx + sp.bw / 2 - 2} 640 V614 L${sp.cx + sp.bw / 2 + 2} 602 L${sp.cx + sp.bw / 2 + 6} 614 V640 Z" fill="${sp.fill}"/>`;
    towers += `<g fill="var(--c-arch)" opacity=".5"><rect x="${sp.cx - 5}" y="${sp.top + 44}" width="3.4" height="9" rx="1.6"/><rect x="${sp.cx + 1.6}" y="${sp.top + 44}" width="3.4" height="9" rx="1.6"/></g>`;
  }
  let facadeOrnament = `<circle cx="1006" cy="644" r="17" fill="var(--c-glass)"/><circle cx="1006" cy="644" r="17" fill="none" stroke="var(--c-stone2)" stroke-width="4.4"/><circle cx="1006" cy="644" r="9" fill="none" stroke="var(--c-light)" stroke-width="2.4" opacity=".6"/>`;
  facadeOrnament += `<g fill="var(--c-arch)" opacity=".6"><path d="M914 714 V694 Q922 678 930 694 V714 Z M952 714 V698 Q958 686 964 698 V714 Z M1048 714 V698 Q1054 686 1060 698 V714 Z M1082 714 V694 Q1090 678 1098 694 V714 Z"/></g>`;
  for (let i = 0; i < 7; i += 1) facadeOrnament += `<rect x="${884 + i * 39}" y="626" width="4" height="122" fill="var(--c-stone2)" opacity=".55"/>`;
  facadeOrnament += `<rect x="862" y="690" width="284" height="6" fill="var(--c-light)" opacity=".45"/>`;
  towers += `<path d="M1006 114 V84 M994 96 H1018" stroke="var(--c-accent)" stroke-width="5" stroke-linecap="round"/>`;
  let tiles = "";
  for (let i = 0; i < 46; i += 1) {
    const tx = -20 + random() * 1680;
    const ty = 790 + random() * 98;
    const fill = ["var(--c-accent)", "var(--c-accent2)", "var(--c-accent3)", "var(--c-stone2)"][i % 4];
    tiles += `<circle cx="${n(tx)}" cy="${n(ty)}" r="${n(5 + random() * 7)}" fill="${fill}" opacity=".22"/>`;
  }
  let gaudi = "";
  const gaudiSpecs = [[430, 96, 128, "var(--c-mid)", "var(--c-accent2)", "var(--c-roof)"], [532, 84, 150, "var(--c-stone)", "var(--c-accent)", "var(--c-accent3)"], [626, 92, 118, "var(--c-mid2)", "var(--c-accent3)", "var(--c-accent)"], [1262, 92, 126, "var(--c-mid)", "var(--c-accent3)", "var(--c-accent2)"], [1362, 100, 152, "var(--c-stone)", "var(--c-accent)", "var(--c-roof)"], [1470, 86, 120, "var(--c-mid2)", "var(--c-accent2)", "var(--c-accent3)"], [1560, 80, 140, "var(--c-mid)", "var(--c-accent)", "var(--c-roof)"]];
  for (const [gx, gw, gh, fill, trim, roofFill] of gaudiSpecs) {
    const top = 752 - gh;
    gaudi += `<rect x="${gx}" y="${top}" width="${gw}" height="${gh}" fill="${fill}"/>`;
    gaudi += `<path d="M${gx} ${top + 2} q ${n(gw * 0.25)} -14 ${n(gw * 0.5)} 0 t ${n(gw * 0.5)} 0 L${gx + gw} ${top - 8} q ${n(-gw * 0.25)} -16 ${n(-gw * 0.5)} 0 t ${n(-gw * 0.5)} 0 Z" fill="${roofFill}"/>`;
    gaudi += `<path d="M${gx} ${top} q ${n(gw * 0.25)} -12 ${n(gw * 0.5)} 0 t ${n(gw * 0.5)} 0" fill="none" stroke="${trim}" stroke-width="4"/>`;
    const rowsN = Math.floor((gh - 26) / 34);
    for (let r = 0; r < rowsN; r += 1) {
      const wy = top + 20 + r * 34;
      gaudi += `<path d="M${gx + 7} ${wy + 25} q ${n(gw * 0.25)} 6 ${n(gw * 0.5)} 0 t ${n(gw * 0.5)} 0" fill="none" stroke="var(--c-stone2)" stroke-width="3" opacity=".65"/>`;
      for (let c = 0; c < 3; c += 1) {
        const wx = gx + 12 + c * ((gw - 34) / 2);
        const wp = `M${n(wx)} ${wy + 20} V${wy + 6} Q${n(wx + 7)} ${wy - 4} ${n(wx + 14)} ${wy + 6} V${wy + 20} Z`;
        gaudi += `<path d="${wp}" fill="var(--c-arch)" opacity=".85"/><path class="win-lit" d="${wp}"/>`;
        gaudi += `<path d="M${n(wx - 4)} ${wy + 20} h22" stroke="var(--c-dark)" stroke-width="3"/><path d="M${n(wx - 3)} ${wy + 21} q 10 7 20 0" fill="none" stroke="var(--c-dark)" stroke-width="1.6" opacity=".7"/>`;
      }
    }
    gaudi += `<rect x="${gx}" y="738" width="${gw}" height="14" fill="var(--c-stone2)"/><path d="M${n(gx + gw * 0.4)} 752 V730 Q${n(gx + gw * 0.5)} 720 ${n(gx + gw * 0.6)} 730 V752 Z" fill="var(--c-dark)" opacity=".72"/>`;
    gaudi += `<path d="M${n(gx + gw * 0.14)} ${top - 2} v-16 q 5 -8 10 0 v16 Z" fill="${trim}"/><rect x="${n(gx + gw * 0.14 - 3)}" y="${top - 23}" width="16" height="5" rx="2" fill="${roofFill}"/>`;
  }
  let paving = "";
  for (let row = 0; row < 4; row += 1) paving += `<path d="M-40 ${774 + row * 32} H1640" stroke="var(--c-ground2)" stroke-width="2" opacity=".4"/>`;
  for (let i = 0; i < 27; i += 1) {
    const k = i - 13;
    paving += `<path d="M${800 + k * 62} 752 L${800 + k * 82} 902" stroke="var(--c-ground2)" stroke-width="2" opacity=".3"/>`;
  }
  const crane = `<g stroke="var(--c-accent)" stroke-width="3" fill="none" opacity=".8"><path d="M1196 648 V304 M1128 306 H1286 M1196 304 L1274 326 M1196 304 V430"/><path d="M1274 326 V352" stroke-width="1.8"/><rect x="1188" y="304" width="16" height="13" fill="var(--c-accent3)" stroke="none"/></g>`;
  const portalA = "M980 750 V700 Q1006 664 1032 700 V750 Z";
  const portalB = "M900 750 V708 Q917 686 934 708 V750 Z";
  const portalC = "M1078 750 V708 Q1095 686 1112 708 V750 Z";
  const portalD = "M932 750 V720 Q942 706 952 720 V750 Z M1060 750 V720 Q1070 706 1080 720 V750 Z";
  return `
  <g id="l-city-back">
    ${ridge([[-40, 650], [200, 620], [420, 640], [660, 660], [900, 668], [1180, 652], [1420, 660], [1640, 646]], 770, "var(--c-far)")}
    ${ridge([[-40, 690], [260, 668], [520, 690], [800, 700], [1080, 684], [1380, 696], [1640, 684]], 770, "var(--c-far2)", { opacity: 0.8 })}
    <g opacity=".9">
      <rect x="120" y="642" width="150" height="34" fill="var(--c-far2)"/>
      <path d="M156 642 C156 616 180 606 195 606 C210 606 234 616 234 642 Z" fill="var(--c-far)"/>
      <rect x="188" y="586" width="14" height="24" fill="var(--c-far)"/>
    </g>
  </g>
  <g id="l-city-far">
    ${skyline({ x: 470, end: 800, base: 750, minW: 34, maxW: 60, minH: 44, maxH: 124, fills: ["var(--c-far)", "var(--c-mid2)"], win: true, winX: 15, winY: 21, seed: 57 })}
    ${skyline({ x: 1210, end: 1640, base: 750, minW: 34, maxW: 64, minH: 48, maxH: 142, fills: ["var(--c-mid2)", "var(--c-far2)"], win: true, winX: 15, winY: 21, seed: 58 })}
    ${skyline({ x: 404, end: 836, base: 752, minW: 50, maxW: 82, minH: 74, maxH: 158, fills: ["var(--c-mid)", "var(--c-stone2)"], win: true, winX: 15, winY: 21, seed: 571 })}
    ${skyline({ x: 1176, end: 1640, base: 752, minW: 50, maxW: 82, minH: 74, maxH: 166, fills: ["var(--c-mid2)", "var(--c-mid)"], win: true, winX: 15, winY: 21, seed: 572 })}
  </g>
  <g id="l-city-mid">
    ${gaudi}
    <g transform="translate(1006 752) scale(1.04) translate(-1006 -752)">
    <ellipse class="lamp-glow" cx="1006" cy="410" rx="160" ry="190"/>
    <rect x="872" y="622" width="264" height="128" fill="var(--c-stone2)"/>
    <rect x="862" y="610" width="284" height="16" fill="var(--c-stone)"/>
    <rect x="862" y="610" width="284" height="5" fill="var(--c-light)" opacity=".4"/>
    ${facadeOrnament}
    <g class="lights-layer"><circle cx="1006" cy="644" r="17" fill="#ffe6b0"/><circle cx="1006" cy="644" r="17" fill="none" stroke="var(--c-stone2)" stroke-width="4.4"/><circle cx="1006" cy="644" r="9" fill="none" stroke="var(--c-stone2)" stroke-width="2.4" opacity=".7"/></g>
    <g fill="var(--c-arch)" opacity=".92"><path d="${portalA}"/><path d="${portalB}"/><path d="${portalC}"/><path d="${portalD}"/></g>
    <g class="lights-layer" fill="#ffd98a" opacity=".9"><path d="${portalA}"/><path d="${portalB}"/><path d="${portalC}"/><path d="${portalD}"/></g>
    <path d="M894 698 L917 664 L940 698 Z M974 686 L1006 646 L1038 686 Z M1072 698 L1095 664 L1118 698 Z" fill="var(--c-stone)"/>
    <path d="M917 664 V678 M1006 646 V670 M1095 664 V678" stroke="var(--c-accent)" stroke-width="3"/>
    <g fill="var(--c-stone2)" opacity=".8">
      <rect x="866" y="632" width="8" height="96"/><rect x="1134" y="632" width="8" height="96"/><rect x="948" y="632" width="6" height="60"/><rect x="1058" y="632" width="6" height="60"/>
    </g>
    ${towers}
    <g fill="var(--c-dark)" opacity=".62">${holes}</g>
    <g class="lights-layer" fill="#ffd98a" opacity=".9">${holeLights}</g>
    <rect x="852" y="740" width="308" height="12" fill="var(--c-stone)"/>
    <rect x="866" y="734" width="280" height="8" fill="var(--c-stone2)"/>
    ${crane}
    </g>
    ${palm(596, 778, 0.6, { flip: true })}
    ${palm(676, 768, 0.5)}
    ${palm(1380, 780, 0.64)}
    ${palm(1488, 770, 0.56, { flip: true })}
    ${palm(1584, 786, 0.6)}
  </g>
  <g id="l-city-near"></g>
  <g id="l-city-front">
    <defs>
      <linearGradient id="barcelona-ground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--c-ground)"/><stop offset="1" stop-color="var(--c-ground2)"/></linearGradient>
    </defs>
    <rect x="-40" y="752" width="1680" height="150" fill="url(#barcelona-ground)"/>
    <path d="M-40 758 H1640" stroke="var(--c-light)" stroke-width="4" opacity=".3"/>
    ${paving}
    ${tiles}
    ${puddles([[760, 856, 44, 7], [1006, 876, 64, 9], [1180, 848, 38, 6], [610, 884, 46, 7]])}
    ${lampPost(706, 844, 1.06, { side: 1 })}
    ${lampPost(1278, 842, 1.06, { side: -1 })}
    ${bush(494, 790, 0.9)}
    <g>
      <ellipse cx="1392" cy="816" rx="84" ry="8" fill="var(--c-dark)" opacity=".18"/>
      <path d="M1322 812 C 1318 780 1348 762 1392 760 C 1436 762 1466 780 1462 812 Z" fill="var(--c-light)"/>
      <path d="M1322 812 C 1318 780 1348 762 1392 760 C 1436 762 1466 780 1462 812" fill="none" stroke="var(--c-stone2)" stroke-width="4"/>
      <g opacity=".92"><path d="M1336 800 l10 -10 l10 10 l-10 10 Z" fill="var(--c-accent3)"/><path d="M1360 786 l10 -10 l10 10 l-10 10 Z" fill="var(--c-accent)"/><path d="M1386 776 l10 -10 l10 10 l-10 10 Z" fill="var(--c-accent2)"/><path d="M1412 786 l10 -10 l10 10 l-10 10 Z" fill="var(--c-accent3)"/><path d="M1436 800 l10 -10 l10 10 l-10 10 Z" fill="var(--c-accent)"/><path d="M1352 808 l8 -8 l8 8 l-8 8 Z" fill="var(--c-accent2)"/><path d="M1376 800 l8 -8 l8 8 l-8 8 Z" fill="var(--c-light)"/><path d="M1400 800 l8 -8 l8 8 l-8 8 Z" fill="var(--c-accent)"/><path d="M1424 808 l8 -8 l8 8 l-8 8 Z" fill="var(--c-accent3)"/></g>
      <rect x="1316" y="810" width="152" height="10" rx="4" fill="var(--c-stone2)"/>
    </g>
    <g>
      <ellipse cx="606" cy="816" rx="62" ry="7" fill="var(--c-dark)" opacity=".18"/>
      <rect x="560" y="786" width="92" height="26" rx="3" fill="var(--c-roof)"/>
      <path d="M546 786 L606 756 L666 786 Z" fill="var(--c-accent)"/>
      <path d="M572 786 L606 766 L640 786 Z" fill="var(--c-light)" opacity=".75"/>
      <g fill="var(--c-accent2)"><circle cx="572" cy="788" r="8"/><circle cx="590" cy="784" r="9"/><circle cx="608" cy="786" r="8"/><circle cx="626" cy="784" r="9"/><circle cx="644" cy="788" r="8"/></g>
      <g fill="var(--c-accent)"><circle cx="582" cy="780" r="5"/><circle cx="600" cy="776" r="5"/><circle cx="618" cy="776" r="5"/><circle cx="636" cy="780" r="5"/></g>
    </g>
    <g fill="var(--c-stone2)"><ellipse cx="930" cy="874" rx="6" ry="4"/><circle cx="934" cy="870" r="2.8"/><ellipse cx="952" cy="880" rx="6" ry="4"/><circle cx="956" cy="876" r="2.8"/><ellipse cx="972" cy="870" rx="5" ry="3.4"/><circle cx="975" cy="866" r="2.4"/></g>
    ${person(880, 848, 0.9)}
    ${person(920, 852, 0.76)}
    ${person(1074, 836, 0.82)}
    ${person(804, 858, 0.78)}
    ${person(1180, 850, 0.86)}
    ${person(742, 862, 0.82, "var(--c-accent)")}
    ${person(770, 864, 0.68)}
    ${person(1030, 884, 0.86, "var(--c-accent2)")}
    ${person(1146, 876, 0.72)}
    ${person(1310, 874, 0.8, "var(--c-accent3)")}
    ${person(430, 866, 0.84)}
    ${person(466, 868, 0.7, "var(--c-accent)")}
    ${roundTree(236, 806, 0.86)}
    ${roundTree(1566, 812, 0.8)}
    ${lampPost(346, 854, 0.96, { side: 1 })}
    ${lampPost(1518, 856, 0.96, { side: -1 })}
    <g transform="translate(690 842)">
      <ellipse cx="0" cy="10" rx="58" ry="9" fill="var(--c-dark)" opacity=".18"/>
      <ellipse cx="0" cy="4" rx="54" ry="12" fill="var(--c-stone2)"/>
      <ellipse cx="0" cy="0" rx="48" ry="8" fill="var(--c-water)"/>
      <path d="M0 0 V-30" stroke="var(--c-light)" stroke-width="3" opacity=".8"/><path d="M0 -30 q -12 8 -18 16 M0 -30 q 12 8 18 16 M0 -36 q -6 4 -8 10 M0 -36 q 6 4 8 10" fill="none" stroke="var(--c-light)" stroke-width="2.4" opacity=".7" stroke-linecap="round"/>
      <rect x="-5" y="-14" width="10" height="16" rx="2" fill="var(--c-stone)"/>
    </g>
    <g transform="translate(1214 848)">
      <ellipse cx="0" cy="14" rx="56" ry="5" fill="var(--c-dark)" opacity=".22"/>
      <path d="M-50 8 L-44 -8 Q -40 -14 -30 -14 H20 Q 34 -14 42 -4 L50 6 L50 10 H-50 Z" fill="var(--c-dark)"/>
      <path d="M-22 -12 H20 Q 30 -12 36 -4 H-22 Z" fill="var(--c-glass)" opacity=".85"/>
      <path d="M-8 -12 V-4 M10 -12 V-4" stroke="var(--c-dark)" stroke-width="2"/>
      <rect x="-24" y="-5" width="44" height="9" fill="var(--c-accent3)"/>
      <circle cx="-30" cy="10" r="8" fill="var(--c-dark)"/><circle cx="32" cy="10" r="8" fill="var(--c-dark)"/>
      <circle cx="-30" cy="10" r="3" fill="var(--c-stone2)"/><circle cx="32" cy="10" r="3" fill="var(--c-stone2)"/>
      <circle class="lamp" cx="46" cy="-4" r="3"/>
    </g>
    <g transform="translate(560 856)">
      <ellipse cx="0" cy="14" rx="54" ry="5" fill="var(--c-dark)" opacity=".2"/>
      <rect x="-46" y="-8" width="92" height="22" rx="3" fill="var(--c-roof)"/>
      <rect x="-50" y="-14" width="100" height="8" rx="3" fill="var(--c-accent)"/>
      <g fill="var(--c-accent2)"><circle cx="-34" cy="-18" r="7"/><circle cx="-16" cy="-22" r="8"/><circle cx="4" cy="-18" r="7"/><circle cx="24" cy="-22" r="8"/><circle cx="40" cy="-17" r="6"/></g>
      <g fill="var(--c-light)"><circle cx="-26" cy="-24" r="5"/><circle cx="-6" cy="-25" r="5"/><circle cx="14" cy="-24" r="5"/></g>
    </g>
  </g>`;
}

function madridArt() {
  const random = rng(1808);
  const arch = (cx, w, top, bottom) => `<path d="M${n(cx - w / 2)} ${bottom} V${n(top + w / 2)} A${n(w / 2)} ${n(w / 2)} 0 0 1 ${n(cx + w / 2)} ${n(top + w / 2)} V${bottom} Z"/>`;
  const building = (x, top, w, base, fill, o = {}) => {
    const h = base - top;
    const roof = o.roof ?? "var(--c-roof)";
    let out = `<rect x="${n(x)}" y="${n(top)}" width="${n(w)}" height="${n(h)}" fill="${fill}"/>`;
    out += `<rect x="${n(x + w * 0.82)}" y="${n(top)}" width="${n(w * 0.18)}" height="${n(h)}" fill="var(--c-dark)" opacity=".12"/>`;
    out += `<rect x="${n(x)}" y="${n(top)}" width="${n(w)}" height="4" fill="var(--c-light)" opacity=".5"/>`;
    out += `<path d="M${n(x - 3)} ${n(top + 1)} L${n(x + 6)} ${n(top - 17)} H${n(x + w - 6)} L${n(x + w + 3)} ${n(top + 1)} Z" fill="${roof}"/>`;
    out += `<rect x="${n(x + 6)}" y="${n(top - 21)}" width="${n(w - 12)}" height="4" fill="var(--c-light)" opacity=".32"/>`;
    const dormers = Math.max(1, Math.floor(w / 40));
    for (let d = 0; d < dormers; d += 1) {
      const dx = x + 10 + (d * (w - 32)) / dormers;
      out += `<rect x="${n(dx)}" y="${n(top - 14)}" width="12" height="13" rx="1.5" fill="${roof}"/><rect class="win-glass" x="${n(dx + 2)}" y="${n(top - 11)}" width="4" height="8"/><rect class="win-lit" x="${n(dx + 2)}" y="${n(top - 11)}" width="4" height="8"/><rect class="win-glass" x="${n(dx + 6.4)}" y="${n(top - 11)}" width="4" height="8"/><rect class="win-lit" x="${n(dx + 6.4)}" y="${n(top - 11)}" width="4" height="8"/>`;
    }
    out += `<rect x="${n(x + w * 0.22)}" y="${n(top - 32)}" width="10" height="15" fill="var(--c-brick)"/><rect x="${n(x + w * 0.22 - 2)}" y="${n(top - 34)}" width="14" height="3" fill="var(--c-dark)" opacity=".5"/>`;
    const areaH = h - 46;
    const cols = Math.max(2, Math.round(w / 22));
    const rows = Math.max(2, Math.round(areaH / 30));
    out += facade(x + 4, top + 10, w - 8, areaH, { cols, rows, mx: 6, my: 6, gx: 6, gy: 8, lit: o.lit ?? 0.44, seed: o.seed ?? 1 });
    const winH = (areaH - 12 - 8 * (rows - 1)) / rows;
    for (let r = 0; r < rows; r += 1) {
      const by = top + 10 + 6 + r * (winH + 8) + winH + 1.5;
      out += `<path d="M${n(x + 5)} ${n(by)} H${n(x + w - 5)}" stroke="var(--c-dark)" stroke-width="1.5" opacity=".45"/><path d="M${n(x + 9)} ${n(by)} v4 M${n(x + w - 9)} ${n(by)} v4" stroke="var(--c-dark)" stroke-width="1.4" opacity=".45"/>`;
    }
    out += `<rect x="${n(x)}" y="${n(base - 27)}" width="${n(w)}" height="27" fill="var(--c-stone2)"/>`;
    out += `<rect x="${n(x)}" y="${n(base - 27)}" width="${n(w)}" height="3" fill="var(--c-light)" opacity=".5"/>`;
    const shops = Math.max(1, Math.floor(w / 40));
    for (let s = 0; s < shops; s += 1) {
      const sx = x + 4 + (s * (w - 8)) / shops;
      const sw = (w - 8) / shops - 4;
      out += `<rect x="${n(sx)}" y="${n(base - 22)}" width="${n(sw)}" height="18" rx="1" fill="var(--c-dark)" opacity=".72"/>`;
      out += `<rect class="win-lit" x="${n(sx + 1.5)}" y="${n(base - 20.5)}" width="${n(sw - 3)}" height="15" rx="1"/>`;
      if ((s + (o.seed ?? 0)) % 3 === 0) out += `<path d="M${n(sx - 1)} ${n(base - 22)} H${n(sx + sw + 1)} L${n(sx + sw + 3)} ${n(base - 31)} H${n(sx + 1)} Z" fill="${o.awn ?? "var(--c-awning)"}"/>`;
    }
    return out;
  };
  const car = (x, y, s, fill) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="4" rx="46" ry="5" fill="var(--c-dark)" opacity=".22"/><path d="M-44 0 L-40 -15 Q -36 -23 -24 -23 H 16 Q 27 -23 37 -13 L 46 -11 Q 52 -7 48 0 Z" fill="${fill}"/><path d="M-30 -22 Q -26 -34 -12 -34 H 14 Q 27 -34 33 -22 Z" fill="${fill}"/><path d="M-22 -22 Q -20 -30 -10 -30 H 11 Q 21 -30 25 -22 Z" fill="var(--c-glass)"/><path d="M-1 -30 V-22" stroke="${fill}" stroke-width="2.4"/><circle cx="-24" cy="0" r="8" fill="var(--c-dark)"/><circle cx="-24" cy="0" r="3.4" fill="var(--c-light)"/><circle cx="24" cy="0" r="8" fill="var(--c-dark)"/><circle cx="24" cy="0" r="3.4" fill="var(--c-light)"/><rect class="lamp" x="40" y="-11" width="5" height="5" rx="1.5"/><rect x="-47" y="-11" width="4" height="5" rx="1.5" fill="var(--c-accent2)"/></g>`;
  const bus = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="5" rx="86" ry="6" fill="var(--c-dark)" opacity=".22"/><rect x="-84" y="-56" width="168" height="54" rx="6" fill="var(--c-bus)"/><rect x="-84" y="-34" width="168" height="7" fill="var(--c-light)" opacity=".5"/><rect class="win-glass" x="-78" y="-50" width="156" height="22" rx="3"/><rect class="win-lit" x="-78" y="-50" width="156" height="22" rx="3"/><path d="M-54 -56 v48 M-26 -56 v48 M2 -56 v48 M30 -56 v48 M58 -56 v48" stroke="var(--c-bus)" stroke-width="3"/><rect x="-84" y="-12" width="168" height="8" fill="var(--c-dark)" opacity=".18"/><circle cx="-54" cy="0" r="10" fill="var(--c-dark)"/><circle cx="-54" cy="0" r="4.4" fill="var(--c-light)"/><circle cx="54" cy="0" r="10" fill="var(--c-dark)"/><circle cx="54" cy="0" r="4.4" fill="var(--c-light)"/><rect class="lamp" x="80" y="-13" width="5" height="6" rx="1.5"/></g>`;
  const table = (tx, ty, s) => `<g transform="translate(${tx} ${ty}) scale(${s})"><ellipse cx="0" cy="1" rx="15" ry="3" fill="var(--c-dark)" opacity=".2"/><rect x="-2" y="-14" width="4" height="14" fill="var(--c-dark)"/><ellipse cx="0" cy="-15" rx="15" ry="4.4" fill="var(--c-light)"/><ellipse cx="0" cy="-16.4" rx="14" ry="3.8" fill="var(--c-accent)"/><path d="M-22 -3 L-19 -11 H-10 L-7 -3 M-8 -12 V-2 M-19.5 -12 V-2" stroke="var(--c-dark)" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M22 -3 L19 -11 H10 L7 -3 M8 -12 V-2 M19.5 -12 V-2" stroke="var(--c-dark)" stroke-width="2" fill="none" stroke-linecap="round"/></g>`;
  const parasol = (px, py, s, fill) => `<g transform="translate(${px} ${py}) scale(${s})"><rect x="-1.5" y="-54" width="3" height="54" fill="var(--c-stone2)"/><path d="M-38 -52 Q 0 -76 38 -52 Q 19 -46 0 -52 Q -19 -46 -38 -52 Z" fill="${fill}"/><path d="M-13 -54 Q 0 -76 13 -54 Q 0 -48 -13 -54 Z" fill="var(--c-light)"/><circle class="lamp" cx="0" cy="-45" r="3"/><ellipse class="lamp-glow" cx="0" cy="-46" rx="30" ry="20"/></g>`;

  let granVia = "";
  const leftFills = ["var(--c-mid)", "var(--c-mid2)", "var(--c-cream)", "var(--c-stone)", "var(--c-far2)", "var(--c-mid)"];
  let bx = -26;
  let bi = 0;
  while (bx < 690) {
    const bw = 64 + random() * 44;
    const bh = 128 + random() * 92;
    granVia += building(bx, 752 - bh, bw - 2, 752, leftFills[bi % leftFills.length], { seed: 500 + bi, roof: bi % 3 === 0 ? "var(--c-roof2)" : "var(--c-roof)", awn: bi % 2 === 0 ? "var(--c-awning)" : "var(--c-accent)" });
    bx += bw;
    bi += 1;
  }
  let rightRow = "";
  bx = 1372;
  bi = 0;
  while (bx < 1630) {
    const bw = 58 + random() * 38;
    const bh = 118 + random() * 78;
    rightRow += building(bx, 752 - bh, bw - 2, 752, leftFills[(bi + 2) % leftFills.length], { seed: 560 + bi, roof: bi % 2 === 0 ? "var(--c-roof2)" : "var(--c-roof)", awn: bi % 2 === 0 ? "var(--c-accent)" : "var(--c-awning)" });
    bx += bw;
    bi += 1;
  }

  const gateArches = arch(860, 80, 588, 730) + arch(792, 50, 612, 730) + arch(928, 50, 612, 730) + arch(732, 32, 634, 730) + arch(988, 32, 634, 730);
  const pilasters = [704, 754, 808, 902, 956, 1004].map((px) => `<rect x="${px}" y="558" width="12" height="168" fill="var(--c-stone2)"/><rect x="${px}" y="558" width="4" height="168" fill="var(--c-light)" opacity=".45"/><rect x="${px - 3}" y="554" width="18" height="7" rx="1.5" fill="var(--c-stone2)"/><rect x="${px - 3}" y="721" width="18" height="9" rx="1.5" fill="var(--c-stone2)"/>`).join("");
  let dentils = "";
  for (let dx = 694; dx < 1020; dx += 13) dentils += `<rect x="${dx}" y="543" width="7" height="6"/>`;
  let balustrade = "";
  for (let bxx = 766; bxx < 956; bxx += 12) balustrade += `<rect x="${bxx}" y="482" width="5" height="22" rx="1.5"/>`;
  let paving = "";
  for (let i = 0; i < 44; i += 1) {
    paving += `<ellipse cx="${n(-20 + random() * 1680)}" cy="${n(806 + random() * 88)}" rx="${n(9 + random() * 13)}" ry="${n(2 + random() * 2)}" fill="var(--c-ground2)" opacity=".4"/>`;
  }
  let zebra = "";
  for (let zx = 574; zx < 706; zx += 22) zebra += `<rect x="${zx}" y="804" width="11" height="58" fill="var(--c-light)" opacity=".5"/>`;
  let cobbles = "";
  for (let i = 0; i < 30; i += 1) cobbles += `<ellipse cx="${n(-20 + random() * 1680)}" cy="${n(874 + random() * 22)}" rx="${n(10 + random() * 14)}" ry="${n(2.2 + random() * 2)}" fill="var(--c-ground2)" opacity=".45"/>`;
  return `
  <g id="l-city-back">
    ${ridge([[-40, 636], [220, 606], [460, 624], [700, 650], [940, 660], [1200, 640], [1440, 622], [1640, 638]], 776, "var(--c-far)")}
    ${ridge([[-40, 690], [280, 664], [540, 684], [820, 696], [1100, 678], [1380, 688], [1640, 674]], 776, "var(--c-far2)", { opacity: 0.82 })}
    <g fill="var(--c-far2)" opacity=".7">
      <rect x="60" y="612" width="44" height="120"/><rect x="110" y="590" width="34" height="140"/><rect x="150" y="622" width="52" height="110"/>
      <rect x="560" y="600" width="40" height="130"/><rect x="606" y="624" width="34" height="110"/>
      <rect x="1430" y="600" width="38" height="130"/><rect x="1474" y="626" width="44" height="104"/>
    </g>
  </g>
  <g id="l-city-far">
    ${granVia}
    ${rightRow}
    <g>
      <ellipse class="lamp-glow" cx="1262" cy="420" rx="150" ry="140"/>
      <rect x="1174" y="556" width="184" height="196" fill="var(--c-cream)"/>
      <rect x="1174" y="556" width="14" height="196" fill="var(--c-light)" opacity=".5"/>
      <rect x="1338" y="556" width="20" height="196" fill="var(--c-dark)" opacity=".14"/>
      <rect x="1168" y="546" width="196" height="12" fill="var(--c-stone2)"/>
      <rect x="1168" y="546" width="196" height="4" fill="var(--c-light)" opacity=".55"/>
      ${facade(1182, 566, 168, 152, { cols: 6, rows: 4, mx: 6, my: 6, gx: 8, gy: 10, lit: 0.5, seed: 91 })}
      <path d="M1174 720 H1358" stroke="var(--c-stone2)" stroke-width="2" opacity=".6"/>
      <path d="M1174 736 H1358" stroke="var(--c-stone2)" stroke-width="2" opacity=".6"/>
      <g fill="var(--c-arch)"><path d="M1190 752 V734 Q1198 722 1206 734 V752 Z M1214 752 V734 Q1222 722 1230 734 V752 Z M1294 752 V734 Q1302 722 1310 734 V752 Z M1320 752 V734 Q1328 722 1336 734 V752 Z"/></g>
      <g class="lights-layer" fill="#ffd98a"><path d="M1190 752 V734 Q1198 722 1206 734 V752 Z M1214 752 V734 Q1222 722 1230 734 V752 Z M1294 752 V734 Q1302 722 1310 734 V752 Z M1320 752 V734 Q1328 722 1336 734 V752 Z"/></g>
      <rect x="1180" y="490" width="40" height="66" fill="var(--c-cream)"/>
      <rect x="1174" y="484" width="52" height="9" fill="var(--c-stone2)"/>
      <path d="M1178 486 C1178 462 1190 452 1200 450 C 1210 452 1222 462 1222 486 Z" fill="var(--c-roof)"/>
      <path d="M1200 450 V436" stroke="var(--c-gold)" stroke-width="2.4"/><circle cx="1200" cy="433" r="4" fill="var(--c-gold)"/>
      <rect x="1222" y="440" width="84" height="116" fill="var(--c-cream)"/>
      <rect x="1222" y="440" width="12" height="116" fill="var(--c-light)" opacity=".5"/>
      <rect x="1292" y="440" width="14" height="116" fill="var(--c-dark)" opacity=".14"/>
      <g fill="var(--c-stone2)"><rect x="1222" y="446" width="8" height="108"/><rect x="1276" y="446" width="8" height="108"/><rect x="1250" y="446" width="8" height="108"/></g>
      <rect x="1214" y="426" width="100" height="16" fill="var(--c-stone2)"/>
      <rect x="1214" y="426" width="100" height="5" fill="var(--c-light)" opacity=".55"/>
      ${facade(1236, 456, 56, 84, { cols: 2, rows: 3, mx: 6, my: 6, gx: 8, gy: 10, lit: 0.62, seed: 95 })}
      <g fill="var(--c-stone2)"><rect x="1228" y="408" width="72" height="20"/><rect x="1236" y="396" width="56" height="14"/></g>
      <path d="M1238 400 C1238 366 1252 350 1264 346 C 1276 350 1290 366 1290 400 Z" fill="var(--c-roof)"/>
      <g fill="none" stroke="var(--c-gold)" stroke-width="2.2"><path d="M1248 398 C1248 368 1256 354 1264 348 M1280 398 C1280 368 1272 354 1264 348 M1264 398 V349"/></g>
      <rect x="1254" y="330" width="20" height="18" rx="3" fill="var(--c-stone2)"/>
      <path d="M1264 330 V296" stroke="var(--c-gold)" stroke-width="3.4"/>
      <path d="M1264 314 C 1278 304 1290 300 1300 292 C 1292 306 1280 316 1264 324 Z" fill="var(--c-gold)"/>
      <path d="M1264 314 C 1250 304 1238 300 1228 292 C 1236 306 1248 316 1264 324 Z" fill="var(--c-gold)"/>
      <circle cx="1264" cy="294" r="6" fill="var(--c-gold)"/>
      <path d="M1264 288 V262" stroke="var(--c-gold)" stroke-width="2.4"/><path d="M1252 266 H1276" stroke="var(--c-gold)" stroke-width="2.4"/>
    </g>
  </g>
  <g id="l-city-mid">
    <ellipse class="lamp-glow" cx="860" cy="560" rx="240" ry="170"/>
    <rect x="664" y="746" width="392" height="9" fill="var(--c-stone2)" opacity=".85"/>
    <rect x="676" y="727" width="368" height="22" fill="var(--c-stone2)"/>
    <rect x="676" y="727" width="368" height="5" fill="var(--c-light)" opacity=".5"/>
    <rect x="690" y="548" width="340" height="180" fill="var(--c-stone)"/>
    <rect x="690" y="548" width="16" height="180" fill="var(--c-light)" opacity=".4"/>
    <rect x="1010" y="548" width="20" height="180" fill="var(--c-dark)" opacity=".14"/>
    <g fill="var(--c-arch)">${gateArches}</g>
    <g class="lights-layer" fill="#ffd98a" opacity=".88">${gateArches}</g>
    ${pilasters}
    <g fill="var(--c-stone2)"><path d="M730 727 h-14 v-9 h14 Z M990 727 h14 v-9 h-14 Z M817 730 h-10 v-8 h10 Z M903 730 h10 v-8 h-10 Z M747 730 h-9 v-7 h9 Z M973 730 h9 v-7 h-9 Z"/></g>
    <rect x="682" y="530" width="356" height="20" fill="var(--c-stone2)"/>
    <g fill="var(--c-stone)">${dentils}</g>
    <rect x="682" y="530" width="356" height="5" fill="var(--c-light)" opacity=".55"/>
    <g fill="var(--c-gold)" opacity=".85"><rect x="808" y="537" width="18" height="9" rx="2"/><rect x="832" y="537" width="18" height="9" rx="2"/><rect x="856" y="535" width="12" height="12" rx="2"/><rect x="874" y="537" width="18" height="9" rx="2"/><rect x="896" y="537" width="18" height="9" rx="2"/></g>
    <rect x="686" y="516" width="348" height="16" fill="var(--c-stone)"/>
    <rect x="686" y="516" width="348" height="5" fill="var(--c-light)" opacity=".65"/>
    <rect x="746" y="472" width="228" height="46" fill="var(--c-stone)"/>
    <rect x="746" y="472" width="228" height="6" fill="var(--c-light)" opacity=".45"/>
    <rect x="746" y="512" width="228" height="6" fill="var(--c-stone2)" opacity=".8"/>
    <g fill="var(--c-stone2)">${balustrade}</g>
    <rect x="762" y="478" width="196" height="7" fill="var(--c-stone2)"/>
    <rect x="786" y="488" width="88" height="22" rx="2" fill="var(--c-stone2)"/>
    <rect x="791" y="492" width="78" height="14" rx="1.5" fill="var(--c-stone)"/>
    <path d="M808 499 H852 M808 495 H840 M808 503 H848" stroke="var(--c-gold)" stroke-width="2" opacity=".8"/>
    <g fill="var(--c-stone)">
      <rect x="695" y="492" width="34" height="24"/><rect x="698" y="484" width="28" height="10" rx="2"/>
      <path d="M708 484 C 706 470 712 462 712 456 C 712 462 718 470 716 484 Z"/><circle cx="712" cy="451" r="4.4"/>
      <path d="M712 476 L700 466" stroke="var(--c-stone)" stroke-width="3" stroke-linecap="round"/>
      <rect x="991" y="492" width="34" height="24"/><rect x="994" y="484" width="28" height="10" rx="2"/>
      <path d="M1003 484 C 1001 470 1007 462 1007 456 C 1007 462 1013 470 1011 484 Z"/><circle cx="1007" cy="451" r="4.4"/>
      <path d="M1007 476 L1019 466" stroke="var(--c-stone)" stroke-width="3" stroke-linecap="round"/>
    </g>
    <g fill="var(--c-stone2)">
      <rect x="684" y="486" width="14" height="30"/><path d="M681 488 L691 464 L701 488 Z"/><circle cx="691" cy="460" r="4"/>
      <rect x="1022" y="486" width="14" height="30"/><path d="M1019 488 L1029 464 L1039 488 Z"/><circle cx="1029" cy="460" r="4"/>
    </g>
    <g>
      <rect x="826" y="458" width="68" height="14" rx="2" fill="var(--c-stone2)"/>
      <path d="M838 458 L836 440 L852 448 L860 430 L868 448 L884 440 L882 458 Z" fill="var(--c-stone)"/>
      <path d="M848 442 L860 420 L872 442 Z" fill="var(--c-stone2)"/>
      <circle cx="860" cy="414" r="8" fill="var(--c-gold)"/>
      <path d="M860 406 V392" stroke="var(--c-gold)" stroke-width="3"/><path d="M851 398 H869" stroke="var(--c-gold)" stroke-width="2.6"/>
      <path d="M840 430 C 834 418 838 408 846 402 C 844 412 846 420 852 426 Z M880 430 C 886 418 882 408 874 402 C 876 412 874 420 868 426 Z" fill="var(--c-gold)" opacity=".85"/>
    </g>
    <g fill="var(--c-stone2)" opacity=".8"><rect x="716" y="576" width="3" height="150"/><rect x="1001" y="576" width="3" height="150"/></g>
    <g class="lights-layer"><circle class="lamp" cx="716" cy="568" r="5"/><circle class="lamp" cx="1004" cy="568" r="5"/></g>
    ${roundTree(628, 752, 0.8)}
    ${roundTree(1092, 752, 0.72)}
  </g>
  <g id="l-city-near"></g>
  <g id="l-city-front">
    <rect x="-40" y="754" width="1680" height="150" fill="var(--c-ground)"/>
    <rect x="-40" y="754" width="1680" height="46" fill="var(--c-light)" opacity=".16"/>
    <path d="M-40 760 H1640" stroke="var(--c-light)" stroke-width="4" opacity=".35"/>
    <g stroke="var(--c-ground2)" stroke-width="2" opacity=".32"><path d="M-40 790 H1640 M150 760 L120 800 M390 760 L380 800 M630 760 L626 800 M870 760 L872 800 M1110 760 L1120 800 M1350 760 L1370 800 M1590 760 L1620 800"/></g>
    ${paving}
    <rect x="-40" y="798" width="1680" height="68" fill="var(--c-dark)" opacity=".22"/>
    <path d="M-40 800 H1640 M-40 864 H1640" stroke="var(--c-light)" stroke-width="3.4" opacity=".5"/>
    <path d="M-20 832 H1620" stroke="var(--c-light)" stroke-width="4" stroke-dasharray="28 24" opacity=".42"/>
    ${zebra}
    <g fill="var(--c-ground)">${cobbles}</g>
    <rect x="-40" y="864" width="1680" height="4" fill="var(--c-stone2)" opacity=".7"/>
    ${puddles([[760, 890, 44, 6], [1006, 884, 60, 7], [1220, 892, 38, 6], [210, 886, 40, 6]])}
    <g transform="translate(430 842) scale(1.1) translate(-430 -842)">
      <ellipse class="lamp-glow" cx="430" cy="770" rx="140" ry="70"/>
      <ellipse cx="430" cy="842" rx="128" ry="12" fill="var(--c-dark)" opacity=".2"/>
      <ellipse cx="430" cy="834" rx="118" ry="20" fill="var(--c-stone2)"/>
      <ellipse cx="430" cy="829" rx="102" ry="14" fill="var(--c-stone)"/>
      <ellipse cx="430" cy="829" rx="92" ry="11" fill="var(--c-water)"/>
      <ellipse cx="430" cy="829" rx="92" ry="11" fill="var(--c-water2)" opacity=".3"/>
      <ellipse cx="430" cy="822" rx="38" ry="9" fill="var(--c-stone2)"/>
      <rect x="416" y="762" width="28" height="60" fill="var(--c-stone2)"/>
      <rect x="416" y="762" width="9" height="60" fill="var(--c-light)" opacity=".45"/>
      <ellipse cx="430" cy="762" rx="24" ry="7" fill="var(--c-stone)"/>
      <g fill="var(--c-stone)">
        <ellipse cx="382" cy="746" rx="28" ry="13"/><circle cx="360" cy="736" r="13"/><path d="M350 742 C 338 738 332 748 338 756 L352 754 Z"/><path d="M366 756 L362 772 M382 758 L384 772 M398 754 L404 768" stroke="var(--c-stone)" stroke-width="5" stroke-linecap="round"/>
        <ellipse cx="478" cy="746" rx="28" ry="13"/><circle cx="500" cy="736" r="13"/><path d="M510 742 C 522 738 528 748 522 756 L508 754 Z"/><path d="M494 756 L498 772 M478 758 L476 772 M462 754 L456 768" stroke="var(--c-stone)" stroke-width="5" stroke-linecap="round"/>
      </g>
      <g fill="var(--c-stone2)">
        <path d="M406 748 C 400 738 404 728 412 722 C 410 732 414 740 420 746 Z M454 748 C 460 738 456 728 448 722 C 450 732 446 740 440 746 Z"/>
        <path d="M412 760 H448 L444 738 H416 Z"/><circle cx="430" cy="702" r="11"/>
        <path d="M418 712 C 404 716 396 730 398 748 L406 748 C 404 734 410 722 420 716 Z M442 712 C 456 716 464 730 462 748 L454 748 C 456 734 450 722 440 716 Z"/>
        <path d="M430 692 L424 682 L428 682 L430 688 L432 682 L436 682 Z M420 698 L412 690 L418 696 Z M440 698 L448 690 L442 696 Z"/>
        <path d="M458 716 V762 M448 728 H466" stroke="var(--c-stone2)" stroke-width="3.4" stroke-linecap="round"/>
        <circle cx="458" cy="712" r="5" fill="var(--c-accent)"/>
      </g>
      <g fill="none" stroke="var(--c-water)" stroke-width="3" stroke-linecap="round" opacity=".85">
        <path d="M356 778 Q 342 750 360 724 M504 778 Q 518 750 500 724 M374 780 Q 366 758 376 738 M486 780 Q 494 758 484 738"/>
      </g>
      <g fill="none" stroke="var(--c-light)" stroke-width="2.2" stroke-linecap="round" opacity=".55">
        <path d="M352 826 h44 M460 836 h56 M488 822 h34 M396 840 h30"/>
      </g>
    </g>
    ${bus(960, 858, 0.95)}
    ${car(704, 856, 0.9, "var(--c-light)")}
    ${car(1186, 830, 0.82, "var(--c-mid2)")}
    ${car(1380, 858, 0.9, "var(--c-cream)")}
    ${car(168, 832, 0.84, "var(--c-brick)")}
    ${roundTree(70, 792, 0.78)}
    ${roundTree(1146, 786, 0.66)}
    ${roundTree(1524, 796, 0.86)}
    ${roundTree(1606, 784, 0.7)}
    ${lampPost(560, 796, 1.0, { side: 1 })}
    ${lampPost(1090, 796, 1.0, { side: -1 })}
    ${lampPost(1466, 798, 0.94, { side: -1 })}
    <g>
      <ellipse cx="150" cy="802" rx="62" ry="6" fill="var(--c-dark)" opacity=".18"/>
      <rect x="100" y="760" width="98" height="42" fill="var(--c-cream)"/>
      <rect x="104" y="764" width="90" height="24" fill="var(--c-mid2)"/>
      <path d="M92 760 L149 734 L206 760 Z" fill="var(--c-roof)"/>
      <path d="M92 760 L149 734 L206 760" fill="none" stroke="var(--c-light)" stroke-width="2.4" opacity=".45"/>
      <rect x="136" y="722" width="26" height="12" rx="2" fill="var(--c-accent)"/>
      <g class="win-lit"><rect x="110" y="770" width="18" height="14" rx="1.5"/><rect x="136" y="770" width="18" height="14" rx="1.5"/><rect x="162" y="770" width="18" height="14" rx="1.5"/></g>
      <g class="win-glass"><rect x="110" y="770" width="18" height="14" rx="1.5"/><rect x="136" y="770" width="18" height="14" rx="1.5"/><rect x="162" y="770" width="18" height="14" rx="1.5"/></g>
      <rect x="94" y="798" width="110" height="5" rx="2" fill="var(--c-stone2)"/>
    </g>
    <g transform="translate(262 806)">
      <rect x="-3" y="0" width="6" height="44" fill="var(--c-dark)"/><rect x="-10" y="42" width="20" height="5" rx="2" fill="var(--c-dark)"/>
      <path d="M0 -34 L22 -12 L0 10 L-22 -12 Z" fill="var(--c-light)" stroke="var(--c-accent)" stroke-width="4"/>
      <rect x="-14" y="-17" width="28" height="10" rx="2" fill="var(--c-metro)"/>
      <path d="M-8 -12 V-9 L0 -12 L8 -9 V-12" fill="none" stroke="var(--c-light)" stroke-width="2"/>
    </g>
    <g>
      <ellipse cx="1300" cy="808" rx="120" ry="8" fill="var(--c-dark)" opacity=".16"/>
      ${parasol(1244, 806, 0.92, "var(--c-awning)")}
      ${parasol(1330, 806, 0.92, "var(--c-accent)")}
      ${table(1244, 806, 0.86)}
      ${table(1330, 806, 0.86)}
      ${table(1288, 810, 0.8)}
      <path d="M1206 806 H1368 M1206 806 v-9 M1368 806 v-9" stroke="var(--c-accent2)" stroke-width="3" stroke-linecap="round"/>
    </g>
    ${person(338, 792, 0.86)}
    ${person(372, 794, 0.72, "var(--c-awning)")}
    ${person(516, 798, 0.8)}
    ${person(776, 794, 0.9)}
    ${person(812, 796, 0.76, "var(--c-accent2)")}
    ${person(898, 796, 0.84)}
    ${person(1036, 792, 0.74, "var(--c-brick)")}
    ${person(1138, 890, 0.94)}
    ${person(1176, 894, 0.78, "var(--c-awning)")}
    ${person(1234, 890, 0.84)}
    ${person(680, 894, 0.88)}
    ${person(716, 892, 0.7, "var(--c-accent2)")}
    ${person(1500, 892, 0.86, "var(--c-awning)")}
    ${person(1548, 894, 0.72)}
    ${person(110, 892, 0.8)}
    <g fill="var(--c-stone2)"><ellipse cx="604" cy="892" rx="6" ry="4"/><circle cx="608" cy="888" r="2.8"/><ellipse cx="622" cy="896" rx="5.4" ry="3.8"/><circle cx="626" cy="892" r="2.6"/><ellipse cx="908" cy="898" rx="5.6" ry="3.8"/><circle cx="912" cy="894" r="2.6"/></g>
    <g transform="translate(838 892)" fill="var(--c-stone2)"><ellipse cx="0" cy="0" rx="15" ry="6"/><circle cx="13" cy="-8" r="6"/><path d="M4 -10 L2 -17 L9 -12 Z M12 -13 L17 -19 L17 -11 Z" fill="var(--c-stone2)"/><path d="M-13 -3 Q -22 -7 -19 -15" fill="none" stroke="var(--c-stone2)" stroke-width="3" stroke-linecap="round"/></g>
  </g>`;
}
function lisbonArt() {
  const random = rng(1755);
  const bridgeColor = "var(--c-bridge)";
  const chordY = (x) => {
    if (x < 600) return 560 - ((x - 120) / 480) * 162;
    if (x <= 1020) return 398;
    return 398 + ((x - 1020) / 470) * 162;
  };
  let truss = "";
  for (let vx = 140; vx <= 1470; vx += 44) {
    truss += `M${vx} ${n(chordY(vx))} V560 `;
    if (vx + 44 <= 1470) {
      const next = chordY(vx + 44);
      if (((vx - 140) / 44) % 2 === 0) truss += `M${vx} 560 L${vx + 44} ${n(next)} `;
      else truss += `M${vx} ${n(chordY(vx))} L${vx + 44} 560 `;
    }
  }
  let bridgeLights = "";
  for (let lx = 150; lx < 1480; lx += 58) bridgeLights += `<circle cx="${lx}" cy="${n(chordY(lx))}" r="2.8"/><circle cx="${lx + 29}" cy="556" r="2.4"/>`;
  const houseFills = ["var(--c-house1)", "var(--c-house2)", "var(--c-house3)", "var(--c-house4)"];
  let houses = "";
  let hx = 430;
  let hi = 0;
  while (hx < 1336) {
    if (hx > 962 && hx < 1164) { hx = 1164; continue; }
    const hw = 38 + random() * 24;
    const hh = 86 + random() * 48;
    const top = 740 - hh;
    const roofH = 15 + random() * 8;
    const fill = houseFills[hi % houseFills.length];
    houses += `<rect x="${n(hx)}" y="${n(top)}" width="${n(hw)}" height="${n(hh)}" fill="${fill}"/>`;
    houses += `<rect x="${n(hx + hw * 0.8)}" y="${n(top)}" width="${n(hw * 0.2)}" height="${n(hh)}" fill="var(--c-dark)" opacity=".13"/>`;
    houses += `<rect x="${n(hx)}" y="${n(top)}" width="${n(hw)}" height="4" fill="var(--c-light)" opacity=".45"/>`;
    houses += `<path d="M${n(hx - 3)} ${n(top + 1)} L${n(hx + hw / 2)} ${n(top - roofH)} L${n(hx + hw + 3)} ${n(top + 1)} Z" fill="var(--c-roof)"/>`;
    houses += `<path d="M${n(hx + 3)} ${n(top - 4)} L${n(hx + hw / 2)} ${n(top - roofH + 3)} L${n(hx + hw - 3)} ${n(top - 4)}" fill="none" stroke="var(--c-light)" stroke-width="1.6" opacity=".35"/>`;
    houses += `<rect x="${n(hx + hw * 0.7)}" y="${n(top - roofH - 9)}" width="9" height="14" fill="var(--c-stone2)"/><rect x="${n(hx + hw * 0.7 - 2)}" y="${n(top - roofH - 11)}" width="13" height="3" fill="var(--c-dark)" opacity=".5"/>`;
    if (hi % 3 === 1) houses += `<rect x="${n(hx + 3)}" y="${n(top + 8)}" width="${n(hw - 6)}" height="${n(hh * 0.56)}" fill="var(--c-tile)" opacity=".3"/><path d="M${n(hx + 3)} ${n(top + 8 + hh * 0.22)} H${n(hx + hw - 3)} M${n(hx + 3)} ${n(top + 8 + hh * 0.42)} H${n(hx + hw - 3)}" stroke="var(--c-light)" stroke-width="1.4" opacity=".45"/>`;
    houses += facade(hx + 3, top + 8, hw - 6, hh - 34, { cols: 2, rows: Math.max(2, Math.floor((hh - 34) / 30)), mx: 5, my: 5, gx: 4, gy: 7, lit: 0.52, seed: 300 + hi });
    const balY = top + 40;
    if (hi % 2 === 0 && hh > 100) houses += `<path d="M${n(hx + 2)} ${n(balY)} H${n(hx + hw - 2)} M${n(hx + 2)} ${n(balY)} v7 M${n(hx + hw / 2)} ${n(balY)} v7 M${n(hx + hw - 2)} ${n(balY)} v7" stroke="var(--c-dark)" stroke-width="1.8" opacity=".65"/>`;
    houses += `<rect x="${n(hx + hw * 0.28)}" y="720" width="${n(hw * 0.4)}" height="20" rx="1.5" fill="var(--c-dark)" opacity=".75"/>`;
    houses += `<rect class="win-lit" x="${n(hx + hw * 0.58)}" y="718" width="${n(hw * 0.26)}" height="16" rx="1.5"/>`;
    if (hi % 4 === 0) houses += `<path d="M${n(hx + 2)} 720 H${n(hx + hw - 2)} L${n(hx + hw)} 708 H${n(hx + 4)} Z" fill="${hi % 8 === 0 ? "var(--c-accent3)" : "var(--c-accent)"}"/>`;
    hx += hw + 2;
    hi += 1;
  }
  let farRow = "";
  const farFills = ["var(--c-far2)", "var(--c-stone2)", "var(--c-house4)", "var(--c-far)"];
  let fx = 404;
  let fi = 0;
  const farRandom = rng(1756);
  while (fx < 1330) {
    const fw = 30 + farRandom() * 26;
    const fh = 56 + farRandom() * 54;
    const ftop = 704 - fh;
    farRow += `<rect x="${n(fx)}" y="${n(ftop)}" width="${n(fw)}" height="${n(fh)}" fill="${farFills[fi % farFills.length]}"/>`;
    farRow += `<path d="M${n(fx - 2)} ${n(ftop + 1)} L${n(fx + fw / 2)} ${n(ftop - 10 - (fi % 3) * 2)} L${n(fx + fw + 2)} ${n(ftop + 1)} Z" fill="var(--c-roof)" opacity=".8"/>`;
    farRow += facade(fx + 2, ftop + 4, fw - 4, fh - 8, { cols: 2, rows: Math.max(1, Math.floor(fh / 22)), mx: 4, my: 4, gx: 4, gy: 5, lit: 0.45, seed: 400 + fi });
    fx += fw + 1;
    fi += 1;
  }
  let castleMerlons = "";
  for (let mx = 56; mx < 336; mx += 16) castleMerlons += `<rect x="${mx}" y="584" width="8" height="8"/>`;
  let quaySets = "";
  for (let i = 0; i < 30; i += 1) {
    quaySets += `<ellipse cx="${n(-20 + random() * 1680)}" cy="${n(748 + random() * 18)}" rx="${n(8 + random() * 9)}" ry="${n(1.8 + random() * 1.6)}" fill="var(--c-stone2)" opacity=".55"/>`;
  }
  let bollards = "";
  for (let bxx = 80; bxx < 1600; bxx += 128) {
    if (bxx > 930 && bxx < 1200) continue;
    bollards += `<rect x="${bxx}" y="744" width="9" height="16" rx="3" fill="var(--c-dark)" opacity=".55"/><rect x="${bxx - 1}" y="741" width="11" height="4" rx="2" fill="var(--c-stone2)"/>`;
  }
  let towerReflection = "";
  for (let i = 0; i < 7; i += 1) towerReflection += `<rect x="${1002 - i * 8}" y="${808 + i * 13}" width="${124 + i * 16}" height="5" rx="2.5" fill="var(--c-stone)" opacity="${(0.26 - i * 0.03).toFixed(2)}"/>`;
  let sailA = `<g transform="translate(560 842)"><g class="city-bob" style="--bob-dur:6.6s"><ellipse cx="0" cy="14" rx="58" ry="6" fill="var(--c-water2)" opacity=".4"/><path d="M-52 2 H54 L40 16 H-40 Z" fill="var(--c-accent)"/><path d="M-52 2 H54 L50 7 H-50 Z" fill="var(--c-accent2)"/><rect x="-2" y="-86" width="4" height="88" fill="var(--c-dark)"/><path d="M4 -84 C 30 -68 42 -40 38 -6 L4 -6 Z" fill="var(--c-light)"/><path d="M-6 -70 C -26 -56 -34 -34 -30 -8 L-6 -8 Z" fill="var(--c-light)" opacity=".88"/><path d="M-2 -86 L16 -92 L-2 -80 Z" fill="var(--c-accent3)"/></g></g>`;
  return `
  <g id="l-city-back">
    ${hill([[-40, 632], [160, 604], [360, 620], [560, 650], [760, 668], [1000, 662], [1260, 650], [1460, 628], [1640, 640]], 790, "var(--c-far)")}
    ${hill([[-40, 690], [240, 668], [480, 684], [740, 700], [1000, 692], [1280, 696], [1640, 680]], 790, "var(--c-far2)", { opacity: 0.8 })}
    <g>
      ${hill([[-40, 640], [60, 604], [190, 584], [320, 592], [430, 636], [470, 700], [470, 790], [-40, 790]], 790, "var(--c-hill)")}
      <path d="M-40 664 C 80 628 240 614 380 646 C 420 656 446 676 462 700 L 462 790 L -40 790 Z" fill="var(--c-hill2)" opacity=".55"/>
      <g fill="var(--c-stone2)">
        <rect x="48" y="592" width="292" height="70"/><rect x="34" y="584" width="26" height="78"/><rect x="330" y="592" width="28" height="70"/>
        <rect x="86" y="544" width="34" height="56"/><rect x="182" y="524" width="36" height="76"/><rect x="274" y="552" width="32" height="48"/>
      </g>
      <g fill="var(--c-stone)">
        <rect x="48" y="592" width="292" height="6"/><rect x="86" y="544" width="34" height="6"/><rect x="182" y="524" width="36" height="6"/><rect x="274" y="552" width="32" height="6"/>
        <path d="M90 544 h6 v-6 h7 v6 h7 v-6 h7 v6 h7 v-6 h7 v6 Z M186 524 h7 v-6 h7 v6 h8 v-6 h10 v6 Z M278 552 h7 v-6 h7 v6 h7 v-6 h7 v6 Z"/>
      </g>
      <g fill="var(--c-stone2)">${castleMerlons}</g>
      <g fill="var(--c-arch)" opacity=".8"><rect x="196" y="548" width="8" height="14" rx="4"/><rect x="276" y="568" width="8" height="13" rx="4"/><rect x="102" y="560" width="8" height="14" rx="4"/></g>
      <g><path d="M103 544 V508 M206 524 V486 M290 552 V520" stroke="var(--c-stone2)" stroke-width="2.6"/><path d="M103 510 H130 V524 H103 Z" fill="var(--c-accent2)"/><path d="M206 488 H232 V502 H206 Z" fill="var(--c-accent)"/><path d="M290 522 H316 V536 H290 Z" fill="var(--c-accent2)"/></g>
      <g fill="var(--c-house4)" opacity=".9">
        <rect x="140" y="618" width="22" height="30"/><path d="M138 620 L151 608 L164 620 Z" fill="var(--c-roof)"/>
        <rect x="236" y="610" width="24" height="36"/><path d="M234 612 L248 598 L262 612 Z" fill="var(--c-roof)"/>
        <rect x="382" y="628" width="22" height="32"/><path d="M380 630 L393 618 L406 630 Z" fill="var(--c-roof)"/>
      </g>
      <g fill="var(--c-hill2)">
        <ellipse cx="30" cy="660" rx="34" ry="24"/><ellipse cx="390" cy="668" rx="30" ry="20"/><ellipse cx="430" cy="644" rx="24" ry="16"/>
      </g>
    </g>
    <g>
      <rect x="1360" y="640" width="290" height="80" fill="var(--c-hill)" opacity=".9"/>
      <g fill="var(--c-house4)" opacity=".9">
        <rect x="1390" y="646" width="26" height="34"/><path d="M1388 648 L1403 634 L1418 648 Z" fill="var(--c-roof)"/>
        <rect x="1440" y="636" width="28" height="42"/><path d="M1438 638 L1454 622 L1470 638 Z" fill="var(--c-roof)"/>
        <rect x="1494" y="648" width="24" height="32"/><path d="M1492 650 L1506 638 L1520 650 Z" fill="var(--c-roof)"/>
        <rect x="1544" y="640" width="26" height="40"/><path d="M1542 642 L1557 628 L1572 642 Z" fill="var(--c-roof)"/>
        <rect x="1594" y="650" width="24" height="30"/><path d="M1592 652 L1606 640 L1620 652 Z" fill="var(--c-roof)"/>
      </g>
      <rect x="1408" y="690" width="16" height="34" fill="var(--c-house4)"/><path d="M1406 692 L1416 676 L1426 692 Z" fill="var(--c-roof)"/>
    </g>
  </g>
  <g id="l-city-far">
    <g>
      <rect x="112" y="558" width="1388" height="12" rx="3" fill="${bridgeColor}"/>
      <rect x="112" y="564" width="1388" height="5" fill="var(--c-bridge3)" opacity=".6"/>
      <g fill="${bridgeColor}">
        <rect x="120" y="564" width="40" height="150"/>
        <rect x="1448" y="564" width="40" height="150"/>
        <rect x="588" y="392" width="13" height="186"/><rect x="611" y="392" width="13" height="186"/>
        <rect x="1008" y="392" width="13" height="186"/><rect x="1031" y="392" width="13" height="186"/>
        <rect x="582" y="386" width="48" height="10" rx="2"/><rect x="1002" y="386" width="48" height="10" rx="2"/>
      </g>
      <g fill="var(--c-bridge2)" opacity=".85">
        <path d="M588 446 L624 446 L624 452 L588 452 Z M1008 446 L1044 446 L1044 452 L1008 452 Z M588 504 L624 504 L624 510 L588 510 Z M1008 504 L1044 504 L1044 510 L1008 510 Z"/>
      </g>
      <g stroke="var(--c-bridge2)" stroke-width="3" opacity=".8" fill="none"><path d="M594 452 L618 504 M618 452 L594 504 M594 510 L618 556 M618 510 L594 556 M1014 452 L1038 504 M1038 452 L1014 504 M1014 510 L1038 556 M1038 510 L1014 556"/></g>
      <g fill="none" stroke="${bridgeColor}" stroke-width="7" stroke-linecap="round"><path d="M112 562 L588 392 M624 392 L1008 392 M1044 392 L1488 562"/></g>
      <g fill="none" stroke="var(--c-bridge3)" stroke-width="2" opacity=".55"><path d="M112 556 L588 386 M624 386 L1008 386 M1044 386 L1488 556"/></g>
      <g fill="none" stroke="var(--c-bridge2)" stroke-width="2.2" opacity=".8"><path d="${truss}"/></g>
      <g fill="${bridgeColor}">
        <rect x="404" y="568" width="14" height="176"/><rect x="424" y="568" width="14" height="176"/><rect x="408" y="616" width="26" height="7"/><rect x="408" y="664" width="26" height="7"/>
        <rect x="1168" y="568" width="14" height="176"/><rect x="1188" y="568" width="14" height="176"/><rect x="1172" y="616" width="26" height="7"/><rect x="1172" y="664" width="26" height="7"/>
      </g>
      <g fill="var(--c-bridge3)" opacity=".7"><rect x="130" y="568" width="6" height="140"/><rect x="1468" y="568" width="6" height="140"/></g>
      <g class="lights-layer" fill="#ffd98a">${bridgeLights}<circle cx="606" cy="382" r="4"/><circle cx="1026" cy="382" r="4"/></g>
    </g>
    ${farRow}
    ${houses}
  </g>
  <g id="l-city-mid">
    <rect x="-40" y="736" width="1680" height="38" fill="var(--c-quay)"/>
    <rect x="-40" y="736" width="1680" height="4" fill="var(--c-light)" opacity=".45"/>
    <rect x="-40" y="768" width="1680" height="7" fill="var(--c-stone2)" opacity=".85"/>
    <g fill="var(--c-stone2)" opacity=".55">${quaySets}</g>
    <g fill="none" stroke="var(--c-stone2)" stroke-width="2" opacity=".35"><path d="M-20 752 Q 20 744 60 752 T 140 752 T 220 752 T 300 752 T 380 752 T 460 752 T 540 752 T 620 752 T 700 752 T 780 752 T 860 752 T 940 752 T 1020 752 T 1100 752 T 1180 752 T 1260 752 T 1340 752 T 1420 752 T 1500 752 T 1580 752"/></g>
    ${bollards}
    <g transform="translate(560 766) scale(1.18) translate(-560 -766)">
      <ellipse cx="0" cy="6" rx="108" ry="5" fill="var(--c-dark)" opacity=".25"/>
      <rect x="-100" y="-48" width="200" height="50" rx="8" fill="var(--c-accent2)"/>
      <rect x="-100" y="-16" width="200" height="8" fill="var(--c-roof)" opacity=".55"/>
      <rect x="-92" y="-42" width="184" height="18" fill="var(--c-light)" opacity=".25"/>
      <g class="win-glass"><rect x="-88" y="-42" width="22" height="20" rx="3"/><rect x="-60" y="-42" width="22" height="20" rx="3"/><rect x="-32" y="-42" width="22" height="20" rx="3"/><rect x="-4" y="-42" width="22" height="20" rx="3"/><rect x="24" y="-42" width="22" height="20" rx="3"/><rect x="52" y="-42" width="22" height="20" rx="3"/><rect x="78" y="-42" width="14" height="30" rx="3"/></g>
      <g class="win-lit"><rect x="-88" y="-42" width="22" height="20" rx="3"/><rect x="-60" y="-42" width="22" height="20" rx="3"/><rect x="-32" y="-42" width="22" height="20" rx="3"/><rect x="-4" y="-42" width="22" height="20" rx="3"/><rect x="24" y="-42" width="22" height="20" rx="3"/><rect x="52" y="-42" width="22" height="20" rx="3"/><rect x="78" y="-42" width="14" height="30" rx="3"/></g>
      <path d="M-30 -48 L-18 -68 H18 L30 -48 Z" fill="var(--c-roof)"/>
      <rect x="-44" y="-46" width="88" height="3" fill="var(--c-accent2)"/>
      <ellipse cx="-64" cy="-24" rx="9" ry="9" fill="var(--c-dark)"/><ellipse cx="64" cy="-24" rx="9" ry="9" fill="var(--c-dark)"/>
      <path d="M-14 -68 L10 -84" stroke="var(--c-dark)" stroke-width="3" stroke-linecap="round"/>
      <circle class="lamp" cx="48" cy="-17" r="4"/>
    </g>
    ${palm(1298, 760, 0.62)}
    ${roundTree(958, 756, 0.56)}
    ${roundTree(1492, 764, 0.72)}
    ${roundTree(1592, 758, 0.58)}
    ${lampPost(1206, 752, 0.86, { side: 1 })}
    ${lampPost(1416, 752, 0.86, { side: -1 })}
    ${person(660, 750, 0.8)}
    ${person(694, 750, 0.66, "var(--c-accent)")}
    ${person(870, 752, 0.76)}
    ${person(1408, 752, 0.7, "var(--c-accent3)")}
    ${person(1536, 752, 0.76)}
    <g transform="translate(1426 752)">
      <rect x="-24" y="-26" width="48" height="26" rx="2" fill="var(--c-light)"/>
      <path d="M-28 -26 L-18 -38 H18 L28 -26 Z" fill="var(--c-accent)"/>
      <rect x="-19" y="-22" width="38" height="16" rx="1.5" fill="var(--c-arch)" opacity=".8"/>
      <g class="lights-layer" fill="#ffd98a"><rect x="-17" y="-20" width="34" height="12" rx="1"/></g>
      <circle cx="-12" cy="-4" r="4" fill="var(--c-dark)"/><circle cx="12" cy="-4" r="4" fill="var(--c-dark)"/>
    </g>
  </g>
  <g id="l-city-near"></g>
  <g id="l-city-front">
    <rect x="-40" y="772" width="1680" height="132" fill="var(--c-water)"/>
    <rect x="-40" y="772" width="1680" height="46" fill="var(--c-water2)" opacity=".25"/>
    <rect x="-40" y="838" width="1680" height="66" fill="var(--c-water2)" opacity=".42"/>
    <path d="M-40 775 H1640" stroke="var(--c-light)" stroke-width="3" opacity=".4"/>
    <g opacity=".22">
      <rect x="436" y="776" width="38" height="46" fill="var(--c-house1)"/><rect x="480" y="776" width="36" height="58" fill="var(--c-house3)"/><rect x="522" y="776" width="38" height="42" fill="var(--c-house2)"/><rect x="566" y="776" width="36" height="54" fill="var(--c-house4)"/><rect x="608" y="776" width="38" height="48" fill="var(--c-house1)"/><rect x="652" y="776" width="36" height="60" fill="var(--c-house3)"/><rect x="694" y="776" width="38" height="44" fill="var(--c-house2)"/><rect x="738" y="776" width="36" height="52" fill="var(--c-house4)"/><rect x="780" y="776" width="38" height="46" fill="var(--c-house1)"/><rect x="824" y="776" width="36" height="56" fill="var(--c-house3)"/><rect x="866" y="776" width="38" height="44" fill="var(--c-house2)"/><rect x="910" y="776" width="36" height="50" fill="var(--c-house4)"/>
      <rect x="1172" y="776" width="38" height="54" fill="var(--c-house2)"/><rect x="1216" y="776" width="36" height="44" fill="var(--c-house1)"/><rect x="1258" y="776" width="38" height="58" fill="var(--c-house4)"/><rect x="1302" y="776" width="36" height="46" fill="var(--c-house3)"/>
    </g>
    <g class="lights-layer" opacity=".5" fill="var(--c-accent2)">
      <rect x="500" y="782" width="4" height="30"/><rect x="588" y="782" width="4" height="34"/><rect x="672" y="782" width="4" height="38"/><rect x="760" y="782" width="4" height="30"/><rect x="844" y="782" width="4" height="34"/><rect x="1236" y="782" width="4" height="28"/><rect x="1280" y="782" width="4" height="36"/>
    </g>
    ${towerReflection}
    <g stroke="var(--c-light)" stroke-linecap="round" opacity=".3">
      <path d="M820 802 h52 M1210 814 h70 M1310 856 h56 M1440 836 h64 M1150 880 h50 M1420 886 h44 M460 820 h48 M540 860 h56 M380 884 h44" stroke-width="3"/>
    </g>
    <g transform="translate(980 800) scale(1.34) translate(-1064 -816)">
      <ellipse cx="1064" cy="816" rx="80" ry="12" fill="var(--c-stone2)"/>
      <ellipse cx="1064" cy="812" rx="70" ry="8" fill="var(--c-stone)"/>
      <rect x="1010" y="724" width="108" height="88" fill="var(--c-stone)"/>
      <rect x="1088" y="724" width="30" height="88" fill="var(--c-dark)" opacity=".14"/>
      <rect x="1010" y="724" width="108" height="7" fill="var(--c-stone2)"/>
      <g fill="var(--c-stone2)"><path d="M1004 726 v-12 h8 v12 Z M1018 726 v-12 h8 v12 Z M1032 726 v-12 h8 v12 Z M1046 726 v-12 h8 v12 Z M1060 726 v-12 h8 v12 Z M1074 726 v-12 h8 v12 Z M1088 726 v-12 h8 v12 Z M1102 726 v-12 h8 v12 Z M1116 726 v-12 h8 v12 Z"/></g>
      <path d="M1040 812 V786 Q1052 768 1064 786 V812 Z" fill="var(--c-arch)"/>
      <g class="lights-layer" fill="#ffd98a"><path d="M1040 812 V786 Q1052 768 1064 786 V812 Z"/></g>
      <path d="M1022 812 V792 Q1030 780 1038 792 V812 Z M1068 812 V792 Q1076 780 1084 792 V812 Z" fill="var(--c-arch)" opacity=".8"/>
      <rect x="1000" y="732" width="22" height="42" rx="8" fill="var(--c-stone2)"/><rect x="1106" y="732" width="22" height="42" rx="8" fill="var(--c-stone2)"/>
      <g fill="var(--c-stone)"><path d="M1006 734 C 1006 724 1016 724 1016 734 Z M1112 734 C 1112 724 1122 724 1122 734 Z"/></g>
      <rect x="1002" y="722" width="18" height="2" fill="var(--c-stone)"/>
      <rect x="1034" y="628" width="60" height="100" fill="var(--c-stone)"/>
      <rect x="1076" y="628" width="18" height="100" fill="var(--c-dark)" opacity=".14"/>
      <g fill="none" stroke="var(--c-stone2)" stroke-width="2" opacity=".55"><path d="M1040 698 C 1050 678 1078 658 1090 648 M1090 698 C 1080 678 1052 658 1040 648 M1034 658 H1094"/></g>
      <g fill="var(--c-stone2)"><rect x="1030" y="686" width="68" height="5" opacity=".75"/><rect x="1036" y="676" width="4" height="12"/><rect x="1050" y="676" width="4" height="12"/><rect x="1064" y="676" width="4" height="12"/><rect x="1078" y="676" width="4" height="12"/><rect x="1090" y="676" width="4" height="12"/></g>
      <rect x="1026" y="698" width="76" height="8" rx="2" fill="var(--c-stone2)"/>
      <rect x="1030" y="684" width="68" height="14" fill="var(--c-stone2)" opacity=".7"/>
      <g fill="var(--c-arch)"><path d="M1044 692 V656 Q1052 640 1060 656 V692 Z M1068 692 V656 Q1076 640 1084 656 V692 Z"/><circle cx="1020" cy="760" r="5"/><circle cx="1108" cy="760" r="5"/></g>
      <g class="lights-layer" fill="#ffd98a"><path d="M1044 692 V656 Q1052 640 1060 656 V692 Z M1068 692 V656 Q1076 640 1084 656 V692 Z"/></g>
      <circle class="lamp" cx="1064" cy="748" r="5"/>
      <g fill="var(--c-stone2)"><path d="M1024 668 L1034 644 L1044 668 Z"/><path d="M1084 668 L1094 644 L1104 668 Z"/></g>
      <circle cx="1026" cy="648" r="6" fill="var(--c-stone)"/><circle cx="1102" cy="648" r="6" fill="var(--c-stone)"/>
      <rect x="1028" y="620" width="72" height="10" fill="var(--c-stone2)"/>
      <g fill="var(--c-stone2)"><path d="M1026 622 v-10 h7 v10 Z M1040 622 v-10 h7 v10 Z M1054 622 v-10 h7 v10 Z M1068 622 v-10 h7 v10 Z M1082 622 v-10 h7 v10 Z M1095 622 v-10 h7 v10 Z"/></g>
      <path d="M1038 618 C1040 594 1052 584 1064 584 C1076 584 1088 594 1090 618 Z" fill="var(--c-stone2)"/>
      <path d="M1052 588 C1050 598 1050 608 1052 618 M1064 584 V618 M1076 588 C1078 598 1078 608 1076 618" fill="none" stroke="var(--c-stone)" stroke-width="2" opacity=".7"/>
      <path d="M1064 584 V560" stroke="var(--c-stone2)" stroke-width="2.6"/>
      <path d="M1064 560 L1094 567 L1064 578 Z" fill="var(--c-accent)"/>
      <path d="M1064 572 L1090 568" stroke="var(--c-accent2)" stroke-width="3"/>
      <g class="lights-layer" fill="#ffd98a" opacity=".8"><circle cx="1030" cy="742" r="3"/><circle cx="1098" cy="742" r="3"/><circle cx="1064" cy="640" r="3"/></g>
    </g>
    ${sailboat(806, 828, 0.72, { flip: true })}
    ${sailboat(1348, 846, 0.8)}
    ${sailA}
    <g transform="translate(1516 848) scale(1.1) translate(-1516 -848)"><g class="city-bob" style="--bob-dur:6.4s">
      <ellipse cx="0" cy="14" rx="70" ry="6" fill="var(--c-water2)" opacity=".45"/>
      <path d="M-66 0 H66 L54 14 H-54 Z" fill="var(--c-light)"/>
      <path d="M-66 0 H66 L62 5 H-64 Z" fill="var(--c-accent2)"/>
      <rect x="-42" y="-24" width="82" height="24" rx="3" fill="var(--c-stone)"/>
      <g class="win-lit"><rect x="-36" y="-19" width="13" height="11" rx="2"/><rect x="-19" y="-19" width="13" height="11" rx="2"/><rect x="-2" y="-19" width="13" height="11" rx="2"/><rect x="15" y="-19" width="13" height="11" rx="2"/></g>
      <g class="win-glass"><rect x="-36" y="-19" width="13" height="11" rx="2"/><rect x="-19" y="-19" width="13" height="11" rx="2"/><rect x="-2" y="-19" width="13" height="11" rx="2"/><rect x="15" y="-19" width="13" height="11" rx="2"/></g>
      <rect x="-8" y="-36" width="12" height="12" rx="2" fill="var(--c-accent2)"/>
      <path d="M44 -24 V-44" stroke="var(--c-dark)" stroke-width="3"/><path d="M46 -44 L64 -38 L46 -32 Z" fill="var(--c-accent3)"/>
    </g></g>
    <g fill="var(--c-light)" opacity=".85">
      <path d="M330 816 q 8 -8 18 0 q 8 -8 18 0 q -9 6 -18 2 q -9 4 -18 -2 Z"/>
      <path d="M1130 804 q 7 -7 15 0 q 7 -7 15 0 q -8 5 -15 2 q -7 3 -15 -2 Z"/>
      <path d="M700 880 q 6 -6 13 0 q 6 -6 13 0 q -7 4 -13 1 q -7 3 -13 -1 Z"/>
    </g>
    <g fill="none" stroke="var(--c-water2)" stroke-width="2.4" stroke-linecap="round" opacity=".4"><path d="M760 826 q 24 -8 48 0 M1180 858 q 26 -8 52 0 M1420 824 q 22 -7 44 0 M520 890 q 24 -8 48 0"/></g>
    <ellipse id="l-lake-reflection" cx="0" cy="844" rx="64" ry="104" fill="url(#l-glow-reflection)"/>
  </g>`;
}
function berlinArt() {
  const random = rng(1961);
  const colX = [750, 794, 838, 882, 926, 970];
  let columns = "";
  for (const cx of colX) {
    columns += `<rect x="${cx - 7}" y="640" width="14" height="108" fill="var(--c-stone)"/>`;
    columns += `<rect x="${cx - 10}" y="638" width="20" height="7" rx="1.5" fill="var(--c-stone)"/>`;
    columns += `<rect x="${cx - 10}" y="742" width="20" height="7" rx="1.5" fill="var(--c-stone2)"/>`;
    columns += `<path d="M${cx - 3} 650 V736 M${cx} 650 V736 M${cx + 3} 650 V736" stroke="var(--c-stone2)" stroke-width="1.4" opacity=".6"/>`;
  }
  let dentils = "";
  for (let dx = 736; dx < 988; dx += 12) dentils += `<rect x="${dx}" y="630" width="7" height="6"/>`;
  const horses = [816, 829, 842, 855].map((hx) => `<g transform="translate(${hx} 558)"><ellipse cx="0" cy="-2" rx="9" ry="8" fill="var(--c-bronze)"/><path d="M-5 -6 L-10 -22 L-15 -24 L-11 -15 L-6 -3 Z" fill="var(--c-bronze)"/><path d="M-6 4 L-12 13 M3 5 L1 15" stroke="var(--c-bronze)" stroke-width="2.6" stroke-linecap="round"/><path d="M8 -3 C 14 -5 14 3 9 5" fill="none" stroke="var(--c-bronze)" stroke-width="2.6" stroke-linecap="round"/></g>`).join("");
  const building = (x, top, w, base, fill, o = {}) => {
    const h = base - top;
    const roof = o.roof ?? "var(--c-roof)";
    let out = `<rect x="${n(x)}" y="${n(top)}" width="${n(w)}" height="${n(h)}" fill="${fill}"/>`;
    out += `<rect x="${n(x + w * 0.82)}" y="${n(top)}" width="${n(w * 0.18)}" height="${n(h)}" fill="var(--c-dark)" opacity=".13"/>`;
    out += `<rect x="${n(x + 2)}" y="${n(top)}" width="${n(w * 0.12)}" height="${n(h)}" fill="var(--c-light)" opacity=".3"/>`;
    out += `<rect x="${n(x - 2)}" y="${n(top - 4)}" width="${n(w + 4)}" height="6" fill="${roof}"/>`;
    if (o.mansard) {
      out += `<path d="M${n(x + 2)} ${n(top - 4)} L${n(x + 9)} ${n(top - 22)} H${n(x + w - 9)} L${n(x + w - 2)} ${n(top - 4)} Z" fill="${roof}"/>`;
      out += `<rect x="${n(x + 9)}" y="${n(top - 26)}" width="${n(w - 18)}" height="4" fill="var(--c-light)" opacity=".3"/>`;
      const dCount = Math.max(1, Math.floor(w / 38));
      for (let d = 0; d < dCount; d += 1) {
        const dx = x + 12 + (d * (w - 32)) / dCount;
        out += `<rect x="${n(dx)}" y="${n(top - 19)}" width="11" height="13" rx="1.5" fill="${roof}"/><rect class="win-glass" x="${n(dx + 2)}" y="${n(top - 16)}" width="3.6" height="8"/><rect class="win-lit" x="${n(dx + 2)}" y="${n(top - 16)}" width="3.6" height="8"/><rect class="win-glass" x="${n(dx + 6.2)}" y="${n(top - 16)}" width="3.6" height="8"/><rect class="win-lit" x="${n(dx + 6.2)}" y="${n(top - 16)}" width="3.6" height="8"/>`;
      }
    } else {
      out += `<rect x="${n(x + w * 0.18)}" y="${n(top - 14)}" width="${n(w * 0.34)}" height="10" fill="${roof}"/>`;
    }
    if (o.antenna) out += `<path d="M${n(x + w * 0.62)} ${n(top - 20)} V${n(top - 46)} M${n(x + w * 0.62 - 7)} ${n(top - 38)} H${n(x + w * 0.62 + 7)}" stroke="var(--c-dark)" stroke-width="2.2" opacity=".7"/>`;
    const areaH = h - 34;
    out += facade(x + 4, top + 8, w - 8, areaH, { cols: Math.max(2, Math.round(w / 19)), rows: Math.max(2, Math.round(areaH / 27)), mx: 5, my: 5, gx: 5, gy: 7, lit: o.lit ?? 0.46, seed: o.seed ?? 1 });
    out += `<rect x="${n(x)}" y="${n(base - 26)}" width="${n(w)}" height="26" fill="var(--c-stone2)"/>`;
    out += `<rect x="${n(x)}" y="${n(base - 26)}" width="${n(w)}" height="3" fill="var(--c-light)" opacity=".5"/>`;
    const shops = Math.max(1, Math.floor(w / 38));
    for (let s = 0; s < shops; s += 1) {
      const sx = x + 4 + (s * (w - 8)) / shops;
      const sw = (w - 8) / shops - 4;
      out += `<rect x="${n(sx)}" y="${n(base - 21)}" width="${n(sw)}" height="17" rx="1" fill="var(--c-dark)" opacity=".72"/>`;
      out += `<rect class="win-lit" x="${n(sx + 1.5)}" y="${n(base - 19.5)}" width="${n(sw - 3)}" height="14" rx="1"/>`;
      if ((s + (o.seed ?? 0)) % 4 === 0) out += `<path d="M${n(sx - 1)} ${n(base - 21)} H${n(sx + sw + 1)} L${n(sx + sw + 3)} ${n(base - 29)} H${n(sx + 1)} Z" fill="${o.awn ?? "var(--c-accent)"}"/>`;
    }
    return out;
  };
  const glassTower = (x, top, w, base, fill, seed) => {
    const h = base - top;
    let out = `<rect x="${x}" y="${top}" width="${w}" height="${h}" fill="${fill}"/>`;
    out += `<rect x="${x + w * 0.8}" y="${top}" width="${w * 0.2}" height="${h}" fill="var(--c-dark)" opacity=".2"/>`;
    out += `<path d="M${x + w * 0.14} ${top + 6} L${x + w * 0.5} ${top + 6} L${x + w * 0.14} ${top + h * 0.52} Z" fill="var(--c-light)" opacity=".26"/>`;
    out += `<rect x="${x}" y="${top}" width="${w}" height="5" fill="var(--c-light)" opacity=".5"/>`;
    let mullions = "";
    for (let mx = x + 7; mx < x + w - 4; mx += 8) mullions += `M${mx} ${top + 7} V${base - 2} `;
    out += `<path d="${mullions}" stroke="var(--c-light)" stroke-width="1.1" opacity=".3"/>`;
    out += facade(x + 3, top + 8, w - 6, h - 12, { cols: Math.max(2, Math.round(w / 12)), rows: Math.max(3, Math.round(h / 18)), mx: 2, my: 2, gx: 4, gy: 4, lit: 0.4, seed });
    out += `<rect x="${x + w * 0.3}" y="${top - 12}" width="${w * 0.4}" height="12" fill="${fill}"/><path d="M${x + w * 0.5} ${top - 12} V${top - 40}" stroke="var(--c-dark)" stroke-width="2.4" opacity=".7"/>`;
    return out;
  };
  const bus = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="5" rx="90" ry="6" fill="var(--c-dark)" opacity=".22"/><rect x="-88" y="-58" width="176" height="56" rx="6" fill="var(--c-bus)"/><rect x="-88" y="-36" width="176" height="8" fill="var(--c-light)" opacity=".45"/><rect class="win-glass" x="-82" y="-52" width="164" height="22" rx="3"/><rect class="win-lit" x="-82" y="-52" width="164" height="22" rx="3"/><path d="M-58 -58 v50 M-30 -58 v50 M-2 -58 v50 M26 -58 v50 M54 -58 v50" stroke="var(--c-bus)" stroke-width="3"/><rect x="-88" y="-12" width="176" height="8" fill="var(--c-dark)" opacity=".18"/><circle cx="-56" cy="0" r="10" fill="var(--c-dark)"/><circle cx="-56" cy="0" r="4.4" fill="var(--c-light)"/><circle cx="56" cy="0" r="10" fill="var(--c-dark)"/><circle cx="56" cy="0" r="4.4" fill="var(--c-light)"/><rect class="lamp" x="84" y="-13" width="5" height="6" rx="1.5"/></g>`;
  const car = (x, y, s, fill) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="4" rx="42" ry="5" fill="var(--c-dark)" opacity=".22"/><path d="M-40 0 L-36 -14 Q -32 -22 -20 -22 H 14 Q 25 -22 33 -12 L 42 -10 Q 47 -6 43 0 Z" fill="${fill}"/><path d="M-26 -21 Q -22 -32 -10 -32 H 12 Q 23 -32 29 -21 Z" fill="${fill}"/><path d="M-19 -21 Q -17 -29 -8 -29 H 9 Q 18 -29 22 -21 Z" fill="var(--c-glass)"/><circle cx="-22" cy="0" r="7.4" fill="var(--c-dark)"/><circle cx="-22" cy="0" r="3.2" fill="var(--c-light)"/><circle cx="22" cy="0" r="7.4" fill="var(--c-dark)"/><circle cx="22" cy="0" r="3.2" fill="var(--c-light)"/><rect class="lamp" x="36" y="-10" width="5" height="5" rx="1.5"/></g>`;

  let leftRow = "";
  const fills = ["var(--c-mid)", "var(--c-mid2)", "var(--c-cream)", "var(--c-stone)", "var(--c-far2)", "var(--c-brick)"];
  let bx = -28;
  let bi = 0;
  while (bx < 650) {
    const bw = 62 + random() * 42;
    const bh = 132 + random() * 96;
    leftRow += building(bx, 750 - bh, bw - 2, 750, fills[bi % fills.length], { seed: 700 + bi, mansard: bi % 2 === 0, roof: bi % 3 === 0 ? "var(--c-brick2)" : "var(--c-roof)", antenna: bi % 4 === 1, lit: 0.46, awn: bi % 2 === 0 ? "var(--c-accent)" : "var(--c-brick)" });
    bx += bw;
    bi += 1;
  }
  let rightRow = "";
  bx = 1312;
  bi = 0;
  while (bx < 1636) {
    const bw = 58 + random() * 38;
    const bh = 120 + random() * 88;
    rightRow += building(bx, 750 - bh, bw - 2, 750, fills[(bi + 2) % fills.length], { seed: 760 + bi, mansard: bi % 2 === 1, roof: bi % 2 === 0 ? "var(--c-roof)" : "var(--c-brick2)", antenna: bi % 3 === 0, lit: 0.46, awn: bi % 2 === 0 ? "var(--c-brick)" : "var(--c-accent)" });
    bx += bw;
    bi += 1;
  }
  let paving = "";
  for (let i = 0; i < 40; i += 1) {
    paving += `<ellipse cx="${n(-20 + random() * 1680)}" cy="${n(806 + random() * 86)}" rx="${n(9 + random() * 13)}" ry="${n(2 + random() * 2)}" fill="var(--c-ground2)" opacity=".4"/>`;
  }
  let zebra = "";
  for (let zx = 566; zx < 700; zx += 22) zebra += `<rect x="${zx}" y="804" width="11" height="58" fill="var(--c-light)" opacity=".5"/>`;
  let cobbles = "";
  for (let i = 0; i < 28; i += 1) cobbles += `<ellipse cx="${n(-20 + random() * 1680)}" cy="${n(874 + random() * 22)}" rx="${n(10 + random() * 14)}" ry="${n(2.2 + random() * 2)}" fill="var(--c-ground2)" opacity=".45"/>`;
  let wallArt = "";
  const wallRandom = rng(1962);
  for (let i = 0; i < 11; i += 1) {
    const wx = 1388 + i * 17;
    const kind = i % 4;
    const wf = ["var(--c-accent)", "var(--c-accent2)", "var(--c-glass)", "var(--c-brick)", "var(--c-cream)"][i % 5];
    if (kind === 0) wallArt += `<path d="M${wx} 800 Q ${wx + 8} 776 ${wx + 16} 800 Z" fill="${wf}" opacity=".85"/>`;
    else if (kind === 1) wallArt += `<circle cx="${wx + 8}" cy="790" r="7" fill="${wf}" opacity=".85"/>`;
    else if (kind === 2) wallArt += `<path d="M${wx} 794 h14 v6 h-14 Z M${wx + 4} 786 h8 v8 h-8 Z" fill="${wf}" opacity=".85"/>`;
    else wallArt += `<path d="M${wx} 798 L${wx + 5} 782 L${wx + 10} 798 L${wx + 15} 784" fill="none" stroke="${wf}" stroke-width="4" stroke-linecap="round" opacity=".85"/>`;
  }
  return `
  <g id="l-city-back">
    ${ridge([[-40, 640], [220, 612], [470, 630], [720, 654], [980, 662], [1240, 642], [1470, 624], [1640, 640]], 776, "var(--c-far)")}
    ${ridge([[-40, 694], [270, 668], [540, 686], [820, 698], [1100, 682], [1380, 692], [1640, 676]], 776, "var(--c-far2)", { opacity: 0.82 })}
    <g fill="var(--c-far2)" opacity=".72">
      <rect x="48" y="612" width="44" height="130"/><rect x="98" y="590" width="34" height="150"/><rect x="250" y="606" width="48" height="130"/>
      <rect x="520" y="614" width="40" height="124"/><rect x="1404" y="600" width="40" height="140"/><rect x="1490" y="620" width="46" height="120"/>
    </g>
  </g>
  <g id="l-city-far">
    ${glassTower(38, 496, 56, 750, "var(--c-tower)", 811)}
    ${glassTower(352, 518, 50, 750, "var(--c-tower)", 812)}
    ${leftRow}
    ${glassTower(1476, 504, 54, 750, "var(--c-tower)", 813)}
    ${rightRow}
    <g>
      <ellipse class="lamp-glow" cx="1128" cy="560" rx="130" ry="110"/>
      <rect x="1064" y="602" width="130" height="150" fill="var(--c-cream)"/>
      <rect x="1064" y="602" width="12" height="150" fill="var(--c-light)" opacity=".45"/>
      <rect x="1180" y="602" width="14" height="150" fill="var(--c-dark)" opacity=".14"/>
      <rect x="1056" y="592" width="146" height="12" fill="var(--c-stone2)"/>
      <rect x="1056" y="592" width="146" height="4" fill="var(--c-light)" opacity=".55"/>
      ${facade(1072, 612, 114, 118, { cols: 4, rows: 3, mx: 5, my: 6, gx: 8, gy: 10, lit: 0.55, seed: 821 })}
      <g fill="var(--c-arch)"><path d="M1076 752 V724 Q1086 710 1096 724 V752 Z M1102 752 V724 Q1112 710 1122 724 V752 Z M1128 752 V724 Q1138 710 1148 724 V752 Z M1154 752 V724 Q1164 710 1174 724 V752 Z"/></g>
      <g class="lights-layer" fill="#ffd98a"><path d="M1076 752 V724 Q1086 710 1096 724 V752 Z M1102 752 V724 Q1112 710 1122 724 V752 Z M1128 752 V724 Q1138 710 1148 724 V752 Z M1154 752 V724 Q1164 710 1174 724 V752 Z"/></g>
      <g fill="var(--c-stone2)"><rect x="1064" y="596" width="10" height="156"/><rect x="1090" y="606" width="8" height="144"/><rect x="1124" y="582" width="10" height="168"/><rect x="1160" y="606" width="8" height="144"/><rect x="1184" y="596" width="10" height="156"/></g>
      <rect x="1104" y="540" width="50" height="46" fill="var(--c-cream)"/>
      <rect x="1100" y="536" width="58" height="8" fill="var(--c-stone2)"/>
      <g fill="var(--c-arch)"><path d="M1112 582 V566 Q1118 556 1124 566 V582 Z M1134 582 V566 Q1140 556 1146 566 V582 Z"/></g>
      <g class="win-lit"><path d="M1112 582 V566 Q1118 556 1124 566 V582 Z M1134 582 V566 Q1140 556 1146 566 V582 Z"/></g>
      <path d="M1108 538 C 1108 502 1122 486 1129 480 C 1136 486 1150 502 1150 538 Z" fill="var(--c-copper)"/>
      <g fill="none" stroke="var(--c-light)" stroke-width="1.8" opacity=".45"><path d="M1129 482 C 1120 496 1114 514 1112 538 M1129 482 C 1138 496 1144 514 1146 538 M1120 498 C 1118 512 1118 524 1119 538 M1138 498 C 1140 512 1140 524 1139 538"/></g>
      <rect x="1123" y="464" width="12" height="18" fill="var(--c-cream)"/><path d="M1121 466 L1129 452 L1137 466 Z" fill="var(--c-copper)"/>
      <path d="M1129 452 V436 M1122 442 H1136" stroke="var(--c-accent2)" stroke-width="2.6" stroke-linecap="round"/>
      <g fill="var(--c-copper)"><path d="M1062 590 C 1062 564 1070 552 1076 548 C 1082 552 1090 564 1090 590 Z"/><path d="M1168 590 C 1168 564 1176 552 1182 548 C 1188 552 1196 564 1196 590 Z"/></g>
      <circle cx="1076" cy="544" r="4" fill="var(--c-accent2)"/><circle cx="1182" cy="544" r="4" fill="var(--c-accent2)"/>
      <rect x="1058" y="586" width="36" height="8" fill="var(--c-stone2)"/><rect x="1164" y="586" width="36" height="8" fill="var(--c-stone2)"/>
    </g>
    <g>
      <ellipse class="lamp-glow" cx="1236" cy="216" rx="96" ry="96"/>
      <path d="M1208 752 L1216 320 H1256 L1264 752 Z" fill="var(--c-stone2)"/>
      <path d="M1214 752 L1219 320 H1230 L1226 752 Z" fill="var(--c-light)" opacity=".5"/>
      <path d="M1246 752 L1250 320 H1256 L1264 752 Z" fill="var(--c-dark)" opacity=".18"/>
      <g stroke="var(--c-stone)" stroke-width="2" opacity=".55" fill="none"><path d="M1214 706 H1258 M1216 650 H1256 M1217 594 H1255 M1219 484 H1253 M1220 420 H1252"/></g>
      <rect x="1208" y="308" width="56" height="14" rx="2" fill="var(--c-stone2)"/>
      <rect x="1218" y="292" width="36" height="18" fill="var(--c-stone2)"/>
      <circle cx="1236" cy="226" r="58" fill="var(--c-tower)"/>
      <path d="M1236 168 A58 58 0 0 1 1291 248 C 1272 204 1254 182 1236 168 Z" fill="var(--c-light)" opacity=".62"/>
      <path d="M1180 250 C 1198 276 1244 290 1288 276 C 1262 294 1206 292 1180 250 Z" fill="var(--c-dark)" opacity=".28"/>
      <g fill="none" stroke="var(--c-light)" stroke-width="1.6" opacity=".35"><path d="M1236 168 C 1256 190 1268 220 1268 256 M1236 168 C 1216 190 1204 220 1204 256 M1182 226 H1290 M1186 254 H1286"/></g>
      <ellipse class="win-glass" cx="1236" cy="232" rx="50" ry="9"/>
      <g class="lights-layer"><ellipse cx="1236" cy="232" rx="50" ry="9" fill="#ffd98a"/><ellipse cx="1236" cy="232" rx="50" ry="9" fill="none" stroke="var(--c-dark)" stroke-width="1.6" opacity=".5"/><path d="M1206 228 v8 M1218 227 v10 M1230 226 v11 M1242 226 v11 M1254 227 v10 M1266 228 v8" stroke="var(--c-dark)" stroke-width="1.6" opacity=".55"/></g>
      <rect x="1230" y="96" width="12" height="76" fill="var(--c-stone2)"/>
      <rect x="1230" y="96" width="4" height="76" fill="var(--c-light)" opacity=".45"/>
      <g fill="var(--c-accent)"><rect x="1230" y="88" width="12" height="10"/><rect x="1230" y="120" width="12" height="8"/></g>
      <rect x="1233" y="44" width="6" height="46" fill="var(--c-stone2)"/>
      <circle cx="1236" cy="42" r="5" fill="var(--c-accent)"/>
      <rect x="1182" y="698" width="108" height="54" fill="var(--c-mid2)"/>
      <rect x="1182" y="698" width="108" height="6" fill="var(--c-light)" opacity=".45"/>
      <rect x="1182" y="704" width="108" height="8" fill="var(--c-accent2)" opacity=".8"/>
      <g fill="var(--c-arch)"><path d="M1194 752 V734 Q1204 722 1214 734 V752 Z M1226 752 V734 Q1236 722 1246 734 V752 Z M1258 752 V734 Q1268 722 1278 734 V752 Z"/></g>
      <g class="lights-layer" fill="#ffd98a"><path d="M1194 752 V734 Q1204 722 1214 734 V752 Z M1226 752 V734 Q1236 722 1246 734 V752 Z M1258 752 V734 Q1268 722 1278 734 V752 Z"/></g>
    </g>
  </g>
  <g id="l-city-mid">
    <ellipse class="lamp-glow" cx="860" cy="520" rx="270" ry="200"/>
    <g transform="translate(860 752) scale(1.48) translate(-860 -752)">
      <rect x="740" y="634" width="240" height="116" fill="var(--c-stone2)" opacity=".6"/>
      ${columns}
      <rect x="730" y="604" width="260" height="36" fill="var(--c-stone)"/>
      <rect x="730" y="604" width="260" height="6" fill="var(--c-light)" opacity=".55"/>
      <rect x="726" y="596" width="268" height="10" fill="var(--c-stone2)"/>
      <g fill="var(--c-stone2)">${dentils}</g>
      <rect x="752" y="578" width="216" height="20" fill="var(--c-stone)"/>
      <path d="M762 584 H958 M762 592 H958" stroke="var(--c-stone2)" stroke-width="3" opacity=".7"/>
      <rect x="744" y="572" width="232" height="8" fill="var(--c-stone2)"/>
      <g class="night-gold" opacity=".55"><rect x="734" y="610" width="252" height="20"/><rect x="756" y="582" width="208" height="12"/></g>
      <rect x="812" y="566" width="96" height="10" fill="var(--c-bronze)"/>
      ${horses}
      <g fill="var(--c-bronze)">
        <path d="M866 566 L870 548 L880 526 L886 528 L878 552 L876 566 Z"/>
        <circle cx="884" cy="514" r="7"/>
        <path d="M880 526 C 870 512 862 508 852 512 C 862 518 866 526 874 534 Z"/>
        <path d="M888 524 C 898 510 906 508 916 512 C 906 518 902 528 892 534 Z"/>
        <rect x="862" y="546" width="26" height="14" rx="4"/>
        <path d="M876 532 L880 506" stroke="var(--c-bronze)" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M872 506 L874 484 L886 484 L888 506 Z" fill="var(--c-bronze)"/>
        <circle cx="880" cy="478" r="6" fill="var(--c-bronze)"/>
        <path d="M874 474 L868 456 L878 464 Z M886 474 L892 456 L882 464 Z" fill="var(--c-bronze)"/>
        <path d="M880 456 V444 M872 450 H888" stroke="var(--c-accent2)" stroke-width="2.6" stroke-linecap="round"/>
      </g>
    </g>
    <rect x="664" y="746" width="392" height="8" fill="var(--c-stone2)" opacity=".85"/>
    ${roundTree(600, 752, 0.8)}
    ${roundTree(1112, 752, 0.7)}
    ${roundTree(1560, 768, 0.8)}
  </g>
  <g id="l-city-near"></g>
  <g id="l-city-front">
    <rect x="-40" y="754" width="1680" height="150" fill="var(--c-ground)"/>
    <rect x="-40" y="754" width="1680" height="44" fill="var(--c-light)" opacity=".16"/>
    <path d="M-40 760 H1640" stroke="var(--c-light)" stroke-width="4" opacity=".35"/>
    <g stroke="var(--c-ground2)" stroke-width="2" opacity=".32"><path d="M-40 792 H1640 M150 760 L120 800 M390 760 L380 800 M630 760 L626 800 M870 760 L872 800 M1110 760 L1120 800 M1350 760 L1370 800 M1590 760 L1620 800"/></g>
    ${paving}
    <rect x="-40" y="798" width="1680" height="68" fill="var(--c-dark)" opacity=".22"/>
    <path d="M-40 800 H1640 M-40 864 H1640" stroke="var(--c-light)" stroke-width="3.4" opacity=".5"/>
    <path d="M-20 832 H1620" stroke="var(--c-light)" stroke-width="4" stroke-dasharray="28 24" opacity=".42"/>
    ${zebra}
    <g fill="var(--c-ground)">${cobbles}</g>
    <rect x="-40" y="864" width="1680" height="4" fill="var(--c-stone2)" opacity=".7"/>
    ${puddles([[770, 890, 44, 6], [1006, 884, 60, 7], [1180, 892, 38, 6], [210, 886, 40, 6]])}
    ${bus(960, 858, 0.94)}
    ${car(704, 856, 0.9, "var(--c-light)")}
    ${car(1190, 830, 0.82, "var(--c-mid2)")}
    ${car(1380, 858, 0.9, "var(--c-accent)")}
    ${car(170, 832, 0.84, "var(--c-cream)")}
    ${roundTree(66, 792, 0.76)}
    ${roundTree(1146, 786, 0.64)}
    ${roundTree(1516, 796, 0.82)}
    ${lampPost(548, 796, 1.0, { side: 1 })}
    ${lampPost(1088, 796, 1.0, { side: -1 })}
    ${lampPost(1452, 850, 0.96, { side: -1 })}
    <g>
      <ellipse cx="142" cy="804" rx="60" ry="6" fill="var(--c-dark)" opacity=".18"/>
      <rect x="94" y="760" width="96" height="44" fill="var(--c-brick)"/>
      <rect x="94" y="760" width="96" height="5" fill="var(--c-light)" opacity=".4"/>
      <path d="M86 760 L142 732 L198 760 Z" fill="var(--c-roof)"/>
      <rect x="134" y="720" width="16" height="14" fill="var(--c-roof)"/><rect x="131" y="716" width="22" height="5" rx="2" fill="var(--c-stone2)"/>
      <g class="win-glass"><rect x="104" y="770" width="22" height="18" rx="2"/><rect x="132" y="770" width="22" height="18" rx="2"/><rect x="160" y="770" width="22" height="18" rx="2"/></g>
      <g class="win-lit"><rect x="104" y="770" width="22" height="18" rx="2"/><rect x="132" y="770" width="22" height="18" rx="2"/><rect x="160" y="770" width="22" height="18" rx="2"/></g>
      <path d="M88 798 H196" stroke="var(--c-stone2)" stroke-width="5" stroke-linecap="round"/>
      <rect x="96" y="788" width="92" height="5" fill="var(--c-accent2)"/>
    </g>
    <g>
      <ellipse cx="334" cy="806" rx="40" ry="6" fill="var(--c-dark)" opacity=".2"/>
      <rect x="300" y="790" width="68" height="14" rx="3" fill="var(--c-stone2)"/>
      <rect x="300" y="790" width="68" height="4" rx="2" fill="var(--c-light)" opacity=".5"/>
      <g fill="var(--c-brick2)">
        <ellipse cx="334" cy="774" rx="13" ry="9"/>
        <ellipse cx="334" cy="754" rx="11" ry="13"/>
        <path d="M324 772 C 316 768 314 760 318 752 L 324 754 C 321 760 322 766 327 770 Z"/>
        <path d="M344 772 C 352 768 354 760 350 752 L 344 754 C 347 760 346 766 341 770 Z"/>
        <path d="M324 784 L322 790 H330 L332 783 Z M336 783 L338 790 H346 L344 784 Z"/>
        <ellipse cx="334" cy="742" rx="9.6" ry="8.4"/>
        <path d="M330 748 Q 334 752 338 748 L 337 754 Q 334 757 331 754 Z"/>
        <circle cx="327" cy="734" r="3.6"/><circle cx="341" cy="734" r="3.6"/>
      </g>
      <path d="M326 747 Q 318 744 320 738 Q 326 742 329 746 Z M342 747 Q 350 744 348 738 Q 342 742 339 746 Z" fill="var(--c-brick2)"/>
      <circle cx="331" cy="742" r="1.5" fill="var(--c-cream)"/><circle cx="337" cy="742" r="1.5" fill="var(--c-cream)"/>
      <ellipse cx="334" cy="751" rx="3.4" ry="2.4" fill="var(--c-cream)"/>
      <path d="M330 734 l-3 -6 l5 3 Z M338 734 l3 -6 l-5 3 Z" fill="var(--c-accent2)"/>
    </g>
    <g>
      <rect x="1384" y="770" width="196" height="38" rx="4" fill="var(--c-stone)"/>
      <rect x="1384" y="770" width="196" height="5" rx="2" fill="var(--c-light)" opacity=".55"/>
      <rect x="1432" y="762" width="60" height="12" rx="3" fill="var(--c-stone2)"/>
      <rect x="1490" y="766" width="44" height="8" rx="3" fill="var(--c-stone2)"/>
      <g opacity=".9">${wallArt}</g>
      <rect x="1380" y="806" width="204" height="5" rx="2" fill="var(--c-stone2)"/>
    </g>
    ${person(252, 792, 0.84)}
    ${person(408, 794, 0.74, "var(--c-accent)")}
    ${person(470, 792, 0.86)}
    ${person(742, 792, 0.9)}
    ${person(776, 794, 0.74, "var(--c-brick2)")}
    ${person(1030, 792, 0.82)}
    ${person(1138, 890, 0.92)}
    ${person(1176, 894, 0.78, "var(--c-accent)")}
    ${person(1238, 890, 0.82, "var(--c-accent2)")}
    ${person(668, 892, 0.86)}
    ${person(704, 890, 0.7)}
    ${person(1564, 892, 0.86, "var(--c-brick2)")}
    ${person(1606, 894, 0.72)}
    ${person(90, 892, 0.8, "var(--c-accent2)")}
    <g transform="translate(540 894)">
      <circle cx="-20" cy="-12" r="9" fill="none" stroke="var(--c-dark)" stroke-width="2.6"/><circle cx="20" cy="-12" r="9" fill="none" stroke="var(--c-dark)" stroke-width="2.6"/>
      <path d="M-20 -12 L-6 -28 H10 L20 -12 M-6 -28 L2 -12 H20 M8 -44 L0 -34" fill="none" stroke="var(--c-dark)" stroke-width="2.8" stroke-linecap="round"/>
      <circle cx="10" cy="-48" r="6" fill="var(--c-dark)"/><path d="M6 -42 L-2 -30 H14 L18 -38 Z" fill="var(--c-dark)"/>
    </g>
    <g fill="var(--c-stone2)"><ellipse cx="860" cy="896" rx="6" ry="4"/><circle cx="864" cy="892" r="2.8"/><ellipse cx="878" cy="900" rx="5.4" ry="3.8"/><circle cx="882" cy="896" r="2.6"/></g>
    <g transform="translate(1256 894)" fill="var(--c-stone2)"><ellipse cx="0" cy="0" rx="15" ry="6"/><circle cx="13" cy="-8" r="6"/><path d="M4 -10 L2 -17 L9 -12 Z M12 -13 L17 -19 L17 -11 Z" fill="var(--c-stone2)"/><path d="M-13 -3 Q -22 -7 -19 -15" fill="none" stroke="var(--c-stone2)" stroke-width="3" stroke-linecap="round"/></g>
  </g>`;
}
function amsterdamHouse(o) {
  const { x, w, h, base, fill, gable, seed } = o;
  const top = base - h;
  let out = `<rect x="${n(x)}" y="${n(top)}" width="${n(w)}" height="${n(h)}" fill="${fill}"/>`;
  out += `<rect x="${n(x + w * 0.82)}" y="${n(top)}" width="${n(w * 0.18)}" height="${n(h)}" fill="var(--c-dark)" opacity=".12"/>`;
  out += `<rect x="${n(x)}" y="${n(top)}" width="${n(w)}" height="6" fill="var(--c-trim)"/>`;
  if (gable === "step") {
    for (let i = 0; i < 4; i += 1) {
      const sw = w * (1 - (i + 1) * 0.19);
      const sy = top - (i + 1) * 11;
      out += `<rect x="${n(x + (w - sw) / 2)}" y="${n(sy)}" width="${n(sw)}" height="12" fill="${fill}"/>`;
      out += `<rect x="${n(x + (w - sw) / 2)}" y="${n(sy)}" width="${n(sw)}" height="3.4" fill="var(--c-trim)"/>`;
    }
  } else if (gable === "bell") {
    out += `<path d="M${n(x)} ${n(top)} C${n(x)} ${n(top - 24)} ${n(x + w * 0.26)} ${n(top - 26)} ${n(x + w * 0.32)} ${n(top - 42)} H${n(x + w * 0.68)} C${n(x + w * 0.74)} ${n(top - 26)} ${n(x + w)} ${n(top - 24)} ${n(x + w)} ${n(top)} Z" fill="${fill}"/>`;
    out += `<path d="M${n(x + 2)} ${n(top - 2)} C${n(x + 2)} ${n(top - 24)} ${n(x + w * 0.27)} ${n(top - 27)} ${n(x + w * 0.33)} ${n(top - 42)} H${n(x + w * 0.67)} C${n(x + w * 0.73)} ${n(top - 27)} ${n(x + w - 2)} ${n(top - 24)} ${n(x + w - 2)} ${n(top - 2)}" fill="none" stroke="var(--c-trim)" stroke-width="3"/>`;
    out += `<circle cx="${n(x + w / 2)}" cy="${n(top - 21)}" r="4" fill="var(--c-trim)"/>`;
  } else if (gable === "neck") {
    out += `<rect x="${n(x + w * 0.2)}" y="${n(top - 34)}" width="${n(w * 0.6)}" height="36" fill="${fill}"/>`;
    out += `<rect x="${n(x + w * 0.2)}" y="${n(top - 34)}" width="${n(w * 0.6)}" height="5" fill="var(--c-trim)"/>`;
    out += `<path d="M${n(x + w * 0.12)} ${n(top - 34)} H${n(x + w * 0.88)} L${n(x + w / 2)} ${n(top - 52)} Z" fill="${fill}"/>`;
    out += `<path d="M${n(x + w * 0.12)} ${n(top - 34)} L${n(x + w / 2)} ${n(top - 52)} L${n(x + w * 0.88)} ${n(top - 34)}" fill="none" stroke="var(--c-trim)" stroke-width="3"/>`;
    out += `<rect x="${n(x + w / 2 - 2)}" y="${n(top - 44)}" width="4" height="12" fill="var(--c-trim)"/>`;
  } else {
    out += `<path d="M${n(x)} ${n(top)} L${n(x + w / 2)} ${n(top - 30)} L${n(x + w)} ${n(top)} Z" fill="${fill}"/>`;
    out += `<path d="M${n(x + 2)} ${n(top - 1)} L${n(x + w / 2)} ${n(top - 28)} L${n(x + w - 2)} ${n(top - 1)}" fill="none" stroke="var(--c-trim)" stroke-width="3"/>`;
    out += `<path d="M${n(x + w / 2)} ${n(top - 30)} V${n(top - 48)} M${n(x + w / 2)} ${n(top - 46)} h16" stroke="var(--c-trim)" stroke-width="3.4" stroke-linecap="round"/>`;
  }
  out += `<rect x="${n(x + w / 2 - 6)}" y="${n(top - 18)}" width="12" height="16" rx="2" fill="var(--c-trim)"/>`;
  out += `<rect class="win-lit" x="${n(x + w / 2 - 4)}" y="${n(top - 15)}" width="8" height="11" rx="1.6"/>`;
  out += facade(x + 3, top + 9, w - 6, h - 36, { cols: 3, rows: Math.max(3, Math.floor(h / 36)), mx: 5, my: 5, gx: 5, gy: 7, lit: 0.56, seed });
  out += `<rect x="${n(x + w * 0.18)}" y="${base - 24}" width="${n(w * 0.34)}" height="24" rx="2" fill="var(--c-dark)" opacity=".8"/>`;
  out += `<rect class="win-lit" x="${n(x + w * 0.56)}" y="${base - 26}" width="${n(w * 0.28)}" height="18" rx="1.5"/>`;
  return out;
}

function amsterdamArt() {
  const random = rng(1275);
  const fills = ["var(--c-brick)", "var(--c-brick2)", "var(--c-green)", "var(--c-cream)", "var(--c-navy)", "var(--c-brick)", "var(--c-ochre)"];
  const gables = ["step", "bell", "neck", "spout", "step", "bell", "neck"];
  let row = "";
  let flowers = "";
  const bloom = ["var(--c-accent)", "var(--c-accent3)", "var(--c-accent2)", "var(--c-gold)"];
  let x = 560;
  let i = 0;
  while (x < 1596) {
    const w = 52 + random() * 20;
    const h = 118 + random() * 62;
    row += amsterdamHouse({ x, w, h, base: 746, fill: fills[i % fills.length], gable: gables[i % gables.length], seed: 700 + i * 7 });
    const fy = 746 - h * 0.44;
    flowers += `<rect x="${n(x + w * 0.18)}" y="${n(fy)}" width="${n(w * 0.28)}" height="4" rx="1.5" fill="var(--c-dark)" opacity=".55"/><g fill="${bloom[i % 4]}"><circle cx="${n(x + w * 0.22)}" cy="${n(fy - 3)}" r="4"/><circle cx="${n(x + w * 0.31)}" cy="${n(fy - 4.4)}" r="4.8"/><circle cx="${n(x + w * 0.4)}" cy="${n(fy - 3)}" r="4"/></g>`;
    flowers += `<rect x="${n(x + w * 0.58)}" y="${n(746 - h * 0.22)}" width="${n(w * 0.22)}" height="3.6" rx="1.5" fill="var(--c-dark)" opacity=".55"/><g fill="var(--c-accent2)"><circle cx="${n(x + w * 0.62)}" cy="${n(746 - h * 0.22 - 3)}" r="3.6"/><circle cx="${n(x + w * 0.7)}" cy="${n(746 - h * 0.22 - 4)}" r="4.2"/></g>`;
    x += w + 1;
    i += 1;
  }
  let refl = "";
  for (let rx = 580, ri = 0; rx < 1580; rx += 46, ri += 1) {
    refl += `<rect x="${rx}" y="772" width="28" height="${38 + (ri % 5) * 9}" rx="3" fill="${fills[ri % fills.length]}"/>`;
  }
  const bike = (bx, by) => `<g transform="translate(${bx} ${by})" fill="none" stroke="var(--c-dark)" stroke-width="2.6" stroke-linecap="round"><circle cx="-12" cy="0" r="10"/><circle cx="12" cy="0" r="10"/><path d="M-12 0 L-3 -15 L9 -15 L12 0 M-3 -15 L2 0 L-12 0 M9 -15 L10 -21 M6 -21 H14"/></g>`;
  let rail = "";
  for (let rx = 160; rx < 540; rx += 24) rail += `<rect x="${rx}" y="738" width="4" height="16" fill="var(--c-dark)" opacity=".7"/>`;
  return `
  <g id="l-city-back">
    ${ridge([[-40, 650], [220, 620], [460, 638], [700, 662], [960, 672], [1220, 654], [1460, 636], [1640, 650]], 780, "var(--c-far)")}
    ${ridge([[-40, 700], [260, 676], [540, 692], [820, 704], [1100, 690], [1380, 698], [1640, 684]], 780, "var(--c-far2)", { opacity: 0.82 })}
    <g>
      <rect x="470" y="440" width="64" height="262" fill="var(--c-brick)"/>
      <rect x="470" y="440" width="16" height="262" fill="var(--c-light)" opacity=".2"/>
      <rect x="522" y="440" width="12" height="262" fill="var(--c-dark)" opacity=".16"/>
      <path d="M470 520 H534 M470 600 H534 M470 660 H534" stroke="var(--c-trim)" stroke-width="4" opacity=".7"/>
      <g fill="var(--c-arch)" opacity=".8"><rect x="486" y="560" width="9" height="26" rx="4.5"/><rect x="501" y="560" width="9" height="26" rx="4.5"/><rect x="516" y="560" width="9" height="26" rx="4.5"/></g>
      <circle cx="502" cy="476" r="22" fill="var(--c-navy)"/>
      <circle cx="502" cy="476" r="22" fill="none" stroke="var(--c-gold)" stroke-width="4"/>
      <path d="M502 476 V460 M502 476 L514 483" stroke="var(--c-gold)" stroke-width="3.4" stroke-linecap="round"/>
      <g class="lights-layer"><circle cx="502" cy="476" r="19" fill="#ffe3a0"/><path d="M502 476 V460 M502 476 L514 483" stroke="var(--c-dark)" stroke-width="3.4" stroke-linecap="round"/></g>
      <rect x="466" y="388" width="72" height="24" fill="var(--c-brick2)"/>
      <g fill="var(--c-arch)"><rect x="475" y="392" width="8" height="16" rx="4"/><rect x="498" y="392" width="8" height="16" rx="4"/><rect x="521" y="392" width="8" height="16" rx="4"/></g>
      <rect x="462" y="428" width="80" height="16" fill="var(--c-trim)"/>
      <path d="M466 428 V410 H538 V428 Z" fill="var(--c-far2)"/>
      <path d="M462 390 H542 L534 374 H470 Z" fill="var(--c-trim)"/>
      <path d="M470 374 C470 344 486 330 502 322 C518 330 534 344 534 374 Z" fill="var(--c-navy)"/>
      <path d="M502 322 C486 330 470 344 470 374 H502 Z" fill="var(--c-light)" opacity=".14"/>
      <path d="M502 322 V280" stroke="var(--c-gold)" stroke-width="4"/>
      <path d="M502 292 L524 298 L502 306 Z M502 280 L482 286 L502 293 Z" fill="var(--c-gold)"/>
      <circle cx="502" cy="276" r="5.4" fill="var(--c-gold)"/>
      <g class="lights-layer" fill="#ffd98a"><rect x="486" y="562" width="9" height="22" rx="4.5"/><rect x="516" y="562" width="9" height="22" rx="4.5"/><rect x="475" y="394" width="8" height="12" rx="4"/><rect x="521" y="394" width="8" height="12" rx="4"/></g>
      <ellipse class="lamp-glow" cx="502" cy="470" rx="52" ry="44"/>
    </g>
  </g>
  <g id="l-city-far">
    <g opacity=".88">
      <rect x="-10" y="612" width="56" height="108" fill="var(--c-far2)"/><path d="M-10 612 L18 586 L46 612 Z" fill="var(--c-far)"/>
      <rect x="50" y="628" width="48" height="92" fill="var(--c-far)"/><path d="M50 628 L74 604 L98 628 Z" fill="var(--c-far2)"/>
      <rect x="102" y="606" width="52" height="114" fill="var(--c-far2)"/><path d="M102 606 L128 576 L154 606 Z" fill="var(--c-far)"/>
      <rect x="158" y="630" width="46" height="90" fill="var(--c-far)"/><path d="M158 630 L181 606 L204 630 Z" fill="var(--c-far2)"/>
      <rect x="208" y="616" width="52" height="104" fill="var(--c-far2)"/><path d="M208 616 L234 590 L260 616 Z" fill="var(--c-far)"/>
      <g fill="var(--c-far)" opacity=".9"><rect x="4" y="628" width="8" height="14"/><rect x="26" y="628" width="8" height="14"/><rect x="64" y="644" width="8" height="14"/><rect x="82" y="644" width="8" height="14"/><rect x="114" y="624" width="8" height="14"/><rect x="134" y="624" width="8" height="14"/><rect x="170" y="646" width="8" height="14"/><rect x="188" y="646" width="8" height="14"/><rect x="222" y="634" width="8" height="14"/><rect x="242" y="634" width="8" height="14"/></g>
    </g>
    ${row}
    ${flowers}
  </g>
  <g id="l-city-mid">
    <rect x="-40" y="746" width="1680" height="22" fill="var(--c-quay)"/>
    <path d="M-40 750 H1640" stroke="var(--c-light)" stroke-width="3" opacity=".3"/>
    ${roundTree(506, 766, 0.6)}
    ${roundTree(64, 768, 0.6)}
    ${roundTree(240, 770, 0.54)}
    ${lampPost(662, 764, 0.86, { side: 1 })}
    ${lampPost(1170, 764, 0.86, { side: -1 })}
    ${lampPost(1474, 764, 0.86, { side: 1 })}
    ${bike(600, 756)}
    ${bike(642, 754)}
    ${bike(1104, 754)}
    ${bike(1146, 756)}
    ${bike(1398, 754)}
    ${person(684, 770, 0.72)}
    ${person(718, 771, 0.6, "var(--c-accent)")}
    ${person(980, 770, 0.66, "var(--c-navy)")}
    ${person(1338, 770, 0.72)}
    ${person(1556, 770, 0.62, "var(--c-accent2)")}
    <g transform="translate(860 768)"><rect x="-24" y="-10" width="48" height="5" rx="2" fill="var(--c-brick2)"/><rect x="-20" y="-5" width="4" height="9" fill="var(--c-dark)"/><rect x="16" y="-5" width="4" height="9" fill="var(--c-dark)"/><path d="M-24 -10 V-19 H24 V-10 M-12 -19 V-10 M0 -19 V-10 M12 -19 V-10" fill="none" stroke="var(--c-brick2)" stroke-width="2.6"/></g>
    <g transform="translate(1230 766)"><rect x="-24" y="-14" width="48" height="14" rx="2" fill="var(--c-ochre)"/><circle cx="-12" cy="-17" r="6" fill="var(--c-accent)"/><circle cx="0" cy="-19" r="7" fill="var(--c-accent3)"/><circle cx="12" cy="-17" r="6" fill="var(--c-accent2)"/><rect x="-16" y="-26" width="4" height="10" fill="var(--c-dark)" opacity=".5"/><rect x="10" y="-24" width="4" height="8" fill="var(--c-dark)" opacity=".5"/></g>
  </g>
  <g id="l-city-near"></g>
  <g id="l-city-front">
    <defs>
      <linearGradient id="amsterdam-water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--c-water)"/><stop offset="1" stop-color="var(--c-water2)"/></linearGradient>
    </defs>
    <rect x="-40" y="768" width="1680" height="136" fill="url(#amsterdam-water)"/>
    <path d="M-40 772 H1640" stroke="var(--c-light)" stroke-width="3" opacity=".3"/>
    <g stroke="var(--c-light)" stroke-linecap="round" opacity=".25">
      <path d="M880 800 h56 M960 826 h74 M1180 806 h44 M1280 846 h64 M1420 820 h58 M1010 872 h60 M1340 880 h50" stroke-width="3"/>
    </g>
    <g opacity=".34">${refl}</g>
    <g stroke="var(--c-light)" stroke-linecap="round" opacity=".28"><path d="M620 836 h44 M760 862 h50 M1120 830 h48 M1260 878 h56 M1450 846 h46" stroke-width="3"/></g>
    <g>
      <ellipse cx="700" cy="834" rx="12" ry="4" fill="var(--c-water2)" opacity=".5"/>
      <path d="M690 830 C 694 822 706 820 712 826 C 708 822 714 818 720 822 C 718 828 712 834 702 834 Z" fill="var(--c-light)"/>
      <path d="M716 824 L724 820 L722 826 Z" fill="var(--c-accent)"/>
      <ellipse cx="748" cy="846" rx="9" ry="3" fill="var(--c-water2)" opacity=".5"/>
      <path d="M740 843 C 744 837 753 836 758 840 C 755 838 759 835 764 838 C 760 843 752 846 744 846 Z" fill="var(--c-light)" opacity=".9"/>
    </g>
    <g>
      <path d="M150 786 H540 V762 H150 Z" fill="var(--c-brick2)"/>
      <path d="M190 786 C 210 738 300 738 330 786 Z" fill="var(--c-water2)"/>
      <path d="M360 786 C 380 738 470 738 500 786 Z" fill="var(--c-water2)"/>
      <rect x="150" y="752" width="390" height="12" fill="var(--c-brick)"/>
      <path d="M150 736 H540" stroke="var(--c-dark)" stroke-width="4" opacity=".7"/>
      ${rail}
      ${bike(304, 736)}
      ${bike(388, 736)}
    </g>
    <g transform="translate(1046 840)">
      <g class="city-bob" style="--bob-dur:6.4s">
        <ellipse cx="0" cy="14" rx="88" ry="6" fill="var(--c-water2)" opacity=".45"/>
        <path d="M-86 0 C-72 14 -40 18 0 18 C40 18 72 14 86 0 Z" fill="var(--c-dark)"/>
        <path d="M-86 0 H86 L80 -7 H-80 Z" fill="var(--c-brick2)"/>
        <rect x="-42" y="-28" width="80" height="23" rx="3" fill="var(--c-cream)"/>
        <g class="win-glass"><rect x="-36" y="-23" width="16" height="13" rx="2"/><rect x="-16" y="-23" width="16" height="13" rx="2"/><rect x="4" y="-23" width="16" height="13" rx="2"/><rect x="24" y="-23" width="10" height="13" rx="2"/></g>
        <g class="win-lit"><rect x="-36" y="-23" width="16" height="13" rx="2"/><rect x="-16" y="-23" width="16" height="13" rx="2"/><rect x="4" y="-23" width="16" height="13" rx="2"/></g>
        <rect x="40" y="-40" width="5" height="14" fill="var(--c-dark)"/>
        <circle cx="54" cy="-6" r="4" class="lamp"/>
      </g>
    </g>
    <g transform="translate(716 876) scale(.5)">
      <g class="city-bob" style="--bob-dur:6.8s">
        <path d="M-70 -2 C-52 12 42 12 70 -4 L62 4 C40 14 -48 14 -66 4 Z" fill="var(--c-dark)"/>
        <rect x="-24" y="-20" width="46" height="18" rx="3" fill="var(--c-cream)"/>
        <rect class="win-lit" x="-18" y="-16" width="12" height="10" rx="2"/><rect class="win-lit" x="-2" y="-16" width="12" height="10" rx="2"/>
        <path d="M26 -22 V-44" stroke="var(--c-dark)" stroke-width="3"/><path d="M28 -44 L50 -38 L28 -32 Z" fill="var(--c-accent)"/>
      </g>
    </g>
    <ellipse id="l-lake-reflection" cx="0" cy="840" rx="68" ry="106" fill="url(#l-glow-reflection)"/>
  </g>`;
}

function brusselsArt() {
  const random = rng(1695);
  const guildFills = ["var(--c-stone)", "var(--c-brick)", "var(--c-gold2)", "var(--c-stone2)", "var(--c-brick2)"];
  let guilds = "";
  for (const [start, end] of [[552, 704], [1096, 1300]]) {
    let gx = start;
    let gi = 0;
    while (gx < end) {
      const gw = Math.min(44 + random() * 14, end - gx);
      const gh = 108 + random() * 46;
      const top = 744 - gh;
      const fill = guildFills[(gi + Math.floor(start / 50)) % guildFills.length];
      guilds += `<rect x="${n(gx)}" y="${n(top)}" width="${n(gw)}" height="${n(gh)}" fill="${fill}"/>`;
      guilds += `<rect x="${n(gx + gw * 0.82)}" y="${n(top)}" width="${n(gw * 0.18)}" height="${n(gh)}" fill="var(--c-dark)" opacity=".14"/>`;
      guilds += `<path d="M${n(gx - 2)} ${n(top + 1)} C${n(gx - 2)} ${n(top - 20)} ${n(gx + gw * 0.22)} ${n(top - 22)} ${n(gx + gw * 0.28)} ${n(top - 38)} H${n(gx + gw * 0.72)} C${n(gx + gw * 0.78)} ${n(top - 22)} ${n(gx + gw + 2)} ${n(top - 20)} ${n(gx + gw + 2)} ${n(top + 1)} Z" fill="${fill}"/>`;
      guilds += `<path d="M${n(gx + 2)} ${n(top - 2)} C${n(gx + 2)} ${n(top - 20)} ${n(gx + gw * 0.24)} ${n(top - 23)} ${n(gx + gw * 0.3)} ${n(top - 38)} H${n(gx + gw * 0.7)} C${n(gx + gw * 0.76)} ${n(top - 23)} ${n(gx + gw - 2)} ${n(top - 20)} ${n(gx + gw - 2)} ${n(top - 2)}" fill="none" stroke="var(--c-gold)" stroke-width="2.6" opacity=".85"/>`;
      guilds += `<path d="M${n(gx + gw / 2)} ${n(top - 38)} V${n(top - 54)}" stroke="var(--c-gold)" stroke-width="2.6"/><circle cx="${n(gx + gw / 2)}" cy="${n(top - 56)}" r="4" fill="var(--c-gold)"/>`;
      if (gi % 3 === 1) guilds += `<path d="M${n(gx + gw / 2)} ${n(top - 58)} V${n(top - 88)}" stroke="var(--c-dark)" stroke-width="2.4"/><path d="M${n(gx + gw / 2)} ${n(top - 88)} L${n(gx + gw / 2 + 24)} ${n(top - 81)} L${n(gx + gw / 2)} ${n(top - 72)} Z" fill="var(--c-brick)"/><path d="M${n(gx + gw / 2)} ${n(top - 80)} L${n(gx + gw / 2 + 20)} ${n(top - 77)}" stroke="var(--c-gold)" stroke-width="2.4"/>`;
      guilds += `<g fill="var(--c-gold)" opacity=".8"><circle cx="${n(gx + gw * 0.3)}" cy="${n(top + gh * 0.14)}" r="3.4"/><circle cx="${n(gx + gw * 0.5)}" cy="${n(top + gh * 0.11)}" r="3.8"/><circle cx="${n(gx + gw * 0.7)}" cy="${n(top + gh * 0.14)}" r="3.4"/></g>`;
      guilds += facade(gx + 3, top + 6, gw - 6, gh - 28, { cols: 3, rows: Math.max(3, Math.floor(gh / 32)), mx: 5, my: 5, gx: 4, gy: 6, lit: 0.56, seed: 800 + gi * 11 + Math.floor(start) });
      guilds += `<path d="M${n(gx + 3)} ${n(top + gh * 0.52)} H${n(gx + gw - 3)}" stroke="var(--c-gold)" stroke-width="2.4" opacity=".7"/>`;
      guilds += `<path d="M${n(gx + 3)} ${n(top + gh * 0.3)} H${n(gx + gw - 3)}" stroke="var(--c-dark)" stroke-width="1.6" opacity=".25"/>`;
      guilds += `<rect x="${n(gx + gw * 0.3)}" y="722" width="${n(gw * 0.4)}" height="22" rx="3" fill="var(--c-dark)" opacity=".75"/>`;
      guilds += `<path class="win-lit" d="M${n(gx + gw * 0.32)} 740 V728 Q${n(gx + gw * 0.5)} 720 ${n(gx + gw * 0.68)} 728 V740 Z"/>`;
      const awnFill = gi % 3 === 0 ? "var(--c-brick)" : gi % 3 === 1 ? "var(--c-accent3)" : "var(--c-gold2)";
      guilds += `<path d="M${n(gx + 2)} 720 H${n(gx + gw - 2)} L${n(gx + gw - 8)} 708 H${n(gx + 8)} Z" fill="${awnFill}"/>`;
      guilds += `<path d="M${n(gx + 2)} 720 H${n(gx + gw - 2)}" stroke="var(--c-light)" stroke-width="1.8" opacity=".5"/><path d="M${n(gx + gw * 0.3)} 720 L${n(gx + gw * 0.36)} 708 M${n(gx + gw * 0.7)} 720 L${n(gx + gw * 0.64)} 708" stroke="var(--c-light)" stroke-width="1.6" opacity=".4"/>`;
      guilds += `<g fill="var(--c-gold)"><rect x="${n(gx + gw * 0.44)}" y="${n(top + 14)}" width="5" height="6" rx="2.5"/><path d="M${n(gx + gw * 0.38)} ${n(top + 30)} q ${n(gw * 0.12)} -12 ${n(gw * 0.24)} 0 Z"/></g>`;
      guilds += `<g fill="var(--c-brick)"><circle cx="${n(gx + gw * 0.2)}" cy="${n(top + gh * 0.44)}" r="2.6"/><circle cx="${n(gx + gw * 0.28)}" cy="${n(top + gh * 0.44)}" r="2.6"/><circle cx="${n(gx + gw * 0.72)}" cy="${n(top + gh * 0.44)}" r="2.6"/><circle cx="${n(gx + gw * 0.8)}" cy="${n(top + gh * 0.44)}" r="2.6"/></g>`;
      if (gi % 2 === 0) guilds += `<path d="M${n(gx + gw - 2)} ${n(top + 44)} h12" stroke="var(--c-dark)" stroke-width="2"/><path d="M${n(gx + gw + 2)} ${n(top + 44)} h10 v13 h-10 Z" fill="var(--c-gold)"/><circle cx="${n(gx + gw + 7)}" cy="${n(top + 50.5)}" r="2.4" fill="var(--c-brick)"/>`;
      gx += gw + 1;
      gi += 1;
    }
  }
  let hallWindows = "";
  for (let i = 0; i < 8; i += 1) {
    const wx = 724 + i * 45;
    hallWindows += `<path d="M${wx} 720 V678 Q${wx + 8} 660 ${wx + 16} 678 V720 Z"/>`;
  }
  let dormers = "";
  for (let i = 0; i < 5; i += 1) {
    const dx = 744 + i * 68;
    dormers += `<path d="M${dx} 632 V614 L${dx + 14} 600 L${dx + 28} 614 V632 Z" fill="var(--c-stone)"/><rect class="win-lit" x="${dx + 8}" y="611" width="12" height="15" rx="2"/>`;
  }
  let arches = "";
  for (let i = 0; i < 9; i += 1) {
    const ax = 716 + i * 42;
    arches += `<path d="M${ax} 742 V716 Q${ax + 14} 696 ${ax + 28} 716 V742 Z"/>`;
  }
  const nodes = [[-64, -46, 21], [64, -46, 21], [-84, 0, 23], [84, 0, 23], [-64, 46, 21], [64, 46, 21], [0, -92, 22], [0, 92, 21]];
  const acx = 1396;
  const acy = 592;
  let tubes = "";
  let spheres = "";
  const atomSphere = (sx, sy, r) => `<circle cx="${n(sx + r * 0.08)}" cy="${n(sy + r * 0.11)}" r="${r}" fill="var(--c-steel2)"/><circle cx="${n(sx)}" cy="${n(sy)}" r="${n(r - 1.4)}" fill="var(--c-steel)"/><path d="M${n(sx - r * 0.84)} ${n(sy - r * 0.2)} A${n(r - 1.4)} ${n(r - 1.4)} 0 0 0 ${n(sx + r * 0.36)} ${n(sy + r * 0.78)}" fill="none" stroke="var(--c-dark)" stroke-width="${n(Math.max(1.6, r * 0.1))}" opacity=".26"/><path d="M${n(sx - r)} ${n(sy)} H${n(sx + r)} M${n(sx - r * 0.5)} ${n(sy - r * 0.86)} H${n(sx + r * 0.5)}" stroke="var(--c-steel2)" stroke-width="1.3" opacity=".55"/><circle cx="${n(sx - r * 0.32)}" cy="${n(sy - r * 0.36)}" r="${n(r * 0.46)}" fill="var(--c-light)" opacity=".95"/><circle cx="${n(sx - r * 0.44)}" cy="${n(sy - r * 0.48)}" r="${n(r * 0.18)}" fill="var(--c-light)"/><circle class="lamp" cx="${n(sx)}" cy="${n(sy)}" r="4"/>`;
  for (const [ox, oy, r] of nodes) {
    tubes += `<path d="M${acx} ${acy} L${acx + ox} ${acy + oy}" stroke="var(--c-steel2)" stroke-width="12" stroke-linecap="round"/>`;
    tubes += `<path d="M${acx - 2} ${acy - 2.4} L${acx + ox - 2} ${acy + oy - 2.4}" stroke="var(--c-light)" stroke-width="3.4" stroke-linecap="round" opacity=".8"/>`;
    spheres += atomSphere(acx + ox, acy + oy, r);
  }
  spheres += atomSphere(acx, acy, 27);
  let leftTown = "";
  const townRandom = rng(424);
  let lx = -34;
  let li = 0;
  while (lx < 540) {
    const tw = 42 + townRandom() * 34;
    const th = 90 + townRandom() * 78;
    const tTop = 744 - th;
    const tFill = li % 2 === 0 ? "var(--c-far)" : "var(--c-far2)";
    leftTown += `<rect x="${n(lx)}" y="${n(tTop)}" width="${n(tw)}" height="${n(th)}" fill="${tFill}"/>`;
    leftTown += `<rect x="${n(lx)}" y="${n(tTop)}" width="${n(tw)}" height="3" fill="var(--c-light)" opacity=".22"/>`;
    leftTown += `<path d="M${n(lx - 2)} ${n(tTop + 2)} L${n(lx + tw / 2)} ${n(tTop - 24)} L${n(lx + tw + 2)} ${n(tTop + 2)} Z" fill="var(--c-roof)" opacity=".85"/>`;
    leftTown += `<rect x="${n(lx + tw * 0.22)}" y="${n(tTop - 30)}" width="7" height="18" fill="${tFill}"/><path d="M${n(lx + tw * 0.22 - 3)} ${n(tTop - 30)} L${n(lx + tw * 0.22 + 3.5)} ${n(tTop - 40)} L${n(lx + tw * 0.22 + 10)} ${n(tTop - 30)} Z" fill="var(--c-roof)" opacity=".85"/>`;
    leftTown += facade(lx + 4, tTop + 8, tw - 8, th - 16, { cols: Math.max(2, Math.floor((tw - 8) / 15)), rows: Math.max(2, Math.floor((th - 16) / 22)), mx: 2, my: 2, gx: 3, gy: 5, lit: 0.45, seed: 610 + li * 7 });
    lx += tw + 2;
    li += 1;
  }
  const gentle = (px, py, s, coat, hat) => `<g transform="translate(${px} ${py}) scale(${s})"><ellipse cx="0" cy="1" rx="13" ry="3.4" fill="var(--c-dark)" opacity=".25"/><path d="M-8 -22 C-10 -12 -11 -4 -10 0 H10 C11 -6 9 -14 7 -22 Z" fill="${coat}"/><path d="M-6 -26 H6 L4 -44 H-4 Z" fill="${hat}"/><circle cx="0" cy="-30" r="5.4" fill="var(--c-dark)"/><path d="M-11 -27 H11" stroke="${hat}" stroke-width="3" stroke-linecap="round"/></g>`;
  const lady = (px, py, s, dress, hat) => `<g transform="translate(${px} ${py}) scale(${s})"><ellipse cx="0" cy="1" rx="14" ry="3.6" fill="var(--c-dark)" opacity=".25"/><path d="M-6 -24 C-10 -14 -16 -4 -18 0 H18 C14 -6 9 -16 5 -24 Z" fill="${dress}"/><path d="M-5 -24 H5 L3 -42 H-3 Z" fill="${dress}"/><circle cx="0" cy="-29" r="5.2" fill="var(--c-light)"/><path d="M-10 -33 Q 0 -42 10 -33 Z" fill="${hat}"/></g>`;
  let folk = "";
  folk += gentle(1010, 886, 1.02, "var(--c-brick)", "var(--c-dark)");
  folk += lady(1046, 884, 0.96, "var(--c-accent3)", "var(--c-light)");
  folk += gentle(612, 862, 0.85, "var(--c-brick2)", "var(--c-dark)");
  folk += lady(646, 864, 0.82, "var(--c-brick)", "var(--c-stone)");
  folk += gentle(1168, 878, 1.05, "var(--c-accent3)", "var(--c-dark)");
  folk += lady(1206, 882, 0.9, "var(--c-gold2)", "var(--c-light)");
  folk += `<g transform="translate(430 878)"><rect x="-30" y="-16" width="60" height="14" rx="3" fill="var(--c-brick)"/><rect x="-34" y="-20" width="68" height="5" rx="2" fill="var(--c-gold2)"/><circle cx="-34" cy="6" r="11" fill="var(--c-dark)"/><circle cx="-34" cy="6" r="4.6" fill="var(--c-stone2)"/><circle cx="32" cy="6" r="11" fill="var(--c-dark)"/><circle cx="32" cy="6" r="4.6" fill="var(--c-stone2)"/><path d="M-30 -20 L-24 -40 H18 L24 -20 Z" fill="var(--c-brick2)"/><path d="M-18 -20 L-16 -40 M0 -20 L0 -40 M18 -20 L16 -40" stroke="var(--c-gold2)" stroke-width="2.4"/><circle cx="-12" cy="-30" r="5" fill="var(--c-gold)"/><circle cx="2" cy="-31" r="5.4" fill="var(--c-gold)"/><circle cx="15" cy="-29" r="4.6" fill="var(--c-gold)"/><ellipse class="lamp-glow" cx="0" cy="-30" rx="38" ry="26"/></g>`;
  folk += `<g transform="translate(1302 880)"><ellipse cx="0" cy="8" rx="13" ry="3.4" fill="var(--c-dark)" opacity=".25"/><path d="M-14 0 Q -10 -12 2 -10 L12 -13 L10 -5 Q 4 4 -6 6 L-8 12 H-12 L-11 4 Z" fill="var(--c-brick2)"/><circle cx="11" cy="-10" r="4.4" fill="var(--c-brick2)"/><path d="M8 -14 l-2 -6 l6 5 Z" fill="var(--c-brick2)"/><path d="M-13 -2 q -10 -2 -8 -12" fill="none" stroke="var(--c-brick2)" stroke-width="3" stroke-linecap="round"/></g>`;
  folk += `<g fill="var(--c-dark)" opacity=".8"><ellipse cx="980" cy="878" rx="5" ry="3"/><circle cx="985" cy="874" r="2.4"/><ellipse cx="956" cy="884" rx="4.4" ry="2.8"/><circle cx="961" cy="880" r="2.2"/><ellipse cx="1408" cy="892" rx="5" ry="3"/><circle cx="1413" cy="888" r="2.4"/><ellipse cx="852" cy="890" rx="4.4" ry="2.8"/><circle cx="857" cy="886" r="2.2"/></g>`;
  let carpet = "";
  const cFills = ["var(--c-gold)", "var(--c-stone)", "var(--c-accent3)", "var(--c-brick2)"];
  for (let row = 0; row < 2; row += 1) {
    for (let c = 0; c < 13; c += 1) {
      carpet += `<circle cx="${754 + c * 21 + (row ? 10 : 0)}" cy="${845 + row * 13}" r="5.2" fill="${cFills[(c + row) % 4]}"/>`;
    }
  }
  return `
  <g id="l-city-back">
    ${ridge([[-40, 648], [220, 620], [460, 638], [700, 662], [960, 668], [1220, 650], [1460, 634], [1640, 648]], 780, "var(--c-far)")}
    ${ridge([[-40, 698], [270, 674], [540, 690], [820, 702], [1100, 688], [1380, 696], [1640, 682]], 780, "var(--c-far2)", { opacity: 0.82 })}
  </g>
  <g id="l-city-far">
    ${leftTown}
    <g>
      <path d="M${acx - 72} 752 L${acx - 56} ${acy + 40} M${acx + 72} 752 L${acx + 56} ${acy + 40}" stroke="var(--c-steel2)" stroke-width="13" stroke-linecap="round"/>
      ${tubes}
      ${spheres}
    </g>
    ${guilds}
    <g>
      <rect x="704" y="648" width="392" height="96" fill="var(--c-stone2)"/>
      <rect x="704" y="636" width="392" height="16" fill="var(--c-stone)"/>
      <path d="M704 636 L736 598 H1064 L1096 636 Z" fill="var(--c-roof)"/>
      ${dormers}
      <g fill="var(--c-glass)">${hallWindows}</g>
      <g class="lights-layer" fill="#ffd98a">${hallWindows}</g>
      <g fill="var(--c-arch)">${arches}</g>
      <g class="lights-layer" fill="#ffd98a" opacity=".8">${arches}</g>
      <g fill="var(--c-stone)"><rect x="708" y="648" width="8" height="96"/><rect x="1084" y="648" width="8" height="96"/><rect x="852" y="648" width="6" height="96"/><rect x="942" y="648" width="6" height="96"/></g>
      <rect x="874" y="430" width="52" height="314" fill="var(--c-stone)"/>
      <rect x="874" y="430" width="14" height="314" fill="var(--c-light)" opacity=".25"/>
      <rect x="914" y="430" width="12" height="314" fill="var(--c-dark)" opacity=".14"/>
      <rect x="866" y="424" width="68" height="12" fill="var(--c-stone2)"/>
      <path d="M870 424 V398 Q870 384 880 382 H920 Q930 384 930 398 V424 Z" fill="var(--c-stone)"/>
      <circle cx="900" cy="404" r="12" fill="var(--c-clock)"/>
      <circle cx="900" cy="404" r="12" fill="none" stroke="var(--c-gold)" stroke-width="2.6"/>
      <path d="M900 404 V396 M900 404 L906 407" stroke="var(--c-dark)" stroke-width="2.2" stroke-linecap="round"/>
      <g class="lights-layer"><circle cx="900" cy="404" r="12" fill="var(--c-clock)"/><path d="M900 404 V396 M900 404 L906 407" stroke="var(--c-dark)" stroke-width="2.2" stroke-linecap="round"/></g>
      <rect x="866" y="376" width="68" height="10" fill="var(--c-stone2)"/>
      <g fill="var(--c-stone2)"><path d="M864 376 L870 352 L876 376 Z M878 376 L884 346 L890 376 Z M910 376 L916 346 L922 376 Z M924 376 L930 352 L936 376 Z"/><rect x="884" y="444" width="32" height="58" rx="4" fill="var(--c-arch)" opacity=".7"/><rect x="866" y="466" width="68" height="6" fill="var(--c-stone2)" opacity=".55"/></g>
      <g class="lights-layer" fill="var(--c-clock)"><rect x="888" y="450" width="10" height="48" rx="5"/><rect x="902" y="450" width="10" height="48" rx="5"/></g>
      <rect x="878" y="340" width="44" height="36" fill="var(--c-stone)"/>
      <path d="M878 342 V352 M886 342 V352 M896 342 V352 M906 342 V352 M914 342 V352" stroke="var(--c-stone2)" stroke-width="3" opacity=".7"/>
      <path d="M872 342 L880 300 L900 250 L920 300 L928 342 Z" fill="var(--c-stone2)"/>
      <path d="M900 250 V226" stroke="var(--c-stone2)" stroke-width="3"/>
      <circle cx="900" cy="218" r="9" fill="var(--c-gold)"/>
      <path d="M890 226 L900 208 L910 226 Z" fill="var(--c-gold)"/>
      <path d="M868 342 L862 300 L876 334 Z M932 342 L938 300 L924 334 Z" fill="var(--c-stone2)"/>
    </g>
  </g>
  <g id="l-city-mid">
    ${roundTree(508, 766, 0.58)}
    ${roundTree(1532, 768, 0.62)}
    ${lampPost(668, 760, 0.86, { side: 1 })}
    ${lampPost(1150, 760, 0.86, { side: -1 })}
  </g>
  <g id="l-city-near"></g>
  <g id="l-city-front">
    <rect x="-40" y="754" width="1680" height="150" fill="var(--c-ground)"/>
    <rect x="-40" y="812" width="1680" height="92" fill="var(--c-ground2)" opacity=".55"/>
    <path d="M-40 760 H1640" stroke="var(--c-light)" stroke-width="4" opacity=".3"/>
    <g stroke="var(--c-ground2)" stroke-width="2" opacity=".3"><path d="M-40 806 H1640 M-40 846 H1640 M-40 886 H1640 M160 760 L100 900 M400 760 L372 900 M640 760 L630 900 M880 760 L890 900 M1120 760 L1150 900 M1360 760 L1410 900 M1600 760 L1650 900"/></g>
    ${puddles([[770, 856, 44, 7], [1006, 876, 64, 9], [1180, 848, 38, 6], [900, 888, 48, 8]])}
    <g fill="none" stroke="var(--c-ground2)" stroke-width="2.2" opacity=".3">
      <path d="M140 892 Q 220 852 300 892 M320 892 Q 400 852 480 892 M500 892 Q 580 852 660 892 M680 892 Q 760 852 840 892 M860 892 Q 940 852 1020 892 M1040 892 Q 1120 852 1200 892 M1220 892 Q 1300 852 1380 892 M1400 892 Q 1480 852 1560 892"/>
    </g>
    <g>
      <ellipse cx="884" cy="876" rx="150" ry="8" fill="var(--c-dark)" opacity=".14"/>
      <rect x="742" y="834" width="286" height="36" rx="5" fill="var(--c-brick)"/>
      <rect x="742" y="834" width="286" height="4" rx="2" fill="var(--c-gold)" opacity=".8"/>
      <rect x="742" y="866" width="286" height="4" rx="2" fill="var(--c-gold)" opacity=".8"/>
      ${carpet}
    </g>
    <g fill="var(--c-brick)"><rect x="340" y="774" width="66" height="26" rx="3"/><rect x="334" y="768" width="78" height="8" rx="3" fill="var(--c-gold2)"/><g fill="var(--c-accent3)"><circle cx="352" cy="768" r="8"/><circle cx="372" cy="764" r="9"/><circle cx="394" cy="768" r="8"/></g><g fill="var(--c-brick2)"><circle cx="362" cy="760" r="5"/><circle cx="384" cy="758" r="5"/></g></g>
    ${lampPost(706, 844, 1.08, { side: 1 })}
    ${lampPost(1262, 842, 1.08, { side: -1 })}
    ${person(900, 848, 0.92)}
    ${person(940, 852, 0.78)}
    ${person(1082, 834, 0.84)}
    ${person(1180, 846, 0.86)}
    ${person(676, 850, 0.74)}
    ${person(560, 872, 0.9)}
    ${person(760, 894, 0.84, "var(--c-brick)")}
    ${person(798, 896, 0.7, "var(--c-accent3)")}
    ${person(1236, 892, 0.82)}
    ${person(1272, 894, 0.68, "var(--c-brick2)")}
    ${folk}
  </g>`;
}

function viennaArt() {
  const random = rng(1869);
  let roofTiles = "";
  for (let row = 0; row < 4; row += 1) {
    const ty = 498 + row * 23;
    const x0 = 726 - row * 5;
    const x1 = 994 + row * 5;
    let ti = 0;
    for (let tx = x0; tx <= x1; tx += 22) {
      const fill = ["var(--c-tileA)", "var(--c-tileB)", "var(--c-tileC)"][(ti + row) % 3];
      roofTiles += `<path d="M${tx - 9} ${ty} L${tx} ${ty - 10} L${tx + 9} ${ty} L${tx} ${ty + 10} Z" fill="${fill}" opacity=".9"/>`;
      ti += 1;
    }
  }
  let lancets = "";
  const lancetX = [724, 760, 800, 836, 874, 914, 950, 984];
  for (const wx of lancetX) lancets += `<path d="M${wx} 698 V624 Q${wx + 10} 606 ${wx + 20} 624 V698 Z"/>`;
  let lancetBars = "";
  for (const wx of lancetX) lancetBars += `<path d="M${wx + 10} 698 V616 M${wx} 664 H${wx + 20} M${wx + 2} 636 Q${wx + 10} 616 ${wx + 18} 636 M${wx + 4} 678 Q${wx + 10} 660 ${wx + 16} 678" fill="none"/>`;
  let spireLattice = "";
  for (let i = 0; i < 5; i += 1) {
    const y1 = 372 - i * 34;
    const y2 = y1 - 34;
    const w1 = 18 - i * 3.2;
    const w2 = 18 - (i + 1) * 3.2;
    spireLattice += `<path d="M${n(1047 - w1)} ${y1} L${n(1047 + w2)} ${y2} M${n(1047 + w1)} ${y1} L${n(1047 - w2)} ${y2} M${n(1047 - w2)} ${y2} H${n(1047 + w2)}"/>`;
  }
  let wheelSpokes = "";
  let gondolas = "";
  for (let i = 0; i < 16; i += 1) {
    const a = (i / 16) * Math.PI * 2;
    wheelSpokes += `M1290 486 L${n(1290 + Math.cos(a) * 92)} ${n(486 + Math.sin(a) * 92)} `;
  }
  for (let i = 0; i < 12; i += 1) {
    const a = (i / 12) * Math.PI * 2;
    const gx = 1290 + Math.cos(a) * 96;
    const gy = 486 + Math.sin(a) * 96;
    gondolas += `<g transform="translate(${n(gx)} ${n(gy)})\"><rect x="-10" y="-2" width="20" height="15" rx="4" fill="var(--c-accent)"/><rect x="-10" y="9" width="20" height="4" rx="2" fill="var(--c-dark)" opacity=".5"/><rect x="-7" y="1" width="14" height="9" rx="1.6" class="${i % 2 === 0 ? "win-lit" : "win-glass"}"/></g>`;
  }
  const building = (x, top, w, base, fill, o = {}) => {
    const h = base - top;
    const roof = o.roof ?? "var(--c-roof)";
    let out = `<rect x="${n(x)}" y="${n(top)}" width="${n(w)}" height="${n(h)}" fill="${fill}"/>`;
    out += `<rect x="${n(x + w * 0.82)}" y="${n(top)}" width="${n(w * 0.18)}" height="${n(h)}" fill="var(--c-dark)" opacity=".13"/>`;
    out += `<rect x="${n(x + 2)}" y="${n(top)}" width="${n(w * 0.1)}" height="${n(h)}" fill="var(--c-light)" opacity=".3"/>`;
    if (o.dome) {
      out += `<rect x="${n(x + w * 0.28)}" y="${n(top - 26)}" width="${n(w * 0.44)}" height="28" fill="${fill}"/><path d="M${n(x + w * 0.26)} ${n(top - 24)} C${n(x + w * 0.28)} ${n(top - 52)} ${n(x + w * 0.42)} ${n(top - 60)} ${n(x + w * 0.5)} ${n(top - 62)} C${n(x + w * 0.58)} ${n(top - 60)} ${n(x + w * 0.72)} ${n(top - 52)} ${n(x + w * 0.74)} ${n(top - 24)} Z" fill="var(--c-copper)"/><rect x="${n(x + w * 0.5 - 2)}" y="${n(top - 76)}" width="4" height="16" fill="var(--c-accent2)"/><circle cx="${n(x + w * 0.5)}" cy="${n(top - 78)}" r="4" fill="var(--c-accent2)"/>`;
      out += `<rect x="${n(x - 2)}" y="${n(top - 4)}" width="${n(w + 4)}" height="6" fill="var(--c-stone2)"/>`;
    } else {
      out += `<path d="M${n(x - 3)} ${n(top + 1)} L${n(x + 6)} ${n(top - 17)} H${n(x + w - 6)} L${n(x + w + 3)} ${n(top + 1)} Z" fill="${roof}"/>`;
      out += `<rect x="${n(x + 6)}" y="${n(top - 21)}" width="${n(w - 12)}" height="4" fill="var(--c-light)" opacity=".32"/>`;
      const dCount = Math.max(1, Math.floor(w / 40));
      for (let d = 0; d < dCount; d += 1) {
        const dx = x + 10 + (d * (w - 32)) / dCount;
        out += `<rect x="${n(dx)}" y="${n(top - 14)}" width="12" height="13" rx="1.5" fill="${roof}"/><rect class="win-glass" x="${n(dx + 2)}" y="${n(top - 11)}" width="4" height="8"/><rect class="win-lit" x="${n(dx + 2)}" y="${n(top - 11)}" width="4" height="8"/>`;
      }
      out += `<rect x="${n(x + w * 0.24)}" y="${n(top - 32)}" width="10" height="15" fill="var(--c-brick)"/><rect x="${n(x + w * 0.24 - 2)}" y="${n(top - 34)}" width="14" height="3" fill="var(--c-dark)" opacity=".5"/>`;
    }
    const areaH = h - 34;
    out += facade(x + 4, top + 8, w - 8, areaH, { cols: Math.max(2, Math.round(w / 21)), rows: Math.max(2, Math.round(areaH / 28)), mx: 5, my: 5, gx: 6, gy: 8, lit: o.lit ?? 0.46, seed: o.seed ?? 1 });
    out += `<rect x="${n(x)}" y="${n(base - 26)}" width="${n(w)}" height="26" fill="var(--c-stone2)"/>`;
    out += `<rect x="${n(x)}" y="${n(base - 26)}" width="${n(w)}" height="3" fill="var(--c-light)" opacity=".5"/>`;
    const shops = Math.max(1, Math.floor(w / 40));
    for (let s = 0; s < shops; s += 1) {
      const sx = x + 4 + (s * (w - 8)) / shops;
      const sw = (w - 8) / shops - 4;
      out += `<rect x="${n(sx)}" y="${n(base - 21)}" width="${n(sw)}" height="17" rx="1" fill="var(--c-dark)" opacity=".72"/>`;
      out += `<rect class="win-lit" x="${n(sx + 1.5)}" y="${n(base - 19.5)}" width="${n(sw - 3)}" height="14" rx="1"/>`;
      if ((s + (o.seed ?? 0)) % 3 === 0) out += `<path d="M${n(sx - 1)} ${n(base - 21)} H${n(sx + sw + 1)} L${n(sx + sw + 3)} ${n(base - 30)} H${n(sx + 1)} Z" fill="${o.awn ?? "var(--c-awning)"}"/>`;
    }
    return out;
  };
  let rightRow = "";
  const fills = ["var(--c-mid)", "var(--c-mid2)", "var(--c-stone)", "var(--c-far2)", "var(--c-cream)"];
  let bx = 1082;
  let bi = 0;
  while (bx < 1636) {
    const bw = 62 + random() * 42;
    const bh = 118 + random() * 84;
    rightRow += building(bx, 750 - bh, bw - 2, 750, fills[bi % fills.length], { seed: 900 + bi, roof: bi % 2 === 0 ? "var(--c-roof)" : "var(--c-roofWarm)", dome: bi % 4 === 1, awn: bi % 2 === 0 ? "var(--c-awning)" : "var(--c-accent)" });
    bx += bw;
    bi += 1;
  }
  let operaArches = "";
  for (let i = 0; i < 5; i += 1) {
    const ax = 140 + i * 46;
    operaArches += `<path d="M${ax} 748 V700 Q${ax + 18} 676 ${ax + 36} 700 V748 Z"/>`;
  }
  let operaLoggia = "";
  for (let i = 0; i < 7; i += 1) {
    const lx = 122 + i * 36;
    operaLoggia += `<path class="win-glass" d="M${lx} 664 V626 Q${lx + 12} 606 ${lx + 24} 626 V664 Z"/><path class="win-lit" d="M${lx} 664 V626 Q${lx + 12} 606 ${lx + 24} 626 V664 Z"/>`;
  }
  let operaRoofRibs = "";
  for (let i = 0; i < 6; i += 1) operaRoofRibs += `<path d="M${106 + i * 38} 546 Q${128 + i * 38} 508 ${150 + i * 38} 546" fill="none"/>`;
  const parasol = (px, py, s) => `<g transform="translate(${px} ${py}) scale(${s})"><rect x="-1.5" y="-52" width="3" height="52" fill="var(--c-stone2)"/><path d="M-36 -50 Q 0 -72 36 -50 Q 18 -44 0 -50 Q -18 -44 -36 -50 Z" fill="var(--c-accent)"/><path d="M-36 -50 Q -18 -70 0 -68 Q 18 -70 36 -50" fill="none" stroke="var(--c-light)" stroke-width="5" opacity=".85"/><circle class="lamp" cx="0" cy="-43" r="3"/><ellipse class="lamp-glow" cx="0" cy="-44" rx="28" ry="18"/></g>`;
  const table = (tx, ty, s) => `<g transform="translate(${tx} ${ty}) scale(${s})"><ellipse cx="0" cy="1" rx="14" ry="3" fill="var(--c-dark)" opacity=".2"/><rect x="-2" y="-13" width="4" height="13" fill="var(--c-dark)"/><ellipse cx="0" cy="-14" rx="14" ry="4.2" fill="var(--c-light)"/><ellipse cx="0" cy="-15.4" rx="13" ry="3.6" fill="var(--c-accent2)"/><path d="M-21 -3 L-18 -10 H-9 L-6 -3 M-7 -11 V-2 M-18.5 -11 V-2" stroke="var(--c-dark)" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M21 -3 L18 -10 H9 L6 -3 M7 -11 V-2 M18.5 -11 V-2" stroke="var(--c-dark)" stroke-width="2" fill="none" stroke-linecap="round"/></g>`;
  let cobbles = "";
  for (let i = 0; i < 46; i += 1) {
    cobbles += `<ellipse cx="${n(-20 + random() * 1680)}" cy="${n(806 + random() * 86)}" rx="${n(9 + random() * 12)}" ry="${n(2 + random() * 2)}" fill="var(--c-ground2)" opacity=".45"/>`;
  }
  return `
  <g id="l-city-back">
    ${ridge([[-40, 640], [220, 612], [470, 630], [720, 654], [980, 662], [1240, 644], [1470, 626], [1640, 640]], 776, "var(--c-far)")}
    ${ridge([[-40, 694], [270, 668], [540, 686], [820, 698], [1100, 682], [1380, 692], [1640, 676]], 776, "var(--c-far2)", { opacity: 0.82 })}
    <g fill="var(--c-far2)" opacity=".7">
      <rect x="48" y="612" width="46" height="130"/><rect x="100" y="588" width="34" height="150"/><rect x="420" y="604" width="44" height="130"/>
      <rect x="1460" y="600" width="40" height="140"/><rect x="1544" y="620" width="44" height="120"/>
    </g>
  </g>
  <g id="l-city-far">
    <g>
      <ellipse class="lamp-glow" cx="230" cy="620" rx="190" ry="140"/>
      <rect x="62" y="610" width="38" height="140" fill="var(--c-mid2)"/>
      <rect x="350" y="610" width="38" height="140" fill="var(--c-mid2)"/>
      <path d="M56 612 L81 590 L106 612 Z M344 612 L369 590 L394 612 Z" fill="var(--c-copper)"/>
      <rect x="100" y="556" width="250" height="194" fill="var(--c-cream)"/>
      <rect x="100" y="556" width="14" height="194" fill="var(--c-light)" opacity=".5"/>
      <rect x="332" y="556" width="18" height="194" fill="var(--c-dark)" opacity=".14"/>
      <rect x="92" y="546" width="266" height="14" fill="var(--c-stone2)"/>
      <rect x="92" y="546" width="266" height="5" fill="var(--c-light)" opacity=".6"/>
      <path d="M100 600 H350 M100 672 H350" stroke="var(--c-stone2)" stroke-width="2.4" opacity=".55"/>
      ${operaLoggia}
      <path d="M100 672 H350 V676 H100 Z" fill="var(--c-stone2)"/>
      <g fill="var(--c-arch)">${operaArches}</g>
      <g class="lights-layer" fill="#ffd98a">${operaArches}</g>
      <g fill="var(--c-stone2)"><rect x="136" y="676" width="8" height="72"/><rect x="182" y="676" width="8" height="72"/><rect x="228" y="676" width="8" height="72"/><rect x="274" y="676" width="8" height="72"/><rect x="320" y="676" width="8" height="72"/></g>
      <path d="M84 548 C 90 508 160 486 225 486 C 290 486 360 508 366 548 Z" fill="var(--c-copper)"/>
      <g stroke="var(--c-light)" stroke-width="2" opacity=".4">${operaRoofRibs}</g>
      <rect x="196" y="470" width="58" height="18" fill="var(--c-cream)"/>
      <path d="M190 472 Q 225 446 260 472 Z" fill="var(--c-copper)"/>
      <circle cx="225" cy="482" r="8" fill="var(--c-accent2)"/>
      <path d="M225 474 V448 M214 456 H236" stroke="var(--c-accent2)" stroke-width="2.6" stroke-linecap="round"/>
      <g><path d="M60 612 V570" stroke="var(--c-stone2)" stroke-width="3"/><path d="M60 572 H96 V588 H60 Z" fill="var(--c-accent)"/><path d="M60 580 H96" stroke="var(--c-light)" stroke-width="5"/>
        <path d="M388 612 V570" stroke="var(--c-stone2)" stroke-width="3"/><path d="M388 572 H424 V588 H388 Z" fill="var(--c-accent)"/><path d="M388 580 H424" stroke="var(--c-light)" stroke-width="5"/></g>
    </g>
    ${rightRow}
  </g>
  <g id="l-city-mid">
    <ellipse class="lamp-glow" cx="880" cy="540" rx="230" ry="160" opacity=".6"/>
    <g transform="translate(880 752) scale(1.06) translate(-880 -752)">
      <rect x="652" y="640" width="64" height="108" fill="var(--c-stone2)"/>
      <rect x="1010" y="640" width="64" height="108" fill="var(--c-stone2)"/>
      <path d="M652 640 L716 594 L716 640 Z M1010 640 L1074 594 L1074 640 Z" fill="var(--c-roof)"/>
      <path d="M660 640 L716 602 L716 640 Z M1018 640 L1074 602 L1074 640 Z" fill="var(--c-tileB)" opacity=".8"/>
      <path d="M678 690 V660 Q688 644 698 660 V690 Z M1032 690 V660 Q1042 644 1052 660 V690 Z" fill="var(--c-glass)"/>
      <path d="M678 690 V660 Q688 644 698 660 V690 Z M1032 690 V660 Q1042 644 1052 660 V690 Z" class="win-lit"/>
      <rect x="704" y="600" width="326" height="146" fill="var(--c-stone)"/>
      <rect x="704" y="600" width="16" height="146" fill="var(--c-light)" opacity=".24"/>
      <rect x="1000" y="600" width="30" height="146" fill="var(--c-dark)" opacity=".14"/>
      <path d="M688 602 L716 474 H1000 L1032 602 Z" fill="var(--c-roof)"/>
      ${roofTiles}
      <path d="M716 474 H1000" stroke="var(--c-light)" stroke-width="2.6" opacity=".3"/>
      <path d="M700 540 H1020 M690 590 H1028" stroke="var(--c-dark)" stroke-width="2.4" opacity=".18"/>
      <g><path d="M730 474 V446 M986 474 V446" stroke="var(--c-dark)" stroke-width="2.6"/><path d="M730 446 L760 452 L730 461 Z M986 446 L956 452 L986 461 Z" fill="var(--c-accent2)"/></g>
      <g stroke="var(--c-stone2)" stroke-width="1.6" opacity=".3"><path d="M704 622 H1020 M704 646 H1020 M704 670 H1020 M704 694 H1020 M704 718 H1020 M704 738 H1020"/></g>
      <g stroke="var(--c-stone2)" stroke-width="1.4" opacity=".24"><path d="M740 602 V746 M780 602 V746 M820 602 V746 M900 602 V746 M940 602 V746 M980 602 V746"/></g>
      <g fill="var(--c-glass)">${lancets}</g>
      <g class="lights-layer" fill="#ffd98a">${lancets}</g>
      <g stroke="var(--c-stone2)" stroke-width="2.2" opacity=".75">${lancetBars}</g>
      <circle cx="860" cy="566" r="19" fill="var(--c-arch)"/>
      <circle cx="860" cy="566" r="19" fill="none" stroke="var(--c-stone2)" stroke-width="3"/>
      <g stroke="var(--c-glass)" stroke-width="2.2" opacity=".85" fill="none"><path d="M860 566 V550 M860 566 L872 572 M860 566 L848 572 M860 566 L853 555 M860 566 L867 555"/></g>
      <g class="lights-layer" fill="#ffd98a"><circle cx="860" cy="566" r="17"/></g>
      <g class="lights-layer" stroke="var(--c-arch)" stroke-width="2" opacity=".7" fill="none"><path d="M860 566 V551 M860 566 L872 572 M860 566 L848 572 M860 566 L853 555 M860 566 L867 555"/></g>
      <g>
        <path d="M974 746 V704 Q992 680 1010 704 V746 Z" fill="var(--c-arch)"/>
        <path d="M982 746 V708 Q992 694 1002 708 V746 Z" fill="var(--c-stone2)" opacity=".7"/>
        <g class="lights-layer" fill="#ffd98a"><path d="M982 746 V708 Q992 694 1002 708 V746 Z"/></g>
        <path d="M970 704 L992 678 L1014 704" fill="none" stroke="var(--c-stone2)" stroke-width="4"/>
        <path d="M992 678 V664" stroke="var(--c-accent2)" stroke-width="2.8"/>
      </g>
      <g>
        <path d="M842 746 V700 Q860 670 878 700 V746 Z" fill="var(--c-arch)"/>
        <path d="M850 746 V706 Q860 686 870 706 V746 Z" fill="var(--c-stone2)" opacity=".75"/>
        <g class="lights-layer" fill="#ffd98a"><path d="M850 746 V706 Q860 686 870 706 V746 Z"/></g>
        <path d="M836 702 L860 668 L884 702" fill="none" stroke="var(--c-stone2)" stroke-width="5"/>
        <path d="M860 668 V650 M850 660 H870" stroke="var(--c-accent2)" stroke-width="2.8"/>
        <g fill="var(--c-stone)"><path d="M860 688 l5 7 h-10 Z"/><circle cx="860" cy="680" r="2.4"/></g>
      </g>
      <g>
        <path d="M730 746 V712 Q746 690 762 712 V746 Z" fill="var(--c-arch)"/>
        <path d="M924 746 V712 Q940 690 956 712 V746 Z" fill="var(--c-arch)"/>
        <path d="M737 746 V715 Q746 700 755 715 V746 Z M931 746 V715 Q940 700 949 715 V746 Z" fill="var(--c-stone2)" opacity=".7"/>
        <path d="M726 714 L746 690 L766 714 M920 714 L940 690 L960 714" fill="none" stroke="var(--c-stone2)" stroke-width="4"/>
      </g>
      <g fill="var(--c-stone2)">
        <rect x="706" y="598" width="12" height="148"/><path d="M706 598 L712 566 L718 598 Z"/>
        <rect x="762" y="598" width="10" height="148"/><path d="M762 598 L767 570 L772 598 Z"/>
        <rect x="826" y="598" width="10" height="148"/><path d="M826 598 L831 570 L836 598 Z"/>
        <rect x="894" y="598" width="10" height="148"/><path d="M894 598 L899 570 L904 598 Z"/>
        <rect x="956" y="598" width="10" height="148"/><path d="M956 598 L961 570 L966 598 Z"/>
        <rect x="1002" y="598" width="12" height="148"/><path d="M1002 598 L1008 566 L1014 598 Z"/>
        <rect x="766" y="600" width="6" height="146"/><rect x="898" y="600" width="6" height="146"/>
      </g>
      <rect x="704" y="706" width="326" height="6" fill="var(--c-stone2)" opacity=".8"/>
      <rect x="1020" y="384" width="54" height="362" fill="var(--c-stone)"/>
      <rect x="1020" y="384" width="14" height="362" fill="var(--c-light)" opacity=".24"/>
      <rect x="1062" y="384" width="12" height="362" fill="var(--c-dark)" opacity=".14"/>
      <g stroke="var(--c-stone2)" stroke-width="1.6" opacity=".35"><path d="M1020 430 H1074 M1020 476 H1074 M1020 560 H1074 M1020 610 H1074 M1020 660 H1074"/></g>
      <path d="M1036 560 V452 Q1047 424 1058 452 V560 Z" fill="var(--c-glass)"/>
      <path d="M1036 560 V452 Q1047 424 1058 452 V560 Z" class="win-lit"/>
      <g class="lights-layer"><path d="M1036 560 V452 Q1047 424 1058 452 V560 Z" fill="#ffd98a"/></g>
      <g stroke="var(--c-stone2)" stroke-width="2" opacity=".7" fill="none"><path d="M1047 560 V440 M1036 480 H1058 M1036 520 H1058"/></g>
      <path d="M1032 628 V606 Q1047 586 1062 606 V628 Z" fill="var(--c-arch)"/>
      <g class="lights-layer" fill="#ffd98a"><path d="M1032 628 V606 Q1047 586 1062 606 V628 Z"/></g>
      <rect x="1020" y="372" width="54" height="12" fill="var(--c-stone2)"/>
      <path d="M1014 386 L1020 356 L1030 378 Z M1080 386 L1074 356 L1064 378 Z" fill="var(--c-stone2)"/>
      <path d="M1028 374 L1038 322 L1041 272 L1047 196 L1053 272 L1056 322 L1066 374 Z" fill="var(--c-stone2)"/>
      <g fill="none" stroke="var(--c-stone)" stroke-width="2.2" opacity=".8">${spireLattice}</g>
      <g fill="var(--c-stone2)"><path d="M1028 330 l-8 -6 l10 -4 Z M1066 330 l8 -6 l-10 -4 Z M1032 286 l-6 -6 l8 -4 Z M1062 286 l6 -6 l-8 -4 Z M1037 238 l-4 -5 l6 -4 Z M1057 238 l4 -5 l-6 -4 Z"/></g>
      <circle cx="1047" cy="190" r="8" fill="var(--c-accent2)"/>
      <path d="M1047 182 V164 M1039 171 H1055" stroke="var(--c-accent2)" stroke-width="3" stroke-linecap="round"/>
    </g>
    <g>
      <path d="M1290 486 L1234 754 M1290 486 L1346 754" stroke="var(--c-dark)" stroke-width="8" stroke-linecap="round"/>
      <path d="M1264 616 H1316" stroke="var(--c-dark)" stroke-width="6" stroke-linecap="round"/>
      <circle cx="1290" cy="486" r="94" fill="none" stroke="var(--c-accent)" stroke-width="6"/>
      <circle cx="1290" cy="486" r="82" fill="none" stroke="var(--c-accent)" stroke-width="2.4" opacity=".8"/>
      <path d="${wheelSpokes}" stroke="var(--c-accent)" stroke-width="2" opacity=".85"/>
      <circle cx="1290" cy="486" r="10" fill="var(--c-dark)"/>
      ${gondolas}
      <g class="lights-layer" fill="#ffd98a"><circle cx="1290" cy="486" r="94" fill="none" stroke="#ffd98a" stroke-width="4" opacity=".7"/></g>
      <rect x="1214" y="746" width="152" height="10" rx="2" fill="var(--c-stone2)"/>
    </g>
    ${roundTree(556, 754, 0.72)}
    ${roundTree(606, 752, 0.56)}
    ${roundTree(1596, 762, 0.74)}
    ${lampPost(470, 752, 0.86, { side: 1 })}
    ${lampPost(1120, 752, 0.86, { side: -1 })}
  </g>
  <g id="l-city-near"></g>
  <g id="l-city-front">
    <rect x="-40" y="754" width="1680" height="150" fill="var(--c-ground)"/>
    <rect x="-40" y="754" width="1680" height="46" fill="var(--c-light)" opacity=".18"/>
    <rect x="-40" y="872" width="1680" height="32" fill="var(--c-ground2)" opacity=".4"/>
    <path d="M-40 760 H1640" stroke="var(--c-light)" stroke-width="4" opacity=".35"/>
    <g stroke="var(--c-ground2)" stroke-width="2" opacity=".32"><path d="M-40 802 H1640 M-40 844 H1640 M-40 882 H1640 M130 760 L100 900 M370 760 L356 900 M610 760 L604 900 M850 760 L850 900 M1090 760 L1100 900 M1330 760 L1356 900 M1570 760 L1610 900"/></g>
    <g fill="var(--c-ground)">${cobbles}</g>
    <g fill="none" stroke="var(--c-ground2)" stroke-width="2.2" opacity=".3">
      <path d="M120 894 Q 200 856 280 894 M300 894 Q 380 856 460 894 M480 894 Q 560 856 640 894 M680 894 Q 760 856 840 894 M860 894 Q 940 856 1020 894 M1040 894 Q 1120 856 1200 894 M1220 894 Q 1300 856 1380 894 M1400 894 Q 1480 856 1560 894"/>
    </g>
    ${puddles([[770, 886, 44, 7], [1006, 880, 62, 9], [1180, 890, 38, 6], [900, 886, 48, 8]])}
    <g>
      <ellipse cx="196" cy="800" rx="150" ry="8" fill="var(--c-dark)" opacity=".16"/>
      ${parasol(106, 798, 0.92)}
      ${parasol(196, 798, 0.92)}
      ${parasol(286, 798, 0.92)}
      ${table(106, 798, 0.84)}
      ${table(196, 798, 0.84)}
      ${table(286, 798, 0.84)}
      ${table(152, 804, 0.78)}
      ${table(240, 804, 0.78)}
      <path d="M62 798 H330 M62 798 v-10 M330 798 v-10" stroke="var(--c-accent2)" stroke-width="3" stroke-linecap="round"/>
    </g>
    <g>
      <ellipse cx="430" cy="806" rx="52" ry="6" fill="var(--c-dark)" opacity=".18"/>
      <rect x="384" y="762" width="92" height="44" fill="var(--c-cream)"/>
      <rect x="388" y="766" width="84" height="22" fill="var(--c-mid2)"/>
      <path d="M376 762 L430 734 L484 762 Z" fill="var(--c-roof)"/>
      <path d="M376 762 L430 734 L484 762" fill="none" stroke="var(--c-light)" stroke-width="2.4" opacity=".45"/>
      <rect x="418" y="722" width="24" height="12" rx="2" fill="var(--c-accent2)"/>
      <g class="win-glass"><rect x="394" y="770" width="18" height="16" rx="1.5"/><rect x="421" y="770" width="18" height="16" rx="1.5"/><rect x="448" y="770" width="18" height="16" rx="1.5"/></g>
      <g class="win-lit"><rect x="394" y="770" width="18" height="16" rx="1.5"/><rect x="421" y="770" width="18" height="16" rx="1.5"/><rect x="448" y="770" width="18" height="16" rx="1.5"/></g>
      <rect x="378" y="800" width="104" height="5" rx="2" fill="var(--c-stone2)"/>
    </g>
    <g transform="translate(690 812)">
      <ellipse cx="0" cy="4" rx="160" ry="9" fill="var(--c-dark)" opacity=".2"/>
      <g fill="var(--c-arch)">
        <path d="M-150 -14 C -152 -34 -140 -44 -124 -42 C -112 -42 -104 -34 -102 -26 L -122 -22 L -124 -10 L -138 -10 L -140 -2 L -152 -2 Z"/>
        <path d="M-116 -30 L -126 -52 L -114 -40 Z"/>
        <path d="M-160 -20 L -146 -32 L -134 -28" fill="none" stroke="var(--c-arch)" stroke-width="3" stroke-linecap="round"/>
        <path d="M-96 -10 L -100 -34 M -124 -12 L -128 -36" stroke="var(--c-arch)" stroke-width="4.4" stroke-linecap="round"/>
        <path d="M-148 -12 C -148 -30 -138 -40 -124 -38 C -114 -38 -106 -32 -102 -24 L -120 -20 L -121 -10 L -132 -10 L -134 -4 L -146 -4 Z" fill="var(--c-arch2)"/>
      </g>
      <path d="M-104 -28 L -80 -34 M -100 -22 L -80 -24" stroke="var(--c-accent2)" stroke-width="2.6"/>
      <rect x="-84" y="-38" width="8" height="20" rx="2" fill="var(--c-accent2)"/>
      <path d="M-76 -30 H-60 V-4 H-76 Z" fill="var(--c-dark)"/>
      <path d="M-56 -56 H6 L16 -24 H-62 Z" fill="var(--c-dark)"/>
      <path d="M-56 -56 H6 L10 -44 H-59 Z" fill="var(--c-accent2)" opacity=".85"/>
      <g class="win-glass"><rect x="-48" y="-40" width="16" height="14" rx="2"/><rect x="-26" y="-40" width="16" height="14" rx="2"/><rect x="-4" y="-40" width="14" height="14" rx="2"/></g>
      <circle cx="-40" cy="-2" r="22" fill="none" stroke="var(--c-dark)" stroke-width="5"/>
      <circle cx="6" cy="-2" r="22" fill="none" stroke="var(--c-dark)" stroke-width="5"/>
      <g stroke="var(--c-dark)" stroke-width="2"><path d="M-40 -24 V20 M-62 -2 H-18 M-55 -17 L-25 13 M-25 -17 L-55 13"/><path d="M6 -24 V20 M-16 -2 H28 M-9 -17 L21 13 M21 -17 L-9 13"/></g>
      <circle cx="-40" cy="-2" r="6" fill="var(--c-dark)"/><circle cx="6" cy="-2" r="6" fill="var(--c-dark)"/>
      <rect x="-66" y="-84" width="28" height="28" rx="3" fill="var(--c-dark)"/>
      <rect x="-64" y="-86" width="36" height="6" rx="2" fill="var(--c-dark)"/>
      <circle cx="-52" cy="-94" r="8" fill="var(--c-dark)"/>
      <path d="M-62 -96 H-42" stroke="var(--c-dark)" stroke-width="3"/>
      <circle cx="-52" cy="-104" r="9" fill="var(--c-dark)"/>
      <rect x="-61" y="-115" width="18" height="7" rx="2" fill="var(--c-dark)"/>
      <path d="M-38 -80 L-22 -58" stroke="var(--c-dark)" stroke-width="3" stroke-linecap="round"/>
      <circle class="lamp" cx="-68" cy="-68" r="4"/><ellipse class="lamp-glow" cx="-68" cy="-68" rx="22" ry="20"/>
      <circle class="lamp" cx="14" cy="-60" r="4"/><ellipse class="lamp-glow" cx="14" cy="-60" rx="22" ry="20"/>
    </g>
    <g>
      <rect x="1004" y="820" width="76" height="12" rx="3" fill="var(--c-stone2)"/>
      <rect x="1014" y="812" width="56" height="10" rx="2" fill="var(--c-stone)"/>
      <rect x="1030" y="716" width="24" height="98" fill="var(--c-stone)"/>
      <rect x="1030" y="716" width="8" height="98" fill="var(--c-light)" opacity=".5"/>
      <path d="M1024 720 H1060 V730 H1024 Z" fill="var(--c-stone2)"/>
      <ellipse cx="1042" cy="700" rx="11" ry="16" fill="var(--c-accent2)"/>
      <circle cx="1042" cy="678" r="7.4" fill="var(--c-accent2)"/>
      <path d="M1042 672 V650 M1028 690 L1012 682 M1056 690 L1072 678" stroke="var(--c-accent2)" stroke-width="4" stroke-linecap="round"/>
      <g class="lights-layer"><ellipse cx="1042" cy="700" rx="11" ry="16" fill="#ffd98a"/></g>
    </g>
    ${lampPost(560, 846, 1.04, { side: 1 })}
    ${lampPost(1180, 842, 1.04, { side: -1 })}
    ${roundTree(1536, 792, 0.84)}
    ${roundTree(1606, 784, 0.66)}
    <g transform="translate(1168 890)" fill="var(--c-stone2)"><ellipse cx="0" cy="0" rx="15" ry="6"/><circle cx="13" cy="-8" r="6"/><path d="M4 -10 L2 -17 L9 -12 Z M12 -13 L17 -19 L17 -11 Z" fill="var(--c-stone2)"/><path d="M-13 -3 Q -22 -7 -19 -15" fill="none" stroke="var(--c-stone2)" stroke-width="3" stroke-linecap="round"/></g>
    <g fill="var(--c-stone2)"><ellipse cx="884" cy="892" rx="6" ry="4"/><circle cx="888" cy="888" r="2.8"/><ellipse cx="902" cy="898" rx="5.4" ry="3.8"/><circle cx="906" cy="894" r="2.6"/><ellipse cx="1310" cy="894" rx="5.6" ry="3.8"/><circle cx="1314" cy="890" r="2.6"/></g>
    ${person(352, 794, 0.84)}
    ${person(500, 792, 0.72, "var(--c-accent)")}
    ${person(826, 892, 0.92)}
    ${person(866, 896, 0.76, "var(--c-accent)")}
    ${person(930, 888, 0.86)}
    ${person(1112, 892, 0.84, "var(--c-glass)")}
    ${person(1420, 892, 0.88)}
    ${person(1468, 894, 0.72, "var(--c-accent)")}
    ${person(62, 894, 0.82)}
    ${person(332, 880, 0.74)}
    ${person(744, 794, 0.8, "var(--c-accent2)")}
  </g>`;
}
function pragueArt() {
  const random = rng(1342);
  const fills = ["var(--c-cream)", "var(--c-ochre)", "var(--c-sage)", "var(--c-rose)"];
  let houses = "";
  let hx = 500;
  let hi = 0;
  while (hx < 1540) {
    const hw = 40 + random() * 24;
    const hh = 78 + random() * 36;
    const top = 740 - hh;
    houses += `<rect x="${n(hx)}" y="${n(top)}" width="${n(hw)}" height="${n(hh)}" fill="${fills[hi % fills.length]}"/>`;
    houses += `<rect x="${n(hx + hw * 0.64)}" y="${n(top - 26)}" width="9" height="18" fill="var(--c-stone2)"/><rect x="${n(hx + hw * 0.62)}" y="${n(top - 29)}" width="13" height="4" fill="var(--c-arch)" opacity=".6"/>`;
    houses += `<rect x="${n(hx + hw * 0.8)}" y="${n(top)}" width="${n(hw * 0.2)}" height="${n(hh)}" fill="var(--c-dark)" opacity=".12"/>`;
    houses += `<path d="M${n(hx - 3)} ${n(top + 1)} L${n(hx + hw / 2)} ${n(top - 16 - random() * 6)} L${n(hx + hw + 3)} ${n(top + 1)} Z" fill="var(--c-roof)"/>`;
    houses += facade(hx + 2, top + 2, hw - 4, hh - 20, { cols: 2, rows: Math.max(2, Math.floor(hh / 30)), mx: 5, my: 5, gx: 4, gy: 6, lit: 0.5, seed: 140 + hi });
    houses += `<rect x="${n(hx + hw * 0.3)}" y="726" width="${n(hw * 0.4)}" height="14" rx="1.5" fill="var(--c-dark)" opacity=".72"/>`;
    hx += hw + 2;
    hi += 1;
  }
  let cathedralWindows = "";
  for (const wx of [714, 756, 790, 824]) cathedralWindows += `<path d="M${wx} 648 V600 Q${wx + 8} 580 ${wx + 16} 600 V648 Z"/>`;
  let castleRoofs = "";
  for (let rx = 568; rx < 1490; rx += 62) {
    if (rx > 680 && rx < 1020) continue;
    castleRoofs += `<path d="M${rx - 4} 634 L${rx + 26} 606 L${rx + 56} 634 Z" fill="var(--c-roof)"/>`;
  }
  let statues = "";
  let statIdx = 0;
  for (let sx = 420; sx < 1270; sx += 56) {
    const sf = statIdx % 2 === 0 ? "var(--c-arch)" : "var(--c-stone2)";
    statues += `<g fill="${sf}" opacity=".88"><rect x="${sx - 4}" y="676" width="8" height="8" rx="1"/><circle cx="${sx}" cy="666" r="7"/><path d="M${sx - 11} 704 C${sx - 12} 684 ${sx - 6} 674 ${sx} 674 C${sx + 6} 674 ${sx + 12} 684 ${sx + 11} 704 L${sx + 7} 712 H${sx - 7} Z"/></g>`;
    statIdx += 1;
  }
  const bp = [[356, 398], [588, 630], [820, 862], [1052, 1094], [1266, 1308]];
  let bridgeArches = "";
  for (const [a, b] of bp) bridgeArches += `<rect x="${a}" y="742" width="${b - a}" height="118" fill="var(--c-stone2)"/><rect x="${a}" y="742" width="8" height="118" fill="var(--c-light)" opacity=".28"/>`;
  for (let i = 0; i < bp.length - 1; i += 1) {
    const a = bp[i][1];
    const b = bp[i + 1][0];
    const mid = (a + b) / 2;
    bridgeArches += `<path d="M${a} 764 Q${n(mid)} 704 ${b} 764" fill="none" stroke="var(--c-stone2)" stroke-width="18"/><path d="M${a - 2} 760 Q${n(mid)} 700 ${b + 2} 760" fill="none" stroke="var(--c-light)" stroke-width="3" opacity=".45"/>`;
  }
  const castle = `
    <g>
      <rect x="14" y="566" width="112" height="82" fill="var(--c-stone2)"/>
      <path d="M10 568 L70 536 L130 568 Z" fill="var(--c-roof)"/>
      <rect x="34" y="538" width="18" height="32" fill="var(--c-stone)"/>
      <path d="M30 538 L43 512 L56 538 Z" fill="var(--c-slate)"/>
      <rect x="88" y="544" width="18" height="28" fill="var(--c-stone)"/>
      <path d="M84 544 L97 518 L110 544 Z" fill="var(--c-slate)"/>
      <rect x="126" y="582" width="70" height="66" fill="var(--c-stone)"/>
      <rect x="146" y="548" width="28" height="38" fill="var(--c-stone2)"/>
      <path d="M142 548 L160 516 L178 548 Z" fill="var(--c-roof)"/>
      <rect x="186" y="520" width="34" height="128" fill="var(--c-stone)"/>
      <rect x="186" y="520" width="9" height="128" fill="var(--c-light)" opacity=".3"/>
      <rect x="196" y="494" width="14" height="30" fill="var(--c-stone2)"/>
      <path d="M192 496 L203 452 L214 496 Z" fill="var(--c-copper)"/>
      <path d="M203 452 V434" stroke="var(--c-accent)" stroke-width="2.4"/>
      <rect x="236" y="508" width="34" height="140" fill="var(--c-stone2)"/>
      <rect x="236" y="508" width="8" height="140" fill="var(--c-light)" opacity=".22"/>
      <rect x="246" y="480" width="14" height="30" fill="var(--c-stone)"/>
      <path d="M242 482 L253 436 L264 482 Z" fill="var(--c-copper)"/>
      <path d="M253 436 V418" stroke="var(--c-accent)" stroke-width="2.4"/>
      <rect x="282" y="590" width="46" height="58" fill="var(--c-stone)"/>
      <path d="M278 592 L305 566 L332 592 Z" fill="var(--c-roof)"/>
      <g fill="var(--c-arch)" opacity=".7"><rect x="196" y="528" width="5" height="16"/><rect x="207" y="528" width="5" height="16"/><rect x="247" y="516" width="5" height="16"/><rect x="258" y="516" width="5" height="16"/><rect x="46" y="586" width="6" height="14"/><rect x="62" y="586" width="6" height="14"/><rect x="78" y="586" width="6" height="14"/><rect x="94" y="586" width="6" height="14"/><rect x="150" y="598" width="6" height="14"/><rect x="166" y="598" width="6" height="16"/><rect x="291" y="604" width="6" height="14"/><rect x="306" y="604" width="6" height="14"/></g>
      <g class="lights-layer" fill="#ffd98a" opacity=".9"><rect x="46" y="586" width="6" height="14"/><rect x="62" y="586" width="6" height="14"/><rect x="78" y="586" width="6" height="14"/><rect x="94" y="586" width="6" height="14"/><rect x="196" y="530" width="5" height="14"/><rect x="207" y="530" width="5" height="14"/><rect x="247" y="518" width="5" height="14"/><rect x="258" y="518" width="5" height="14"/></g>
    </g>`;
  return `
  <g id="l-city-back">
    ${ridge([[-40, 640], [240, 610], [500, 630], [760, 654], [1020, 662], [1280, 644], [1500, 628], [1640, 640]], 770, "var(--c-far)")}
    ${ridge([[-40, 698], [280, 676], [560, 690], [840, 700], [1120, 688], [1400, 696], [1640, 682]], 770, "var(--c-far2)", { opacity: 0.8 })}
    ${castle}
  </g>
  <g id="l-city-far">
    ${hill([[-40, 660], [180, 636], [380, 642], [580, 656], [780, 666], [980, 670], [1180, 660], [1400, 654], [1640, 650]], 764, "var(--c-hill)")}
    <g>
      <rect x="560" y="636" width="980" height="40" fill="var(--c-stone2)"/>
      <path d="M560 640 H1540" stroke="var(--c-light)" stroke-width="3" opacity=".3"/>
      <g stroke="var(--c-stone)" stroke-width="2" opacity=".5"><path d="M560 652 H1540 M560 666 H1540 M632 636 V676 M712 636 V676 M792 636 V676 M1176 636 V676 M1256 636 V676 M1336 636 V676 M1416 636 V676 M1496 636 V676"/></g>
      ${castleRoofs}
      <rect x="600" y="616" width="180" height="28" fill="var(--c-cream)"/>
      <rect x="1180" y="612" width="230" height="32" fill="var(--c-cream)"/>
      <path d="M1176 614 L1295 582 L1414 614 Z" fill="var(--c-roof)"/>
      <rect x="700" y="566" width="170" height="104" fill="var(--c-stone)"/>
      <rect x="700" y="566" width="16" height="104" fill="var(--c-light)" opacity=".22"/>
      <path d="M688 568 L724 512 H842 L876 568 Z" fill="var(--c-slate)"/>
      <g fill="var(--c-glass)">${cathedralWindows}</g>
      <g class="lights-layer" fill="#ffd98a">${cathedralWindows}</g>
      <rect x="718" y="548" width="20" height="24" fill="var(--c-stone)"/>
      <path d="M712 552 L728 432 L744 552 Z" fill="var(--c-copper)"/>
      <rect x="812" y="544" width="18" height="24" fill="var(--c-stone)"/>
      <path d="M806 548 L821 452 L836 548 Z" fill="var(--c-copper)"/>
      <g fill="var(--c-accent)"><circle cx="728" cy="434" r="5"/><path d="M728 430 V406 M720 414 H736" stroke="var(--c-accent)" stroke-width="2.8" stroke-linecap="round" fill="none"/><circle cx="821" cy="454" r="5"/><path d="M821 450 V426 M813 434 H829" stroke="var(--c-accent)" stroke-width="2.8" stroke-linecap="round" fill="none"/></g>
      <g stroke="var(--c-stone2)" stroke-width="1.6" opacity=".32"><path d="M700 596 H870 M700 612 H870 M700 630 H870 M700 654 H870"/></g>
      <path d="M902 548 Q 926 560 934 606" fill="none" stroke="var(--c-stone)" stroke-width="6" stroke-linecap="round"/>
      <path d="M902 580 Q 920 594 928 632" fill="none" stroke="var(--c-stone2)" stroke-width="5" stroke-linecap="round"/>
      <rect x="928" y="600" width="11" height="76" fill="var(--c-stone2)"/>
      <rect x="856" y="306" width="46" height="366" fill="var(--c-stone)"/>
      <rect x="856" y="306" width="13" height="366" fill="var(--c-light)" opacity=".24"/>
      <rect x="890" y="306" width="12" height="366" fill="var(--c-dark)" opacity=".14"/>
      <rect x="848" y="300" width="62" height="14" fill="var(--c-stone2)"/>
      <circle cx="879" cy="352" r="14" fill="var(--c-slate)"/>
      <circle cx="879" cy="352" r="14" fill="none" stroke="var(--c-accent)" stroke-width="2.6"/>
      <path d="M879 352 V342 M879 352 L887 356" stroke="var(--c-light)" stroke-width="2.4" stroke-linecap="round"/>
      <g class="lights-layer"><circle cx="879" cy="352" r="14" fill="var(--c-clock)"/><path d="M879 352 V342 M879 352 L887 356" stroke="var(--c-dark)" stroke-width="2.4" stroke-linecap="round"/></g>
      <path d="M862 448 V380 Q868 364 874 380 V448 Z M884 448 V380 Q890 364 896 380 V448 Z" fill="var(--c-slate)"/>
      <rect x="850" y="292" width="58" height="10" fill="var(--c-stone2)"/>
      <path d="M852 292 C852 262 866 248 879 246 C892 248 906 262 906 292 Z" fill="var(--c-copper)"/>
      <path d="M879 246 V224" stroke="var(--c-stone2)" stroke-width="3"/>
      <circle cx="879" cy="218" r="7" fill="var(--c-accent)"/>
      <path d="M879 211 V196 M873 203 H885" stroke="var(--c-accent)" stroke-width="2.6" stroke-linecap="round"/>
      <g fill="var(--c-copper)"><ellipse cx="1110" cy="626" rx="26" ry="22"/><ellipse cx="1160" cy="636" rx="20" ry="16"/></g>
      <g fill="var(--c-copper)" opacity=".75"><ellipse cx="478" cy="650" rx="34" ry="26"/><ellipse cx="532" cy="656" rx="24" ry="18"/></g>
    </g>
  </g>
  <g id="l-city-mid">
    ${houses}
    ${roundTree(478, 758, 0.56)}
    ${roundTree(1572, 766, 0.68)}
    ${lampPost(1492, 752, 0.8, { side: 1 })}
  </g>
  <g id="l-city-near"></g>
  <g id="l-city-front">
    <defs>
      <linearGradient id="prague-water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--c-water)"/><stop offset="1" stop-color="var(--c-water2)"/></linearGradient>
    </defs>
    <rect x="-40" y="752" width="1680" height="150" fill="url(#prague-water)"/>
    <path d="M-40 756 H1640" stroke="var(--c-light)" stroke-width="3" opacity=".3"/>
    <g stroke="var(--c-light)" stroke-linecap="round" opacity=".25">
      <path d="M760 792 h50 M900 796 h64 M1090 884 h70 M720 876 h60 M1340 884 h58 M960 806 h44" stroke-width="3"/>
    </g>
    ${bridgeArches}
    <rect x="330" y="712" width="1000" height="20" fill="var(--c-stone)"/>
    <rect x="330" y="730" width="1000" height="6" fill="var(--c-stone2)" opacity=".75"/>
    <rect x="330" y="696" width="1000" height="16" fill="var(--c-stone2)"/>
    <path d="M330 699 H1330" stroke="var(--c-light)" stroke-width="3" opacity=".45"/>
    <path d="M330 706 H1330" stroke="var(--c-arch)" stroke-width="2" opacity=".35"/>
    <g transform="translate(0 -12)">${statues}</g>
    ${lampPost(530, 698, 0.7, { side: 1 })}
    ${lampPost(735, 698, 0.7, { side: 1 })}
    ${lampPost(950, 698, 0.7, { side: 1 })}
    ${lampPost(1160, 698, 0.7, { side: 1 })}
    ${person(466, 702, 0.58)}
    ${person(700, 702, 0.62, "var(--c-accent2)")}
    ${person(1040, 702, 0.58)}
    ${person(1210, 702, 0.6, "var(--c-accent)")}
    <g>
      <rect x="296" y="596" width="52" height="160" fill="var(--c-stone)"/>
      <rect x="296" y="596" width="14" height="160" fill="var(--c-light)" opacity=".22"/>
      <path d="M290 598 L322 544 L354 598 Z" fill="var(--c-slate)"/>
      <path d="M322 544 V518" stroke="var(--c-stone2)" stroke-width="3"/><path d="M322 518 L348 524 L322 532 Z" fill="var(--c-accent2)"/>
      <path d="M312 700 V660 Q322 640 332 660 V700 Z" fill="var(--c-arch)"/>
      <g fill="var(--c-stone2)"><rect x="290" y="640" width="14" height="10" rx="2"/><rect x="340" y="640" width="14" height="10" rx="2"/><path d="M292 640 L297 620 L302 640 Z M344 640 L349 620 L354 640 Z"/></g>
      <rect x="1306" y="560" width="58" height="196" fill="var(--c-stone)"/>
      <rect x="1306" y="560" width="15" height="196" fill="var(--c-light)" opacity=".22"/>
      <rect x="1352" y="560" width="12" height="196" fill="var(--c-dark)" opacity=".14"/>
      <path d="M1298 562 L1335 492 L1372 562 Z" fill="var(--c-slate)"/>
      <path d="M1335 492 V470" stroke="var(--c-stone2)" stroke-width="3"/>
      <path d="M1335 470 L1362 476 L1335 484 Z" fill="var(--c-accent2)"/>
      <circle cx="1335" cy="610" r="8" fill="var(--c-arch)"/>
      <path d="M1322 756 V704 Q1335 680 1348 704 V756 Z" fill="var(--c-arch)"/>
      <g class="lights-layer" fill="#ffd98a"><path d="M1322 756 V704 Q1335 680 1348 704 V756 Z"/><circle cx="1335" cy="610" r="8"/></g>
      <g fill="var(--c-stone2)"><rect x="1298" y="620" width="16" height="12" rx="2"/><rect x="1356" y="620" width="16" height="12" rx="2"/><path d="M1300 620 L1306 594 L1312 620 Z M1358 620 L1364 594 L1370 620 Z"/></g>
    </g>
    <g transform="translate(860 846)">
      <g class="city-bob" style="--bob-dur:6.2s">
        <ellipse cx="0" cy="10" rx="74" ry="5" fill="var(--c-water2)" opacity=".45"/>
        <path d="M-72 -2 C-54 12 44 12 72 -4 L64 4 C40 14 -50 14 -68 4 Z" fill="var(--c-dark)"/>
        <rect x="-30" y="-24" width="58" height="22" rx="4" fill="var(--c-cream)"/>
        <rect x="-24" y="-19" width="18" height="11" rx="2" fill="var(--c-glass)"/>
        <rect x="-2" y="-19" width="22" height="11" rx="2" class="win-lit"/>
      </g>
    </g>
    <g>
      <ellipse cx="640" cy="888" rx="14" ry="4" fill="var(--c-water2)" opacity=".45"/>
      <path d="M630 886 C 632 876 644 874 650 880 C 646 876 652 872 658 878 C 654 886 646 890 634 890 Z" fill="var(--c-light)"/>
      <path d="M654 878 L662 874 L660 880 Z" fill="var(--c-accent)"/>
      <ellipse cx="1180" cy="890" rx="12" ry="3.6" fill="var(--c-water2)" opacity=".45"/>
      <path d="M1172 888 C 1174 880 1184 878 1189 883 C 1186 880 1191 877 1196 882 C 1192 888 1186 892 1176 892 Z" fill="var(--c-light)"/>
    </g>
    <ellipse id="l-lake-reflection" cx="0" cy="832" rx="66" ry="110" fill="url(#l-glow-reflection)"/>
  </g>`;
}

function athensArt() {
  const random = rng(1834);
  let backColumns = "";
  for (let i = 0; i < 7; i += 1) {
    const bx = 958 + i * 23.4;
    backColumns += `<rect x="${n(bx - 5)}" y="340" width="10" height="60" fill="var(--c-stone2)" opacity=".65"/>`;
  }
  let columns = "";
  for (let i = 0; i < 8; i += 1) {
    const cx = 946 + i * 23.4;
    columns += `<rect x="${n(cx - 5.5)}" y="336" width="11" height="66" fill="var(--c-light)"/><rect x="${n(cx - 3)}" y="338" width="2.4" height="62" fill="var(--c-stone2)" opacity=".45"/><rect x="${n(cx - 7.5)}" y="332" width="15" height="6" fill="var(--c-light)"/><rect x="${n(cx - 7.5)}" y="398" width="15" height="5" fill="var(--c-stone2)"/>`;
  }
  let triglyphs = "";
  for (let tx = 942; tx < 1122; tx += 14) triglyphs += `<rect x="${tx}" y="320" width="5" height="9"/>`;
  const plakaRow = (x0, x1, seed) => {
    const rnd = rng(seed);
    const houseFills = ["var(--c-house)", "var(--c-house2)", "var(--c-house3)"];
    let out = "";
    let hx = x0;
    let hi = 0;
    while (hx < x1) {
      const hw = 34 + rnd() * 20;
      const hh = 44 + rnd() * 30;
      const top = 752 - hh;
      out += `<rect x="${n(hx)}" y="${n(top)}" width="${n(hw)}" height="${n(hh)}" fill="${houseFills[hi % 3]}"/>`;
      out += `<rect x="${n(hx + hw * 0.8)}" y="${n(top)}" width="${n(hw * 0.2)}" height="${n(hh)}" fill="var(--c-dark)" opacity=".12"/>`;
      out += `<path d="M${n(hx - 3)} ${n(top + 1)} L${n(hx + hw / 2)} ${n(top - 13 - (hi % 3) * 2)} L${n(hx + hw + 3)} ${n(top + 1)} Z" fill="var(--c-roof)"/>`;
      out += `<path d="M${n(hx + 3)} ${n(top - 3)} L${n(hx + hw / 2)} ${n(top - 10 - (hi % 3) * 2)} L${n(hx + hw - 3)} ${n(top - 3)}" fill="none" stroke="var(--c-light)" stroke-width="1.6" opacity=".35"/>`;
      out += facade(hx + 2, top + 3, hw - 4, hh - 26, { cols: 2, rows: Math.max(1, Math.floor((hh - 26) / 28)), mx: 5, my: 5, gx: 4, gy: 7, lit: 0.5, seed: 60 + hi + seed });
      const wy = top + 13;
      out += `<rect x="${n(hx + 5)}" y="${n(wy)}" width="4.4" height="${n(Math.min(16, hh * 0.3))}" fill="var(--c-blue)" opacity=".85"/><rect x="${n(hx + hw - 9.4)}" y="${n(wy)}" width="4.4" height="${n(Math.min(16, hh * 0.3))}" fill="var(--c-blue)" opacity=".85"/>`;
      out += `<rect x="${n(hx + hw * 0.28)}" y="732" width="${n(hw * 0.36)}" height="20" rx="2" fill="var(--c-arch)" opacity=".8"/>`;
      out += `<rect x="${n(hx + 2)}" y="${n(top + hh * 0.56)}" width="${n(hw - 4)}" height="2" fill="var(--c-dark)" opacity=".35"/>`;
      if (hi % 3 === 0) out += `<g fill="var(--c-bloom)"><circle cx="${n(hx + 4)}" cy="${n(top + hh * 0.54)}" r="3"/><circle cx="${n(hx + 10)}" cy="${n(top + hh * 0.54)}" r="3.4"/><circle cx="${n(hx + 16)}" cy="${n(top + hh * 0.54)}" r="3"/><circle cx="${n(hx + 22)}" cy="${n(top + hh * 0.54)}" r="3.2"/></g>`;
      hx += hw + 2;
      hi += 1;
    }
    return out;
  };
  const leftHouses = plakaRow(386, 742, 61);
  const rightHouses = plakaRow(1188, 1310, 67) + plakaRow(1360, 1524, 71);
  let rocks = "";
  for (let i = 0; i < 22; i += 1) {
    rocks += `<ellipse cx="${n(-20 + random() * 1680)}" cy="${n(782 + random() * 92)}" rx="${n(6 + random() * 12)}" ry="${n(2.4 + random() * 3)}" fill="var(--c-ground2)" opacity=".45"/>`;
  }
  let stairs = "";
  for (let i = 0; i < 14; i += 1) {
    const sy = 748 - i * 22.5;
    const sx = 1046 - i * 8.6;
    stairs += `<rect x="${n(sx - 15)}" y="${n(sy)}" width="30" height="5" rx="1.2" fill="var(--c-stone2)" opacity=".78"/><rect x="${n(sx - 15)}" y="${n(sy)}" width="30" height="1.6" fill="var(--c-light)" opacity=".5"/>`;
  }
  let plakaChurch = `<g>
    <rect x="1316" y="712" width="44" height="40" fill="var(--c-white)"/>
    <rect x="1316" y="712" width="8" height="40" fill="var(--c-light)" opacity=".5"/>
    <path d="M1312 714 C 1312 690 1324 682 1338 678 C 1352 682 1364 690 1364 714 Z" fill="var(--c-blue)"/>
    <rect x="1334" y="670" width="8" height="10" fill="var(--c-white)"/>
    <path d="M1338 670 V656 M1331 662 H1345" stroke="var(--c-accent2)" stroke-width="2.6"/>
    <path d="M1328 752 V734 Q1338 720 1348 734 V752 Z" fill="var(--c-arch)"/>
    <g class="lights-layer" fill="#ffd98a"><path d="M1328 752 V734 Q1338 720 1348 734 V752 Z"/></g>
    <circle cx="1338" cy="700" r="5" fill="var(--c-accent)"/>
  </g>`;
  return `
  <g id="l-city-back">
    <rect x="-40" y="664" width="560" height="104" fill="var(--c-sea)" opacity=".55"/>
    <g stroke="var(--c-light)" stroke-width="2.4" opacity=".38"><path d="M-20 686 h52 M60 702 h70 M-20 718 h40 M120 726 h60 M180 692 h40"/></g>
    <g fill="var(--c-far2)" opacity=".85">
      <rect x="30" y="656" width="18" height="24"/><rect x="52" y="646" width="22" height="34"/><path d="M50 648 L63 634 L76 648 Z" fill="var(--c-roof)" opacity=".6"/><rect x="80" y="660" width="16" height="22"/><rect x="104" y="652" width="20" height="30"/><path d="M102 654 L114 640 L126 654 Z" fill="var(--c-roof)" opacity=".6"/>
      <rect x="214" y="652" width="20" height="30"/><rect x="238" y="662" width="16" height="22"/><rect x="262" y="648" width="22" height="36"/><path d="M260 650 L273 636 L286 650 Z" fill="var(--c-roof)" opacity=".6"/>
    </g>
    ${ridge([[-40, 640], [220, 612], [460, 628], [700, 652], [960, 660], [1220, 644], [1460, 628], [1640, 642]], 780, "var(--c-far)")}
    ${ridge([[540, 692], [720, 668], [920, 678], [1140, 692], [1360, 684], [1640, 672]], 780, "var(--c-far2)", { opacity: 0.85 })}
    <path d="M96 700 C 112 684 138 682 156 696 C 138 702 112 704 96 700 Z" fill="var(--c-far2)" opacity=".8"/>
    <path d="M300 676 C 316 662 340 660 358 672 C 340 678 316 680 300 676 Z" fill="var(--c-far2)" opacity=".68"/>
  </g>
  <g id="l-city-far">
    <path d="M756 760 C 790 718 820 682 838 642 C 852 600 862 520 880 474 C 890 444 902 428 918 420 L 1206 420 C 1226 430 1240 456 1252 498 C 1270 560 1286 646 1322 704 C 1340 728 1366 746 1404 760 Z" fill="var(--c-rock)"/>
    <path d="M816 760 C 850 722 884 682 902 636 C 916 596 928 548 940 500 C 946 552 936 612 918 664 C 902 708 884 738 864 760 Z" fill="var(--c-rock2)" opacity=".62"/>
    <path d="M1110 424 H1206 C 1226 430 1240 456 1252 498 C 1270 560 1286 646 1322 704 C 1340 728 1366 746 1404 760 L1352 760 C 1302 714 1270 650 1248 586 C 1228 526 1196 466 1146 442 Z" fill="var(--c-light)" opacity=".24"/>
    <path d="M896 436 C 940 448 990 450 1040 448 C 1100 450 1160 446 1214 438 L1216 456 C 1150 464 1090 468 1032 466 C 980 466 930 460 892 450 Z" fill="var(--c-rock2)" opacity=".5"/>
    <path d="M860 700 C 880 690 900 688 922 694 C 900 706 878 710 856 716 Z M1220 700 C 1250 686 1284 682 1312 690 C 1290 704 1256 712 1216 718 Z M800 740 C 826 728 850 726 872 730 C 850 744 824 752 796 754 Z" fill="var(--c-rock2)" opacity=".5"/>
    <g stroke="var(--c-rock2)" stroke-width="2.6" opacity=".42" fill="none">
      <path d="M840 690 Q 1000 674 1210 690 M886 620 Q 1040 604 1220 622 M830 730 Q 1020 716 1240 734 M900 560 Q 1010 546 1120 560 M874 510 Q 980 494 1088 512 M930 470 Q 1010 460 1120 470"/>
      <path d="M876 660 L886 700 M910 580 L920 620 M836 666 L850 706 M1226 566 L1236 612 M1268 660 L1282 706 M1180 470 L1190 510 M856 720 L868 752 M1300 724 L1318 756"/>
    </g>
    <g fill="var(--c-rock2)" opacity=".5"><path d="M1190 532 L1214 550 L1196 566 L1170 550 Z"/><path d="M818 664 L846 680 L824 698 L800 684 Z"/><path d="M960 486 L980 500 L962 514 L942 502 Z"/><path d="M1290 620 L1310 634 L1294 648 L1272 636 Z"/><path d="M860 600 L878 610 L866 624 L846 612 Z"/></g>
    <g opacity=".9">
      <ellipse class="foliage-3" cx="842" cy="648" rx="30" ry="20"/><ellipse class="foliage-2" cx="866" cy="672" rx="22" ry="15"/><ellipse class="foliage-1" cx="834" cy="704" rx="22" ry="13"/>
      <ellipse class="foliage-3" cx="1148" cy="548" rx="26" ry="18"/><ellipse class="foliage-3" cx="1226" cy="664" rx="34" ry="22"/><ellipse class="foliage-2" cx="892" cy="726" rx="34" ry="20"/>
      <ellipse class="foliage-2" cx="1262" cy="716" rx="30" ry="17"/><ellipse class="foliage-3" cx="1206" cy="612" rx="22" ry="14"/><ellipse class="foliage-1" cx="1300" cy="690" rx="22" ry="13"/>
    </g>
    <g fill="none" stroke="var(--c-stone2)" stroke-width="2.6" opacity=".6"><path d="M1090 606 h26 v12 h-26 Z M1120 606 h26 v12 h-26 Z M1074 622 h26 v12 h-26 Z M1104 622 h26 v12 h-26 Z M1134 622 h26 v12 h-26 Z M1090 638 h26 v12 h-26 Z M1120 638 h26 v12 h-26 Z M1058 654 h26 v12 h-26 Z M1146 638 h26 v12 h-26 Z M1130 654 h26 v12 h-26 Z"/></g>
    <g fill="none" stroke="var(--c-stone2)" stroke-width="1.8" opacity=".4"><path d="M1058 658 h26 v9 h-26 Z M1086 644 h24 v10 h-24 Z M1150 654 h22 v11 h-22 Z"/></g>
    <rect x="900" y="412" width="306" height="22" fill="var(--c-stone)"/>
    <rect x="900" y="412" width="306" height="5" fill="var(--c-light)" opacity=".5"/>
    <rect x="900" y="432" width="306" height="4" fill="var(--c-stone2)" opacity=".65"/>
    <g stroke="var(--c-stone2)" stroke-width="1.8" opacity=".55" fill="none"><path d="M900 423 H1206 M930 412 V434 M966 412 V434 M1002 412 V434 M1038 412 V434 M1074 412 V434 M1110 412 V434 M1146 412 V434 M1182 412 V434"/></g>
    <rect x="866" y="400" width="42" height="30" fill="var(--c-stone)"/>
    <rect x="866" y="400" width="42" height="5" fill="var(--c-light)" opacity=".5"/>
    <path d="M866 400 h6 v-5 h7 v5 h7 v-5 h7 v5 h7 v-5 h8 v5 Z" fill="var(--c-stone)"/>
    <rect x="1170" y="392" width="68" height="32" fill="var(--c-stone)"/>
    <rect x="1170" y="392" width="68" height="5" fill="var(--c-light)" opacity=".5"/>
    <path d="M1170 392 h7 v-5 h7 v5 h8 v-5 h7 v5 h7 v-5 h7 v5 h7 v-5 h7 v5 h7 v-5 h7 v5 Z" fill="var(--c-stone)"/>
    <g fill="var(--c-light)">
      <rect x="855" y="372" width="5" height="30"/><rect x="865.4" y="372" width="5" height="30"/><rect x="875.8" y="372" width="5" height="30"/><rect x="886.2" y="372" width="5" height="30"/><rect x="896.6" y="372" width="5" height="30"/><rect x="907" y="372" width="5" height="30"/>
      <rect x="820" y="384" width="5" height="16"/><rect x="830" y="384" width="5" height="16"/><rect x="840" y="384" width="5" height="16"/>
    </g>
    <g fill="var(--c-stone2)"><rect x="852" y="368" width="64" height="5"/><rect x="852" y="400" width="64" height="3"/><rect x="818" y="380" width="32" height="5"/><rect x="818" y="398" width="32" height="3"/></g>
    <path d="M848 368 L884 342 L920 368 Z" fill="var(--c-light)"/>
    <path d="M856 366 L884 348 L912 366 Z" fill="var(--c-stone2)" opacity=".35"/>
    <path d="M820 380 L836 366 L852 380 Z" fill="var(--c-light)"/>
    <g transform="translate(1032 420) scale(1.22) translate(-1032 -420)">
      <rect x="932" y="398" width="200" height="10" fill="var(--c-stone)"/>
      <rect x="926" y="406" width="212" height="8" fill="var(--c-stone2)" opacity=".7"/>
      <rect x="930" y="392" width="204" height="6" fill="var(--c-stone2)" opacity=".75"/>
      ${backColumns}
      ${columns}
      <rect x="932" y="318" width="200" height="16" fill="var(--c-light)"/>
      <rect x="932" y="330" width="200" height="4" fill="var(--c-stone2)" opacity=".6"/>
      <g fill="var(--c-stone2)" opacity=".75">${triglyphs}</g>
      <path d="M932 318 L1032 286 L1132 318 Z" fill="var(--c-light)"/>
      <path d="M950 316 L1032 292 L1114 316 Z" fill="var(--c-stone2)" opacity=".38"/>
      <g fill="var(--c-stone2)" opacity=".7"><rect x="958" y="310" width="10" height="8"/><rect x="988" y="304" width="10" height="14"/><rect x="1024" y="298" width="12" height="20"/><rect x="1064" y="304" width="10" height="14"/><rect x="1094" y="310" width="10" height="8"/></g>
      <g class="night-gold"><rect x="932" y="318" width="200" height="16"/><path d="M932 318 L1032 286 L1132 318 Z"/><rect x="938" y="334" width="188" height="66"/></g>
    </g>
    <g>
      <rect x="1176" y="368" width="48" height="24" fill="var(--c-light)"/>
      <g fill="var(--c-stone)"><rect x="1179" y="370" width="4" height="20"/><rect x="1188" y="370" width="4" height="20"/><rect x="1197" y="370" width="4" height="20"/><rect x="1206" y="370" width="4" height="20"/><rect x="1215" y="370" width="4" height="20"/></g>
      <rect x="1174" y="364" width="52" height="5" fill="var(--c-light)"/>
      <path d="M1172 362 L1200 348 L1228 362 Z" fill="var(--c-light)"/>
      <path d="M1178 360 L1200 351 L1222 360 Z" fill="var(--c-stone2)" opacity=".4"/>
    </g>
    <g>
      <rect x="930" y="398" width="16" height="24" fill="var(--c-stone2)"/>
      <path d="M934 398 L932 378 L938 366 L944 378 L942 398 Z" fill="var(--c-stone2)"/>
      <path d="M938 366 L942 350 L946 366 Z" fill="var(--c-accent)"/>
      <path d="M944 358 V400" stroke="var(--c-stone2)" stroke-width="2.6"/>
      <path d="M944 356 L950 362 L944 366 Z" fill="var(--c-accent)"/>
      <circle cx="928" cy="382" r="9" fill="var(--c-accent2)"/><circle cx="928" cy="382" r="9" fill="none" stroke="var(--c-accent)" stroke-width="2.4"/><circle cx="928" cy="382" r="3" fill="var(--c-accent)"/>
      <circle class="lamp" cx="928" cy="382" r="2.4"/>
    </g>
    <g>
      <path d="M1256 420 V340" stroke="var(--c-stone2)" stroke-width="3.4"/>
      <path d="M1256 342 H1300 V360 H1256 Z" fill="var(--c-blue)"/>
      <path d="M1256 348 H1300 M1256 354 H1300" stroke="var(--c-white)" stroke-width="4"/>
      <path d="M1256 342 H1272 V360 H1256 Z" fill="var(--c-blue)"/>
      <path d="M1264 342 V360 M1256 351 H1272" stroke="var(--c-white)" stroke-width="3"/>
    </g>
    ${stairs}
    ${person(1010, 736, 0.5, "var(--c-dark)")}
    ${person(986, 686, 0.46, "var(--c-bloom)")}
    ${person(966, 630, 0.44, "var(--c-dark)")}
    ${person(950, 560, 0.42, "var(--c-blue)")}
    ${person(940, 500, 0.4, "var(--c-dark)")}
    ${person(930, 452, 0.38, "var(--c-bloom)")}
  </g>
  <g id="l-city-mid">
    ${leftHouses}
    ${rightHouses}
    ${plakaChurch}
    ${cypress(776, 758, 0.86)}
    ${bush(846, 762, 1)}
    ${roundTree(1140, 762, 0.62)}
  </g>
  <g id="l-city-near"></g>
  <g id="l-city-front">
    <rect x="-40" y="754" width="1680" height="150" fill="var(--c-ground)"/>
    <rect x="-40" y="754" width="1680" height="48" fill="var(--c-light)" opacity=".24"/>
    <rect x="-40" y="864" width="1680" height="40" fill="var(--c-ground2)" opacity=".4"/>
    <path d="M-40 760 H1640" stroke="var(--c-light)" stroke-width="4" opacity=".4"/>
    <path d="M-40 806 C 240 794 520 810 800 802 C 1080 794 1360 808 1640 800" fill="none" stroke="var(--c-ground2)" stroke-width="3" opacity=".42"/>
    <path d="M-40 862 C 300 850 620 864 900 858 C 1180 852 1420 862 1640 856" fill="none" stroke="var(--c-ground2)" stroke-width="3" opacity=".35"/>
    <g stroke="var(--c-ground2)" stroke-width="2" opacity=".3"><path d="M120 760 L90 806 M330 760 L310 806 M540 760 L530 806 M760 760 L760 806 M980 760 L990 806 M1200 760 L1220 806 M1420 760 L1450 806 M1600 760 L1630 806 M180 860 L140 900 M420 860 L400 900 M660 860 L650 900 M900 860 L900 900 M1140 860 L1160 900 M1380 860 L1420 900 M1590 860 L1640 900"/></g>
    ${rocks}
    ${puddles([[770, 886, 42, 7], [1006, 880, 60, 9], [1180, 890, 36, 6], [300, 884, 46, 7]])}
    <g>
      <rect x="250" y="786" width="168" height="34" rx="4" fill="var(--c-house)"/>
      <rect x="242" y="778" width="184" height="10" rx="4" fill="var(--c-stone2)"/>
      <rect x="250" y="818" width="168" height="6" rx="2" fill="var(--c-stone2)" opacity=".6"/>
      <g fill="var(--c-accent2)"><ellipse cx="268" cy="772" rx="24" ry="14"/><ellipse cx="300" cy="764" rx="28" ry="16"/><ellipse cx="338" cy="768" rx="26" ry="16"/><ellipse cx="374" cy="772" rx="24" ry="13"/></g>
      <g fill="var(--c-bloom)"><circle cx="258" cy="766" r="6"/><circle cx="280" cy="758" r="7"/><circle cx="310" cy="752" r="7"/><circle cx="330" cy="762" r="6"/><circle cx="356" cy="756" r="7"/><circle cx="380" cy="766" r="6"/><circle cx="392" cy="774" r="5"/><circle cx="244" cy="778" r="5"/></g>
      <g fill="var(--c-blue)"><rect x="404" y="790" width="6" height="42"/><rect x="384" y="790" width="46" height="6" rx="2"/><path d="M378 790 Q 407 748 436 790 Z"/></g>
      <g fill="var(--c-stone2)"><rect x="412" y="832" width="40" height="5" rx="2"/><rect x="416" y="837" width="4" height="16"/><rect x="444" y="837" width="4" height="16"/></g>
      <g fill="var(--c-blue)"><rect x="396" y="822" width="18" height="5" rx="2"/><rect x="398" y="827" width="4" height="24"/><rect x="408" y="827" width="4" height="24"/><rect x="450" y="822" width="18" height="5" rx="2"/><rect x="452" y="827" width="4" height="24"/><rect x="462" y="827" width="4" height="24"/></g>
      <path d="M262 790 h44 v22 h-44 Z M318 790 h64 v22 h-64 Z" fill="var(--c-arch)" opacity=".75"/>
      <g class="lights-layer" fill="#ffd98a"><path d="M264 792 h40 v18 h-40 Z M320 792 h60 v18 h-60 Z"/></g>
      <g fill="var(--c-light)"><circle cx="284" cy="790" r="4"/><circle cx="336" cy="790" r="4"/><circle cx="356" cy="790" r="4"/></g>
    </g>
    ${roundTree(566, 786, 0.92)}
    ${roundTree(1336, 782, 0.86)}
    ${roundTree(1492, 794, 1.0)}
    ${roundTree(1606, 778, 0.7)}
    ${cypress(1256, 770, 0.9)}
    ${cypress(1562, 772, 0.96)}
    ${bush(716, 774, 0.9)}
    ${bush(1150, 776, 0.8)}
    ${bush(48, 786, 0.95)}
    <g transform="translate(980 884)">
      <ellipse cx="0" cy="6" rx="16" ry="4" fill="var(--c-dark)" opacity=".2"/>
      <path d="M-12 2 C -12 -8 4 -10 10 -4 C 14 -10 20 -10 22 -2 L22 6 H-12 Z" fill="var(--c-house)"/>
      <path d="M-6 -8 L-4 -18 L2 -8 Z M14 -8 L16 -18 L20 -8 Z" fill="var(--c-house)"/>
      <path d="M22 0 C 28 -2 30 -8 28 -12" fill="none" stroke="var(--c-house)" stroke-width="3" stroke-linecap="round"/>
    </g>
    ${person(880, 846, 0.9)}
    ${person(920, 850, 0.76)}
    ${person(1062, 834, 0.84)}
    ${person(620, 858, 0.86)}
    ${person(658, 864, 0.72)}
    ${person(1190, 854, 0.88)}
    ${person(1396, 870, 0.8)}
    ${person(512, 834, 0.82, "var(--c-blue)")}
    ${person(548, 838, 0.68, "var(--c-bloom)")}
    ${person(750, 828, 0.8)}
    ${person(1300, 842, 0.74, "var(--c-blue)")}
    ${person(1536, 850, 0.84)}
    ${person(166, 894, 0.82, "var(--c-blue)")}
    ${person(206, 896, 0.68)}
    <g fill="var(--c-stone2)"><ellipse cx="714" cy="892" rx="6" ry="4"/><circle cx="718" cy="888" r="2.8"/><ellipse cx="732" cy="896" rx="5.4" ry="3.8"/><circle cx="736" cy="892" r="2.6"/><ellipse cx="1260" cy="896" rx="5.6" ry="3.8"/><circle cx="1264" cy="892" r="2.6"/></g>
    <g transform="translate(1032 880)">
      <path d="M0 0 V-28" stroke="var(--c-stone2)" stroke-width="3"/>
      <path d="M0 -28 H26 V-12 H0 Z" fill="var(--c-blue)"/><path d="M0 -24 H26 M0 -16 H26" stroke="var(--c-white)" stroke-width="3.4"/>
      <rect x="-10" y="0" width="20" height="5" rx="2.4" fill="var(--c-stone2)"/>
    </g>
  </g>`;
}
function istanbulArt() {
  const random = rng(1453);
  let hagiaWindows = "";
  for (let i = 0; i < 8; i += 1) {
    const wx = 820 + i * 21;
    hagiaWindows += `<path d="M${wx} 696 V666 Q${wx + 7} 652 ${wx + 14} 666 V696 Z"/>`;
  }
  let drumWindows = "";
  for (let i = 0; i < 7; i += 1) {
    const wx = 836 + i * 18;
    drumWindows += `<path d="M${wx} 624 V606 Q${wx + 5} 594 ${wx + 10} 606 V624 Z"/>`;
  }
  let blueWindows = "";
  for (let i = 0; i < 7; i += 1) {
    const wx = 1156 + i * 22;
    blueWindows += `<path d="M${wx} 704 V678 Q${wx + 5.5} 666 ${wx + 11} 678 V704 Z"/>`;
  }
  let blueDrum = "";
  for (let i = 0; i < 5; i += 1) {
    const wx = 1190 + i * 17;
    blueDrum += `<path d="M${wx} 656 V642 Q${wx + 4.5} 632 ${wx + 9} 642 V656 Z"/>`;
  }
  let galataWindows = "";
  for (let i = 0; i < 4; i += 1) galataWindows += `<rect class="win-lit" x="584" y="${662 + i * 20}" width="8" height="11" rx="2"/>`;
  let quayShimmer = "";
  for (let i = 0; i < 8; i += 1) {
    const sx = 1080 + random() * 420;
    const sy = 788 + random() * 84;
    quayShimmer += `<path d="M${n(sx)} ${n(sy)} h${n(30 + random() * 46)}" stroke="var(--c-light)" stroke-width="3" stroke-linecap="round" opacity=".24"/>`;
  }
  let hillTown = "";
  const townSpecs = [[30, 646, 46, 34, "var(--c-mid)"], [82, 642, 40, 28, "var(--c-mid2)"], [130, 636, 50, 40, "var(--c-mid)"], [186, 632, 44, 34, "var(--c-mid2)"], [236, 634, 40, 28, "var(--c-mid)"], [284, 638, 48, 36, "var(--c-mid2)"], [338, 646, 42, 28, "var(--c-mid)"], [432, 652, 40, 26, "var(--c-mid2)"], [480, 658, 46, 28, "var(--c-mid)"], [1334, 650, 44, 30, "var(--c-mid)"], [1384, 644, 50, 38, "var(--c-mid2)"], [1442, 642, 44, 32, "var(--c-mid)"], [1494, 638, 50, 42, "var(--c-mid2)"], [1552, 644, 46, 34, "var(--c-mid)"], [1604, 650, 44, 36, "var(--c-mid2)"]];
  for (const [tx, ty, tw, th, fill] of townSpecs) {
    hillTown += `<rect x="${tx}" y="${n(ty - th)}" width="${tw}" height="${n(th + 14)}" fill="${fill}"/>`;
    hillTown += `<path d="M${tx - 3} ${n(ty - th + 2)} L${n(tx + tw / 2)} ${n(ty - th - 14)} L${tx + tw + 3} ${n(ty - th + 2)} Z" fill="var(--c-roof)"/>`;
    hillTown += `<g fill="var(--c-arch)" opacity=".5"><rect x="${tx + 8}" y="${n(ty - th + 10)}" width="6" height="9"/><rect x="${n(tx + tw * 0.45)}" y="${n(ty - th + 10)}" width="6" height="9"/><rect x="${tx + tw - 14}" y="${n(ty - th + 10)}" width="6" height="9"/></g>`;
    hillTown += `<rect x="${n(tx + tw * 0.7)}" y="${n(ty - th - 16)}" width="7" height="12" fill="var(--c-stone2)"/>`;
  }
  for (const [cx, cy, cs] of [[14, 650, 0.9], [368, 648, 0.82], [548, 664, 0.86], [1290, 654, 0.84], [1416, 644, 0.76], [1524, 642, 0.9], [1628, 654, 0.8]]) {
    hillTown += `<g transform="translate(${cx} ${cy}) scale(${cs})"><path d="M0 0 C-12 -30 -10 -70 0 -96 C10 -70 12 -30 0 0 Z" fill="var(--c-tree)"/><path d="M-2 0 C-8 -30 -8 -62 -1 -86 C2 -60 2 -30 2 0 Z" fill="var(--c-light)" opacity=".12"/></g>`;
  }
  return `
  <g id="l-city-back">
    ${hill([[-40, 650], [160, 628], [360, 644], [560, 662], [760, 674], [1000, 670], [1240, 656], [1460, 640], [1640, 652]], 780, "var(--c-far)")}
    ${hill([[-40, 700], [240, 680], [500, 694], [760, 704], [1040, 692], [1320, 698], [1640, 684]], 780, "var(--c-far2)", { opacity: 0.82 })}
    ${hillTown}
    <g stroke="var(--c-far)" fill="none" opacity=".85">
      <path d="M40 612 H520" stroke-width="4"/>
      <path d="M160 612 V560 M400 612 V560" stroke-width="5"/>
      <path d="M40 612 Q 100 574 160 560 Q 280 606 400 560 Q 460 574 520 612" stroke-width="2.6"/>
    </g>
  </g>
  <g id="l-city-far">
    <g>
      <rect x="572" y="648" width="36" height="96" rx="4" fill="var(--c-stone)"/>
      <rect x="572" y="648" width="11" height="96" rx="4" fill="var(--c-light)" opacity=".28"/>
      <rect x="568" y="640" width="44" height="10" fill="var(--c-stone2)"/>
      <path d="M566 642 L590 598 L614 642 Z" fill="var(--c-dome2)"/>
      <path d="M590 598 V584" stroke="var(--c-accent)" stroke-width="2.6"/>
      ${galataWindows}
    </g>
    <ellipse class="lamp-glow" cx="890" cy="560" rx="180" ry="120" opacity=".6"/>
    ${minaret(740, 744, 384, 1)}
    ${minaret(774, 744, 402, 0.86)}
    ${minaret(1006, 744, 402, 0.86)}
    ${minaret(1036, 744, 388, 1)}
    <g>
      <path d="M772 660 C 772 628 800 612 824 618 L 824 660 Z" fill="var(--c-wall2)"/>
      <path d="M1008 660 C 1008 628 980 612 956 618 L 956 660 Z" fill="var(--c-wall2)"/>
      <rect x="796" y="628" width="188" height="116" fill="var(--c-wall)"/>
      <rect x="796" y="628" width="188" height="8" fill="var(--c-light)" opacity=".35"/>
      <rect x="796" y="676" width="188" height="6" fill="var(--c-wall2)" opacity=".7"/>
      <g fill="var(--c-stone2)"><rect x="784" y="642" width="14" height="102"/><rect x="982" y="642" width="14" height="102"/><rect x="846" y="630" width="7" height="114" opacity=".5"/><rect x="926" y="630" width="7" height="114" opacity=".5"/></g>
      <g fill="var(--c-glass)">${hagiaWindows}</g>
      <g class="lights-layer" fill="#ffd98a">${hagiaWindows}</g>
      <rect x="824" y="596" width="132" height="36" fill="var(--c-stone)"/>
      <g fill="var(--c-arch)">${drumWindows}</g>
      <g class="lights-layer" fill="#ffd98a">${drumWindows}</g>
      <path d="M822 598 C 822 534 854 500 890 498 C 926 500 958 534 958 598 Z" fill="var(--c-dome)"/>
      <g fill="none" stroke="var(--c-dome2)" stroke-width="2.4" opacity=".7"><path d="M838 598 C 838 544 862 512 890 500 M866 598 C 866 540 878 510 890 500 M914 598 C 914 540 902 510 890 500 M942 598 C 942 544 918 512 890 500"/></g>
      <rect x="881" y="478" width="18" height="22" fill="var(--c-stone2)"/>
      <path d="M879 480 Q 890 464 901 480 Z" fill="var(--c-dome)"/>
      <path d="M890 466 V442 M884 451 H896" stroke="var(--c-accent2)" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M878 458 q 12 9 24 0" fill="none" stroke="var(--c-accent2)" stroke-width="3" stroke-linecap="round"/>
      <circle cx="890" cy="438" r="3.8" fill="var(--c-accent2)"/>
      <path d="M824 599 H956 M824 603 H956" stroke="var(--c-stone2)" stroke-width="2.4" opacity=".6"/>
      <path d="M820 660 V640 Q832 626 844 640 V660 Z M948 660 V640 Q936 626 924 640 V660 Z" fill="var(--c-glass)" opacity=".85"/>
      <g class="lights-layer" fill="#ffd98a"><path d="M820 660 V640 Q832 626 844 640 V660 Z M948 660 V640 Q936 626 924 640 V660 Z"/></g>
      <path d="M874 744 V712 Q890 692 906 712 V744 Z" fill="var(--c-arch)"/>
      <g class="lights-layer" fill="#ffd98a"><path d="M874 744 V712 Q890 692 906 712 V744 Z"/></g>
    </g>
    ${minaret(1112, 744, 436, 0.72)}
    ${minaret(1138, 744, 408, 0.78)}
    ${minaret(1322, 744, 408, 0.78)}
    ${minaret(1348, 744, 436, 0.72)}
    <g>
      <path d="M1110 676 C 1110 648 1134 634 1156 640 L 1156 676 Z" fill="var(--c-stone2)"/>
      <path d="M1350 676 C 1350 648 1326 634 1304 640 L 1304 676 Z" fill="var(--c-stone2)"/>
      <rect x="1136" y="660" width="188" height="84" fill="var(--c-stone)"/>
      <rect x="1136" y="660" width="188" height="6" fill="var(--c-light)" opacity=".4"/>
      <g fill="var(--c-glass)">${blueWindows}</g>
      <g class="lights-layer" fill="#ffd98a">${blueWindows}</g>
      <rect x="1176" y="636" width="108" height="28" fill="var(--c-stone2)"/>
      <g fill="var(--c-arch)">${blueDrum}</g>
      <g class="lights-layer" fill="#ffd98a">${blueDrum}</g>
      <path d="M1174 638 C 1174 588 1202 562 1230 560 C 1258 562 1286 588 1286 638 Z" fill="var(--c-dome)"/>
      <path d="M1196 638 C 1196 600 1214 574 1230 562 M1230 638 V562 M1264 638 C 1264 600 1246 574 1230 562" fill="none" stroke="var(--c-dome2)" stroke-width="2.2" opacity=".65"/>
      <rect x="1222" y="542" width="16" height="20" fill="var(--c-stone2)"/>
      <path d="M1220 544 Q 1230 530 1240 544 Z" fill="var(--c-dome)"/>
      <path d="M1230 530 V506 M1224 515 H1236" stroke="var(--c-accent2)" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M1218 522 q 12 9 24 0" fill="none" stroke="var(--c-accent2)" stroke-width="2.8" stroke-linecap="round"/>
      <circle cx="1230" cy="502" r="3.6" fill="var(--c-accent2)"/>
      <g fill="var(--c-arch)" opacity=".75"><path d="M1146 728 V712 Q1152 702 1158 712 V728 Z M1174 728 V712 Q1180 702 1186 712 V728 Z M1298 728 V712 Q1304 702 1310 712 V728 Z M1318 728 V712 Q1324 702 1330 712 V728 Z"/></g>
      <g class="lights-layer" fill="#ffd98a"><path d="M1146 728 V712 Q1152 702 1158 712 V728 Z M1174 728 V712 Q1180 702 1186 712 V728 Z M1298 728 V712 Q1304 702 1310 712 V728 Z M1318 728 V712 Q1324 702 1330 712 V728 Z"/></g>
    </g>
  </g>
  <g id="l-city-mid">
    <rect x="-40" y="736" width="1680" height="20" fill="var(--c-quay)"/>
    <path d="M-40 740 H1640" stroke="var(--c-light)" stroke-width="3" opacity=".3"/>
    ${roundTree(522, 762, 0.6)}
    ${roundTree(692, 758, 0.48)}
    ${roundTree(1408, 762, 0.62)}
    ${roundTree(1548, 768, 0.7)}
    ${lampPost(486, 752, 0.8, { side: 1 })}
    ${lampPost(1444, 752, 0.8, { side: -1 })}
    ${person(726, 754, 0.76)}
    ${person(764, 754, 0.64)}
    ${person(566, 754, 0.72, "var(--c-accent)")}
    ${person(606, 754, 0.6)}
    ${person(838, 754, 0.7, "var(--c-accent2)")}
    ${person(1228, 754, 0.66)}
    ${lampPost(1090, 754, 0.78, { side: 1 })}
    <g stroke="var(--c-dark)" stroke-width="1.8" fill="none" opacity=".8"><path d="M560 734 L524 690 M832 734 L866 688 M1222 734 L1190 694"/></g>
    <g fill="var(--c-accent2)"><rect x="538" y="748" width="12" height="8" rx="2"/><rect x="846" y="750" width="12" height="8" rx="2"/></g>
  </g>
  <g id="l-city-near"></g>
  <g id="l-city-front">
    <defs>
      <linearGradient id="istanbul-water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--c-water)"/><stop offset="1" stop-color="var(--c-water2)"/></linearGradient>
    </defs>
    <rect x="-40" y="752" width="1680" height="150" fill="url(#istanbul-water)"/>
    <path d="M-40 756 H1640" stroke="var(--c-light)" stroke-width="3" opacity=".3"/>
    ${quayShimmer}
    <g fill="none" stroke="var(--c-light)" stroke-width="2.4" stroke-linecap="round" opacity=".8"><path d="M300 800 q 8 -8 16 0 q 8 -8 16 0 M700 830 q 7 -7 14 0 q 7 -7 14 0 M1080 786 q 8 -8 16 0 q 8 -8 16 0 M1180 858 q 6 -6 12 0 q 6 -6 12 0 M1460 810 q 7 -7 14 0 q 7 -7 14 0"/></g>
    <g transform="translate(1338 792)">
      <ellipse cx="0" cy="10" rx="46" ry="8" fill="var(--c-stone2)"/>
      <path d="M-32 6 C -28 -10 28 -10 32 6 Z" fill="var(--c-stone)"/>
      <rect x="-14" y="-44" width="28" height="48" fill="var(--c-stone)"/>
      <rect x="-14" y="-44" width="8" height="48" fill="var(--c-light)" opacity=".35"/>
      <rect x="-18" y="-56" width="36" height="12" fill="var(--c-stone2)"/>
      <path d="M-23 -56 Q 0 -86 23 -56 Z" fill="var(--c-dome2)"/>
      <path d="M0 -82 V-106" stroke="var(--c-accent2)" stroke-width="2.6"/>
      <circle cx="0" cy="-108" r="3.4" fill="var(--c-accent2)"/>
      <path d="M-6 -24 V-36 Q0 -44 6 -36 V-24 Z" fill="var(--c-arch)"/>
      <path d="M-2 -34 h4 v12 h-4 Z" fill="var(--c-accent)"/>
      <g class="lights-layer" fill="#ffd98a"><path d="M-6 -24 V-36 Q0 -44 6 -36 V-24 Z"/></g>
    </g>
    <g transform="translate(420 842)">
      <ellipse cx="0" cy="12" rx="62" ry="6" fill="var(--c-water2)" opacity=".45"/>
      <path d="M-58 0 H58 L46 14 H-46 Z" fill="var(--c-accent2)"/>
      <path d="M-58 0 H58 L54 5 H-56 Z" fill="var(--c-dark)" opacity=".4"/>
      <path d="M-30 0 L-24 -22 L18 -22 L28 0 Z" fill="var(--c-stone)"/>
      <rect class="win-lit" x="-20" y="-17" width="14" height="9" rx="2"/><rect class="win-lit" x="0" y="-17" width="14" height="9" rx="2"/>
      <path d="M20 -22 V-44" stroke="var(--c-dark)" stroke-width="3"/><path d="M22 -44 L42 -38 L22 -32 Z" fill="var(--c-accent)"/>
    </g>
    <g transform="translate(1016 840)">
      <g class="city-bob" style="--bob-dur:6.6s">
        <ellipse cx="0" cy="14" rx="96" ry="7" fill="var(--c-water2)" opacity=".45"/>
        <path d="M-94 -2 H90 L74 16 H-74 Z" fill="var(--c-light)"/>
        <path d="M-94 -2 H90 L86 4 H-92 Z" fill="var(--c-accent)"/>
        <rect x="-62" y="-24" width="100" height="22" rx="4" fill="var(--c-stone)"/>
        <rect x="-46" y="-42" width="66" height="18" rx="4" fill="var(--c-stone2)"/>
        <g class="win-glass"><rect x="-54" y="-19" width="15" height="11" rx="2"/><rect x="-34" y="-19" width="15" height="11" rx="2"/><rect x="-14" y="-19" width="15" height="11" rx="2"/><rect x="6" y="-19" width="15" height="11" rx="2"/><rect x="-40" y="-38" width="13" height="10" rx="2"/><rect x="-22" y="-38" width="13" height="10" rx="2"/><rect x="-4" y="-38" width="13" height="10" rx="2"/></g>
        <g class="win-lit"><rect x="-54" y="-19" width="15" height="11" rx="2"/><rect x="-34" y="-19" width="15" height="11" rx="2"/><rect x="-14" y="-19" width="15" height="11" rx="2"/><rect x="6" y="-19" width="15" height="11" rx="2"/><rect x="-40" y="-38" width="13" height="10" rx="2"/><rect x="-22" y="-38" width="13" height="10" rx="2"/><rect x="-4" y="-38" width="13" height="10" rx="2"/></g>
        <rect x="48" y="-36" width="10" height="34" rx="2" fill="var(--c-stone2)"/>
        <rect x="32" y="-56" width="3" height="22" fill="var(--c-dark)"/>
        <path d="M35 -56 L58 -50 L35 -44 Z" fill="var(--c-accent)"/>
      </g>
    </g>
    ${sailboat(1348, 846, 0.7, { flip: true })}
    <g>
      <rect x="-40" y="866" width="1680" height="40" fill="var(--c-quay)"/>
      <path d="M-40 868 H1640" stroke="var(--c-light)" stroke-width="4" opacity=".55"/>
      <g stroke="var(--c-ground2)" stroke-width="2" opacity=".4"><path d="M-40 886 H1640 M120 870 v30 M280 870 v30 M440 870 v30 M600 870 v30 M760 870 v30 M920 870 v30 M1080 870 v30 M1240 870 v30 M1400 870 v30 M1560 870 v30"/></g>
      <g fill="var(--c-stone2)">
        <rect x="-20" y="858" width="8" height="16"/><rect x="60" y="858" width="8" height="16"/><rect x="120" y="857" width="46" height="5" rx="2"/><rect x="126" y="862" width="5" height="12"/><rect x="155" y="862" width="5" height="12"/>
        <rect x="1530" y="857" width="46" height="5" rx="2"/><rect x="1536" y="862" width="5" height="12"/><rect x="1565" y="862" width="5" height="12"/>
      </g>
      ${lampPost(250, 892, 1.0, { side: 1 })}
      ${lampPost(1370, 892, 1.0, { side: -1 })}
      ${person(340, 886, 0.86)}
      ${person(378, 890, 0.72)}
      ${person(660, 882, 0.9)}
      ${person(700, 886, 0.74)}
      ${person(880, 890, 0.8)}
      ${person(1220, 884, 0.86)}
      ${person(1460, 888, 0.76)}
      <g fill="var(--c-stone2)"><ellipse cx="1130" cy="894" rx="6" ry="4"/><circle cx="1134" cy="890" r="2.8"/><ellipse cx="1152" cy="886" rx="6" ry="4"/><circle cx="1156" cy="882" r="2.8"/></g>
    </g>
    <ellipse id="l-lake-reflection" cx="0" cy="838" rx="68" ry="108" fill="url(#l-glow-reflection)"/>
  </g>`;
}

function moscowArt() {
  const random = rng(1565);
  let star = "";
  for (let i = 0; i < 10; i += 1) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const r = i % 2 === 0 ? 14 : 6;
    star += `${i === 0 ? "M" : "L"}${n(1368 + Math.cos(a) * r)} ${n(446 + Math.sin(a) * r)} `;
  }
  star += "Z";
  const tower = (x, w, top, base, fill, dome, stripe, dw, dh) => {
    let out = `<rect x="${n(x - w / 2)}" y="${n(top)}" width="${n(w)}" height="${n(base - top)}" fill="${fill}"/>`;
    out += `<rect x="${n(x - w / 2)}" y="${n(top)}" width="${n(w * 0.26)}" height="${n(base - top)}" fill="var(--c-light)" opacity=".16"/>`;
    out += `<rect x="${n(x + w * 0.3)}" y="${n(top)}" width="${n(w * 0.2)}" height="${n(base - top)}" fill="var(--c-dark)" opacity=".12"/>`;
    out += `<rect x="${n(x - w * 0.4)}" y="${n(top + 8)}" width="${n(w * 0.8)}" height="5" rx="1" fill="var(--c-trim)" opacity=".9"/>`;
    out += `<path d="M${n(x - w * 0.44)} ${n(top + 24)} Q${n(x)} ${n(top + 2)} ${n(x + w * 0.44)} ${n(top + 24)}" fill="none" stroke="var(--c-trim)" stroke-width="4"/>`;
    out += `<path d="M${n(x - 6)} ${n(top + 64)} V${n(top + 42)} Q${n(x)} ${n(top + 30)} ${n(x + 6)} ${n(top + 42)} V${n(top + 64)} Z" class="win-lit"/>`;
    out += facade(x - w * 0.3, top + 72, w * 0.6, Math.max(20, base - top - 96), { cols: 2, rows: Math.max(1, Math.floor((base - top - 96) / 46)), mx: 2, my: 3, gx: 4, gy: 8, lit: 0.4, seed: Math.round(x * 3) });
    out += onionDome(x, top, dw, dh, dome, stripe);
    return out;
  };
  let cobbles = "";
  for (let i = 0; i < 44; i += 1) {
    cobbles += `<ellipse cx="${n(-20 + random() * 1680)}" cy="${n(806 + random() * 84)}" rx="${n(9 + random() * 12)}" ry="${n(2 + random() * 2)}" fill="var(--c-ground2)" opacity=".5"/>`;
  }
  let slabs = "";
  for (let i = 0; i < 16; i += 1) {
    slabs += `<path d="M${-40 + i * 108} 758 L${-70 + i * 108} 902"/>`;
  }
  let merlons = "";
  for (let mx = 1150; mx < 1640; mx += 26) merlons += `<rect x="${mx}" y="644" width="15" height="14" fill="var(--c-brick)"/><rect x="${mx}" y="644" width="15" height="4" fill="var(--c-brick2)" opacity=".6"/>`;
  let gumArches = arcade(36, 664, 330, 58, 12, "var(--c-arch)", 0.62);
  let gumLit = arcade(36, 664, 330, 58, 12, "#ffd98a", 0.62);
  let gumUpper = "";
  for (let gx = 44; gx < 362; gx += 24) {
    gumUpper += `<path class="win-glass" d="M${gx} 644 V614 Q${gx + 8} 602 ${gx + 16} 614 V644 Z"/><path class="win-lit" d="M${gx} 644 V614 Q${gx + 8} 602 ${gx + 16} 614 V644 Z"/>`;
  }
  let wallCourses = "";
  for (const wy of [682, 700, 718, 736]) wallCourses += `<path d="M1146 ${wy} H1640"/>`;
  let wallSeams = "";
  for (let wx = 1200; wx < 1640; wx += 58) wallSeams += `<path d="M${wx} 656 V748"/>`;
  return `
  <g id="l-city-back">
    ${ridge([[-40, 640], [220, 610], [460, 628], [700, 652], [960, 660], [1220, 642], [1460, 624], [1640, 638]], 776, "var(--c-far)")}
    ${ridge([[-40, 692], [270, 668], [540, 686], [820, 698], [1100, 684], [1380, 694], [1640, 678]], 776, "var(--c-far2)", { opacity: 0.82 })}
    <g fill="var(--c-far2)" opacity=".72">
      <rect x="30" y="620" width="44" height="120"/><rect x="78" y="600" width="34" height="140"/><rect x="300" y="610" width="46" height="130"/>
      <rect x="470" y="616" width="40" height="124"/><rect x="1500" y="606" width="42" height="134"/>
    </g>
  </g>
  <g id="l-city-far">
    <g>
      <rect x="20" y="556" width="356" height="190" fill="var(--c-white)"/>
      <rect x="20" y="556" width="14" height="190" fill="var(--c-light)" opacity=".5"/>
      <rect x="356" y="556" width="20" height="190" fill="var(--c-dark)" opacity=".14"/>
      <rect x="14" y="546" width="368" height="14" fill="var(--c-stone2)"/>
      <rect x="14" y="546" width="368" height="5" fill="var(--c-light)" opacity=".6"/>
      <path d="M20 590 H376 M20 652 H376 M20 722 H376" stroke="var(--c-stone2)" stroke-width="2.4" opacity=".55"/>
      ${gumUpper}
      ${gumArches}
      <g class="lights-layer" fill="#ffd98a">${gumLit}</g>
      <g fill="var(--c-stone2)"><rect x="36" y="664" width="8" height="60"/><rect x="118" y="664" width="8" height="60"/><rect x="200" y="664" width="8" height="60"/><rect x="282" y="664" width="8" height="60"/><rect x="360" y="664" width="8" height="60"/></g>
      <rect x="128" y="518" width="140" height="28" fill="var(--c-white)"/>
      <path d="M120 520 L198 486 L276 520 Z" fill="var(--c-roof)"/>
      <path d="M128 520 L144 512 V538 H128 Z M268 520 L252 512 V538 H268 Z" fill="var(--c-brick)"/>
      <circle cx="198" cy="504" r="9" fill="var(--c-accent)"/><circle cx="198" cy="504" r="5" fill="var(--c-white)"/>
      <g fill="var(--c-accent)"><rect x="240" y="560" width="34" height="16" rx="2"/><rect x="328" y="560" width="22" height="16" rx="2"/></g>
      <rect x="20" y="732" width="356" height="14" fill="var(--c-stone2)" opacity=".8"/>
      <g fill="var(--c-arch)" opacity=".85"><path d="M52 746 V730 Q60 720 68 730 V746 Z M140 746 V730 Q148 720 156 730 V746 Z M228 746 V730 Q236 720 244 730 V746 Z M316 746 V730 Q324 720 332 730 V746 Z"/></g>
    </g>
    <g>
      <rect x="410" y="600" width="222" height="148" fill="var(--c-brick)"/>
      <rect x="410" y="600" width="12" height="148" fill="var(--c-light)" opacity=".16"/>
      <rect x="616" y="600" width="16" height="148" fill="var(--c-dark)" opacity=".14"/>
      <path d="M440 600 L521 544 L602 600 Z" fill="var(--c-roof)"/>
      <path d="M440 600 L521 544 L602 600" fill="none" stroke="var(--c-trim)" stroke-width="3" opacity=".75"/>
      <path d="M468 600 L521 562 L574 600 Z" fill="var(--c-brick2)" opacity=".55"/>
      <g fill="var(--c-brick)">
        <rect x="418" y="510" width="40" height="92"/><rect x="584" y="510" width="40" height="92"/>
      </g>
      <g fill="var(--c-trim)"><rect x="414" y="504" width="48" height="8"/><rect x="580" y="504" width="48" height="8"/><rect x="414" y="560" width="48" height="6"/><rect x="580" y="560" width="48" height="6"/><rect x="414" y="624" width="48" height="5"/><rect x="580" y="624" width="48" height="5"/></g>
      <path d="M418 506 L438 462 L458 506 Z M584 506 L604 462 L624 506 Z" fill="var(--c-roof)"/>
      <path d="M426 504 L438 474 L450 504 M592 504 L604 474 L616 504" fill="none" stroke="var(--c-trim)" stroke-width="2.4" opacity=".6"/>
      <path d="M438 462 V446 M604 462 V446" stroke="var(--c-accent)" stroke-width="2.6"/>
      <circle cx="438" cy="443" r="4" fill="var(--c-accent)"/><circle cx="604" cy="443" r="4" fill="var(--c-accent)"/>
      <path d="M430 548 V526 Q438 514 446 526 V548 Z M592 548 V526 Q600 514 608 526 V548 Z" fill="var(--c-arch)"/>
      <g class="lights-layer" fill="#ffd98a"><path d="M430 548 V526 Q438 514 446 526 V548 Z M592 548 V526 Q600 514 608 526 V548 Z"/></g>
      <rect x="410" y="600" width="222" height="6" fill="var(--c-trim)" opacity=".8"/>
      <rect x="410" y="652" width="222" height="4" fill="var(--c-trim)" opacity=".5"/>
      ${facade(426, 612, 190, 74, { cols: 8, rows: 2, mx: 8, my: 6, gx: 8, gy: 12, lit: 0.48, seed: 601 })}
      <g fill="var(--c-trim)">
        <rect x="424" y="616" width="12" height="4"/><rect x="446" y="616" width="12" height="4"/><rect x="468" y="616" width="12" height="4"/><rect x="490" y="616" width="12" height="4"/><rect x="512" y="616" width="12" height="4"/><rect x="534" y="616" width="12" height="4"/><rect x="556" y="616" width="12" height="4"/><rect x="578" y="616" width="12" height="4"/><rect x="600" y="616" width="12" height="4"/>
        <rect x="424" y="660" width="12" height="4"/><rect x="446" y="660" width="12" height="4"/><rect x="468" y="660" width="12" height="4"/><rect x="490" y="660" width="12" height="4"/><rect x="512" y="660" width="12" height="4"/><rect x="534" y="660" width="12" height="4"/><rect x="556" y="660" width="12" height="4"/><rect x="578" y="660" width="12" height="4"/><rect x="600" y="660" width="12" height="4"/>
      </g>
      <g fill="var(--c-arch)"><path d="M420 748 V716 Q432 698 444 716 V748 Z M470 748 V722 Q482 708 494 722 V748 Z M548 748 V722 Q560 708 572 722 V748 Z M598 748 V716 Q610 698 622 716 V748 Z"/></g>
      <g class="lights-layer" fill="#ffd98a"><path d="M420 748 V716 Q432 698 444 716 V748 Z M470 748 V722 Q482 708 494 722 V748 Z M548 748 V722 Q560 708 572 722 V748 Z M598 748 V716 Q610 698 622 716 V748 Z"/></g>
      <rect x="404" y="744" width="234" height="8" fill="var(--c-stone2)"/>
    </g>
    <g>
      <ellipse class="lamp-glow" cx="686" cy="470" rx="80" ry="80"/>
      <rect x="664" y="566" width="44" height="184" fill="var(--c-white)"/>
      <rect x="664" y="566" width="11" height="184" fill="var(--c-light)" opacity=".5"/>
      <rect x="694" y="566" width="14" height="184" fill="var(--c-dark)" opacity=".14"/>
      <rect x="656" y="558" width="60" height="10" fill="var(--c-stone2)"/>
      <path d="M664 590 H708 M664 640 H708 M664 692 H708" stroke="var(--c-stone2)" stroke-width="2" opacity=".5"/>
      ${facade(670, 576, 32, 150, { cols: 2, rows: 5, mx: 4, my: 6, gx: 5, gy: 12, lit: 0.5, seed: 611 })}
      <path d="M670 748 V724 Q686 706 702 724 V748 Z" fill="var(--c-arch)"/>
      <g class="lights-layer" fill="#ffd98a"><path d="M670 748 V724 Q686 706 702 724 V748 Z"/></g>
      <rect x="672" y="498" width="28" height="64" fill="var(--c-white)"/>
      <rect x="672" y="498" width="8" height="64" fill="var(--c-light)" opacity=".5"/>
      <rect x="664" y="492" width="44" height="8" fill="var(--c-stone2)"/>
      <g fill="var(--c-arch)"><path d="M678 548 V520 Q686 506 694 520 V548 Z"/></g>
      <g class="lights-layer" fill="#ffd98a"><path d="M678 548 V520 Q686 506 694 520 V548 Z"/></g>
      <path d="M666 494 Q670 474 678 476 Q676 486 680 494 Z M706 494 Q702 474 694 476 Q696 486 692 494 Z" fill="var(--c-stone2)"/>
      <rect x="674" y="464" width="24" height="30" fill="var(--c-white)"/>
      <rect x="674" y="464" width="7" height="30" fill="var(--c-light)" opacity=".5"/>
      ${onionDome(686, 466, 40, 48, "var(--c-domeGold)")}
    </g>
    <g>
      <ellipse class="lamp-glow" cx="960" cy="470" rx="190" ry="150" opacity=".7"/>
      <g transform="translate(950 748) scale(1.14) translate(-950 -748)">
        ${tower(836, 44, 604, 744, "var(--c-brick)", "var(--c-domeTeal)", "var(--c-trim)", 56, 64)}
        ${tower(1084, 44, 604, 744, "var(--c-brick)", "var(--c-domeRed)", "var(--c-trim)", 56, 64)}
        ${tower(890, 56, 566, 744, "var(--c-brick)", "var(--c-domeGreen)", "var(--c-trim)", 82, 100)}
        ${tower(1030, 56, 562, 744, "var(--c-brick2)", "var(--c-domeBlue)", "var(--c-trim)", 82, 100)}
        <rect x="930" y="560" width="60" height="184" fill="var(--c-brick)"/>
        <rect x="930" y="560" width="15" height="184" fill="var(--c-light)" opacity=".16"/>
        <rect x="976" y="560" width="14" height="184" fill="var(--c-dark)" opacity=".12"/>
        <path d="M936 566 H984 M936 620 H984 M936 680 H984" stroke="var(--c-trim)" stroke-width="3" opacity=".55"/>
        <path d="M940 622 V592 Q950 576 960 592 V622 Z M970 622 V592 Q980 576 990 592 V622 Z" class="win-lit"/>
        <path d="M940 622 V592 Q950 576 960 592 V622 Z M970 622 V592 Q980 576 990 592 V622 Z" fill="var(--c-arch)" opacity=".7"/>
        <path d="M922 562 L934 470 L944 432 L960 386 L976 432 L986 470 L998 562 Z" fill="var(--c-brick2)"/>
        <path d="M960 386 L944 432 L934 470 L930 562 M960 386 L976 432 L986 470 L990 562 M960 386 V562" fill="none" stroke="var(--c-trim)" stroke-width="3" opacity=".8"/>
        <path d="M924 562 H996" stroke="var(--c-trim)" stroke-width="5"/>
        <path d="M936 468 L946 452 H974 L984 468 Z" fill="var(--c-trim)" opacity=".6"/>
        ${onionDome(960, 394, 36, 44, "var(--c-domeGold)")}
        ${tower(922, 46, 630, 744, "var(--c-brick2)", "var(--c-domeRed)", "var(--c-trim)", 64, 76)}
        ${tower(1000, 46, 626, 744, "var(--c-brick)", "var(--c-domeWhite)", "var(--c-domeGreen)", 64, 76)}
        <g>
          <rect x="792" y="716" width="336" height="28" fill="var(--c-brick2)"/>
          <rect x="792" y="712" width="336" height="7" fill="var(--c-trim)" opacity=".8"/>
          <g fill="var(--c-arch)"><path d="M812 744 V726 Q820 712 828 726 V744 Z M846 744 V726 Q854 712 862 726 V744 Z M876 744 V726 Q884 712 892 726 V744 Z M948 744 V722 Q960 704 972 722 V744 Z M1028 744 V726 Q1036 712 1044 726 V744 Z M1058 744 V726 Q1066 712 1074 726 V744 Z M1092 744 V726 Q1100 712 1108 726 V744 Z"/></g>
          <g class="lights-layer" fill="#ffd98a"><path d="M812 744 V726 Q820 712 828 726 V744 Z M846 744 V726 Q854 712 862 726 V744 Z M876 744 V726 Q884 712 892 726 V744 Z M948 744 V722 Q960 704 972 722 V744 Z M1028 744 V726 Q1036 712 1044 726 V744 Z M1058 744 V726 Q1066 712 1074 726 V744 Z M1092 744 V726 Q1100 712 1108 726 V744 Z"/></g>
        </g>
      </g>
    </g>
    <g>
      <rect x="1146" y="656" width="494" height="92" fill="var(--c-brick)"/>
      ${merlons}
      <rect x="1146" y="660" width="494" height="5" fill="var(--c-brick2)" opacity=".7"/>
      <g stroke="var(--c-brick2)" stroke-width="2" opacity=".5" fill="none">${wallCourses}${wallSeams}</g>
      <g fill="var(--c-domeGreen)" opacity=".9"><path d="M1188 656 L1200 596 L1212 656 Z"/><path d="M1238 656 L1248 608 L1258 656 Z M1520 656 L1532 600 L1544 656 Z"/></g>
      <g fill="var(--c-trim)" opacity=".8"><rect x="1196" y="594" width="8" height="4"/><rect x="1246" y="606" width="6" height="4"/><rect x="1529" y="598" width="8" height="4"/></g>
      <g>
        <rect x="1544" y="596" width="48" height="76" fill="var(--c-brick2)"/>
        <rect x="1538" y="590" width="60" height="10" fill="var(--c-trim)"/>
        <rect x="1556" y="612" width="10" height="14" rx="5" fill="var(--c-trim)" opacity=".85"/><rect x="1570" y="612" width="10" height="14" rx="5" fill="var(--c-trim)" opacity=".85"/>
        <path d="M1538 592 L1568 528 L1598 592 Z" fill="var(--c-domeTeal)"/>
        <path d="M1560 600 V616" stroke="var(--c-accent)" stroke-width="2.6"/>
        <circle cx="1568" cy="540" r="4.4" fill="var(--c-accent)"/>
        <path d="M1556 648 V630 Q1560 620 1564 630 V648 Z M1572 648 V630 Q1576 620 1580 630 V648 Z" fill="var(--c-arch)"/>
        <g class="lights-layer" fill="#ffd98a"><path d="M1556 648 V630 Q1560 620 1564 630 V648 Z M1572 648 V630 Q1576 620 1580 630 V648 Z"/></g>
      </g>
      <g>
        <rect x="1336" y="580" width="68" height="168" fill="var(--c-brick)"/>
        <rect x="1336" y="580" width="17" height="168" fill="var(--c-light)" opacity=".16"/>
        <rect x="1390" y="580" width="14" height="168" fill="var(--c-dark)" opacity=".14"/>
        <path d="M1340 660 H1400 M1340 700 H1400" stroke="var(--c-brick2)" stroke-width="3" opacity=".55"/>
        <rect x="1330" y="572" width="80" height="12" fill="var(--c-trim)"/>
        <rect x="1340" y="584" width="60" height="6" fill="var(--c-trim)" opacity=".55"/>
        <circle cx="1370" cy="616" r="17" fill="var(--c-clock)"/>
        <circle cx="1370" cy="616" r="17" fill="none" stroke="var(--c-accent)" stroke-width="3"/>
        <path d="M1370 616 V604 M1370 616 L1379 620" stroke="var(--c-dark)" stroke-width="2.6" stroke-linecap="round"/>
        <g class="lights-layer"><circle cx="1370" cy="616" r="17" fill="var(--c-clock)"/><path d="M1370 616 V604 M1370 616 L1379 620" stroke="var(--c-dark)" stroke-width="2.6" stroke-linecap="round"/></g>
        <path d="M1352 700 V678 Q1360 666 1368 678 V700 Z M1378 700 V678 Q1386 666 1394 678 V700 Z" fill="var(--c-arch)"/>
        <g class="lights-layer" fill="#ffd98a"><path d="M1352 700 V678 Q1360 666 1368 678 V700 Z M1378 700 V678 Q1386 666 1394 678 V700 Z"/></g>
        <rect x="1348" y="536" width="44" height="38" fill="var(--c-brick2)"/>
        <path d="M1354 568 V548 Q1360 538 1366 548 V568 Z M1374 568 V548 Q1380 538 1386 548 V568 Z" fill="var(--c-trim)"/>
        <rect x="1342" y="530" width="56" height="9" fill="var(--c-trim)"/>
        <path d="M1340 532 L1370 462 L1400 532 Z" fill="var(--c-domeTeal)"/>
        <path d="M1350 520 L1370 472 L1390 520" fill="none" stroke="var(--c-light)" stroke-width="2" opacity=".35"/>
        <path d="M1370 462 V440" stroke="var(--c-accent)" stroke-width="3"/>
        <path d="${star}" fill="var(--c-accent2)"/>
        <circle class="lamp-glow" cx="1368" cy="446" r="26"/>
      </g>
    </g>
  </g>
  <g id="l-city-mid">
    ${conifer(608, 760, 0.66)}
    ${lampPost(780, 748, 0.92, { side: 1 })}
    ${lampPost(1200, 748, 0.92, { side: -1 })}
    ${lampPost(1500, 748, 0.92, { side: 1 })}
  </g>
  <g id="l-city-near"></g>
  <g id="l-city-front">
    <rect x="-40" y="752" width="1680" height="152" fill="var(--c-ground)"/>
    <rect x="-40" y="752" width="1680" height="46" fill="var(--c-light)" opacity=".18"/>
    <rect x="-40" y="840" width="1680" height="64" fill="var(--c-ground2)" opacity=".4"/>
    <path d="M-40 758 H1640" stroke="var(--c-light)" stroke-width="4" opacity=".4"/>
    <g stroke="var(--c-ground2)" stroke-width="2" opacity=".32">${slabs}</g>
    <g fill="var(--c-ground)">${cobbles}</g>
    ${puddles([[770, 856, 44, 7], [1006, 876, 60, 9], [1180, 848, 36, 6], [610, 884, 46, 7]])}
    <g id="l-city-snow">
      <path d="M-40 800 C 220 786 460 800 700 792 C 960 782 1240 798 1640 786 L1640 860 L-40 860 Z" fill="url(#l-accum-grad)" opacity=".9"/>
      <g fill="var(--c-snow)">
        <path d="M444 598 L521 546 L598 598 L578 590 L521 556 L464 590 Z"/>
        <path d="M418 506 L438 464 L458 506 L447 500 L438 478 L429 500 Z M584 506 L604 464 L624 506 L613 500 L604 478 L595 500 Z"/>
        <path d="M20 548 H376 V560 H20 Z M410 600 H632 V610 H410 Z"/>
        <rect x="1150" y="640" width="490" height="8" rx="3"/>
        <rect x="1330" y="570" width="80" height="7" rx="3"/>
        <rect x="1342" y="528" width="56" height="7" rx="3"/>
        <path d="M1344 530 L1370 470 L1396 530 Z" fill="none" stroke="var(--c-snow)" stroke-width="6" opacity=".85"/>
        <path d="M1538 590 L1568 534 L1598 590 Z" fill="none" stroke="var(--c-snow)" stroke-width="5" opacity=".8"/>
        <path d="M686 452 C 674 456 670 466 674 474 C 682 468 692 466 698 470 C 702 462 696 454 686 452 Z"/>
        <path d="M880 520 C 872 524 870 534 874 540 C 880 536 886 534 892 536 C 894 528 888 522 880 520 Z M1040 518 C 1032 522 1030 532 1034 538 C 1040 534 1046 532 1052 534 C 1054 526 1048 520 1040 518 Z M968 342 C 960 346 958 356 962 362 C 968 358 974 356 980 358 C 982 350 976 344 968 342 Z"/>
        <ellipse cx="360" cy="806" rx="120" ry="8" opacity=".85"/><ellipse cx="1240" cy="812" rx="150" ry="8" opacity=".85"/>
      </g>
      <g transform="translate(520 862)">
        <ellipse cx="0" cy="22" rx="40" ry="7" fill="var(--c-dark)" opacity=".14"/>
        <circle cx="0" cy="0" r="24" fill="var(--c-snow)"/><circle cx="0" cy="-30" r="17" fill="var(--c-snow)"/>
        <circle cx="-6" cy="-34" r="2.4" fill="var(--c-dark)"/><circle cx="6" cy="-34" r="2.4" fill="var(--c-dark)"/>
        <path d="M0 -28 L14 -24 L0 -22 Z" fill="var(--c-accent2)"/>
        <path d="M-20 -8 L-42 -22 M20 -8 L42 -24" stroke="var(--c-dark)" stroke-width="3" stroke-linecap="round"/>
        <path d="M-14 -14 Q 0 -8 14 -14 L12 -2 Q 0 4 -12 -2 Z" fill="var(--c-domeRed)"/>
        <circle cx="0" cy="6" r="3" fill="var(--c-dark)" opacity=".6"/>
      </g>
    </g>
    <g id="l-foreground-snow-accum"><path d="M-40 838 C 220 822 460 838 700 828 C 960 816 1240 834 1640 820 L1640 904 L-40 904 Z" fill="url(#l-accum-grad)"/></g>
    ${person(880, 846, 0.94, "var(--c-dark)")}
    ${person(922, 850, 0.8, "var(--c-dark)")}
    ${person(1062, 832, 0.86, "var(--c-dark)")}
    ${person(760, 852, 0.82, "var(--c-dark)")}
    ${person(802, 856, 0.68, "var(--c-dark)")}
    ${person(1210, 848, 0.88, "var(--c-dark)")}
    ${person(1420, 866, 0.78, "var(--c-dark)")}
    ${person(180, 858, 0.86, "var(--c-brick2)")}
    ${person(226, 860, 0.72, "var(--c-dark)")}
    ${person(1268, 888, 0.84, "var(--c-brick)")}
    ${person(1308, 892, 0.7, "var(--c-dark)")}
    ${person(660, 890, 0.82, "var(--c-dark)")}
    ${person(1020, 892, 0.76, "var(--c-arch)")}
    <g fill="var(--c-stone2)"><ellipse cx="830" cy="890" rx="6" ry="4"/><circle cx="834" cy="886" r="2.8"/><ellipse cx="852" cy="896" rx="5.4" ry="3.8"/><circle cx="856" cy="892" r="2.6"/><ellipse cx="1140" cy="890" rx="5.6" ry="3.8"/><circle cx="1144" cy="886" r="2.6"/></g>
    ${roundTree(70, 792, 0.72)}
    ${roundTree(1588, 792, 0.76)}
  </g>`;
}
function stockholmArt() {
  const random = rng(1252);
  const fills = ["var(--c-h1)", "var(--c-h2)", "var(--c-h3)", "var(--c-h4)", "var(--c-h5)", "var(--c-h6)"];
  const roofs = ["var(--c-roof)", "var(--c-slate)", "var(--c-copper)", "var(--c-roof2)"];
  const roofStyles = ["gable", "step", "gable", "curve", "step", "gable"];
  let houses = "";
  let snowCaps = "";
  let hx = 14;
  let hi = 0;
  while (hx < 1074) {
    const hw = 50 + random() * 24;
    const hh = 118 + random() * 56;
    const top = 740 - hh;
    const roofH = 28 + random() * 10;
    const fill = fills[hi % fills.length];
    const roof = roofs[hi % roofs.length];
    const style = roofStyles[hi % roofStyles.length];
    let roofShape;
    if (style === "step") {
      roofShape = `M${n(hx - 3)} ${n(top + 1)} V${n(top - roofH * 0.34)} H${n(hx + hw * 0.17)} V${n(top - roofH * 0.66)} H${n(hx + hw * 0.34)} V${n(top - roofH)} H${n(hx + hw * 0.66)} V${n(top - roofH * 0.66)} H${n(hx + hw * 0.83)} V${n(top - roofH * 0.34)} H${n(hx + hw + 3)} V${n(top + 1)} Z`;
    } else if (style === "curve") {
      roofShape = `M${n(hx - 3)} ${n(top + 1)} C${n(hx + 3)} ${n(top - roofH * 0.7)} ${n(hx + hw / 2 - 8)} ${n(top - roofH - 3)} ${n(hx + hw / 2)} ${n(top - roofH)} C${n(hx + hw / 2 + 8)} ${n(top - roofH - 3)} ${n(hx + hw - 3)} ${n(top - roofH * 0.7)} ${n(hx + hw + 3)} ${n(top + 1)} Z`;
    } else {
      roofShape = `M${n(hx - 3)} ${n(top + 1)} L${n(hx + hw / 2)} ${n(top - roofH)} L${n(hx + hw + 3)} ${n(top + 1)} Z`;
    }
    houses += `<rect x="${n(hx)}" y="${n(top)}" width="${n(hw)}" height="${n(hh)}" fill="${fill}"/>`;
    houses += `<rect x="${n(hx + hw * 0.8)}" y="${n(top)}" width="${n(hw * 0.2)}" height="${n(hh)}" fill="var(--c-dark)" opacity=".13"/>`;
    houses += `<rect x="${n(hx)}" y="${n(top)}" width="${n(hw)}" height="4" fill="var(--c-light)" opacity=".4"/>`;
    houses += `<path d="${roofShape}" fill="${roof}"/>`;
    houses += `<path d="M${n(hx - 1)} ${n(top)} L${n(hx + hw / 2)} ${n(top - roofH + 3)} L${n(hx + hw + 1)} ${n(top)}" fill="none" stroke="var(--c-light)" stroke-width="2" opacity=".35"/>`;
    houses += `<rect x="${n(hx + hw * 0.24)}" y="${n(top - roofH - 12)}" width="10" height="${n(roofH * 0.45 + 14)}" fill="var(--c-brick)"/><rect x="${n(hx + hw * 0.24 - 2)}" y="${n(top - roofH - 14)}" width="14" height="4" fill="var(--c-dark)" opacity=".5"/>`;
    houses += facade(hx + 3, top + 8, hw - 6, hh - 44, { cols: 3, rows: Math.max(3, Math.floor(hh / 33)), mx: 5, my: 6, gx: 5, gy: 6, lit: 0.58, seed: 210 + hi });
    houses += `<path d="M${n(hx)} ${n(top + 48)} H${n(hx + hw)}" stroke="var(--c-light)" stroke-width="2" opacity=".3"/>`;
    houses += `<rect x="${n(hx + hw * 0.2)}" y="716" width="${n(hw * 0.3)}" height="24" rx="2" fill="var(--c-dark)" opacity=".75"/>`;
    houses += `<rect class="win-lit" x="${n(hx + hw * 0.56)}" y="714" width="${n(hw * 0.28)}" height="20" rx="2"/>`;
    if (hi % 3 === 0) houses += `<path d="M${n(hx + 2)} 716 H${n(hx + hw - 2)} L${n(hx + hw)} 704 H${n(hx + 4)} Z" fill="${hi % 2 === 0 ? "var(--c-accent3)" : "var(--c-brick)"}"/>`;
    if (hi % 4 === 1) houses += `<g><path d="M${n(hx + hw * 0.66)} ${n(top - roofH - 14)} V${n(top - roofH - 40)}" stroke="var(--c-dark)" stroke-width="2.4"/><rect x="${n(hx + hw * 0.66 + 2)}" y="${n(top - roofH - 40)}" width="20" height="12" fill="var(--c-accent3)"/><rect x="${n(hx + hw * 0.66 + 2)}" y="${n(top - roofH - 34)}" width="20" height="6" fill="var(--c-accent2)"/><rect x="${n(hx + hw * 0.66 + 2)}" y="${n(top - roofH - 40)}" width="6.4" height="12" fill="var(--c-accent3)"/></g>`;
    snowCaps += `<path d="M${n(hx + 4)} ${n(top - roofH * 0.36)} L${n(hx + hw / 2)} ${n(top - roofH - 1)} L${n(hx + hw - 4)} ${n(top - roofH * 0.36)} L${n(hx + hw * 0.62)} ${n(top - roofH * 0.42)} L${n(hx + hw / 2)} ${n(top - roofH + 6)} L${n(hx + hw * 0.38)} ${n(top - roofH * 0.42)} Z" fill="url(#l-accum-grad)"/>`;
    hx += hw + 1;
    hi += 1;
  }
  let colonnade = "";
  for (let i = 0; i < 12; i += 1) {
    const wx = 1140 + i * 22;
    colonnade += `<rect x="${wx}" y="664" width="12" height="16" rx="2" class="win-glass"/><rect x="${wx}" y="664" width="12" height="16" rx="2" class="win-lit"/>`;
  }
  const arches = arcade(1140, 692, 266, 44, 11, "var(--c-arch)", 0.6);
  const archesLit = arcade(1140, 692, 266, 44, 11, "#ffd98a", 0.6);
  let boatWindows = "";
  for (let i = 0; i < 4; i += 1) boatWindows += `<rect x="${-46 + i * 20}" y="-18" width="15" height="11" rx="2"/>`;
  let quaySets = "";
  for (let i = 0; i < 26; i += 1) {
    quaySets += `<ellipse cx="${n(-20 + random() * 1680)}" cy="${n(748 + random() * 18)}" rx="${n(7 + random() * 8)}" ry="${n(1.6 + random() * 1.4)}" fill="var(--c-stone2)" opacity=".5"/>`;
  }
  let bollards = "";
  for (let bxx = 60; bxx < 1600; bxx += 118) bollards += `<rect x="${bxx}" y="736" width="9" height="16" rx="3" fill="var(--c-dark)" opacity=".55"/><rect x="${bxx - 1}" y="733" width="11" height="4" rx="2" fill="var(--c-stone2)"/>`;
  const hallSnow = `<rect x="1110" y="631" width="326" height="8" rx="3" fill="url(#l-accum-grad)"/><rect x="1187" y="331" width="65" height="8" rx="3" fill="url(#l-accum-grad)"/><rect x="1179" y="392" width="82" height="7" rx="3" fill="url(#l-accum-grad)"/>`;
  return `
  <g id="l-city-back">
    ${ridge([[-40, 640], [220, 610], [460, 628], [700, 652], [960, 660], [1220, 642], [1460, 624], [1640, 638]], 776, "var(--c-far)")}
    ${ridge([[-40, 692], [270, 668], [540, 686], [820, 698], [1100, 684], [1380, 694], [1640, 678]], 776, "var(--c-far2)", { opacity: 0.82 })}
    <g>
      <rect x="278" y="398" width="44" height="344" fill="var(--c-brick)"/>
      <rect x="278" y="398" width="11" height="344" fill="var(--c-light)" opacity=".18"/>
      <rect x="310" y="398" width="12" height="344" fill="var(--c-dark)" opacity=".14"/>
      <rect x="272" y="390" width="56" height="12" fill="var(--c-brick2)"/>
      <path d="M282 388 V352 Q284 330 300 330 Q316 330 318 352 V388 Z" fill="var(--c-brick2)"/>
      <path d="M286 348 V376 Q288 360 300 360 Q312 360 314 376 V348 Z" fill="var(--c-arch)"/>
      <g class="lights-layer" fill="#ffd98a"><path d="M286 348 V376 Q288 360 300 360 Q312 360 314 376 V348 Z"/></g>
      <g stroke="var(--c-brick2)" stroke-width="2.4" opacity=".7"><path d="M280 440 H320 M280 520 H320 M280 600 H320 M280 680 H320"/></g>
      <path d="M292 470 V444 Q300 432 308 444 V470 Z" fill="var(--c-arch)"/>
      <circle cx="300" cy="420" r="11" fill="var(--c-clock)"/><circle cx="300" cy="420" r="11" fill="none" stroke="var(--c-accent)" stroke-width="2.4"/><path d="M300 420 V413 M300 420 L306 423" stroke="var(--c-dark)" stroke-width="2"/>
      <path d="M274 392 L300 288 L326 392 Z" fill="var(--c-copper)"/>
      <path d="M282 372 L300 306 L318 372" fill="none" stroke="var(--c-light)" stroke-width="2" opacity=".35"/>
      <rect x="291" y="310" width="18" height="12" rx="3" fill="var(--c-copper)"/>
      <path d="M300 288 V262" stroke="var(--c-accent)" stroke-width="3"/><path d="M292 270 H308" stroke="var(--c-accent)" stroke-width="2.6"/>
    </g>
    <g>
      <rect x="842" y="410" width="40" height="332" fill="var(--c-brick2)"/>
      <rect x="842" y="410" width="10" height="332" fill="var(--c-light)" opacity=".18"/>
      <rect x="836" y="404" width="52" height="10" fill="var(--c-brick)"/>
      <circle cx="862" cy="466" r="12" fill="var(--c-arch)"/><circle cx="862" cy="466" r="12" fill="none" stroke="var(--c-clock)" stroke-width="2.2" opacity=".85"/><circle cx="862" cy="466" r="4.4" fill="var(--c-clock)" opacity=".85"/>
      <path d="M850 530 V496 Q862 480 874 496 V530 Z" fill="var(--c-arch)"/>
      <path d="M854 528 V500 Q862 490 870 500 V528 Z" fill="var(--c-clock)" opacity=".5"/>
      <path d="M838 406 L862 282 L886 406 Z" fill="var(--c-slate)"/>
      <g fill="none" stroke="var(--c-light)" stroke-width="2" opacity=".5"><path d="M862 282 V406 M846 350 H878 M842 382 H882 M852 320 H872 M862 300 L846 382 M862 300 L878 382"/></g>
      <rect x="854" y="356" width="16" height="14" rx="3" fill="var(--c-slate)"/><rect x="857" y="330" width="10" height="10" rx="2" fill="var(--c-slate)"/>
      <path d="M862 282 V262" stroke="var(--c-accent)" stroke-width="2.6"/>
    </g>
    <g transform="translate(1270 752) scale(1.08) translate(-1270 -752)">
      <rect x="1130" y="654" width="286" height="88" fill="var(--c-brick)"/>
      <rect x="1124" y="644" width="298" height="12" fill="var(--c-brick2)"/>
      <rect x="1136" y="628" width="274" height="18" fill="var(--c-roof2)"/>
      ${colonnade}
      ${arches}
      <g class="lights-layer" fill="#ffd98a">${archesLit}</g>
      <g stroke="var(--c-brick2)" stroke-width="2" opacity=".45"><path d="M1130 690 H1416 M1130 710 H1416 M1130 730 H1416 M1180 652 V740 M1240 644 V740 M1300 644 V740 M1360 652 V740"/></g>
      <g fill="var(--c-brick2)"><rect x="1124" y="608" width="34" height="38"/><rect x="1388" y="608" width="34" height="38"/></g>
      <path d="M1120 610 L1141 578 L1162 610 Z M1384 610 L1405 578 L1426 610 Z" fill="var(--c-copper)"/>
      <rect x="1198" y="404" width="52" height="340" fill="var(--c-brick)"/>
      <rect x="1198" y="404" width="14" height="340" fill="var(--c-light)" opacity=".16"/>
      <rect x="1238" y="404" width="12" height="340" fill="var(--c-dark)" opacity=".14"/>
      <path d="M1214 560 V488 Q1224 470 1234 488 V560 Z" fill="var(--c-arch)"/>
      <path d="M1214 560 V488 Q1224 470 1234 488 V560 Z" class="win-lit"/>
      <circle cx="1224" cy="454" r="16" fill="var(--c-clock)"/>
      <circle cx="1224" cy="454" r="16" fill="none" stroke="var(--c-accent)" stroke-width="3"/>
      <path d="M1224 454 V443 M1224 454 L1233 458" stroke="var(--c-dark)" stroke-width="2.4" stroke-linecap="round"/>
      <g class="lights-layer"><circle cx="1224" cy="454" r="16" fill="var(--c-clock)"/><path d="M1224 454 V443 M1224 454 L1233 458" stroke="var(--c-dark)" stroke-width="2.4" stroke-linecap="round"/></g>
      <rect x="1190" y="420" width="68" height="12" rx="2" fill="var(--c-brick2)"/>
      <rect x="1192" y="392" width="64" height="14" fill="var(--c-brick2)"/>
      <rect x="1204" y="370" width="40" height="24" fill="var(--c-brick)"/>
      <path d="M1210 392 V378 M1218 392 V378 M1226 392 V378 M1234 392 V378 M1242 392 V378" stroke="var(--c-cream)" stroke-width="3" opacity=".8"/>
      <rect x="1196" y="362" width="56" height="10" rx="2" fill="var(--c-stone)"/>
      <path d="M1200 364 L1224 322 L1248 364 Z" fill="var(--c-copper)"/>
      <g fill="var(--c-accent2)"><circle cx="1213" cy="340" r="6"/><circle cx="1224" cy="330" r="6"/><circle cx="1235" cy="340" r="6"/><path d="M1207 332 l2 -6 l3 4 Z M1218 322 l4 -5 l3 6 Z M1236 326 l4 4 l-3 4 Z"/></g>
      <path d="M1224 322 V306" stroke="var(--c-accent2)" stroke-width="3"/>
    </g>
  </g>
  <g id="l-city-far"></g>
  <g id="l-city-mid">
    ${houses}
    <g id="l-city-snow">${hallSnow}${snowCaps}</g>
    <rect x="-40" y="734" width="1680" height="26" fill="var(--c-stone)"/>
    <rect x="-40" y="734" width="1680" height="4" fill="var(--c-light)" opacity=".45"/>
    <rect x="-40" y="756" width="1680" height="5" fill="var(--c-stone2)" opacity=".8"/>
    <g fill="var(--c-stone2)" opacity=".55">${quaySets}</g>
    ${bollards}
    ${conifer(492, 760, 0.78)}
    ${roundTree(1590, 764, 0.68)}
    ${lampPost(1492, 748, 0.9, { side: 1 })}
    ${lampPost(1104, 748, 0.86, { side: -1 })}
    <g transform="translate(600 752)">
      <rect x="-46" y="-30" width="92" height="30" rx="2" fill="var(--c-cream)"/>
      <path d="M-52 -30 L-40 -46 H40 L52 -30 Z" fill="var(--c-accent3)"/>
      <path d="M-52 -30 L-40 -46 H-26 L-32 -30 Z M-20 -30 L-14 -46 H0 L0 -30 Z M12 -30 L12 -46 H26 L32 -30 Z M40 -30 L34 -46 H40 L52 -30 Z" fill="var(--c-cream)" opacity=".85"/>
      <rect x="-38" y="-24" width="76" height="18" rx="1.5" fill="var(--c-arch)" opacity=".8"/>
      <g class="lights-layer" fill="#ffd98a"><rect x="-36" y="-22" width="72" height="14" rx="1"/></g>
      <rect x="-40" y="-4" width="80" height="4" rx="2" fill="var(--c-stone2)"/>
      <circle cx="-30" cy="-8" r="4" fill="var(--c-accent)"/><circle cx="-18" cy="-9" r="4.4" fill="var(--c-accent2)"/><circle cx="-6" cy="-8" r="4" fill="var(--c-accent)"/><circle cx="8" cy="-9" r="4.2" fill="var(--c-accent2)"/><circle cx="22" cy="-8" r="4" fill="var(--c-accent)"/>
    </g>
    ${person(660, 750, 0.82)}
    ${person(694, 750, 0.7, "var(--c-accent2)")}
    ${person(920, 752, 0.78)}
    ${person(1452, 752, 0.74, "var(--c-accent3)")}
    <g transform="translate(780 756)">
      <circle cx="-16" cy="-8" r="8" fill="none" stroke="var(--c-dark)" stroke-width="2.4"/><circle cx="16" cy="-8" r="8" fill="none" stroke="var(--c-dark)" stroke-width="2.4"/>
      <path d="M-16 -8 L-4 -22 H8 L16 -8 M-4 -22 L2 -8 H16 M8 -34 L0 -26" fill="none" stroke="var(--c-dark)" stroke-width="2.6" stroke-linecap="round"/>
    </g>
    <g transform="translate(920 756)">
      <circle cx="-16" cy="-8" r="8" fill="none" stroke="var(--c-dark)" stroke-width="2.4"/><circle cx="16" cy="-8" r="8" fill="none" stroke="var(--c-dark)" stroke-width="2.4"/>
      <path d="M-16 -8 L-4 -22 H8 L16 -8 M-4 -22 L2 -8 H16 M8 -34 L0 -26" fill="none" stroke="var(--c-dark)" stroke-width="2.6" stroke-linecap="round"/>
    </g>
  </g>
  <g id="l-city-near"></g>
  <g id="l-city-front">
    <rect x="-40" y="760" width="1680" height="142" fill="var(--c-water)"/>
    <rect x="-40" y="760" width="1680" height="60" fill="var(--c-water2)" opacity=".28"/>
    <rect x="-40" y="818" width="1680" height="84" fill="var(--c-water2)" opacity=".4"/>
    <path d="M-40 764 H1640" stroke="var(--c-light)" stroke-width="3" opacity=".4"/>
    <g opacity=".26">
      <rect x="22" y="766" width="44" height="76" fill="var(--c-h1)"/><path d="M16 766 L44 742 L72 766 Z" fill="var(--c-h1)"/>
      <rect x="102" y="766" width="46" height="96" fill="var(--c-h3)"/><path d="M96 766 L125 738 L154 766 Z" fill="var(--c-h3)"/>
      <rect x="190" y="766" width="44" height="70" fill="var(--c-h4)"/><path d="M184 766 L212 742 L240 766 Z" fill="var(--c-h4)"/>
      <rect x="276" y="766" width="46" height="86" fill="var(--c-h5)"/><path d="M270 766 L299 740 L328 766 Z" fill="var(--c-h5)"/>
      <rect x="362" y="766" width="44" height="74" fill="var(--c-h2)"/><path d="M356 766 L384 742 L412 766 Z" fill="var(--c-h2)"/>
      <rect x="448" y="766" width="46" height="92" fill="var(--c-h6)"/><path d="M442 766 L471 738 L500 766 Z" fill="var(--c-h6)"/>
      <rect x="536" y="766" width="44" height="72" fill="var(--c-h1)"/><path d="M530 766 L558 742 L586 766 Z" fill="var(--c-h1)"/>
      <rect x="622" y="766" width="46" height="88" fill="var(--c-h2)"/><path d="M616 766 L645 738 L674 766 Z" fill="var(--c-h2)"/>
      <rect x="710" y="766" width="44" height="78" fill="var(--c-h3)"/><path d="M704 766 L732 742 L760 766 Z" fill="var(--c-h3)"/>
      <rect x="798" y="766" width="46" height="90" fill="var(--c-h4)"/><path d="M792 766 L821 738 L850 766 Z" fill="var(--c-h4)"/>
      <rect x="886" y="766" width="44" height="76" fill="var(--c-h5)"/><path d="M880 766 L908 742 L936 766 Z" fill="var(--c-h5)"/>
      <rect x="972" y="766" width="46" height="84" fill="var(--c-h6)"/><path d="M966 766 L995 740 L1024 766 Z" fill="var(--c-h6)"/>
    </g>
    <g fill="none" stroke="var(--c-light)" stroke-width="2" opacity=".5">
      <path d="M40 780 V850 M120 780 V870 M214 780 V846 M300 780 V864 M388 780 V850 M470 780 V868 M560 780 V848 M646 780 V864 M732 780 V852 M820 780 V868 M910 780 V850 M996 780 V860"/>
    </g>
    <g stroke="var(--c-dark)" stroke-linecap="round" opacity=".3">
      <path d="M380 766 V732 H388 V766 Z M380 732 Q 420 738 424 728" fill="none" stroke-width="3"/>
    </g>
    <g>
      <path d="M1094 740 V654" stroke="var(--c-stone2)" stroke-width="4"/>
      <rect x="1094" y="656" width="46" height="11" fill="var(--c-accent3)"/><rect x="1094" y="667" width="46" height="11" fill="var(--c-accent2)"/>
      <rect x="1094" y="678" width="46" height="11" fill="var(--c-accent3)"/>
      <path d="M1108 656 V689" stroke="var(--c-accent2)" stroke-width="5"/>
      <rect x="1094" y="656" width="14" height="33" fill="var(--c-accent3)"/>
      <path d="M1108 656 V689 M1101 672 H1108" stroke="var(--c-accent2)" stroke-width="5"/>
    </g>
    <g>
      <ellipse cx="470" cy="852" rx="12" ry="4" fill="var(--c-water2)" opacity=".45"/>
      <path d="M460 849 C 464 841 475 840 480 846 C 477 842 482 838 487 842 C 483 850 475 854 465 853 Z" fill="var(--c-light)"/>
      <path d="M496 862 C 500 855 510 854 514 860 C 512 856 516 852 520 856 C 517 863 510 866 501 865 Z" fill="var(--c-light)" opacity=".9"/>
      <path d="M410 870 C 414 863 424 862 428 868 C 426 864 430 860 434 864 C 431 871 424 874 415 873 Z" fill="var(--c-light)" opacity=".8"/>
    </g>
    <g stroke="var(--c-light)" stroke-linecap="round" opacity=".25">
      <path d="M660 790 h50 M760 820 h64 M880 850 h70 M700 878 h56 M1280 800 h60 M1360 842 h64 M1430 806 h44 M560 866 h48" stroke-width="3"/>
    </g>
    <g>
      <g class="city-bob" style="--bob-dur:7.4s">
        <ellipse cx="0" cy="14" rx="96" ry="7" fill="var(--c-water2)" opacity=".45"/>
        <path d="M-92 -2 H90 L74 16 H-74 Z" fill="var(--c-cream)"/>
        <path d="M-92 -2 H90 L86 4 H-90 Z" fill="var(--c-accent3)"/>
        <rect x="-34" y="-74" width="5" height="72" fill="var(--c-dark)"/>
        <path d="M-28 -72 C 12 -62 38 -38 34 -8 L-28 -8 Z" fill="var(--c-light)"/>
        <path d="M-36 -60 C -66 -50 -82 -30 -78 -8 L-36 -8 Z" fill="var(--c-light)" opacity=".85"/>
        <path d="M-34 -74 L-8 -80 L-34 -66 Z" fill="var(--c-accent2)"/>
        <rect x="44" y="-24" width="30" height="20" rx="3" fill="var(--c-stone)"/>
        <g class="win-lit"><rect x="48" y="-20" width="8" height="8" rx="1.5"/><rect x="60" y="-20" width="8" height="8" rx="1.5"/></g>
        <g class="win-glass"><rect x="48" y="-20" width="8" height="8" rx="1.5"/><rect x="60" y="-20" width="8" height="8" rx="1.5"/></g>
      </g>
    </g>
    <g transform="translate(1150 848)">
      <g class="city-bob" style="--bob-dur:6.2s">
        <ellipse cx="0" cy="14" rx="96" ry="7" fill="var(--c-water2)" opacity=".45"/>
        <path d="M-84 -2 H82 L68 14 H-68 Z" fill="var(--c-light)"/>
        <path d="M-84 -2 H82 L78 4 H-82 Z" fill="var(--c-accent3)"/>
        <rect x="-52" y="-22" width="88" height="20" rx="4" fill="var(--c-cream)"/>
        <g class="win-glass">${boatWindows}</g>
        <g class="win-lit">${boatWindows}</g>
        <rect x="38" y="-34" width="9" height="32" rx="2" fill="var(--c-stone)"/>
        <rect x="24" y="-52" width="3" height="20" fill="var(--c-dark)"/>
        <rect x="27" y="-52" width="19" height="9" fill="var(--c-accent3)"/>
        <path d="M33 -52 V-43 M27 -47 H49" stroke="var(--c-accent2)" stroke-width="2.4"/>
        <path d="M-60 -22 V-44" stroke="var(--c-dark)" stroke-width="2.4"/><path d="M-60 -44 L-42 -38 L-60 -32 Z" fill="var(--c-accent2)"/>
      </g>
    </g>
    <g transform="translate(250 860)"><g class="city-bob" style="--bob-dur:5.6s">
      <ellipse cx="0" cy="10" rx="64" ry="5" fill="var(--c-water2)" opacity=".45"/>
      <path d="M-58 0 C -44 -12 -14 -14 8 -12 C 30 -14 52 -10 62 0 C 46 10 -40 10 -58 0 Z" fill="var(--c-accent)"/>
      <path d="M-52 -2 C -36 -8 -12 -9 8 -8 C 28 -9 46 -6 56 -2 C 40 -6 -36 -6 -52 -2 Z" fill="var(--c-accent2)" opacity=".8"/>
      <rect x="-12" y="-22" width="34" height="16" rx="3" fill="var(--c-cream)"/>
      <rect class="win-lit" x="-7" y="-19" width="10" height="9" rx="1.5"/><rect class="win-glass" x="-7" y="-19" width="10" height="9" rx="1.5"/>
      <rect x="6" y="-34" width="7" height="14" fill="var(--c-dark)"/>
      <path d="M-46 -10 L-58 -24 M54 -10 L64 -22" stroke="var(--c-dark)" stroke-width="3" stroke-linecap="round"/>
    </g></g>
    <ellipse id="l-lake-reflection" cx="0" cy="838" rx="66" ry="106" fill="url(#l-glow-reflection)"/>
    <g id="l-foreground-snow-accum"><path d="M-40 760 C 320 752 700 764 1020 756 C 1260 750 1480 762 1640 754 V774 H-40 Z" fill="url(#l-accum-grad)" opacity=".9"/></g>
  </g>`;
}
function budapestArt() {
  const random = rng(1873);
  const hf = ["var(--c-h1)", "var(--c-h2)", "var(--c-h3)", "var(--c-h4)"];
  let row = "";
  let hx = 402;
  let hi = 0;
  while (hx < 730) {
    const hw = 52 + random() * 16;
    const hh = 86 + random() * 30;
    const top = 754 - hh;
    row += `<rect x="${n(hx)}" y="${n(top)}" width="${n(hw)}" height="${n(hh)}" fill="${hf[hi % hf.length]}"/>`;
    row += `<rect x="${n(hx + hw * 0.84)}" y="${n(top)}" width="${n(hw * 0.16)}" height="${n(hh)}" fill="var(--c-dark)" opacity=".12"/>`;
    row += `<path d="M${n(hx - 3)} ${n(top + 2)} L${n(hx + hw / 2)} ${n(top - 18)} L${n(hx + hw + 3)} ${n(top - 2)} Z" fill="var(--c-roof)"/>`;
    row += facade(hx + 5, top + 16, hw - 10, hh - 44, { cols: 3, rows: 2, mx: 4, my: 5, gx: 5, gy: 7, lit: 0.56, seed: 800 + hi });
    row += `<rect x="${n(hx + 8)}" y="${n(top + hh - 26)}" width="${n(hw * 0.3)}" height="26" rx="2" fill="var(--c-arch)"/>`;
    row += `<g class="lights-layer"><rect x="${n(hx + 8)}" y="${n(top + hh - 26)}" width="${n(hw * 0.3)}" height="26" rx="2" fill="#ffd98a"/></g>`;
    row += `<rect x="${n(hx + 6)}" y="${n(top - 2)}" width="${n(hw - 12)}" height="6" fill="var(--c-stone2)" opacity=".6"/>`;
    row += `<rect x="${n(hx + 8)}" y="${n(top + 52)}" width="${n(hw - 16)}" height="4" rx="2" fill="var(--c-stone2)" opacity=".75"/>`;
    row += `<g fill="${hi % 2 ? "var(--c-accent)" : "var(--c-accent2)"}"><circle cx="${n(hx + 12)}" cy="${n(top + 49)}" r="3.8"/><circle cx="${n(hx + 21)}" cy="${n(top + 47)}" r="4.4"/><circle cx="${n(hx + 30)}" cy="${n(top + 49)}" r="3.8"/></g>`;
    row += `<path d="M${n(hx + hw * 0.62)} ${n(top - 18)} V${n(top - 36)}" stroke="var(--c-dark)" stroke-width="2"/><path d="M${n(hx + hw * 0.62)} ${n(top - 36)} L${n(hx + hw * 0.62 + 16)} ${n(top - 31)} L${n(hx + hw * 0.62)} ${n(top - 25)} Z" fill="${hi % 2 ? "var(--c-accent3)" : "var(--c-accent)"}"/>`;
    hx += hw + 2;
    hi += 1;
  }
  let palaceArches = arcade(764, 678, 412, 46, 16, "var(--c-arch)", 0.56);
  let palaceArchesLit = arcade(764, 678, 412, 46, 16, "#ffd98a", 0.56);
  let upperWindows = "";
  for (let i = 0; i < 16; i += 1) {
    const wx = 772 + i * 25.4;
    upperWindows += `<path d="M${n(wx)} 672 V658 L${n(wx + 5)} 650 L${n(wx + 10)} 658 V672 Z"/>`;
  }
  let turrets = "";
  for (const tx of [758, 844, 914, 1026, 1094, 1180]) {
    turrets += `<rect x="${tx}" y="628" width="14" height="28" fill="var(--c-stone2)"/><path d="M${tx - 3} 628 L${tx + 7} 596 L${tx + 17} 628 Z" fill="var(--c-roof)"/>`;
  }
  const tower = (cx) => `
    <rect x="${cx - 19}" y="574" width="38" height="80" fill="var(--c-stone)"/>
    <rect x="${cx - 19}" y="574" width="10" height="80" fill="var(--c-light)" opacity=".3"/>
    <path d="M${cx - 11} 626 V598 L${cx} 582 L${cx + 11} 598 V626 Z" fill="var(--c-arch)"/>
    <path d="M${cx - 13} 574 L${cx} 494 L${cx + 13} 574 Z" fill="var(--c-roof)"/>
    <path d="M${cx - 13} 574 L${cx} 494 L${cx - 4} 574 Z" fill="var(--c-light)" opacity=".16"/>
    <path d="M${cx - 22} 574 V552 M${cx + 22} 574 V552" stroke="var(--c-stone2)" stroke-width="3.4" stroke-linecap="round"/>
    <path d="M${cx} 494 V478" stroke="var(--c-accent3)" stroke-width="2.6"/>
    <g class="lights-layer" fill="#ffd98a"><path d="M${cx - 11} 626 V598 L${cx} 582 L${cx + 11} 598 V626 Z"/></g>`;
  let crest = "";
  for (let i = 0; i < 26; i += 1) crest += `<path d="M${n(762 + i * 16.2)} 642 v-8 h9 v8 Z" fill="var(--c-stone2)" opacity=".75"/>`;
  let pinnacles = "";
  for (const px of [782, 800, 836, 856, 902, 1024, 1046, 1100, 1146, 1164]) {
    pinnacles += `<path d="M${px - 4} 650 V632 L${px} 620 L${px + 4} 632 V650 Z" fill="var(--c-stone2)"/><circle cx="${px}" cy="617" r="2.6" fill="var(--c-accent3)"/>`;
  }
  let roofFlags = "";
  for (const fx of [802, 882, 1062, 1150]) roofFlags += `<path d="M${fx} 652 V622" stroke="var(--c-stone2)" stroke-width="2"/><path d="M${fx} 622 L${fx + 18} 627 L${fx} 634 Z" fill="var(--c-accent)"/><path d="M${fx} 627.6 L${fx + 18} 627.6 L${fx + 18} 630.4 L${fx} 630.4 Z" fill="var(--c-light)"/>`;
  const rose = `<circle cx="970" cy="620" r="10" fill="var(--c-arch)"/><circle cx="970" cy="620" r="10" fill="none" stroke="var(--c-stone2)" stroke-width="2.6"/><path d="M970 611 V629 M961 620 H979 M964 614 L976 626 M976 614 L964 626" stroke="var(--c-stone2)" stroke-width="1.4"/><g class="lights-layer" fill="#ffd98a"><circle cx="970" cy="620" r="7"/></g>`;
  return `
  <g id="l-city-back">
    ${ridge([[-40, 656], [220, 630], [460, 644], [700, 662], [940, 668], [1200, 650], [1440, 634], [1640, 650]], 790, "var(--c-far)")}
    ${ridge([[-40, 702], [270, 680], [540, 694], [820, 704], [1100, 690], [1380, 696], [1640, 684]], 790, "var(--c-far2)", { opacity: 0.8 })}
    <g>
      <path d="M-40 624 C 30 592 110 570 200 562 C 290 566 352 590 412 624 L436 748 L-40 748 Z" fill="var(--c-hill)"/>
      <path d="M-40 664 C 50 640 140 626 236 628 C 316 632 372 650 420 678 L436 748 L-40 748 Z" fill="var(--c-hill2)" opacity=".9"/>
      <g fill="var(--c-stone2)">
        <rect x="58" y="566" width="150" height="58"/>
        <rect x="50" y="558" width="166" height="10"/>
        <rect x="112" y="526" width="40" height="44"/>
        <path d="M108 526 L132 498 L156 526 Z" fill="var(--c-dome)"/>
        <rect x="172" y="536" width="24" height="32"/>
        <path d="M168 536 L184 512 L200 536 Z" fill="var(--c-dome)"/>
        <path d="M132 498 V482" stroke="var(--c-accent3)" stroke-width="2.4"/>
      </g>
      <g fill="var(--c-stone)">
        <rect x="232" y="592" width="86" height="38"/>
        <rect x="226" y="584" width="98" height="10"/>
        <rect x="242" y="566" width="20" height="20"/><rect x="274" y="566" width="20" height="20"/>
        <path d="M240 566 L252 546 L264 566 Z" fill="var(--c-dome)"/>
        <path d="M272 566 L284 546 L296 566 Z" fill="var(--c-dome)"/>
        <path d="M238 584 V630 M254 584 V630 M270 584 V630 M286 584 V630 M302 584 V630" stroke="var(--c-stone2)" stroke-width="3" opacity=".7"/>
        <path d="M232 600 Q 249 588 266 600 Q 283 588 300 600" fill="none" stroke="var(--c-stone2)" stroke-width="2.4" opacity=".7"/>
      </g>
      <g fill="var(--c-stone2)" opacity=".9">
        <rect x="44" y="608" width="12" height="22"/><rect x="210" y="614" width="12" height="20"/><rect x="330" y="620" width="12" height="20"/>
        <path d="M44 608 L50 598 L56 608 Z M210 614 L216 604 L222 614 Z M330 620 L336 610 L342 620 Z" fill="var(--c-dome)"/>
      </g>
      <g fill="var(--c-arch)" opacity=".55">
        <rect x="74" y="584" width="7" height="12"/><rect x="94" y="584" width="7" height="12"/><rect x="114" y="586" width="7" height="12"/><rect x="140" y="586" width="7" height="12"/><rect x="160" y="584" width="7" height="12"/><rect x="182" y="584" width="7" height="12"/>
      </g>
    </g>
  </g>
  <g id="l-city-far">
    ${skyline({ x: 420, end: 700, base: 756, minW: 32, maxW: 56, minH: 44, maxH: 100, fills: ["var(--c-far2)", "var(--c-mid2)"], win: true, winX: 14, winY: 20, seed: 611 })}
    ${skyline({ x: 1340, end: 1640, base: 756, minW: 32, maxW: 56, minH: 50, maxH: 130, fills: ["var(--c-mid2)", "var(--c-far2)"], win: true, winX: 14, winY: 20, seed: 612 })}
  </g>
  <g id="l-city-mid">
    ${row}
    <g transform="translate(970 754) scale(1.12) translate(-970 -754)">
      <ellipse class="lamp-glow" cx="970" cy="560" rx="190" ry="120" opacity=".55"/>
      <rect x="760" y="652" width="420" height="102" fill="var(--c-stone)"/>
      <rect x="760" y="652" width="420" height="8" fill="var(--c-light)" opacity=".6"/>
      <rect x="756" y="642" width="428" height="12" fill="var(--c-stone2)"/>
      <path d="M760 660 H1180" stroke="var(--c-stone2)" stroke-width="2" opacity=".5"/>
      ${crest}
      <rect x="760" y="662" width="420" height="14" fill="var(--c-stone2)" opacity=".3"/>
      <rect x="936" y="590" width="68" height="16" fill="var(--c-stone2)" opacity=".3"/>
      <g fill="var(--c-arch)">${upperWindows}</g>
      <g class="lights-layer" fill="#ffd98a">${upperWindows}</g>
      ${palaceArches}
      <g class="lights-layer" fill="#ffd98a">${palaceArchesLit}</g>
      ${turrets}
      <g>${pinnacles}${roofFlags}</g>
      ${tower(870)}
      ${tower(1070)}
      <g><path d="M870 478 V454 M1070 478 V454" stroke="var(--c-stone2)" stroke-width="2.2"/><rect x="872" y="456" width="15" height="4" fill="var(--c-accent)"/><rect x="872" y="460" width="15" height="4" fill="var(--c-light)"/><rect x="872" y="464" width="15" height="4" fill="var(--c-accent3)"/><rect x="1072" y="456" width="15" height="4" fill="var(--c-accent)"/><rect x="1072" y="460" width="15" height="4" fill="var(--c-light)"/><rect x="1072" y="464" width="15" height="4" fill="var(--c-accent3)"/></g>
      <rect x="936" y="590" width="68" height="164" fill="var(--c-stone)"/>
      <rect x="936" y="590" width="14" height="164" fill="var(--c-light)" opacity=".3"/>
      <path d="M930 602 L970 566 L1010 602 Z" fill="var(--c-stone2)"/>
      <circle cx="970" cy="596" r="8" fill="var(--c-arch)"/>
      ${rose}
      <rect x="946" y="548" width="48" height="42" fill="var(--c-stone2)"/>
      <path d="M952 584 V562 M960 584 V562 M970 584 V562 M980 584 V562 M988 584 V562" stroke="var(--c-arch)" stroke-width="4" opacity=".8"/>
      <path d="M942 550 C 942 482 956 452 970 444 C 984 452 998 482 998 550 Z" fill="var(--c-dome)"/>
      <g fill="none" stroke="var(--c-stone2)" stroke-width="2.2" opacity=".75"><path d="M956 548 C 956 490 962 460 970 446 M970 548 V446 M984 548 C 984 490 978 460 970 446"/></g>
      <rect x="963" y="420" width="14" height="26" fill="var(--c-dome)"/>
      <path d="M959 422 Q 970 404 981 422 Z" fill="var(--c-stone2)"/>
      <path d="M970 408 V374" stroke="var(--c-accent3)" stroke-width="2.8"/>
      <circle cx="970" cy="372" r="3.4" fill="var(--c-accent3)"/>
      <rect x="756" y="744" width="428" height="10" fill="var(--c-stone2)"/>
      <g class="lights-layer">
        <path d="M966 600 l4 -6 l4 6 Z" fill="#ffd98a"/>
      </g>
    </g>
    ${roundTree(1232, 756, 0.56)}
    ${roundTree(1310, 752, 0.48)}
    ${blossomTree(1406, 756, 0.72)}
    ${roundTree(1510, 756, 0.62)}
    ${roundTree(1596, 752, 0.54)}
  </g>
  <g id="l-city-near"></g>
  <g id="l-city-front">
    <defs>
      <linearGradient id="budapest-water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--c-water)"/><stop offset="1" stop-color="var(--c-water2)"/></linearGradient>
    </defs>
    <rect x="-40" y="764" width="1680" height="136" fill="url(#budapest-water)"/>
    <rect x="-40" y="748" width="1680" height="18" fill="var(--c-quay)"/>
    <path d="M-40 766 H1640" stroke="var(--c-light)" stroke-width="4" opacity=".45"/>
    <g stroke="var(--c-light)" stroke-linecap="round" opacity=".25">
      <path d="M880 806 h54 M1040 838 h66 M1160 812 h52 M1300 854 h62 M1420 816 h46 M760 884 h56" stroke-width="3"/>
    </g>
    <g transform="translate(84 0)">
      <ellipse cx="230" cy="820" rx="250" ry="7" fill="var(--c-dark)" opacity=".18"/>
      <rect x="-40" y="800" width="530" height="12" fill="var(--c-stone2)"/>
      <rect x="-40" y="798" width="530" height="4" fill="var(--c-light)" opacity=".6"/>
      <g fill="var(--c-stone)">
        <rect x="100" y="726" width="44" height="88"/><rect x="96" y="720" width="52" height="10"/><rect x="96" y="772" width="52" height="8" fill="var(--c-stone2)"/><path d="M108 814 V780 Q122 758 136 780 V814 Z" fill="var(--c-arch)"/>
        <rect x="346" y="726" width="44" height="88"/><rect x="342" y="720" width="52" height="10"/><rect x="342" y="772" width="52" height="8" fill="var(--c-stone2)"/><path d="M354 814 V780 Q368 758 382 780 V814 Z" fill="var(--c-arch)"/>
      </g>
      <g class="lights-layer" fill="#ffd98a"><path d="M108 814 V780 Q122 758 136 780 V814 Z M354 814 V780 Q368 758 382 780 V814 Z"/></g>
      <path d="M-40 798 Q 40 770 100 730 Q 170 790 235 798 Q 300 790 346 728 Q 420 772 490 798" fill="none" stroke="var(--c-stone)" stroke-width="4"/>
      <path d="M-40 798 Q 40 770 100 730 Q 170 790 235 798 Q 300 790 346 728 Q 420 772 490 798" fill="none" stroke="var(--c-dark)" stroke-width="1.4" opacity=".4"/>
      <g fill="var(--c-stone2)"><path d="M122 730 V700 M368 730 V700"/></g>
      <g stroke="var(--c-dark)" stroke-width="2.4"><path d="M64 790 V802 M180 796 V806 M290 796 V806 M412 790 V802"/></g>
      <g class="lamp"><circle cx="64" cy="788" r="3.4"/><circle cx="180" cy="794" r="3.4"/><circle cx="290" cy="794" r="3.4"/><circle cx="412" cy="788" r="3.4"/></g>
      ${person(62, 798, 0.62)}
      ${person(262, 798, 0.6)}
      ${person(430, 798, 0.58)}
    </g>
    ${lampPost(736, 756, 0.82, { side: 1 })}
    ${lampPost(1226, 756, 0.82, { side: -1 })}
    ${person(772, 766, 0.7)}
    ${person(802, 767, 0.62, "var(--c-accent2)")}
    ${person(1200, 766, 0.62)}
    ${person(1248, 768, 0.7)}
    ${person(1282, 766, 0.58, "var(--c-accent)")}
    ${person(1476, 766, 0.68)}
    ${person(1512, 767, 0.58, "var(--c-accent2)")}
    <g transform="translate(1360 768)"><rect x="-24" y="-10" width="48" height="5" rx="2" fill="var(--c-stone2)"/><rect x="-20" y="-5" width="4" height="9" fill="var(--c-dark)"/><rect x="16" y="-5" width="4" height="9" fill="var(--c-dark)"/><path d="M-24 -10 V-19 H24 V-10 M-12 -19 V-10 M0 -19 V-10 M12 -19 V-10" fill="none" stroke="var(--c-stone2)" stroke-width="2.6"/></g>
    <g transform="translate(1408 768)"><rect x="-12" y="-10" width="24" height="10" rx="2" fill="var(--c-stone2)"/><circle cx="-6" cy="-13" r="5" fill="var(--c-accent)"/><circle cx="2" cy="-15" r="6" fill="var(--c-accent3)"/><circle cx="8" cy="-12" r="4.4" fill="var(--c-accent2)"/></g>
    <g transform="translate(660 862)">
      <ellipse cx="0" cy="24" rx="118" ry="7" fill="var(--c-dark)" opacity=".25"/>
      <rect x="-94" y="-34" width="188" height="36" rx="4" fill="var(--c-cream)"/>
      <rect x="-94" y="-6" width="188" height="8" fill="var(--c-accent)"/>
      <rect x="-104" y="0" width="208" height="16" rx="6" fill="var(--c-dark)"/>
      <rect x="-60" y="-52" width="122" height="20" rx="4" fill="var(--c-cream)"/>
      <rect x="-60" y="-52" width="122" height="4" rx="2" fill="var(--c-light)" opacity=".7"/>
      <rect x="-36" y="-64" width="16" height="14" fill="var(--c-stone2)"/>
      <rect x="-38" y="-68" width="20" height="5" rx="2" fill="var(--c-accent)"/>
      <g class="win-glass"><rect x="-84" y="-26" width="16" height="16" rx="3"/><rect x="-62" y="-26" width="16" height="16" rx="3"/><rect x="-40" y="-26" width="16" height="16" rx="3"/><rect x="-18" y="-26" width="16" height="16" rx="3"/><rect x="4" y="-26" width="16" height="16" rx="3"/><rect x="26" y="-26" width="16" height="16" rx="3"/><rect x="48" y="-26" width="16" height="16" rx="3"/><rect x="70" y="-26" width="16" height="16" rx="3"/></g>
      <g class="win-lit"><rect x="-84" y="-26" width="16" height="16" rx="3"/><rect x="-62" y="-26" width="16" height="16" rx="3"/><rect x="-40" y="-26" width="16" height="16" rx="3"/><rect x="-18" y="-26" width="16" height="16" rx="3"/><rect x="4" y="-26" width="16" height="16" rx="3"/><rect x="26" y="-26" width="16" height="16" rx="3"/><rect x="48" y="-26" width="16" height="16" rx="3"/><rect x="70" y="-26" width="16" height="16" rx="3"/></g>
      <g class="win-lit"><rect x="-52" y="-48" width="14" height="12" rx="2"/><rect x="-32" y="-48" width="14" height="12" rx="2"/><rect x="-12" y="-48" width="14" height="12" rx="2"/><rect x="8" y="-48" width="14" height="12" rx="2"/><rect x="28" y="-48" width="14" height="12" rx="2"/><rect x="48" y="-48" width="14" height="12" rx="2"/></g>
      <circle class="lamp" cx="-98" cy="-12" r="3.6"/><circle class="lamp" cx="98" cy="-12" r="3.6"/>
    </g>
    <g transform="translate(1316 862)">
      <ellipse cx="0" cy="14" rx="56" ry="5" fill="var(--c-dark)" opacity=".22"/>
      <path d="M-48 0 L48 0 L38 12 H-38 Z" fill="var(--c-dark)"/>
      <rect x="-34" y="-20" width="58" height="20" rx="3" fill="var(--c-cream)"/>
      <rect x="-36" y="-25" width="62" height="6" rx="2" fill="var(--c-accent)"/>
      <g class="win-lit"><rect x="-28" y="-16" width="12" height="10" rx="2"/><rect x="-12" y="-16" width="12" height="10" rx="2"/><rect x="4" y="-16" width="12" height="10" rx="2"/></g>
      <path d="M24 -24 V-44" stroke="var(--c-dark)" stroke-width="3"/>
      <circle class="lamp" cx="36" cy="-8" r="3.4"/>
    </g>
    <ellipse id="l-lake-reflection" cx="0" cy="838" rx="66" ry="106" fill="url(#l-glow-reflection)"/>
  </g>`;
}

function edinburghArt() {
  const random = rng(1745);
  const stoneFills = ["var(--c-mid)", "var(--c-stone)", "var(--c-mid2)", "var(--c-soot)", "var(--c-stone2)", "var(--c-mid)"];
  let oldTown = "";
  let x = 628;
  let i = 0;
  while (x < 1626) {
    const w = 56 + random() * 28;
    const h = 96 + random() * 64;
    const top = 744 - h;
    const bodyFill = stoneFills[i % stoneFills.length];
    const roofH = 20 + random() * 12;
    const roofFill = i % 3 === 0 ? "var(--c-roof)" : "var(--c-roof2)";
    oldTown += `<rect x="${n(x)}" y="${n(top)}" width="${n(w)}" height="${n(h)}" fill="${bodyFill}"/>`;
    oldTown += `<rect x="${n(x + w * 0.8)}" y="${n(top)}" width="${n(w * 0.2)}" height="${n(h)}" fill="var(--c-dark)" opacity=".13"/>`;
    oldTown += `<rect x="${n(x + w * 0.08)}" y="${n(top)}" width="${n(w * 0.16)}" height="${n(h)}" fill="var(--c-light)" opacity=".08"/>`;
    oldTown += `<path d="M${n(x - 2)} ${n(top + 1)} L${n(x + w / 2)} ${n(top - roofH)} L${n(x + w + 2)} ${n(top + 1)} Z" fill="${roofFill}"/>`;
    oldTown += `<path d="M${n(x - 2)} ${n(top + 1)} L${n(x + w / 2)} ${n(top - roofH)} L${n(x + w * 0.5)} ${n(top + 1)} Z" fill="var(--c-light)" opacity=".1"/>`;
    oldTown += `<path d="M${n(x - 2)} ${n(top + 1)} H${n(x + w + 2)}" stroke="var(--c-dark)" stroke-width="2.4" opacity=".45"/>`;
    const chN = 2 + Math.floor(random() * 2);
    for (let c = 0; c < chN; c += 1) {
      const cx = x + 6 + random() * (w - 24);
      const chH = 16 + random() * 12;
      oldTown += `<rect x="${n(cx)}" y="${n(top - roofH * 0.5 - chH)}" width="11" height="${n(chH + roofH * 0.5 + 4)}" fill="${bodyFill}"/>`;
      oldTown += `<rect x="${n(cx - 2)}" y="${n(top - roofH * 0.5 - chH - 3)}" width="15" height="4" fill="var(--c-dark)" opacity=".5"/>`;
      oldTown += `<rect x="${n(cx + 1.5)}" y="${n(top - roofH * 0.5 - chH - 10)}" width="3" height="8" fill="var(--c-roof2)"/><rect x="${n(cx + 6.5)}" y="${n(top - roofH * 0.5 - chH - 10)}" width="3" height="8" fill="var(--c-roof2)"/>`;
    }
    const dN = Math.max(1, Math.floor(w / 38));
    for (let d = 0; d < dN; d += 1) {
      const dx = x + 10 + (d * (w - 28)) / dN;
      const dy = top - roofH * 0.62;
      oldTown += `<rect x="${n(dx)}" y="${n(dy)}" width="14" height="14" fill="${roofFill}"/><path d="M${n(dx - 2)} ${n(dy + 1)} L${n(dx + 7)} ${n(dy - 6)} L${n(dx + 16)} ${n(dy + 1)} Z" fill="var(--c-roof2)"/><rect class="win-glass" x="${n(dx + 2.5)}" y="${n(dy + 3)}" width="9" height="9"/><rect class="win-lit" x="${n(dx + 2.5)}" y="${n(dy + 3)}" width="9" height="9"/>`;
    }
    const cols = Math.max(2, Math.floor((w - 6) / 17));
    const rows = Math.max(3, Math.floor((h - 36) / 24));
    oldTown += facade(x + 5, top + 8, w - 10, h - 40, { cols, rows, mx: 3, my: 3, gx: 4, gy: 7, lit: 0.52, seed: 900 + i * 13 });
    oldTown += `<rect x="${n(x)}" y="716" width="${n(w)}" height="28" fill="var(--c-soot)"/>`;
    oldTown += `<rect x="${n(x)}" y="716" width="${n(w)}" height="3.4" fill="var(--c-light)" opacity=".22"/>`;
    const shopW = w / 2;
    oldTown += `<rect x="${n(x + 4)}" y="724" width="${n(shopW - 7)}" height="18" rx="1.5" fill="var(--c-dark)" opacity=".72"/>`;
    oldTown += `<rect class="win-lit" x="${n(x + 5.6)}" y="725.6" width="${n(shopW - 10.2)}" height="14.8" rx="1"/>`;
    oldTown += `<rect x="${n(x + shopW + 3)}" y="722" width="${n(shopW - 8)}" height="22" rx="1.5" fill="var(--c-accent2)"/>`;
    oldTown += `<rect class="win-glass" x="${n(x + shopW + 5)}" y="725" width="${n(shopW * 0.42)}" height="16"/>`;
    oldTown += `<path d="M${n(x + 2)} 720 H${n(x + w - 2)}" stroke="var(--c-accent3)" stroke-width="2.4" opacity=".7"/>`;
    if (i % 3 === 0) oldTown += `<path d="M${n(x + 3)} 722 L${n(x + w - 3)} 722 L${n(x + w - 1)} 713 L${n(x + 1)} 713 Z" fill="var(--c-accent3)"/>`;
    if (i % 2 === 0) oldTown += `<path d="M${n(x + w - 8)} 700 h-13" stroke="var(--c-dark)" stroke-width="2"/><rect x="${n(x + w - 24)}" y="700" width="11" height="14" rx="2" fill="${i % 4 === 0 ? "var(--c-accent2)" : "var(--c-accent3)"}"/><circle cx="${n(x + w - 18.5)}" cy="707" r="2.6" fill="var(--c-light)"/>`;
    x += w + 1;
    i += 1;
  }

  let castleWin = "";
  let castleLit = "";
  for (let r = 0; r < 2; r += 1) {
    for (let c = 0; c < 3; c += 1) {
      const cell = `<rect x="${506 + c * 22}" y="${398 + r * 26}" width="11" height="16" rx="1"/>`;
      castleWin += cell;
      if ((r + c) % 2 === 0) castleLit += cell;
    }
  }
  let crenels = "";
  for (let cx = 344; cx < 700; cx += 22) crenels += `<rect x="${cx}" y="418" width="12" height="12" fill="var(--c-stone2)"/>`;
  let rockSpecks = "";
  const rockRandom = rng(88);
  for (let k = 0; k < 14; k += 1) {
    const sx = 290 + rockRandom() * 420;
    const sy = 548 + rockRandom() * 168;
    rockSpecks += `<path d="M${n(sx)} ${n(sy)} l${n(16 + rockRandom() * 22)} ${n(-4 - rockRandom() * 6)} l${n(10 + rockRandom() * 12)} ${n(6 + rockRandom() * 5)} l${n(-18 - rockRandom() * 14)} ${n(4 + rockRandom() * 4)} Z" fill="var(--c-crag2)" opacity="${(0.3 + rockRandom() * 0.3).toFixed(2)}"/>`;
  }

  let monument = "";
  monument += `<rect x="1050" y="752" width="140" height="10" fill="var(--c-stone2)"/><rect x="1056" y="744" width="128" height="9" fill="var(--c-soot)"/>`;
  const monTiers = [
    { y: 744, h: 70, w: 96, arches: 4 },
    { y: 674, h: 78, w: 70, arches: 3 },
    { y: 596, h: 62, w: 48, arches: 2 }
  ];
  monTiers.forEach((tier, idx) => {
    const half = tier.w / 2;
    const step = tier.w / tier.arches;
    let archD = "";
    let litD = "";
    for (let a = 0; a < tier.arches; a += 1) {
      const cx = 1120 - half + step * (a + 0.5);
      const aw = step * 0.58;
      const ah = tier.h * 0.56;
      const bottom = tier.y + 2;
      const path = `M${n(cx - aw / 2)} ${n(bottom)} V${n(bottom - ah + aw / 2)} Q${n(cx)} ${n(bottom - ah - aw * 0.35)} ${n(cx + aw / 2)} ${n(bottom - ah + aw / 2)} V${n(bottom)} Z`;
      archD += path;
      if (idx === 0) litD += path;
    }
    monument += `<path d="M${n(1120 - half)} ${n(tier.y + tier.h)} V${n(tier.y - 12)} Q1120 ${n(tier.y - 30)} ${n(1120 + half)} ${n(tier.y - 12)} V${n(tier.y + tier.h)} Z" fill="var(--c-soot)"/>`;
    monument += `<rect x="${n(1120 - half - 5)}" y="${n(tier.y - 6)}" width="${n(tier.w + 10)}" height="7" rx="1.5" fill="var(--c-stone2)"/>`;
    monument += `<rect x="${n(1120 - half + 2)}" y="${n(tier.y - 4)}" width="3.4" height="${n(tier.h + 4)}" fill="var(--c-light)" opacity=".16"/>`;
    monument += `<path d="${archD}" fill="var(--c-dark)" opacity=".78"/>`;
    for (const side of [-1, 1]) {
      const px = 1120 + side * (half - 2);
      monument += `<rect x="${n(px - 4.5)}" y="${n(tier.y - 40)}" width="9" height="46" fill="var(--c-soot)"/><path d="M${n(px - 6)} ${n(tier.y - 40)} L${n(px)} ${n(tier.y - 62)} L${n(px + 6)} ${n(tier.y - 40)} Z" fill="var(--c-soot)"/>`;
    }
    if (litD) monument += `<g class="lights-layer"><path d="${litD}" fill="var(--c-accent)" opacity=".85"/></g>`;
  });
  monument += `<path d="M1091 592 Q 1104 498 1114 450 M1149 592 Q 1136 498 1126 450 M1099 690 Q 1108 602 1115 542 M1141 690 Q 1132 602 1125 542" fill="none" stroke="var(--c-soot)" stroke-width="5" stroke-linecap="round"/>`;
  monument += `<path d="M1107 538 Q 1114 400 1120 262 Q 1126 400 1133 538 Z" fill="var(--c-soot)"/>`;
  monument += `<path d="M1107 538 Q 1114 400 1120 262" fill="none" stroke="var(--c-light)" stroke-width="2" opacity=".18"/>`;
  let crockets = "";
  for (let cy = 512; cy > 300; cy -= 24) {
    const t = (538 - cy) / 276;
    const half = 10 - t * 9.6;
    crockets += `<circle cx="${n(1120 - half - 1)}" cy="${cy}" r="3.4"/><circle cx="${n(1120 + half + 1)}" cy="${cy}" r="3.4"/>`;
  }
  monument += `<g fill="var(--c-soot)">${crockets}</g>`;
  monument += `<path d="M1120 262 V238 M1112 248 H1128" stroke="var(--c-soot)" stroke-width="3.4" stroke-linecap="round"/>`;
  monument += `<ellipse class="lamp-glow" cx="1120" cy="726" rx="72" ry="46"/>`;
  monument += `<circle class="lamp" cx="1092" cy="736" r="3.6"/><circle class="lamp" cx="1148" cy="736" r="3.6"/>`;

  let busWin = "";
  let busLit = "";
  for (let r = 0; r < 2; r += 1) {
    for (let c = 0; c < 6; c += 1) {
      const cell = `<rect x="${1342 + c * 28}" y="${680 + r * 30}" width="24" height="20" rx="3"/>`;
      busWin += cell;
      if ((c + r * 2) % 3 !== 1) busLit += cell;
    }
  }

  const cobbleRandom = rng(66);
  let cobbles = "";
  for (let row = 0; row < 5; row += 1) {
    const cy = 818 + row * 17;
    const size = 0.7 + row * 0.09;
    const count = Math.round(26 - row * 2);
    for (let k = 0; k < count; k += 1) {
      const cx = -30 + (k + (row % 2) * 0.5) * (1680 / count) + (cobbleRandom() - 0.5) * 22;
      const rx = (16 + cobbleRandom() * 12) * size;
      cobbles += `<ellipse cx="${n(cx)}" cy="${n(cy + (cobbleRandom() - 0.5) * 5)}" rx="${n(rx)}" ry="${n(3.4 + row * 0.6)}"/>`;
    }
  }
  let bollards = "";
  for (const bx of [620, 1180, 1260, 1580, 1620]) {
    bollards += `<rect x="${bx}" y="838" width="11" height="24" rx="4" fill="var(--c-dark)"/><rect x="${bx - 2}" y="834" width="15" height="6" rx="3" fill="var(--c-soot)"/><rect x="${bx + 2}" y="841" width="3" height="14" rx="1.5" fill="var(--c-light)" opacity=".22"/>`;
  }
  let planterFlowers = "";
  for (const [fx, fy] of [[96, 856], [1536, 862]]) {
    planterFlowers += `<rect x="${fx}" y="${fy}" width="86" height="22" rx="4" fill="var(--c-stone2)"/><rect x="${fx}" y="${fy}" width="86" height="6" rx="3" fill="var(--c-stone)"/>`;
    for (let k = 0; k < 9; k += 1) planterFlowers += `<circle cx="${fx + 9 + k * 8.4}" cy="${fy - 4 - (k % 3) * 2}" r="${4.2 + (k % 2)}" fill="${k % 2 === 0 ? "var(--c-flower)" : "var(--c-flower2)"}"/><circle cx="${fx + 6 + k * 8.4}" cy="${fy + 1}" r="3" fill="var(--c-green)"/>`;
  }
  let stepped = "";
  const stepSpecs = [[548, 746, 0.9], [574, 730, 0.82], [598, 712, 0.76], [620, 694, 0.7]];
  for (const [sx, sb, ss] of stepSpecs) {
    const sw = 30 * ss + 8;
    const sh = 86 * ss + 12;
    const st = sb - sh;
    stepped += `<rect x="${n(sx)}" y="${n(st)}" width="${n(sw)}" height="${n(sh)}" fill="${stoneFills[Math.round(sx) % stoneFills.length]}"/>`;
    stepped += `<rect x="${n(sx)}" y="${n(st)}" width="${n(sw * 0.22)}" height="${n(sh)}" fill="var(--c-light)" opacity=".12"/>`;
    stepped += `<path d="M${n(sx - 2)} ${n(st + 1)} L${n(sx + sw / 2)} ${n(st - 16 * ss)} L${n(sx + sw + 2)} ${n(st + 1)} Z" fill="${Math.round(sx) % 2 === 0 ? "var(--c-roof)" : "var(--c-roof2)"}"/>`;
    stepped += `<rect x="${n(sx + sw * 0.6)}" y="${n(st - 16 * ss - 4)}" width="7" height="${n(16 * ss + 8)}" fill="var(--c-stone2)"/>`;
    stepped += facade(sx + 4, st + 8, sw - 8, sh - 22, { cols: 2, rows: Math.max(2, Math.floor((sh - 22) / 22)), mx: 2, my: 2, gx: 3, gy: 5, lit: 0.5, seed: 740 + Math.round(sx) });
  }

  return `
  <g id="l-city-back">
    ${ridge([[-40, 628], [140, 596], [320, 574], [500, 590], [680, 616], [860, 630], [1040, 604], [1200, 548], [1350, 488], [1452, 462], [1548, 506], [1640, 532]], 830, "var(--c-hill)")}
    ${ridge([[-40, 676], [220, 648], [460, 640], [700, 662], [940, 674], [1180, 656], [1400, 630], [1640, 648]], 830, "var(--c-hill2)", { opacity: 0.8 })}
    <path d="M1220 560 L1310 505 L1372 478 M1396 470 L1452 500 L1510 540" fill="none" stroke="var(--c-crag2)" stroke-width="4" opacity=".5" stroke-linecap="round"/>
    <g fill="var(--c-far)" opacity=".92">
      <rect x="868" y="556" width="26" height="92"/><path d="M864 556 L881 512 L898 556 Z"/>
      <rect x="934" y="588" width="22" height="64"/><path d="M930 588 L945 548 L960 588 Z"/>
      <rect x="1004" y="602" width="46" height="56"/><path d="M1000 602 L1027 574 L1054 602 Z"/>
      <rect x="1170" y="592" width="20" height="62"/><path d="M1166 592 L1180 556 L1194 592 Z"/>
      <rect x="760" y="600" width="50" height="58"/><rect x="1090" y="616" width="58" height="48"/>
    </g>
    <g fill="none" stroke="var(--c-far2)" stroke-width="2.4" stroke-linecap="round" opacity=".85">
      <path d="M318 430 q 9 -10 18 0 q 7 -8 15 0 M372 456 q 8 -8 16 0"/>
      <path d="M1210 392 q 8 -9 16 0 q 7 -7 14 0 M1262 416 q 7 -7 14 0"/>
    </g>
  </g>
  <g id="l-city-far">
    <g>
      <path d="M214 744 C 250 700 276 640 302 596 C 330 550 364 512 406 496 L 604 492 C 664 506 704 552 736 606 C 762 650 790 700 812 744 Z" fill="var(--c-crag)"/>
      <path d="M406 496 L 604 492 C 640 500 668 520 692 548 C 664 534 640 528 610 526 L 442 528 C 428 518 416 506 406 496 Z" fill="var(--c-green2)" opacity=".7"/>
      <path d="M300 668 C 340 648 372 604 402 560 M520 742 C 530 690 548 636 574 588 M690 742 C 668 690 646 640 620 600" fill="none" stroke="var(--c-crag2)" stroke-width="5" opacity=".5" stroke-linecap="round"/>
      <path d="M250 690 C 290 676 336 664 388 660 M410 664 C 470 650 548 650 610 662" fill="none" stroke="var(--c-light)" stroke-width="3" opacity=".18" stroke-linecap="round"/>
      ${rockSpecks}
      <path d="M214 744 C 262 726 318 716 388 712 L 820 712 L 812 744 Z" fill="var(--c-crag2)" opacity=".5"/>
      <g transform="translate(532 506) scale(1.12) translate(-532 -506)">
      <rect x="336" y="438" width="372" height="62" fill="var(--c-stone2)"/>
      <path d="M336 458 H708 M336 478 H708" stroke="var(--c-dark)" stroke-width="2" opacity=".22"/>
      ${crenels}
      <path d="M340 500 C 340 462 360 440 394 432 L 430 432 C 452 442 462 468 466 500 Z" fill="var(--c-stone)"/>
      <path d="M340 500 C 340 462 360 440 394 432 L 408 432 C 378 442 358 464 356 500 Z" fill="var(--c-light)" opacity=".25"/>
      <path d="M366 470 v14 M398 462 v22 M432 474 v10" stroke="var(--c-dark)" stroke-width="5" opacity=".6" stroke-linecap="round"/>
      <rect x="472" y="382" width="120" height="120" fill="var(--c-stone)"/>
      <rect x="472" y="382" width="16" height="120" fill="var(--c-light)" opacity=".22"/>
      <rect x="578" y="382" width="14" height="120" fill="var(--c-dark)" opacity=".15"/>
      <path d="M462 384 L 532 344 L 602 384 Z" fill="var(--c-roof)"/>
      <path d="M478 380 L 532 350 L 586 380" fill="none" stroke="var(--c-light)" stroke-width="2.4" opacity=".25"/>
      <rect x="490" y="420" width="90" height="5" fill="var(--c-stone2)"/>
      <g class="win-glass">${castleWin}</g>
      <g class="lights-layer">${castleLit}</g>
      <rect x="610" y="404" width="72" height="96" fill="var(--c-stone2)"/>
      <path d="M602 406 L 646 372 L 690 406 Z" fill="var(--c-accent2)"/>
      <path d="M610 410 L 646 380 L 682 410" fill="none" stroke="var(--c-dark)" stroke-width="2.2" opacity=".3"/>
      <rect x="622" y="428" width="12" height="24" rx="1" class="win-glass"/><rect x="648" y="428" width="12" height="24" rx="1" class="win-glass"/>
      <rect class="win-lit" x="622" y="428" width="12" height="24" rx="1"/><rect class="win-lit" x="648" y="428" width="12" height="24" rx="1"/>
      <rect x="656" y="350" width="9" height="26" fill="var(--c-stone2)"/>
      <rect x="650" y="346" width="21" height="5" fill="var(--c-dark)" opacity=".5"/>
      <rect x="448" y="396" width="34" height="106" fill="var(--c-stone2)"/>
      <path d="M444 398 h8 v-8 h7 v8 h8 v-8 h8 v8 h7 Z" fill="var(--c-stone2)"/>
      <rect x="458" y="426" width="9" height="16" rx="1" class="win-glass"/>
      <rect x="492" y="366" width="3.4" height="34" fill="var(--c-stone2)"/>
      <path d="M495 368 L 534 376 L 495 388 Z" fill="var(--c-flag)"/>
      <path d="M495 368 L 534 376 M495 388 L 534 376 M510 371 V386 M522 374 V383" fill="none" stroke="var(--c-light)" stroke-width="2.4" opacity=".9"/>
      <rect x="520" y="668" width="10" height="16" rx="1" class="win-glass"/><rect x="520" y="668" width="10" height="16" rx="1" class="win-lit"/>
      <rect x="336" y="398" width="36" height="66" fill="var(--c-stone2)"/>
      <rect x="336" y="398" width="9" height="66" fill="var(--c-light)" opacity=".2"/>
      <path d="M330 400 L354 368 L378 400 Z" fill="var(--c-roof)"/>
      <path d="M352 368 V354" stroke="var(--c-stone2)" stroke-width="2.4"/><path d="M354 356 L372 361 L354 368 Z" fill="var(--c-flag)"/>
      <rect x="350" y="420" width="8" height="16" rx="1" class="win-glass"/>
      <path d="M564 502 V468 Q574 448 584 468 V502 Z" fill="var(--c-dark)"/>
      <path d="M571 500 V462 M578 500 V462 M566 470 H584" stroke="var(--c-dark)" stroke-width="2" opacity=".6" fill="none"/>
      <path d="M596 502 V474 Q604 460 612 474 V502 Z" fill="var(--c-dark)" opacity=".5"/>
      <g fill="var(--c-stone2)"><rect x="360" y="444" width="9" height="18" rx="1"/><rect x="392" y="446" width="9" height="18" rx="1"/><rect x="424" y="444" width="9" height="18" rx="1"/><rect x="650" y="452" width="9" height="20" rx="1"/><rect x="678" y="460" width="9" height="20" rx="1"/></g>
      <g class="win-lit"><rect x="392" y="446" width="9" height="18" rx="1"/><rect x="650" y="452" width="9" height="20" rx="1"/></g>
      <g fill="var(--c-dark)"><rect x="372" y="430" width="38" height="7" rx="3"/><circle cx="378" cy="439" r="6.4"/><rect x="418" y="430" width="38" height="7" rx="3"/><circle cx="424" cy="439" r="6"/></g>
      <rect x="606" y="380" width="2.6" height="30" fill="var(--c-stone2)"/><path d="M608 382 L630 388 L608 396 Z" fill="var(--c-flag)"/>
      </g>
    </g>
  </g>
  <g id="l-city-mid">
    ${stepped}
    ${oldTown}
    <g>
      ${monument}
    </g>
    ${roundTree(598, 746, 0.62)}
    ${roundTree(1588, 748, 0.7)}
  </g>
  <g id="l-city-near">
    <rect x="-40" y="744" width="1680" height="16" fill="var(--c-stone)"/>
    <rect x="-40" y="744" width="1680" height="3.4" fill="var(--c-light)" opacity=".45"/>
    <rect x="-40" y="760" width="1680" height="36" fill="var(--c-ground2)"/>
    <rect x="-40" y="760" width="1680" height="3" fill="var(--c-dark)" opacity=".3"/>
    <path d="M-40 778 H1640" stroke="var(--c-light)" stroke-width="2" opacity=".22" stroke-dasharray="26 20"/>
    <rect x="-40" y="783" width="1680" height="9" fill="var(--c-green2)" opacity=".45"/>
    <path d="M-40 787.5 H1640" stroke="var(--c-light)" stroke-width="2" opacity=".4" stroke-dasharray="18 14"/>
    <g>
      <ellipse cx="1424" cy="794" rx="96" ry="6" fill="var(--c-dark)" opacity=".3"/>
      <rect x="1332" y="670" width="184" height="120" rx="10" fill="var(--c-bus)"/>
      <path d="M1336 704 H1512 V730 H1336 Z" fill="var(--c-bus2)"/>
      <rect x="1332" y="758" width="184" height="16" fill="var(--c-bus2)" opacity=".85"/>
      <rect x="1340" y="676" width="168" height="10" rx="4" fill="var(--c-light)" opacity=".18"/>
      <g class="win-glass">${busWin}</g>
      <g class="win-lit">${busLit}</g>
      <rect x="1398" y="733" width="54" height="14" rx="2" fill="var(--c-dark)"/>
      <path d="M1404 741 H1446" stroke="var(--c-bus2)" stroke-width="3" stroke-dasharray="4 4"/>
      <rect x="1462" y="733" width="40" height="14" rx="2" fill="var(--c-dark)"/>
      <rect class="win-lit" x="1466" y="736" width="14" height="8" rx="1"/>
      <circle cx="1372" cy="792" r="15" fill="var(--c-dark)"/><circle cx="1372" cy="792" r="7" fill="var(--c-stone2)"/>
      <circle cx="1482" cy="792" r="15" fill="var(--c-dark)"/><circle cx="1482" cy="792" r="7" fill="var(--c-stone2)"/>
      <circle class="lamp" cx="1338" cy="778" r="4"/><circle class="lamp" cx="1512" cy="778" r="4"/>
    </g>
    <g>
      <ellipse cx="540" cy="796" rx="46" ry="5" fill="var(--c-dark)" opacity=".3"/>
      <path d="M500 796 V780 Q500 768 516 766 L532 750 Q540 744 556 746 L578 750 Q590 754 592 768 L592 796 Z" fill="var(--c-cab)"/>
      <path d="M534 752 Q540 748 552 749 L570 752 L578 762 H528 Z" fill="var(--c-glass)"/>
      <path d="M500 780 H592" stroke="var(--c-cab2)" stroke-width="3" opacity=".8"/>
      <rect x="534" y="740" width="20" height="7" rx="2" fill="var(--c-accent)"/>
      <circle cx="520" cy="797" r="11" fill="var(--c-dark)"/><circle cx="520" cy="797" r="5" fill="var(--c-cab2)"/>
      <circle cx="572" cy="797" r="11" fill="var(--c-dark)"/><circle cx="572" cy="797" r="5" fill="var(--c-cab2)"/>
      <circle class="lamp" cx="592" cy="786" r="3.4"/>
    </g>
    ${lampPost(700, 760, 0.86, { side: 1 })}
    ${lampPost(980, 760, 0.86, { side: -1 })}
    ${lampPost(1270, 760, 0.86, { side: 1 })}
    ${lampPost(1600, 760, 0.86, { side: -1 })}
    ${person(660, 794, 0.86)}
    ${person(690, 795, 0.72, "var(--c-accent3)")}
    ${person(760, 793, 0.6, "var(--c-accent2)")}
    ${person(940, 795, 0.8)}
    ${person(972, 794, 0.66, "var(--c-accent3)")}
    ${person(1240, 795, 0.84)}
    ${person(1310, 794, 0.7, "var(--c-accent2)")}
    ${person(164, 796, 0.88, "var(--c-accent2)")}
    ${person(206, 797, 0.72)}
  </g>
  <g id="l-city-front">
    <rect x="-40" y="796" width="1680" height="108" fill="var(--c-ground)"/>
    <rect x="-40" y="796" width="1680" height="12" fill="var(--c-stone)"/>
    <rect x="-40" y="796" width="1680" height="3.6" fill="var(--c-light)" opacity=".45"/>
    <path d="M-40 808 H1640" stroke="var(--c-dark)" stroke-width="3" opacity=".32"/>
    <g fill="var(--c-ground2)" opacity=".55">${cobbles}</g>
    <g>
      <path d="M-40 826 C 50 810 150 814 240 822 C 330 830 420 818 512 832 L 540 900 H-40 Z" fill="var(--c-green)"/>
      <path d="M-40 826 C 50 810 150 814 240 822 C 330 830 420 818 512 832 L 540 900 H-40 Z" fill="var(--c-green2)" opacity=".35"/>
      <path d="M-40 826 C 50 810 150 814 240 822 C 330 830 420 818 512 832" fill="none" stroke="var(--c-stone)" stroke-width="7"/>
      <path d="M-40 824 C 50 808 150 812 240 820 C 330 828 420 816 512 830" fill="none" stroke="var(--c-light)" stroke-width="2.2" opacity=".45"/>
      <g fill="var(--c-flower)"><circle cx="44" cy="872" r="5"/><circle cx="58" cy="864" r="4.4"/><circle cx="72" cy="874" r="5"/><circle cx="88" cy="866" r="4"/><circle cx="208" cy="862" r="5"/><circle cx="224" cy="854" r="4.4"/><circle cx="240" cy="864" r="5"/><circle cx="256" cy="856" r="4"/></g>
      <g fill="var(--c-flower2)"><circle cx="52" cy="858" r="4"/><circle cx="80" cy="856" r="3.6"/><circle cx="216" cy="848" r="4"/><circle cx="246" cy="848" r="3.6"/><circle cx="392" cy="866" r="5"/><circle cx="410" cy="858" r="4.4"/><circle cx="428" cy="868" r="5"/><circle cx="446" cy="860" r="4"/></g>
      <g fill="var(--c-green2)" opacity=".7"><ellipse cx="64" cy="880" rx="34" ry="8"/><ellipse cx="232" cy="872" rx="30" ry="7"/><ellipse cx="420" cy="876" rx="36" ry="8"/></g>
      <path d="M40 896 C 120 878 210 886 300 892 C 380 896 450 888 520 896" fill="none" stroke="var(--c-stone)" stroke-width="10" opacity=".55" stroke-linecap="round"/>
      <g>
        <rect x="182" y="846" width="44" height="7" rx="2" fill="var(--c-stone)"/>
        <rect x="186" y="816" width="36" height="30" fill="var(--c-stone2)"/>
        <path d="M178 818 L204 800 L230 818 Z" fill="var(--c-roof2)"/>
        <rect x="198" y="826" width="12" height="20" rx="2" fill="var(--c-dark)" opacity=".7"/>
        <path d="M204 800 V788" stroke="var(--c-dark)" stroke-width="2.4"/><path d="M206 790 L222 795 L206 800 Z" fill="var(--c-flower2)"/>
      </g>
      <g transform="translate(318 852)">
        <rect x="-14" y="0" width="28" height="18" rx="2" fill="var(--c-stone2)"/>
        <rect x="-18" y="18" width="36" height="7" rx="2" fill="var(--c-stone)"/>
        <path d="M-7 -18 C -9 -4 -11 -2 -12 0 H12 C 11 -2 9 -4 7 -18 Z" fill="var(--c-soot)"/>
        <circle cx="0" cy="-23" r="6" fill="var(--c-soot)"/>
        <path d="M-6 -20 Q 0 -30 8 -20 Z" fill="var(--c-soot)"/>
        <path d="M6 -10 L 22 -24" stroke="var(--c-soot)" stroke-width="3" stroke-linecap="round"/>
      </g>
    </g>
    ${roundTree(70, 852, 0.8)}
    ${roundTree(140, 842, 0.62)}
    ${roundTree(258, 850, 0.7)}
    ${roundTree(486, 852, 0.6)}
    <rect x="-40" y="884" width="1680" height="20" fill="var(--c-ground2)" opacity=".35"/>
    <path d="M-40 886 H1640" stroke="var(--c-light)" stroke-width="2.4" opacity=".35"/>
    <path d="M-40 846 H1640" stroke="var(--c-light)" stroke-width="2" opacity=".28" stroke-dasharray="34 24"/>
    <rect x="-40" y="866" width="1680" height="3.4" fill="var(--c-water2)" opacity=".25"/>
    ${puddles([[610, 834, 44, 6], [700, 860, 62, 8], [1040, 836, 42, 5.6], [1310, 864, 54, 7], [1520, 838, 36, 5]])}
    ${bollards}
    ${planterFlowers}
    <g transform="translate(884 878)">
      <ellipse cx="0" cy="14" rx="30" ry="4.4" fill="var(--c-dark)" opacity=".28"/>
      <path d="M-26 0 C -18 -12 -4 -14 4 -10 L 10 -16 L 8 -7 C 16 -6 22 -2 26 2 L 18 4 L 16 12 L 8 8 L 8 14 L 0 8 L -8 14 L -8 8 L -16 12 L -18 4 Z" fill="var(--c-soot)"/>
      <path d="M8 -16 Q 14 -24 20 -20 Q 16 -16 12 -10 Z" fill="var(--c-soot)"/>
      <circle cx="11" cy="-17" r="1.2" fill="var(--c-accent)"/>
      <path d="M-26 0 Q -34 -6 -30 -14" fill="none" stroke="var(--c-soot)" stroke-width="3.4" stroke-linecap="round"/>
    </g>
    <g transform="translate(840 890) scale(.82)">
      ${person(0, 0, 0.8, "var(--c-accent3)")}
    </g>
    <g transform="translate(916 894) scale(.62)">
      ${person(0, 0, 0.8, "var(--c-accent2)")}
    </g>
    ${person(646, 886, 0.9, "var(--c-accent2)")}
    ${person(682, 888, 0.76)}
    ${person(1120, 880, 0.86, "var(--c-accent3)")}
    ${person(1180, 882, 0.74, "var(--c-accent2)")}
    ${person(1476, 880, 0.9)}
    ${person(1518, 882, 0.72, "var(--c-accent3)")}
    <g transform="translate(560 882)">
      <circle cx="-12" cy="-11" r="10" fill="none" stroke="var(--c-dark)" stroke-width="2.6"/><circle cx="12" cy="-11" r="10" fill="none" stroke="var(--c-dark)" stroke-width="2.6"/>
      <path d="M-12 -11 L-4 -26 L10 -26 L12 -11 M-4 -26 L2 -11 L-12 -11 M10 -26 L11 -34 M6 -34 H16 M-4 -26 L-6 -34 M-11 -34 H-1" fill="none" stroke="var(--c-accent3)" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="0" cy="-44" r="5.4" fill="var(--c-soot)"/><path d="M-6 -39 h12 l2 12 h-16 Z" fill="var(--c-accent2)"/>
    </g>
    <g transform="translate(1090 892)">
      <ellipse cx="0" cy="8" rx="13" ry="3.4" fill="var(--c-dark)" opacity=".25"/>
      <path d="M-14 0 Q -10 -12 2 -10 L12 -13 L10 -5 Q 4 4 -6 6 L-8 12 H-12 L-11 4 Z" fill="var(--c-soot)"/>
      <circle cx="11" cy="-10" r="4.4" fill="var(--c-soot)"/><path d="M8 -14 l-2 -6 l6 5 Z" fill="var(--c-soot)"/>
    </g>
  </g>`;
}

function copenHouse(o) {
  const { x, w, h, base, fill, roofFill, gable, seed } = o;
  const top = base - h;
  const roofH = 26;
  let out = `<rect x="${n(x)}" y="${n(top)}" width="${n(w)}" height="${n(h)}" fill="${fill}"/>`;
  out += `<rect x="${n(x)}" y="${n(top)}" width="${n(w)}" height="5" fill="var(--c-light)" opacity=".3"/>`;
  out += `<rect x="${n(x + w * 0.82)}" y="${n(top)}" width="${n(w * 0.18)}" height="${n(h)}" fill="var(--c-dark)" opacity=".14"/>`;
  out += `<rect x="${n(x)}" y="${n(top + 4)}" width="4" height="${n(h - 4)}" fill="var(--c-light)" opacity=".18"/>`;
  if (gable === "step") {
    for (let s = 0; s < 3; s += 1) {
      const sw = w * (0.86 - s * 0.22);
      const sy = top - (s + 1) * 10;
      out += `<rect x="${n(x + (w - sw) / 2)}" y="${n(sy)}" width="${n(sw)}" height="12" fill="${roofFill}"/>`;
      out += `<rect x="${n(x + (w - sw) / 2)}" y="${n(sy)}" width="${n(sw)}" height="3" fill="var(--c-light)" opacity=".22"/>`;
    }
    out += `<rect x="${n(x + w / 2 - 6)}" y="${n(top - 42)}" width="12" height="16" rx="2" fill="${fill}"/><rect class="win-glass" x="${n(x + w / 2 - 3.5)}" y="${n(top - 39)}" width="7" height="10" rx="1.5"/><rect class="win-lit" x="${n(x + w / 2 - 3.5)}" y="${n(top - 39)}" width="7" height="10" rx="1.5"/>`;
  } else if (gable === "curve") {
    out += `<path d="M${n(x - 2)} ${n(top)} C${n(x + 2)} ${n(top - 16)} ${n(x + w * 0.28)} ${n(top - 16)} ${n(x + w * 0.34)} ${n(top - 34)} H${n(x + w * 0.66)} C${n(x + w * 0.72)} ${n(top - 16)} ${n(x + w - 2)} ${n(top - 16)} ${n(x + w + 2)} ${n(top)} Z" fill="${roofFill}"/>`;
    out += `<path d="M${n(x + 1)} ${n(top - 1)} C${n(x + 5)} ${n(top - 15)} ${n(x + w * 0.29)} ${n(top - 17)} ${n(x + w * 0.35)} ${n(top - 33)} H${n(x + w * 0.65)} C${n(x + w * 0.71)} ${n(top - 17)} ${n(x + w - 5)} ${n(top - 15)} ${n(x + w - 1)} ${n(top - 1)}" fill="none" stroke="var(--c-light)" stroke-width="2.4" opacity=".3"/>`;
    out += `<circle cx="${n(x + w / 2)}" cy="${n(top - 19)}" r="6" fill="var(--c-light)" opacity=".45"/><circle cx="${n(x + w / 2)}" cy="${n(top - 19)}" r="2.6" fill="var(--c-dark)" opacity=".4"/>`;
  } else if (gable === "cornice") {
    out += `<path d="M${n(x - 3)} ${n(top + 1)} L${n(x + 4)} ${n(top - 22)} H${n(x + w - 4)} L${n(x + w + 3)} ${n(top + 1)} Z" fill="${roofFill}"/>`;
    out += `<path d="M${n(x - 3)} ${n(top + 1)} L${n(x + 4)} ${n(top - 22)} H${n(x + w * 0.45)} L${n(x + w * 0.38)} ${n(top + 1)} Z" fill="var(--c-light)" opacity=".12"/>`;
    out += `<rect x="${n(x + w * 0.22)}" y="${n(top - 46)}" width="${n(w * 0.56)}" height="26" fill="${fill}"/><path d="M${n(x + w * 0.16)} ${n(top - 46)} H${n(x + w * 0.84)} L${n(x + w * 0.74)} ${n(top - 56)} H${n(x + w * 0.26)} Z" fill="${roofFill}"/>`;
    out += `<rect class="win-glass" x="${n(x + w * 0.38)}" y="${n(top - 40)}" width="${n(w * 0.24)}" height="15" rx="1.5"/><rect class="win-lit" x="${n(x + w * 0.38)}" y="${n(top - 40)}" width="${n(w * 0.24)}" height="15" rx="1.5"/>`;
    out += `<rect x="${n(x - 3)}" y="${n(top - 26)}" width="${n(w + 6)}" height="5" fill="var(--c-light)" opacity=".4"/>`;
  } else {
    out += `<path d="M${n(x - 2)} ${n(top + 1)} L${n(x + w / 2)} ${n(top - roofH)} L${n(x + w + 2)} ${n(top + 1)} Z" fill="${roofFill}"/>`;
    out += `<path d="M${n(x - 2)} ${n(top + 1)} L${n(x + w / 2)} ${n(top - roofH)} L${n(x + w * 0.5)} ${n(top + 1)} Z" fill="var(--c-light)" opacity=".1"/>`;
    out += `<rect x="${n(x + w * 0.3)}" y="${n(top - roofH * 0.7)}" width="${n(w * 0.2)}" height="15" fill="${roofFill}"/><path d="M${n(x + w * 0.26)} ${n(top - roofH * 0.7)} L${n(x + w * 0.4)} ${n(top - roofH * 0.7 - 9)} L${n(x + w * 0.54)} ${n(top - roofH * 0.7)} Z" fill="${roofFill}"/><rect class="win-glass" x="${n(x + w * 0.34)}" y="${n(top - roofH * 0.7 + 3)}" width="${n(w * 0.12)}" height="10"/>`;
  }
  const cx = x + w * 0.68;
  out += `<rect x="${n(cx)}" y="${n(top - 52)}" width="11" height="46" fill="var(--c-brick2)"/><rect x="${n(cx - 2)}" y="${n(top - 55)}" width="15" height="4" fill="var(--c-dark)" opacity=".5"/><rect x="${n(cx + 2)}" y="${n(top - 62)}" width="3" height="8" fill="var(--c-brick2)"/><rect x="${n(cx + 6)}" y="${n(top - 62)}" width="3" height="8" fill="var(--c-brick2)"/>`;
  const cols = Math.max(2, Math.floor((w - 8) / 17));
  out += facade(x + 5, top + 10, w - 10, h - 52, { cols, rows: Math.max(2, Math.floor((h - 52) / 30)), mx: 3, my: 3, gx: 4, gy: 8, lit: 0.56, seed });
  const trim = seed % 3 === 0 ? "var(--c-flag)" : seed % 3 === 1 ? "var(--c-accent2)" : "var(--c-accent3)";
  out += `<rect x="${n(x + 2)}" y="${n(top + 40)}" width="${n(w - 4)}" height="3" fill="var(--c-light)" opacity=".28"/>`;
  out += `<rect x="${n(x + 3)}" y="${n(base - 58)}" width="${n(w - 6)}" height="4" fill="var(--c-light)" opacity=".3"/>`;
  out += `<rect x="${n(x + w * 0.1)}" y="${n(base - 61)}" width="${n(w * 0.46)}" height="4" rx="2" fill="var(--c-wood)"/>`;
  out += `<g fill="${trim}"><circle cx="${n(x + w * 0.16)}" cy="${n(base - 64)}" r="3.2"/><circle cx="${n(x + w * 0.27)}" cy="${n(base - 66)}" r="2.8"/><circle cx="${n(x + w * 0.38)}" cy="${n(base - 64)}" r="3.2"/><circle cx="${n(x + w * 0.49)}" cy="${n(base - 66)}" r="2.8"/></g>`;
  out += `<g fill="var(--c-light)"><rect x="${n(x + w * 0.4)}" y="${n(base - 68)}" width="3" height="3" rx="1.5"/><rect x="${n(x + w * 0.55)}" y="${n(base - 68)}" width="3" height="3" rx="1.5"/></g>`;
  if (seed % 2 === 0) {
    out += `<path d="M${n(x + 2)} ${n(base - 34)} H${n(x + w - 2)} L${n(x + w - 9)} ${n(base - 50)} H${n(x + 9)} Z" fill="${trim}"/>`;
    out += `<path d="M${n(x + 2)} ${n(base - 34)} H${n(x + w - 2)}" stroke="var(--c-light)" stroke-width="2" opacity=".5"/><path d="M${n(x + w * 0.28)} ${n(base - 34)} L${n(x + w * 0.34)} ${n(base - 50)} M${n(x + w * 0.62)} ${n(base - 34)} L${n(x + w * 0.66)} ${n(base - 50)}" stroke="var(--c-light)" stroke-width="1.8" opacity=".45"/>`;
  } else {
    out += `<path d="M${n(x + w - 9)} ${n(top + 34)} h-12" stroke="var(--c-dark)" stroke-width="2"/><rect x="${n(x + w - 23)}" y="${n(top + 36)}" width="11" height="13" rx="2" fill="${trim}"/><circle cx="${n(x + w - 17.5)}" cy="${n(top + 42.5)}" r="2.6" fill="var(--c-light)"/>`;
  }
  out += `<rect x="${n(x)}" y="${n(base - 34)}" width="${n(w)}" height="34" fill="var(--c-dark)" opacity=".82"/>`;
  out += `<rect class="win-lit" x="${n(x + 5)}" y="${n(base - 29)}" width="${n(w * 0.44)}" height="22" rx="1.5"/>`;
  out += `<rect x="${n(x + w * 0.6)}" y="${n(base - 32)}" width="${n(w * 0.26)}" height="32" rx="2" fill="${fill}"/><rect class="win-glass" x="${n(x + w * 0.64)}" y="${n(base - 26)}" width="${n(w * 0.18)}" height="12" rx="1.5"/>`;
  out += `<rect x="${n(x - 2)}" y="${n(base - 38)}" width="${n(w + 4)}" height="5" rx="2" fill="var(--c-accent)" opacity=".9"/>`;
  return out;
}

function copenBike(x, base, s = 1) {
  return `<g transform="translate(${n(x)} ${n(base)}) scale(${s})" fill="none" stroke="var(--c-dark)" stroke-width="2.6" stroke-linecap="round"><circle cx="-13" cy="-10" r="10"/><circle cx="13" cy="-10" r="10"/><path d="M-13 -10 L-4 -26 L10 -26 L13 -10 M-4 -26 L2 -10 L-13 -10 M10 -26 L11 -33 M6 -33 H16 M-4 -26 L-6 -33 M-11 -33 H-1"/><path d="M13 -10 L-22 -32 H-30" stroke="var(--c-accent3)"/><rect x="-38" y="-40" width="14" height="10" rx="2" fill="var(--c-wood)" stroke="none"/></g>`;
}

function copenhagenArt() {
  const random = rng(1770);
  const fills = ["var(--c-ny1)", "var(--c-ny2)", "var(--c-ny3)", "var(--c-ny4)", "var(--c-ny5)", "var(--c-ny6)", "var(--c-ny7)"];
  const roofFills = ["var(--c-roof)", "var(--c-roof2)", "var(--c-copper)", "var(--c-roof)"];
  const gables = ["step", "point", "curve", "cornice", "point", "step", "curve", "cornice"];
  let leftRow = "";
  let x = 24;
  let i = 0;
  while (x < 1000) {
    const w = 56 + random() * 18;
    const h = 112 + random() * 62;
    leftRow += copenHouse({ x, w, h, base: 746, fill: fills[i % 7], roofFill: roofFills[i % 4], gable: gables[i % 8], seed: 300 + i * 11 });
    x += w + 1;
    i += 1;
  }
  let rightRow = "";
  x = 1046;
  i = 0;
  while (x < 1612) {
    const w = 50 + random() * 16;
    const h = 96 + random() * 46;
    rightRow += copenHouse({ x, w, h, base: 736, fill: fills[(i + 3) % 7], roofFill: roofFills[(i + 1) % 4], gable: gables[(i + 2) % 8], seed: 700 + i * 13 });
    x += w + 1;
    i += 1;
  }
  let flags = "";
  for (const [fx, fy] of [[190, 596], [520, 580], [850, 610], [1400, 596]]) {
    flags += `<path d="M${fx} ${fy + 44} V${fy}" stroke="var(--c-stone2)" stroke-width="3"/><rect x="${fx + 2}" y="${fy}" width="26" height="17" fill="var(--c-flag)"/><path d="M${fx + 10} ${fy} V${fy + 17} M${fx + 2} ${fy + 8.5} H${fx + 28}" stroke="var(--c-light)" stroke-width="3.4"/>`;
  }
  let refl = "";
  for (let rx = 40, ri = 0; rx < 1590; rx += 44, ri += 1) {
    refl += `<rect x="${rx}" y="788" width="26" height="${28 + (ri % 5) * 10}" rx="3" fill="${fills[ri % 7]}"/>`;
  }
  let quayCobbles = "";
  const quayRandom = rng(313);
  for (let k = 0; k < 46; k += 1) {
    const cx = -20 + quayRandom() * 1640;
    const cy = 752 + quayRandom() * 16;
    quayCobbles += `<ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${n(6 + quayRandom() * 7)}" ry="${n(1.6 + quayRandom() * 1.4)}"/>`;
  }
  let bollards = "";
  for (let bx = 54; bx < 1600; bx += 104) bollards += `<rect x="${bx}" y="760" width="10" height="16" rx="3.5" fill="var(--c-dark)"/><ellipse cx="${bx + 5}" cy="760" rx="7" ry="3" fill="var(--c-stone2)"/>`;
  let edgeBollards = "";
  for (const bx of [116, 506, 878, 1356, 1552]) {
    edgeBollards += `<rect x="${bx - 9}" y="758" width="18" height="26" rx="5" fill="var(--c-dark)"/><ellipse cx="${bx}" cy="758" rx="10" ry="4.4" fill="var(--c-stone2)"/><ellipse cx="${bx - 2}" cy="761" rx="4" ry="1.8" fill="var(--c-light)" opacity=".35"/><path d="M${bx + 9} 776 q 14 6 26 2" fill="none" stroke="var(--c-sail)" stroke-width="2.4" opacity=".7"/>`;
  }
  let shipYards = "";
  for (const [mx, list] of [[-47, [[-150, 96], [-220, 84], [-290, 66]]], [39.5, [[-170, 110], [-250, 92], [-330, 72], [-385, 46]]]]) {
    for (const [yy, ww] of list) {
      shipYards += `<rect x="${n(mx - ww / 2)}" y="${yy}" width="${ww}" height="4.4" rx="2.2" fill="var(--c-mast)"/><rect x="${n(mx - ww / 2 + 6)}" y="${yy + 4}" width="${ww - 12}" height="11" rx="5.5" fill="var(--c-sail)"/><path d="M${n(mx - ww / 2 + 12)} ${yy + 4} v11 M${n(mx)} ${yy + 4} v11 M${n(mx + ww / 2 - 12)} ${yy + 4} v11" stroke="var(--c-wood2)" stroke-width="1.4" opacity=".5"/>`;
    }
  }
  const terraceTable = (tx, ty, s) => `<g transform="translate(${tx} ${ty}) scale(${s})"><ellipse cx="0" cy="1" rx="16" ry="3.4" fill="var(--c-dark)" opacity=".25"/><rect x="-2" y="-15" width="4" height="15" fill="var(--c-dark)"/><ellipse cx="0" cy="-16" rx="16" ry="4.6" fill="var(--c-light)"/><ellipse cx="0" cy="-17.4" rx="15" ry="4" fill="var(--c-accent2)"/><rect x="-3.4" y="-25" width="6.8" height="8" rx="1.8" fill="var(--c-light)" opacity=".9"/><path d="M-24 -3 L-21 -12 H-11 L-8 -3 M-9 -13 V-2 M-21 -13 V-2 M-21 -12 H-11" stroke="var(--c-dark)" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M24 -3 L21 -12 H11 L8 -3 M9 -13 V-2 M21 -13 V-2 M21 -12 H11" stroke="var(--c-dark)" stroke-width="2.2" fill="none" stroke-linecap="round"/></g>`;
  const terraceParasol = (px, py, s, fill) => `<g transform="translate(${px} ${py}) scale(${s})"><rect x="-1.6" y="-56" width="3.2" height="56" fill="var(--c-dark)" opacity=".8"/><path d="M-42 -54 Q 0 -80 42 -54 Q 21 -48 0 -54 Q -21 -48 -42 -54 Z" fill="${fill}"/><path d="M-14 -56 Q 0 -80 14 -56 Q 0 -50 -14 -56 Z" fill="var(--c-light)" opacity=".85"/><path d="M-42 -54 Q -21 -76 0 -72 Q 21 -76 42 -54" fill="none" stroke="var(--c-light)" stroke-width="2.2" opacity=".5"/><circle class="lamp" cx="0" cy="-47" r="3.2"/><ellipse class="lamp-glow" cx="0" cy="-48" rx="34" ry="24"/></g>`;
  let operaMullions = "";
  for (let mx = 1262; mx < 1490; mx += 26) operaMullions += `<path d="M${mx} 606 V724"/>`;
  for (let my = 626; my < 724; my += 24) operaMullions += `<path d="M1246 ${my} H1496"/>`;

  return `
  <g id="l-city-back">
    <rect x="-40" y="636" width="1680" height="120" fill="var(--c-far2)" opacity=".32"/>
    <g fill="var(--c-far)">
      <rect x="-40" y="648" width="320" height="104"/>
      <rect x="70" y="614" width="46" height="40"/><path d="M64 614 L93 586 L122 614 Z"/>
      <rect x="252" y="566" width="72" height="186"/><rect x="246" y="554" width="84" height="16"/><rect x="266" y="516" width="44" height="40"/><path d="M262 516 L288 474 L314 516 Z"/>
      <rect x="452" y="630" width="190" height="122"/><rect x="430" y="654" width="40" height="98"/>
      <rect x="600" y="666" width="86" height="86"/>
    </g>
    <g>
      <rect x="690" y="474" width="26" height="278" fill="var(--c-far)"/>
      <rect x="684" y="470" width="38" height="8" fill="var(--c-far2)"/>
      <path d="M692 470 C 716 462 690 450 714 442 C 690 434 716 422 690 414 C 714 406 690 396 703 380" fill="none" stroke="var(--c-accent)" stroke-width="5" stroke-linecap="round"/>
      <path d="M703 470 V378" stroke="var(--c-far2)" stroke-width="3"/>
      <circle cx="703" cy="376" r="3.4" fill="var(--c-accent)"/>
    </g>
    <g>
      <rect x="1176" y="640" width="96" height="110" fill="var(--c-stone2)"/>
      <rect x="1190" y="650" width="70" height="10" fill="var(--c-light)" opacity=".35"/>
      <rect x="1236" y="588" width="348" height="160" fill="var(--c-stone)"/>
      <rect x="1248" y="604" width="252" height="122" fill="var(--c-glass)" opacity=".5"/>
      <g stroke="var(--c-light)" stroke-width="2" opacity=".45">${operaMullions}</g>
      <g class="win-lit"><rect x="1262" y="612" width="18" height="60"/><rect x="1314" y="612" width="18" height="60"/><rect x="1366" y="612" width="18" height="60"/><rect x="1418" y="612" width="18" height="60"/></g>
      <rect x="1236" y="726" width="348" height="22" fill="var(--c-stone2)"/>
      <path d="M1188 590 H1594 L1580 562 H1244 Z" fill="var(--c-roof)"/>
      <path d="M1188 590 H1594" stroke="var(--c-light)" stroke-width="3" opacity=".45"/>
      <path d="M1262 588 L1430 562 H1480 L1320 588 Z" fill="var(--c-light)" opacity=".1"/>
    </g>
    <g fill="none" stroke="var(--c-steel)" stroke-width="3.4" stroke-linecap="round">
      <path d="M1128 740 V560 M1106 586 H1172 M1128 560 L1172 588 M1128 560 L1094 518 M1094 518 V540"/>
      <path d="M1616 740 V584 M1596 610 H1644 M1616 584 L1644 610"/>
      <path d="M1128 560 L1160 560 M1616 584 L1632 584" stroke-width="2"/>
    </g>
    <g fill="var(--c-far2)" opacity=".85">
      <circle cx="752" cy="736" r="30"/><circle cx="800" cy="728" r="36"/><circle cx="858" cy="734" r="30"/><circle cx="906" cy="726" r="34"/>
      <circle cx="988" cy="738" r="26"/>
    </g>
    <g class="lights-layer" fill="var(--c-accent)"><circle cx="1128" cy="560" r="3.4"/><circle cx="1616" cy="584" r="3.4"/></g>
  </g>
  <g id="l-city-far">
    ${leftRow}
    ${flags}
  </g>
  <g id="l-city-mid">
    ${rightRow}
    <rect x="-40" y="746" width="1680" height="30" fill="var(--c-quay)"/>
    <rect x="-40" y="746" width="1680" height="4" fill="var(--c-light)" opacity=".42"/>
    <rect x="-40" y="770" width="1680" height="6" fill="var(--c-stone2)"/>
    <g fill="var(--c-ground2)" opacity=".4">${quayCobbles}</g>
    ${bollards}
    ${terraceTable(1146, 772, 0.9)}
    ${terraceTable(1250, 773, 0.9)}
    ${terraceTable(1198, 778, 0.82)}
    ${terraceParasol(1150, 774, 0.9, "var(--c-accent2)")}
    ${terraceParasol(1254, 775, 0.9, "var(--c-flag)")}
    ${copenBike(420, 772, 0.86)}
    ${copenBike(462, 773, 0.86)}
    ${copenBike(1486, 773, 0.86)}
    ${lampPost(78, 758, 0.86, { side: 1 })}
    ${lampPost(1006, 758, 0.86, { side: -1 })}
    ${lampPost(1408, 758, 0.86, { side: 1 })}
    ${roundTree(1556, 766, 0.62)}
    ${roundTree(1620, 768, 0.5)}
    ${person(352, 770, 0.82, "var(--c-accent3)")}
    ${person(388, 771, 0.68)}
    ${person(712, 772, 0.8, "var(--c-accent2)")}
    ${person(744, 771, 0.66)}
    ${person(1074, 772, 0.8)}
    ${person(1332, 771, 0.74, "var(--c-accent3)")}
    ${person(1530, 772, 0.68)}
  </g>
  <g id="l-city-near">
    <rect x="-40" y="766" width="1680" height="10" fill="var(--c-stone2)"/>
    <rect x="-40" y="766" width="1680" height="3.2" fill="var(--c-light)" opacity=".42"/>
    <g transform="translate(0 -8)">
    ${edgeBollards}
    <g>
      <rect x="236" y="752" width="40" height="26" rx="4" fill="var(--c-wood)"/>
      <path d="M246 752 V778 M258 752 V778 M266 752 V778" stroke="var(--c-wood2)" stroke-width="2.4"/><ellipse cx="256" cy="752" rx="20" ry="4" fill="var(--c-wood2)"/>
      <circle cx="244" cy="746" r="6" fill="var(--c-accent2)"/><circle cx="256" cy="742" r="7" fill="var(--c-flag)"/><circle cx="268" cy="747" r="5.6" fill="var(--c-accent)"/>
    </g>
    <g>
      <rect x="1006" y="756" width="44" height="22" rx="3" fill="var(--c-wood)"/>
      <path d="M1014 756 V778 M1028 756 V778 M1040 756 V778" stroke="var(--c-wood2)" stroke-width="2.2"/>
      <circle cx="1016" cy="752" r="5" fill="var(--c-accent2)"/><circle cx="1028" cy="748" r="6.4" fill="var(--c-ny5)"/><circle cx="1040" cy="752" r="5" fill="var(--c-accent)"/>
    </g>
    <g>
      <rect x="744" y="764" width="34" height="16" rx="2" fill="var(--c-wood)"/><rect x="748" y="750" width="26" height="15" rx="2" fill="var(--c-wood2)"/><path d="M744 770 H778 M748 757 H774" stroke="var(--c-wood2)" stroke-width="2"/>
    </g>
    ${person(660, 778, 0.8, "var(--c-accent3)")}
    ${person(690, 778, 0.68)}
    ${person(1436, 778, 0.74, "var(--c-accent2)")}
    </g>
  </g>
  <g id="l-city-front">
    <rect x="-40" y="776" width="1680" height="128" fill="var(--c-water)"/>
    <rect x="-40" y="832" width="1680" height="72" fill="var(--c-water2)" opacity=".55"/>
    <path d="M-40 778 H1640" stroke="var(--c-light)" stroke-width="3" opacity=".35"/>
    <g opacity=".3" transform="translate(0 -10)">${refl}</g>
    <g fill="none" stroke="var(--water-shine)" stroke-width="3" stroke-linecap="round" opacity=".45">
      <path class="water-shimmer" style="--delay:-1s" d="M360 814 H432"/>
      <path class="water-shimmer" style="--delay:-3s" d="M900 800 H972"/>
      <path class="water-shimmer" style="--delay:-2s" d="M1020 826 H1100"/>
      <path class="water-shimmer" style="--delay:-4.2s" d="M1290 868 H1368"/>
      <path class="water-shimmer" style="--delay:-1.6s" d="M1400 812 H1470"/>
      <path class="water-shimmer" style="--delay:-2.6s" d="M420 872 H500"/>
      <path class="water-shimmer" style="--delay:-3.6s" d="M1080 886 H1150"/>
      <path class="water-shimmer" style="--delay:-5s" d="M1500 854 H1570"/>
    </g>
    <g fill="var(--c-sail)">
      <g transform="translate(300 866)"><ellipse cx="0" cy="0" rx="15" ry="8"/><path d="M8 -2 C 14 -10 12 -22 4 -26 C 12 -26 18 -18 16 -8 C 15 -4 12 -2 8 -2 Z"/><path d="M14 -24 l7 1 l-6 4 Z" fill="var(--c-accent)"/></g>
      <g transform="translate(356 880) scale(.8)"><ellipse cx="0" cy="0" rx="15" ry="8"/><path d="M8 -2 C 14 -10 12 -22 4 -26 C 12 -26 18 -18 16 -8 C 15 -4 12 -2 8 -2 Z"/></g>
    </g>
    <g transform="translate(986 866)">
      <g class="city-bob" style="--bob-dur:4.6s">
        <path d="M-34 0 Q 0 12 34 0 L 28 -8 H -28 Z" fill="var(--c-wood)"/>
        <path d="M-28 -8 H28" stroke="var(--c-light)" stroke-width="2" opacity=".4"/>
        <path d="M-2 -8 V-28 M-2 -26 L 18 -18 L -2 -14 Z" fill="var(--c-sail)"/>
        <circle cx="-12" cy="-14" r="5" fill="var(--c-dark)"/><path d="M-18 -9 h12 v9 h-12 Z" fill="var(--c-accent3)"/>
        <path d="M12 0 L 36 -14" stroke="var(--c-wood2)" stroke-width="2.4" stroke-linecap="round"/>
      </g>
    </g>
    <g transform="translate(352 866) scale(.88)">
      <g class="city-bob" style="--bob-dur:7s">
        <ellipse cx="0" cy="14" rx="152" ry="8" fill="var(--c-water2)" opacity=".55"/>
        <path d="M-140 -6 C -108 18 94 20 146 0 L 126 -16 H -126 Z" fill="var(--c-wood2)"/>
        <path d="M-126 -14 H128 L122 -5 H-134 Z" fill="var(--c-wood)"/>
        <path d="M-128 -2 H134" stroke="var(--c-mast)" stroke-width="2.4" opacity=".5"/>
        <rect x="62" y="-48" width="68" height="34" rx="3" fill="var(--c-wood)"/>
        <rect x="58" y="-54" width="76" height="8" rx="3" fill="var(--c-wood2)"/>
        <g class="win-glass"><rect x="68" y="-42" width="13" height="13" rx="2"/><rect x="86" y="-42" width="13" height="13" rx="2"/><rect x="104" y="-42" width="13" height="13" rx="2"/></g>
        <g class="win-lit"><rect x="68" y="-42" width="13" height="13" rx="2"/><rect x="86" y="-42" width="13" height="13" rx="2"/></g>
        <path d="M132 -54 V-72" stroke="var(--c-mast)" stroke-width="3"/><circle class="lamp" cx="132" cy="-74" r="4"/><ellipse class="lamp-glow" cx="132" cy="-74" rx="26" ry="22"/>
        <path d="M140 -8 L 204 -44" stroke="var(--c-mast)" stroke-width="5" stroke-linecap="round"/>
        <path d="M-50 -14 V-356 M36 -14 V-412" stroke="var(--c-mast)" stroke-width="6.4" stroke-linecap="round"/>
        ${shipYards}
        <path d="M39.5 -412 L-136 -8 M39.5 -412 L144 -8 M-47 -356 L-134 -8 M-47 -356 L104 -8 M-47 -356 L39.5 -412" fill="none" stroke="var(--c-mast)" stroke-width="1.6" opacity=".42"/>
        <path d="M42 -412 H76 V-392 H42 Z" fill="var(--c-flag)"/><path d="M53 -412 V-392 M42 -402 H76" stroke="var(--c-light)" stroke-width="3"/>
        <g class="lamp"><circle cx="-104" cy="-1" r="3"/><circle cx="-70" cy="3" r="3"/><circle cx="-36" cy="6" r="3"/><circle cx="-2" cy="8" r="3"/><circle cx="32" cy="9" r="3"/></g>
      </g>
    </g>
    <g transform="translate(1216 858) scale(.82)">
      <g class="city-bob" style="--bob-dur:5.8s">
        <ellipse cx="0" cy="12" rx="108" ry="6" fill="var(--c-water2)" opacity=".5"/>
        <path d="M-100 -4 C -78 14 66 16 104 2 L 90 -12 H -90 Z" fill="var(--c-wood2)"/>
        <path d="M-90 -10 H90 L86 -4 H-96 Z" fill="var(--c-wood)"/>
        <rect x="-82" y="-34" width="72" height="24" rx="3" fill="var(--c-wood)"/>
        <g class="win-glass"><rect x="-76" y="-28" width="13" height="12" rx="2"/><rect x="-57" y="-28" width="13" height="12" rx="2"/><rect x="-38" y="-28" width="13" height="12" rx="2"/></g>
        <g class="win-lit"><rect x="-76" y="-28" width="13" height="12" rx="2"/><rect x="-57" y="-28" width="13" height="12" rx="2"/></g>
        <rect x="-6" y="-250" width="5.4" height="240" fill="var(--c-mast)"/>
        <rect x="-74" y="-190" width="86" height="4.4" fill="var(--c-mast)"/><rect x="-68" y="-186" width="74" height="11" rx="5.5" fill="var(--c-sail)"/>
        <rect x="-30" y="-120" width="60" height="4" fill="var(--c-mast)"/><rect x="-24" y="-116" width="48" height="9" rx="4.5" fill="var(--c-sail)"/>
        <path d="M-3.4 -246 L84 -12 M-3.4 -246 L-86 -12 M-3.4 -246 L-30 -190" fill="none" stroke="var(--c-mast)" stroke-width="1.6" opacity=".45"/>
        <path d="M1 -250 H32 V-230 H1 Z" fill="var(--c-flag)"/><path d="M11 -250 V-230 M1 -240 H32" stroke="var(--c-light)" stroke-width="2.6"/>
        <circle class="lamp" cx="90" cy="-14" r="3.4"/><ellipse class="lamp-glow" cx="90" cy="-14" rx="22" ry="20"/>
      </g>
    </g>
    <g fill="var(--c-sail)">
      <g transform="translate(668 852)"><ellipse cx="0" cy="0" rx="15" ry="8"/><path d="M8 -2 C 14 -10 12 -22 4 -26 C 12 -26 18 -18 16 -8 C 15 -4 12 -2 8 -2 Z"/><path d="M14 -24 l7 1 l-6 4 Z" fill="var(--c-accent)"/></g>
      <g transform="translate(724 872) scale(.78)"><ellipse cx="0" cy="0" rx="15" ry="8"/><path d="M8 -2 C 14 -10 12 -22 4 -26 C 12 -26 18 -18 16 -8 C 15 -4 12 -2 8 -2 Z"/><path d="M14 -24 l7 1 l-6 4 Z" fill="var(--c-accent)"/></g>
    </g>
    <g transform="translate(868 860)">
      <g class="city-bob" style="--bob-dur:5.4s">
        <path d="M-38 0 Q 0 12 38 0 L 30 -9 H -30 Z" fill="var(--c-wood)"/>
        <path d="M-30 -9 H30" stroke="var(--c-light)" stroke-width="2" opacity=".4"/>
        <circle cx="-10" cy="-15" r="5.4" fill="var(--c-accent3)"/><path d="M-16 -10 h12 v10 h-12 Z" fill="var(--c-accent3)"/>
        <path d="M10 2 L 38 -18" stroke="var(--c-wood2)" stroke-width="2.6" stroke-linecap="round"/>
      </g>
    </g>
    <ellipse id="l-lake-reflection" cx="0" cy="838" rx="70" ry="116" fill="url(#l-glow-reflection)"/>
  </g>`;
}

function dublinArt() {
  const random = rng(1791);
  const houseFills = ["var(--c-brick)", "var(--c-brick2)", "var(--c-cream)", "var(--c-ochre)", "var(--c-stone)", "var(--c-brick)"];
  const pubFills = ["var(--c-pub1)", "var(--c-pub2)", "var(--c-pub3)", "var(--c-pub4)"];
  let row = "";
  let x = -24;
  let i = 0;
  while (x < 646) {
    const w = 74 + random() * 24;
    const h = 132 + random() * 52;
    const top = 744 - h;
    const bodyFill = houseFills[i % houseFills.length];
    const roofH = 20 + random() * 8;
    row += `<rect x="${n(x)}" y="${n(top)}" width="${n(w)}" height="${n(h)}" fill="${bodyFill}"/>`;
    row += `<rect x="${n(x + w * 0.82)}" y="${n(top)}" width="${n(w * 0.18)}" height="${n(h)}" fill="var(--c-dark)" opacity=".12"/>`;
    row += `<rect x="${n(x)}" y="${n(top)}" width="${n(w)}" height="4.6" fill="var(--c-light)" opacity=".35"/>`;
    row += `<path d="M${n(x - 2)} ${n(top + 1)} L${n(x + w / 2)} ${n(top - roofH)} L${n(x + w + 2)} ${n(top + 1)} Z" fill="${i % 2 === 0 ? "var(--c-roof)" : "var(--c-roof2)"}"/>`;
    row += `<rect x="${n(x + 10)}" y="${n(top - roofH * 0.36 + 2)}" width="${n(w - 20)}" height="3" fill="var(--c-light)" opacity=".22"/>`;
    for (let c = 0; c < 2; c += 1) {
      const cx = x + (c === 0 ? 12 : w - 26);
      const chH = 18 + random() * 8;
      row += `<rect x="${n(cx)}" y="${n(top - roofH - chH + 6)}" width="12" height="${n(chH + 12)}" fill="${i % 2 === 0 ? "var(--c-brick2)" : bodyFill}"/>`;
      row += `<rect x="${n(cx - 2)}" y="${n(top - roofH - chH + 3)}" width="16" height="4" fill="var(--c-dark)" opacity=".5"/>`;
      row += `<rect x="${n(cx + 2)}" y="${n(top - roofH - chH - 3)}" width="3" height="7" fill="var(--c-accent)"/><rect x="${n(cx + 7)}" y="${n(top - roofH - chH - 3)}" width="3" height="7" fill="var(--c-accent)"/>`;
    }
    const cols = Math.max(3, Math.floor((w - 6) / 19));
    const rows = Math.max(2, Math.floor((h - 56) / 26));
    row += facade(x + 6, top + 9, w - 12, h - 54, { cols, rows, mx: 3, my: 3, gx: 5, gy: 8, lit: 0.52, seed: 1200 + i * 9 });
    const pubFill = pubFills[i % pubFills.length];
    row += `<rect x="${n(x)}" y="710" width="${n(w)}" height="34" fill="${pubFill}"/>`;
    row += `<rect x="${n(x)}" y="710" width="${n(w)}" height="4" fill="var(--c-light)" opacity=".32"/>`;
    row += `<rect x="${n(x + 5)}" y="717" width="${n(w * 0.5)}" height="21" rx="1.5" fill="var(--c-dark)" opacity=".55"/>`;
    row += `<rect class="win-glass" x="${n(x + 6.5)}" y="718.5" width="${n(w * 0.5 - 3)}" height="18"/>`;
    row += `<rect class="win-lit" x="${n(x + 6.5)}" y="718.5" width="${n(w * 0.5 - 3)}" height="18"/>`;
    row += `<rect x="${n(x + w * 0.6)}" y="716" width="${n(w * 0.2)}" height="28" rx="1.5" fill="var(--c-dark)" opacity=".8"/>`;
    row += `<path d="M${n(x + w * 0.6 + 2)} 742 V724 Q${n(x + w * 0.6 + w * 0.1)} 718 ${n(x + w * 0.8 - 2)} 724 V742 Z" fill="var(--c-accent2)"/>`;
    row += `<path d="M${n(x + w * 0.87)} 716 V698" stroke="var(--c-dark)" stroke-width="2.4"/><rect x="${n(x + w * 0.87 - 13)}" y="698" width="26" height="14" rx="1.5" fill="var(--c-accent)"/><circle cx="${n(x + w * 0.87 - 5)}" cy="705" r="2.4" fill="var(--c-dark)"/><circle cx="${n(x + w * 0.87 + 5)}" cy="705" r="2.4" fill="var(--c-dark)"/>`;
    if (i % 2 === 0) row += `<path d="M${n(x + 2)} 712 L${n(x + w - 2)} 712 L${n(x + w)} 703 H${n(x)} Z" fill="${i % 4 === 0 ? "var(--c-pub2)" : "var(--c-pub1)"}"/>`;
    row += `<rect x="${n(x + 2)}" y="${n(top + 34)}" width="${n(w - 4)}" height="4" fill="var(--c-light)" opacity=".28"/>`;
    row += `<path d="M${n(x + 4)} ${n(top + 44)} Q ${n(x + w / 2)} ${n(top + 58)} ${n(x + w - 4)} ${n(top + 44)}" fill="none" stroke="var(--c-dark)" stroke-width="1.6" opacity=".4"/>`;
    row += `<g fill="${i % 2 === 0 ? "var(--c-accent)" : "var(--c-pub2)"}"><circle cx="${n(x + 12)}" cy="${n(top + 52)}" r="3.4"/><circle cx="${n(x + 20)}" cy="${n(top + 55)}" r="3"/><circle cx="${n(x + 28)}" cy="${n(top + 52)}" r="3.4"/></g>`;
    row += `<g fill="${i % 3 === 0 ? "var(--c-pub2)" : i % 3 === 1 ? "var(--c-pub3)" : "var(--c-pub4)"}"><circle cx="${n(x + w - 26)}" cy="${n(top + 52)}" r="3.4"/><circle cx="${n(x + w - 18)}" cy="${n(top + 55)}" r="3"/><circle cx="${n(x + w - 10)}" cy="${n(top + 52)}" r="3.4"/></g>`;
    x += w + 1;
    i += 1;
  }

  let customWin = "";
  let customLit = "";
  for (let r = 0; r < 2; r += 1) {
    for (let c = 0; c < 17; c += 1) {
      const wx = 886 + c * 32;
      if (wx > 1084 && wx < 1236) continue;
      const cell = `<rect x="${wx}" y="${636 + r * 46}" width="14" height="26" rx="1.5"/>`;
      customWin += cell;
      if ((c + r * 2) % 3 !== 1) customLit += cell;
    }
  }
  let balustrade = "";
  for (let bx = 884; bx < 1400; bx += 18) {
    if (bx > 1088 && bx < 1228) continue;
    balustrade += `<rect x="${bx}" y="580" width="8" height="10" fill="var(--c-stone2)"/>`;
  }
  let columns = "";
  for (let k = 0; k < 6; k += 1) {
    const cx = 1108 + k * 20;
    columns += `<rect x="${cx}" y="594" width="9" height="148" fill="var(--c-light)"/><rect x="${cx + 6}" y="594" width="3" height="148" fill="var(--c-stone2)" opacity=".55"/><rect x="${cx - 2}" y="590" width="13" height="6" fill="var(--c-light)"/><rect x="${cx - 2}" y="736" width="13" height="8" fill="var(--c-stone)"/>`;
  }
  let rightBlocks = `<rect x="1456" y="610" width="80" height="134" fill="var(--c-far)"/><rect x="1548" y="584" width="62" height="160" fill="var(--c-far2)"/><rect x="1614" y="626" width="40" height="118" fill="var(--c-far)"/>`;
  let cobbles = "";
  const quayRandom = rng(505);
  for (let k = 0; k < 44; k += 1) {
    cobbles += `<ellipse cx="${n(-20 + quayRandom() * 1640)}" cy="${n(750 + quayRandom() * 20)}" rx="${n(7 + quayRandom() * 8)}" ry="${n(1.8 + quayRandom() * 1.4)}"/>`;
  }
  let quayBollards = "";
  for (let bx = 46; bx < 1600; bx += 92) quayBollards += `<rect x="${bx}" y="760" width="10" height="15" rx="3.5" fill="var(--c-dark)"/><ellipse cx="${bx + 5}" cy="760" rx="7" ry="3" fill="var(--c-stone)"/>`;
  let railPosts = "";
  for (let rx = -20; rx < 1630; rx += 44) railPosts += `<rect x="${rx}" y="758" width="4" height="20" fill="var(--c-dark)"/>`;
  let wallJoints = "";
  for (let ry = 782; ry < 794; ry += 6) wallJoints += `<path d="M-40 ${ry} H1640"/>`;
  for (let rx = -20; rx < 1640; rx += 52) wallJoints += `<path d="M${rx} 778 V794 M${rx + 26} 786 V794"/>`;
  let bunting = "";
  for (let bx = 0, bi = 0; bx < 620; bx += 26, bi += 1) {
    const by = 606 + Math.sin((bx / 620) * Math.PI) * 24;
    bunting += `<path d="M${bx + 2} ${n(by)} l9 15 l9 -15 Z" fill="${bi % 4 === 0 ? "var(--c-pub2)" : bi % 4 === 1 ? "var(--c-accent)" : bi % 4 === 2 ? "var(--c-pub3)" : "var(--c-green)"}"/>`;
  }
  let farBridge = `<path fill-rule="evenodd" d="M640 752 H880 V790 H640 Z `;
  for (const [a, b] of [[652, 722], [734, 804], [816, 872]]) {
    const mid = (a + b) / 2;
    farBridge += `M${a} 790 Q${n(mid)} 770 ${b} 790 Z `;
  }
  farBridge += `" fill="var(--c-stone2)"/>`;
  farBridge += `<path d="M652 790 Q687 770 722 790 M734 790 Q769 770 804 790 M816 790 Q844 770 872 790" fill="none" stroke="var(--c-cream)" stroke-width="2.6" opacity=".75"/>`;
  farBridge += `<rect x="640" y="746" width="240" height="8" fill="var(--c-cream)"/><rect x="640" y="744" width="240" height="2.6" fill="var(--c-light)" opacity=".6"/>`;
  for (let fx = 648; fx < 876; fx += 12) farBridge += `<rect x="${fx}" y="735" width="2.4" height="11" fill="var(--c-cream)" opacity=".9"/>`;
  farBridge += `<rect x="640" y="733" width="240" height="3.4" fill="var(--c-cream)"/>`;
  farBridge += `<rect x="636" y="742" width="10" height="48" fill="var(--c-stone2)"/><rect x="874" y="742" width="10" height="48" fill="var(--c-stone2)"/>`;

  const bridgeL = 236;
  const bridgeR = 1016;
  let deckTop = "";
  let deckBottom = "";
  let railLine = "";
  for (let k = 0; k <= 32; k += 1) {
    const t = k / 32;
    const px = bridgeL + t * (bridgeR - bridgeL);
    const dy = 730 - 26 * Math.sin(Math.PI * t);
    deckTop += `${k === 0 ? "M" : "L"}${n(px)} ${n(dy)} `;
    deckBottom = `L${n(px)} ${n(dy + 12)} ` + deckBottom;
    railLine += `${k === 0 ? "M" : "L"}${n(px)} ${n(dy - 30)} `;
  }
  const deckPath = deckTop + deckBottom + "Z";
  const deckYAt = (px) => 730 - 26 * Math.sin(Math.PI * ((px - bridgeL) / (bridgeR - bridgeL)));
  let railPostsB = "";
  let lattice = "";
  for (let px = bridgeL + 8; px < bridgeR - 4; px += 26) {
    const dy = deckYAt(px);
    railPostsB += `<path d="M${px} ${n(dy - 30)} V${n(dy - 8)}"/>`;
    if (px + 26 < bridgeR - 4) {
      const dy2 = deckYAt(px + 26);
      lattice += `<path d="M${px} ${n(dy - 28)} L${px + 26} ${n(dy2 - 28)} M${px + 26} ${n(dy - 28)} L${px} ${n(dy2 - 28)}"/>`;
    }
  }
  const archCurve = (x1, x2, rise) => {
    let d = "";
    for (let k = 0; k <= 28; k += 1) {
      const t = k / 28;
      d += `${k === 0 ? "M" : "L"}${n(x1 + t * (x2 - x1))} ${n(802 - rise * Math.sin(Math.PI * t))} `;
    }
    return d;
  };
  let hangers = "";
  for (let t = 0.1; t < 0.92; t += 0.1) {
    const px = 262 + t * (990 - 262);
    const ay = 802 - 76 * Math.sin(Math.PI * t);
    hangers += `<path d="M${n(px)} ${n(ay)} V${n(deckYAt(px))}"/>`;
  }
  let bridgeLamps = "";
  for (const lx of [420, 626, 832]) {
    const base = deckYAt(lx) - 8;
    const top = base - 104;
    bridgeLamps += `<rect x="${lx - 2.8}" y="${n(top + 22)}" width="5.6" height="${n(base - top - 22)}" fill="var(--c-white)"/><rect x="${lx - 8}" y="${n(base - 8)}" width="16" height="5" rx="2" fill="var(--c-white)"/><path d="M${lx - 13} ${n(top)} H${lx + 13} L${lx + 9} ${n(top + 25)} H${lx - 9} Z" fill="var(--c-white)"/><path d="M${lx - 15} ${n(top)} L${lx} ${n(top - 12)} L${lx + 15} ${n(top)} Z" fill="var(--c-white)"/><ellipse class="lamp" cx="${lx}" cy="${n(top + 12)}" rx="5.4" ry="7.6"/><ellipse class="lamp-glow" cx="${lx}" cy="${n(top + 12)}" rx="32" ry="28"/>`;
  }
  let bridgePeople = "";
  for (const [px, sc, fill] of [[338, 0.56, "var(--c-dark)"], [498, 0.62, "var(--c-pub2)"], [712, 0.58, "var(--c-dark)"], [894, 0.62, "var(--c-pub3)"], [952, 0.54, "var(--c-dark)"]]) {
    bridgePeople += person(px, deckYAt(px) - 1, sc, fill);
  }
  const bench = (bx, by) => `<g transform="translate(${bx} ${by})"><rect x="-24" y="-10" width="48" height="4" rx="1.5" fill="var(--c-dark)"/><rect x="-24" y="-20" width="48" height="4" rx="1.5" fill="var(--c-dark)"/><rect x="-24" y="-22" width="4" height="18" fill="var(--c-dark)"/><rect x="20" y="-22" width="4" height="18" fill="var(--c-dark)"/><rect x="-21" y="-6" width="4" height="7" fill="var(--c-dark)"/><rect x="17" y="-6" width="4" height="7" fill="var(--c-dark)"/></g>`;

  return `
  <g id="l-city-back">
    ${ridge([[-40, 650], [160, 612], [340, 590], [520, 606], [700, 626], [900, 632], [1100, 606], [1290, 580], [1460, 594], [1640, 620]], 830, "var(--c-hill)")}
    ${ridge([[-40, 696], [240, 664], [480, 654], [720, 672], [960, 684], [1200, 670], [1440, 650], [1640, 664]], 830, "var(--c-hill2)", { opacity: 0.8 })}
    <g fill="var(--c-far)" opacity=".9">
      <rect x="40" y="606" width="72" height="140"/><rect x="128" y="628" width="54" height="118"/><rect x="210" y="596" width="46" height="150"/>
      <rect x="596" y="640" width="50" height="106"/><rect x="838" y="620" width="58" height="126"/><rect x="1466" y="604" width="80" height="142"/><rect x="1556" y="634" width="64" height="112"/>
    </g>
    <g>
      <path d="M746 746 L755 190 Q760 150 765 190 L774 746 Z" fill="var(--c-steel)"/>
      <path d="M752 736 L758 196" fill="none" stroke="var(--c-light)" stroke-width="2.4" opacity=".6"/>
      <path d="M768 736 L764 220" fill="none" stroke="var(--c-dark)" stroke-width="2" opacity=".22"/>
      <ellipse cx="760" cy="744" rx="30" ry="6" fill="var(--c-far2)"/>
    </g>
    <g fill="none" stroke="var(--c-far2)" stroke-width="2.4" stroke-linecap="round" opacity=".8">
      <path d="M344 468 q 9 -10 18 0 q 7 -8 15 0 M402 492 q 8 -8 16 0"/>
      <path d="M1090 470 q 8 -9 16 0 q 7 -7 14 0"/>
    </g>
  </g>
  <g id="l-city-far">
    ${row}
    ${bunting}
    <g>
      <rect x="862" y="566" width="44" height="178" fill="var(--c-stone)"/>
      <rect x="1414" y="566" width="44" height="178" fill="var(--c-stone)"/>
      <rect x="880" y="592" width="560" height="152" fill="var(--c-cream)"/>
      <rect x="876" y="584" width="568" height="9" fill="var(--c-light)"/>
      <rect x="876" y="592" width="568" height="5" fill="var(--c-dark)" opacity=".18"/>
      <rect x="880" y="726" width="560" height="18" fill="var(--c-stone2)"/>
      ${balustrade}
      <g class="win-glass">${customWin}</g>
      <g class="lights-layer">${customLit}</g>
      <rect x="1094" y="536" width="132" height="208" fill="var(--c-stone)"/>
      <rect x="1130" y="494" width="60" height="44" fill="var(--c-stone)"/>
      <path d="M1134 512 V530 M1144 512 V530 M1154 512 V530 M1166 512 V530 M1176 512 V530 M1186 512 V530" stroke="var(--c-stone2)" stroke-width="3" opacity=".7"/>
      <path d="M1126 496 C 1128 462 1144 444 1160 438 C 1176 444 1192 462 1194 496 Z" fill="var(--c-green)"/>
      <path d="M1132 494 C 1136 468 1148 452 1160 446 M1160 494 V440 M1188 494 C 1184 468 1172 452 1160 446" fill="none" stroke="var(--c-green2)" stroke-width="2.6" opacity=".75"/>
      <path d="M1140 470 Q 1160 462 1180 470" fill="none" stroke="var(--c-light)" stroke-width="2" opacity=".4"/>
      <rect x="1124" y="492" width="72" height="7" rx="2" fill="var(--c-stone2)"/>
      <rect x="1152" y="420" width="16" height="20" fill="var(--c-light)"/>
      <path d="M1152 432 V422 M1160 432 V422 M1168 432 V422" stroke="var(--c-stone2)" stroke-width="2"/>
      <path d="M1148 420 L 1160 402 L 1172 420 Z" fill="var(--c-green)"/>
      <circle cx="1160" cy="398" r="4.4" fill="var(--c-accent)"/>
      <path d="M1090 592 L 1160 546 L 1230 592 Z" fill="var(--c-light)"/>
      <path d="M1108 588 L 1160 556 L 1212 588 Z" fill="var(--c-stone2)" opacity=".5"/>
      <rect x="1098" y="590" width="124" height="10" fill="var(--c-stone)"/>
      <circle cx="1160" cy="576" r="7" fill="var(--c-stone2)"/>
      <rect x="1112" y="602" width="96" height="142" fill="var(--c-stone2)" opacity=".45"/>
      <g class="win-glass"><rect x="1122" y="614" width="16" height="30" rx="2"/><rect x="1152" y="614" width="16" height="30" rx="2"/><rect x="1182" y="614" width="16" height="30" rx="2"/><rect x="1122" y="660" width="16" height="30" rx="2"/><rect x="1182" y="660" width="16" height="30" rx="2"/></g>
      <g class="win-lit"><rect x="1152" y="614" width="16" height="30" rx="2"/><rect x="1122" y="660" width="16" height="30" rx="2"/></g>
      ${columns}
      <rect x="1104" y="586" width="112" height="10" fill="var(--c-light)"/>
      <path d="M1148 742 V712 Q1160 698 1172 712 V742 Z" fill="var(--c-dark)" opacity=".78"/>
      <path d="M1151 742 V713 Q1160 703 1169 713 V742 Z" class="win-lit"/>
      <rect x="1094" y="738" width="132" height="8" fill="var(--c-stone2)"/>
      <rect x="1152" y="742" width="16" height="4" fill="var(--c-stone)"/>
      <rect x="1150" y="556" width="20" height="10" fill="var(--c-stone2)"/>
      <path d="M872 566 V512 M1438 566 V512" stroke="var(--c-stone2)" stroke-width="3"/>
      <path d="M874 512 H896 V528 H874 Z" fill="var(--c-green)"/><path d="M874 512 H884 V528 H874 Z" fill="var(--c-light)"/><path d="M886 512 H894 V528 H886 Z" fill="var(--c-flagO)"/>
      <path d="M1440 512 H1462 V528 H1440 Z" fill="var(--c-green)"/><path d="M1440 512 H1450 V528 H1440 Z" fill="var(--c-light)"/><path d="M1452 512 H1460 V528 H1452 Z" fill="var(--c-flagO)"/>
      ${rightBlocks}
    </g>
  </g>
  <g id="l-city-mid">
    <rect x="-40" y="744" width="1680" height="34" fill="var(--c-ground)"/>
    <rect x="-40" y="744" width="1680" height="4" fill="var(--c-light)" opacity=".42"/>
    <rect x="-40" y="772" width="1680" height="6" fill="var(--c-stone2)"/>
    <g fill="var(--c-ground2)" opacity=".4">${cobbles}</g>
    ${quayBollards}
    ${roundTree(606, 760, 0.56)}
    ${roundTree(844, 760, 0.48)}
    ${roundTree(1478, 762, 0.6)}
    ${roundTree(1572, 762, 0.5)}
    ${lampPost(130, 758, 0.82, { side: 1 })}
    ${lampPost(636, 758, 0.82, { side: -1 })}
    ${lampPost(1024, 758, 0.82, { side: 1 })}
    ${lampPost(1318, 758, 0.82, { side: -1 })}
    ${lampPost(1530, 758, 0.82, { side: 1 })}
    ${bench(704, 768)}
    ${person(252, 770, 0.8, "var(--c-pub2)")}
    ${person(286, 771, 0.68)}
    ${person(560, 771, 0.78, "var(--c-pub3)")}
    ${person(892, 772, 0.82)}
    ${person(924, 771, 0.68, "var(--c-ochre)")}
    ${person(1128, 772, 0.8)}
    ${person(1388, 771, 0.74, "var(--c-pub1)")}
    ${person(1420, 772, 0.64)}
  </g>
  <g id="l-city-near">
    <rect x="-40" y="778" width="1680" height="14" fill="var(--c-stone2)"/>
    <rect x="-40" y="778" width="1680" height="3.4" fill="var(--c-light)" opacity=".42"/>
    <g fill="none" stroke="var(--c-dark)" stroke-width="1.8" opacity=".22">${wallJoints}</g>
    <g fill="var(--c-dark)" opacity=".4">
      <path d="M70 794 V786 Q96 770 122 786 V794 Z"/><path d="M356 794 V786 Q382 770 408 786 V794 Z"/><path d="M646 794 V786 Q672 770 698 786 V794 Z"/><path d="M1370 794 V786 Q1396 770 1422 786 V794 Z"/><path d="M1548 794 V786 Q1574 770 1600 786 V794 Z"/>
    </g>
    ${railPosts}
    <rect x="-40" y="756" width="1680" height="4.4" fill="var(--c-dark)"/>
    <rect x="-40" y="756" width="1680" height="1.6" fill="var(--c-light)" opacity=".35"/>
    ${copenBike(310, 778, 0.84)}
    ${copenBike(352, 778, 0.84)}
    ${copenBike(1508, 778, 0.84)}
    ${person(540, 778, 0.8, "var(--c-accent2)")}
    ${person(572, 778, 0.68)}
    ${person(1146, 778, 0.76, "var(--c-pub3)")}
    ${person(700, 780, 0.84, "var(--c-pub2)")}
    ${person(738, 780, 0.7)}
    ${person(1400, 780, 0.78, "var(--c-ochre)")}
    ${person(1580, 782, 0.9)}
  </g>
  <g id="l-city-front">
    <rect x="-40" y="790" width="1680" height="114" fill="var(--c-water)"/>
    <rect x="-40" y="838" width="1680" height="66" fill="var(--c-water2)" opacity=".55"/>
    <path d="M-40 792 H1640" stroke="var(--c-light)" stroke-width="3" opacity=".35"/>
    <g opacity=".28" transform="translate(0 -10)">
      <rect x="60" y="804" width="26" height="34" fill="var(--c-brick)"/><rect x="130" y="804" width="28" height="44" fill="var(--c-cream)"/><rect x="210" y="804" width="26" height="38" fill="var(--c-pub2)"/><rect x="300" y="804" width="28" height="48" fill="var(--c-ochre)"/><rect x="392" y="804" width="26" height="40" fill="var(--c-pub1)"/><rect x="470" y="804" width="28" height="50" fill="var(--c-brick2)"/>
      <rect x="560" y="804" width="26" height="40" fill="var(--c-pub4)"/><rect x="630" y="804" width="28" height="46" fill="var(--c-brick)"/>
      <rect x="1060" y="804" width="40" height="46" fill="var(--c-cream)"/><rect x="1130" y="804" width="30" height="56" fill="var(--c-green)"/><rect x="1200" y="804" width="40" height="46" fill="var(--c-cream)"/><rect x="1300" y="804" width="30" height="40" fill="var(--c-stone)"/>
      <rect x="1420" y="804" width="26" height="38" fill="var(--c-pub3)"/><rect x="1490" y="804" width="28" height="44" fill="var(--c-cream)"/>
    </g>
    <g fill="none" stroke="var(--water-shine)" stroke-width="3" stroke-linecap="round" opacity=".45">
      <path class="water-shimmer" style="--delay:-1s" d="M80 836 H152"/>
      <path class="water-shimmer" style="--delay:-3s" d="M170 870 H248"/>
      <path class="water-shimmer" style="--delay:-2s" d="M1060 838 H1140"/>
      <path class="water-shimmer" style="--delay:-4.2s" d="M1300 862 H1372"/>
      <path class="water-shimmer" style="--delay:-1.6s" d="M1420 830 H1490"/>
      <path class="water-shimmer" style="--delay:-2.6s" d="M360 886 H436"/>
      <path class="water-shimmer" style="--delay:-3.6s" d="M1110 888 H1180"/>
      <path class="water-shimmer" style="--delay:-5s" d="M1510 876 H1580"/>
    </g>
    ${farBridge}
    <g>
      <path d="${deckPath}" fill="var(--c-dark)" opacity=".16" transform="translate(0 4)"/>
      <path d="${archCurve(258, 994, 76)}" fill="none" stroke="var(--c-white)" stroke-width="11" stroke-linecap="round"/>
      <path d="${archCurve(258, 994, 76)}" fill="none" stroke="var(--c-light)" stroke-width="2.4" stroke-linecap="round" opacity=".7" transform="translate(0 3.4)"/>
      <path d="${archCurve(274, 978, 60)}" fill="none" stroke="var(--c-white)" stroke-width="4" stroke-linecap="round" opacity=".85"/>
      <g fill="none" stroke="var(--c-white)" stroke-width="3" opacity=".8">${hangers}</g>
      <rect x="216" y="738" width="48" height="64" fill="var(--c-stone2)"/><rect x="216" y="738" width="48" height="5" fill="var(--c-light)" opacity=".4"/>
      <rect x="988" y="738" width="48" height="64" fill="var(--c-stone2)"/><rect x="988" y="738" width="48" height="5" fill="var(--c-light)" opacity=".4"/>
      <path d="${deckPath}" fill="var(--c-white)"/>
      <path d="${deckTop}" fill="none" stroke="var(--c-light)" stroke-width="2" opacity=".9"/>
      <path d="${railLine}" fill="none" stroke="var(--c-white)" stroke-width="4.6" stroke-linecap="round"/>
      <g fill="none" stroke="var(--c-white)" stroke-width="3.2" stroke-linecap="round">${railPostsB}</g>
      <g fill="none" stroke="var(--c-white)" stroke-width="1.5" opacity=".75">${lattice}</g>
      <path d="M560 708 H700" stroke="var(--c-white)" stroke-width="2.4" opacity=".7"/>
      <rect x="606" y="696" width="48" height="13" rx="2" fill="var(--c-stone2)"/><rect x="612" y="699.5" width="36" height="6" rx="1" fill="var(--c-light)" opacity=".6"/>
      ${bridgeLamps}
      ${bridgePeople}
      <g class="lamp"><circle cx="428" cy="730" r="2.6"/><circle cx="636" cy="730" r="2.6"/><circle cx="842" cy="730" r="2.6"/></g>
    </g>
    <g fill="var(--c-white)">
      <g transform="translate(1078 858)"><ellipse cx="0" cy="0" rx="14" ry="7.4"/><path d="M7 -2 C 13 -10 11 -21 4 -25 C 11 -25 17 -17 15 -8 C 14 -4 11 -2 7 -2 Z"/><path d="M13 -23 l6 1 l-5 4 Z" fill="var(--c-accent)"/></g>
      <g transform="translate(1130 872) scale(.78)"><ellipse cx="0" cy="0" rx="14" ry="7.4"/><path d="M7 -2 C 13 -10 11 -21 4 -25 C 11 -25 17 -17 15 -8 C 14 -4 11 -2 7 -2 Z"/></g>
    </g>
    <g transform="translate(150 862)">
      <g class="city-bob" style="--bob-dur:4.8s">
        <path d="M-42 0 Q 0 14 42 0 L 34 -9 H -34 Z" fill="var(--c-wood)"/>
        <path d="M-34 -9 H34" stroke="var(--c-light)" stroke-width="2" opacity=".4"/>
        <path d="M-6 -26 L 28 6 M-6 -26 L -38 6" stroke="var(--c-dark)" stroke-width="2.6" stroke-linecap="round"/>
        <circle cx="-12" cy="-24" r="5.4" fill="var(--c-pub2)"/><path d="M-20 -18 h16 v16 h-16 Z" fill="var(--c-pub2)"/>
        <circle cx="10" cy="-24" r="5.4" fill="var(--c-pub3)"/><path d="M2 -18 h16 v16 h-16 Z" fill="var(--c-pub3)"/>
      </g>
    </g>
    ${sailboat(1372, 852, 0.62)}
    <g fill="var(--c-white)">
      <g transform="translate(790 866)"><ellipse cx="0" cy="0" rx="14" ry="7.4"/><path d="M7 -2 C 13 -10 11 -21 4 -25 C 11 -25 17 -17 15 -8 C 14 -4 11 -2 7 -2 Z"/><path d="M13 -23 l6 1 l-5 4 Z" fill="var(--c-accent)"/></g>
      <g transform="translate(836 880) scale(.78)"><ellipse cx="0" cy="0" rx="14" ry="7.4"/><path d="M7 -2 C 13 -10 11 -21 4 -25 C 11 -25 17 -17 15 -8 C 14 -4 11 -2 7 -2 Z"/><path d="M13 -23 l6 1 l-5 4 Z" fill="var(--c-accent)"/></g>
    </g>
    <g transform="translate(920 862)">
      <g class="city-bob" style="--bob-dur:5.6s">
        <path d="M-40 0 Q 0 12 40 0 L 32 -9 H -32 Z" fill="var(--c-wood)"/>
        <path d="M-32 -9 H32" stroke="var(--c-light)" stroke-width="2" opacity=".4"/>
        <circle cx="-12" cy="-15" r="5.4" fill="var(--c-pub2)"/><path d="M-18 -10 h12 v10 h-12 Z" fill="var(--c-pub2)"/>
        <path d="M10 2 L 38 -18" stroke="var(--c-wood2)" stroke-width="2.6" stroke-linecap="round"/>
      </g>
    </g>
    <ellipse id="l-lake-reflection" cx="0" cy="842" rx="64" ry="98" fill="url(#l-glow-reflection)"/>
  </g>`;
}

function florenceHouse(x, w, h, base, fill, roofFill, seed) {
  const top = base - h;
  const roofH = 12 + (Math.round(w) % 9);
  let out = `<rect x="${n(x)}" y="${n(top)}" width="${n(w)}" height="${n(h)}" fill="${fill}"/>`;
  out += `<rect x="${n(x + w * 0.8)}" y="${n(top)}" width="${n(w * 0.2)}" height="${n(h)}" fill="var(--c-dark)" opacity=".12"/>`;
  out += `<rect x="${n(x)}" y="${n(top)}" width="${n(w)}" height="4.4" fill="var(--c-light)" opacity=".42"/>`;
  out += `<path d="M${n(x - 4)} ${n(top + 2)} L${n(x + 6)} ${n(top - roofH)} H${n(x + w - 6)} L${n(x + w + 4)} ${n(top + 2)} Z" fill="${roofFill}"/>`;
  out += `<path d="M${n(x - 4)} ${n(top + 2)} L${n(x + 6)} ${n(top - roofH)} H${n(x + w * 0.5)} L${n(x + w * 0.44)} ${n(top + 2)} Z" fill="var(--c-light)" opacity=".12"/>`;
  out += `<path d="M${n(x - 2)} ${n(top - roofH * 0.3)} H${n(x + w + 2)} M${n(x + 2)} ${n(top - roofH * 0.62)} H${n(x + w - 2)}" fill="none" stroke="var(--c-dark)" stroke-width="1.4" opacity=".2"/>`;
  out += `<rect x="${n(x + w * 0.68)}" y="${n(top - roofH - 15)}" width="11" height="20" fill="${fill}"/><rect x="${n(x + w * 0.68 - 2)}" y="${n(top - roofH - 18)}" width="15" height="4" fill="var(--c-roof2)"/>`;
  const cols = Math.max(2, Math.floor((w - 6) / 19));
  const rows = Math.max(2, Math.floor((h - 48) / 28));
  out += facade(x + 6, top + 10, w - 12, h - 46, { cols, rows, mx: 3, my: 3, gx: 5, gy: 8, lit: 0.5, seed });
  out += `<rect x="${n(x)}" y="${n(base - 32)}" width="${n(w)}" height="32" fill="var(--c-stone2)"/>`;
  out += `<rect x="${n(x)}" y="${n(base - 32)}" width="${n(w)}" height="3.4" fill="var(--c-light)" opacity=".35"/>`;
  const archW = (w - 16) / 2 - 5;
  for (let a = 0; a < 2; a += 1) {
    const ax = x + 7 + a * ((w - 14) / 2);
    const path = `M${n(ax)} ${n(base - 2)} V${n(base - 18)} Q${n(ax + archW / 2)} ${n(base - 31)} ${n(ax + archW)} ${n(base - 18)} V${n(base - 2)} Z`;
    out += `<path d="${path}" fill="var(--c-dark)" opacity=".74"/>`;
    out += `<path class="win-lit" d="${path}"/>`;
    out += `<path d="${path}" fill="none" stroke="var(--c-stone)" stroke-width="2" opacity=".7"/>`;
  }
  return out;
}

function florenceArt() {
  const random = rng(1436);
  let roofsFar = "";
  let x = -30;
  let i = 0;
  while (x < 1630) {
    const w = 46 + random() * 34;
    const h = 48 + random() * 62;
    const top = 766 - h;
    const bodyFill = i % 3 === 0 ? "var(--c-cream)" : i % 3 === 1 ? "var(--c-stone)" : "var(--c-ochre)";
    roofsFar += `<rect x="${n(x)}" y="${n(top)}" width="${n(w)}" height="${n(h)}" fill="${bodyFill}"/>`;
    roofsFar += `<path d="M${n(x - 2)} ${n(top + 1)} L${n(x + w * 0.12)} ${n(top - 10)} H${n(x + w * 0.88)} L${n(x + w + 2)} ${n(top + 1)} Z" fill="${i % 2 === 0 ? "var(--c-roof)" : "var(--c-roof2)"}"/>`;
    roofsFar += `<rect x="${n(x + w * 0.8)}" y="${n(top)}" width="${n(w * 0.2)}" height="${n(h)}" fill="var(--c-dark)" opacity=".1"/>`;
    roofsFar += facade(x + 4, top + 12, w - 8, h - 20, { cols: Math.max(2, Math.floor((w - 8) / 15)), rows: Math.max(1, Math.floor((h - 20) / 20)), mx: 2, my: 2, gx: 3, gy: 4, lit: 0.46, seed: 500 + i });
    x += w + 1;
    i += 1;
  }
  let farCypress = "";
  for (const [cx, cy, s] of [[60, 616, 0.44], [130, 604, 0.5], [172, 598, 0.42], [330, 600, 0.36], [420, 592, 0.5], [470, 586, 0.38], [880, 622, 0.42], [980, 598, 0.46], [1030, 602, 0.4], [1230, 606, 0.44], [1350, 616, 0.38], [1500, 594, 0.5], [1544, 600, 0.42], [1590, 606, 0.36]]) {
    farCypress += `<ellipse cx="${cx}" cy="${n(cy - 34 * s)}" rx="${n(9 * s)}" ry="${n(36 * s)}" fill="var(--c-cypress)"/>`;
  }
  let hillVillas = "";
  for (const [vx, vy, vs] of [[210, 602, 0.9], [1118, 600, 0.8], [1404, 586, 0.85]]) {
    hillVillas += `<g transform="translate(${vx} ${vy}) scale(${vs})"><rect x="-24" y="-30" width="48" height="30" fill="var(--c-cream)"/><rect x="-24" y="-30" width="9" height="30" fill="var(--c-light)" opacity=".4"/><path d="M-30 -30 L0 -52 L30 -30 Z" fill="var(--c-roof2)"/><rect x="-16" y="-24" width="8" height="11" class="win-glass"/><rect x="4" y="-24" width="8" height="11" class="win-glass"/><rect x="-16" y="-24" width="8" height="11" class="win-lit"/><rect x="-4" y="-14" width="9" height="14" fill="var(--c-dark)" opacity=".6"/><rect x="22" y="-58" width="10" height="30" fill="var(--c-stone2)"/><path d="M22 -58 L27 -74 L32 -58 Z" fill="var(--c-cypress)"/><circle cx="-36" cy="-14" r="12" fill="var(--c-cypress)" opacity=".65"/><rect x="-38" y="-6" width="4" height="8" fill="var(--c-wood2)"/></g>`;
  }

  let housesLeft = "";
  let hx = -26;
  let hi = 0;
  const hFills = ["var(--c-cream)", "var(--c-ochre)", "var(--c-pink)", "var(--c-stone)", "var(--c-cream)", "var(--c-ochre)"];
  while (hx < 410) {
    const hw = 62 + random() * 14;
    const hh = 116 + random() * 58;
    housesLeft += florenceHouse(hx, hw, hh, 766, hFills[hi % 6], hi % 2 === 0 ? "var(--c-roof)" : "var(--c-roof2)", 1300 + hi * 7);
    hx += hw + 1;
    hi += 1;
  }
  let housesRight = "";
  hx = 1372;
  hi = 0;
  while (hx < 1616) {
    const hw = 58 + random() * 14;
    const hh = 90 + random() * 48;
    housesRight += florenceHouse(hx, hw, hh, 766, hFills[(hi + 2) % 6], hi % 2 === 0 ? "var(--c-roof2)" : "var(--c-roof)", 1500 + hi * 9);
    hx += hw + 1;
    hi += 1;
  }
  let housesCenter = "";
  hx = 880;
  hi = 0;
  while (hx < 1110) {
    const hw = 50 + random() * 14;
    const hh = 66 + random() * 38;
    housesCenter += florenceHouse(hx, hw, hh, 764, hFills[(hi + 4) % 6], hi % 2 === 0 ? "var(--c-roof)" : "var(--c-roof2)", 1700 + hi * 5);
    hx += hw + 1;
    hi += 1;
  }

  let naveLancets = "";
  let naveLancetLit = "";
  for (let k = 0; k < 7; k += 1) {
    const wx = 446 + k * 46;
    const path = `M${wx} 684 V636 Q${wx + 13} 612 ${wx + 26} 636 V684 Z`;
    naveLancets += `<path d="${path}"/>`;
    if (k % 3 !== 2) naveLancetLit += `<path d="${path}"/>`;
  }
  let navePanels = "";
  for (let k = 0; k < 10; k += 1) {
    const px = 434 + k * 33;
    navePanels += `<rect x="${px}" y="710" width="24" height="32" fill="${k % 2 === 0 ? "var(--c-rose)" : "var(--c-marble2)"}" opacity=".7"/><rect x="${px}" y="710" width="24" height="32" fill="none" stroke="var(--c-white)" stroke-width="2.4"/>`;
  }
  let drumOculi = "";
  let tribuneOculi = "";
  for (let k = 0; k < 5; k += 1) drumOculi += `<circle cx="${588 + k * 36}" cy="522" r="8"/><circle cx="${588 + k * 36}" cy="522" r="8" fill="none" stroke="var(--c-marble2)" stroke-width="2.6"/>`;
  for (let k = 0; k < 3; k += 1) tribuneOculi += `<circle cx="${604 + k * 56}" cy="576" r="13"/><circle cx="${604 + k * 56}" cy="576" r="13" fill="none" stroke="var(--c-marble2)" stroke-width="3.4"/>`;
  let domeRibs = "";
  for (const d of ["M566 498 C 570 424 598 372 640 340", "M613 498 C 617 428 633 374 654 341", "M660 498 V339", "M707 498 C 703 428 687 374 666 341", "M754 498 C 750 424 722 372 680 340"]) domeRibs += `<path d="${d}" fill="none" stroke="var(--c-white)" stroke-width="5" stroke-linecap="round" opacity=".92"/>`;
  domeRibs += `<path d="M584 452 Q 660 432 736 452 M601 408 Q 660 392 719 408 M625 368 Q 660 356 695 368" fill="none" stroke="var(--c-white)" stroke-width="2.6" opacity=".55"/>`;
  let campDeco = "";
  let campWin = "";
  let campLit = "";
  for (const ty of [684, 614, 544, 474]) campDeco += `<rect x="803" y="${ty - 6}" width="66" height="6" fill="var(--c-stone)"/><rect x="803" y="${ty}" width="66" height="2.4" fill="var(--c-light)" opacity=".6"/>`;
  for (let t = 0; t < 4; t += 1) {
    const wy = 698 - t * 70;
    for (const wxo of [818, 840]) {
      const cell = `<path d="M${wxo} ${wy + 38} V${wy + 10} Q${wxo + 6.5} ${wy - 4} ${wxo + 13} ${wy + 10} V${wy + 38} Z"/>`;
      campWin += cell;
      if (t < 3) campLit += cell;
    }
    campDeco += `<rect x="808" y="${wy + 4}" width="6" height="34" fill="var(--c-marble2)" opacity=".75"/><rect x="856" y="${wy + 4}" width="6" height="34" fill="var(--c-rose)" opacity=".85"/><rect x="808" y="${wy + 4}" width="54" height="5" fill="var(--c-rose)" opacity=".6"/>`;
  }
  let palWin = "";
  let palLit = "";
  for (let r = 0; r < 2; r += 1) {
    for (let c = 0; c < 5; c += 1) {
      if (r === 1 && c === 2) continue;
      const cell = `<rect x="${1138 + c * 38}" y="${640 + r * 44}" width="16" height="26" rx="1"/>`;
      palWin += cell;
      if ((r + c) % 3 !== 2) palLit += cell;
    }
  }
  let rustLines = "";
  for (let ry = 628; ry < 760; ry += 15) rustLines += `<path d="M1120 ${ry} H1332"/>`;
  let galleryMerlons = "";
  for (let gx = 1108; gx < 1336; gx += 19) galleryMerlons += `<rect x="${gx}" y="584" width="11" height="13" fill="var(--c-ochre)"/>`;
  let belfryMerlons = "";
  for (let gx = 1208; gx < 1276; gx += 17) belfryMerlons += `<rect x="${gx}" y="350" width="10" height="13" fill="var(--c-ochre)"/>`;

  const cobbleRandom = rng(232);
  let riverCobbles = "";
  for (let k = 0; k < 52; k += 1) riverCobbles += `<ellipse cx="${n(-20 + cobbleRandom() * 1640)}" cy="${n(750 + cobbleRandom() * 14)}" rx="${n(7 + cobbleRandom() * 7)}" ry="${n(1.8 + cobbleRandom() * 1.2)}"/>`;
  let wallJoints = "";
  for (const ry of [778, 786]) wallJoints += `<path d="M-40 ${ry} H900"/>`;
  for (let rx = -10; rx < 900; rx += 58) wallJoints += `<path d="M${rx} 770 V794 M${rx + 29} 778 V794 M${rx + 14} 786 V794"/>`;
  let wallArches = "";
  for (const ax of [92, 356, 640]) wallArches += `<path d="M${ax} 796 V788 Q${ax + 24} 770 ${ax + 48} 788 V796 Z"/>`;

  const shopFills = ["var(--c-cream)", "var(--c-ochre)", "var(--c-pink)", "var(--c-stone)", "var(--c-cream)", "var(--c-ochre)"];
  const addShops = (from, to, seedOff) => {
    const rnd = rng(900 + seedOff);
    let sx = from;
    let si = seedOff;
    let out = "";
    while (sx < to - 26) {
      const w = Math.min(40 + rnd() * 14, to - sx);
      const top = 746 - (si % 2 === 0 ? 0 : 3);
      out += `<rect x="${n(sx)}" y="${top}" width="${n(w)}" height="${796 - top}" fill="${shopFills[si % 6]}"/>`;
      out += `<rect x="${n(sx + w * 0.8)}" y="${top}" width="${n(w * 0.2)}" height="${796 - top}" fill="var(--c-dark)" opacity=".12"/>`;
      out += `<path d="M${n(sx - 2)} ${top + 1} L${n(sx + 3)} ${top - 9} H${n(sx + w - 3)} L${n(sx + w + 2)} ${top + 1} Z" fill="${si % 2 === 0 ? "var(--c-roof)" : "var(--c-roof2)"}"/>`;
      out += `<rect class="win-glass" x="${n(sx + w * 0.2)}" y="${top + 12}" width="${n(w * 0.26)}" height="19"/><rect class="win-glass" x="${n(sx + w * 0.55)}" y="${top + 12}" width="${n(w * 0.26)}" height="19"/>`;
      out += `<rect class="win-lit" x="${n(sx + w * 0.2)}" y="${top + 12}" width="${n(w * 0.26)}" height="19"/><rect class="win-lit" x="${n(sx + w * 0.55)}" y="${top + 12}" width="${n(w * 0.26)}" height="19"/>`;
      out += `<rect x="${n(sx + w * 0.12)}" y="${top + 12}" width="3.6" height="19" fill="var(--c-green)" opacity=".85"/><rect x="${n(sx + w * 0.86)}" y="${top + 12}" width="3.6" height="19" fill="var(--c-green)" opacity=".85"/>`;
      out += `<path d="M${n(sx + w * 0.16)} ${top + 36} H${n(sx + w * 0.84)}" stroke="var(--c-roof2)" stroke-width="2" opacity=".55"/>`;
      out += `<path d="M${n(sx + 4)} ${top + 37} V${top + 50} H${n(sx + w - 4)} V${top + 37} Z" fill="var(--c-dark)" opacity=".72"/>`;
      out += `<path class="win-lit" d="M${n(sx + 5.5)} ${top + 38.5} V${top + 48.5} H${n(sx + w - 5.5)} V${top + 38.5} Z"/>`;
      out += `<circle cx="${n(sx + w * 0.5)}" cy="${top + 30}" r="3.2" fill="var(--c-gold)"/>`;
      out += `<circle class="lamp" cx="${n(sx + w * 0.5)}" cy="${top + 34}" r="3.4"/><ellipse class="lamp-glow" cx="${n(sx + w * 0.5)}" cy="${top + 34}" rx="20" ry="14"/>`;
      out += `<rect x="${n(sx + w * 0.5 - 8)}" y="${top + 52}" width="16" height="${n(796 - top - 56)}" rx="2" fill="var(--c-wood)"/><rect class="win-lit" x="${n(sx + w * 0.5 - 5)}" y="${top + 56}" width="10" height="${n(Math.max(8, 796 - top - 64))}" rx="1.5"/>`;
      out += `<path d="M${n(sx + w - 4)} ${top + 14} h-14" stroke="var(--c-dark)" stroke-width="2"/><rect x="${n(sx + w - 20)}" y="${top + 14}" width="13" height="15" rx="2" fill="var(--c-gold)"/><circle cx="${n(sx + w - 13.5)}" cy="${top + 21.5}" r="3.4" fill="var(--c-accent2)"/>`;
      out += `<path d="M${n(sx + 3)} 796 l 3 7 l 4 -7 Z M${n(sx + w * 0.5)} 796 l 3 7 l 4 -7 Z M${n(sx + w - 10)} 796 l 3 7 l 4 -7 Z" fill="var(--c-roof2)" opacity=".8"/>`;
      sx += w + 1;
      si += 1;
    }
    return out;
  };
  const shopsLeft = addShops(904, 1224, 0);
  const shopsRight = addShops(1294, 1614, 7);
  let corridorWin = "";
  let corridorLit = "";
  for (let cx = 918; cx < 1604; cx += 24) {
    const cell = `<rect x="${cx}" y="733" width="10" height="7"/>`;
    corridorWin += cell;
    if (Math.round((cx - 918) / 24) % 3 === 0) corridorLit += cell;
  }
  let tiles = "";
  for (let tx = 910; tx < 1610; tx += 14) tiles += `<path d="M${tx} 718 V724"/>`;
  let bridgeArches = "";
  for (const [a, b] of [[904, 1134], [1150, 1350], [1366, 1616]]) {
    const mid = (a + b) / 2;
    bridgeArches += `<path d="M${a} 844 Q ${n(mid)} 796 ${b} 844" fill="none" stroke="var(--c-stone)" stroke-width="13"/><path d="M${a + 6} 842 Q ${n(mid)} 804 ${b - 6} 842" fill="none" stroke="var(--c-light)" stroke-width="2.6" opacity=".45"/>`;
  }
  let refl = "";
  const reflFills = ["var(--c-cream)", "var(--c-ochre)", "var(--c-pink)", "var(--c-roof)", "var(--c-stone)"];
  for (let rx = 14, ri = 0; rx < 890; rx += 40, ri += 1) refl += `<rect x="${rx}" y="812" width="24" height="${26 + (ri % 5) * 8}" rx="3" fill="${reflFills[ri % 5]}"/>`;

  return `
  <g id="l-city-back">
    ${hill([[-40, 650], [160, 604], [340, 592], [520, 614], [700, 636], [900, 640], [1080, 606], [1260, 566], [1440, 580], [1640, 620]], 820, "var(--c-hill)")}
    ${hill([[-40, 694], [220, 662], [440, 650], [660, 668], [880, 684], [1120, 672], [1360, 652], [1640, 668]], 820, "var(--c-hill2)", { opacity: 0.8 })}
    ${hillVillas}
    ${farCypress}
    <path d="M1244 600 L 1272 572 H 1300 L 1306 600 Z M1284 572 V 552 H 1292 V 666 H 1284 Z" fill="var(--c-far)" opacity=".8"/>
    <rect x="1330" y="648" width="54" height="56" fill="var(--c-far2)" opacity=".75"/><path d="M1326 648 L 1357 626 L 1388 648 Z" fill="var(--c-roof2)" opacity=".55"/>
  </g>
  <g id="l-city-far">
    ${roofsFar}
    <g>
      <rect x="1024" y="566" width="28" height="176" fill="var(--c-stone)"/>
      <rect x="1020" y="560" width="36" height="8" fill="var(--c-stone2)"/>
      <path d="M1020 560 L 1038 448 L 1056 560 Z" fill="var(--c-roof2)"/>
      <path d="M1032 552 V500 M1038 480 V446" stroke="var(--c-light)" stroke-width="2.2" opacity=".4"/>
      <rect x="1033" y="600" width="9" height="18" rx="4.5" class="win-glass"/>
      <rect x="1102" y="524" width="34" height="210" fill="var(--c-stone2)"/>
      <rect x="1102" y="524" width="7" height="210" fill="var(--c-light)" opacity=".25"/>
      <path d="M1098 524 h9 v-9 h8 v9 h9 v-9 h8 v9 h9 Z" fill="var(--c-stone2)"/>
      <rect class="win-glass" x="1112" y="560" width="9" height="18" rx="4.5"/><rect class="win-glass" x="1112" y="610" width="9" height="18" rx="4.5"/>
      <rect x="1474" y="560" width="75" height="60" fill="var(--c-stone)"/>
      <rect x="1492" y="540" width="39" height="20" fill="var(--c-stone)"/>
      <path d="M1486 542 C 1488 512 1502 498 1512 492 C 1522 498 1536 512 1538 542 Z" fill="var(--c-dome)"/>
      <path d="M1512 540 V496 M1494 540 C 1498 518 1504 506 1512 496 M1530 540 C 1526 518 1520 506 1512 496" fill="none" stroke="var(--c-white)" stroke-width="2.4" opacity=".7"/>
      <rect x="1507" y="484" width="10" height="10" fill="var(--c-white)"/><path d="M1504 484 L 1512 472 L 1520 484 Z" fill="var(--c-dome)"/>
    </g>
  </g>
  <g id="l-city-mid">
    ${housesCenter}
    <g transform="translate(660 766) scale(1.055) translate(-660 -766)">
      <rect x="424" y="604" width="344" height="162" fill="var(--c-marble)"/>
      <rect x="420" y="600" width="352" height="9" fill="var(--c-white)"/>
      <rect x="420" y="598" width="352" height="3" fill="var(--c-stone)"/>
      <rect x="424" y="694" width="344" height="7" fill="var(--c-stone)"/>
      <rect x="424" y="750" width="344" height="16" fill="var(--c-stone)"/>
      <rect x="424" y="604" width="10" height="162" fill="var(--c-light)" opacity=".5"/>
      <rect x="758" y="604" width="10" height="162" fill="var(--c-dark)" opacity=".12"/>
      <g fill="var(--c-glass)">${naveLancets}</g>
      <g class="lights-layer">${naveLancetLit}</g>
      <g fill="none" stroke="var(--c-stone2)" stroke-width="2.6" opacity=".8"><path d="M444 686 V634 Q457 610 470 634 V686 M490 686 V634 Q503 610 516 634 V686 M536 686 V634 Q549 610 562 634 V686 M582 686 V634 Q595 610 608 634 V686 M628 686 V634 Q641 610 654 634 V686 M674 686 V634 Q687 610 700 634 V686 M720 686 V634 Q733 610 746 634 V686"/></g>
      ${navePanels}
      <rect x="548" y="548" width="224" height="58" fill="var(--c-marble)"/>
      <rect x="548" y="548" width="224" height="5" fill="var(--c-white)"/>
      <rect x="548" y="600" width="224" height="5" fill="var(--c-stone)"/>
      <g fill="var(--c-marble2)"><rect x="558" y="560" width="24" height="34" opacity=".7"/><rect x="644" y="560" width="24" height="34" opacity=".7"/><rect x="724" y="560" width="34" height="34" opacity=".7"/></g>
      <g fill="var(--c-glass)">${tribuneOculi}</g>
      <g class="lights-layer">${tribuneOculi}</g>
      <rect x="560" y="498" width="200" height="52" fill="var(--c-marble)"/>
      <rect x="556" y="494" width="208" height="7" fill="var(--c-stone)"/>
      <rect x="556" y="490" width="208" height="4" fill="var(--c-white)"/>
      <g fill="var(--c-rose)"><rect x="568" y="506" width="14" height="36" opacity=".8"/><rect x="676" y="506" width="14" height="36" opacity=".8"/><rect x="736" y="506" width="14" height="36" opacity=".8"/></g>
      <g fill="var(--c-marble2)"><rect x="606" y="506" width="14" height="36" opacity=".75"/><rect x="700" y="506" width="14" height="36" opacity=".75"/></g>
      <g fill="var(--c-glass)">${drumOculi}</g>
      <g class="lights-layer">${drumOculi}</g>
      <path d="M562 498 C 566 424 594 372 640 340 L 680 340 C 726 372 754 424 758 498 Z" fill="var(--c-dome)"/>
      <path d="M660 498 C 660 424 660 372 680 340 C 726 372 754 424 758 498 Z" fill="var(--c-dome2)" opacity=".45"/>
      ${domeRibs}
      <rect x="640" y="308" width="40" height="34" fill="var(--c-white)"/>
      <rect x="636" y="338" width="48" height="6" fill="var(--c-stone)"/>
      <path d="M646 340 V312 M660 340 V312 M674 340 V312" stroke="var(--c-stone2)" stroke-width="2.6" opacity=".7"/>
      <rect class="win-glass" x="650" y="318" width="6" height="14" rx="3"/><rect class="win-glass" x="664" y="318" width="6" height="14" rx="3"/>
      <rect x="634" y="304" width="52" height="6" fill="var(--c-stone)"/>
      <path d="M636 304 L 660 280 L 684 304 Z" fill="var(--c-white)"/>
      <path d="M642 302 L 660 286 L 678 302" fill="none" stroke="var(--c-stone2)" stroke-width="2" opacity=".55"/>
      <circle cx="660" cy="275" r="5" fill="var(--c-gold)"/>
      <path d="M660 270 V248 M652 257 H668" stroke="var(--c-gold)" stroke-width="3" stroke-linecap="round"/>
    </g>
    <g transform="translate(835 766) scale(1.06) translate(-835 -766)">
      <rect x="806" y="404" width="58" height="362" fill="var(--c-marble)"/>
      <rect x="850" y="404" width="14" height="362" fill="var(--c-dark)" opacity=".14"/>
      <rect x="806" y="404" width="6" height="362" fill="var(--c-light)" opacity=".5"/>
      ${campDeco}
      ${campWin}
      <g class="lights-layer">${campLit}</g>
      <rect x="802" y="398" width="66" height="8" fill="var(--c-stone)"/>
      <rect x="802" y="394" width="66" height="5" fill="var(--c-white)"/>
      <rect x="810" y="410" width="50" height="56" fill="var(--c-marble)"/>
      <path d="M818 458 V432 Q826 414 834 432 V458 Z M840 458 V432 Q848 414 856 432 V458 Z" fill="var(--c-dark)" opacity=".62"/>
      <path d="M820 456 V432 Q826 420 832 432 V456 Z M842 456 V432 Q848 420 854 432 V456 Z" class="win-lit"/>
      <rect x="806" y="398" width="58" height="8" fill="var(--c-stone)"/>
      <path d="M806 396 L 835 344 L 864 396 Z" fill="var(--c-roof)"/>
      <path d="M815 394 L 835 354 L 855 394" fill="none" stroke="var(--c-light)" stroke-width="2.2" opacity=".35"/>
      <circle cx="835" cy="340" r="5" fill="var(--c-gold)"/>
      <path d="M835 335 V316 M827 323 H843" stroke="var(--c-gold)" stroke-width="3" stroke-linecap="round"/>
    </g>
    ${housesLeft}
    ${housesRight}
    ${cypress(18, 768, 0.58)}
    ${cypress(398, 768, 0.48)}
    ${roundTree(760, 768, 0.46)}
    <g>
      <rect x="1120" y="612" width="212" height="154" fill="var(--c-stone2)"/>
      <g fill="none" stroke="var(--c-light)" stroke-width="2" opacity=".14">${rustLines}</g>
      <rect x="1120" y="612" width="212" height="7" fill="var(--c-stone)"/>
      <g class="win-glass">${palWin}</g>
      <g class="lights-layer">${palLit}</g>
      <rect x="1108" y="598" width="236" height="16" fill="var(--c-ochre)"/>
      <rect x="1108" y="598" width="236" height="4" fill="var(--c-light)" opacity=".4"/>
      ${galleryMerlons}
      <path d="M1188 766 V730 Q1200 716 1212 730 V766 Z" fill="var(--c-dark)" opacity=".78"/>
      <path d="M1191 764 V732 Q1200 722 1209 732 V764 Z" class="win-lit"/>
      <rect x="1218" y="420" width="50" height="346" fill="var(--c-stone2)"/>
      <rect x="1218" y="420" width="8" height="346" fill="var(--c-light)" opacity=".28"/>
      <rect x="1256" y="420" width="12" height="346" fill="var(--c-dark)" opacity=".18"/>
      <rect x="1214" y="470" width="58" height="7" rx="2" fill="var(--c-stone)"/>
      <rect x="1214" y="590" width="58" height="6" rx="2" fill="var(--c-stone)" opacity=".7"/>
      <circle cx="1243" cy="468" r="15" fill="var(--c-clockface)"/>
      <circle cx="1243" cy="468" r="15" fill="none" stroke="var(--c-gold)" stroke-width="3.4"/>
      <path d="M1243 468 V457 M1243 468 L1251 473" stroke="var(--c-gold)" stroke-width="3" stroke-linecap="round"/>
      <g class="lights-layer"><circle cx="1243" cy="468" r="15" fill="var(--c-clockface)"/><circle cx="1243" cy="468" r="15" fill="none" stroke="var(--c-gold)" stroke-width="3.4"/><path d="M1243 468 V457 M1243 468 L1251 473" stroke="var(--c-dark)" stroke-width="2.6" stroke-linecap="round"/></g>
      <rect x="1208" y="368" width="70" height="56" fill="var(--c-ochre)"/>
      <rect x="1216" y="384" width="14" height="36" rx="7" fill="var(--c-dark)" opacity=".72"/><rect x="1236" y="384" width="14" height="36" rx="7" fill="var(--c-dark)" opacity=".72"/><rect x="1256" y="384" width="14" height="36" rx="7" fill="var(--c-dark)" opacity=".72"/>
      <g class="lights-layer"><path d="M1220 396 Q1223 384 1226 396 Q1223 406 1220 396 Z" fill="var(--c-gold)"/><path d="M1240 396 Q1243 384 1246 396 Q1243 406 1240 396 Z" fill="var(--c-gold)"/><path d="M1260 396 Q1263 384 1266 396 Q1263 406 1260 396 Z" fill="var(--c-gold)"/></g>
      ${belfryMerlons}
      <rect x="1204" y="362" width="78" height="8" fill="var(--c-stone)"/>
      <rect x="1208" y="350" width="70" height="12" fill="var(--c-ochre)"/>
      <path d="M1214 350 L 1243 318 L 1272 350 Z" fill="var(--c-roof2)"/>
      <path d="M1243 318 V278" stroke="var(--c-dark)" stroke-width="3"/>
      <rect x="1245" y="280" width="9" height="7" fill="var(--c-green)"/><rect x="1254" y="280" width="9" height="7" fill="var(--c-white)"/><rect x="1263" y="280" width="9" height="7" fill="var(--c-accent2)"/>
    </g>
  </g>
  <g id="l-city-near">
    <rect x="-40" y="764" width="1680" height="30" fill="var(--c-stone)"/>
    <rect x="-40" y="764" width="1680" height="5" fill="var(--c-light)" opacity=".45"/>
    <rect x="-40" y="772" width="1680" height="5" fill="var(--c-stone2)"/>
    <g fill="none" stroke="var(--c-dark)" stroke-width="1.8" opacity=".2">${wallJoints}</g>
    <g fill="var(--c-dark)" opacity=".4">${wallArches}</g>
    <g fill="var(--c-ground2)" opacity=".4">${riverCobbles}</g>
    ${lampPost(476, 770, 0.84, { side: 1 })}
    ${lampPost(700, 770, 0.84, { side: -1 })}
    ${lampPost(852, 770, 0.8, { side: 1 })}
    ${person(544, 774, 0.86, "var(--c-accent2)")}
    ${person(576, 775, 0.72)}
    ${person(616, 774, 0.6, "var(--c-green)")}
    ${person(800, 775, 0.8, "var(--c-accent3)")}
    ${person(828, 774, 0.66)}
    ${person(486, 774, 0.7, "var(--c-accent2)")}
    ${person(664, 775, 0.62, "var(--c-green)")}
    ${person(776, 774, 0.74)}
    <g transform="translate(748 774)">
      <path d="M-30 -6 H30 L26 0 H-26 Z" fill="var(--c-cream)"/>
      <path d="M-24 -20 Q0 -42 24 -20 Z" fill="var(--c-accent2)"/>
      <path d="M-24 -20 Q0 -42 24 -20" fill="none" stroke="var(--c-white)" stroke-width="2.2"/>
      <rect x="-2" y="-24" width="4" height="20" fill="var(--c-wood)"/>
      <circle cx="0" cy="-42" r="4.4" fill="var(--c-white)"/>
      <circle cx="-12" cy="-8" r="10" fill="var(--c-dark)"/><circle cx="12" cy="-8" r="10" fill="var(--c-dark)"/>
      <circle cx="-12" cy="-8" r="4" fill="var(--c-stone)"/><circle cx="12" cy="-8" r="4" fill="var(--c-stone)"/>
    </g>
  </g>
  <g id="l-city-front">
    <rect x="-40" y="792" width="1680" height="112" fill="var(--c-water)"/>
    <rect x="-40" y="840" width="1680" height="64" fill="var(--c-water2)" opacity=".55"/>
    <path d="M-40 794 H1640" stroke="var(--c-light)" stroke-width="3" opacity=".35"/>
    <g opacity=".3" transform="translate(0 -14)">${refl}</g>
    <g fill="none" stroke="var(--water-shine)" stroke-width="3" stroke-linecap="round" opacity=".45">
      <path class="water-shimmer" style="--delay:-1s" d="M70 834 H142"/>
      <path class="water-shimmer" style="--delay:-3s" d="M170 868 H246"/>
      <path class="water-shimmer" style="--delay:-2s" d="M420 838 H494"/>
      <path class="water-shimmer" style="--delay:-4.2s" d="M600 878 H676"/>
      <path class="water-shimmer" style="--delay:-1.6s" d="M740 826 H808"/>
      <path class="water-shimmer" style="--delay:-2.6s" d="M520 858 H590"/>
      <path class="water-shimmer" style="--delay:-3.6s" d="M260 892 H332"/>
      <path class="water-shimmer" style="--delay:-2.2s" d="M120 812 H196"/>
      <path class="water-shimmer" style="--delay:-4.6s" d="M676 808 H748"/>
    </g>
    <g transform="translate(884 0) scale(.86 1) translate(-884 0)">
      <rect x="884" y="780" width="18" height="102" fill="var(--c-stone)"/>
      <rect x="1612" y="780" width="28" height="102" fill="var(--c-stone)"/>
      ${bridgeArches}
      <rect x="1124" y="806" width="36" height="78" fill="var(--c-stone2)"/><rect x="1124" y="806" width="7" height="78" fill="var(--c-light)" opacity=".3"/><path d="M1124 884 L 1142 900 L 1160 884 Z" fill="var(--c-stone2)"/>
      <rect x="1340" y="806" width="36" height="78" fill="var(--c-stone2)"/><rect x="1340" y="806" width="7" height="78" fill="var(--c-light)" opacity=".3"/><path d="M1340 884 L 1358 900 L 1376 884 Z" fill="var(--c-stone2)"/>
      <rect x="892" y="792" width="732" height="28" fill="var(--c-stone2)"/>
      <rect x="892" y="792" width="732" height="4.4" fill="var(--c-light)" opacity=".45"/>
      <rect x="892" y="812" width="732" height="8" fill="var(--c-dark)" opacity=".22"/>
      <g fill="var(--c-light)" opacity=".18"><rect x="960" y="798" width="1.8" height="20"/><rect x="1060" y="798" width="1.8" height="20"/><rect x="1190" y="798" width="1.8" height="20"/><rect x="1310" y="798" width="1.8" height="20"/><rect x="1430" y="798" width="1.8" height="20"/><rect x="1530" y="798" width="1.8" height="20"/></g>
      ${shopsLeft}
      ${shopsRight}
      <g>
        <rect x="1226" y="736" width="66" height="60" fill="var(--c-cream)"/>
        <rect x="1226" y="736" width="66" height="5" fill="var(--c-light)" opacity=".5"/>
        <path d="M1218 738 L 1259 712 L 1300 738 Z" fill="var(--c-roof)"/>
        <path d="M1228 736 L 1259 718 L 1290 736" fill="none" stroke="var(--c-light)" stroke-width="2" opacity=".4"/>
        <path d="M1233 794 V766 Q1240 750 1247 766 V794 Z" fill="var(--c-dark)" opacity=".74"/>
        <path d="M1253 794 V766 Q1260 750 1267 766 V794 Z" fill="var(--c-dark)" opacity=".74"/>
        <path d="M1273 794 V766 Q1280 750 1287 766 V794 Z" fill="var(--c-dark)" opacity=".74"/>
        <g class="win-lit"><path d="M1235 792 V766 Q1240 756 1245 766 V792 Z"/><path d="M1255 792 V766 Q1260 756 1265 766 V792 Z"/><path d="M1275 792 V766 Q1280 756 1285 766 V792 Z"/></g>
        <circle cx="1259" cy="744" r="4.4" fill="var(--c-gold)"/>
        <path d="M1259 744 V734" stroke="var(--c-gold)" stroke-width="2.4"/>
      </g>
      <rect x="902" y="724" width="716" height="22" fill="var(--c-marble)"/>
      <rect x="902" y="724" width="716" height="4" fill="var(--c-white)"/>
      <rect x="902" y="742" width="716" height="4" fill="var(--c-stone2)" opacity=".6"/>
      <g class="win-glass">${corridorWin}</g>
      <g class="lights-layer">${corridorLit}</g>
      <rect x="898" y="714" width="724" height="11" fill="var(--c-roof)"/>
      <rect x="898" y="714" width="724" height="3" fill="var(--c-light)" opacity=".35"/>
      <g fill="none" stroke="var(--c-roof2)" stroke-width="1.6" opacity=".55">${tiles}</g>
      <path d="M898 714 L 932 702 H 1592 L 1622 714 Z" fill="var(--c-roof2)"/>
      <path d="M932 702 H 1592" stroke="var(--c-light)" stroke-width="2.4" opacity=".4"/>
    </g>
    <g transform="translate(282 866)">
      <g class="city-bob" style="--bob-dur:5.2s">
        <path d="M-40 0 Q 0 13 40 0 L 32 -9 H -32 Z" fill="var(--c-wood)"/>
        <path d="M-32 -9 H32" stroke="var(--c-light)" stroke-width="2" opacity=".4"/>
        <path d="M-2 -9 V-30 M-2 -28 L 20 -20 L -2 -14 Z" fill="var(--c-white)"/>
        <circle cx="-12" cy="-16" r="5.4" fill="var(--c-accent2)"/><path d="M-18 -11 h12 v11 h-12 Z" fill="var(--c-accent2)"/>
        <path d="M10 2 L 38 -18" stroke="var(--c-wood2)" stroke-width="2.6" stroke-linecap="round"/>
      </g>
    </g>
    <g fill="var(--c-white)">
      <g transform="translate(560 876)"><ellipse cx="0" cy="0" rx="13" ry="7"/><path d="M7 -2 C 13 -10 11 -20 4 -24 C 11 -24 17 -16 15 -7 C 14 -3 11 -1 7 -1 Z"/><path d="M13 -22 l6 1 l-5 4 Z" fill="var(--c-accent2)"/></g>
      <g transform="translate(610 888) scale(.76)"><ellipse cx="0" cy="0" rx="13" ry="7"/><path d="M7 -2 C 13 -10 11 -20 4 -24 C 11 -24 17 -16 15 -7 C 14 -3 11 -1 7 -1 Z"/></g>
      <g transform="translate(168 888) scale(.72)"><ellipse cx="0" cy="0" rx="13" ry="7"/><path d="M7 -2 C 13 -10 11 -20 4 -24 C 11 -24 17 -16 15 -7 C 14 -3 11 -1 7 -1 Z"/></g>
    </g>
    <g transform="translate(456 858)">
      <g class="city-bob" style="--bob-dur:5.6s">
        <path d="M-44 0 Q -14 12 10 8 Q 38 6 50 -10 L 40 -12 Q 22 0 -10 2 Q -28 2 -44 0 Z" fill="var(--c-dark)"/>
        <path d="M-40 -2 Q -8 8 32 -4" fill="none" stroke="var(--c-accent2)" stroke-width="2.2"/>
        <rect x="-20" y="-24" width="24" height="16" rx="3" fill="var(--c-wood)"/>
        <path d="M-16 -24 V-40 M-10 -24 V-40 M-4 -24 V-40 M2 -24 V-40" stroke="var(--c-accent)" stroke-width="2"/>
        <circle cx="-14" cy="-32" r="5" fill="var(--c-cream)"/><path d="M-19 -27 h10 v10 h-10 Z" fill="var(--c-accent3)"/>
        <circle cx="-2" cy="-32" r="5" fill="var(--c-cream)"/><path d="M-7 -27 h10 v10 h-10 Z" fill="var(--c-accent2)"/>
        <path d="M46 -12 L 58 -28" stroke="var(--c-wood2)" stroke-width="2.6" stroke-linecap="round"/>
      </g>
    </g>
    <g fill="var(--c-white)">
      <g transform="translate(96 868)"><ellipse cx="0" cy="0" rx="13" ry="7"/><path d="M7 -2 C 13 -10 11 -20 4 -24 C 11 -24 17 -16 15 -7 C 14 -3 11 -1 7 -1 Z"/><path d="M13 -22 l6 1 l-5 4 Z" fill="var(--c-accent2)"/></g>
      <g transform="translate(646 872) scale(.78)"><ellipse cx="0" cy="0" rx="13" ry="7"/><path d="M7 -2 C 13 -10 11 -20 4 -24 C 11 -24 17 -16 15 -7 C 14 -3 11 -1 7 -1 Z"/></g>
    </g>
    ${sailboat(700, 846, 0.42)}
    <ellipse id="l-lake-reflection" cx="0" cy="840" rx="64" ry="94" fill="url(#l-glow-reflection)"/>
  </g>`;
}

export const EUROPE_SCENES = [
  {
    id: "budapest",
    label: "Budapest",
    names: ["budapest"],
    country: "HU",
    lat: 47.4979,
    lon: 19.0402,
    radius: 25,
    biome: "mild",
    snowSeason: false,
    snowyPeaks: false,
    petals: true,
    leaves: true,
    reflectionX: [740, 1200],
    ripples: [{ x: 960, y: 848, rx: 300, ry: 20, maxR: 30, flat: 0.3 }],
    palette: {
      far: "#9fb0c0",
      far2: "#bdcad6",
      hill: "#8ea082",
      hill2: "#6c8362",
      mid: "#d9cfba",
      mid2: "#c2b69e",
      stone: "#e6dcc6",
      stone2: "#bcae94",
      dome: "#d2c8b0",
      cream: "#efe6d2",
      roof: "#a8927a",
      light: "#f5efe0",
      dark: "#33303c",
      arch: "#4e4238",
      h1: "#e6c98a",
      h2: "#a9c9c0",
      h3: "#e6b0a0",
      h4: "#c9c2a0",
      accent: "#c95a4a",
      accent2: "#5f8fb0",
      accent3: "#e0b23f",
      quay: "#c9bca2",
      ground: "#c9bca2",
      ground2: "#a89a80",
      water: "#5f9fb8",
      water2: "#31688a",
      glass: "#8fb8d2"
    },
    art: budapestArt
  },
  {
    id: "moscou",
    label: "Moscou",
    names: ["moscou", "moscow", "moskva"],
    country: "RU",
    lat: 55.7558,
    lon: 37.6173,
    radius: 30,
    biome: "mild",
    snowSeason: true,
    snowyPeaks: false,
    petals: false,
    leaves: false,
    reflectionX: null,
    ripples: [],
    palette: {
      far: "#9aa6b8",
      far2: "#b9c3d2",
      mid: "#cfd8e3",
      mid2: "#b6c3d2",
      brick: "#a94a3a",
      brick2: "#8a3a2f",
      trim: "#f0e6d2",
      light: "#f6efe0",
      white: "#f4efe4",
      dark: "#352e30",
      dome: "#7c8d96",
      domeGreen: "#3f9a6a",
      domeRed: "#c9483f",
      domeBlue: "#3f7fbf",
      domeGold: "#e0b23f",
      domeTeal: "#2f8f8a",
      domeWhite: "#f3eee3",
      roof: "#3f5a4a",
      stone2: "#c9b79a",
      arch: "#4e3a30",
      clock: "#f1e2b0",
      accent: "#e0b23f",
      accent2: "#d2453a",
      accent3: "#3f8a6a",
      snow: "#f3f7fc",
      ground: "#b6a78f",
      ground2: "#8f8169",
      water: "#7aa6bf",
      water2: "#456e8d",
      glass: "#7f9bb8"
    },
    art: moscowArt
  },
  {
    id: "stockholm",
    label: "Stockholm",
    names: ["stockholm"],
    country: "SE",
    lat: 59.3293,
    lon: 18.0686,
    radius: 24,
    biome: "mild",
    snowSeason: true,
    snowyPeaks: false,
    petals: false,
    leaves: false,
    reflectionX: [1050, 1400],
    ripples: [{ x: 820, y: 838, rx: 240, ry: 24, maxR: 34, flat: 0.3 }],
    palette: {
      far: "#98a6ba",
      far2: "#b9c4d4",
      mid: "#d9d2c2",
      mid2: "#c1b8a4",
      h1: "#dfa846",
      h2: "#cd6c4c",
      h3: "#bd554c",
      h4: "#e3c76e",
      h5: "#6f9a8a",
      h6: "#8f7f9a",
      brick: "#9c5540",
      brick2: "#7f4234",
      stone: "#d9cbb0",
      stone2: "#b5a488",
      roof: "#b0563f",
      roof2: "#4a5568",
      slate: "#3f4a5c",
      copper: "#5c8a78",
      light: "#f3e9d6",
      dark: "#332f34",
      arch: "#4a3c34",
      clock: "#f1e2b0",
      accent: "#d9a441",
      accent2: "#e6c15a",
      accent3: "#3f6f9a",
      cream: "#e9dfc8",
      ground: "#d5dde6",
      ground2: "#aebccb",
      water: "#527f9a",
      water2: "#2c5873",
      glass: "#7f9bb8",
      snow: "#f3f7fc"
    },
    art: stockholmArt
  },
  {
    id: "istanbul",
    label: "Istanbul",
    names: ["istanbul", "constantinople"],
    country: "TR",
    lat: 41.0082,
    lon: 28.9784,
    radius: 26,
    biome: "mediterranean",
    snowSeason: false,
    snowyPeaks: false,
    petals: false,
    leaves: true,
    reflectionX: [980, 1360],
    ripples: [{ x: 1120, y: 838, rx: 280, ry: 24, maxR: 34, flat: 0.3 }],
    palette: {
      far: "#9aa4b2",
      far2: "#b9c1cc",
      hill: "#8ba07c",
      hill2: "#6d8562",
      tree: "#3f6b55",
      mid: "#d2c4ad",
      mid2: "#bcab90",
      stone: "#d9c7aa",
      stone2: "#b9a482",
      light: "#f3e7d0",
      dark: "#33303a",
      wall: "#c98f72",
      wall2: "#a96f58",
      dome: "#7c8d96",
      dome2: "#5f7079",
      arch: "#4e4238",
      roof: "#a65a44",
      accent: "#3f6f9a",
      accent2: "#c9a24a",
      accent3: "#3f8a7a",
      quay: "#c2b294",
      ground: "#b8a88c",
      ground2: "#93836a",
      water: "#4a8ba8",
      water2: "#285a75",
      glass: "#7f9cb5"
    },
    art: istanbulArt
  },
  {
    id: "prague",
    label: "Prague",
    names: ["prague", "praha", "prag"],
    country: "CZ",
    lat: 50.0755,
    lon: 14.4378,
    radius: 20,
    biome: "mild",
    snowSeason: false,
    snowyPeaks: false,
    petals: true,
    leaves: true,
    reflectionX: [980, 1260],
    ripples: [{ x: 760, y: 790, rx: 250, ry: 16, maxR: 26, flat: 0.3 }, { x: 1040, y: 872, rx: 280, ry: 10, maxR: 24, flat: 0.3 }],
    palette: {
      far: "#9aa2b2",
      far2: "#b8bfcd",
      hill: "#7f9878",
      hill2: "#64825f",
      stone: "#d6c3a2",
      stone2: "#b39c79",
      cream: "#e9dcc2",
      ochre: "#dcb56f",
      sage: "#a9bfa0",
      rose: "#dcb0a0",
      light: "#f2e6cf",
      dark: "#35313a",
      arch: "#4e4238",
      roof: "#b0553f",
      slate: "#4a5568",
      copper: "#5c8a78",
      clock: "#f1e2b0",
      accent: "#d2a84e",
      accent2: "#b34a3b",
      accent3: "#6e8a7a",
      ground: "#b3a68f",
      ground2: "#90836d",
      water: "#6f9bb4",
      water2: "#37637e",
      glass: "#7f9bb8"
    },
    art: pragueArt
  },
  {
    id: "athenes",
    label: "Athènes",
    names: ["athenes", "athens", "athina"],
    country: "GR",
    lat: 37.9838,
    lon: 23.7275,
    radius: 15,
    biome: "mediterranean",
    snowSeason: false,
    snowyPeaks: false,
    petals: false,
    leaves: true,
    reflectionX: null,
    ripples: [{ x: 1000, y: 862, rx: 230, ry: 13, maxR: 24, flat: 0.3 }],
    palette: {
      far: "#9aa8b6",
      far2: "#b8c4ce",
      sea: "#6fa3bd",
      rock: "#cdbb98",
      rock2: "#ab9670",
      stone: "#e6dabf",
      stone2: "#c6b595",
      light: "#f7f0e0",
      dark: "#3a342c",
      arch: "#5a4c3a",
      roof: "#b56f52",
      house: "#f1ead9",
      house2: "#e7c9a2",
      house3: "#dfb4a4",
      accent: "#d2a84e",
      accent2: "#6f8f6a",
      accent3: "#8a9a78",
      bloom: "#d9548a",
      blue: "#3f6f9a",
      white: "#f4f1e8",
      ground: "#c1b296",
      ground2: "#9a8a70",
      water: "#7aa6bf",
      water2: "#456e8d",
      glass: "#7f9bb8"
    },
    art: athensArt
  },
  {
    id: "vienne",
    label: "Vienne",
    names: ["vienne", "vienna", "wien"],
    country: "AT",
    lat: 48.2082,
    lon: 16.3738,
    radius: 22,
    biome: "mild",
    snowSeason: false,
    snowyPeaks: false,
    petals: true,
    leaves: true,
    reflectionX: null,
    ripples: [{ x: 900, y: 862, rx: 260, ry: 13, maxR: 24, flat: 0.3 }],
    palette: {
      far: "#9ca5b6",
      far2: "#bcc3d1",
      mid: "#d9ceb8",
      mid2: "#c3b69e",
      stone: "#dccaa8",
      stone2: "#b9a37f",
      light: "#f3e8d0",
      cream: "#efe2c8",
      dark: "#34303a",
      arch: "#4e4238",
      arch2: "#6a5142",
      roof: "#4a675b",
      roofWarm: "#8a5a48",
      copper: "#5c8f7c",
      awning: "#b64a3e",
      brick: "#b06a52",
      tileA: "#d8b24e",
      tileB: "#3f7a66",
      tileC: "#f1ead8",
      accent: "#b34a3b",
      accent2: "#d9ae4e",
      accent3: "#8a9a7a",
      ground: "#b9ae9a",
      ground2: "#968b77",
      water: "#7aa6bf",
      water2: "#456e8d",
      glass: "#7f9bb8"
    },
    art: viennaArt
  },
  {
    id: "amsterdam",
    label: "Amsterdam",
    names: ["amsterdam"],
    country: "NL",
    lat: 52.3676,
    lon: 4.9041,
    radius: 20,
    biome: "mild",
    snowSeason: false,
    snowyPeaks: false,
    petals: true,
    leaves: true,
    reflectionX: [980, 1330],
    ripples: [{ x: 1080, y: 840, rx: 300, ry: 24, maxR: 34, flat: 0.3 }],
    palette: {
      far: "#9aa5b8",
      far2: "#bcc5d4",
      brick: "#a5533c",
      brick2: "#7a523d",
      green: "#3f5a4c",
      cream: "#e6d8bf",
      navy: "#33475e",
      ochre: "#c98f4a",
      trim: "#f3ead8",
      light: "#f4ecdc",
      dark: "#2e2f38",
      arch: "#3a3129",
      roof: "#3d4857",
      gold: "#d9ae4e",
      quay: "#b9ad99",
      ground: "#a79c8b",
      ground2: "#84796a",
      water: "#5d8a9f",
      water2: "#38627a",
      glass: "#7e9ab5",
      accent: "#d98c4a",
      accent2: "#7aa36b",
      accent3: "#5b83a8"
    },
    art: amsterdamArt
  },
  {
    id: "bruxelles",
    label: "Bruxelles",
    names: ["bruxelles", "brussels", "brussel"],
    country: "BE",
    lat: 50.8503,
    lon: 4.3517,
    radius: 18,
    biome: "mild",
    snowSeason: false,
    snowyPeaks: false,
    petals: true,
    leaves: true,
    reflectionX: null,
    ripples: [{ x: 900, y: 864, rx: 260, ry: 13, maxR: 24, flat: 0.3 }],
    palette: {
      far: "#a0a7b6",
      far2: "#bfc4cf",
      mid: "#d9cfba",
      mid2: "#c2b6a0",
      stone: "#dcc7a1",
      stone2: "#b8a07a",
      light: "#f2e5c8",
      dark: "#34313a",
      arch: "#4e4238",
      roof: "#4b5566",
      gold: "#d9ae4e",
      gold2: "#c9a45c",
      brick: "#9c5a44",
      brick2: "#7f4a3c",
      steel: "#cfd6de",
      steel2: "#9fa9b5",
      clock: "#f1e2b0",
      ground: "#b8ad9a",
      ground2: "#978c79",
      water: "#7aa6bf",
      water2: "#456e8d",
      glass: "#7f9bb8",
      accent: "#d9ae4e",
      accent2: "#cfd6de",
      accent3: "#8a9a78"
    },
    art: brusselsArt
  },
  {
    id: "lisbonne",
    label: "Lisbonne",
    names: ["lisbonne", "lisbon", "lisboa"],
    country: "PT",
    lat: 38.7223,
    lon: -9.1393,
    radius: 18,
    biome: "mediterranean",
    snowSeason: false,
    snowyPeaks: false,
    petals: false,
    leaves: true,
    reflectionX: [1150, 1400],
    ripples: [{ x: 1330, y: 838, rx: 200, ry: 22, maxR: 32, flat: 0.3 }],
    palette: {
      far: "#96a8b8",
      far2: "#b8c4cf",
      hill: "#8f9a7a",
      hill2: "#6f7d68",
      house1: "#e8c26a",
      house2: "#e39b8e",
      house3: "#8fc0c9",
      house4: "#f0e6d2",
      roof: "#b45f45",
      tile: "#3f7f9a",
      bridge: "#b8594a",
      bridge2: "#8a3f36",
      bridge3: "#e3a898",
      stone: "#e2d2b4",
      stone2: "#c2ad8b",
      light: "#f5ecda",
      dark: "#3a3532",
      arch: "#5a4636",
      accent: "#c94f3d",
      accent2: "#e8b93e",
      accent3: "#3f8f9a",
      quay: "#cdbb9d",
      ground: "#b9a98b",
      ground2: "#938166",
      water: "#6c9fb8",
      water2: "#356884",
      glass: "#7f9cb5"
    },
    art: lisbonArt
  },
  {
    id: "berlin",
    label: "Berlin",
    names: ["berlin"],
    country: "DE",
    lat: 52.52,
    lon: 13.405,
    radius: 24,
    biome: "mild",
    snowSeason: false,
    snowyPeaks: false,
    petals: true,
    leaves: true,
    reflectionX: null,
    ripples: [{ x: 880, y: 868, rx: 260, ry: 13, maxR: 24, flat: 0.3 }],
    palette: {
      far: "#9ba4b8",
      far2: "#b9c1d2",
      mid: "#cfc8b8",
      mid2: "#b8b2a2",
      stone: "#dcc8a2",
      stone2: "#b8a27c",
      cream: "#efe4cc",
      brick: "#b25a44",
      brick2: "#8f4436",
      roof: "#59606e",
      copper: "#4f8a78",
      arch: "#463d36",
      bus: "#e3b23c",
      light: "#f2e6ca",
      dark: "#35363c",
      bronze: "#5c8a84",
      tower: "#9fb4c4",
      accent: "#cc4a3c",
      accent2: "#d8b25a",
      accent3: "#7d9aa3",
      ground: "#beb8a8",
      ground2: "#999383",
      water: "#7aa6bf",
      water2: "#456e8d",
      glass: "#7f9bb8"
    },
    art: berlinArt
  },
  {
    id: "barcelone",
    label: "Barcelone",
    names: ["barcelone", "barcelona"],
    country: "ES",
    lat: 41.3874,
    lon: 2.1686,
    radius: 20,
    biome: "mediterranean",
    snowSeason: false,
    snowyPeaks: false,
    petals: false,
    leaves: true,
    reflectionX: null,
    ripples: [{ x: 1010, y: 864, rx: 280, ry: 14, maxR: 24, flat: 0.3 }],
    palette: {
      far: "#a6a292",
      far2: "#c3bfac",
      mid: "#d9c09a",
      mid2: "#c7a97f",
      stone: "#d3b389",
      stone2: "#b59267",
      light: "#efd9b3",
      arch: "#5a4936",
      dark: "#41372d",
      roof: "#b06c4a",
      accent: "#d98c4a",
      accent2: "#7aa36b",
      accent3: "#5b83a8",
      ground: "#cbb490",
      ground2: "#a68f6e",
      water: "#7aa6bf",
      water2: "#456e8d",
      glass: "#7f9bb8"
    },
    art: barcelonaArt
  },
  {
    id: "madrid",
    label: "Madrid",
    names: ["madrid"],
    country: "ES",
    lat: 40.4168,
    lon: -3.7038,
    radius: 22,
    biome: "mediterranean",
    snowSeason: false,
    snowyPeaks: false,
    petals: false,
    leaves: true,
    reflectionX: null,
    ripples: [{ x: 900, y: 860, rx: 260, ry: 14, maxR: 24, flat: 0.3 }],
    palette: {
      far: "#a3a6b4",
      far2: "#c0c1cc",
      mid: "#d8cdb9",
      mid2: "#c6b8a1",
      stone: "#e2d7c3",
      stone2: "#c2b59e",
      light: "#f6efe2",
      arch: "#5c5348",
      dark: "#3a3739",
      cream: "#ece0c6",
      roof: "#4b4a55",
      roof2: "#6b6878",
      gold: "#d2a84e",
      accent: "#d2a84e",
      accent2: "#8f9a78",
      accent3: "#8a7a5c",
      brick: "#b86a4f",
      bus: "#cf4638",
      awning: "#b85a44",
      metro: "#3f6fa8",
      ground: "#c4b9a6",
      ground2: "#9f9482",
      water: "#7aa6bf",
      water2: "#456e8d",
      glass: "#7f9bb8"
    },
    art: madridArt
  },
  {
    id: "venise",
    label: "Venise",
    names: ["venise", "venice", "venezia"],
    country: "IT",
    lat: 45.4408,
    lon: 12.3155,
    radius: 15,
    biome: "mediterranean",
    snowSeason: false,
    snowyPeaks: false,
    petals: false,
    leaves: true,
    reflectionX: [1050, 1400],
    ripples: [{ x: 1200, y: 838, rx: 250, ry: 24, maxR: 34, flat: 0.3 }],
    palette: {
      far: "#9fabb6",
      far2: "#bcc6ce",
      brick: "#a65c45",
      brick2: "#7f4334",
      stone: "#e2d2b4",
      stone2: "#c2ad8b",
      light: "#f5ecda",
      dark: "#332c2c",
      roof: "#7d4a3e",
      copper: "#5b8a72",
      dome: "#8f9aa0",
      palace: "#e7cfb9",
      palace2: "#cf9a8c",
      arch: "#5c4636",
      quay: "#cdbb9d",
      accent: "#c23b32",
      accent2: "#e6b653",
      accent3: "#3f7f95",
      ground: "#c9b79a",
      ground2: "#a48f72",
      water: "#58a3a8",
      water2: "#2c6e7c",
      glass: "#7f9cb5"
    },
    art: veniceArt
  },
  {
    id: "londres",
    label: "Londres",
    names: ["londres", "london"],
    country: "GB",
    lat: 51.5074,
    lon: -0.1278,
    radius: 26,
    biome: "mild",
    snowSeason: false,
    snowyPeaks: false,
    petals: true,
    leaves: true,
    reflectionX: [1080, 1400],
    ripples: [{ x: 1190, y: 832, rx: 280, ry: 24, maxR: 34, flat: 0.3 }],
    palette: {
      far: "#96a4ba",
      far2: "#b3bfd0",
      steel: "#c2cfdb",
      stone: "#dac9a7",
      stone2: "#b5a07c",
      light: "#f2e8d3",
      dark: "#2f3440",
      roof: "#4c5a70",
      red: "#c4382f",
      red2: "#e0594a",
      clock: "#f1e2b0",
      accent: "#d4ad55",
      accent2: "#c4382f",
      accent3: "#4c5a70",
      ring: "#d9c8a6",
      ground: "#b7aa92",
      ground2: "#958872",
      water: "#6b8ba2",
      water2: "#34526b",
      glass: "#7a94b0"
    },
    art: londonArt
  },
  {
    id: "rome",
    label: "Rome",
    names: ["rome", "roma"],
    country: "IT",
    lat: 41.9028,
    lon: 12.4964,
    radius: 20,
    biome: "mediterranean",
    snowSeason: false,
    snowyPeaks: false,
    petals: false,
    leaves: true,
    reflectionX: null,
    ripples: [{ x: 1000, y: 858, rx: 230, ry: 12, maxR: 26, flat: 0.3 }],
    palette: {
      far: "#9c9d9c",
      far2: "#bdbbaf",
      mid: "#d3b58a",
      mid2: "#c2a278",
      stone: "#dbbd8f",
      stone2: "#b8956a",
      arch: "#5a4432",
      light: "#f3e2c0",
      dark: "#3b2f26",
      roof: "#b06c4a",
      accent: "#c98a4a",
      accent2: "#b98a5c",
      accent3: "#8d6a4d",
      ground: "#bfa57e",
      ground2: "#977b58",
      water: "#7aa6bf",
      water2: "#456e8d",
      glass: "#7f9bb8"
    },
    art: romeArt
  },
  {
    id: "edimbourg",
    label: "Édimbourg",
    names: ["edimbourg", "edinburgh", "dun edin"],
    country: "GB",
    lat: 55.9533,
    lon: -3.1883,
    radius: 24,
    biome: "mild",
    snowSeason: false,
    snowyPeaks: false,
    petals: true,
    leaves: true,
    reflectionX: null,
    ripples: [{ x: 700, y: 860, rx: 150, ry: 10, maxR: 20, flat: 0.3 }],
    palette: {
      far: "#8f9bb0",
      far2: "#b0bac9",
      hill: "#6f7f86",
      hill2: "#57676f",
      crag: "#7a6f64",
      crag2: "#5d554c",
      mid: "#b9a78f",
      mid2: "#a08f79",
      stone: "#c8b596",
      stone2: "#9f8b6f",
      soot: "#6f675f",
      roof: "#4e5560",
      roof2: "#6a7078",
      light: "#f1e7d3",
      dark: "#2e2f38",
      accent: "#c9a04e",
      accent2: "#8a3b34",
      accent3: "#3f5b7a",
      ground: "#a99c8b",
      ground2: "#857a6c",
      water: "#7aa6bf",
      water2: "#456e8d",
      glass: "#7f9bb8",
      green: "#5f7f5a",
      green2: "#44614a",
      flower: "#c9584e",
      flower2: "#e2b04a",
      flag: "#2f5c9e",
      bus: "#7a2e35",
      bus2: "#e9dfc9",
      cab: "#262830",
      cab2: "#3a3d46"
    },
    art: edinburghArt
  },
  {
    id: "copenhague",
    label: "Copenhague",
    names: ["copenhague", "copenhagen", "kobenhavn"],
    country: "DK",
    lat: 55.6761,
    lon: 12.5683,
    radius: 22,
    biome: "mild",
    snowSeason: false,
    snowyPeaks: false,
    petals: true,
    leaves: true,
    reflectionX: [560, 1060],
    ripples: [{ x: 760, y: 850, rx: 320, ry: 22, maxR: 32, flat: 0.3 }],
    palette: {
      far: "#93a3b6",
      far2: "#b6c3d2",
      stone: "#d9c9ad",
      stone2: "#b7a488",
      light: "#f6eedc",
      dark: "#2b2f38",
      roof: "#4a5564",
      roof2: "#6d7684",
      copper: "#5f8f7f",
      ny1: "#b9483f",
      ny2: "#e2b13c",
      ny3: "#3e6f9b",
      ny4: "#d67b3d",
      ny5: "#efe5cf",
      ny6: "#5e8c69",
      ny7: "#d9a24a",
      brick2: "#8a5a48",
      quay: "#b8ab93",
      ground: "#b3a68f",
      ground2: "#8d806c",
      water: "#6f9db8",
      water2: "#38637f",
      wood: "#7a5a3a",
      wood2: "#5c4229",
      mast: "#4a3a2c",
      sail: "#efe6d2",
      flag: "#c23b3c",
      glass: "#7f9bb8",
      accent: "#c8473d",
      accent2: "#e2b13c",
      accent3: "#3e6f9b",
      steel: "#8f9aa8"
    },
    art: copenhagenArt
  },
  {
    id: "dublin",
    label: "Dublin",
    names: ["dublin", "baile atha cliath"],
    country: "IE",
    lat: 53.3498,
    lon: -6.2603,
    radius: 22,
    biome: "mild",
    snowSeason: false,
    snowyPeaks: false,
    petals: true,
    leaves: true,
    reflectionX: [520, 1180],
    ripples: [{ x: 800, y: 860, rx: 330, ry: 22, maxR: 32, flat: 0.3 }],
    palette: {
      far: "#97a4b6",
      far2: "#b8c3d2",
      hill: "#6f8572",
      hill2: "#57705f",
      brick: "#9c5a48",
      brick2: "#7d4537",
      stone: "#d3c5ab",
      stone2: "#ab9b80",
      cream: "#efe3c9",
      ochre: "#d7a854",
      pub1: "#2f5a4c",
      pub2: "#8a2f33",
      pub3: "#2f4468",
      pub4: "#c98a3a",
      white: "#f3efe4",
      roof: "#4b5561",
      roof2: "#69737e",
      dark: "#282c35",
      light: "#f4ead6",
      green: "#4f8a6a",
      green2: "#3a6b53",
      accent: "#c9a04e",
      accent2: "#b0463c",
      accent3: "#3f6f9a",
      steel: "#cfd6de",
      flagO: "#e08a3c",
      ground: "#b0a48e",
      ground2: "#8b7f6b",
      water: "#6e94ab",
      water2: "#375a72",
      wood: "#7a5a3a",
      wood2: "#5c4229",
      glass: "#7f9bb8"
    },
    art: dublinArt
  },
  {
    id: "florence",
    label: "Florence",
    names: ["florence", "firenze"],
    country: "IT",
    lat: 43.7696,
    lon: 11.2558,
    radius: 22,
    biome: "mediterranean",
    snowSeason: false,
    snowyPeaks: false,
    petals: true,
    leaves: true,
    reflectionX: [360, 860],
    ripples: [{ x: 560, y: 856, rx: 300, ry: 20, maxR: 30, flat: 0.3 }],
    palette: {
      far: "#9aa7b4",
      far2: "#bcc5ce",
      hill: "#8a9a7a",
      hill2: "#6c8264",
      cypress: "#3f5a45",
      roof: "#b4633f",
      roof2: "#95503a",
      stone: "#d9c9a8",
      stone2: "#b8a382",
      cream: "#f1e5cc",
      ochre: "#d8a65c",
      pink: "#e3c3ac",
      white: "#f4efe2",
      marble: "#e9e1d0",
      marble2: "#7f9a86",
      rose: "#d9a9a0",
      dome: "#b5563c",
      dome2: "#8f3f30",
      dark: "#332f33",
      light: "#f7eedb",
      accent: "#c9a04e",
      accent2: "#b0453a",
      accent3: "#3f6a8a",
      ground: "#c2b291",
      ground2: "#9b8a6c",
      water: "#6f97a8",
      water2: "#3c6274",
      wood: "#8a6a44",
      wood2: "#6a4e32",
      glass: "#7f9bb8",
      green: "#3f7f6a",
      gold: "#d9b25a",
      clockface: "#3f6a9a"
    },
    art: florenceArt
  }
];
