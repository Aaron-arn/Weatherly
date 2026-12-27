import { rng, n, facade, skyline, hill, roundTree, blossomTree, cypress, palm, sailboat, lampPost, puddles, person } from "./cityscape-kit.js";

function parisArt() {
  const random = rng(4242);
  const awningFills = ["var(--c-awning)", "var(--c-awning2)", "var(--c-roof)", "var(--c-accent)"];
  let row = "";
  let x = 500;
  let index = 0;
  while (x < 1660) {
    const w = 74 + random() * 56;
    const h = 98 + random() * 44 + (x > 480 && x < 900 ? 24 : 0);
    const top = 740 - h;
    const bodyFill = index % 2 === 0 ? "var(--c-mid)" : "var(--c-mid2)";
    const roofH = 20 + random() * 9;
    row += `<rect x="${n(x)}" y="${n(top)}" width="${n(w)}" height="${n(h)}" fill="${bodyFill}"/>`;
    row += `<rect x="${n(x + w * 0.78)}" y="${n(top)}" width="${n(w * 0.22)}" height="${n(h)}" fill="var(--c-dark)" opacity=".1"/>`;
    row += `<rect x="${n(x)}" y="${n(top)}" width="${n(w)}" height="3" fill="var(--c-light)" opacity=".55"/>`;
    row += `<path d="M${n(x - 2)} ${n(top + 1)} L${n(x + 9)} ${n(top - roofH)} L${n(x + w - 9)} ${n(top - roofH)} L${n(x + w + 2)} ${n(top + 1)} Z" fill="var(--c-roof)"/>`;
    row += `<path d="M${n(x - 2)} ${n(top + 1)} L${n(x + 9)} ${n(top - roofH)} L${n(x + w * 0.44)} ${n(top - roofH)} L${n(x + w * 0.34)} ${n(top + 1)} Z" fill="var(--c-roof2)" opacity=".4"/>`;
    row += `<rect x="${n(x + 9)}" y="${n(top - roofH - 2)}" width="${n(w - 18)}" height="3" fill="var(--c-roof2)"/>`;
    row += `<path d="M${n(x + 16)} ${n(top - roofH + 7)} H${n(x + w - 16)} M${n(x + 20)} ${n(top - roofH + 13)} H${n(x + w - 20)}" stroke="var(--c-roof2)" stroke-width="1" opacity=".35"/>`;
    const dormers = Math.max(1, Math.floor(w / 34)) + (x > 480 && x < 900 ? 1 : 0);
    for (let d = 0; d < dormers; d += 1) {
      const dx = x + 16 + (d * (w - 32)) / dormers;
      row += `<rect x="${n(dx - 2)}" y="${n(top - roofH + 5)}" width="15" height="13" rx="2" fill="var(--c-roof2)"/>`;
      row += `<path d="M${n(dx - 3)} ${n(top - roofH + 6)} L${n(dx + 5.5)} ${n(top - roofH - 1)} L${n(dx + 14)} ${n(top - roofH + 6)} Z" fill="var(--c-light)" opacity=".65"/>`;
      row += `<rect class="win-glass" x="${n(dx + 1)}" y="${n(top - roofH + 8)}" width="4.6" height="8"/><rect class="win-glass" x="${n(dx + 7.4)}" y="${n(top - roofH + 8)}" width="4.6" height="8"/>`;
      if (random() < 0.55) row += `<rect class="win-lit" x="${n(dx + 1)}" y="${n(top - roofH + 8)}" width="4.6" height="8"/><rect class="win-lit" x="${n(dx + 7.4)}" y="${n(top - roofH + 8)}" width="4.6" height="8"/>`;
    }
    const chimneys = 1 + Math.floor(random() * 2);
    for (let c = 0; c < chimneys; c += 1) {
      const cx = x + 12 + random() * (w - 30);
      row += `<rect x="${n(cx)}" y="${n(top - roofH - 15)}" width="9" height="19" fill="var(--c-near)"/>`;
      row += `<rect x="${n(cx - 2)}" y="${n(top - roofH - 18)}" width="13" height="4" fill="var(--c-dark)" opacity=".45"/>`;
      row += `<rect x="${n(cx + 1.5)}" y="${n(top - roofH - 23)}" width="2.6" height="6" fill="var(--c-accent2)"/><rect x="${n(cx + 5)}" y="${n(top - roofH - 23)}" width="2.6" height="6" fill="var(--c-accent2)"/>`;
    }
    const cols = Math.max(3, Math.floor((w - 8) / 19));
    const gap = (w - 12) / cols;
    const areaTop = top + 9;
    const rh = (714 - areaTop) / 4;
    for (let r = 0; r < 4; r += 1) {
      const wy = areaTop + r * rh + rh * 0.14;
      const wh = rh * 0.58;
      for (let c = 0; c < cols; c += 1) {
        const wx = x + 6 + c * gap + (gap - 11) / 2;
        row += `<rect x="${n(wx)}" y="${n(wy)}" width="11" height="${n(wh)}" rx="1" fill="var(--c-light)" opacity=".6"/>`;
        const seed = (c * 7 + r * 11 + index * 5) % 10;
        const panes = (cls) => `<rect class="${cls}" x="${n(wx + 1.3)}" y="${n(wy + 1.3)}" width="3.7" height="${n(wh - 2.6)}"/><rect class="${cls}" x="${n(wx + 6)}" y="${n(wy + 1.3)}" width="3.7" height="${n(wh - 2.6)}"/>`;
        row += panes("win-glass");
        if (seed < 5) row += panes("win-lit");
        else if (seed === 7) row += `<rect class="win-lit" x="${n(wx + 1.3)}" y="${n(wy + 1.3)}" width="3.7" height="${n(wh - 2.6)}"/>`;
      }
      if (r === 1 || r === 3) {
        const ry = areaTop + r * rh + rh * 0.14 + rh * 0.58 + 1.6;
        let bars = "";
        for (let bx = x + 5; bx < x + w - 3; bx += 5) bars += `M${n(bx)} ${n(ry + 1)} v5.6 `;
        row += `<rect x="${n(x + 2)}" y="${n(ry - 1)}" width="${n(w - 4)}" height="2" fill="var(--c-dark)" opacity=".72"/>`;
        row += `<path d="${bars}" stroke="var(--c-dark)" stroke-width="1.2" opacity=".7"/>`;
        row += `<rect x="${n(x + 2)}" y="${n(ry + 5.8)}" width="${n(w - 4)}" height="1.8" fill="var(--c-dark)" opacity=".72"/>`;
      }
    }
    row += `<rect x="${n(x)}" y="714" width="${n(w)}" height="26" fill="var(--c-near)"/>`;
    row += `<rect x="${n(x)}" y="714" width="${n(w)}" height="3" fill="var(--c-light)" opacity=".4"/>`;
    row += `<path d="M${n(x)} 717 H${n(x + w)}" stroke="var(--c-accent)" stroke-width="1.6" opacity=".5"/>`;
    const shops = Math.max(2, Math.floor(w / 36));
    const shopW = w / shops;
    for (let s = 0; s < shops; s += 1) {
      const sx = x + s * shopW + 3;
      const sw = shopW - 6;
      const kind = (index + s) % 4;
      const litShop = (index * 3 + s * 5) % 5 < 3;
      if (kind === 0) {
        row += `<rect x="${n(sx)}" y="721" width="${n(sw)}" height="19" rx="1" fill="var(--c-dark)" opacity=".78"/>`;
        if (litShop) row += `<rect class="win-lit" x="${n(sx + 1.6)}" y="722.6" width="${n(sw - 3.2)}" height="15.8" rx="1"/>`;
        row += `<path d="M${n(sx + sw / 2)} 722.6 v15.8" stroke="var(--c-dark)" stroke-width="1.4" opacity=".85"/>`;
      } else {
        row += `<rect x="${n(sx)}" y="723" width="${n(sw)}" height="17" rx="1" fill="var(--c-dark)" opacity=".72"/>`;
        row += `<rect class="win-glass" x="${n(sx + 1.5)}" y="724.5" width="${n(sw - 3)}" height="14"/>`;
        if (litShop) row += `<rect class="win-lit" x="${n(sx + 1.5)}" y="724.5" width="${n(sw - 3)}" height="14"/>`;
        if (kind === 1 || kind === 3) {
          const awn = awningFills[(index + s) % awningFills.length];
          row += `<path d="M${n(sx - 1.5)} 720.5 H${n(sx + sw + 1.5)} L${n(sx + sw + 4)} 713 H${n(sx + 1.5)} Z" fill="${awn}"/>`;
          row += `<path d="M${n(sx + 1.5)} 713 H${n(sx + sw + 4)}" stroke="var(--c-light)" stroke-width="1.6" opacity=".45"/>`;
          row += `<path d="M${n(sx + sw * 0.3)} 720.5 L${n(sx + sw * 0.34)} 713 M${n(sx + sw * 0.68)} 720.5 L${n(sx + sw * 0.74)} 713" stroke="var(--c-light)" stroke-width="1.4" opacity=".35"/>`;
        }
      }
    }
    x += w + 1;
    index += 1;
  }

  let lattice = "";
  for (let i = 0; i < 9; i += 1) {
    const y1 = 354 + i * 21.3;
    const y2 = y1 + 21.3;
    const f1 = (y1 - 354) / 192;
    const f2 = (y2 - 354) / 192;
    const l1 = 978 - 12 * f1;
    const r1 = 1042 + 12 * f1;
    const l2 = 978 - 12 * f2;
    const r2 = 1042 + 12 * f2;
    lattice += `<path d="M${n(l1)} ${n(y1)} L${n(r2)} ${n(y2)} M${n(r1)} ${n(y1)} L${n(l2)} ${n(y2)} M${n(l2)} ${n(y2)} H${n(r2)}"/>`;
  }
  for (let i = 0; i < 6; i += 1) {
    const y1 = 198 + i * 24.2;
    const y2 = y1 + 24.2;
    const f1 = (y1 - 198) / 144;
    const f2 = (y2 - 198) / 144;
    const l1 = 1002 - 12 * f1;
    const r1 = 1018 + 12 * f1;
    const l2 = 1002 - 12 * f2;
    const r2 = 1018 + 12 * f2;
    lattice += `<path d="M${n(l1)} ${n(y1)} L${n(r2)} ${n(y2)} M${n(r1)} ${n(y1)} L${n(l2)} ${n(y2)} M${n(l2)} ${n(y2)} H${n(r2)}"/>`;
  }
  lattice += `<path d="M933 740 C 950 708 960 660 970 606 M943 742 C 960 710 970 662 978 622 M1077 742 C 1062 710 1052 662 1044 622 M1087 740 C 1070 708 1060 660 1052 606 M1004 560 L988 660 M1016 560 L1032 660 M988 660 L1016 560 M1004 560 L1032 660 M1010 607 V560"/>`;

  let friezeDots = "";
  for (let i = 0; i < 9; i += 1) friezeDots += `<rect x="${n(961 + i * 10.4)}" y="550" width="6.4" height="7" rx="1.6"/>`;

  const sparkles = [];
  const sparkleRandom = rng(77);
  for (let i = 0; i < 40; i += 1) {
    const sy = 92 + sparkleRandom() * 450;
    let spread = 8;
    if (sy > 546) spread = 46 + ((sy - 546) / 60) * 16;
    else if (sy > 354) spread = 12 + ((sy - 354) / 192) * 22;
    else if (sy > 196) spread = 5 + ((sy - 196) / 158) * 13;
    const sx = 1010 + (sparkleRandom() * 2 - 1) * Math.max(4, spread);
    sparkles.push(`<circle cx="${n(sx)}" cy="${n(sy)}" r="${n(1.2 + sparkleRandom() * 1.4)}" style="--tw:${(1.8 + sparkleRandom() * 2.2).toFixed(2)}s; --td:-${(sparkleRandom() * 3).toFixed(2)}s"/>`);
  }

  const towerBody = `<path d="M922 744 C 946 712 958 656 962 604 L 962 562 H 954 V 546 H 1066 V 562 H 1058 L 1058 604 C 1062 656 1074 712 1098 744 H 1066 C 1054 716 1042 692 1038 668 C 1032 636 1024 614 1010 606 C 996 614 988 636 982 668 C 978 692 966 716 954 744 Z"/>`;
  const towerShaft = `<path d="M966 546 L978 354 H1042 L1054 546 Z"/>`;
  const towerUpper = `<path d="M990 340 L1002 196 H1018 L1030 340 Z"/>`;
  const towerTop = `<rect x="996" y="186" width="28" height="11" rx="2"/><rect x="1002" y="167" width="16" height="20" rx="2"/><path d="M1002 168 Q 1010 155 1018 168 Z"/><rect x="1007.6" y="84" width="4.8" height="84"/><rect x="1005" y="128" width="10" height="5" rx="2"/><rect x="1005" y="106" width="10" height="4" rx="2"/>`;
  const towerAll = towerBody + towerShaft + towerUpper + towerTop;

  const quayRandom = rng(1211);
  let cobbles = "";
  for (let i = 0; i < 78; i += 1) {
    const cy = 764 + quayRandom() * 16;
    const cx = -20 + quayRandom() * 1660;
    const k = 0.7 + (cy - 764) / 24;
    cobbles += `<ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${n((7 + quayRandom() * 6) * k)}" ry="${n(1.5 + (cy - 764) * 0.09)}"/>`;
  }

  let bouq = "";
  const bookFills = ["var(--c-awning)", "var(--c-awning2)", "var(--c-accent2)", "var(--c-light)", "var(--c-roof)"];
  for (const bx of [110, 208, 306, 404]) {
    bouq += `<g><rect x="${bx}" y="724" width="84" height="22" rx="2" fill="var(--c-bouq)"/>`;
    bouq += `<rect x="${bx}" y="724" width="84" height="4" rx="2" fill="var(--c-bouq2)"/>`;
    bouq += `<rect x="${bx + 38}" y="734" width="8" height="7" rx="1.5" fill="var(--c-accent2)"/>`;
    if (bx === 306) {
      bouq += `<path d="M${bx + 2} 726 L${bx + 6} 706 H${bx + 78} L${bx + 82} 726 Z" fill="var(--c-bouq2)"/>`;
      for (let i = 0; i < 9; i += 1) bouq += `<rect x="${bx + 10 + i * 7.4}" y="${n(708 + (i % 3))}" width="5" height="${n(11 - (i % 2))}" fill="${bookFills[i % 5]}"/>`;
      bouq += `<path d="M${bx + 2} 726 L${bx + 6} 706 H${bx + 78} L${bx + 82} 726" fill="none" stroke="var(--c-dark)" stroke-width="2" opacity=".4"/>`;
    } else {
      bouq += `<path d="M${bx + 4} 720 H${bx + 80}" stroke="var(--c-bouq2)" stroke-width="2" opacity=".8"/>`;
    }
    bouq += `</g>`;
  }

  const kiosk = `<g>
    <rect x="1430" y="708" width="76" height="38" fill="var(--c-bouq)"/>
    <rect x="1426" y="700" width="84" height="10" rx="3" fill="var(--c-bouq2)"/>
    <path d="M1422 702 Q 1468 682 1514 702 Z" fill="var(--c-bouq)"/>
    <path d="M1468 684 V672" stroke="var(--c-bouq2)" stroke-width="3"/><circle cx="1468" cy="670" r="3" fill="var(--c-accent2)"/>
    <rect class="win-glass" x="1438" y="714" width="26" height="24" rx="2"/><rect class="win-glass" x="1472" y="714" width="26" height="24" rx="2"/>
    <rect class="win-lit" x="1438" y="714" width="26" height="24" rx="2"/><rect class="win-lit" x="1472" y="714" width="26" height="24" rx="2"/>
    <path d="M1451 714 v24 M1485 714 v24" stroke="var(--c-bouq2)" stroke-width="2"/>
    <rect x="1442" y="720" width="16" height="5" fill="var(--c-awning)"/><rect x="1444" y="728" width="12" height="6" fill="var(--c-accent2)"/><rect x="1476" y="720" width="16" height="6" fill="var(--c-light)"/><rect x="1478" y="729" width="12" height="4" fill="var(--c-awning2)"/>
    <ellipse class="lamp-glow" cx="1468" cy="724" rx="46" ry="30"/>
  </g>`;

  const table = (tx, ty, s) => `<g transform="translate(${tx} ${ty}) scale(${s})">
      <ellipse cx="0" cy="1" rx="15" ry="3" fill="var(--c-dark)" opacity=".2"/>
      <rect x="-2" y="-14" width="4" height="14" fill="var(--c-dark)"/>
      <ellipse cx="0" cy="-15" rx="15" ry="4.4" fill="var(--c-light)"/>
      <ellipse cx="0" cy="-16.4" rx="14" ry="3.8" fill="var(--c-awning)"/>
      <rect x="-3" y="-23" width="6" height="7" rx="1.5" fill="var(--c-light)" opacity=".85"/>
      <path d="M-22 -3 L-19 -11 H-10 L-7 -3 M-8 -12 V-2 M-19.5 -12 V-2 M-19 -11 H-10" stroke="var(--c-dark)" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M22 -3 L19 -11 H10 L7 -3 M8 -12 V-2 M19.5 -12 V-2 M19 -11 H10" stroke="var(--c-dark)" stroke-width="2" fill="none" stroke-linecap="round"/>
    </g>`;
  const parasol = (px, py, s) => `<g transform="translate(${px} ${py}) scale(${s})">
      <rect x="-1.5" y="-52" width="3" height="52" fill="var(--c-accent2)"/>
      <path d="M-38 -50 Q 0 -72 38 -50 Q 19 -44 0 -50 Q -19 -44 -38 -50 Z" fill="var(--c-awning)"/>
      <path d="M-13 -52 Q 0 -72 13 -52 Q 0 -46 -13 -52 Z" fill="var(--c-light)"/>
      <path d="M-38 -50 Q -20 -69 0 -66 Q 20 -69 38 -50" fill="none" stroke="var(--c-accent2)" stroke-width="2.4"/>
      <circle class="lamp" cx="0" cy="-43" r="3"/>
      <ellipse class="lamp-glow" cx="0" cy="-44" rx="30" ry="20"/>
    </g>`;

  const ducks = `<g>
    <path d="M676 868 q 7 4 14 0 M694 864 q 6 3 12 0" fill="none" stroke="var(--c-light)" stroke-width="1.8" opacity=".4"/>
    <g transform="translate(700 866)"><ellipse cx="0" cy="0" rx="9" ry="5" fill="var(--c-light)"/><circle cx="6" cy="-5" r="3.6" fill="var(--c-light)"/><path d="M9 -5 l5 1.6 l-5 1.8 Z" fill="var(--c-accent2)"/><circle cx="6.8" cy="-6" r=".8" fill="var(--c-dark)"/></g>
    <g transform="translate(676 872) scale(.78)"><ellipse cx="0" cy="0" rx="9" ry="5" fill="var(--c-light)"/><circle cx="-6" cy="-5" r="3.6" fill="var(--c-light)"/><path d="M-9 -5 l-5 1.6 l5 1.8 Z" fill="var(--c-accent2)"/><circle cx="-6.8" cy="-6" r=".8" fill="var(--c-dark)"/></g>
  </g>`;

  return `
  <g id="l-city-back">
    ${hill([[-40, 590], [160, 544], [320, 508], [470, 498], [610, 532], [780, 586]], 760, "var(--c-far)")}
    ${hill([[-40, 634], [200, 598], [420, 574], [640, 590], [860, 624]], 760, "var(--c-far2)", { opacity: 0.7 })}
    <g>
      <ellipse cx="434" cy="592" rx="92" ry="10" fill="var(--c-far)" opacity=".6"/>
      <rect x="366" y="548" width="132" height="42" fill="var(--c-sacre)"/>
      <rect x="366" y="548" width="132" height="5" fill="var(--c-light)"/>
      <rect x="482" y="548" width="16" height="42" fill="var(--c-sacre2)" opacity=".85"/>
      <path d="M354 548 L432 518 L510 548 Z" fill="var(--c-sacre2)"/>
      <path d="M366 548 L432 522 L432 548 Z" fill="var(--c-sacre)"/>
      <rect x="414" y="504" width="36" height="46" fill="var(--c-sacre)"/>
      <rect x="440" y="504" width="10" height="46" fill="var(--c-sacre2)" opacity=".8"/>
      <path d="M412 506 C 412 476 422 462 432 454 C 442 462 452 476 452 506 Z" fill="var(--c-light)"/>
      <path d="M432 454 C 442 462 452 476 452 506 L 440 506 C 440 480 436 466 432 458 Z" fill="var(--c-sacre2)" opacity=".85"/>
      <path d="M414 488 H450 M414 496 H450" stroke="var(--c-sacre2)" stroke-width="2" opacity=".7"/>
      <rect x="426" y="440" width="12" height="16" fill="var(--c-sacre)"/>
      <path d="M432 440 V424" stroke="var(--c-accent3)" stroke-width="2.6"/>
      <path d="M426 431 H438" stroke="var(--c-accent3)" stroke-width="2.2"/>
      <path d="M380 530 C 380 502 396 488 408 484 C 420 488 434 502 434 530 Z" fill="var(--c-sacre)"/>
      <path d="M408 484 C 420 488 434 502 434 530 L 422 530 C 422 508 416 494 408 488 Z" fill="var(--c-sacre2)" opacity=".85"/>
      <path d="M448 532 C 448 506 460 494 470 490 C 480 494 492 506 492 532 Z" fill="var(--c-sacre)"/>
      <path d="M470 490 C 480 494 492 506 492 532 L 481 532 C 481 512 477 498 470 494 Z" fill="var(--c-sacre2)" opacity=".85"/>
      <rect x="494" y="486" width="14" height="64" fill="var(--c-sacre)"/>
      <rect x="502" y="486" width="6" height="64" fill="var(--c-sacre2)" opacity=".85"/>
      <path d="M492 486 L501 464 L510 486 Z" fill="var(--c-accent3)"/>
      <path d="M501 464 V450" stroke="var(--c-accent3)" stroke-width="2.4"/>
      <path d="M388 556 V566 Q394 572 400 566 V556 Z M404 556 V566 Q410 572 416 566 V556 Z M420 556 V566 Q426 572 432 566 V556 Z M436 556 V566 Q442 572 448 566 V556 Z M452 556 V566 Q458 572 464 566 V556 Z M468 556 V566 Q474 572 480 566 V556 Z" fill="var(--c-accent3)" opacity=".62"/>
      <path d="M424 548 V534 Q432 524 440 534 V548 Z" fill="var(--c-accent3)" opacity=".7"/>
      <rect x="352" y="586" width="160" height="7" rx="2" fill="var(--c-sacre2)"/>
      <rect x="352" y="586" width="160" height="2.4" rx="1" fill="var(--c-light)" opacity=".7"/>
    </g>
    <g opacity=".92">
      <rect x="1286" y="592" width="64" height="50" fill="var(--c-light)" opacity=".72"/>
      <rect x="1298" y="566" width="40" height="26" fill="var(--c-light)" opacity=".82"/>
      <path d="M1302 568 V590 M1310 568 V590 M1318 568 V590 M1326 568 V590 M1334 568 V590" stroke="var(--c-far)" stroke-width="2.2" opacity=".55"/>
      <path d="M1296 568 C 1296 540 1306 524 1318 516 C 1330 524 1340 540 1340 568 Z" fill="var(--c-accent2)"/>
      <rect x="1312" y="500" width="12" height="18" fill="var(--c-accent2)"/>
      <path d="M1310 502 Q 1318 486 1326 502 Z" fill="var(--c-accent2)"/>
      <path d="M1318 490 V468" stroke="var(--c-accent2)" stroke-width="2.6"/>
      <path d="M1310 476 H1326" stroke="var(--c-accent2)" stroke-width="2.2"/>
      <path d="M1294 600 V634 M1310 600 V634 M1326 600 V634 M1342 600 V634" stroke="var(--c-light)" stroke-width="2.4" opacity=".45"/>
    </g>
    <rect x="0" y="640" width="1600" height="110" fill="var(--c-far2)" opacity=".45"/>
  </g>
  <g id="l-city-far">
    ${row}
  </g>
  <g id="l-city-mid">
    <ellipse class="lamp-glow" cx="1010" cy="330" rx="330" ry="300"/>
    <rect x="918" y="731" width="44" height="13" rx="2" fill="var(--c-near)"/>
    <rect x="1058" y="731" width="44" height="13" rx="2" fill="var(--c-near)"/>
    <rect x="918" y="731" width="44" height="4" rx="2" fill="var(--c-light)" opacity=".4"/>
    <rect x="1058" y="731" width="44" height="4" rx="2" fill="var(--c-light)" opacity=".4"/>
    <g fill="var(--c-accent)">${towerAll}</g>
    <g class="night-gold">${towerAll}</g>
    <g fill="var(--c-accent3)" opacity=".3"><path d="M1010 546 H1054 L1042 354 H1010 Z"/><path d="M1010 340 H1030 L1018 196 H1010 Z"/></g>
    <g fill="var(--c-accent2)" opacity=".45"><path d="M966 546 L978 354 H987 L977 546 Z"/><path d="M990 340 L1002 196 H1007 L996 340 Z"/></g>
    <g fill="var(--c-accent2)">${friezeDots}<rect x="956" y="542" width="108" height="4.4" rx="2"/><rect x="978" y="340" width="64" height="4.4" rx="2"/><rect x="994" y="184" width="32" height="4" rx="2"/></g>
    <g fill="none" stroke="var(--c-accent3)" stroke-width="2.1" stroke-linecap="round" opacity=".72">${lattice}</g>
    <g fill="none" stroke="var(--c-accent2)" stroke-width="1.6" opacity=".5"><path d="M954 552 H1066 M974 348 H1046 M994 192 H1026"/></g>
    <g class="lights-layer">${sparkles.join("")}<circle cx="1010" cy="82" r="5"/><circle cx="1010" cy="186" r="3.4"/><circle cx="1010" cy="342" r="3.4"/></g>
    ${roundTree(556, 744, 0.8)}
    ${roundTree(628, 744, 0.62)}
    ${roundTree(668, 744, 0.84)}
    ${roundTree(1286, 744, 0.72)}
    ${roundTree(1340, 744, 0.86)}
    ${roundTree(1444, 744, 0.92)}
    ${roundTree(1552, 744, 0.76)}
  </g>
  <g id="l-city-near">
    <rect x="-40" y="742" width="1680" height="20" fill="var(--c-ground)"/>
    <rect x="-40" y="742" width="1680" height="5" fill="var(--c-near)"/>
    <path d="M-40 745 H1640" stroke="var(--c-light)" stroke-width="2" opacity=".4"/>
    <rect x="-40" y="762" width="1680" height="21" fill="var(--c-ground2)"/>
    <rect x="-40" y="762" width="1680" height="2.6" fill="var(--c-accent)" opacity=".45"/>
    <g fill="var(--c-ground)" opacity=".5">${cobbles}</g>
    <rect x="-40" y="782" width="1680" height="5" fill="var(--c-near)"/>
    <path d="M-40 783 H1640" stroke="var(--c-light)" stroke-width="2" opacity=".4"/>
    ${puddles([[560, 774, 30, 4.4], [692, 772, 34, 5], [962, 776, 40, 5.6], [1290, 771, 30, 4.6], [1470, 776, 26, 4]])}
    ${bouq}
    ${kiosk}
    ${parasol(600, 778, 0.86)}
    ${table(588, 779, 0.8)}
    ${table(624, 780, 0.8)}
    ${person(660, 779, 0.86, "var(--c-awning)")}
    ${roundTree(506, 782, 0.56)}
    ${lampPost(742, 750, 0.95, { side: 1 })}
    ${lampPost(1218, 750, 0.95, { side: -1 })}
    ${lampPost(1348, 750, 0.9, { side: 1 })}
    ${person(786, 780, 0.86)}
    ${person(818, 781, 0.74)}
    ${person(844, 780, 0.6, "var(--c-awning2)")}
    ${person(944, 779, 0.78)}
    ${person(1004, 780, 0.68, "var(--c-awning)")}
    ${person(1252, 780, 0.74)}
    ${person(1548, 780, 0.7, "var(--c-awning2)")}
  </g>
  <g id="l-city-front">
    <defs>
      <linearGradient id="paris-water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--c-water)"/><stop offset="1" stop-color="var(--c-water2)"/></linearGradient>
    </defs>
    <rect x="-40" y="786" width="1680" height="114" fill="url(#paris-water)"/>
    <path d="M-40 788 H1640" stroke="var(--c-light)" stroke-width="2.4" opacity=".32"/>
    <path d="M-40 826 Q 200 822 420 827 T 900 826 T 1320 828 T 1640 824" fill="none" stroke="var(--c-water2)" stroke-width="2.4" opacity=".35"/>
    <path d="M-40 864 Q 260 858 520 865 T 1040 864 T 1640 862" fill="none" stroke="var(--c-water2)" stroke-width="2.6" opacity=".3"/>
    <ellipse id="l-lake-reflection" cx="0" cy="838" rx="54" ry="98" fill="url(#l-glow-reflection)"/>
    <g fill="none" stroke="var(--water-shine)" stroke-width="2.4" stroke-linecap="round" opacity=".5">
      <path class="water-shimmer" style="--delay:-1s" d="M1042 812 H1110"/>
      <path class="water-shimmer" style="--delay:-3.2s" d="M1188 798 H1272"/>
      <path class="water-shimmer" style="--delay:-2s" d="M1322 830 H1396"/>
      <path class="water-shimmer" style="--delay:-4.4s" d="M980 852 H1048"/>
      <path class="water-shimmer" style="--delay:-1.7s" d="M1360 804 H1430"/>
      <path class="water-shimmer" style="--delay:-5s" d="M1420 856 H1510"/>
      <path class="water-shimmer" style="--delay:-2.8s" d="M880 818 H944"/>
      <path class="water-shimmer" style="--delay:-3.8s" d="M1090 876 H1160"/>
      <path class="water-shimmer" style="--delay:-2.4s" d="M520 820 H590"/>
      <path class="water-shimmer" style="--delay:-4s" d="M640 886 H720"/>
      <path class="water-shimmer" style="--delay:-1.2s" d="M150 888 H230"/>
      <path class="water-shimmer" style="--delay:-3s" d="M470 872 H544"/>
    </g>
    <g class="lights-layer">
      <rect x="740" y="788" width="4" height="54" rx="2" fill="var(--window-glow)" opacity=".34"/>
      <rect x="1216" y="788" width="4" height="64" rx="2" fill="var(--window-glow)" opacity=".36"/>
      <rect x="1406" y="788" width="4" height="46" rx="2" fill="var(--window-glow)" opacity=".3"/>
      <rect x="1008" y="788" width="6" height="88" rx="3" fill="var(--window-glow)" opacity=".32"/>
      <g fill="var(--window-glow)">
        <rect x="982" y="804" width="52" height="4.4" rx="2.2" opacity=".4"/>
        <rect x="968" y="818" width="80" height="4" rx="2" opacity=".34"/>
        <rect x="990" y="832" width="38" height="3.6" rx="1.8" opacity=".3"/>
        <rect x="1000" y="846" width="20" height="3" rx="1.5" opacity=".24"/>
        <rect x="978" y="860" width="64" height="3.4" rx="1.7" opacity=".2"/>
        <rect x="996" y="874" width="28" height="3" rx="1.5" opacity=".16"/>
      </g>
      <rect x="1180" y="788" width="3" height="40" rx="1.5" fill="var(--window-glow)" opacity=".24"/>
      <rect x="1290" y="788" width="3" height="52" rx="1.5" fill="var(--window-glow)" opacity=".26"/>
      <rect x="330" y="788" width="3" height="38" rx="1.5" fill="var(--window-glow)" opacity=".26"/>
      <rect x="46" y="788" width="3" height="46" rx="1.5" fill="var(--window-glow)" opacity=".24"/>
    </g>
    ${ducks}
    <g transform="translate(300 846)">
      <g class="city-bob" style="--bob-dur:7.5s">
        <ellipse cx="0" cy="22" rx="128" ry="8" fill="var(--c-water2)" opacity=".55"/>
        <path d="M-124 -2 H122 L106 16 H-108 Z" fill="var(--c-peniche2)"/>
        <path d="M-124 -2 H122 L118 4 H-122 Z" fill="var(--c-peniche)"/>
        <rect x="-100" y="-30" width="190" height="28" rx="4" fill="var(--c-peniche)"/>
        <rect x="-100" y="-30" width="190" height="5" rx="2" fill="var(--c-light)" opacity=".3"/>
        <g class="win-glass"><rect x="-92" y="-24" width="22" height="16" rx="3"/><rect x="-62" y="-24" width="22" height="16" rx="3"/><rect x="-32" y="-24" width="22" height="16" rx="3"/><rect x="-2" y="-24" width="22" height="16" rx="3"/><rect x="30" y="-24" width="22" height="16" rx="3"/><rect x="62" y="-24" width="22" height="16" rx="3"/></g>
        <g class="win-lit"><rect x="-92" y="-24" width="22" height="16" rx="3"/><rect x="-62" y="-24" width="22" height="16" rx="3"/><rect x="-32" y="-24" width="22" height="16" rx="3"/><rect x="-2" y="-24" width="22" height="16" rx="3"/><rect x="30" y="-24" width="22" height="16" rx="3"/><rect x="62" y="-24" width="22" height="16" rx="3"/></g>
        <rect x="72" y="-46" width="11" height="18" rx="2" fill="var(--c-peniche2)"/>
        <rect x="-98" y="-37" width="64" height="8" rx="2" fill="var(--c-awning2)"/>
        <circle cx="-88" cy="-44" r="9" fill="var(--c-awning2)"/><circle cx="-72" cy="-47" r="11" fill="var(--c-bouq2)"/><circle cx="-56" cy="-43" r="8" fill="var(--c-awning2)"/>
        <circle cx="-82" cy="-50" r="2" fill="var(--c-accent2)"/><circle cx="-68" cy="-53" r="2" fill="var(--c-awning)"/><circle cx="-54" cy="-48" r="2" fill="var(--c-accent2)"/><circle cx="-92" cy="-40" r="2" fill="var(--c-awning)"/>
        <g fill="none" stroke="var(--c-dark)" stroke-width="2"><circle cx="84" cy="-24" r="7"/><circle cx="104" cy="-24" r="7"/><path d="M84 -24 L94 -34 L104 -24 M94 -34 V-24 M88 -36 H100"/></g>
        <circle class="lamp" cx="94" cy="-42" r="3"/>
        <circle class="lamp-glow" cx="122" cy="-34" rx="28" ry="24"/>
      </g>
    </g>
    <g transform="translate(1212 838)">
      <g class="city-bob" style="--bob-dur:6.5s">
        <ellipse cx="0" cy="18" rx="146" ry="9" fill="var(--c-water2)" opacity=".55"/>
        <path d="M-138 -2 C-110 16 96 18 142 0 L120 -12 H-118 Z" fill="var(--c-dark)"/>
        <path d="M-120 -10 H124 L118 -3 H-126 Z" fill="var(--c-light)" opacity=".5"/>
        <rect x="-108" y="-36" width="206" height="26" rx="5" fill="var(--c-light)"/>
        <rect x="-104" y="-34" width="198" height="12" rx="3" class="win-glass"/>
        <rect x="-104" y="-34" width="198" height="12" rx="3" class="win-lit"/>
        <path d="M-84 -36 v26 M-60 -36 v26 M-36 -36 v26 M-12 -36 v26 M12 -36 v26 M36 -36 v26 M60 -36 v26 M84 -36 v26" stroke="var(--c-dark)" stroke-width="2" opacity=".5"/>
        <rect x="-80" y="-49" width="152" height="14" rx="4" fill="var(--c-light)"/>
        <rect class="win-glass" x="-73" y="-47" width="24" height="9" rx="2"/><rect class="win-glass" x="-42" y="-47" width="24" height="9" rx="2"/><rect class="win-glass" x="-11" y="-47" width="24" height="9" rx="2"/><rect class="win-glass" x="20" y="-47" width="24" height="9" rx="2"/><rect class="win-glass" x="48" y="-47" width="24" height="9" rx="2"/>
        <rect class="win-lit" x="-73" y="-47" width="24" height="9" rx="2"/><rect class="win-lit" x="-42" y="-47" width="24" height="9" rx="2"/><rect class="win-lit" x="-11" y="-47" width="24" height="9" rx="2"/><rect class="win-lit" x="20" y="-47" width="24" height="9" rx="2"/><rect class="win-lit" x="48" y="-47" width="24" height="9" rx="2"/>
        <path d="M-112 -38 V-52 M-96 -38 V-52 M-80 -38 V-52 M-64 -38 V-52 M-48 -38 V-52 M-32 -38 V-52 M-16 -38 V-52 M0 -38 V-52 M16 -38 V-52 M32 -38 V-52 M48 -38 V-52 M64 -38 V-52 M80 -38 V-52 M96 -38 V-52" stroke="var(--c-dark)" stroke-width="1.4" opacity=".55"/>
        <path d="M-112 -52 H96" stroke="var(--c-dark)" stroke-width="2" opacity=".65"/>
        <circle cx="-44" cy="-56" r="4.4" fill="var(--c-dark)"/><path d="M-51 -50 Q -44 -54 -37 -50 Z" fill="var(--c-dark)"/>
        <circle cx="4" cy="-57" r="4.4" fill="var(--c-awning)"/><path d="M-3 -50 Q 4 -55 11 -50 Z" fill="var(--c-awning)"/>
        <circle cx="42" cy="-56" r="4.4" fill="var(--c-awning2)"/><path d="M35 -50 Q 42 -54 49 -50 Z" fill="var(--c-awning2)"/>
        <path d="M-110 -48 V-72" stroke="var(--c-accent2)" stroke-width="2.4"/>
        <rect x="-110" y="-72" width="13" height="9" fill="var(--c-flagb)"/><rect x="-97" y="-72" width="13" height="9" fill="var(--c-light)"/><rect x="-84" y="-72" width="13" height="9" fill="var(--c-flagr)"/>
        <path d="M92 -36 V-64" stroke="var(--c-dark)" stroke-width="2.4"/>
        <circle class="lamp" cx="92" cy="-66" r="3.4"/>
        <circle class="lamp-glow" cx="92" cy="-66" rx="22" ry="22"/>
        <circle class="lamp" cx="-126" cy="-6" r="3"/><circle class="lamp" cx="130" cy="-6" r="3"/>
        <path d="M138 0 q 16 2 22 8 M132 6 q 14 2 20 6" fill="none" stroke="var(--c-light)" stroke-width="2.2" opacity=".5" stroke-linecap="round"/>
      </g>
    </g>
  </g>`;
}

function timberHouse(o) {
  const { x, w, base } = o;
  const top = base - o.wallH;
  const ridge = top - o.roofH;
  const bays = o.bays ?? 3;
  const bayW = w / bays;
  const shutter = o.shutter ?? "var(--c-shutter)";
  let out = `<rect x="${n(x)}" y="${n(top)}" width="${n(w)}" height="${n(o.wallH)}" fill="${o.fill}"/>`;
  out += `<rect x="${n(x)}" y="${n(top)}" width="${n(w)}" height="6" fill="var(--c-light)" opacity=".35"/>`;
  out += `<rect x="${n(x + w * 0.8)}" y="${n(top)}" width="${n(w * 0.2)}" height="${n(o.wallH)}" fill="var(--c-dark)" opacity=".1"/>`;
  out += `<path d="M${n(x - 9)} ${n(top + 1)} L${n(x + w / 2)} ${n(ridge)} L${n(x + w + 9)} ${n(top + 1)} Z" fill="${o.roof}"/>`;
  out += `<path d="M${n(x - 9)} ${n(top + 1)} L${n(x + w / 2)} ${n(ridge)} L${n(x + w * 0.5)} ${n(top + 1)} Z" fill="var(--c-light)" opacity=".12"/>`;
  out += `<path d="M${n(x - 2)} ${n(top - o.roofH * 0.32)} H${n(x + w + 2)} M${n(x - 6)} ${n(top - o.roofH * 0.15)} H${n(x + w + 6)}" stroke="var(--c-dark)" stroke-width="1.2" opacity=".22"/>`;
  out += `<path d="M${n(x - 7)} ${n(top)} L${n(x + w / 2)} ${n(ridge + 2)} L${n(x + w + 7)} ${n(top)}" fill="none" stroke="var(--c-timber)" stroke-width="4.6" opacity=".85"/>`;
  out += `<rect x="${n(x - 9)}" y="${n(top)}" width="${n(w + 18)}" height="7" rx="1.5" fill="var(--c-timber)"/>`;
  const beamTop = top + 5;
  const beamMid = top + o.wallH * 0.44;
  out += `<rect x="${n(x)}" y="${n(beamMid)}" width="${n(w)}" height="6" fill="var(--c-timber)"/>`;
  out += `<rect x="${n(x)}" y="${n(base - 7)}" width="${n(w)}" height="7" fill="var(--c-timber)"/>`;
  for (let b = 0; b <= bays; b += 1) {
    const px = x + b * bayW + (b === 0 ? 0 : b === bays ? -6 : -3);
    out += `<rect x="${n(px)}" y="${n(top)}" width="6" height="${n(o.wallH)}" fill="var(--c-timber)"/>`;
  }
  for (let b = 0; b < bays; b += 1) {
    const bx = x + b * bayW + 6;
    const bw = bayW - 12;
    const flip = (b + (o.seed ?? 1)) % 2 === 0;
    out += `<path d="M${n(bx)} ${n(beamMid - 4)} L${n(flip ? bx + bw : bx)} ${n(beamTop + 9)}" stroke="var(--c-timber)" stroke-width="4.6" opacity=".88"/>`;
    if (!o.awning) {
      if (o.door != null && b === o.door) {
        out += `<rect x="${n(bx + bw * 0.2)}" y="${n(base - 58)}" width="${n(bw * 0.6)}" height="58" rx="1" fill="var(--c-timber)"/>`;
        out += `<path d="M${n(bx + bw * 0.26)} ${n(base - 2)} V${n(base - 46)} Q${n(bx + bw * 0.5)} ${n(base - 58)} ${n(bx + bw * 0.74)} ${n(base - 46)} V${n(base - 2)} Z" fill="var(--c-dark)" opacity=".72"/>`;
        out += `<path d="M${n(bx + bw * 0.5)} ${n(base - 54)} V${n(base - 2)}" stroke="var(--c-timber)" stroke-width="2.2" opacity=".7"/>`;
        out += `<circle cx="${n(bx + bw * 0.58)}" cy="${n(base - 28)}" r="2" fill="var(--c-accent2)"/>`;
        out += `<rect x="${n(bx + bw * 0.14)}" y="${n(base - 5)}" width="${n(bw * 0.72)}" height="5" rx="1.5" fill="var(--c-stone2)"/>`;
      } else {
        const wx = bx + bw * 0.16;
        const ww = bw * 0.68;
        const wh = o.wallH * 0.24;
        const wy = beamMid + 13;
        out += `<rect x="${n(wx - 2)}" y="${n(wy - 2)}" width="${n(ww + 4)}" height="${n(wh + 4)}" rx="2" fill="var(--c-timber)"/>`;
        out += `<rect class="win-glass" x="${n(wx + 1)}" y="${n(wy + 1)}" width="${n(ww - 2)}" height="${n(wh - 2)}"/>`;
        out += `<rect class="win-lit" x="${n(wx + 1)}" y="${n(wy + 1)}" width="${n(ww - 2)}" height="${n(wh - 2)}"/>`;
        out += `<path d="M${n(wx + ww / 2)} ${n(wy + 1)} v${n(wh - 2)} M${n(wx + 1)} ${n(wy + wh / 2)} h${n(ww - 2)}" stroke="var(--c-timber)" stroke-width="2" opacity=".75"/>`;
        const sw = Math.min(7, ww * 0.24);
        out += `<rect x="${n(wx - 2 - sw)}" y="${n(wy - 1)}" width="${n(sw)}" height="${n(wh + 2)}" rx="1" fill="${shutter}"/><rect x="${n(wx + ww + 2)}" y="${n(wy - 1)}" width="${n(sw)}" height="${n(wh + 2)}" rx="1" fill="${shutter}"/>`;
        out += `<rect x="${n(wx - 1)}" y="${n(wy + wh + 3)}" width="${n(ww + 2)}" height="5" rx="1.5" fill="var(--c-timber)"/>`;
        const fl = Math.max(3, Math.round(ww / 7));
        for (let f = 0; f < fl; f += 1) out += `<circle cx="${n(wx + 2 + f * ((ww - 4) / Math.max(1, fl - 1)))}" cy="${n(wy + wh + 2.4)}" r="2.4" fill="${(f + b) % 2 === 0 ? "var(--c-flower)" : "var(--c-flower2)"}"/>`;
      }
    }
    const uy = top + 17;
    const uh = Math.max(16, o.wallH * 0.2 - 6);
    const ux = bx + bw * 0.22;
    const uw = bw * 0.56;
    out += `<rect x="${n(ux - 2)}" y="${n(uy - 2)}" width="${n(uw + 4)}" height="${n(uh + 4)}" rx="2" fill="var(--c-timber)"/>`;
    out += `<rect class="win-glass" x="${n(ux + 1)}" y="${n(uy + 1)}" width="${n(uw - 2)}" height="${n(uh - 2)}"/>`;
    out += `<rect class="win-lit" x="${n(ux + 1)}" y="${n(uy + 1)}" width="${n(uw - 2)}" height="${n(uh - 2)}"/>`;
    out += `<path d="M${n(ux + uw / 2)} ${n(uy + 1)} v${n(uh - 2)} M${n(ux + 1)} ${n(uy + uh / 2)} h${n(uw - 2)}" stroke="var(--c-timber)" stroke-width="2" opacity=".75"/>`;
    const usw = Math.min(6, uw * 0.24);
    out += `<rect x="${n(ux - 2 - usw)}" y="${n(uy - 1)}" width="${n(usw)}" height="${n(uh + 2)}" rx="1" fill="${shutter}"/><rect x="${n(ux + uw + 2)}" y="${n(uy - 1)}" width="${n(usw)}" height="${n(uh + 2)}" rx="1" fill="${shutter}"/>`;
  }
  const cx = x + w * 0.72;
  const chY = ridge + o.roofH * 0.44 - 18;
  const chH = o.roofH * 0.62 + 18;
  out += `<rect x="${n(cx)}" y="${n(chY)}" width="13" height="${n(chH)}" fill="var(--c-stone2)"/><rect x="${n(cx + 8)}" y="${n(chY)}" width="5" height="${n(chH)}" fill="var(--c-dark)" opacity=".2"/><rect x="${n(cx - 2)}" y="${n(chY - 4)}" width="17" height="5" fill="var(--c-dark)" opacity=".5"/><rect x="${n(cx + 2)}" y="${n(chY - 9)}" width="4" height="5" fill="var(--c-stone2)"/><rect x="${n(cx + 8)}" y="${n(chY - 9)}" width="4" height="5" fill="var(--c-stone2)"/>`;
  if (o.sign) {
    const sx = x + w - 22;
    out += `<path d="M${sx} ${n(beamMid + 6)} V${n(beamMid - 14)} H${sx - 18}" fill="none" stroke="var(--c-dark)" stroke-width="2.4"/><path d="M${sx - 18} ${n(beamMid - 14)} v16 h12 v-16 Z" fill="var(--c-gold)"/><rect x="${sx - 15}" y="${n(beamMid - 10)}" width="6" height="8" rx="1" fill="var(--c-timber)" opacity=".65"/>`;
    out += `<ellipse class="lamp-glow" cx="${sx - 12}" cy="${n(beamMid - 2)}" rx="20" ry="16"/>`;
  }
  if (o.awning) {
    const ax = x + 8;
    const aw = w - 16;
    const nSt = Math.max(4, Math.round(aw / 13));
    for (let i = 0; i < nSt; i += 1) out += `<path d="M${n(ax + (i * aw) / nSt)} ${n(beamMid + 34)} L${n(ax + (i * aw) / nSt + 4)} ${n(beamMid + 8)} H${n(ax + ((i + 1) * aw) / nSt + 4)} L${n(ax + ((i + 1) * aw) / nSt)} ${n(beamMid + 34)} Z" fill="${i % 2 === 0 ? "var(--c-flower)" : "var(--c-light)"}"/>`;
    out += `<path d="M${n(ax)} ${n(beamMid + 34)} H${n(ax + aw)}" stroke="var(--c-dark)" stroke-width="2.4" opacity=".45"/>`;
    out += `<rect x="${n(x + 10)}" y="${n(base - 22)}" width="${n(w - 20)}" height="16" rx="2" fill="var(--c-dark)" opacity=".72"/>`;
    out += `<rect class="win-lit" x="${n(x + 13)}" y="${n(base - 19)}" width="${n(w - 26)}" height="10" rx="1.5"/>`;
    out += `<path d="M${n(x + w * 0.36)} ${n(base - 19)} v10 M${n(x + w * 0.64)} ${n(base - 19)} v10" stroke="var(--c-dark)" stroke-width="2" opacity=".7"/>`;
  }
  return out;
}

function lemansArt() {
  let naveGlass = "";
  for (let i = 0; i < 5; i += 1) {
    const wx = 624 + i * 42;
    naveGlass += `<path d="M${wx} 604 V578 A10 10 0 0 1 ${wx + 20} 578 V604 Z"/>`;
  }
  let naveBars = "";
  for (let i = 0; i < 5; i += 1) {
    const wx = 624 + i * 42;
    naveBars += `<path d="M${wx + 10} 606 V576 M${wx - 1} 604 V578 A11 11 0 0 1 ${wx + 21} 578 V604" fill="none"/>`;
  }
  const lancetSpecs = [[1000, 20], [1034, 20], [1068, 20], [1102, 20], [1136, 18], [1166, 15], [1190, 11]];
  let lancets = "";
  let lancetFrames = "";
  let lancetBars = "";
  for (const [wx, ww] of lancetSpecs) {
    const path = `M${wx} 584 V528 Q${wx + ww / 2} ${504 + (20 - ww)} ${wx + ww} 528 V584 Z`;
    lancets += `<path d="${path}"/>`;
    lancetFrames += `<path d="${path}" fill="none" stroke="var(--c-stone2)" stroke-width="3"/><path d="M${wx - 3} 584 V526 Q${wx - 3} 498 ${wx + ww / 2} ${496 + (20 - ww)} Q${wx + ww + 3} 498 ${wx + ww + 3} 526 V584" fill="none" stroke="var(--c-stone2)" stroke-width="1.6" opacity=".55"/>`;
    lancetBars += `<path d="M${wx + ww / 2} 584 V520 M${wx + 3} ${530 + (ww > 16 ? 0 : 3)} Q${wx + ww / 2} ${512 + (20 - ww)} ${wx + ww - 3} ${530 + (ww > 16 ? 0 : 3)}" fill="none" stroke="var(--c-stone2)" stroke-width="1.8" opacity=".8"/>`;
  }
  const chapelSpecs = [[1000, 15], [1036, 15], [1072, 15], [1108, 15], [1142, 13], [1172, 12], [1196, 10]];
  let chapelGlass = "";
  for (const [wx, ww] of chapelSpecs) chapelGlass += `<path d="M${wx} 658 V634 Q${wx + ww / 2} ${622} ${wx + ww} 634 V658 Z"/>`;
  const pierSpecs = [[1027, 566], [1061, 562], [1095, 558], [1129, 560], [1160, 564], [1186, 570], [1208, 580]];
  let buttresses = "";
  for (const [px, py] of pierSpecs) {
    const top = py - 66;
    buttresses += `<path d="M${px - 5} 668 L${px - 4} ${py} H${px + 4} L${px + 5} 668 Z" fill="var(--c-stone)"/>`;
    buttresses += `<path d="M${px + 1} 668 L${px + 1} ${py} H${px + 4} L${px + 5} 668 Z" fill="var(--c-stone2)" opacity=".35"/>`;
    buttresses += `<rect x="${px - 7}" y="${py - 4}" width="14" height="7" rx="1" fill="var(--c-stone2)"/>`;
    buttresses += `<path d="M${px - 5} ${py - 4} L${px} ${top} L${px + 5} ${py - 4} Z" fill="var(--c-stone2)"/>`;
    buttresses += `<path d="M${px} ${top} V${top - 9}" stroke="var(--c-stone2)" stroke-width="2.2"/>`;
    buttresses += `<circle cx="${px}" cy="${top - 11}" r="4.2" fill="var(--c-stone2)"/>`;
    buttresses += `<path d="M${px - 32} ${py - 76} Q ${px - 22} ${py - 74} ${px - 1} ${py - 20}" fill="none" stroke="var(--c-stone)" stroke-width="7" stroke-linecap="round"/>`;
    buttresses += `<path d="M${px - 32} ${py - 76} Q ${px - 22} ${py - 74} ${px - 1} ${py - 20}" fill="none" stroke="var(--c-light)" stroke-width="2" stroke-linecap="round" opacity=".45"/>`;
    buttresses += `<rect x="${px - 37}" y="${py - 85}" width="11" height="14" rx="1.5" fill="var(--c-stone2)"/>`;
    buttresses += `<path d="M${px - 24} ${py - 48} Q ${px - 14} ${py - 46} ${px - 1} ${py - 11}" fill="none" stroke="var(--c-stone2)" stroke-width="4.6" stroke-linecap="round" opacity=".85"/>`;
  }
  let pinnacles = "";
  const pinSpecs = [[980, 500], [1012, 492], [1048, 484], [1084, 482], [1120, 486], [1152, 492], [1180, 500], [1204, 514]];
  for (const [px, py] of pinSpecs) {
    pinnacles += `<path d="M${px - 5} ${py} L${px} ${py - 26} L${px + 5} ${py} Z" fill="var(--c-stone2)"/><path d="M${px - 6} ${py} H${px + 6} v4 H${px - 6} Z" fill="var(--c-stone)"/>`;
  }
  let roofCrest = "";
  const crestSpots = [[1022, 436], [1054, 436], [1086, 436], [1118, 442], [1145, 451], [1170, 466], [1192, 490], [1206, 518]];
  for (const [px, py] of crestSpots) roofCrest += `<path d="M${px - 4} ${py} l4 -7 l4 7 l-4 5 Z" fill="var(--c-stone2)" opacity=".75"/>`;

  let frieze = "";
  for (let fx = -40; fx < 1640; fx += 16) {
    frieze += `<rect x="${fx}" y="757" width="8" height="8" fill="var(--c-rampart2)" opacity=".78"/><rect x="${fx + 8}" y="765" width="8" height="8" fill="var(--c-rampart2)" opacity=".78"/><path d="M${fx + 8} 789 l 5 -5 l 5 5 l -5 5 Z" fill="var(--c-rampart2)" opacity=".62"/>`;
  }
  let towerFrieze = "";
  for (let fx = 608; fx < 696; fx += 14) {
    towerFrieze += `<rect x="${fx}" y="716" width="7" height="7" fill="var(--c-rampart2)" opacity=".78"/><rect x="${fx + 7}" y="723" width="7" height="7" fill="var(--c-rampart2)" opacity=".78"/><path d="M${fx + 7} 748 l 4 -4 l 4 4 l -4 4 Z" fill="var(--c-rampart2)" opacity=".62"/>`;
  }
  let courses = "";
  for (let cy = 776; cy < 804; cy += 11) courses += `<path d="M-40 ${cy} H1640" stroke="var(--c-rampart2)" stroke-width="1.4" opacity=".3"/>`;
  let slits = "";
  for (const sx of [40, 180, 340, 470, 760, 900, 1000, 1180, 1300, 1420, 1600]) slits += `<path d="M${sx} 770 v18 M${sx + 10} 770 v18" stroke="var(--c-dark)" stroke-width="3" opacity=".45" stroke-linecap="round"/>`;
  let merlonsLeft = "";
  for (let mx = 100; mx < 1600; mx += 34) {
    if ((mx > 594 && mx < 714) || (mx > 1442 && mx < 1564)) continue;
    merlonsLeft += `<rect x="${mx}" y="738" width="16" height="9" fill="var(--c-rampart)"/><rect x="${mx}" y="738" width="16" height="3" fill="var(--c-light)" opacity=".3"/>`;
  }

  const cobbleRandom = rng(818);
  let cobbles = "";
  for (let row = 0; row < 6; row += 1) {
    const y = 824 + row * 13;
    const size = 0.68 + row * 0.085;
    const count = Math.round(26 - row * 1.6);
    for (let i = 0; i < count; i += 1) {
      const cx = -30 + (i + (row % 2) * 0.5) * (1680 / count) + (cobbleRandom() - 0.5) * 20;
      const rx = (16 + cobbleRandom() * 12) * size;
      cobbles += `<ellipse cx="${n(cx)}" cy="${n(y + (cobbleRandom() - 0.5) * 5)}" rx="${n(rx)}" ry="${n(3.4 + row * 0.5)}" fill="var(--c-ground2)" opacity=".5"/>`;
    }
  }
  let sleepers = "";
  for (let sx = -20; sx < 1640; sx += 58) sleepers += `<rect x="${sx}" y="864" width="18" height="14" rx="2" fill="var(--c-timber)" opacity=".3"/>`;
  let bollards = "";
  for (let bx = 70; bx < 1620; bx += 116) {
    if (bx > 880 && bx < 1150) continue;
    bollards += `<rect x="${bx}" y="806" width="8" height="16" rx="3" fill="var(--c-stone2)"/><rect x="${bx - 1}" y="803" width="10" height="4" rx="2" fill="var(--c-stone)"/>`;
  }

  let tramWindows = "";
  for (let i = 0; i < 6; i += 1) {
    const tx = -118 + i * 37;
    if (i === 1 || i === 4) continue;
    tramWindows += `<rect class="win-glass" x="${tx}" y="-44" width="26" height="21" rx="3"/><rect class="win-lit" x="${tx}" y="-44" width="26" height="21" rx="3"/>`;
  }
  let tramDoors = "";
  for (const dx of [-80, 62]) {
    tramDoors += `<rect x="${dx}" y="-50" width="27" height="45" rx="3" fill="none" stroke="var(--c-tram)" stroke-width="2.6"/><rect class="win-glass" x="${dx + 3}" y="-46" width="9" height="24" rx="2"/><rect class="win-glass" x="${dx + 15}" y="-46" width="9" height="24" rx="2"/><path d="M${dx + 13.5} -46 v40" stroke="var(--c-tram)" stroke-width="2.4"/>`;
  }

  let planterFlowers = "";
  for (const [fx, fy] of [[592, 818], [1160, 824], [1436, 820]]) {
    planterFlowers += `<rect x="${fx}" y="${fy}" width="48" height="13" rx="3" fill="var(--c-stone2)"/><rect x="${fx}" y="${fy}" width="48" height="4" rx="2" fill="var(--c-stone)"/>`;
    for (let i = 0; i < 6; i += 1) planterFlowers += `<circle cx="${fx + 6 + i * 7.2}" cy="${fy - 2}" r="${3.4 + (i % 2)}" fill="${i % 2 === 0 ? "var(--c-flower)" : "var(--c-flower2)"}"/><circle cx="${fx + 4 + i * 7.2}" cy="${fy + 1}" r="2.6" fill="var(--c-stone2)" opacity=".55"/>`;
  }

  const mTable = (tx, ty, s) => `<g transform="translate(${tx} ${ty}) scale(${s})">
      <ellipse cx="0" cy="1" rx="15" ry="3" fill="var(--c-dark)" opacity=".22"/>
      <rect x="-2" y="-14" width="4" height="14" fill="var(--c-dark)"/>
      <ellipse cx="0" cy="-15" rx="15" ry="4.4" fill="var(--c-light)"/>
      <ellipse cx="0" cy="-16.4" rx="14" ry="3.8" fill="var(--c-roof2)"/>
      <path d="M-22 -3 L-19 -11 H-10 L-7 -3 M-8 -12 V-2 M-19.5 -12 V-2 M-19 -11 H-10" stroke="var(--c-dark)" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M22 -3 L19 -11 H10 L7 -3 M8 -12 V-2 M19.5 -12 V-2 M19 -11 H10" stroke="var(--c-dark)" stroke-width="2" fill="none" stroke-linecap="round"/>
    </g>`;
  const mParasol = (px, py, s) => `<g transform="translate(${px} ${py}) scale(${s})">
      <rect x="-1.5" y="-54" width="3" height="54" fill="var(--c-timber)"/>
      <path d="M-40 -52 Q 0 -76 40 -52 Q 20 -46 0 -52 Q -20 -46 -40 -52 Z" fill="var(--c-roof2)"/>
      <path d="M-14 -54 Q 0 -76 14 -54 Q 0 -48 -14 -54 Z" fill="var(--c-light)"/>
      <path d="M-40 -52 Q -20 -72 0 -68 Q 20 -72 40 -52" fill="none" stroke="var(--c-timber)" stroke-width="2.4"/>
      <circle class="lamp" cx="0" cy="-45" r="3"/>
      <ellipse class="lamp-glow" cx="0" cy="-46" rx="32" ry="22"/>
    </g>`;

  return `
  <g id="l-city-back">
    ${hill([[-40, 606], [220, 574], [470, 560], [720, 578], [980, 606], [1260, 582], [1640, 602]], 840, "var(--c-far)")}
    ${hill([[-40, 646], [280, 618], [560, 612], [840, 634], [1160, 616], [1420, 628], [1640, 640]], 840, "var(--c-far2)", { opacity: 0.72 })}
    <g fill="var(--c-far2)" opacity=".6">
      <circle cx="150" cy="614" r="26"/><circle cx="196" cy="608" r="30"/><circle cx="248" cy="616" r="24"/><circle cx="300" cy="610" r="28"/>
      <circle cx="1110" cy="612" r="24"/><circle cx="1160" cy="604" r="30"/><circle cx="1212" cy="610" r="26"/>
      <circle cx="1480" cy="624" r="22"/><circle cx="1524" cy="616" r="28"/><circle cx="1584" cy="622" r="24"/>
    </g>
    <g opacity=".8">
      <path d="M70 668 l28 -20 l28 20 Z M132 672 l22 -16 l22 16 Z M186 668 l30 -22 l30 22 Z M250 672 l20 -14 l20 14 Z M296 666 l26 -19 l26 19 Z" fill="var(--c-far)"/>
      <path d="M1022 668 l26 -19 l26 19 Z M1250 672 l30 -22 l30 22 Z M1316 668 l22 -16 l22 16 Z M1372 672 l24 -18 l24 18 Z M1560 668 l26 -19 l26 19 Z" fill="var(--c-far)"/>
    </g>
    <g opacity=".55" fill="none" stroke="var(--c-far2)" stroke-width="2">
      <path d="M360 640 q 8 -8 16 0 M410 626 q 7 -7 14 0 M1080 636 q 8 -8 16 0 M1200 642 q 7 -6 14 0"/>
    </g>
    <g>
      <rect x="296" y="634" width="28" height="112" fill="var(--c-far)"/>
      <rect x="296" y="634" width="7" height="112" fill="var(--c-far2)" opacity=".6"/>
      <path d="M290 634 L310 582 L330 634 Z" fill="var(--c-roof2)" opacity=".75"/>
      <path d="M310 582 V566 M302 574 H318" stroke="var(--c-far)" stroke-width="2.4"/>
      <rect x="304" y="650" width="12" height="18" rx="6" fill="var(--c-far2)" opacity=".7"/>
      <path d="M110 700 l24 -22 l24 22 Z M164 704 l20 -18 l20 18 Z M214 700 l26 -24 l26 24 Z M268 704 l18 -16 l18 16 Z" fill="var(--c-roof2)" opacity=".62"/>
      <rect x="122" y="700" width="48" height="46" fill="var(--c-far)"/><rect x="174" y="704" width="40" height="42" fill="var(--c-far)"/><rect x="224" y="700" width="52" height="46" fill="var(--c-far)"/>
      <path d="M1380 704 l24 -20 l24 20 Z M1432 700 l26 -22 l26 22 Z M1490 704 l20 -16 l20 16 Z M1540 700 l26 -20 l26 20 Z" fill="var(--c-roof2)" opacity=".62"/>
      <rect x="1392" y="704" width="48" height="42" fill="var(--c-far)"/><rect x="1442" y="700" width="52" height="46" fill="var(--c-far)"/><rect x="1500" y="704" width="40" height="42" fill="var(--c-far)"/><rect x="1550" y="700" width="52" height="46" fill="var(--c-far)"/>
      <path d="M1354 702 V650 M1350 662 l4 -12 l4 12 Z" fill="none" stroke="var(--c-far)" stroke-width="2.4"/>
    </g>
    <g class="foliage-3" opacity=".82">
      <circle cx="24" cy="724" r="24"/><circle cx="62" cy="716" r="28"/><circle cx="104" cy="724" r="22"/><circle cx="208" cy="718" r="26"/><circle cx="248" cy="724" r="22"/><circle cx="404" cy="720" r="26"/><circle cx="446" cy="726" r="20"/><circle cx="484" cy="716" r="22"/>
      <circle cx="1300" cy="722" r="22"/><circle cx="1338" cy="716" r="26"/><circle cx="1372" cy="724" r="20"/><circle cx="1590" cy="718" r="26"/><circle cx="1628" cy="724" r="22"/>
    </g>
    <g class="foliage-2" opacity=".78">
      <circle cx="44" cy="730" r="18"/><circle cx="84" cy="722" r="20"/><circle cx="226" cy="724" r="19"/><circle cx="426" cy="724" r="20"/><circle cx="1320" cy="724" r="18"/><circle cx="1610" cy="724" r="18"/>
    </g>
  </g>
  <g id="l-city-far">
    <g transform="translate(900 768) scale(1.1) translate(-900 -768)">
      <ellipse class="lamp-glow" cx="900" cy="560" rx="330" ry="190"/>
      <rect x="560" y="668" width="716" height="96" fill="var(--c-stone2)"/>
      <rect x="560" y="668" width="716" height="5" fill="var(--c-light)" opacity=".35"/>
      <rect x="560" y="688" width="716" height="6" fill="var(--c-dark)" opacity=".18"/>
      <path d="M560 708 H1276 M560 724 H1276 M560 740 H1276" stroke="var(--c-dark)" stroke-width="1.4" opacity=".13"/>
      <path d="M590 708 V756 M640 708 V756 M690 708 V756 M740 708 V756 M790 708 V756 M920 708 V756 M960 708 V756 M1010 708 V756 M1056 708 V756 M1104 708 V756 M1156 708 V756 M1210 708 V756 M1250 708 V756" stroke="var(--c-dark)" stroke-width="1.2" opacity=".1"/>
      <path d="M860 756 V724 Q874 708 888 724 V756 Z M1216 756 V728 Q1228 714 1240 728 V756 Z" fill="var(--c-dark)" opacity=".22"/>
      <rect x="602" y="536" width="240" height="132" fill="var(--c-stone)"/>
      <rect x="602" y="536" width="240" height="6" fill="var(--c-stone2)"/>
      <rect x="602" y="604" width="240" height="3" fill="var(--c-stone2)" opacity=".6"/>
      <path d="M588 538 L722 486 L856 538 Z" fill="var(--c-roof)"/>
      <path d="M600 534 L722 490 L844 534" fill="none" stroke="var(--c-light)" stroke-width="2.4" opacity=".3"/>
      <path d="M640 524 L722 492 L804 524" fill="none" stroke="var(--c-roofShade)" stroke-width="3" opacity=".6"/>
      <path d="M722 486 V474" stroke="var(--c-stone2)" stroke-width="2.6"/><path d="M715 478 H729" stroke="var(--c-stone2)" stroke-width="2.4"/>
      <rect x="602" y="566" width="8" height="102" fill="var(--c-stone2)"/>
      <rect x="642" y="560" width="9" height="108" fill="var(--c-stone2)"/>
      <rect x="688" y="546" width="9" height="122" fill="var(--c-stone2)"/>
      <rect x="734" y="546" width="9" height="122" fill="var(--c-stone2)"/>
      <rect x="780" y="556" width="9" height="112" fill="var(--c-stone2)"/>
      <rect x="824" y="566" width="8" height="102" fill="var(--c-stone2)"/>
      <path d="M612 626 V604 Q622 594 632 604 V626 Z M654 626 V604 Q663 595 672 604 V626 Z M702 626 V604 Q712 594 722 604 V626 Z M742 626 V604 Q751 595 760 604 V626 Z M790 626 V604 Q800 594 810 604 V626 Z" fill="var(--c-stone2)" opacity=".5"/>
      <path d="M760 668 V628 Q780 610 800 628 V668 Z" fill="var(--c-timber)"/>
      <path d="M768 668 V634 Q780 622 792 634 V668 Z" fill="var(--c-dark)" opacity=".6"/>
      <path d="M760 628 Q780 610 800 628" fill="none" stroke="var(--c-stone2)" stroke-width="3"/>
      <g fill="var(--c-stained)">${naveGlass}</g>
      <g stroke="var(--c-glass)" stroke-width="2" opacity=".55">${naveGlass}</g>
      <rect x="836" y="318" width="64" height="350" fill="var(--c-stone)"/>
      <rect x="836" y="318" width="16" height="350" fill="var(--c-light)" opacity=".22"/>
      <rect x="886" y="318" width="14" height="350" fill="var(--c-dark)" opacity=".16"/>
      <path d="M836 380 H900 M836 440 H900 M836 500 H900 M836 580 H900 M836 640 H900" stroke="var(--c-stone2)" stroke-width="1.6" opacity=".45"/>
      <rect x="828" y="440" width="9" height="228" fill="var(--c-stone2)"/>
      <rect x="899" y="440" width="9" height="228" fill="var(--c-stone2)"/>
      <path d="M828 440 L837 422 L837 440 Z M899 440 L908 422 L908 440 Z" fill="var(--c-stone2)"/>
      <rect x="832" y="432" width="72" height="6" fill="var(--c-stone2)"/>
      <rect x="832" y="510" width="72" height="6" fill="var(--c-stone2)"/>
      <rect x="832" y="594" width="72" height="6" fill="var(--c-stone2)"/>
      <path d="M843 436 V356 Q852 332 861 356 V436 Z M873 436 V356 Q882 332 891 356 V436 Z" fill="var(--c-stone2)"/>
      <path d="M847 432 V360 Q852 342 858 360 V432 Z M877 432 V360 Q882 342 888 360 V432 Z" fill="var(--c-stained)"/>
      <path d="M852 430 V360 M882 430 V360 M847 386 H858 M877 386 H888 M847 406 H858 M877 406 H888" stroke="var(--c-stone)" stroke-width="2" opacity=".8"/>
      <circle cx="868" cy="566" r="17" fill="var(--c-stone2)"/>
      <circle cx="868" cy="566" r="12" fill="var(--c-stained)"/>
      <path d="M868 554 V578 M856 566 H880 M860 558 L876 574 M876 558 L860 574" stroke="var(--c-stone2)" stroke-width="2"/>
      <path d="M868 606 V636 M858 620 H878 M868 620 L861 629 M868 620 L875 629" stroke="var(--c-stone2)" stroke-width="2.4" fill="none"/>
      <rect x="826" y="306" width="84" height="13" fill="var(--c-stone2)"/>
      <path d="M826 306 h10 v-9 h8 v9 h10 v-9 h9 v9 h10 v-9 h9 v9 h10 v-9 h9 v9 h9 Z" fill="var(--c-stone2)"/>
      <path d="M832 318 L825 276 L840 306 Z M904 318 L911 276 L896 306 Z" fill="var(--c-stone2)"/>
      <path d="M830 318 V304 M906 318 V304" stroke="var(--c-stone2)" stroke-width="4" stroke-linecap="round"/>
      <rect x="851" y="282" width="34" height="26" fill="var(--c-stone2)"/>
      <path d="M846 284 L868 236 L890 284 Z" fill="var(--c-roof)"/>
      <path d="M852 280 L868 242 L884 280" fill="none" stroke="var(--c-light)" stroke-width="2" opacity=".3"/>
      <path d="M857 284 L868 252 L879 284 Z" fill="var(--c-roofShade)"/>
      <path d="M868 236 V214" stroke="var(--c-stone2)" stroke-width="2.6"/>
      <circle cx="868" cy="211" r="3.4" fill="var(--c-accent2)"/>
      <path d="M862 220 H874" stroke="var(--c-accent2)" stroke-width="2.2"/>
      <path d="M900 668 V520 L942 486 L984 520 V668 Z" fill="var(--c-stone)"/>
      <path d="M900 520 L942 486 L984 520" fill="none" stroke="var(--c-stone2)" stroke-width="5"/>
      <path d="M900 520 L942 486 L942 520 Z" fill="var(--c-light)" opacity=".25"/>
      <path d="M942 486 V462" stroke="var(--c-stone2)" stroke-width="3"/>
      <path d="M935 470 L942 452 L949 470 Z" fill="var(--c-stone2)"/>
      <rect x="900" y="640" width="84" height="6" fill="var(--c-stone2)" opacity=".8"/>
      <path d="M900 612 H984" stroke="var(--c-stone2)" stroke-width="2" opacity=".55"/>
      <circle cx="942" cy="556" r="30" fill="var(--c-stone2)"/>
      <circle cx="942" cy="556" r="25" fill="var(--c-stone)"/>
      <circle cx="942" cy="556" r="23" fill="var(--c-stained)"/>
      <rect x="920" y="586" width="44" height="7" rx="1.5" fill="var(--c-stone2)"/>
      <path d="M926 592 v7 h32 v-7 M932 592 v7 M942 592 v7 M952 592 v7" fill="none" stroke="var(--c-stone2)" stroke-width="2.2"/>
      <path d="M984 668 V504 H1130 C1168 512 1198 542 1214 582 V668 Z" fill="var(--c-stone)"/>
      <path d="M984 668 V504 H1000 V668 Z" fill="var(--c-light)" opacity=".22"/>
      <path d="M978 506 L1002 436 L1108 436 C1160 448 1202 486 1224 548 L1214 562 C1192 516 1158 490 1122 486 L1004 494 Z" fill="var(--c-roof)"/>
      <path d="M978 506 L1002 436 L1108 436 C1160 448 1202 486 1224 548 L1220 554 C1196 492 1158 460 1106 448 L1006 448 L988 504 Z" fill="var(--c-roofShade)" opacity=".55"/>
      <path d="M1006 440 L1106 440 M1020 456 L1128 456 M1060 470 L1150 476" stroke="var(--c-light)" stroke-width="2" opacity=".28"/>
      <g>${roofCrest}</g>
      <rect x="984" y="500" width="230" height="7" fill="var(--c-stone2)" opacity=".85"/>
      <path d="M986 612 H1126 C1160 614 1190 630 1210 652 V668 H986 Z" fill="var(--c-stone2)"/>
      <path d="M986 612 H1126 C1160 614 1190 630 1210 652" fill="none" stroke="var(--c-light)" stroke-width="3" opacity=".3"/>
      <rect x="984" y="606" width="230" height="5" fill="var(--c-stone2)" opacity=".8"/>
      <g fill="var(--c-glass)">${chapelGlass}</g>
      <g fill="var(--c-stained)">${lancets}</g>
      <g fill="none" stroke="var(--c-glass)" stroke-width="1.8" opacity=".55">${lancetBars}</g>
      <g>${lancetFrames}</g>
      ${pinnacles}
      ${buttresses}
      <g class="lights-layer" fill="#ffd98a">${naveGlass}${lancets}${chapelGlass}<circle cx="942" cy="556" r="25"/><path d="M847 432 V360 Q852 342 858 360 V432 Z M877 432 V360 Q882 342 888 360 V432 Z"/><circle cx="868" cy="566" r="12"/></g>
      <g fill="none" stroke="var(--c-stone2)" stroke-width="3">
        <circle cx="942" cy="556" r="25"/><circle cx="942" cy="556" r="15.5"/><circle cx="942" cy="556" r="6"/>
        <path d="M942 531 V581 M917 556 H967 M924 538 L960 574 M960 538 L924 574"/>
      </g>
      <g fill="var(--c-stone2)"><circle cx="942" cy="536" r="3"/><circle cx="942" cy="576" r="3"/><circle cx="922" cy="556" r="3"/><circle cx="962" cy="556" r="3"/><circle cx="928" cy="542" r="3"/><circle cx="956" cy="542" r="3"/><circle cx="928" cy="570" r="3"/><circle cx="956" cy="570" r="3"/></g>
    </g>
  </g>
  <g id="l-city-mid">
    ${roundTree(586, 766, 0.68)}
    <path d="M-40 806 V744 H1640 V806 Z" fill="var(--c-rampart)"/>
    <g>${merlonsLeft}</g>
    <rect x="-40" y="746" width="1680" height="8" fill="var(--c-light)" opacity=".3"/>
    <rect x="-40" y="754" width="1680" height="6" fill="var(--c-rampart2)" opacity=".55"/>
    <rect x="-40" y="806" width="1680" height="14" fill="var(--c-dark)" opacity=".22"/>
    <rect x="-40" y="754" width="1680" height="52" fill="var(--c-rampart2)" opacity=".16"/>
    <g>${courses}</g>
    <g>${slits}</g>
    ${frieze}
    <g class="foliage-3" opacity=".8">
      <circle cx="72" cy="760" r="14"/><circle cx="94" cy="772" r="11"/><circle cx="54" cy="778" r="10"/>
      <circle cx="226" cy="758" r="13"/><circle cx="244" cy="772" r="10"/>
      <circle cx="848" cy="762" r="13"/><circle cx="868" cy="776" r="9"/>
      <circle cx="1318" cy="764" r="12"/><circle cx="1336" cy="777" r="9"/>
      <circle cx="1580" cy="758" r="13"/><circle cx="1598" cy="770" r="10"/>
    </g>
    <g fill="none" stroke="var(--c-shutter)" stroke-width="2" opacity=".6" stroke-linecap="round">
      <path d="M72 758 q 6 14 -8 24 M226 758 q -5 12 4 22 M848 760 q 7 10 -4 20 M1318 762 q -6 12 6 20 M1580 756 q 6 14 -6 24"/>
    </g>
    <g>
      <path d="M184 770 h16 v12 l -8 7 l -8 -7 Z" fill="var(--c-tram)"/><path d="M186 772 l12 12 M198 772 l-12 12" stroke="var(--c-light)" stroke-width="2" opacity=".8"/>
      <path d="M412 768 h15 v11 l -7.5 6.5 l -7.5 -6.5 Z" fill="var(--c-flower)"/><path d="M415 771 h9" stroke="var(--c-light)" stroke-width="2.4" opacity=".85"/>
      <path d="M896 770 h16 v12 l -8 7 l -8 -7 Z" fill="var(--c-tram)"/><path d="M898 772 l12 12 M910 772 l-12 12" stroke="var(--c-light)" stroke-width="2" opacity=".8"/>
      <path d="M1146 768 h15 v11 l -7.5 6.5 l -7.5 -6.5 Z" fill="var(--c-flower)"/><path d="M1149 771 h9" stroke="var(--c-light)" stroke-width="2.4" opacity=".85"/>
      <path d="M1400 770 h16 v12 l -8 7 l -8 -7 Z" fill="var(--c-tram)"/><path d="M1402 772 l12 12 M1414 772 l-12 12" stroke="var(--c-light)" stroke-width="2" opacity=".8"/>
    </g>
    <g>
      <path d="M652 606 V576" stroke="var(--c-dark)" stroke-width="2.6"/>
      <path d="M653 578 l22 5 l-22 7 Z" fill="var(--c-tram)"/>
      <path d="M653 584 l22 3 l-22 3 Z" fill="var(--c-light)" opacity=".7"/>
      <path d="M1498 640 V608" stroke="var(--c-dark)" stroke-width="2.6"/>
      <path d="M1499 610 l22 5 l-22 7 Z" fill="var(--c-flower)"/>
      <path d="M1499 616 l22 3 l-22 3 Z" fill="var(--c-light)" opacity=".7"/>
    </g>
    <g>
      <ellipse class="lamp-glow" cx="652" cy="700" rx="74" ry="54"/>
      <path d="M606 806 V672 Q652 658 698 672 V806 Z" fill="var(--c-rampart)"/>
      <path d="M606 806 V672 Q624 668 640 666 V806 Z" fill="var(--c-light)" opacity=".22"/>
      <rect x="606" y="688" width="92" height="5" fill="var(--c-rampart2)" opacity=".8"/>
      ${towerFrieze}
      <path d="M606 668 h10 v-7 h8 v7 h10 v-7 h9 v7 h10 v-7 h9 v7 h10 v-7 h9 v7 h9 v-7 h8 v7 Z" fill="var(--c-rampart2)" opacity=".85"/>
      <path d="M596 672 L652 606 L708 672 Z" fill="var(--c-roof2)"/>
      <path d="M600 670 L652 610 L640 670 Z" fill="var(--c-light)" opacity=".16"/>
      <path d="M604 668 L652 612 L700 668" fill="none" stroke="var(--c-light)" stroke-width="2.2" opacity=".3"/>
      <path d="M652 606 V588" stroke="var(--c-stone2)" stroke-width="3"/>
      <path d="M647 590 l5 -9 l5 9 Z" fill="var(--c-accent2)"/>
      <path d="M652 668 V636 Q660 622 668 636 V668 Z" fill="var(--c-dark)" opacity=".55"/>
      <path d="M652 668 V636 Q660 622 668 636 V668 Z" fill="none" stroke="var(--c-stone2)" stroke-width="2.6"/>
      <g class="lights-layer"><rect class="win-lit" x="652" y="638" width="14" height="28" rx="7" fill="#ffd98a"/></g>
      <circle class="lamp" cx="652" cy="614" r="3.4"/>
      <circle class="lamp-glow" cx="652" cy="614" rx="22" ry="22"/>
    </g>
    <g>
      <path d="M1454 806 V696 Q1498 684 1542 696 V806 Z" fill="var(--c-rampart)"/>
      <path d="M1454 806 V696 Q1470 692 1484 690 V806 Z" fill="var(--c-light)" opacity=".2"/>
      <rect x="1454" y="710" width="88" height="5" fill="var(--c-rampart2)" opacity=".8"/>
      <path d="M1454 692 h9 v-7 h8 v7 h9 v-7 h9 v7 h9 v-7 h9 v7 h9 v-7 h9 v7 h9 v-7 h8 v7 Z" fill="var(--c-rampart2)" opacity=".85"/>
      <path d="M1444 696 L1498 640 L1552 696 Z" fill="var(--c-roof2)"/>
      <path d="M1448 694 L1498 644 L1498 694 Z" fill="var(--c-light)" opacity=".14"/>
      <path d="M1498 640 V624" stroke="var(--c-stone2)" stroke-width="3"/>
      <circle class="lamp" cx="1498" cy="650" r="3"/>
      <circle class="lamp-glow" cx="1498" cy="650" rx="20" ry="20"/>
      <path d="M1478 748 V726 Q1484 716 1490 726 V748 Z M1506 748 V726 Q1512 716 1518 726 V748 Z" fill="var(--c-dark)" opacity=".5"/>
    </g>
    ${timberHouse({ x: 124, base: 806, w: 152, wallH: 82, roofH: 48, fill: "var(--c-plaster)", roof: "var(--c-roof)", seed: 11, bays: 3, door: 1, shutter: "var(--c-shutter2)" })}
    ${timberHouse({ x: 280, base: 806, w: 146, wallH: 100, roofH: 54, fill: "var(--c-plaster2)", roof: "var(--c-roof2)", seed: 14, bays: 3, door: 0, shutter: "var(--c-shutter)", sign: true })}
    ${timberHouse({ x: 430, base: 806, w: 134, wallH: 76, roofH: 44, fill: "var(--c-plaster)", roof: "var(--c-roof)", seed: 17, bays: 2, door: 1, shutter: "var(--c-shutter)" })}
    ${timberHouse({ x: 760, base: 806, w: 164, wallH: 88, roofH: 54, fill: "var(--c-plaster)", roof: "var(--c-roof2)", seed: 2, bays: 3, door: 1, shutter: "var(--c-shutter)", sign: true })}
    ${timberHouse({ x: 1068, base: 806, w: 170, wallH: 104, roofH: 60, fill: "var(--c-plaster2)", roof: "var(--c-roof)", seed: 5, bays: 3, awning: true, shutter: "var(--c-shutter2)" })}
    ${timberHouse({ x: 1252, base: 806, w: 132, wallH: 72, roofH: 44, fill: "var(--c-plaster)", roof: "var(--c-roof2)", seed: 8, bays: 2, door: 1, shutter: "var(--c-shutter)" })}
    ${timberHouse({ x: 1566, base: 806, w: 140, wallH: 88, roofH: 50, fill: "var(--c-plaster2)", roof: "var(--c-roof2)", seed: 21, bays: 3, door: 0, shutter: "var(--c-shutter2)" })}
    ${roundTree(1418, 772, 0.78)}
  </g>
  <g id="l-city-near"></g>
  <g id="l-city-front">
    <defs>
      <linearGradient id="lemans-street" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--c-ground)"/><stop offset="1" stop-color="var(--c-ground2)"/></linearGradient>
      <linearGradient id="lemans-tram" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--c-tram3)"/><stop offset="1" stop-color="var(--c-plaster2)"/></linearGradient>
    </defs>
    <rect x="-40" y="802" width="1680" height="104" fill="url(#lemans-street)"/>
    <rect x="-40" y="802" width="1680" height="12" fill="var(--c-rampart)" opacity=".55"/>
    <path d="M-40 814 H1640" stroke="var(--c-rampart2)" stroke-width="2.4" opacity=".7"/>
    <path d="M-40 808 H1640" stroke="var(--c-light)" stroke-width="2.4" opacity=".35"/>
    <g>${cobbles}</g>
    <g>${sleepers}</g>
    <g fill="none" stroke="var(--c-timber)" stroke-width="2.4" opacity=".55"><path d="M-40 866 H1640 M-40 876 H1640"/></g>
    <g>${planterFlowers}</g>
    <g>${bollards}</g>
    ${puddles([[770, 858, 42, 7], [1006, 876, 58, 9], [1180, 848, 34, 6], [900, 890, 48, 8], [300, 872, 40, 7]])}
    <g transform="translate(1010 862)">
      <ellipse cx="0" cy="10" rx="138" ry="7" fill="var(--c-dark)" opacity=".28"/>
      <path d="M-132 -10 H132 V0 H-132 Z" fill="var(--c-dark)" opacity=".7"/>
      <rect x="-88" y="4" width="40" height="8" rx="3" fill="var(--c-dark)"/><rect x="48" y="4" width="40" height="8" rx="3" fill="var(--c-dark)"/>
      <rect x="-130" y="-52" width="260" height="50" rx="12" fill="url(#lemans-tram)"/>
      <rect x="-130" y="-52" width="260" height="7" rx="3.5" fill="var(--c-light)" opacity=".75"/>
      <path d="M-130 -14 H130 V-2 H-130 Z" fill="var(--c-tram)"/>
      <path d="M-130 -17 H130 V-12 H-130 Z" fill="var(--c-tram2)"/>
      <rect x="-126" y="-45" width="252" height="23" rx="5" fill="var(--c-dark)" opacity=".82"/>
      <g>${tramWindows}</g>
      <g>${tramDoors}</g>
      <rect x="86" y="-48" width="36" height="11" rx="2.5" fill="var(--c-dark)"/>
      <rect class="win-lit" x="89" y="-45.5" width="30" height="6" rx="1.5"/>
      <rect x="-46" y="-63" width="92" height="12" rx="4" fill="var(--c-rampart2)"/>
      <rect x="-20" y="-70" width="40" height="8" rx="3" fill="var(--c-rampart2)" opacity=".85"/>
      <path d="M-16 -70 L0 -90 L16 -70 M0 -90 V-96" fill="none" stroke="var(--c-dark)" stroke-width="3" stroke-linecap="round"/>
      <path d="M-12 -96 H12" stroke="var(--c-dark)" stroke-width="3" stroke-linecap="round"/>
      <circle class="lamp" cx="122" cy="-20" r="4.6"/><circle class="lamp" cx="122" cy="-20" r="4.6" fill="none" stroke="var(--c-light)" stroke-width="1.6"/>
      <circle class="lamp-glow" cx="122" cy="-20" rx="20" ry="18"/>
      <rect x="-130" y="-32" width="6" height="10" rx="2" fill="var(--c-flower)"/><rect x="124" y="-32" width="6" height="10" rx="2" fill="var(--c-flower)"/>
    </g>
    ${mParasol(330, 844, 0.9)}
    ${mTable(320, 846, 0.84)}
    ${mTable(356, 848, 0.84)}
    ${person(392, 846, 0.9, "var(--c-roof2)")}
    ${mParasol(1318, 846, 0.88)}
    ${mTable(1306, 848, 0.84)}
    ${mTable(1342, 849, 0.84)}
    ${person(1378, 848, 0.86, "var(--c-tram)")}
    ${person(1290, 847, 0.74, "var(--c-roof2)")}
    ${person(856, 890, 0.98)}
    ${person(890, 892, 0.8, "var(--c-roof2)")}
    ${person(932, 890, 0.68, "var(--c-tram)")}
    ${lampPost(742, 846, 1.15, { side: 1 })}
    ${lampPost(1262, 842, 1.02, { side: -1 })}
    ${roundTree(1534, 880, 1.05)}
    <g transform="translate(1436 858)">
      <ellipse cx="0" cy="14" rx="34" ry="4" fill="var(--c-dark)" opacity=".2"/>
      <circle cx="-20" cy="0" r="13" fill="none" stroke="var(--c-timber)" stroke-width="3.4"/><circle cx="20" cy="0" r="13" fill="none" stroke="var(--c-timber)" stroke-width="3.4"/>
      <circle cx="-20" cy="0" r="3" fill="var(--c-stone2)"/><circle cx="20" cy="0" r="3" fill="var(--c-stone2)"/>
      <path d="M-20 0 L-6 -19 H12 L20 0 M-6 -19 L-14 -6 M12 -19 L17 -24 H23 M8 -24 H15" fill="none" stroke="var(--c-dark)" stroke-width="3" stroke-linecap="round"/>
      <circle cx="2" cy="-1" r="5" fill="none" stroke="var(--c-dark)" stroke-width="2.4"/>
    </g>
    <g transform="translate(1178 878)">
      <ellipse cx="0" cy="0" rx="11" ry="7" fill="var(--c-dark)"/>
      <circle cx="9" cy="-8" r="6" fill="var(--c-dark)"/>
      <path d="M5 -13 l-2 -6 l6 5 Z M12 -13 l4 -5 l-1 7 Z" fill="var(--c-dark)"/>
      <path d="M-10 -2 q -10 -3 -8 -13" fill="none" stroke="var(--c-dark)" stroke-width="3" stroke-linecap="round"/>
      <circle cx="11" cy="-9" r="1.1" fill="var(--c-accent2)"/>
    </g>
    <g fill="var(--c-dark)" opacity=".5"><ellipse cx="700" cy="826" rx="5" ry="3"/><circle cx="704" cy="822" r="2.2"/><ellipse cx="682" cy="830" rx="4.4" ry="2.8"/><circle cx="678" cy="827" r="2"/><ellipse cx="1348" cy="838" rx="5" ry="3"/><circle cx="1352" cy="834" r="2.2"/></g>
  </g>`;
}

function storkFlying(x, y, s, rot = 0, flip = 1) {
  return `<g transform="translate(${n(x)} ${n(y)}) rotate(${rot}) scale(${n(s * flip)} ${n(s)})"><path d="M-6 -3 Q-30 -34 -58 -44 Q-36 -22 -16 2 Z" fill="var(--c-light)" stroke="var(--c-dark)" stroke-width="1.2"/><path d="M-28 -22 Q-44 -36 -58 -44 Q-46 -28 -36 -18 Z" fill="var(--c-dark)"/><path d="M-2 -2 Q-14 16 -44 24 Q-22 6 -12 -4 Z" fill="var(--c-light)" stroke="var(--c-dark)" stroke-width="1.2"/><path d="M-22 6 Q-34 16 -44 24 Q-28 16 -18 8 Z" fill="var(--c-dark)"/><ellipse cx="0" cy="0" rx="17" ry="6.2" fill="var(--c-light)"/><path d="M12 -1 Q26 -5 36 -4" fill="none" stroke="var(--c-light)" stroke-width="5" stroke-linecap="round"/><circle cx="37" cy="-4" r="4.2" fill="var(--c-light)"/><path d="M40 -6 L56 -3 L40 -1 Z" fill="var(--c-accent2)"/><circle cx="38.6" cy="-5.4" r="1" fill="var(--c-dark)"/><path d="M-10 3 L-46 10 M-9 5 L-42 16" stroke="var(--c-accent2)" stroke-width="2.2" stroke-linecap="round"/></g>`;
}

function storkStanding(x, y, s, flip = 1) {
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${n(s * flip)} ${n(s)})"><path d="M-2 0 V-24 M4 0 V-24" stroke="var(--c-accent2)" stroke-width="2.2" stroke-linecap="round"/><ellipse cx="1" cy="-34" rx="11.5" ry="7.2" fill="var(--c-light)"/><path d="M7 -37 Q17 -40 17 -52" fill="none" stroke="var(--c-light)" stroke-width="4.6" stroke-linecap="round"/><circle cx="17" cy="-55" r="3.8" fill="var(--c-light)"/><path d="M20 -56 L31 -53 L20 -51 Z" fill="var(--c-accent2)"/><circle cx="18.4" cy="-56.4" r=".9" fill="var(--c-dark)"/><path d="M-4 -37 Q-15 -40 -19 -30 Q-11 -31 -3 -32 Z" fill="var(--c-dark)" opacity=".85"/></g>`;
}

function alsaceHouse(o) {
  const x = o.x;
  const base = o.base;
  const w = o.w;
  const wallH = o.wallH;
  const roofH = o.roofH;
  const top = base - wallH;
  const ridgeY = top - roofH;
  const random = rng(o.seed ?? 5);
  const bays = o.bays ?? Math.max(2, Math.round(w / 40));
  const shut = o.shutter ?? "var(--c-shutter)";
  const step = w / bays;
  const span = top - ridgeY;
  let out = `<rect x="${n(x)}" y="${n(top)}" width="${n(w)}" height="${n(wallH)}" fill="${o.fill}"/>`;
  out += `<rect x="${n(x)}" y="${n(top)}" width="${n(w)}" height="5" fill="var(--c-light)" opacity=".35"/>`;
  out += `<rect x="${n(x + w * 0.82)}" y="${n(top)}" width="${n(w * 0.18)}" height="${n(wallH)}" fill="var(--c-dark)" opacity=".1"/>`;
  out += `<path d="M${n(x - 9)} ${n(top + 1)} L${n(x + w / 2)} ${n(ridgeY)} L${n(x + w + 9)} ${n(top + 1)} Z" fill="${o.roof}"/>`;
  out += `<path d="M${n(x + w / 2)} ${n(ridgeY)} L${n(x + w + 9)} ${n(top + 1)} L${n(x + w * 0.53)} ${n(top + 1)} Z" fill="var(--c-dark)" opacity=".2"/>`;
  out += `<path d="M${n(x + w / 2 - 6)} ${n(ridgeY + span * 0.24)} H${n(x + w / 2 + 6)} M${n(x + w / 2 - 26)} ${n(ridgeY + span * 0.56)} H${n(x + w / 2 + 26)} M${n(x - 1)} ${n(top - 4)} H${n(x + w + 1)}" stroke="var(--c-dark)" stroke-width="1.4" opacity=".22" fill="none"/>`;
  for (let i = 0; i < 5; i += 1) {
    const ty = ridgeY + span * (0.1 + i * 0.16);
    const hw = (w / 2 + 6) * (1 - (0.1 + i * 0.16));
    for (let tx = -hw + 12; tx < hw - 8; tx += 19) out += `<path d="M${n(x + w / 2 + tx)} ${n(ty)} v${n(span * 0.13)}" stroke="var(--c-dark)" stroke-width="1.2" opacity=".14"/>`;
  }
  out += `<path d="M${n(x - 9)} ${n(top + 1)} L${n(x + w / 2)} ${n(ridgeY)} L${n(x + w + 9)} ${n(top + 1)}" fill="none" stroke="var(--c-timber)" stroke-width="5" stroke-linejoin="round"/>`;
  out += `<rect x="${n(x - 9)}" y="${n(top)}" width="${n(w + 18)}" height="7" rx="1.5" fill="var(--c-timber)"/>`;
  out += `<rect x="${n(x)}" y="${n(base - 7)}" width="${n(w)}" height="7" fill="var(--c-timber)"/>`;
  const gh = 48;
  const upperTop = top + 9;
  const upperBot = base - gh - 5;
  const levels = upperBot - upperTop >= 82 ? 2 : 1;
  const lh = (upperBot - upperTop) / levels;
  if (levels === 2) out += `<rect x="${n(x)}" y="${n(upperTop + lh - 4)}" width="${n(w)}" height="6" fill="var(--c-timber)"/>`;
  out += `<rect x="${n(x)}" y="${n(base - gh - 4)}" width="${n(w)}" height="6" fill="var(--c-timber)"/>`;
  for (let b = 0; b <= bays; b += 1) {
    const px = b === 0 ? x : b === bays ? x + w - 6 : x + b * step - 3;
    out += `<rect x="${n(px)}" y="${n(top)}" width="6" height="${n(wallH)}" fill="var(--c-timber)"/>`;
    if (b > 0 && b < bays) out += `<path d="M${n(px)} ${n(top + 4)} L${n(b % 2 === 0 ? px + step - 6 : px)} ${n(upperTop + lh - 8)} M${n(px + 6)} ${n(top + 4)} L${n(b % 2 === 0 ? px + step : px + 6)} ${n(upperTop + lh - 8)}" stroke="var(--c-timber)" stroke-width="3.6" opacity=".85" fill="none"/>`;
  }
  for (let l = 0; l < levels; l += 1) {
    for (let b = 0; b < bays; b += 1) {
      const ww = Math.min(17, step * 0.44);
      const wh = Math.min(26, lh - 14);
      const wx = x + b * step + (step - ww) / 2;
      const wy = upperTop + l * lh + (lh - wh) / 2;
      out += `<rect x="${n(wx - 3)}" y="${n(wy - 3)}" width="${n(ww + 6)}" height="${n(wh + 6)}" rx="1.5" fill="var(--c-timber)"/>`;
      out += `<rect class="win-glass" x="${n(wx)}" y="${n(wy)}" width="${n(ww)}" height="${n(wh)}"/>`;
      if (random() < (o.lit ?? 0.52)) out += `<rect class="win-lit" x="${n(wx)}" y="${n(wy)}" width="${n(ww)}" height="${n(wh)}"/>`;
      out += `<path d="M${n(wx + ww / 2)} ${n(wy)} v${n(wh)} M${n(wx)} ${n(wy + wh * 0.44)} h${n(ww)}" stroke="var(--c-timber)" stroke-width="2" opacity=".7" fill="none"/>`;
      if (o.shutters !== false) {
        const sw = Math.min(7, ww * 0.36);
        out += `<rect x="${n(wx - 3 - sw)}" y="${n(wy - 1)}" width="${n(sw)}" height="${n(wh + 2)}" rx="1" fill="${shut}"/><rect x="${n(wx + ww + 3)}" y="${n(wy - 1)}" width="${n(sw)}" height="${n(wh + 2)}" rx="1" fill="${shut}"/>`;
      }
      if (random() < 0.72) {
        out += `<rect x="${n(wx - 4)}" y="${n(wy + wh + 3)}" width="${n(ww + 8)}" height="5" rx="1.5" fill="var(--c-timber)"/>`;
        for (let f = 0; f < 4; f += 1) out += `<circle cx="${n(wx - 1 + f * ((ww + 2) / 3))}" cy="${n(wy + wh + 2)}" r="2.6" fill="${f % 2 === 0 ? "var(--c-flower)" : "var(--c-flower2)"}"/>`;
      }
    }
  }
  const gy = base - gh;
  if (o.shop) {
    const sx = x + 8;
    const sw = w - 16;
    out += `<rect x="${n(sx)}" y="${n(gy + 12)}" width="${n(sw)}" height="${n(gh - 18)}" rx="2" fill="var(--c-dark)" opacity=".78"/>`;
    out += `<rect class="win-glass" x="${n(sx + 2)}" y="${n(gy + 14)}" width="${n(sw - 4)}" height="${n(gh - 22)}" rx="1.5"/>`;
    out += `<rect class="win-lit" x="${n(sx + 2)}" y="${n(gy + 14)}" width="${n(sw - 4)}" height="${n(gh - 22)}" rx="1.5"/>`;
    out += `<path d="M${n(sx + sw * 0.34)} ${n(gy + 14)} v${n(gh - 22)} M${n(sx + sw * 0.67)} ${n(gy + 14)} v${n(gh - 22)}" stroke="var(--c-timber)" stroke-width="2.4" opacity=".8"/>`;
    const stripes = Math.max(5, Math.round(sw / 15));
    for (let i = 0; i < stripes; i += 1) out += `<path d="M${n(sx - 4 + (i * (sw + 8)) / stripes)} ${n(gy + 12)} L${n(sx - 2 + (i * (sw + 8)) / stripes + 3)} ${n(gy - 9)} H${n(sx - 2 + ((i + 1) * (sw + 8)) / stripes + 3)} L${n(sx - 4 + ((i + 1) * (sw + 8)) / stripes)} ${n(gy + 12)} Z" fill="${i % 2 === 0 ? o.awning ?? "var(--c-awning)" : "var(--c-light)"}"/>`;
    out += `<path d="M${n(sx - 4)} ${n(gy + 12)} H${n(sx + sw + 4)}" stroke="var(--c-dark)" stroke-width="2.4" opacity=".4"/>`;
  } else {
    const db = o.door ?? Math.floor(bays / 2);
    const dx = x + db * step + step * 0.2;
    const dw = step * 0.6;
    out += `<path d="M${n(dx)} ${n(base - 2)} V${n(gy + 22)} Q${n(dx + dw / 2)} ${n(gy + 8)} ${n(dx + dw)} ${n(gy + 22)} V${n(base - 2)} Z" fill="var(--c-timber)"/>`;
    out += `<path d="M${n(dx + 3)} ${n(base - 4)} V${n(gy + 26)} Q${n(dx + dw / 2)} ${n(gy + 17)} ${n(dx + dw - 3)} ${n(gy + 26)} V${n(base - 4)} Z" fill="var(--c-dark)" opacity=".74"/>`;
    out += `<path d="M${n(dx + dw / 2)} ${n(gy + 18)} V${n(base - 3)}" stroke="var(--c-timber)" stroke-width="2.2"/>`;
    out += `<circle cx="${n(dx + dw * 0.64)}" cy="${n(gy + gh * 0.62)}" r="2" fill="var(--c-gold)"/>`;
    out += `<rect x="${n(dx - 4)}" y="${n(base - 6)}" width="${n(dw + 8)}" height="6" rx="1.5" fill="var(--c-stone2)"/>`;
    for (let b = 0; b < bays; b += 1) {
      if (b === db) continue;
      const wx = x + b * step + step * 0.22;
      const ww = step * 0.56;
      out += `<rect x="${n(wx - 3)}" y="${n(gy + 12)}" width="${n(ww + 6)}" height="${n(gh - 20)}" fill="var(--c-timber)"/>`;
      out += `<rect class="win-glass" x="${n(wx)}" y="${n(gy + 15)}" width="${n(ww)}" height="${n(gh - 26)}"/>`;
      if (random() < 0.62) out += `<rect class="win-lit" x="${n(wx)}" y="${n(gy + 15)}" width="${n(ww)}" height="${n(gh - 26)}"/>`;
      out += `<path d="M${n(wx + ww / 2)} ${n(gy + 15)} v${n(gh - 26)} M${n(wx)} ${n(gy + 15 + (gh - 26) / 2)} h${n(ww)}" stroke="var(--c-timber)" stroke-width="2" opacity=".7" fill="none"/>`;
    }
  }
  if (o.dormer !== false) {
    const dx = x + w * (0.28 + random() * 0.4) - 11;
    const dy = top - roofH * 0.56;
    out += `<rect x="${n(dx)}" y="${n(dy)}" width="22" height="20" rx="1.5" fill="${o.fill}"/>`;
    out += `<path d="M${n(dx - 4)} ${n(dy + 1)} L${n(dx + 11)} ${n(dy - 12)} L${n(dx + 26)} ${n(dy + 1)} Z" fill="${o.roof}"/>`;
    out += `<rect x="${n(dx + 5)}" y="${n(dy + 5)}" width="12" height="12" fill="var(--c-timber)"/>`;
    out += `<rect class="win-glass" x="${n(dx + 7)}" y="${n(dy + 7)}" width="8" height="8"/>`;
    out += `<rect class="win-lit" x="${n(dx + 7)}" y="${n(dy + 7)}" width="8" height="8"/>`;
  }
  const cx = x + w * (0.6 + random() * 0.24);
  const cH = roofH * 0.62 + 14;
  const cy = top - roofH * 0.62 - 14;
  out += `<rect x="${n(cx)}" y="${n(cy)}" width="11" height="${n(cH)}" fill="var(--c-stone2)"/><rect x="${n(cx + 7)}" y="${n(cy)}" width="4" height="${n(cH)}" fill="var(--c-dark)" opacity=".22"/><rect x="${n(cx - 2)}" y="${n(cy - 4)}" width="15" height="5" fill="var(--c-dark)" opacity=".5"/>`;
  if (o.sign) {
    const sx = x + w - 22;
    const sy = gy + 8;
    out += `<path d="M${n(sx + 12)} ${n(sy + 12)} V${n(sy - 12)} H${n(sx - 6)}" fill="none" stroke="var(--c-dark)" stroke-width="2.6"/>`;
    out += `<rect x="${n(sx - 6)}" y="${n(sy - 12)}" width="17" height="17" rx="2" fill="var(--c-gold)"/>`;
    out += `<circle cx="${n(sx + 2.5)}" cy="${n(sy - 3.5)}" r="4.4" fill="none" stroke="var(--c-timber)" stroke-width="1.8"/>`;
    out += `<ellipse class="lamp-glow" cx="${n(sx + 2.5)}" cy="${n(sy - 1)}" rx="26" ry="20"/>`;
  }
  return out;
}

function strasbourgCathedral() {
  let out = "";
  const band = (x, y0, y1, w) => {
    let s = "";
    for (let y = y0; y < y1; y += 22) s += `<rect x="${x}" y="${y}" width="${w}" height="6" fill="var(--c-sand2)" opacity=".33"/>`;
    return s;
  };
  const lancet = (x, w, yTop, yBot) => `M${x} ${yBot} V${yTop + 14} Q${x + w / 2} ${yTop - 4} ${x + w} ${yTop + 14} V${yBot} Z`;
  out += `<rect x="808" y="394" width="64" height="332" fill="var(--c-sand)"/>`;
  out += `<rect x="808" y="394" width="13" height="332" fill="var(--c-sand3)" opacity=".4"/>`;
  out += `<rect x="859" y="394" width="13" height="332" fill="var(--c-sandDark)" opacity=".2"/>`;
  out += band(808, 412, 726, 64);
  out += `<rect x="802" y="386" width="76" height="10" rx="2" fill="var(--c-sand2)"/>`;
  for (let i = 0; i < 7; i += 1) out += `<rect x="${805 + i * 10.6}" y="380" width="6" height="7" fill="var(--c-sand2)"/>`;
  for (const px of [808, 826, 848, 864]) out += `<path d="M${px - 4} 386 L${px} 350 L${px + 4} 386 Z" fill="var(--c-sand2)"/>`;
  const rw = [lancet(824, 11, 438, 474), lancet(846, 11, 438, 474)];
  out += `<path d="${rw.join(" ")}" fill="var(--c-stained)" opacity=".9"/>`;
  out += `<path d="${rw.join(" ")}" fill="none" stroke="var(--c-sand2)" stroke-width="3"/>`;
  out += `<g class="lights-layer"><path d="${rw.join(" ")}" fill="#ffd98a"/></g>`;
  const rw2 = [lancet(824, 11, 498, 560), lancet(846, 11, 498, 560)];
  out += `<path d="${rw2.join(" ")}" fill="var(--c-stained)" opacity=".85"/>`;
  out += `<path d="${rw2.join(" ")}" fill="none" stroke="var(--c-sand2)" stroke-width="3"/>`;
  out += `<path d="M830 560 V448 M846 560 V448" stroke="var(--c-sand2)" stroke-width="2" opacity=".7"/>`;
  out += `<rect x="806" y="600" width="68" height="6" fill="var(--c-sand2)" opacity=".8"/>`;
  out += `<rect x="804" y="646" width="72" height="6" fill="var(--c-sand2)" opacity=".6"/>`;
  out += `<path d="${lancet(824, 12, 668, 722)} ${lancet(846, 12, 668, 722)}" fill="var(--c-sand2)" opacity=".65"/>`;
  out += `<rect x="800" y="716" width="80" height="12" fill="var(--c-sand2)"/>`;
  out += `<rect x="648" y="470" width="64" height="256" fill="var(--c-sand)"/>`;
  out += `<rect x="648" y="470" width="13" height="256" fill="var(--c-sand3)" opacity=".4"/>`;
  out += `<rect x="699" y="470" width="13" height="256" fill="var(--c-sandDark)" opacity=".2"/>`;
  out += band(648, 486, 726, 64);
  out += `<rect x="645" y="466" width="70" height="10" rx="2" fill="var(--c-sand2)"/>`;
  out += `<rect x="655" y="394" width="50" height="80" fill="var(--c-sand)"/>`;
  out += `<rect x="655" y="394" width="12" height="80" fill="var(--c-sand3)" opacity=".4"/>`;
  out += `<rect x="693" y="394" width="12" height="80" fill="var(--c-sandDark)" opacity=".2"/>`;
  out += band(655, 400, 470, 50);
  const lw = [lancet(663, 11, 408, 456), lancet(686, 11, 408, 456)];
  out += `<path d="${lw.join(" ")}" fill="var(--c-stained)" opacity=".9"/>`;
  out += `<path d="${lw.join(" ")}" fill="none" stroke="var(--c-sand2)" stroke-width="3"/>`;
  out += `<g class="lights-layer"><path d="${lw.join(" ")}" fill="#ffd98a"/></g>`;
  out += `<path d="M648 470 L680 492 L712 470 Z" fill="var(--c-dark)" opacity=".3"/>`;
  for (const px of [642, 706]) out += `<path d="M${px} 394 L${px + 6} 352 L${px + 12} 394 Z" fill="var(--c-sand2)"/><rect x="${px + 3}" y="392" width="6" height="10" fill="var(--c-sand2)"/>`;
  out += `<path d="M655 394 L680 158 L705 394 Z" fill="var(--c-sand)"/>`;
  out += `<path d="M655 394 L680 158 L680 394 Z" fill="var(--c-sand3)" opacity=".42"/>`;
  out += `<path d="M680 158 L705 394 L680 394 Z" fill="var(--c-sandDark)" opacity=".26"/>`;
  out += `<path d="M680 158 L705 394" fill="none" stroke="var(--c-sand2)" stroke-width="3"/>`;
  out += `<path d="M655 394 L680 158" fill="none" stroke="var(--c-light)" stroke-width="2" opacity=".5"/>`;
  for (let yy = 366; yy > 178; yy -= 28) {
    const t = (394 - yy) / 236;
    const hw = 25 * (1 - t);
    out += `<path d="M${n(680 - hw)} ${yy} H${n(680 + hw)}" stroke="var(--c-sand2)" stroke-width="2" opacity=".55"/>`;
  }
  for (let i = 1; i < 14; i += 1) {
    const t = i / 14;
    const yy = 394 - t * 228;
    const hw = 25 * (1 - t) + 3;
    out += `<circle cx="${n(680 - hw)}" cy="${n(yy)}" r="2.8" fill="var(--c-sand2)"/><circle cx="${n(680 + hw)}" cy="${n(yy)}" r="2.8" fill="var(--c-sand2)"/>`;
  }
  for (const [dy, dw] of [[330, 18], [274, 15], [220, 12], [186, 9]]) {
    out += `<rect x="${n(680 - dw / 2)}" y="${dy}" width="${dw}" height="${n(dw * 0.95)}" fill="var(--c-sand3)"/><path d="M${n(680 - dw / 2 - 3)} ${dy + 1} L680 ${dy - 10} L${n(680 + dw / 2 + 3)} ${dy + 1} Z" fill="var(--c-sand2)"/><rect class="win-glass" x="${n(680 - dw / 4)}" y="${dy + 4}" width="${n(dw / 2)}" height="${n(dw * 0.5)}"/><rect class="win-lit" x="${n(680 - dw / 4)}" y="${dy + 4}" width="${n(dw / 2)}" height="${n(dw * 0.5)}"/>`;
  }
  out += `<path d="M680 158 V132 M671 142 H689" stroke="var(--c-gold)" stroke-width="3" stroke-linecap="round"/><circle cx="680" cy="129" r="4.6" fill="var(--c-gold)"/>`;
  out += `<rect x="712" y="434" width="96" height="292" fill="var(--c-sand)"/>`;
  out += `<rect x="712" y="434" width="12" height="292" fill="var(--c-sandDark)" opacity=".16"/>`;
  out += band(712, 444, 726, 96);
  out += `<path d="M704 434 L760 386 L816 434 Z" fill="var(--c-sand)"/>`;
  out += `<path d="M760 386 L816 434 L760 434 Z" fill="var(--c-sandDark)" opacity=".2"/>`;
  out += `<path d="M712 432 L760 392 L808 432" fill="none" stroke="var(--c-sand2)" stroke-width="4"/>`;
  out += `<circle cx="760" cy="412" r="9" fill="var(--c-stained)"/><circle cx="760" cy="412" r="9" fill="none" stroke="var(--c-sand2)" stroke-width="3"/>`;
  out += `<path d="M760 386 V368 M752 376 H768" stroke="var(--c-gold)" stroke-width="2.6" stroke-linecap="round"/>`;
  out += `<rect x="706" y="430" width="108" height="7" rx="2" fill="var(--c-sand2)"/>`;
  for (const gx of [720, 740, 760, 780, 800]) out += `<path d="M${gx - 6} 430 V414 L${gx} 406 L${gx + 6} 414 V430 Z" fill="var(--c-sand2)" opacity=".8"/>`;
  out += `<circle cx="760" cy="552" r="43" fill="var(--c-sand2)"/>`;
  out += `<circle cx="760" cy="552" r="38" fill="var(--c-sand3)"/>`;
  out += `<circle cx="760" cy="552" r="33" fill="var(--c-stained)"/>`;
  out += `<g class="lights-layer"><circle cx="760" cy="552" r="33" fill="#ffd98a"/></g>`;
  let spokes = "";
  let petalRings = "";
  for (let i = 0; i < 12; i += 1) {
    const a = (i / 12) * Math.PI * 2;
    spokes += `M${n(760 + Math.cos(a) * 12)} ${n(552 + Math.sin(a) * 12)} L${n(760 + Math.cos(a) * 33)} ${n(552 + Math.sin(a) * 33)} `;
    petalRings += `<circle cx="${n(760 + Math.cos(a + 0.26) * 23)}" cy="${n(552 + Math.sin(a + 0.26) * 23)}" r="6.4"/>`;
  }
  out += `<g fill="none" stroke="var(--c-sand2)" stroke-width="2.2"><path d="${spokes}"/>${petalRings}<circle cx="760" cy="552" r="12"/><circle cx="760" cy="552" r="33"/></g>`;
  out += `<circle cx="760" cy="552" r="6" fill="var(--c-sand2)"/>`;
  out += `<rect x="712" y="600" width="96" height="6" fill="var(--c-sand2)" opacity=".8"/>`;
  let gallery = "";
  for (let i = 0; i < 11; i += 1) {
    const gx = 719 + i * 7.8;
    gallery += `M${n(gx)} 636 V620 Q${n(gx + 3.1)} 612 ${n(gx + 6.2)} 620 V636 Z `;
  }
  out += `<path d="${gallery}" fill="var(--c-sandDark)" opacity=".68"/>`;
  out += `<g class="lights-layer"><path d="${gallery}" fill="#ffd98a"/></g>`;
  out += `<rect x="714" y="636" width="92" height="5" fill="var(--c-sand2)"/>`;
  out += `<rect x="714" y="644" width="92" height="5" fill="var(--c-sand2)" opacity=".7"/>`;
  const portal = (cx0, w0, yTop, yBot) => {
    let p = "";
    for (let k = 0; k < 3; k += 1) {
      const off = k * 4;
      const w2 = w0 - off * 2;
      p += `<path d="M${n(cx0 - w2 / 2)} ${yBot} V${n(yTop + off + 16)} Q${n(cx0)} ${n(yTop + off - 8)} ${n(cx0 + w2 / 2)} ${n(yTop + off + 16)} V${yBot} Z" fill="${k === 2 ? "var(--c-sandDark)" : k === 1 ? "var(--c-sand2)" : "var(--c-sand3)"}"/>`;
    }
    return p;
  };
  out += portal(760, 46, 660, 726) + portal(726, 24, 676, 726) + portal(794, 24, 676, 726);
  out += `<rect x="742" y="690" width="36" height="36" fill="var(--c-sandDark)" opacity=".62"/>`;
  out += `<path d="M760 690 V726 M742 706 H778" stroke="var(--c-timber)" stroke-width="3" opacity=".85"/>`;
  out += `<circle cx="760" cy="672" r="8" fill="var(--c-gold)" opacity=".85"/><circle cx="760" cy="672" r="8" fill="none" stroke="var(--c-sand2)" stroke-width="2.4"/>`;
  out += `<path d="M733 680 V701 Q733 690 738 686 V701 Z M787 680 V701 Q787 690 782 686 V701 Z" fill="var(--c-sandDark)" opacity=".6"/>`;
  out += `<path d="M716 656 L733 640 L745 662 Z M804 656 L787 640 L775 662 Z" fill="var(--c-sand2)"/>`;
  return out;
}

function strasbourgArt() {
  const widths = [126, 110, 146, 120, 138, 112, 152, 124, 132, 108, 140, 118, 134];
  const fills = ["var(--c-plaster)", "var(--c-plaster2)", "var(--c-plaster3)", "var(--c-plaster4)", "var(--c-plaster)", "var(--c-plaster2)"];
  const roofs = ["var(--c-roof)", "var(--c-roof3)", "var(--c-roof2)", "var(--c-roof3)", "var(--c-roof2)", "var(--c-roof)"];
  const shutters = ["var(--c-shutter)", "var(--c-shutter2)", "var(--c-shutter3)", "var(--c-shutter)"];
  let houses = "";
  let hx = 344;
  let hi = 0;
  while (hx < 1650) {
    const w = widths[hi % widths.length];
    const wallH = 124 + ((hi * 29) % 5) * 9;
    const roofH = 42 + ((hi * 17) % 4) * 6;
    houses += alsaceHouse({ x: hx, base: 772, w, wallH, roofH, fill: fills[hi % fills.length], roof: roofs[hi % roofs.length], shutter: shutters[hi % shutters.length], seed: 40 + hi * 13, bays: Math.max(2, Math.round(w / 40)), shop: hi % 3 === 1, awning: hi % 2 === 0 ? "var(--c-awning)" : "var(--c-awning2)", door: hi % 3, sign: hi % 4 === 2, dormer: hi % 3 !== 2 });
    hx += w;
    hi += 1;
  }
  let pc = `<rect x="-30" y="706" width="382" height="24" fill="var(--c-stone)"/><rect x="-30" y="706" width="382" height="5" fill="var(--c-light)" opacity=".45"/><rect x="-30" y="726" width="382" height="8" fill="var(--c-stone2)" opacity=".7"/>`;
  for (const ax of [6, 118, 228]) pc += `<path d="M${ax} 806 V772 Q${ax + 30} 742 ${ax + 60} 772 V806 Z" fill="var(--c-water)" opacity=".72"/><path d="M${ax} 806 V772 Q${ax + 30} 742 ${ax + 60} 772 V806" fill="none" stroke="var(--c-stone2)" stroke-width="4" opacity=".8"/>`;
  for (const [tx, th, rf] of [[34, 150, 50], [144, 162, 56], [250, 148, 48]]) {
    const tw = 54;
    const tt = 806 - th;
    pc += `<rect x="${tx}" y="${tt}" width="${tw}" height="${th}" fill="var(--c-stone)"/><rect x="${tx}" y="${tt}" width="14" height="${th}" fill="var(--c-light)" opacity=".24"/><rect x="${tx + tw - 13}" y="${tt}" width="13" height="${th}" fill="var(--c-dark)" opacity=".16"/>`;
    for (let y = tt + 22; y < 806; y += 26) pc += `<rect x="${tx}" y="${y}" width="${tw}" height="4" fill="var(--c-stone2)" opacity=".45"/>`;
    for (let mx = tx - 4; mx < tx + tw + 1; mx += 15) pc += `<rect x="${mx}" y="${tt - 9}" width="9" height="9" fill="var(--c-stone2)"/>`;
    pc += `<path d="M${tx - 8} ${tt - 8} L${tx + tw / 2} ${tt - 8 - rf} L${tx + tw + 8} ${tt - 8} Z" fill="var(--c-roof)"/><path d="M${tx + tw / 2} ${tt - 8 - rf} L${tx + tw + 8} ${tt - 8} L${tx + tw / 2} ${tt - 8} Z" fill="var(--c-dark)" opacity=".2"/><path d="M${tx + tw / 2} ${tt - 8 - rf} V${tt - 22 - rf}" stroke="var(--c-stone2)" stroke-width="2.4"/><path d="M${tx + tw / 2} ${tt - 18 - rf} l14 4 l-14 4 Z" fill="var(--c-accent2)"/>`;
    pc += `<rect x="${tx + tw / 2 - 6}" y="${tt + 34}" width="12" height="22" rx="6" fill="var(--c-dark)" opacity=".62"/><rect class="win-glass" x="${tx + tw / 2 - 4.5}" y="${tt + 36}" width="9" height="18" rx="4.5"/><rect class="win-lit" x="${tx + tw / 2 - 4.5}" y="${tt + 36}" width="9" height="18" rx="4.5"/>`;
    pc += `<rect x="${tx + 18}" y="${tt + 96}" width="18" height="24" rx="9" fill="var(--c-dark)" opacity=".45"/>`;
  }
  const fr = rng(211);
  let farRoofs = "";
  let fx = -20;
  while (fx < 1640) {
    const w = 22 + fr() * 34;
    const h = 26 + fr() * 48;
    farRoofs += `<rect x="${n(fx)}" y="${n(700 - h)}" width="${n(w)}" height="${n(h)}" fill="var(--c-far2)" opacity=".85"/><path d="M${n(fx - 3)} ${n(700 - h)} L${n(fx + w / 2)} ${n(700 - h - 12 - fr() * 16)} L${n(fx + w + 3)} ${n(700 - h)} Z" fill="var(--c-roofFar)" opacity=".8"/>`;
    fx += w + 3;
  }
  const qr = rng(921);
  let pavers = "";
  for (let i = 0; i < 72; i += 1) {
    const py = 766 + qr() * 34;
    const px = 336 + qr() * 1300;
    const k = 0.7 + (py - 766) / 40;
    pavers += `<ellipse cx="${n(px)}" cy="${n(py)}" rx="${n((8 + qr() * 7) * k)}" ry="${n(1.6 + (py - 766) * 0.08)}"/>`;
  }
  let bollards = "";
  for (let bx = 372; bx < 1630; bx += 104) bollards += `<rect x="${bx}" y="792" width="7" height="14" rx="3" fill="var(--c-stone2)"/><rect x="${bx - 1}" y="789" width="9" height="4" rx="2" fill="var(--c-stone)"/>`;
  let planters = "";
  for (const [fx2, fy2] of [[544, 780], [1064, 780], [1464, 780]]) {
    planters += `<rect x="${fx2}" y="${fy2}" width="52" height="13" rx="3" fill="var(--c-stone2)"/><rect x="${fx2}" y="${fy2}" width="52" height="4" rx="2" fill="var(--c-stone)"/>`;
    for (let i = 0; i < 6; i += 1) planters += `<circle cx="${fx2 + 6 + i * 8}" cy="${fy2 - 2}" r="${3.4 + (i % 2)}" fill="${i % 2 === 0 ? "var(--c-flower)" : "var(--c-flower2)"}"/>`;
  }
  const parasol = (px, py, s) => `<g transform="translate(${px} ${py}) scale(${s})"><rect x="-1.5" y="-54" width="3" height="54" fill="var(--c-timber)"/><path d="M-40 -52 Q 0 -76 40 -52 Q 20 -46 0 -52 Q -20 -46 -40 -52 Z" fill="var(--c-awning)"/><path d="M-14 -54 Q 0 -76 14 -54 Q 0 -48 -14 -54 Z" fill="var(--c-light)"/><path d="M-40 -52 Q -20 -72 0 -68 Q 20 -72 40 -52" fill="none" stroke="var(--c-timber)" stroke-width="2.4"/><circle class="lamp" cx="0" cy="-45" r="3"/><ellipse class="lamp-glow" cx="0" cy="-46" rx="32" ry="22"/></g>`;
  const table = (tx, ty, s) => `<g transform="translate(${tx} ${ty}) scale(${s})"><ellipse cx="0" cy="1" rx="15" ry="3" fill="var(--c-dark)" opacity=".22"/><rect x="-2" y="-14" width="4" height="14" fill="var(--c-dark)"/><ellipse cx="0" cy="-15" rx="15" ry="4.4" fill="var(--c-light)"/><ellipse cx="0" cy="-16.4" rx="14" ry="3.8" fill="var(--c-awning)"/><rect x="-3" y="-23" width="6" height="7" rx="1.5" fill="var(--c-light)" opacity=".85"/><path d="M-22 -3 L-19 -11 H-10 L-7 -3 M-8 -12 V-2 M-19.5 -12 V-2 M-19 -11 H-10" stroke="var(--c-dark)" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M22 -3 L19 -11 H10 L7 -3 M8 -12 V-2 M19.5 -12 V-2 M19 -11 H10" stroke="var(--c-dark)" stroke-width="2" fill="none" stroke-linecap="round"/></g>`;
  const barge = (bx, by, s) => `<g transform="translate(${bx} ${by}) scale(${s})"><g class="city-bob" style="--bob-dur:6.8s"><ellipse cx="0" cy="16" rx="118" ry="8" fill="var(--c-water2)" opacity=".5"/><path d="M-116 -8 C-96 14 92 16 120 -6 L104 -20 H-104 Z" fill="var(--c-awning2)"/><path d="M-104 -18 C-80 0 78 2 106 -16" fill="none" stroke="var(--c-light)" stroke-width="2.4" opacity=".5"/><rect x="-92" y="-44" width="176" height="28" rx="4" fill="var(--c-plaster)"/><rect x="-92" y="-44" width="176" height="5" rx="2" fill="var(--c-light)" opacity=".6"/><g class="win-glass"><rect x="-84" y="-38" width="24" height="16" rx="2"/><rect x="-54" y="-38" width="24" height="16" rx="2"/><rect x="-24" y="-38" width="24" height="16" rx="2"/><rect x="6" y="-38" width="24" height="16" rx="2"/><rect x="36" y="-38" width="24" height="16" rx="2"/><rect x="62" y="-38" width="16" height="16" rx="2"/></g><g class="win-lit"><rect x="-84" y="-38" width="24" height="16" rx="2"/><rect x="-54" y="-38" width="24" height="16" rx="2"/><rect x="-24" y="-38" width="24" height="16" rx="2"/><rect x="6" y="-38" width="24" height="16" rx="2"/><rect x="36" y="-38" width="24" height="16" rx="2"/></g><rect x="-80" y="-58" width="152" height="15" rx="4" fill="var(--c-awning)"/><path d="M-80 -52 H72" stroke="var(--c-light)" stroke-width="2.4" opacity=".6"/><path d="M-70 -58 V-66 M-50 -58 V-66 M-30 -58 V-66 M-10 -58 V-66 M10 -58 V-66 M30 -58 V-66 M50 -58 V-66" stroke="var(--c-timber)" stroke-width="2"/><circle cx="-64" cy="-50" r="5" fill="var(--c-flower)"/><circle cx="-50" cy="-52" r="5" fill="var(--c-flower2)"/><circle cx="56" cy="-50" r="5" fill="var(--c-flower)"/><path d="M96 -24 V-64" stroke="var(--c-timber)" stroke-width="2.6"/><path d="M96 -64 l16 4 l-16 5 Z" fill="var(--c-flagr)"/><circle class="lamp" cx="94" cy="-42" r="3.4"/><circle class="lamp-glow" cx="94" cy="-42" rx="24" ry="22"/></g></g>`;
  return `
  <g id="l-city-back">
    ${hill([[-40, 590], [160, 548], [360, 520], [560, 540], [760, 566], [980, 534], [1220, 510], [1440, 528], [1640, 560]], 720, "var(--c-far)")}
    ${hill([[-40, 628], [220, 600], [460, 584], [700, 606], [960, 590], [1220, 570], [1460, 586], [1640, 602]], 740, "var(--c-far2)", { opacity: 0.75 })}
    <g>${farRoofs}</g>
    <rect x="-40" y="606" width="1680" height="140" fill="var(--c-far2)" opacity=".2"/>
  </g>
  <g id="l-city-far">
    <g transform="translate(-24 0)">${strasbourgCathedral()}</g>
    ${storkFlying(404, 262, 1.3)}
    ${storkFlying(892, 190, 1.05, -8, -1)}
    ${storkFlying(310, 340, 0.95, 6)}
    ${storkFlying(1120, 246, 0.92, -4)}
    ${storkFlying(532, 174, 0.84, -5, 1)}
    ${storkFlying(236, 192, 0.76, 4, -1)}
    ${storkFlying(1306, 306, 0.78, 5, -1)}
    <rect x="-40" y="690" width="1680" height="60" fill="var(--c-far2)" opacity=".35"/>
  </g>
  <g id="l-city-mid">
    <rect x="-40" y="730" width="384" height="78" fill="var(--c-water2)" opacity=".78"/>
    ${pc}
    ${houses}
    <g><rect x="1414" y="552" width="42" height="11" rx="5.5" fill="var(--c-timber)"/><path d="M1420 553 l10 -7 M1432 552 l8 -6 M1444 553 l8 -5" stroke="var(--c-timber)" stroke-width="2.4" stroke-linecap="round"/>${storkStanding(1426, 556, 0.8)}${storkStanding(1448, 556, 0.72, -1)}</g>
  </g>
  <g id="l-city-near">
    <rect x="330" y="742" width="1310" height="18" fill="var(--c-stone)"/>
    <rect x="330" y="742" width="1310" height="4" fill="var(--c-light)" opacity=".5"/>
    <rect x="330" y="760" width="1310" height="46" fill="var(--c-ground)"/>
    <rect x="330" y="760" width="1310" height="3" fill="var(--c-stone2)" opacity=".65"/>
    <rect x="330" y="801" width="1310" height="6" fill="var(--c-stone)"/>
    <rect x="330" y="801" width="1310" height="2" fill="var(--c-light)" opacity=".5"/>
    <rect x="318" y="742" width="14" height="66" fill="var(--c-stone2)"/>
    <rect x="318" y="742" width="4" height="66" fill="var(--c-light)" opacity=".3"/>
    <g fill="var(--c-ground2)" opacity=".55">${pavers}</g>
    <g>${bollards}</g>
    <g>${planters}</g>
    ${roundTree(398, 782, 0.78)}
    ${blossomTree(688, 784, 0.8)}
    ${roundTree(1186, 782, 0.72)}
    ${blossomTree(1596, 784, 0.78)}
    ${lampPost(470, 786, 0.94, { side: 1 })}
    ${lampPost(770, 786, 0.9, { side: -1 })}
    ${lampPost(1060, 786, 0.96, { side: 1 })}
    ${lampPost(1360, 786, 0.9, { side: -1 })}
    ${parasol(600, 792, 0.86)}
    ${table(588, 793, 0.8)}
    ${table(624, 794, 0.8)}
    ${person(566, 792, 0.86, "var(--c-awning)")}
    ${person(648, 793, 0.8, "var(--c-awning2)")}
    ${person(506, 794, 0.84, "var(--c-accent2)")}
    ${person(844, 793, 0.88)}
    ${person(874, 794, 0.72, "var(--c-awning)")}
    ${person(900, 792, 0.62, "var(--c-awning2)")}
    ${person(1118, 794, 0.82, "var(--c-shutter)")}
    ${person(1312, 793, 0.76)}
    ${person(1420, 794, 0.7, "var(--c-accent2)")}
    ${person(1536, 793, 0.8, "var(--c-awning)")}
  </g>
  <g id="l-city-front">
    <rect x="-40" y="806" width="1680" height="96" fill="var(--c-water)"/>
    <rect x="-40" y="806" width="1680" height="24" fill="var(--c-light)" opacity=".14"/>
    <rect x="-40" y="878" width="1680" height="24" fill="var(--c-water2)" opacity=".55"/>
    <path d="M-40 808 H1640" stroke="var(--c-light)" stroke-width="2.4" opacity=".45"/>
    <g fill="none" stroke="var(--c-water2)" stroke-width="2.4" opacity=".35">
      <path d="M-40 832 Q 200 827 420 833 T 900 832 T 1320 834 T 1640 830"/>
      <path d="M-40 870 Q 260 864 520 871 T 1040 870 T 1640 868"/>
      <path d="M-40 850 Q 160 846 320 851 T 700 850"/>
    </g>
    <g fill="none" stroke="var(--water-shine)" stroke-width="2.4" stroke-linecap="round" opacity=".5">
      <path class="water-shimmer" style="--delay:-1s" d="M880 826 H952"/>
      <path class="water-shimmer" style="--delay:-3.2s" d="M1010 862 H1090"/>
      <path class="water-shimmer" style="--delay:-2s" d="M1236 840 H1300"/>
      <path class="water-shimmer" style="--delay:-4.4s" d="M760 878 H830"/>
      <path class="water-shimmer" style="--delay:-1.7s" d="M1408 862 H1486"/>
      <path class="water-shimmer" style="--delay:-5s" d="M120 838 H196"/>
      <path class="water-shimmer" style="--delay:-2.8s" d="M280 874 H356"/>
      <path class="water-shimmer" style="--delay:-3.8s" d="M470 842 H540"/>
      <path class="water-shimmer" style="--delay:-2.4s" d="M1500 828 H1572"/>
    </g>
    <g class="lights-layer">
      <rect x="496" y="808" width="4" height="46" rx="2" fill="var(--window-glow)" opacity=".34"/>
      <rect x="742" y="808" width="4" height="42" rx="2" fill="var(--window-glow)" opacity=".3"/>
      <rect x="1086" y="808" width="4" height="50" rx="2" fill="var(--window-glow)" opacity=".34"/>
      <rect x="1334" y="808" width="4" height="44" rx="2" fill="var(--window-glow)" opacity=".3"/>
      <rect x="1012" y="808" width="6" height="40" rx="3" fill="var(--window-glow)" opacity=".26"/>
    </g>
    ${barge(1030, 858, 1)}
    <g fill="none" stroke="var(--c-light)" stroke-width="1.8" opacity=".4"><path d="M560 872 q 7 4 14 0 M578 868 q 6 3 12 0"/></g>
    <g transform="translate(588 874)"><ellipse cx="0" cy="0" rx="9" ry="5" fill="var(--c-light)"/><circle cx="6" cy="-5" r="3.6" fill="var(--c-light)"/><path d="M9 -5 l5 1.6 l-5 1.8 Z" fill="var(--c-accent2)"/><circle cx="6.8" cy="-6" r=".8" fill="var(--c-dark)"/></g>
    <g transform="translate(562 880) scale(.78)"><ellipse cx="0" cy="0" rx="9" ry="5" fill="var(--c-light)"/><circle cx="-6" cy="-5" r="3.6" fill="var(--c-light)"/><path d="M-9 -5 l-5 1.6 l5 1.8 Z" fill="var(--c-accent2)"/><circle cx="-6.8" cy="-6" r=".8" fill="var(--c-dark)"/></g>
    <ellipse id="l-lake-reflection" cx="0" cy="850" rx="60" ry="92" fill="url(#l-glow-reflection)"/>
  </g>`;
}

function lyonBasilica() {
  let out = "";
  const arcade = (x, y, w, h, cnt, fill, opacity = 1) => {
    let s = "";
    const st = w / cnt;
    for (let i = 0; i < cnt; i += 1) {
      const aw = st * 0.64;
      const ax = x + i * st + (st - aw) / 2;
      s += `<path d="M${n(ax)} ${n(y + h)} V${n(y + aw / 2)} A${n(aw / 2)} ${n(aw / 2)} 0 0 1 ${n(ax + aw)} ${n(y + aw / 2)} V${n(y + h)} Z" fill="${fill}" opacity="${opacity}"/>`;
    }
    return s;
  };
  out += `<rect x="366" y="458" width="24" height="46" fill="var(--c-stone)"/><rect x="614" y="458" width="24" height="46" fill="var(--c-stone)"/>`;
  out += `<rect x="390" y="424" width="224" height="80" fill="var(--c-cream)"/>`;
  out += `<rect x="390" y="424" width="224" height="6" fill="var(--c-light)" opacity=".6"/>`;
  out += `<rect x="390" y="448" width="224" height="5" fill="var(--c-stone2)" opacity=".55"/>`;
  out += `<rect x="390" y="488" width="224" height="16" fill="var(--c-stone2)" opacity=".3"/>`;
  out += arcade(396, 428, 212, 14, 15, "var(--c-stone2)", 0.62);
  let winPaths = "";
  for (const [wx, wy, ww, wh] of [[416, 462, 16, 22], [446, 462, 16, 22], [524, 462, 16, 22], [554, 462, 16, 22], [582, 462, 12, 22]]) winPaths += `M${wx} ${wy + wh} V${wy + ww / 2} A${ww / 2} ${ww / 2} 0 0 1 ${wx + ww} ${wy + ww / 2} V${wy + wh} Z `;
  out += `<path d="${winPaths}" fill="var(--c-stained)" opacity=".9"/>`;
  out += `<path d="${winPaths}" fill="none" stroke="var(--c-stone2)" stroke-width="2.6"/>`;
  out += `<g class="lights-layer"><path d="${winPaths}" fill="#ffd98a"/></g>`;
  out += `<circle cx="502" cy="444" r="13" fill="var(--c-stained)"/><g class="lights-layer"><circle cx="502" cy="444" r="13" fill="#ffd98a"/></g><circle cx="502" cy="444" r="13" fill="none" stroke="var(--c-stone2)" stroke-width="3"/><circle cx="502" cy="444" r="4" fill="none" stroke="var(--c-stone2)" stroke-width="2"/>`;
  out += `<path d="M486 488 V474 Q502 462 518 474 V488 Z" fill="var(--c-stone2)"/><path d="M491 488 V477 Q502 468 513 477 V488 Z" fill="var(--c-timber)"/>`;
  for (const tx of [382, 598]) {
    out += `<rect x="${tx}" y="414" width="26" height="90" fill="var(--c-cream)"/><rect x="${tx}" y="414" width="7" height="90" fill="var(--c-light)" opacity=".55"/><rect x="${tx + 20}" y="414" width="6" height="90" fill="var(--c-dark)" opacity=".14"/>`;
    out += `<rect x="${tx - 2}" y="420" width="30" height="5" fill="var(--c-stone2)"/><rect x="${tx - 2}" y="474" width="30" height="5" fill="var(--c-stone2)"/>`;
    out += `<path d="M${tx + 7} 452 V436 Q${tx + 13} 426 ${tx + 19} 436 V452 Z" fill="var(--c-stained)"/><path d="M${tx + 7} 452 V436 Q${tx + 13} 426 ${tx + 19} 436 V452 Z" fill="none" stroke="var(--c-stone2)" stroke-width="2.4"/>`;
    out += `<g class="lights-layer"><path d="M${tx + 7} 452 V436 Q${tx + 13} 426 ${tx + 19} 436 V452 Z" fill="#ffd98a"/></g>`;
    out += `<path d="M${tx - 5} 414 L${tx + 13} 388 L${tx + 31} 414 Z" fill="var(--c-dome)"/><path d="M${tx + 13} 388 L${tx + 31} 414 L${tx + 13} 414 Z" fill="var(--c-dark)" opacity=".18"/><path d="M${tx + 13} 388 V374" stroke="var(--c-gold)" stroke-width="2.4"/><circle cx="${tx + 13}" cy="371" r="3.4" fill="var(--c-gold)"/>`;
  }
  out += `<rect x="462" y="396" width="80" height="32" fill="var(--c-cream)"/>`;
  out += arcade(468, 402, 68, 14, 8, "var(--c-dark)", 0.55);
  out += `<g class="lights-layer">${arcade(468, 402, 68, 14, 8, "#ffd98a", 1)}</g>`;
  out += `<rect x="458" y="390" width="88" height="7" rx="2" fill="var(--c-stone2)"/>`;
  out += `<path d="M458 390 C 460 364 484 350 502 348 C 520 350 544 364 546 390 Z" fill="var(--c-dome)"/>`;
  out += `<path d="M502 348 C 484 350 460 364 458 390 L476 390 C 478 370 490 358 502 350 Z" fill="var(--c-light)" opacity=".22"/>`;
  out += `<path d="M502 348 C 520 350 544 364 546 390 L528 390 C 526 370 514 358 502 350 Z" fill="var(--c-dark)" opacity=".18"/>`;
  out += `<path d="M502 348 V390 M480 356 Q486 372 484 390 M524 356 Q518 372 520 390" stroke="var(--c-stone2)" stroke-width="2" opacity=".5" fill="none"/>`;
  out += `<rect x="496" y="336" width="12" height="14" fill="var(--c-cream)"/><path d="M494 337 L502 324 L510 337 Z" fill="var(--c-dome)"/><path d="M502 324 V312" stroke="var(--c-gold)" stroke-width="2.2"/><circle cx="502" cy="309" r="3" fill="var(--c-gold)"/>`;
  out += `<rect x="634" y="384" width="34" height="122" fill="var(--c-cream)"/><rect x="634" y="384" width="9" height="122" fill="var(--c-light)" opacity=".5"/><rect x="660" y="384" width="8" height="122" fill="var(--c-dark)" opacity=".14"/>`;
  for (let y = 408; y < 504; y += 20) out += `<rect x="634" y="${y}" width="34" height="4" fill="var(--c-stone2)" opacity=".5"/>`;
  const bel = "M642 424 V404 Q651 394 660 404 V424 Z";
  out += `<path d="${bel}" fill="var(--c-dark)" opacity=".75"/><path d="${bel}" fill="none" stroke="var(--c-stone2)" stroke-width="2.6"/><g class="lights-layer"><path d="${bel}" fill="#ffd98a"/></g>`;
  out += `<path d="M651 420 V408" stroke="var(--c-gold)" stroke-width="4"/><circle cx="651" cy="427" r="4.6" fill="var(--c-gold)"/>`;
  out += `<rect x="630" y="380" width="42" height="6" rx="2" fill="var(--c-stone2)"/><path d="M632 380 L651 350 L670 380 Z" fill="var(--c-dome)"/><path d="M651 350 V338" stroke="var(--c-gold)" stroke-width="2.4"/>`;
  out += `<path d="M651 322 C 645 329 643 338 651 344 C 656 338 657 329 651 322 Z" fill="var(--c-gold)"/><path d="M654 327 L663 320 L661 329 Z" fill="var(--c-gold)"/><circle cx="651" cy="318" r="3.6" fill="var(--c-gold)"/>`;
  out += `<g stroke="var(--c-metal)" fill="none" stroke-linecap="round"><path d="M706 520 L712 286 M726 520 L720 286" stroke-width="4"/><path d="M700 520 L710 286 M732 520 L722 286" stroke-width="1.8" opacity=".6"/><path d="M706 520 L720 286 M726 520 L712 286 M700 520 L722 286 M732 520 L710 286" stroke-width="1.2" opacity=".5"/><path d="M704 452 H728 M706 400 H726 M708 352 H724 M710 312 H722" stroke-width="2.2" opacity=".8"/></g>`;
  out += `<rect x="709" y="396" width="16" height="6" rx="2" fill="var(--c-metal)"/><rect x="711" y="354" width="12" height="5" rx="2" fill="var(--c-metal)"/><rect x="712" y="314" width="10" height="5" rx="2" fill="var(--c-metal)"/><rect x="713" y="286" width="8" height="8" rx="2" fill="var(--c-metal)"/><path d="M717 286 V262" stroke="var(--c-metal)" stroke-width="2.2"/><circle class="lamp" cx="717" cy="260" r="3"/><circle class="lamp-glow" cx="717" cy="260" rx="20" ry="20"/>`;
  return out;
}

function lyonBridge() {
  let out = `<rect x="552" y="694" width="516" height="28" fill="var(--c-stone)"/><rect x="552" y="694" width="516" height="6" fill="var(--c-light)" opacity=".55"/><rect x="552" y="716" width="516" height="6" fill="var(--c-stone2)" opacity=".7"/>`;
  for (const [x1, x2] of [[596, 798], [834, 1022]]) {
    const apex = (x1 + x2) / 2;
    const open = `M${x1} 806 V760 Q${apex} 716 ${x2} 760 V806 Z`;
    out += `<path d="${open}" fill="var(--c-water2)" opacity=".86"/><path d="${open}" fill="none" stroke="var(--c-stone2)" stroke-width="7"/><path d="M${x1 + 8} 798 V764 Q${apex} 728 ${x2 - 8} 764" fill="none" stroke="var(--c-light)" stroke-width="2.4" opacity=".35"/>`;
  }
  out += `<rect x="794" y="720" width="40" height="86" fill="var(--c-stone)"/><rect x="794" y="720" width="10" height="86" fill="var(--c-light)" opacity=".35"/><path d="M794 806 L814 764 L834 806 Z" fill="var(--c-stone2)" opacity=".8"/><rect x="794" y="752" width="40" height="5" fill="var(--c-stone2)" opacity=".7"/><rect x="794" y="778" width="40" height="5" fill="var(--c-stone2)" opacity=".7"/>`;
  let bal = "";
  for (let bx = 562; bx < 1058; bx += 14) bal += `<rect x="${bx}" y="685" width="5" height="11" rx="1.5" fill="var(--c-stone)"/>`;
  out += `<g>${bal}</g><rect x="552" y="680" width="516" height="5" rx="2" fill="var(--c-light)" opacity=".75"/>`;
  const bridgeLamp = (lx, s) => `<g transform="translate(${lx} 692) scale(${s})"><rect x="-2.4" y="-58" width="4.8" height="58" fill="var(--c-dark)"/><path d="M0 -50 Q-14 -56 -20 -46 M0 -50 Q14 -56 20 -46" fill="none" stroke="var(--c-dark)" stroke-width="3" stroke-linecap="round"/><path d="M-20 -46 V-36 M20 -46 V-36" stroke="var(--c-dark)" stroke-width="2.4"/><circle class="lamp" cx="-20" cy="-34" r="6"/><circle class="lamp" cx="20" cy="-34" r="6"/><circle class="lamp-glow" cx="-20" cy="-34" rx="26" ry="24"/><circle class="lamp-glow" cx="20" cy="-34" rx="26" ry="24"/><rect x="-6" y="-4" width="12" height="8" rx="2" fill="var(--c-dark)"/></g>`;
  for (const lx of [600, 752, 876, 1014]) out += bridgeLamp(lx, 0.9);
  out += person(640, 690, 0.6) + person(704, 690, 0.54, "var(--c-roof2)") + person(770, 690, 0.6, "var(--c-awning2)") + person(946, 690, 0.56, "var(--c-roof2)") + person(992, 690, 0.6);
  out += `<g transform="translate(886 680)"><ellipse cx="0" cy="4" rx="72" ry="5" fill="var(--c-dark)" opacity=".3"/><rect x="-70" y="-40" width="140" height="40" rx="8" fill="var(--c-white)"/><rect x="-70" y="-40" width="140" height="6" rx="3" fill="var(--c-light)" opacity=".8"/><path d="M-70 -13 H70 V-5 H-70 Z" fill="var(--c-awning2)"/><path d="M-70 -17 H70" stroke="var(--c-roof2)" stroke-width="3"/><g class="win-glass"><rect x="-62" y="-33" width="20" height="16" rx="2"/><rect x="-38" y="-33" width="20" height="16" rx="2"/><rect x="-14" y="-33" width="20" height="16" rx="2"/><rect x="22" y="-33" width="20" height="16" rx="2"/><rect x="46" y="-33" width="20" height="16" rx="2"/></g><g class="win-lit"><rect x="-62" y="-33" width="20" height="16" rx="2"/><rect x="-38" y="-33" width="20" height="16" rx="2"/><rect x="-14" y="-33" width="20" height="16" rx="2"/><rect x="22" y="-33" width="20" height="16" rx="2"/><rect x="46" y="-33" width="20" height="16" rx="2"/></g><rect x="8" y="-36" width="10" height="32" rx="2" fill="var(--c-awning2)" opacity=".7"/><rect x="-14" y="-50" width="34" height="10" rx="3" fill="var(--c-cream)"/><path d="M-30 -40 L-8 -62 H10 L24 -40 M-8 -62 H10" fill="none" stroke="var(--c-dark)" stroke-width="2.4" stroke-linejoin="round"/><circle class="lamp" cx="64" cy="-8" r="4.4"/><circle class="lamp-glow" cx="64" cy="-8" rx="20" ry="18"/></g>`;
  return out;
}

function lyonClassic(o) {
  const x = o.x;
  const base = o.base;
  const w = o.w;
  const wallH = o.wallH;
  const top = base - wallH;
  const roofH = o.roofH ?? 24;
  const gh = o.gh ?? 42;
  const seed = o.seed ?? 9;
  const cols = o.cols ?? Math.max(2, Math.floor(w / 22));
  const rows = o.rows ?? Math.max(2, Math.floor((wallH - gh - 26) / 28));
  const random = rng(seed);
  let out = `<rect x="${n(x)}" y="${n(top)}" width="${n(w)}" height="${n(wallH)}" fill="${o.fill}"/>`;
  out += `<rect x="${n(x)}" y="${n(top)}" width="${n(w)}" height="5" fill="var(--c-light)" opacity=".45"/>`;
  out += `<rect x="${n(x + w * 0.84)}" y="${n(top)}" width="${n(w * 0.16)}" height="${n(wallH)}" fill="var(--c-dark)" opacity=".12"/>`;
  out += `<rect x="${n(x - 3)}" y="${n(top + 12)}" width="${n(w + 6)}" height="4" fill="var(--c-stone2)" opacity=".6"/>`;
  out += facade(x + 6, top + 22, w - 12, wallH - gh - 28, { cols, rows, mx: 3, my: 3, gx: Math.max(9, w / cols - 14), gy: 10, lit: o.lit ?? 0.48, seed });
  const areaH = wallH - gh - 28;
  const rowH = (areaH - 3) / rows;
  for (let r = 0; r < rows; r += 1) {
    if (rows >= 3 && (r === 0 || r === rows - 1 || r === Math.floor(rows / 2))) {
      const by = top + 22 + rowH * (r + 1);
      out += `<rect x="${n(x + 2)}" y="${n(by)}" width="${n(w - 4)}" height="4" fill="var(--c-light)" opacity=".85"/>`;
      let bars = "";
      for (let bx = x + 5; bx < x + w - 4; bx += 5) bars += `M${n(bx)} ${n(by - 8)} v8 `;
      out += `<path d="${bars}" stroke="var(--c-dark)" stroke-width="1.3" opacity=".6" fill="none"/><path d="M${n(x + 3)} ${n(by - 8)} H${n(x + w - 3)}" stroke="var(--c-dark)" stroke-width="1.8" opacity=".7"/>`;
    }
  }
  if (o.mansard) {
    out += `<path d="M${n(x - 4)} ${n(top + 1)} L${n(x + 6)} ${n(top - roofH)} H${n(x + w - 6)} L${n(x + w + 4)} ${n(top + 1)} Z" fill="${o.roof}"/><path d="M${n(x + 6)} ${n(top - roofH)} H${n(x + w - 6)} L${n(x + w + 4)} ${n(top + 1)} H${n(x + w * 0.5)} Z" fill="var(--c-dark)" opacity=".14"/><path d="M${n(x - 4)} ${n(top + 1)} L${n(x + 6)} ${n(top - roofH)} H${n(x + w - 6)} L${n(x + w + 4)} ${n(top + 1)}" fill="none" stroke="var(--c-light)" stroke-width="2" opacity=".3"/>`;
    const dn = Math.max(2, Math.floor(w / 34));
    for (let d = 0; d < dn; d += 1) {
      const dx = x + 14 + (d * (w - 44)) / Math.max(1, dn - 1);
      const dy = top - roofH + 7;
      out += `<rect x="${n(dx)}" y="${n(dy)}" width="16" height="${n(roofH - 8)}" rx="2" fill="${o.roof}"/><path d="M${n(dx - 2)} ${n(dy + 1)} Q${n(dx + 8)} ${n(dy - 9)} ${n(dx + 18)} ${n(dy + 1)} Z" fill="var(--c-light)" opacity=".55"/><rect class="win-glass" x="${n(dx + 3)}" y="${n(dy + 4)}" width="10" height="${n(Math.max(6, roofH - 15))}" rx="1.5"/><rect class="win-lit" x="${n(dx + 3)}" y="${n(dy + 4)}" width="10" height="${n(Math.max(6, roofH - 15))}" rx="1.5"/>`;
    }
  } else {
    out += `<path d="M${n(x - 5)} ${n(top + 1)} L${n(x + w / 2)} ${n(top - roofH)} L${n(x + w + 5)} ${n(top + 1)} Z" fill="${o.roof}"/><path d="M${n(x + w / 2)} ${n(top - roofH)} L${n(x + w + 5)} ${n(top + 1)} L${n(x + w * 0.5)} ${n(top + 1)} Z" fill="var(--c-dark)" opacity=".16"/>`;
  }
  for (let c = 0; c < 2; c += 1) {
    const cx = x + w * (0.18 + c * 0.56 + random() * 0.1);
    const cy = top - roofH * 0.86 - 8;
    out += `<rect x="${n(cx)}" y="${n(cy)}" width="10" height="${n(roofH * 0.86 + 16)}" fill="var(--c-stone2)"/><rect x="${n(cx - 2)}" y="${n(cy - 4)}" width="14" height="5" fill="var(--c-dark)" opacity=".45"/><rect x="${n(cx + 1)}" y="${n(cy - 9)}" width="3" height="5" fill="var(--c-roof2)"/><rect x="${n(cx + 6)}" y="${n(cy - 9)}" width="3" height="5" fill="var(--c-roof2)"/>`;
  }
  const gy = base - gh;
  out += `<rect x="${n(x)}" y="${n(gy)}" width="${n(w)}" height="${n(gh)}" fill="var(--c-stone)" opacity=".9"/><rect x="${n(x)}" y="${n(gy)}" width="${n(w)}" height="4" fill="var(--c-light)" opacity=".5"/><rect x="${n(x)}" y="${n(gy)}" width="${n(w)}" height="5" fill="var(--c-dark)" opacity=".18"/>`;
  if (o.arcade) {
    const cnt = Math.max(2, Math.round(w / 36));
    const st = w / cnt;
    for (let i = 0; i < cnt; i += 1) {
      const aw = st * 0.62;
      const ax = x + i * st + (st - aw) / 2;
      const p = `M${n(ax)} ${n(base)} V${n(gy + aw / 2 + 4)} A${n(aw / 2)} ${n(aw / 2)} 0 0 1 ${n(ax + aw)} ${n(gy + aw / 2 + 4)} V${n(base)} Z`;
      out += `<path d="${p}" fill="var(--c-dark)" opacity=".72"/>`;
      if (i % 2 === seed % 2) out += `<path class="win-lit" d="${p}"/>`;
    }
  } else {
    const units = Math.max(2, Math.round(w / 44));
    const st = w / units;
    for (let i = 0; i < units; i += 1) {
      const ux = x + i * st + 4;
      const uw = st - 8;
      const kind = (i + seed) % 3;
      if (kind === 0 && o.shop !== false) {
        out += `<rect x="${n(ux)}" y="${n(gy + 10)}" width="${n(uw)}" height="${n(gh - 16)}" rx="1.5" fill="var(--c-dark)" opacity=".78"/><rect class="win-glass" x="${n(ux + 2)}" y="${n(gy + 12)}" width="${n(uw - 4)}" height="${n(gh - 22)}" rx="1"/><rect class="win-lit" x="${n(ux + 2)}" y="${n(gy + 12)}" width="${n(uw - 4)}" height="${n(gh - 22)}" rx="1"/>`;
        if (o.awning) out += `<path d="M${n(ux - 2)} ${n(gy + 11)} L${n(ux)} ${n(gy - 2)} H${n(ux + uw)} L${n(ux + uw + 2)} ${n(gy + 11)} Z" fill="${(i + seed) % 2 === 0 ? "var(--c-awning)" : "var(--c-awning2)"}"/>`;
      } else if (kind === 1) {
        out += `<path d="M${n(ux + uw * 0.2)} ${n(base)} V${n(gy + 16)} Q${n(ux + uw / 2)} ${n(gy + 5)} ${n(ux + uw * 0.8)} ${n(gy + 16)} V${n(base)} Z" fill="var(--c-timber)"/><path d="M${n(ux + uw * 0.26)} ${n(base - 2)} V${n(gy + 20)} Q${n(ux + uw / 2)} ${n(gy + 12)} ${n(ux + uw * 0.74)} ${n(gy + 20)} V${n(base - 2)} Z" fill="var(--c-dark)" opacity=".68"/>`;
      } else {
        out += `<rect x="${n(ux)}" y="${n(gy + 12)}" width="${n(uw)}" height="${n(gh - 20)}" rx="1.5" fill="var(--c-dark)" opacity=".72"/><rect class="win-glass" x="${n(ux + 2)}" y="${n(gy + 14)}" width="${n(uw - 4)}" height="${n(gh - 24)}" rx="1"/><rect class="win-lit" x="${n(ux + 2)}" y="${n(gy + 14)}" width="${n(uw - 4)}" height="${n(gh - 24)}" rx="1"/><path d="M${n(ux + uw / 2)} ${n(gy + 14)} v${n(gh - 24)}" stroke="var(--c-dark)" stroke-width="2" opacity=".7"/>`;
      }
    }
  }
  return out;
}

function vieuxLyonHouse(o) {
  const x = o.x;
  const base = o.base;
  const w = o.w;
  const wallH = o.wallH;
  const top = base - wallH;
  const roofH = o.roofH ?? 30;
  const random = rng(o.seed ?? 3);
  const floors = o.floors ?? 3;
  const fh = (wallH - 40) / floors;
  const cols = o.cols ?? Math.max(2, Math.floor(w / 26));
  let out = `<rect x="${n(x)}" y="${n(top)}" width="${n(w)}" height="${n(wallH)}" fill="${o.fill}"/>`;
  out += `<rect x="${n(x)}" y="${n(top)}" width="${n(w)}" height="5" fill="var(--c-light)" opacity=".4"/>`;
  out += `<rect x="${n(x + w * 0.84)}" y="${n(top)}" width="${n(w * 0.16)}" height="${n(wallH)}" fill="var(--c-dark)" opacity=".14"/>`;
  out += `<rect x="${n(x)}" y="${n(top + 8)}" width="${n(w)}" height="5" fill="var(--c-stone2)" opacity=".6"/>`;
  for (let b = 0; b < 7; b += 1) out += `<rect x="${n(b % 2 === 0 ? x : x + w - 9)}" y="${n(top + 13 + b * ((wallH - 18) / 7))}" width="9" height="${n((wallH - 18) / 7 - 2)}" fill="var(--c-stone2)" opacity=".45"/>`;
  let wins = "";
  let lit = "";
  for (let f = 0; f < floors; f += 1) {
    const wy = top + 18 + f * fh + fh * 0.16;
    const wh = fh * 0.62;
    for (let c = 0; c < cols; c += 1) {
      const slot = (w - 20) / cols;
      const ww = Math.min(20, slot - 8);
      const wx = x + 10 + c * slot + (slot - ww) / 2;
      const p = `M${n(wx)} ${n(wy + wh)} V${n(wy + ww / 2)} A${n(ww / 2)} ${n(ww / 2)} 0 0 1 ${n(wx + ww)} ${n(wy + ww / 2)} V${n(wy + wh)} Z`;
      out += `<path d="${p}" fill="var(--c-stone2)" opacity=".75"/>`;
      const wi = `M${n(wx + 2.5)} ${n(wy + wh - 1)} V${n(wy + ww / 2 + 1)} A${n(ww / 2 - 2.5)} ${n(ww / 2 - 2.5)} 0 0 1 ${n(wx + ww - 2.5)} ${n(wy + ww / 2 + 1)} V${n(wy + wh - 1)} Z`;
      wins += `${wi} `;
      if (random() < 0.5) lit += `${wi} `;
      if (o.shutters !== false && ww >= 12) out += `<rect x="${n(wx - 5)}" y="${n(wy + 4)}" width="4" height="${n(wh - 4)}" fill="var(--c-shutter)"/><rect x="${n(wx + ww + 1)}" y="${n(wy + 4)}" width="4" height="${n(wh - 4)}" fill="var(--c-shutter)"/>`;
    }
    out += `<rect x="${n(x)}" y="${n(top + 18 + (f + 1) * fh - 5)}" width="${n(w)}" height="4" fill="var(--c-stone2)" opacity=".5"/>`;
  }
  out += `<path class="win-glass" d="${wins}"/><path class="win-lit" d="${lit}"/>`;
  out += `<path d="M${n(x - 10)} ${n(top + 1)} L${n(x + w / 2)} ${n(top - roofH)} L${n(x + w + 10)} ${n(top + 1)} Z" fill="${o.roof}"/><path d="M${n(x + w / 2)} ${n(top - roofH)} L${n(x + w + 10)} ${n(top + 1)} L${n(x + w * 0.52)} ${n(top + 1)} Z" fill="var(--c-dark)" opacity=".18"/><path d="M${n(x - 10)} ${n(top + 1)} L${n(x + w / 2)} ${n(top - roofH)} L${n(x + w + 10)} ${n(top + 1)}" fill="none" stroke="var(--c-dark)" stroke-width="3" opacity=".35"/><path d="M${n(x + w / 2 - 20)} ${n(top - roofH * 0.42)} H${n(x + w / 2 + 20)} M${n(x + w / 2 - 44)} ${n(top - roofH * 0.16)} H${n(x + w / 2 + 44)}" stroke="var(--c-dark)" stroke-width="1.4" opacity=".25"/>`;
  const dx = x + w * (0.3 + random() * 0.34);
  out += `<rect x="${n(dx)}" y="${n(top - roofH * 0.62)}" width="18" height="20" fill="${o.fill}"/><path d="M${n(dx - 3)} ${n(top - roofH * 0.62 + 1)} L${n(dx + 9)} ${n(top - roofH * 0.62 - 9)} L${n(dx + 21)} ${n(top - roofH * 0.62 + 1)} Z" fill="${o.roof}"/><rect class="win-glass" x="${n(dx + 5)}" y="${n(top - roofH * 0.62 + 5)}" width="8" height="10"/><rect class="win-lit" x="${n(dx + 5)}" y="${n(top - roofH * 0.62 + 5)}" width="8" height="10"/>`;
  const cx = x + w * (0.68 + random() * 0.16);
  const chH = roofH * 0.6 + 18;
  const chY = top - roofH * 0.6 - 18;
  out += `<rect x="${n(cx)}" y="${n(chY)}" width="12" height="${n(chH)}" fill="var(--c-stone2)"/><rect x="${n(cx - 2)}" y="${n(chY - 4)}" width="16" height="5" fill="var(--c-dark)" opacity=".5"/><rect x="${n(cx + 2)}" y="${n(chY - 9)}" width="3.4" height="5" fill="var(--c-roof2)"/><rect x="${n(cx + 7)}" y="${n(chY - 9)}" width="3.4" height="5" fill="var(--c-roof2)"/>`;
  const gy = base - 40;
  out += `<rect x="${n(x)}" y="${n(gy)}" width="${n(w)}" height="40" fill="var(--c-stone)" opacity=".92"/><rect x="${n(x)}" y="${n(gy)}" width="${n(w)}" height="4" fill="var(--c-light)" opacity=".5"/><rect x="${n(x)}" y="${n(gy)}" width="${n(w)}" height="4" fill="var(--c-dark)" opacity=".18"/>`;
  if (o.shop) {
    const sx = x + 8;
    const sw = w - 16;
    out += `<rect x="${n(sx)}" y="${n(gy + 12)}" width="${n(sw)}" height="22" rx="2" fill="var(--c-dark)" opacity=".78"/><rect class="win-glass" x="${n(sx + 2)}" y="${n(gy + 14)}" width="${n(sw - 4)}" height="18" rx="1"/><rect class="win-lit" x="${n(sx + 2)}" y="${n(gy + 14)}" width="${n(sw - 4)}" height="18" rx="1"/>`;
    const stripes = Math.max(5, Math.round(sw / 15));
    for (let i = 0; i < stripes; i += 1) out += `<path d="M${n(sx - 4 + (i * (sw + 8)) / stripes)} ${n(gy + 11)} L${n(sx - 2 + (i * (sw + 8)) / stripes + 3)} ${n(gy - 8)} H${n(sx - 2 + ((i + 1) * (sw + 8)) / stripes + 3)} L${n(sx - 4 + ((i + 1) * (sw + 8)) / stripes)} ${n(gy + 11)} Z" fill="${i % 2 === 0 ? "var(--c-awning)" : "var(--c-light)"}"/>`;
  } else {
    const cnt = Math.max(2, Math.round(w / 30));
    const st = w / cnt;
    for (let i = 0; i < cnt; i += 1) {
      const aw = st * 0.6;
      const ax = x + i * st + (st - aw) / 2;
      const p = `M${n(ax)} ${n(base)} V${n(gy + aw / 2 + 6)} A${n(aw / 2)} ${n(aw / 2)} 0 0 1 ${n(ax + aw)} ${n(gy + aw / 2 + 6)} V${n(base)} Z`;
      out += `<path d="${p}" fill="var(--c-dark)" opacity=".72"/>`;
      if (random() < 0.5) out += `<path class="win-lit" d="${p}"/>`;
    }
  }
  if (o.gallery) {
    const gy2 = top + 18 + fh * o.gallery - 6;
    out += `<rect x="${n(x - 4)}" y="${n(gy2)}" width="${n(w + 8)}" height="6" fill="var(--c-timber)"/>`;
    let posts = "";
    for (let px = x + 4; px < x + w - 4; px += 22) posts += `M${n(px)} ${n(gy2 + 5)} v${n(fh * 0.62)} `;
    out += `<path d="${posts}" stroke="var(--c-timber)" stroke-width="3.4" opacity=".85" fill="none"/><rect x="${n(x - 4)}" y="${n(gy2 + fh * 0.62 + 4)}" width="${n(w + 8)}" height="5" fill="var(--c-timber)"/>`;
  }
  if (o.turret) {
    const tx = o.turret === "left" ? x + 4 : x + w - 4;
    const tr = 15;
    const ty = top + wallH * 0.12;
    out += `<rect x="${n(tx - tr)}" y="${n(ty)}" width="${tr * 2}" height="${n(base - ty)}" fill="${o.fill}"/><rect x="${n(tx - tr)}" y="${n(ty)}" width="8" height="${n(base - ty)}" fill="var(--c-light)" opacity=".4"/><rect x="${n(tx + tr - 7)}" y="${n(ty)}" width="7" height="${n(base - ty)}" fill="var(--c-dark)" opacity=".18"/>`;
    out += `<path d="M${n(tx - tr - 6)} ${n(ty + 1)} L${n(tx)} ${n(ty - roofH - 14)} L${n(tx + tr + 6)} ${n(ty + 1)} Z" fill="var(--c-roof3)"/><path d="M${n(tx)} ${n(ty - roofH - 14)} V${n(ty - roofH - 28)}" stroke="var(--c-gold)" stroke-width="2.4"/><circle cx="${n(tx)}" cy="${n(ty - roofH - 30)}" r="3" fill="var(--c-gold)"/>`;
    const tp = `M${n(tx - 7)} ${n(ty + 34)} V${n(ty + 20)} Q${n(tx)} ${n(ty + 10)} ${n(tx + 7)} ${n(ty + 20)} V${n(ty + 34)} Z`;
    out += `<path d="${tp}" fill="var(--c-dark)" opacity=".7"/><path class="win-lit" d="${tp}"/><rect x="${n(tx - tr - 2)}" y="${n(ty + 42)}" width="${tr * 2 + 4}" height="4" fill="var(--c-stone2)"/>`;
  }
  return out;
}

function lyonPeniche(bx, by, s) {
  return `<g transform="translate(${bx} ${by}) scale(${s})"><g class="city-bob" style="--bob-dur:7.4s"><ellipse cx="0" cy="14" rx="122" ry="8" fill="var(--c-water2)" opacity=".5"/><path d="M-120 -6 C-100 14 96 16 124 -6 L108 -20 H-108 Z" fill="var(--c-slate)"/><path d="M-108 -18 C-84 0 82 2 110 -16" fill="none" stroke="var(--c-light)" stroke-width="2.4" opacity=".45"/><rect x="-98" y="-42" width="190" height="26" rx="3" fill="var(--c-cream)"/><rect x="-98" y="-42" width="190" height="5" rx="2" fill="var(--c-light)" opacity=".6"/><g class="win-glass"><rect x="-90" y="-37" width="24" height="15" rx="2"/><rect x="-60" y="-37" width="24" height="15" rx="2"/><rect x="-30" y="-37" width="24" height="15" rx="2"/><rect x="0" y="-37" width="24" height="15" rx="2"/><rect x="30" y="-37" width="24" height="15" rx="2"/><rect x="60" y="-37" width="24" height="15" rx="2"/></g><g class="win-lit"><rect x="-90" y="-37" width="24" height="15" rx="2"/><rect x="-60" y="-37" width="24" height="15" rx="2"/><rect x="-30" y="-37" width="24" height="15" rx="2"/><rect x="0" y="-37" width="24" height="15" rx="2"/><rect x="30" y="-37" width="24" height="15" rx="2"/></g><rect x="-86" y="-56" width="160" height="14" rx="4" fill="var(--c-awning)"/><path d="M-86 -50 H74" stroke="var(--c-light)" stroke-width="2.4" opacity=".6"/><path d="M-74 -56 V-64 M-52 -56 V-64 M-30 -56 V-64 M-8 -56 V-64 M14 -56 V-64 M36 -56 V-64 M58 -56 V-64" stroke="var(--c-timber)" stroke-width="2"/><circle cx="-72" cy="-48" r="4.4" fill="var(--c-flower)"/><circle cx="-58" cy="-49" r="4.4" fill="var(--c-flower2)"/><circle cx="54" cy="-48" r="4.4" fill="var(--c-flower)"/><circle class="lamp" cx="94" cy="-42" r="3.4"/><circle class="lamp-glow" cx="94" cy="-42" rx="24" ry="22"/><rect x="90" y="-64" width="12" height="18" rx="2" fill="var(--c-awning2)"/></g></g>`;
}

function lyonArt() {
  const leftSpecs = [[-18, 118, 170, 36, "var(--c-ochre)", "var(--c-roof)", 11, 3, 3, true, null, 1], [100, 110, 150, 32, "var(--c-rose)", "var(--c-roof2)", 14, 3, 3, false, "left", 0], [210, 104, 186, 40, "var(--c-peach)", "var(--c-roof3)", 17, 4, 3, true, null, 2], [314, 112, 160, 34, "var(--c-cream)", "var(--c-roof)", 21, 3, 3, false, null, 0]];
  let leftRow = "";
  for (const [x, w, wallH, roofH, fill, roof, seed, floors, cols, shop, turret, gallery] of leftSpecs) leftRow += vieuxLyonHouse({ x, base: 772, w, wallH, roofH, fill, roof, seed, floors, cols, shop, turret, gallery });
  const rightSpecs = [[1072, 112, 168, 26, "var(--c-cream)", 31, 4, 4, true, false], [1184, 118, 190, 28, "var(--c-stone)", 34, 4, 5, false, true], [1302, 108, 158, 24, "var(--c-peach)", 37, 4, 4, false, true], [1410, 120, 184, 28, "var(--c-cream)", 41, 5, 5, true, false], [1530, 118, 166, 26, "var(--c-rose)", 44, 4, 4, false, true]];
  let rightRow = "";
  for (const [x, w, wallH, roofH, fill, seed, cols, rows, arcade, awning] of rightSpecs) rightRow += lyonClassic({ x, base: 772, w, wallH, roofH, fill, roof: seed % 3 === 0 ? "var(--c-roof)" : "var(--c-slate)", seed, cols, rows, arcade, awning, shop: true, mansard: true, lit: 0.5 });
  let hillHouses = "";
  for (const [hx2, hb, hw2, hh2, hf, hr] of [[96, 648, 46, 42, "var(--c-cream)", "var(--c-roof)"], [148, 640, 40, 40, "var(--c-ochre)", "var(--c-roof2)"], [196, 630, 50, 44, "var(--c-rose)", "var(--c-roof)"], [250, 618, 42, 42, "var(--c-peach)", "var(--c-roof3)"], [294, 606, 46, 44, "var(--c-cream)", "var(--c-roof2)"]]) {
    const top = hb - hh2;
    hillHouses += `<rect x="${hx2}" y="${top}" width="${hw2}" height="${hh2}" fill="${hf}"/><rect x="${hx2}" y="${top}" width="${hw2}" height="3" fill="var(--c-light)" opacity=".4"/><path d="M${hx2 - 4} ${top + 1} L${hx2 + hw2 / 2} ${top - 16} L${hx2 + hw2 + 4} ${top + 1} Z" fill="${hr}"/><path d="M${hx2 + hw2 / 2} ${top - 16} L${hx2 + hw2 + 4} ${top + 1} L${hx2 + hw2 / 2} ${top + 1} Z" fill="var(--c-dark)" opacity=".18"/><rect class="win-glass" x="${hx2 + 8}" y="${top + 10}" width="8" height="11"/><rect class="win-lit" x="${hx2 + 8}" y="${top + 10}" width="8" height="11"/><rect class="win-glass" x="${hx2 + hw2 - 18}" y="${top + 10}" width="8" height="11"/><rect class="win-lit" x="${hx2 + hw2 - 18}" y="${top + 10}" width="8" height="11"/><rect x="${hx2 + hw2 * 0.3}" y="${top - 12}" width="7" height="12" fill="var(--c-stone2)"/>`;
  }
  let croix = "";
  const cr = rng(505);
  let cx0 = 1070;
  let ci = 0;
  while (cx0 < 1640) {
    const w = 74 + cr() * 26;
    const h = 72 + cr() * 26;
    const top = 610 - h;
    const fill = ["var(--c-cream)", "var(--c-ochre)", "var(--c-peach)", "var(--c-stone)"][ci % 4];
    croix += `<rect x="${n(cx0)}" y="${n(top)}" width="${n(w)}" height="${n(h)}" fill="${fill}"/><rect x="${n(cx0)}" y="${n(top)}" width="${n(w)}" height="4" fill="var(--c-light)" opacity=".4"/>`;
    croix += facade(cx0 + 4, top + 6, w - 8, h - 12, { cols: 3, rows: 4, mx: 3, my: 3, gx: 9, gy: 6, lit: 0.34, seed: 60 + ci });
    croix += `<path d="M${n(cx0 - 3)} ${n(top + 1)} L${n(cx0 + w / 2)} ${n(top - 13)} L${n(cx0 + w + 3)} ${n(top + 1)} Z" fill="var(--c-roof)"/><rect x="${n(cx0 + w * 0.3)}" y="${n(top - 18)}" width="7" height="12" fill="var(--c-stone2)"/>`;
    cx0 += w + 1;
    ci += 1;
  }
  let farOld = "";
  const fo = rng(313);
  let ox = -30;
  while (ox < 520) {
    const w = 26 + fo() * 26;
    const h = 26 + fo() * 40;
    const top = 640 - h;
    farOld += `<rect x="${n(ox)}" y="${n(top)}" width="${n(w)}" height="${n(h + 30)}" fill="var(--c-far2)" opacity=".9"/><path d="M${n(ox - 2)} ${n(top)} L${n(ox + w / 2)} ${n(top - 10 - fo() * 8)} L${n(ox + w + 2)} ${n(top)} Z" fill="var(--c-roof)" opacity=".55"/>`;
    ox += w + 2;
  }
  let stJean = `<g><rect x="428" y="640" width="122" height="132" fill="var(--c-stone)"/><rect x="428" y="640" width="122" height="6" fill="var(--c-light)" opacity=".5"/><rect x="428" y="640" width="30" height="132" fill="var(--c-light)" opacity=".2"/><rect x="430" y="574" width="38" height="198" fill="var(--c-stone)"/><rect x="430" y="574" width="10" height="198" fill="var(--c-light)" opacity=".4"/><rect x="510" y="574" width="38" height="198" fill="var(--c-stone)"/><rect x="510" y="574" width="10" height="198" fill="var(--c-light)" opacity=".4"/><rect x="426" y="568" width="46" height="9" fill="var(--c-stone2)"/><rect x="506" y="568" width="46" height="9" fill="var(--c-stone2)"/><path d="M430 574 l6 -20 l6 20 M446 574 l6 -20 l6 20 M496 574 l6 -20 l6 20 M512 574 l6 -20 l6 20 M528 574 l6 -20 l6 20" fill="var(--c-stone2)"/>`;
  stJean += `<path d="M468 640 V600 Q480 584 492 600 V640 Z M510 640 V600 Q522 584 534 600 V640 Z" fill="var(--c-dark)" opacity=".74"/><path class="win-lit" d="M468 640 V600 Q480 584 492 600 V640 Z M510 640 V600 Q522 584 534 600 V640 Z"/><path d="M474 640 V606 Q480 596 486 606 V640 Z M516 640 V606 Q522 596 528 606 V640 Z" fill="var(--c-stained)"/>`;
  stJean += `<path d="M462 612 L489 588 L516 612 Z" fill="var(--c-stone)"/><path d="M466 610 L489 592 L512 610" fill="none" stroke="var(--c-stone2)" stroke-width="2.4"/><circle cx="489" cy="652" r="15" fill="var(--c-stained)"/><circle cx="489" cy="652" r="15" fill="none" stroke="var(--c-stone2)" stroke-width="3.4"/><circle cx="489" cy="652" r="5" fill="none" stroke="var(--c-stone2)" stroke-width="2"/><g class="lights-layer"><circle cx="489" cy="652" r="15" fill="#ffd98a"/></g>`;
  stJean += `<path d="M471 772 V736 Q489 716 507 736 V772 Z" fill="var(--c-stone2)"/><path d="M476 772 V740 Q489 724 502 740 V772 Z" fill="var(--c-timber)"/><path d="M431 772 V748 Q438 738 445 748 V772 Z M533 772 V748 Q540 738 547 748 V772 Z" fill="var(--c-stone2)"/><rect x="424" y="640" width="8" height="132" fill="var(--c-stone2)"/><rect x="474" y="612" width="7" height="160" fill="var(--c-stone2)" opacity=".8"/><rect x="497" y="612" width="7" height="160" fill="var(--c-stone2)" opacity=".8"/><rect x="546" y="640" width="8" height="132" fill="var(--c-stone2)"/></g>`;
  const qr = rng(177);
  let pavers = "";
  for (let i = 0; i < 64; i += 1) {
    const side = qr() < 0.45;
    const px = side ? -30 + qr() * 590 : 1070 + qr() * 560;
    const py = 782 + qr() * 26;
    pavers += `<ellipse cx="${n(px)}" cy="${n(py)}" rx="${n(8 + qr() * 7)}" ry="${n(1.8 + (py - 782) * 0.08)}"/>`;
  }
  let bollards = "";
  for (let bx = 8; bx < 548; bx += 88) bollards += `<rect x="${bx}" y="800" width="7" height="13" rx="3" fill="var(--c-stone2)"/><rect x="${bx - 1}" y="797" width="9" height="4" rx="2" fill="var(--c-stone)"/>`;
  for (let bx = 1092; bx < 1630; bx += 88) bollards += `<rect x="${bx}" y="800" width="7" height="13" rx="3" fill="var(--c-stone2)"/><rect x="${bx - 1}" y="797" width="9" height="4" rx="2" fill="var(--c-stone)"/>`;
  const parasol = (px, py, s) => `<g transform="translate(${px} ${py}) scale(${s})"><rect x="-1.5" y="-52" width="3" height="52" fill="var(--c-timber)"/><path d="M-40 -50 Q 0 -74 40 -50 Q 20 -44 0 -50 Q -20 -44 -40 -50 Z" fill="var(--c-awning2)"/><path d="M-14 -52 Q 0 -74 14 -52 Q 0 -46 -14 -52 Z" fill="var(--c-light)"/><path d="M-40 -50 Q -20 -70 0 -66 Q 20 -70 40 -50" fill="none" stroke="var(--c-timber)" stroke-width="2.4"/><circle class="lamp" cx="0" cy="-43" r="3"/><ellipse class="lamp-glow" cx="0" cy="-44" rx="32" ry="22"/></g>`;
  const table = (tx, ty, s) => `<g transform="translate(${tx} ${ty}) scale(${s})"><ellipse cx="0" cy="1" rx="15" ry="3" fill="var(--c-dark)" opacity=".22"/><rect x="-2" y="-14" width="4" height="14" fill="var(--c-dark)"/><ellipse cx="0" cy="-15" rx="15" ry="4.4" fill="var(--c-light)"/><ellipse cx="0" cy="-16.4" rx="14" ry="3.8" fill="var(--c-awning)"/><rect x="-3" y="-23" width="6" height="7" rx="1.5" fill="var(--c-light)" opacity=".85"/><path d="M-22 -3 L-19 -11 H-10 L-7 -3 M-8 -12 V-2 M-19.5 -12 V-2 M-19 -11 H-10" stroke="var(--c-dark)" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M22 -3 L19 -11 H10 L7 -3 M8 -12 V-2 M19.5 -12 V-2 M19 -11 H10" stroke="var(--c-dark)" stroke-width="2" fill="none" stroke-linecap="round"/></g>`;
  return `
  <g id="l-city-back">
    <rect x="-40" y="520" width="1680" height="260" fill="var(--c-far2)" opacity=".22"/>
    ${hill([[-40, 650], [150, 622], [295, 580], [340, 548], [350, 524], [800, 520], [850, 556], [915, 632], [990, 674], [1130, 716]], 780, "var(--c-hill)")}
    <path d="M350 524 C 470 512 680 510 800 520 L 850 556 C 880 590 900 616 925 640 C 860 616 800 570 760 538 C 650 528 500 530 360 540 Z" fill="var(--c-hill2)" opacity=".5"/>
    <g fill="none" stroke="var(--c-hill2)" stroke-width="3" opacity=".5" stroke-linecap="round">
      <path d="M70 632 C 170 606 270 574 336 544"/>
      <path d="M104 622 C 190 598 268 570 322 548"/>
      <path d="M826 542 C 868 586 918 632 980 672"/>
      <path d="M854 552 C 896 592 940 630 1002 668"/>
      <path d="M420 548 C 500 560 600 560 700 548"/>
    </g>
    <g fill="var(--c-accent)" opacity=".35">
      <ellipse cx="150" cy="628" rx="46" ry="9"/><ellipse cx="268" cy="590" rx="34" ry="7"/><ellipse cx="900" cy="636" rx="40" ry="8"/><ellipse cx="1010" cy="686" rx="36" ry="7"/>
    </g>
    ${cypress(206, 640, 0.5)}
    ${cypress(298, 600, 0.44)}
    ${roundTree(120, 650, 0.4)}
    ${roundTree(308, 568, 0.34)}
    ${cypress(860, 590, 0.42)}
    ${roundTree(920, 644, 0.38)}
    ${cypress(1010, 690, 0.44)}
    ${roundTree(1090, 712, 0.32)}
    ${hill([[-40, 690], [200, 668], [420, 640], [660, 650], [860, 684], [1000, 712]], 780, "var(--c-hill2)", { opacity: 0.55 })}
    ${hill([[900, 706], [1040, 624], [1200, 572], [1400, 556], [1640, 570]], 780, "var(--c-hill2)", { opacity: 0.92 })}
    <g>${hillHouses}</g>
    ${skyline({ x: 760, end: 1180, base: 724, minW: 26, maxW: 50, minH: 24, maxH: 74, fills: ["var(--c-far)", "var(--c-far2)"], win: true, winX: 14, winY: 20, seed: 57 })}
    <g>${farOld}</g>
  </g>
  <g id="l-city-far">
    <g>
      <path d="M332 520 H808 L828 566 H318 Z" fill="var(--c-stone2)"/>
      <path d="M332 520 H808 L812 530 H330 Z" fill="var(--c-stone)"/>
      <path d="M334 538 H810 M330 550 H818 M324 560 H824" stroke="var(--c-hill2)" stroke-width="2" opacity=".38" fill="none"/>
      <path d="M354 566 V536 M472 566 V528 M640 566 V528 M790 566 V536" stroke="var(--c-stone)" stroke-width="8" opacity=".85" stroke-linecap="round"/>
      <path d="M348 566 V546 Q362 532 376 546 V566 Z M404 566 V546 Q418 532 432 546 V566 Z M508 566 V546 Q522 532 536 546 V566 Z M564 566 V546 Q578 532 592 546 V566 Z M612 566 V546 Q626 532 640 546 V566 Z M700 566 V546 Q714 532 728 546 V566 Z M756 566 V546 Q770 532 784 546 V566 Z" fill="var(--c-hill2)" opacity=".82"/>
      <path d="M440 566 V542 Q455 524 470 542 V566 Z M664 566 V542 Q679 524 694 542 V566 Z" fill="var(--c-stone)" opacity=".9"/>
      <path d="M552 566 V534 M546 566 V528 M558 566 V528" stroke="var(--c-timber)" stroke-width="2.2" opacity=".55" fill="none"/>
      <path d="M318 566 H828" stroke="var(--c-stone2)" stroke-width="6" opacity=".95"/>
      <path d="M318 564 H828" stroke="var(--c-light)" stroke-width="2" opacity=".45"/>
      <path d="M332 520 H808" stroke="var(--c-light)" stroke-width="2" opacity=".5"/>
    </g>
    <g transform="translate(560 545) scale(1.07) translate(-560 -545)">${lyonBasilica()}</g>
    <g>${croix}</g>
    <rect x="-40" y="700" width="1680" height="80" fill="var(--c-far2)" opacity=".3"/>
  </g>
  <g id="l-city-mid">
    <path d="M552 730 L1068 730 L1110 814 L510 814 Z" fill="var(--c-water)"/>
    <path d="M552 730 L1068 730 L1078 752 L542 752 Z" fill="var(--c-water2)" opacity=".32"/>
    <g fill="none" stroke="var(--water-shine)" stroke-width="2.2" stroke-linecap="round" opacity=".5">
      <path class="water-shimmer" style="--delay:-1s" d="M640 782 H710"/>
      <path class="water-shimmer" style="--delay:-3s" d="M840 760 H910"/>
      <path class="water-shimmer" style="--delay:-2s" d="M930 794 H1000"/>
      <path class="water-shimmer" style="--delay:-4s" d="M720 800 H790"/>
    </g>
    ${lyonBridge()}
    ${leftRow}
    ${stJean}
    ${rightRow}
  </g>
  <g id="l-city-near">
    <rect x="-40" y="772" width="602" height="42" fill="var(--c-ground)"/>
    <rect x="1062" y="772" width="578" height="42" fill="var(--c-ground)"/>
    <rect x="-40" y="772" width="602" height="8" fill="var(--c-stone)"/>
    <rect x="1062" y="772" width="578" height="8" fill="var(--c-stone)"/>
    <rect x="-40" y="772" width="602" height="3" fill="var(--c-light)" opacity=".5"/>
    <rect x="1062" y="772" width="578" height="3" fill="var(--c-light)" opacity=".5"/>
    <rect x="-40" y="806" width="602" height="8" fill="var(--c-stone2)"/>
    <rect x="1062" y="806" width="578" height="8" fill="var(--c-stone2)"/>
    <rect x="560" y="772" width="14" height="42" fill="var(--c-stone2)"/>
    <rect x="1050" y="772" width="14" height="42" fill="var(--c-stone2)"/>
    <g fill="var(--c-ground2)" opacity=".5">${pavers}</g>
    <g>${bollards}</g>
    ${blossomTree(256, 792, 0.76)}
    ${roundTree(404, 792, 0.84)}
    ${lampPost(190, 792, 0.94, { side: 1 })}
    ${lampPost(332, 792, 0.9, { side: -1 })}
    ${parasol(78, 798, 0.82)}
    ${table(66, 799, 0.78)}
    ${table(100, 799, 0.78)}
    ${person(40, 798, 0.84, "var(--c-awning)")}
    ${person(126, 798, 0.8, "var(--c-awning2)")}
    ${person(150, 797, 0.66, "var(--c-roof2)")}
    ${person(222, 798, 0.86)}
    ${person(292, 798, 0.72, "var(--c-ochre)")}
    ${person(362, 798, 0.64, "var(--c-awning2)")}
    ${person(452, 798, 0.8, "var(--c-rose)")}
    ${person(514, 798, 0.7)}
    ${roundTree(1148, 792, 0.8)}
    ${blossomTree(1352, 792, 0.82)}
    ${roundTree(1578, 792, 0.78)}
    ${lampPost(1250, 792, 0.94, { side: -1 })}
    ${lampPost(1478, 792, 0.92, { side: 1 })}
    ${parasol(1204, 798, 0.82)}
    ${table(1192, 799, 0.78)}
    ${table(1226, 799, 0.78)}
    ${person(1104, 798, 0.84, "var(--c-awning2)")}
    ${person(1166, 798, 0.8, "var(--c-awning)")}
    ${person(1282, 798, 0.86)}
    ${person(1320, 798, 0.68, "var(--c-roof2)")}
    ${person(1424, 798, 0.78, "var(--c-ochre)")}
    ${person(1528, 798, 0.74, "var(--c-awning)")}
    ${person(1606, 798, 0.82)}
  </g>
  <g id="l-city-front">
    <rect x="-40" y="814" width="1680" height="90" fill="var(--c-water)"/>
    <rect x="-40" y="814" width="1680" height="24" fill="var(--c-light)" opacity=".15"/>
    <rect x="-40" y="878" width="1680" height="26" fill="var(--c-water2)" opacity=".5"/>
    <path d="M-40 815 H1640" stroke="var(--c-light)" stroke-width="2.4" opacity=".45"/>
    <g fill="none" stroke="var(--c-water2)" stroke-width="2.4" opacity=".35">
      <path d="M-40 844 Q 220 839 460 845 T 980 844 T 1640 840"/>
      <path d="M-40 880 Q 300 874 600 881 T 1200 880 T 1640 878"/>
    </g>
    <g fill="none" stroke="var(--water-shine)" stroke-width="2.4" stroke-linecap="round" opacity=".5">
      <path class="water-shimmer" style="--delay:-1s" d="M880 828 H952"/>
      <path class="water-shimmer" style="--delay:-3.2s" d="M1010 862 H1090"/>
      <path class="water-shimmer" style="--delay:-2s" d="M1196 840 H1264"/>
      <path class="water-shimmer" style="--delay:-4.4s" d="M700 880 H770"/>
      <path class="water-shimmer" style="--delay:-1.7s" d="M1388 864 H1466"/>
      <path class="water-shimmer" style="--delay:-5s" d="M110 838 H186"/>
      <path class="water-shimmer" style="--delay:-2.8s" d="M240 874 H316"/>
      <path class="water-shimmer" style="--delay:-3.8s" d="M1500 828 H1572"/>
    </g>
    <g class="lights-layer">
      <rect x="220" y="816" width="4" height="44" rx="2" fill="var(--window-glow)" opacity=".32"/>
      <rect x="304" y="816" width="4" height="40" rx="2" fill="var(--window-glow)" opacity=".3"/>
      <rect x="1224" y="816" width="4" height="46" rx="2" fill="var(--window-glow)" opacity=".32"/>
      <rect x="1504" y="816" width="4" height="42" rx="2" fill="var(--window-glow)" opacity=".3"/>
    </g>
    ${lyonPeniche(374, 862, 1.04)}
    ${sailboat(1318, 846, 0.7, { flip: true, dur: 5.6 })}
    <g fill="none" stroke="var(--c-light)" stroke-width="1.8" opacity=".4"><path d="M940 872 q 7 4 14 0 M958 868 q 6 3 12 0"/></g>
    <g transform="translate(968 874)"><ellipse cx="0" cy="0" rx="9" ry="5" fill="var(--c-light)"/><circle cx="6" cy="-5" r="3.6" fill="var(--c-light)"/><path d="M9 -5 l5 1.6 l-5 1.8 Z" fill="var(--c-accent2)"/><circle cx="6.8" cy="-6" r=".8" fill="var(--c-dark)"/></g>
    <ellipse id="l-lake-reflection" cx="0" cy="856" rx="60" ry="92" fill="url(#l-glow-reflection)"/>
  </g>`;
}

function notreDameGarde() {
  let out = "";
  const stripes = (x, y0, y1, w) => {
    let s = "";
    for (let y = y0; y < y1; y += 16) s += `<rect x="${x}" y="${y}" width="${w}" height="5" fill="var(--c-stone2)" opacity=".55"/>`;
    return s;
  };
  out += `<rect x="388" y="478" width="164" height="44" fill="var(--c-basil)"/>`;
  out += `<rect x="388" y="478" width="7" height="44" fill="var(--c-light)"/>`;
  out += `<rect x="526" y="478" width="26" height="44" fill="var(--c-basil2)" opacity=".8"/>`;
  out += stripes(388, 484, 520, 164);
  out += `<rect x="388" y="474" width="164" height="7" fill="var(--c-sand)"/><rect x="388" y="474" width="164" height="2" fill="var(--c-light)" opacity=".6"/>
  <path d="M398 478 V470 H542 V478 Z" fill="var(--c-basil2)" opacity=".55"/>`;
  const sideArch = "M404 520 V500 Q412 488 420 500 V520 Z M430 520 V500 Q438 488 446 500 V520 Z M494 520 V500 Q502 488 510 500 V520 Z M520 520 V500 Q528 488 536 500 V520 Z";
  out += `<path d="${sideArch}" fill="var(--c-roof2)" opacity=".85"/><g class="lights-layer"><path d="${sideArch}" fill="#ffd98a"/></g>`;
  for (const dx of [388, 548]) out += `<rect x="${dx}" y="458" width="16" height="64" fill="var(--c-basil)"/><rect x="${dx}" y="458" width="4" height="64" fill="var(--c-light)" opacity=".6"/><rect x="${dx + 11}" y="458" width="5" height="64" fill="var(--c-basil2)" opacity=".8"/><rect x="${dx - 2}" y="456" width="20" height="6" rx="2" fill="var(--c-sand)"/>`;
  for (const dxx of [408, 532]) out += `<path d="M${dxx - 12} 478 Q${dxx} 456 ${dxx + 12} 478 Z" fill="var(--c-dome)"/><path d="M${dxx} 462 V450" stroke="var(--c-gold)" stroke-width="2.2"/><circle cx="${dxx}" cy="448" r="3" fill="var(--c-gold)"/>`;
  out += `<rect x="448" y="306" width="44" height="216" fill="var(--c-basil)"/><rect x="448" y="306" width="11" height="216" fill="var(--c-light)" opacity=".6"/><rect x="477" y="306" width="15" height="216" fill="var(--c-basil2)" opacity=".85"/>`;
  out += stripes(448, 320, 522, 44);
  out += `<rect x="442" y="376" width="56" height="7" rx="2" fill="var(--c-sand)"/><rect x="442" y="300" width="56" height="8" rx="2" fill="var(--c-sand)"/>`;
  const belfry = "M456 366 V342 Q470 328 484 342 V366 Z";
  out += `<path d="${belfry}" fill="var(--c-roof2)" opacity=".8"/><path d="${belfry}" fill="none" stroke="var(--c-sand)" stroke-width="3"/><g class="lights-layer"><path d="${belfry}" fill="#ffd98a"/></g>`;
  out += `<path d="M470 360 V344" stroke="var(--c-gold)" stroke-width="3.4"/><circle cx="470" cy="348" r="4.4" fill="var(--c-gold)"/><path d="M462 362 H478" stroke="var(--c-sand)" stroke-width="2.4"/>`;
  out += `<path d="M452 520 V494 Q470 476 488 494 V520 Z" fill="var(--c-sand)"/><path d="M458 520 V496 Q470 484 482 496 V520 Z" fill="var(--c-timber)"/><path d="M470 520 V488" stroke="var(--c-stone2)" stroke-width="2.4"/>`;
  out += `<circle cx="470" cy="434" r="11" fill="var(--c-roof2)" opacity=".85"/><circle cx="470" cy="434" r="11" fill="none" stroke="var(--c-sand)" stroke-width="3"/><circle cx="470" cy="434" r="4" fill="var(--c-gold)"/>`;
  out += `<rect x="456" y="286" width="28" height="16" rx="2" fill="var(--c-sand)"/><path d="M452 288 H488" stroke="var(--c-stone2)" stroke-width="4"/>`;
  out += `<circle class="lamp-glow" cx="470" cy="258" rx="48" ry="50"/>`;
  out += `<circle cx="470" cy="280" r="8" fill="var(--c-gold)"/><path d="M462 280 C 458 262 460 250 470 244 C 480 250 482 262 478 280 Z" fill="var(--c-gold)"/><path d="M478 258 L489 244 L493 248 L482 264 Z" fill="var(--c-gold)"/><ellipse cx="460" cy="262" rx="5.6" ry="8" fill="var(--c-gold)"/><circle cx="459" cy="253" r="4.2" fill="var(--c-gold)"/><circle cx="470" cy="238" r="6.4" fill="var(--c-gold)"/><path d="M463 234 L465 226 L470 232 L475 226 L477 234 Z" fill="var(--c-gold)"/><path d="M464 272 C 460 274 456 272 454 268" fill="none" stroke="var(--c-gold)" stroke-width="4" stroke-linecap="round"/>`;
  return out;
}

function fortSaintJean() {
  let out = `<rect x="976" y="652" width="180" height="100" fill="var(--c-calcaire)"/><rect x="976" y="652" width="180" height="6" fill="var(--c-light)" opacity=".3"/>`;
  for (let mx = 978; mx < 1150; mx += 18) out += `<rect x="${mx}" y="642" width="11" height="11" fill="var(--c-calcaire)"/>`;
  out += `<rect x="976" y="676" width="180" height="5" fill="var(--c-calcaire2)" opacity=".6"/><rect x="976" y="704" width="180" height="5" fill="var(--c-calcaire2)" opacity=".55"/><rect x="976" y="716" width="180" height="36" fill="var(--c-calcaire2)" opacity=".25"/>`;
  for (const wx of [1010, 1078, 1124]) out += `<rect x="${wx}" y="688" width="10" height="16" rx="5" fill="var(--c-dark)" opacity=".55"/><rect class="win-lit" x="${wx}" y="688" width="10" height="16" rx="5"/>`;
  out += `<rect x="996" y="566" width="54" height="186" fill="var(--c-calcaire)"/><rect x="996" y="566" width="14" height="186" fill="var(--c-light)" opacity=".3"/><rect x="1038" y="566" width="12" height="186" fill="var(--c-dark)" opacity=".18"/>`;
  for (let y = 588; y < 750; y += 26) out += `<rect x="996" y="${y}" width="54" height="4" fill="var(--c-calcaire2)" opacity=".55"/>`;
  for (let mx = 994; mx < 1050; mx += 16) out += `<rect x="${mx}" y="556" width="10" height="11" fill="var(--c-calcaire)"/>`;
  out += `<rect x="1014" y="600" width="14" height="22" rx="7" fill="var(--c-dark)" opacity=".6"/><rect class="win-lit" x="1014" y="600" width="14" height="22" rx="7"/><path d="M1050 566 V540" stroke="var(--c-dark)" stroke-width="2.6"/><rect x="1050" y="540" width="7.5" height="12" fill="var(--c-flagb)"/><rect x="1057.5" y="540" width="7.5" height="12" fill="var(--c-flagw)"/><rect x="1065" y="540" width="7.5" height="12" fill="var(--c-flagr)"/>`;
  out += `<rect x="1096" y="614" width="58" height="138" fill="var(--c-calcaire)"/><rect x="1096" y="614" width="13" height="138" fill="var(--c-light)" opacity=".3"/><rect x="1142" y="614" width="12" height="138" fill="var(--c-dark)" opacity=".18"/>`;
  out += `<path d="M1090 616 L1125 574 L1160 616 Z" fill="var(--c-roof2)"/><path d="M1125 574 L1160 616 L1125 616 Z" fill="var(--c-dark)" opacity=".18"/><path d="M1125 574 V556" stroke="var(--c-dark)" stroke-width="2.4"/><circle cx="1125" cy="554" r="3" fill="var(--c-accent)"/>`;
  for (let y = 636; y < 752; y += 24) out += `<rect x="1096" y="${y}" width="58" height="4" fill="var(--c-calcaire2)" opacity=".5"/>`;
  out += `<rect x="1116" y="652" width="16" height="26" rx="8" fill="var(--c-dark)" opacity=".58"/><rect class="win-lit" x="1116" y="652" width="16" height="26" rx="8"/>`;
  return out;
}

function mucem() {
  let out = `<rect x="1180" y="576" width="92" height="176" fill="var(--c-mucem)"/><rect x="1180" y="576" width="92" height="6" fill="var(--c-light)" opacity=".18"/><rect x="1180" y="576" width="10" height="176" fill="var(--c-light)" opacity=".1"/>`;
  let lattice = "";
  for (let lx = 1186; lx < 1272; lx += 9) lattice += `M${lx} 580 V750 `;
  for (let ly = 584; ly < 752; ly += 12) lattice += `M1182 ${ly} H1270 `;
  out += `<path d="${lattice}" stroke="var(--c-stone2)" stroke-width="1.5" opacity=".5" fill="none"/>`;
  out += `<path d="M1188 612 L1208 636 L1188 660 M1262 612 L1242 636 L1262 660 M1188 700 L1208 724 L1188 748 M1262 700 L1242 724 L1262 748" stroke="var(--c-stone2)" stroke-width="1.5" opacity=".38" fill="none"/>`;
  out += `<g class="lights-layer"><rect x="1200" y="646" width="52" height="8" fill="#ffd98a" opacity=".7"/><rect x="1200" y="716" width="52" height="8" fill="#ffd98a" opacity=".6"/><rect x="1214" y="606" width="8" height="40" fill="#ffd98a" opacity=".6"/></g>`;
  out += `<rect x="1154" y="622" width="28" height="6" fill="var(--c-stone)"/><path d="M1158 622 V632 M1168 622 V632 M1178 622 V632" stroke="var(--c-light)" stroke-width="2" opacity=".5"/><path d="M1154 588 Q1170 606 1180 628" fill="none" stroke="var(--c-stone)" stroke-width="2.4" opacity=".8"/>`;
  return out;
}

function mairieMarseille() {
  const x = 36;
  const base = 752;
  const w = 290;
  const top = 642;
  let out = `<rect x="${x}" y="${top}" width="${w}" height="110" fill="var(--c-stone)"/><rect x="${x}" y="${top}" width="${w}" height="6" fill="var(--c-light)" opacity=".55"/><rect x="${x}" y="${top + 8}" width="${w}" height="5" fill="var(--c-sand)"/>`;
  out += `<rect x="${x}" y="${base - 46}" width="${w}" height="46" fill="var(--c-stone2)" opacity=".4"/>`;
  for (let y = base - 36; y < base; y += 12) out += `<path d="M${x} ${y} H${x + w}" stroke="var(--c-stone2)" stroke-width="2" opacity=".55"/>`;
  let pil = "";
  for (let i = 0; i <= 7; i += 1) pil += `<rect x="${x + 4 + i * 39}" y="${top + 16}" width="7" height="98" fill="var(--c-stone2)" opacity=".55"/>`;
  out += pil;
  out += `<rect x="${x + 104}" y="634" width="66" height="118" fill="var(--c-stone)"/><rect x="${x + 104}" y="634" width="10" height="118" fill="var(--c-light)" opacity=".45"/><rect x="${x + 160}" y="634" width="10" height="118" fill="var(--c-dark)" opacity=".12"/><rect x="${x + 100}" y="630" width="74" height="7" rx="2" fill="var(--c-sand)"/>`;
  let winPaths = "";
  let litPaths = "";
  for (let i = 0; i < 7; i += 1) {
    const ax = x + 16 + i * 39;
    if (i === 3) {
      out += `<path d="M${ax} ${base} V${base - 22} A13 13 0 0 1 ${ax + 26} ${base - 22} V${base} Z" fill="var(--c-sand)"/><path d="M${ax + 4} ${base} V${base - 20} A9 9 0 0 1 ${ax + 22} ${base - 20} V${base} Z" fill="var(--c-timber)"/><path d="M${ax + 13} ${base - 28} V${base}" stroke="var(--c-sand)" stroke-width="2.4"/>`;
      const cw = `M${ax + 2} 702 V672 Q${ax + 13} 650 ${ax + 24} 672 V702 Z`;
      winPaths += cw + " ";
      litPaths += cw + " ";
    } else {
      const p = `M${ax} ${base} V${base - 22} A13 13 0 0 1 ${ax + 26} ${base - 22} V${base} Z`;
      out += `<path d="${p}" fill="var(--c-roof2)" opacity=".78"/>`;
      if (i % 2 === 0) litPaths += p + " ";
      const wp = `M${ax + 4} 702 V676 Q${ax + 13} 660 ${ax + 22} 676 V702 Z`;
      winPaths += wp + " ";
      if (i % 2 === 1) litPaths += wp + " ";
    }
    out += `<rect x="${ax - 3}" y="702" width="32" height="4" fill="var(--c-light)" opacity=".85"/>`;
    let bars = "";
    for (let bx = ax - 1; bx < ax + 29; bx += 5) bars += `M${bx} 695 v7 `;
    out += `<path d="${bars}" stroke="var(--c-dark)" stroke-width="1.3" opacity=".6" fill="none"/><path d="M${ax - 2} 695 H${ax + 28}" stroke="var(--c-dark)" stroke-width="1.8" opacity=".7"/>`;
    out += `<path d="M${ax - 2} 662 L${ax + 13} 650 L${ax + 28} 662 Z" fill="var(--c-sand)" opacity=".9"/>`;
  }
  out += `<path class="win-glass" d="${winPaths}"/><path class="win-lit" d="${litPaths}"/>`;
  out += `<path d="M${x + 98} 634 L${x + 133} 606 L${x + 168} 634 Z" fill="var(--c-sand)"/><path d="M${x + 106} 630 L${x + 133} 610 L${x + 160} 630" fill="none" stroke="var(--c-stone2)" stroke-width="2"/><circle cx="${x + 133}" cy="622" r="7" fill="var(--c-stone2)"/><circle cx="${x + 133}" cy="622" r="7" fill="none" stroke="var(--c-timber)" stroke-width="2"/>`;
  out += `<rect x="${x - 4}" y="${top - 6}" width="${w + 8}" height="10" fill="var(--c-sand)"/>`;
  let balus = "";
  for (let bx = x + 2; bx < x + w - 2; bx += 12) balus += `<rect x="${bx}" y="${top - 16}" width="6" height="11" rx="2" fill="var(--c-sand)"/>`;
  out += `<g>${balus}</g><rect x="${x - 2}" y="${top - 20}" width="${w + 4}" height="5" rx="2" fill="var(--c-sand)"/>`;
  const flag = (fx, fy) => `<path d="M${fx} ${fy} V${fy - 34}" stroke="var(--c-dark)" stroke-width="2.6"/><rect x="${fx + 1}" y="${fy - 34}" width="8" height="10" fill="var(--c-flagb)"/><rect x="${fx + 9}" y="${fy - 34}" width="8" height="10" fill="var(--c-flagw)"/><rect x="${fx + 17}" y="${fy - 34}" width="8" height="10" fill="var(--c-flagr)"/>`;
  out += flag(x + 130, 604) + flag(x + 22, top - 20) + flag(x + w - 30, top - 20);
  out += `<rect x="${x + 134}" y="${base}" width="60" height="5" fill="var(--c-stone2)"/>`;
  out += `<circle class="lamp" cx="${x + 106}" cy="700" r="4"/><circle class="lamp-glow" cx="${x + 106}" cy="700" rx="24" ry="22"/><circle class="lamp" cx="${x + 214}" cy="700" r="4"/><circle class="lamp-glow" cx="${x + 214}" cy="700" rx="24" ry="22"/>`;
  return out;
}

function portBuilding(o) {
  const x = o.x;
  const base = 752;
  const w = o.w;
  const wallH = o.wallH;
  const top = base - wallH;
  const roofH = o.roofH ?? 20;
  const seed = o.seed ?? 5;
  const cols = Math.max(2, Math.floor(w / 24));
  const rows = Math.max(2, Math.floor((wallH - 76) / 28));
  const roof = o.roof ?? "var(--c-roof)";
  let out = `<rect x="${x}" y="${top}" width="${w}" height="${wallH}" fill="${o.fill}"/><rect x="${x}" y="${top}" width="${w}" height="5" fill="var(--c-light)" opacity=".45"/><rect x="${x + w * 0.84}" y="${top}" width="${w * 0.16}" height="${wallH}" fill="var(--c-dark)" opacity=".12"/><rect x="${x - 3}" y="${top + 12}" width="${w + 6}" height="4" fill="var(--c-stone2)" opacity=".6"/><rect x="${x - 2}" y="${top + 20}" width="${w + 4}" height="3" fill="var(--c-stone2)" opacity=".45"/>`;
  out += facade(x + 6, top + 24, w - 12, wallH - 76, { cols, rows, mx: 3, my: 3, gx: 9, gy: 9, lit: o.lit ?? 0.42, seed });
  const areaH = wallH - 76;
  for (let r = 0; r < rows; r += 2) {
    const by = top + 24 + ((areaH - 3) / rows) * (r + 1);
    out += `<rect x="${x + 2}" y="${by}" width="${w - 4}" height="3.4" fill="var(--c-light)" opacity=".8"/>`;
  }
  out += `<path d="M${x - 5} ${top + 1} L${x + w / 2} ${top - roofH} L${x + w + 5} ${top + 1} Z" fill="${roof}"/><path d="M${x + w / 2} ${top - roofH} L${x + w + 5} ${top + 1} L${x + w * 0.5} ${top + 1} Z" fill="var(--c-dark)" opacity=".16"/><path d="M${x + w / 2 - 12} ${top - roofH * 0.34} H${x + w / 2 + 12}" stroke="var(--c-dark)" stroke-width="1.4" opacity=".25"/>`;
  const dx = x + w * 0.34;
  out += `<rect x="${dx}" y="${top - roofH * 0.6}" width="16" height="16" fill="${o.fill}"/><path d="M${dx - 3} ${top - roofH * 0.6 + 1} L${dx + 8} ${top - roofH * 0.6 - 8} L${dx + 19} ${top - roofH * 0.6 + 1} Z" fill="${roof}"/><rect class="win-glass" x="${dx + 4}" y="${top - roofH * 0.6 + 4}" width="8" height="9"/><rect class="win-lit" x="${dx + 4}" y="${top - roofH * 0.6 + 4}" width="8" height="9"/>`;
  const cx = x + w * 0.72;
  out += `<rect x="${cx}" y="${top - roofH - 12}" width="10" height="${roofH + 16}" fill="var(--c-stone2)"/><rect x="${cx - 2}" y="${top - roofH - 16}" width="14" height="5" fill="var(--c-dark)" opacity=".45"/>`;
  const gy = base - 48;
  out += `<rect x="${x}" y="${gy}" width="${w}" height="48" fill="var(--c-stone)" opacity=".92"/><rect x="${x}" y="${gy}" width="${w}" height="4" fill="var(--c-light)" opacity=".5"/>`;
  const units = Math.max(2, Math.round(w / 36));
  const st = w / units;
  for (let i = 0; i < units; i += 1) {
    const ux = x + i * st + 4;
    const uw = st - 8;
    const kind = (i + seed) % 3;
    if (kind === 0) {
      const p = `M${n(ux)} ${base} V${n(gy + uw / 2 + 6)} A${n(uw / 2)} ${n(uw / 2)} 0 0 1 ${n(ux + uw)} ${n(gy + uw / 2 + 6)} V${base} Z`;
      out += `<path d="${p}" fill="var(--c-roof2)" opacity=".78"/><path class="win-lit" d="${p}"/>`;
    } else {
      out += `<rect x="${n(ux)}" y="${gy + 10}" width="${n(uw)}" height="40" rx="1.5" fill="var(--c-dark)" opacity=".76"/><rect class="win-glass" x="${n(ux + 2)}" y="${gy + 12}" width="${n(uw - 4)}" height="32" rx="1"/><rect class="win-lit" x="${n(ux + 2)}" y="${gy + 12}" width="${n(uw - 4)}" height="32" rx="1"/>`;
      if (kind === 2) out += `<path d="M${n(ux - 2)} ${gy + 11} L${n(ux)} ${gy - 2} H${n(ux + uw)} L${n(ux + uw + 2)} ${gy + 11} Z" fill="${(i + seed) % 2 === 0 ? "var(--c-awning)" : "var(--c-awning2)"}"/>`;
    }
  }
  return out;
}

function pointu(bx, by, s, hull, flip = 1, dur = 5.5) {
  return `<g transform="translate(${bx} ${by}) scale(${s * flip} ${s})"><g class="city-bob" style="--bob-dur:${dur}s"><ellipse cx="0" cy="8" rx="46" ry="5" fill="var(--c-sea2)" opacity=".4"/><path d="M-44 -6 C-36 8 34 8 46 -8 L56 -18 C 44 -10 32 -8 22 -8 H-26 L-38 -18 Z" fill="${hull}"/><path d="M-38 -10 C-28 -2 28 -2 38 -12" fill="none" stroke="var(--c-light)" stroke-width="2" opacity=".5"/><path d="M-26 -8 H22 V-12 H-22 Z" fill="var(--c-cream)" opacity=".6"/><rect x="-1" y="-86" width="3" height="76" fill="var(--c-timber)"/><path d="M1 -80 L28 -16 M1 -80 L-22 -18" stroke="var(--c-timber)" stroke-width="1.4" opacity=".6"/><path d="M1 -70 C 16 -58 24 -40 26 -20 L1 -20 Z" fill="var(--c-cream)" opacity=".92"/><path d="M1 -70 C 10 -58 15 -44 16 -30 L1 -30 Z" fill="var(--c-light)" opacity=".6"/><circle class="lamp" cx="2" cy="-84" r="2.6"/></g></g>`;
}

function marseilleArt() {
  const fr = rng(733);
  let farCity = "";
  let fx = -20;
  while (fx < 1000) {
    const w = 30 + fr() * 32;
    const h = 34 + fr() * 56;
    const top = 716 - h;
    const roofTop = top - 9 - fr() * 9;
    const fill = ["var(--c-cream)", "var(--c-ochre)", "var(--c-rose)", "var(--c-sand)"][Math.floor(fr() * 4)];
    farCity += `<rect x="${n(fx)}" y="${n(top)}" width="${n(w)}" height="${n(h)}" fill="${fill}"/><rect x="${n(fx)}" y="${n(top)}" width="${n(w)}" height="3.4" fill="var(--c-light)" opacity=".55"/><rect x="${n(fx + w * 0.82)}" y="${n(top)}" width="${n(w * 0.18)}" height="${n(h)}" fill="var(--c-dark)" opacity=".1"/><path d="M${n(fx - 2)} ${n(top)} L${n(fx + w / 2)} ${n(roofTop)} L${n(fx + w + 2)} ${n(top)} Z" fill="var(--c-roof)"/><path d="M${n(fx + w / 2)} ${n(roofTop)} L${n(fx + w + 2)} ${n(top)} L${n(fx + w * 0.52)} ${n(top)} Z" fill="var(--c-dark)" opacity=".18"/>`;
    farCity += facade(fx + 3, top + 4, w - 6, h - 8, { cols: Math.max(1, Math.floor((w - 6) / 13)), rows: Math.max(1, Math.floor((h - 10) / 19)), mx: 2, my: 2, gx: 3.4, gy: 4, lit: 0.34, seed: 700 + Math.floor(fx) });
    if (fr() < 0.5) farCity += `<rect x="${n(fx + w * 0.62)}" y="${n(roofTop - 9)}" width="6" height="12" fill="var(--c-stone2)"/><rect x="${n(fx + w * 0.62 - 1.5)}" y="${n(roofTop - 11)}" width="9" height="3" fill="var(--c-dark)" opacity=".45"/>`;
    if (fr() < 0.34) farCity += `<path d="M${n(fx + 3)} ${n(top + h - 18)} H${n(fx + w - 3)} L${n(fx + w - 1)} ${n(top + h - 25)} H${n(fx + 1)} Z" fill="${fr() < 0.5 ? "var(--c-awning)" : "var(--c-awning2)"}"/>`;
    fx += w + 1;
  }
  let farBoats = "";
  const fb = rng(88);
  for (let i = 0; i < 9; i += 1) {
    const bx = 372 + i * 96 + fb() * 18;
    const hull = ["var(--c-awning2)", "var(--c-accent2)", "var(--c-accent3)", "var(--c-gold)"][i % 4];
    farBoats += `<g transform="translate(${n(bx)} 746)"><rect x="-2" y="-64" width="2.4" height="56" fill="var(--c-timber)"/><path d="M0 -60 L16 -10 M0 -60 L-14 -12" stroke="var(--c-timber)" stroke-width="1" opacity=".6" fill="none"/><path d="M-20 -4 C-14 4 18 4 24 -6 L30 -12 C 22 -8 14 -6 8 -6 H-12 L-20 -12 Z" fill="${hull}"/><path d="M-14 -6 H12 V-9 H-12 Z" fill="var(--c-cream)" opacity=".6"/><path d="M0 -52 C 8 -42 12 -30 13 -14 L0 -14 Z" fill="var(--c-cream)" opacity=".85"/></g>`;
  }
  let rightRow = "";
  for (const [x, w, wallH, roofH, fill, seed] of [[1400, 84, 132, 18, "var(--c-ochre)", 3], [1484, 82, 152, 20, "var(--c-cream)", 5], [1566, 78, 126, 18, "var(--c-rose)", 7]]) rightRow += portBuilding({ x, w, wallH, roofH, fill, seed, roof: "var(--c-roof)" });
  let palmsFar = "";
  for (const [px, ps, pf] of [[366, 0.44, 1], [520, 0.4, 0], [680, 0.44, 1], [864, 0.4, 0]]) palmsFar += palm(px, 744, ps, { flip: Boolean(pf), lean: 0.14 });
  const chateauIf = `<g><path d="M1288 668 L1302 646 L1320 640 H1360 L1378 648 L1388 668 Z" fill="var(--c-calcaire2)"/><rect x="1300" y="600" width="76" height="42" fill="var(--c-stone)"/><rect x="1300" y="600" width="76" height="4" fill="var(--c-light)" opacity=".5"/><rect x="1300" y="624" width="76" height="4" fill="var(--c-stone2)" opacity=".5"/><path d="M1300 600 h8 v-6 h8 v6 h8 v-6 h8 v6 h8 v-6 h8 v6 h8 v-6 h8 v6 h8 v-6 h4 v6 Z" fill="var(--c-stone)"/><rect x="1316" y="574" width="22" height="30" fill="var(--c-stone)"/><rect x="1316" y="574" width="22" height="4" fill="var(--c-stone2)"/><path d="M1312 574 h6 v-5 h6 v5 h6 v-5 h6 v5 h4 Z" fill="var(--c-stone)"/><path d="M1310 610 v10 M1326 610 v10 M1342 610 v10 M1358 610 v10" stroke="var(--c-dark)" stroke-width="3" opacity=".5"/><path d="M1352 574 V556" stroke="var(--c-dark)" stroke-width="2.2"/><rect x="1352" y="556" width="5.5" height="9" fill="var(--c-flagb)"/><rect x="1357.5" y="556" width="5.5" height="9" fill="var(--c-flagw)"/><rect x="1363" y="556" width="5.5" height="9" fill="var(--c-flagr)"/></g>`;
  const gull = (gx, gy, gs, rot = 0) => `<g transform="translate(${gx} ${gy}) rotate(${rot}) scale(${gs})"><path d="M-14 2 Q-7 -10 0 0 Q7 -10 14 2" fill="none" stroke="var(--c-light)" stroke-width="3.4" stroke-linecap="round"/><path d="M-14 2 L-17 4 M14 2 L17 4" stroke="var(--c-dark)" stroke-width="1.8" stroke-linecap="round"/></g>`;
  const qr = rng(404);
  let pavers = "";
  for (let i = 0; i < 80; i += 1) {
    const py = 764 + qr() * 28;
    const px = -30 + qr() * 1660;
    const k = 0.7 + (py - 764) / 36;
    pavers += `<ellipse cx="${n(px)}" cy="${n(py)}" rx="${n((9 + qr() * 8) * k)}" ry="${n(1.6 + (py - 764) * 0.09)}"/>`;
  }
  let bollards = "";
  for (let bx = 22; bx < 1630; bx += 96) bollards += `<rect x="${bx}" y="780" width="8" height="15" rx="3" fill="var(--c-stone2)"/><rect x="${bx - 1}" y="777" width="10" height="4" rx="2" fill="var(--c-stone)"/>`;
  const stall = (sx, sy, fill, s = 1) => {
    let str = "";
    for (let i = 0; i < 8; i += 1) str += `<path d="M${-56 + i * 14} -50 L${-52 + i * 14} -72 H${-38 + i * 14} L${-42 + i * 14} -50 Z" fill="${i % 2 === 0 ? fill : "var(--c-light)"}"/>`;
    let fish = "";
    for (let i = 0; i < 9; i += 1) fish += `<ellipse cx="${-40 + i * 10}" cy="${-12 + (i % 2) * 3}" rx="6" ry="2.6" fill="var(--c-flagw)" transform="rotate(${i % 2 ? 12 : -10} ${-40 + i * 10} ${-12 + (i % 2) * 3})"/><circle cx="${-34 + i * 10}" cy="${-14 + (i % 2) * 3}" r=".9" fill="var(--c-dark)"/>`;
    return `<g transform="translate(${sx} ${sy}) scale(${s})"><rect x="-48" y="-82" width="5" height="62" fill="var(--c-timber)"/><rect x="43" y="-82" width="5" height="62" fill="var(--c-timber)"/><rect x="-52" y="-24" width="104" height="24" rx="2" fill="var(--c-stone)"/><rect x="-52" y="-24" width="104" height="4" fill="var(--c-light)" opacity=".6"/><rect x="-46" y="-19" width="92" height="13" rx="2" fill="var(--c-light)" opacity=".85"/>${fish}<path d="M-56 -50 H56 L52 -62 H-52 Z" fill="${fill}"/>${str}<path d="M-56 -50 H56" stroke="var(--c-dark)" stroke-width="2.4" opacity=".4"/></g>`;
  };
  const boule = (bx2, by2, r2) => `<circle cx="${bx2}" cy="${by2}" r="${r2}" fill="var(--c-dark)" opacity=".75"/><circle cx="${bx2 - 1}" cy="${by2 - 1}" r="${n(r2 * 0.4)}" fill="var(--c-light)" opacity=".4"/>`;
  const bench = (bx3, by3, s) => `<g transform="translate(${bx3} ${by3}) scale(${s})"><ellipse cx="0" cy="1" rx="30" ry="4" fill="var(--c-dark)" opacity=".2"/><rect x="-28" y="-14" width="56" height="5" rx="2" fill="var(--c-timber)"/><rect x="-28" y="-28" width="56" height="5" rx="2" fill="var(--c-timber)"/><rect x="-26" y="-36" width="52" height="4" rx="2" fill="var(--c-timber)"/><rect x="-24" y="-12" width="4" height="13" fill="var(--c-dark)"/><rect x="20" y="-12" width="4" height="13" fill="var(--c-dark)"/></g>`;
  return `
  <g id="l-city-back">
    <rect x="-40" y="500" width="1680" height="280" fill="var(--c-far2)" opacity=".24"/>
    ${hill([[-40, 596], [160, 566], [320, 528], [420, 510], [530, 504], [630, 516], [730, 544], [850, 580], [990, 596], [1130, 584], [1320, 596], [1480, 580], [1640, 592]], 700, "var(--c-calcaire)")}
    <path d="M530 504 C 630 516 730 544 850 580 C 940 606 1040 612 1130 584 L 1130 634 C 1020 650 900 636 780 602 C 690 576 590 540 530 504 Z" fill="var(--c-calcaire2)" opacity=".48"/>
    <g fill="none" stroke="var(--c-calcaire2)" stroke-width="3" opacity=".55" stroke-linecap="round">
      <path d="M20 590 C 140 566 280 536 390 518"/>
      <path d="M60 598 C 180 574 300 548 410 528"/>
      <path d="M560 516 C 640 544 740 580 850 604"/>
      <path d="M640 524 C 710 552 800 586 900 610"/>
      <path d="M130 580 l24 -16 l18 12 l22 -20 l16 14 M700 548 l22 -18 l18 12 l26 -16 l20 14 M1180 592 l26 -12 l20 9 l24 -10"/>
      <path d="M330 552 q 40 -14 80 -6 M690 548 q 46 10 86 32"/>
    </g>
    <g fill="var(--c-accent3)" opacity=".42">
      <ellipse cx="110" cy="574" rx="54" ry="10"/><ellipse cx="250" cy="544" rx="40" ry="8"/><ellipse cx="760" cy="568" rx="46" ry="9"/><ellipse cx="905" cy="604" rx="52" ry="10"/><ellipse cx="1040" cy="606" rx="44" ry="8"/>
    </g>
    ${hill([[-40, 632], [200, 610], [420, 594], [640, 612], [860, 626], [1100, 608], [1360, 620], [1640, 610]], 720, "var(--c-calcaire2)", { opacity: 0.6 })}
    <ellipse cx="470" cy="526" rx="108" ry="12" fill="var(--c-calcaire2)" opacity=".65"/>
    <path d="M700 642 C 660 616 636 590 610 566 C 590 548 570 540 540 532" fill="none" stroke="var(--c-cream)" stroke-width="5" opacity=".75" stroke-dasharray="14 8" stroke-linecap="round"/>
    ${roundTree(120, 610, 0.4)}
    ${roundTree(240, 592, 0.36)}
    ${cypress(330, 566, 0.5)}
    ${cypress(900, 622, 0.44)}
    ${roundTree(1000, 628, 0.38)}
    ${cypress(1090, 606, 0.4)}
  </g>
  <g id="l-city-far">
    ${notreDameGarde()}
    <g>${farCity}</g>
    <rect x="1272" y="598" width="370" height="124" fill="var(--c-sea)" opacity=".45"/>
    <g fill="none" stroke="var(--c-light)" stroke-width="2" opacity=".45"><path class="water-shimmer" style="--delay:-1s" d="M1300 690 H1370"/><path class="water-shimmer" style="--delay:-2.6s" d="M1420 704 H1500"/><path class="water-shimmer" style="--delay:-3.8s" d="M1520 684 H1590"/></g>
    ${chateauIf}
    ${fortSaintJean()}
    ${mucem()}
    ${gull(600, 250, 1.15)}${gull(760, 196, 0.9, -8)}${gull(950, 280, 0.85, 5)}${gull(260, 330, 0.8, -4)}${gull(1220, 300, 0.95, 4)}${gull(1400, 240, 0.8, -6)}
  </g>
  <g id="l-city-mid">
    <rect x="-40" y="736" width="1680" height="16" fill="var(--c-stone)"/>
    <rect x="-40" y="736" width="1680" height="4" fill="var(--c-light)" opacity=".5"/>
    ${farBoats}
    ${mairieMarseille()}
    ${rightRow}
    ${palmsFar}
  </g>
  <g id="l-city-near">
    <rect x="-40" y="750" width="1680" height="52" fill="var(--c-ground)"/>
    <rect x="-40" y="750" width="1680" height="10" fill="var(--c-stone)"/>
    <rect x="-40" y="750" width="1680" height="3" fill="var(--c-light)" opacity=".5"/>
    <rect x="-40" y="794" width="1680" height="8" fill="var(--c-stone2)"/>
    <g fill="var(--c-ground2)" opacity=".5">${pavers}</g>
    ${bench(404, 794, 0.9)}
    ${bench(1250, 794, 0.9)}
    ${palm(74, 790, 0.5, { lean: 0.12 })}
    ${palm(318, 790, 0.42, { flip: true })}
    ${palm(1226, 790, 0.46)}
    ${palm(1604, 790, 0.44, { flip: true })}
    ${lampPost(360, 792, 0.92, { side: 1 })}
    ${lampPost(760, 792, 0.92, { side: -1 })}
    ${lampPost(1210, 792, 0.92, { side: 1 })}
    ${lampPost(1400, 792, 0.88, { side: -1 })}
    <g>${bollards}</g>
    ${stall(884, 790, "var(--c-accent2)", 0.95)}
    ${stall(1006, 790, "var(--c-awning2)", 0.95)}
    ${person(884, 772, 0.86, "var(--c-flagw)")}
    ${person(1008, 772, 0.86, "var(--c-flagw)")}
    ${person(936, 790, 0.8, "var(--c-awning2)")}
    ${person(1062, 790, 0.74, "var(--c-rose)")}
    ${person(82, 792, 0.86, "var(--c-awning2)")}
    ${person(112, 791, 0.68, "var(--c-cream)")}
    ${person(244, 792, 0.82, "var(--c-awning)")}
    ${person(478, 792, 0.8, "var(--c-ochre)")}
    <g transform="rotate(-12 590 792)">${person(590, 792, 0.84, "var(--c-accent2)")}</g>
    <path d="M604 770 L624 762" stroke="var(--c-accent2)" stroke-width="5" stroke-linecap="round"/>
    <g transform="rotate(-5 622 792)">${person(622, 792, 0.8, "var(--c-cream)")}</g>
    ${person(664, 792, 0.8, "var(--c-awning2)")}
    ${boule(630, 795, 5)}${boule(646, 797, 5)}${boule(614, 797, 4.6)}<circle cx="656" cy="793" r="2" fill="var(--c-light)"/>
    ${person(820, 792, 0.76, "var(--c-ochre)")}
    ${person(1148, 792, 0.8, "var(--c-awning)")}
    ${person(1310, 792, 0.72, "var(--c-cream)")}
    ${person(1444, 792, 0.82, "var(--c-accent2)")}
    ${person(1556, 792, 0.76, "var(--c-awning2)")}
  </g>
  <g id="l-city-front">
    <rect x="-40" y="802" width="1680" height="102" fill="var(--c-sea)"/>
    <rect x="-40" y="802" width="1680" height="26" fill="var(--c-light)" opacity=".18"/>
    <rect x="-40" y="876" width="1680" height="28" fill="var(--c-sea2)" opacity=".55"/>
    <path d="M-40 804 H1640" stroke="var(--c-light)" stroke-width="2.4" opacity=".45"/>
    <g fill="none" stroke="var(--c-sea2)" stroke-width="2.4" opacity=".38">
      <path d="M-40 832 Q 220 827 460 833 T 980 832 T 1640 828"/>
      <path d="M-40 872 Q 300 866 600 873 T 1200 872 T 1640 870"/>
    </g>
    <g fill="none" stroke="var(--water-shine)" stroke-width="2.4" stroke-linecap="round" opacity=".55">
      <path class="water-shimmer" style="--delay:-1s" d="M880 826 H952"/>
      <path class="water-shimmer" style="--delay:-3.2s" d="M1010 862 H1090"/>
      <path class="water-shimmer" style="--delay:-2s" d="M1236 840 H1300"/>
      <path class="water-shimmer" style="--delay:-4.4s" d="M760 878 H830"/>
      <path class="water-shimmer" style="--delay:-1.7s" d="M1408 862 H1486"/>
      <path class="water-shimmer" style="--delay:-5s" d="M120 838 H196"/>
      <path class="water-shimmer" style="--delay:-2.8s" d="M280 874 H356"/>
      <path class="water-shimmer" style="--delay:-3.8s" d="M470 842 H540"/>
      <path class="water-shimmer" style="--delay:-2.4s" d="M1500 828 H1572"/>
    </g>
    <g class="lights-layer">
      <rect x="386" y="804" width="4" height="46" rx="2" fill="var(--window-glow)" opacity=".3"/>
      <rect x="734" y="804" width="4" height="42" rx="2" fill="var(--window-glow)" opacity=".28"/>
      <rect x="1236" y="804" width="4" height="48" rx="2" fill="var(--window-glow)" opacity=".3"/>
      <rect x="1424" y="804" width="4" height="42" rx="2" fill="var(--window-glow)" opacity=".28"/>
      <rect x="132" y="804" width="50" height="4" rx="2" fill="var(--window-glow)" opacity=".3"/>
      <rect x="896" y="804" width="60" height="4" rx="2" fill="var(--window-glow)" opacity=".3"/>
    </g>
    ${pointu(250, 848, 1.15, "var(--c-awning2)", 1, 5.6)}
    ${pointu(640, 876, 0.95, "var(--c-accent2)", -1, 6.4)}
    ${pointu(790, 868, 0.98, "var(--c-awning2)", -1, 6)}
    ${pointu(1170, 844, 1.1, "var(--c-accent3)", 1, 5.2)}
    ${pointu(1390, 872, 0.92, "var(--c-gold)", -1, 6.8)}
    ${pointu(1546, 884, 0.88, "var(--c-accent2)", 1, 6.2)}
    ${gull(420, 826, 0.7, -6)}${gull(760, 838, 0.6, 4)}${gull(1190, 822, 0.7, -4)}${gull(1480, 822, 0.62, 6)}
    <ellipse id="l-lake-reflection" cx="0" cy="852" rx="62" ry="96" fill="url(#l-glow-reflection)"/>
  </g>`;
}

function grandPalace(o) {
  const cx = o.cx;
  const base = o.base;
  const w = o.w;
  const wallH = o.wallH;
  const top = base - wallH;
  const x = cx - w / 2;
  const seed = o.seed ?? 5;
  const cols = Math.max(5, Math.floor(w / 32));
  let out = `<rect x="${x}" y="${top}" width="${w}" height="${wallH}" fill="${o.fill}"/><rect x="${x}" y="${top}" width="${w}" height="7" fill="var(--c-light)" opacity=".6"/><rect x="${x + w * 0.86}" y="${top}" width="${w * 0.14}" height="${wallH}" fill="var(--c-dark)" opacity=".1"/>`;
  out += `<rect x="${x - 6}" y="${top + 10}" width="${w + 12}" height="7" fill="var(--c-white)" opacity=".85"/><rect x="${x - 4}" y="${top + 19}" width="${w + 8}" height="4" fill="var(--c-stone2)" opacity=".5"/>`;
  out += facade(x + 12, top + 34, w - 24, wallH - 60, { cols, rows: 3, mx: 4, my: 5, gx: 14, gy: 20, lit: o.lit ?? 0.44, seed });
  for (const fr of [0.36, 0.7]) {
    const by = top + 34 + (wallH - 60) * fr;
    let bars = "";
    for (let bx = x + 8; bx < x + w - 8; bx += 6) bars += `M${bx} ${by - 9} v9 `;
    out += `<rect x="${x + 4}" y="${by}" width="${w - 8}" height="5" rx="2" fill="var(--c-white)"/><path d="${bars}" stroke="var(--c-stone2)" stroke-width="1.3" opacity=".8" fill="none"/><path d="M${x + 6} ${by - 9} H${x + w - 6}" stroke="var(--c-stone2)" stroke-width="2" opacity=".8"/>`;
  }
  const roofTop = top - 28;
  out += `<path d="M${x - 6} ${top + 1} L${x + 8} ${roofTop} H${x + w - 8} L${x + w + 6} ${top + 1} Z" fill="${o.roof}"/><path d="M${x + 8} ${roofTop} H${x + w - 8} L${x + w + 6} ${top + 1} H${cx} Z" fill="var(--c-dark)" opacity=".14"/>`;
  for (let dx = x + 18; dx < x + w - 24; dx += 34) {
    if (Math.abs(dx + 9 - cx) < 74) continue;
    out += `<rect x="${dx}" y="${roofTop + 6}" width="18" height="18" rx="2" fill="${o.fill}"/><path d="M${dx - 2} ${roofTop + 7} Q${dx + 9} ${roofTop - 3} ${dx + 20} ${roofTop + 7} Z" fill="${o.roof}"/><rect class="win-glass" x="${dx + 4}" y="${roofTop + 10}" width="10" height="10"/><rect class="win-lit" x="${dx + 4}" y="${roofTop + 10}" width="10" height="10"/>`;
  }
  for (const tx of [x + 8, x + w - 42]) {
    out += `<rect x="${tx}" y="${top - 20}" width="34" height="${wallH + 20}" fill="${o.fill}"/><rect x="${tx}" y="${top - 20}" width="9" height="${wallH + 20}" fill="var(--c-light)" opacity=".4"/><rect x="${tx - 3}" y="${top - 26}" width="40" height="8" rx="2" fill="var(--c-white)"/>`;
    out += `<path d="M${tx - 5} ${top - 26} C ${tx - 2} ${top - 58} ${tx + 8} ${top - 68} ${tx + 17} ${top - 70} C ${tx + 26} ${top - 68} ${tx + 36} ${top - 58} ${tx + 39} ${top - 26} Z" fill="${o.dome}"/><path d="M${tx + 17} ${top - 70} V${top - 84}" stroke="var(--c-gold)" stroke-width="2.4"/><circle cx="${tx + 17}" cy="${top - 86}" r="3" fill="var(--c-gold)"/><rect class="win-glass" x="${tx + 12}" y="${top - 4}" width="10" height="18" rx="5"/><rect class="win-lit" x="${tx + 12}" y="${top - 4}" width="10" height="18" rx="5"/>`;
  }
  const pTop = top - 78;
  out += `<rect x="${cx - 66}" y="${pTop}" width="132" height="${wallH + 78}" fill="${o.fill}"/><rect x="${cx - 66}" y="${pTop}" width="14" height="${wallH + 78}" fill="var(--c-light)" opacity=".45"/><rect x="${cx + 54}" y="${pTop}" width="12" height="${wallH + 78}" fill="var(--c-dark)" opacity=".12"/><rect x="${cx - 70}" y="${pTop - 8}" width="140" height="10" rx="3" fill="var(--c-white)"/>`;
  let pav = "";
  for (let i = 0; i < 5; i += 1) {
    const wx = cx - 54 + i * 22;
    pav += `M${wx} ${top + 52} V${top + 26} Q${wx + 8} ${top + 12} ${wx + 16} ${top + 26} V${top + 52} Z `;
  }
  out += `<path class="win-glass" d="${pav}"/><path class="win-lit" d="${pav}"/><path d="${pav}" fill="none" stroke="var(--c-stone2)" stroke-width="2.6" opacity=".7"/>`;
  out += `<circle cx="${cx}" cy="${pTop + 34}" r="16" fill="var(--c-stone2)"/><circle cx="${cx}" cy="${pTop + 34}" r="12" fill="var(--c-roof)"/><circle class="win-lit" cx="${cx}" cy="${pTop + 34}" r="12"/><circle cx="${cx}" cy="${pTop + 34}" r="12" fill="none" stroke="var(--c-gold)" stroke-width="2.4"/><path d="M${cx} ${pTop + 24} V${pTop + 44} M${cx - 9} ${pTop + 34} H${cx + 9}" stroke="var(--c-gold)" stroke-width="1.8"/>`;
  const dBase = pTop - 8;
  out += `<path d="M${cx - 56} ${dBase} C ${cx - 56} ${dBase - 52} ${cx - 22} ${dBase - 76} ${cx} ${dBase - 78} C ${cx + 22} ${dBase - 76} ${cx + 56} ${dBase - 52} ${cx + 56} ${dBase} Z" fill="${o.dome}"/>`;
  out += `<path d="M${cx} ${dBase - 78} C ${cx - 22} ${dBase - 76} ${cx - 56} ${dBase - 52} ${cx - 56} ${dBase} L${cx - 40} ${dBase} C ${cx - 40} ${dBase - 44} ${cx - 16} ${dBase - 62} ${cx} ${dBase - 64} Z" fill="var(--c-light)" opacity=".28"/><path d="M${cx} ${dBase - 78} C ${cx + 22} ${dBase - 76} ${cx + 56} ${dBase - 52} ${cx + 56} ${dBase} L${cx + 40} ${dBase} C ${cx + 40} ${dBase - 44} ${cx + 16} ${dBase - 62} ${cx} ${dBase - 64} Z" fill="var(--c-dark)" opacity=".16"/>`;
  out += `<path d="M${cx} ${dBase - 78} V${dBase} M${cx - 30} ${dBase - 60} Q${cx - 36} ${dBase - 30} ${cx - 34} ${dBase} M${cx + 30} ${dBase - 60} Q${cx + 36} ${dBase - 30} ${cx + 34} ${dBase}" stroke="var(--c-stone2)" stroke-width="2" opacity=".5" fill="none"/>`;
  out += `<rect x="${cx - 8}" y="${dBase - 96}" width="16" height="18" fill="var(--c-white)"/><path d="M${cx - 10} ${dBase - 95} Q${cx} ${dBase - 112} ${cx + 10} ${dBase - 95} Z" fill="${o.dome}"/><path d="M${cx} ${dBase - 106} V${dBase - 122}" stroke="var(--c-gold)" stroke-width="2.4"/><circle cx="${cx}" cy="${dBase - 124}" r="3.4" fill="var(--c-gold)"/>`;
  for (const fx of [cx - 68, cx + 68]) {
    out += `<path d="M${fx} ${dBase} V${dBase - 38}" stroke="var(--c-stone2)" stroke-width="2.4"/><rect x="${fx + 1}" y="${dBase - 38}" width="5.5" height="8" fill="var(--c-flagb)"/><rect x="${fx + 6.5}" y="${dBase - 38}" width="5.5" height="8" fill="var(--c-white)"/><rect x="${fx + 12}" y="${dBase - 38}" width="5.5" height="8" fill="var(--c-flagr)"/>`;
  }
  return out;
}

function belleEpoque(o) {
  const x = o.x;
  const base = 752;
  const w = o.w;
  const wallH = o.wallH;
  const top = base - wallH;
  const roofH = o.roofH ?? 20;
  const seed = o.seed ?? 5;
  const cols = Math.max(2, Math.floor(w / 25));
  const rows = Math.max(2, Math.floor((wallH - 86) / 30));
  let out = `<rect x="${x}" y="${top}" width="${w}" height="${wallH}" fill="${o.fill}"/><rect x="${x}" y="${top}" width="${w}" height="6" fill="var(--c-light)" opacity=".55"/><rect x="${x + w * 0.84}" y="${top}" width="${w * 0.16}" height="${wallH}" fill="var(--c-dark)" opacity=".1"/>`;
  out += `<rect x="${x - 4}" y="${top + 10}" width="${w + 8}" height="5" fill="var(--c-white)" opacity=".8"/><rect x="${x - 3}" y="${top + 18}" width="${w + 6}" height="3" fill="var(--c-stone2)" opacity=".55"/>`;
  out += facade(x + 6, top + 28, w - 12, wallH - 86, { cols, rows, mx: 3, my: 3, gx: 9, gy: 10, lit: o.lit ?? 0.42, seed });
  const areaH = wallH - 86;
  for (let r = 0; r < rows; r += 1) {
    if (r === 0 || r === rows - 1 || r === Math.floor(rows / 2)) {
      const by = top + 28 + ((areaH - 3) / rows) * (r + 1);
      let bars = "";
      for (let bx = x + 2; bx < x + w - 2; bx += 5) bars += `M${bx} ${by - 8} v8 `;
      out += `<rect x="${x - 2}" y="${by}" width="${w + 4}" height="4" rx="2" fill="var(--c-white)"/><path d="${bars}" stroke="var(--c-stone2)" stroke-width="1.3" opacity=".85" fill="none"/><path d="M${x} ${by - 8} H${x + w}" stroke="var(--c-stone2)" stroke-width="1.8" opacity=".85"/>`;
    }
  }
  out += `<path d="M${x - 5} ${top + 1} L${x + 5} ${top - roofH} H${x + w - 5} L${x + w + 5} ${top + 1} Z" fill="${o.roof}"/><path d="M${x + 5} ${top - roofH} H${x + w - 5} L${x + w + 5} ${top + 1} H${x + w * 0.5} Z" fill="var(--c-dark)" opacity=".14"/><path d="M${x - 5} ${top + 1} L${x + 5} ${top - roofH} H${x + w - 5} L${x + w + 5} ${top + 1}" fill="none" stroke="var(--c-light)" stroke-width="2" opacity=".4"/>`;
  if (o.cupola) {
    const cx2 = x + w - 12;
    out += `<rect x="${cx2 - 14}" y="${top - 30}" width="28" height="${wallH + 30}" fill="${o.fill}"/><rect x="${cx2 - 14}" y="${top - 30}" width="5" height="${wallH + 30}" fill="var(--c-light)" opacity=".5"/><rect x="${cx2 + 2}" y="${top - 30}" width="12" height="${wallH + 30}" fill="var(--c-dark)" opacity=".12"/><path d="M${cx2 - 18} ${top - 28} C ${cx2 - 18} ${top - 56} ${cx2 - 8} ${top - 72} ${cx2} ${top - 74} C ${cx2 + 8} ${top - 72} ${cx2 + 18} ${top - 56} ${cx2 + 18} ${top - 28} Z" fill="${o.roof}"/><path d="M${cx2} ${top - 28} C ${cx2 + 8} ${top - 72} ${cx2 + 18} ${top - 56} ${cx2 + 18} ${top - 28} Z" fill="var(--c-dark)" opacity=".16"/><path d="M${cx2} ${top - 74} V${top - 90}" stroke="var(--c-gold)" stroke-width="2.2"/><circle cx="${cx2}" cy="${top - 92}" r="3" fill="var(--c-gold)"/><path d="M${cx2 - 5} ${top - 6} V${top - 24} Q${cx2} ${top - 34} ${cx2 + 5} ${top - 24} V${top - 6} Z" fill="var(--c-stone2)"/><rect class="win-glass" x="${cx2 - 3}" y="${top - 22}" width="6" height="13" rx="3"/><rect class="win-lit" x="${cx2 - 3}" y="${top - 22}" width="6" height="13" rx="3"/>`;
  }
  const dn = Math.max(2, Math.floor(w / 36));
  for (let d = 0; d < dn; d += 1) {
    const dx = x + 14 + (d * (w - 46)) / Math.max(1, dn - 1);
    const dy = top - roofH + 5;
    out += `<rect x="${dx}" y="${dy}" width="18" height="${roofH - 6}" rx="2" fill="${o.fill}"/><path d="M${dx - 2} ${dy + 1} Q${dx + 9} ${dy - 9} ${dx + 20} ${dy + 1} Z" fill="${o.roof}"/><rect class="win-glass" x="${dx + 4}" y="${dy + 4}" width="10" height="${Math.max(6, roofH - 13)}" rx="1.5"/><rect class="win-lit" x="${dx + 4}" y="${dy + 4}" width="10" height="${Math.max(6, roofH - 13)}" rx="1.5"/>`;
  }
  const cx = x + w * 0.74;
  out += `<rect x="${cx}" y="${top - roofH - 10}" width="10" height="${roofH + 14}" fill="var(--c-stone2)"/><rect x="${cx - 2}" y="${top - roofH - 14}" width="14" height="5" fill="var(--c-dark)" opacity=".45"/>`;
  const gy = base - 50;
  out += `<rect x="${x}" y="${gy}" width="${w}" height="50" fill="var(--c-white)" opacity=".92"/><rect x="${x}" y="${gy}" width="${w}" height="5" fill="var(--c-light)" opacity=".8"/><rect x="${x}" y="${gy + 5}" width="${w}" height="3" fill="var(--c-stone2)" opacity=".4"/>`;
  const units = Math.max(2, Math.round(w / 40));
  const st = w / units;
  for (let i = 0; i < units; i += 1) {
    const ux = x + i * st + 4;
    const uw = st - 8;
    const kind = (i + seed) % 3;
    if (kind === 0) {
      const p = `M${n(ux)} ${base} V${n(gy + uw / 2 + 8)} A${n(uw / 2)} ${n(uw / 2)} 0 0 1 ${n(ux + uw)} ${n(gy + uw / 2 + 8)} V${base} Z`;
      out += `<path d="${p}" fill="var(--c-awning2)" opacity=".82"/><path class="win-lit" d="${p}"/><path d="M${n(ux - 2)} ${gy + 6} H${n(ux + uw + 2)} L${n(ux + uw - 2)} ${gy - 6} H${n(ux + 2)} Z" fill="${(i + seed) % 2 === 0 ? "var(--c-awning)" : "var(--c-white)"}"/>`;
    } else {
      out += `<rect x="${n(ux)}" y="${gy + 12}" width="${n(uw)}" height="38" rx="2" fill="var(--c-dark)" opacity=".74"/><rect class="win-glass" x="${n(ux + 2)}" y="${gy + 14}" width="${n(uw - 4)}" height="34" rx="2"/><rect class="win-lit" x="${n(ux + 2)}" y="${gy + 14}" width="${n(uw - 4)}" height="34" rx="2"/><path d="M${n(ux + uw * 0.5)} ${gy + 14} v34" stroke="var(--c-white)" stroke-width="2" opacity=".7"/>`;
      if (kind === 2) out += `<path d="M${n(ux - 2)} ${gy + 11} L${n(ux)} ${gy - 3} H${n(ux + uw)} L${n(ux + uw + 2)} ${gy + 11} Z" fill="var(--c-awning)"/><path d="M${n(ux + uw * 0.33)} ${gy + 11} L${n(ux + uw * 0.38)} ${gy - 3} M${n(ux + uw * 0.67)} ${gy + 11} L${n(ux + uw * 0.72)} ${gy - 3}" stroke="var(--c-white)" stroke-width="3" opacity=".7"/>`;
    }
  }
  if (o.flag) out += `<path d="M${x + w * 0.12} ${top - 2} V${top - 26}" stroke="var(--c-stone2)" stroke-width="2.2"/><rect x="${x + w * 0.12 + 1}" y="${top - 26}" width="8" height="6" fill="var(--c-flagb)"/><rect x="${x + w * 0.12 + 9}" y="${top - 26}" width="8" height="6" fill="var(--c-white)"/><rect x="${x + w * 0.12 + 17}" y="${top - 26}" width="8" height="6" fill="var(--c-flagr)"/>`;
  return out;
}

function chaiseBleue(cx, cy, s, flip = 1) {
  return `<g transform="translate(${cx} ${cy}) scale(${s * flip} ${s})"><ellipse cx="0" cy="1" rx="17" ry="3" fill="var(--c-dark)" opacity=".2"/><path d="M-12 0 L-15 -22 M10 0 L13 -22 M-6 0 L-7 -14 M6 0 L7 -14" stroke="var(--c-chair)" stroke-width="2.8" stroke-linecap="round" fill="none"/><path d="M-16 -16 Q0 -12 16 -16 L16 -11 Q0 -8 -16 -11 Z" fill="var(--c-chair)"/><path d="M-14 -14 L-10 -38 H14 L11 -14 Z" fill="var(--c-chair)"/><path d="M-7 -34 L-10 -16 M0 -37 L-1 -16 M7 -36 L6 -16" stroke="var(--c-white)" stroke-width="2" opacity=".75" fill="none"/><path d="M-16 -22 H-4 M14 -22 H3" stroke="var(--c-chair)" stroke-width="3" stroke-linecap="round"/></g>`;
}

function petitTrain(bx, by, s) {
  return `<g transform="translate(${bx} ${by}) scale(${s})"><ellipse cx="12" cy="14" rx="116" ry="6" fill="var(--c-dark)" opacity=".22"/><g transform="translate(-72 0)"><rect x="-34" y="-46" width="64" height="40" rx="8" fill="var(--c-white)"/><rect x="-34" y="-46" width="64" height="8" rx="4" fill="var(--c-awning)"/><path d="M-34 -16 H30 V-8 H-34 Z" fill="var(--c-awning)"/><g class="win-glass"><rect x="-26" y="-36" width="20" height="15" rx="2"/><rect x="2" y="-36" width="20" height="15" rx="2"/></g><g class="win-lit"><rect x="-26" y="-36" width="20" height="15" rx="2"/><rect x="2" y="-36" width="20" height="15" rx="2"/></g><rect x="-46" y="-16" width="18" height="20" rx="5" fill="var(--c-white)"/><rect x="-46" y="-16" width="18" height="7" rx="3.5" fill="var(--c-awning)"/><circle cx="-37" cy="-3" r="8" fill="var(--c-dark)"/><circle cx="-37" cy="-3" r="3" fill="var(--c-stone2)"/><circle cx="-12" cy="-1" r="9" fill="var(--c-dark)"/><circle cx="-12" cy="-1" r="3.4" fill="var(--c-stone2)"/><circle cx="18" cy="-1" r="9" fill="var(--c-dark)"/><circle cx="18" cy="-1" r="3.4" fill="var(--c-stone2)"/><circle class="lamp" cx="-47" cy="-8" r="3.2"/><rect x="-18" y="-55" width="34" height="9" rx="3" fill="var(--c-awning)"/><path d="M-44 -40 L-40 -48 H-30" stroke="var(--c-white)" stroke-width="2.4" fill="none"/></g><g transform="translate(30 0)"><rect x="-30" y="-44" width="58" height="38" rx="6" fill="var(--c-white)"/><rect x="-30" y="-44" width="58" height="7" rx="3.5" fill="var(--c-awning)"/><path d="M-30 -16 H28 V-8 H-30 Z" fill="var(--c-awning)"/><g class="win-glass"><rect x="-24" y="-36" width="18" height="15" rx="2"/><rect x="-2" y="-36" width="18" height="15" rx="2"/></g><g class="win-lit"><rect x="-24" y="-36" width="18" height="15" rx="2"/><rect x="-2" y="-36" width="18" height="15" rx="2"/></g><circle cx="-17" cy="-1" r="9" fill="var(--c-dark)"/><circle cx="-17" cy="-1" r="3.4" fill="var(--c-stone2)"/><circle cx="14" cy="-1" r="9" fill="var(--c-dark)"/><circle cx="14" cy="-1" r="3.4" fill="var(--c-stone2)"/></g></g>`;
}

function beachParasol(px, py, s, fill, tilt = 0) {
  return `<g transform="translate(${px} ${py}) scale(${s})"><ellipse cx="0" cy="1" rx="22" ry="4" fill="var(--c-dark)" opacity=".22"/><g transform="rotate(${tilt})"><rect x="-1.5" y="-56" width="3" height="56" fill="var(--c-stone2)"/><path d="M-40 -52 Q 0 -76 40 -52 Q 20 -46 0 -52 Q -20 -46 -40 -52 Z" fill="${fill}"/><path d="M-14 -54 Q 0 -76 14 -54 Q 0 -48 -14 -54 Z" fill="var(--c-white)"/><path d="M-40 -52 Q -20 -72 0 -68 Q 20 -72 40 -52" fill="none" stroke="var(--c-white)" stroke-width="2.2" opacity=".6"/><circle cx="0" cy="-78" r="2.6" fill="var(--c-gold)"/></g></g>`;
}

function niceArt() {
  const fr = rng(626);
  let farRow = "";
  for (const [start, end] of [[548, 1000], [1374, 1640]]) {
    let bx = start;
    while (bx < end) {
      const w = 56 + fr() * 34;
      const h = 96 + fr() * 44;
      const top = 724 - h;
      const fill = ["var(--c-cream)", "var(--c-rose)", "var(--c-ochre)", "var(--c-peach)", "var(--c-white)"][Math.floor(fr() * 5)];
      farRow += `<rect x="${n(bx)}" y="${n(top)}" width="${n(w)}" height="${n(h)}" fill="${fill}"/><rect x="${n(bx)}" y="${n(top)}" width="${n(w)}" height="5" fill="var(--c-light)" opacity=".5"/>`;
      farRow += facade(bx + 5, top + 10, w - 10, h - 24, { cols: Math.max(2, Math.floor(w / 22)), rows: 3, mx: 3, my: 3, gx: 8, gy: 8, lit: 0.36, seed: 20 + Math.floor(bx) });
      farRow += `<path d="M${n(bx - 4)} ${n(top + 1)} L${n(bx + 8)} ${n(top - 20)} H${n(bx + w - 8)} L${n(bx + w + 4)} ${n(top + 1)} Z" fill="${fr() < 0.5 ? "var(--c-slate)" : "var(--c-roof)"}"/>`;
      bx += w + 1;
    }
  }
  let hillsVillas = "";
  for (let i = 0; i < 16; i += 1) {
    const vx = -10 + fr() * 1620;
    const vy = 548 + fr() * 42;
    const vw = 12 + fr() * 10;
    hillsVillas += `<rect x="${n(vx)}" y="${n(vy)}" width="${n(vw)}" height="${n(vw * 0.7)}" fill="${["var(--c-white)", "var(--c-cream)", "var(--c-peach)", "var(--c-ochre)"][i % 4]}"/><path d="M${n(vx - 2)} ${n(vy)} L${n(vx + vw / 2)} ${n(vy - vw * 0.5)} L${n(vx + vw + 2)} ${n(vy)} Z" fill="var(--c-roof)"/>`;
  }
  const qr = rng(929);
  let slabs = "";
  for (let i = 0; i < 70; i += 1) {
    const px = -30 + qr() * 1660;
    const py = 762 + qr() * 36;
    slabs += `<rect x="${n(px)}" y="${n(py)}" width="${n(18 + qr() * 22)}" height="${n(4 + qr() * 3)}" rx="1.5" opacity="${(0.25 + qr() * 0.3).toFixed(2)}"/>`;
  }
  let pebbles = "";
  for (let i = 0; i < 60; i += 1) {
    const px = -30 + qr() * 548;
    const py = 808 + qr() * 32;
    pebbles += `<ellipse cx="${n(px)}" cy="${n(py)}" rx="${n(3 + qr() * 5)}" ry="${n(1.4 + qr() * 1.8)}"/>`;
  }
  const widths = [118, 136, 124, 150, 120, 140, 128, 132, 146, 122, 138, 126];
  const fills = ["var(--c-cream)", "var(--c-white)", "var(--c-rose)", "var(--c-salmon)", "var(--c-ochre)", "var(--c-peach)"];
  const roofs = ["var(--c-slate)", "var(--c-roof)", "var(--c-slate)", "var(--c-roof2)"];
  let row = "";
  let hx = -20;
  let hi = 0;
  while (hx < 1650) {
    const w = widths[hi % widths.length];
    const wallH = 126 + ((hi * 23) % 4) * 10 + (hi % 3 === 2 ? 8 : 0);
    const roofH = 20 + ((hi * 7) % 3) * 4;
    row += belleEpoque({ x: hx, w, wallH, roofH, fill: fills[hi % fills.length], roof: roofs[hi % roofs.length], seed: 30 + hi * 11, flag: hi % 4 === 1, cupola: hi % 5 === 2 || hi % 7 === 3 });
    hx += w;
    hi += 1;
  }
  return `
  <g id="l-city-back">
    <rect x="-40" y="480" width="1680" height="300" fill="var(--c-far2)" opacity=".25"/>
    ${hill([[-40, 590], [160, 556], [340, 520], [520, 500], [700, 530], [880, 566], [1060, 590], [1260, 582], [1460, 570], [1640, 584]], 660, "var(--c-hill)")}
    ${hill([[-40, 630], [220, 606], [460, 586], [700, 608], [960, 622], [1220, 600], [1460, 612], [1640, 604]], 690, "var(--c-hill2)", { opacity: 0.62 })}
    <g>${hillsVillas}</g>
  </g>
  <g id="l-city-far">
    <g>${farRow}</g>
    ${grandPalace({ cx: 372, base: 724, w: 372, wallH: 216, fill: "var(--c-palais)", dome: "var(--c-dome)", roof: "var(--c-roof)", seed: 12, lit: 0.46 })}
    ${grandPalace({ cx: 1184, base: 724, w: 352, wallH: 198, fill: "var(--c-ochre)", dome: "var(--c-dome2)", roof: "var(--c-roof)", seed: 18, lit: 0.44 })}
  </g>
  <g id="l-city-mid">
    ${row}
  </g>
  <g id="l-city-near">
    <rect x="-40" y="748" width="1680" height="58" fill="var(--c-ground)"/>
    <rect x="-40" y="748" width="1680" height="10" fill="var(--c-white)" opacity=".7"/>
    <rect x="-40" y="748" width="1680" height="3" fill="var(--c-light)"/>
    <rect x="-40" y="758" width="1680" height="3" fill="var(--c-stone2)" opacity=".5"/>
    <rect x="-40" y="786" width="1680" height="3" fill="var(--c-stone2)" opacity=".4"/>
    <rect x="-40" y="800" width="1680" height="8" fill="var(--c-stone)"/>
    <rect x="-40" y="800" width="1680" height="3" fill="var(--c-light)" opacity=".5"/>
    <g fill="var(--c-ground2)">${slabs}</g>
    ${palm(96, 794, 0.52, { lean: 0.12 })}
    ${palm(398, 794, 0.48, { flip: true })}
    ${palm(842, 794, 0.52)}
    ${palm(1218, 794, 0.48, { flip: true })}
    ${palm(1590, 794, 0.5)}
    ${lampPost(244, 796, 0.94, { side: 1 })}
    ${lampPost(520, 796, 0.9, { side: -1 })}
    ${lampPost(966, 796, 0.94, { side: 1 })}
    ${lampPost(1330, 796, 0.9, { side: -1 })}
    ${lampPost(1520, 796, 0.88, { side: 1 })}
    ${petitTrain(640, 794, 0.9)}
    <g transform="translate(1086 794)"><ellipse cx="0" cy="1" rx="46" ry="5" fill="var(--c-dark)" opacity=".2"/><rect x="-40" y="-46" width="80" height="46" rx="3" fill="var(--c-white)"/><path d="M-40 -22 H40 V-14 H-40 Z" fill="var(--c-awning)"/><rect x="-34" y="-42" width="28" height="16" rx="2" fill="var(--c-awning2)"/><rect class="win-lit" x="-34" y="-42" width="28" height="16" rx="2"/><rect x="6" y="-42" width="28" height="16" rx="2" fill="var(--c-awning2)"/><path d="M-48 -46 H48 L40 -62 H-40 Z" fill="var(--c-awning)"/><path d="M-40 -62 H-24 L-30 -46 H-46 Z M-8 -62 H8 L4 -46 H-12 Z M24 -62 H40 L36 -46 H20 Z" fill="var(--c-white)" opacity=".8"/><path d="M-48 -46 H48" stroke="var(--c-dark)" stroke-width="2.4" opacity=".35"/><circle cx="-12" cy="-30" r="5" fill="var(--c-parasol)"/><circle cx="0" cy="-30" r="5" fill="var(--c-parasol2)"/><circle cx="12" cy="-30" r="5" fill="var(--c-parasol)"/><circle class="lamp" cx="0" cy="-54" r="3"/><circle class="lamp-glow" cx="0" cy="-54" rx="26" ry="22"/><rect x="-34" y="-8" width="68" height="8" rx="2" fill="var(--c-awning2)"/></g>
    ${chaiseBleue(300, 792, 0.8)}
    ${chaiseBleue(322, 790, 0.8, -1)}
    ${chaiseBleue(1156, 793, 0.78)}
    ${chaiseBleue(1472, 792, 0.8, -1)}
    ${person(58, 794, 0.84, "var(--c-awning)")}
    ${person(156, 794, 0.7, "var(--c-white)")}
    ${person(204, 793, 0.62, "var(--c-rose)")}
    ${person(446, 794, 0.86)}
    ${person(478, 794, 0.72, "var(--c-salmon)")}
    ${person(736, 793, 0.8, "var(--c-awning)")}
    ${person(768, 794, 0.66, "var(--c-ochre)")}
    ${person(918, 794, 0.78)}
    ${person(1024, 794, 0.86, "var(--c-awning)")}
    ${person(1146, 794, 0.7, "var(--c-salmon)")}
    ${person(1288, 794, 0.84)}
    ${person(1366, 794, 0.64, "var(--c-ochre)")}
    ${person(1556, 794, 0.8, "var(--c-awning)")}
    ${person(1616, 794, 0.66)}
    <g transform="translate(1420 793)"><ellipse cx="8" cy="0" rx="30" ry="3" fill="var(--c-dark)" opacity=".2"/><circle cx="-14" cy="-10" r="11" fill="none" stroke="var(--c-dark)" stroke-width="3"/><circle cx="26" cy="-10" r="11" fill="none" stroke="var(--c-dark)" stroke-width="3"/><path d="M-14 -10 L4 -24 H18 L26 -10 M4 -24 L8 -10 M-14 -10 L8 -10 M18 -24 L22 -34 H30" fill="none" stroke="var(--c-dark)" stroke-width="2.8" stroke-linecap="round"/></g>
    ${person(1436, 780, 0.74, "var(--c-accent3)")}
  </g>
  <g id="l-city-front">
    <rect x="-40" y="800" width="1680" height="104" fill="var(--c-sea)"/>
    <rect x="-40" y="800" width="1680" height="26" fill="var(--c-light)" opacity=".2"/>
    <rect x="-40" y="876" width="1680" height="28" fill="var(--c-sea2)" opacity=".55"/>
    <rect x="-40" y="798" width="1680" height="6" fill="var(--c-stone)"/>
    <rect x="-40" y="798" width="1680" height="2" fill="var(--c-light)" opacity=".55"/>
    <path d="M-40 804 H1640" stroke="var(--c-light)" stroke-width="2.4" opacity=".45"/>
    <g fill="none" stroke="var(--c-sea2)" stroke-width="2.4" opacity=".36">
      <path d="M-40 834 Q 260 829 540 835 T 1100 834 T 1640 830"/>
      <path d="M-40 880 Q 320 873 640 881 T 1280 878 T 1640 876"/>
    </g>
    <g fill="none" stroke="var(--water-shine)" stroke-width="2.4" stroke-linecap="round" opacity=".55">
      <path class="water-shimmer" style="--delay:-1s" d="M880 826 H952"/>
      <path class="water-shimmer" style="--delay:-3.2s" d="M1010 862 H1090"/>
      <path class="water-shimmer" style="--delay:-2s" d="M1236 838 H1300"/>
      <path class="water-shimmer" style="--delay:-4.4s" d="M740 876 H810"/>
      <path class="water-shimmer" style="--delay:-1.7s" d="M1408 862 H1486"/>
      <path class="water-shimmer" style="--delay:-5s" d="M640 836 H706"/>
      <path class="water-shimmer" style="--delay:-2.8s" d="M1120 876 H1196"/>
      <path class="water-shimmer" style="--delay:-3.8s" d="M1520 842 H1592"/>
    </g>
    <g class="lights-layer">
      <rect x="268" y="808" width="4" height="40" rx="2" fill="var(--window-glow)" opacity=".3"/>
      <rect x="496" y="808" width="4" height="36" rx="2" fill="var(--window-glow)" opacity=".28"/>
      <rect x="990" y="808" width="4" height="42" rx="2" fill="var(--window-glow)" opacity=".3"/>
      <rect x="1306" y="808" width="4" height="38" rx="2" fill="var(--window-glow)" opacity=".28"/>
      <rect x="1080" y="808" width="56" height="4" rx="2" fill="var(--window-glow)" opacity=".3"/>
    </g>
    <path d="M-40 802 H504 L552 844 C 350 850 140 848 -40 844 Z" fill="var(--c-pebble)"/>
    <path d="M-40 844 C 140 848 350 850 552 844" fill="none" stroke="var(--c-white)" stroke-width="3.4" opacity=".6"/>
    <g fill="var(--c-pebble2)">${pebbles}</g>
    ${beachParasol(120, 834, 0.8, "var(--c-parasol2)", -6)}
    ${beachParasol(300, 840, 0.8, "var(--c-parasol)", 5)}
    ${beachParasol(462, 835, 0.76, "var(--c-awning)", -4)}
    <g transform="translate(170 839) rotate(-8)"><rect x="-22" y="-5" width="44" height="10" rx="4" fill="var(--c-awning)"/><rect x="-22" y="-5" width="14" height="10" rx="4" fill="var(--c-white)" opacity=".85"/></g>
    <g transform="translate(350 843) rotate(6)"><rect x="-22" y="-5" width="44" height="10" rx="4" fill="var(--c-parasol)"/><rect x="-22" y="-5" width="14" height="10" rx="4" fill="var(--c-white)" opacity=".85"/></g>
    ${person(238, 839, 0.64, "var(--c-accent2)")}
    ${person(398, 827, 0.58, "var(--c-salmon)")}
    ${chaiseBleue(496, 832, 0.72, -1)}
    ${sailboat(880, 856, 0.78, { flip: true, dur: 5.4 })}
    ${sailboat(648, 878, 0.56, { dur: 6.4 })}
    <g transform="translate(1186 846)"><g class="city-bob" style="--bob-dur:6.2s"><ellipse cx="0" cy="12" rx="104" ry="7" fill="var(--c-sea2)" opacity=".5"/><path d="M-104 -6 C-88 12 76 14 108 -8 L94 -22 H-92 Z" fill="var(--c-white)"/><path d="M-96 -10 C-66 6 70 6 102 -12" fill="none" stroke="var(--c-awning)" stroke-width="4" opacity=".8"/><rect x="-58" y="-46" width="100" height="22" rx="4" fill="var(--c-white)"/><rect class="win-glass" x="-52" y="-42" width="88" height="11" rx="2"/><rect class="win-lit" x="-52" y="-42" width="88" height="11" rx="2"/><rect x="-40" y="-60" width="62" height="15" rx="4" fill="var(--c-white)"/><rect x="-34" y="-57" width="50" height="8" rx="2" fill="var(--c-awning)" opacity=".82"/><path d="M-30 -60 L-22 -78 H12 L20 -60" fill="none" stroke="var(--c-white)" stroke-width="3"/><path d="M-22 -78 V-92" stroke="var(--c-stone2)" stroke-width="2.4"/><path d="M-22 -92 l15 3.4 l-15 4.4 Z" fill="var(--c-flagr)"/><circle class="lamp" cx="90" cy="-14" r="3.4"/><circle class="lamp-glow" cx="90" cy="-14" rx="22" ry="20"/></g></g>
    <g transform="translate(1420 856)"><ellipse cx="0" cy="6" rx="34" ry="5" fill="var(--c-sea2)" opacity=".4"/><path d="M-30 -4 C-22 6 14 6 32 -6 L24 -12 H-22 Z" fill="var(--c-awning)"/><rect x="-8" y="-16" width="8" height="8" rx="2" fill="var(--c-dark)"/><path d="M6 -10 L10 -26 H16" fill="none" stroke="var(--c-dark)" stroke-width="2.4"/><circle cx="20" cy="4" r="7" fill="var(--c-white)" opacity=".55"/><path d="M28 2 C 38 0 46 4 50 10" fill="none" stroke="var(--c-white)" stroke-width="2.4" opacity=".7"/></g>
    <g fill="none" stroke="var(--c-light)" stroke-width="3.2" stroke-linecap="round"><path d="M600 822 Q 608 812 616 822 Q 624 812 632 822"/><path d="M1290 828 Q 1297 819 1304 828 Q 1311 819 1318 828"/><path d="M1010 878 Q 1016 870 1022 878 Q 1028 870 1034 878"/></g>
    <ellipse id="l-lake-reflection" cx="0" cy="854" rx="64" ry="95" fill="url(#l-glow-reflection)"/>
  </g>`;
}

export const FRANCE_SCENES = [
  {
    id: "paris",
    label: "Paris",
    names: ["paris"],
    country: "FR",
    lat: 48.8566,
    lon: 2.3522,
    radius: 12,
    biome: "mild",
    snowSeason: false,
    snowyPeaks: false,
    petals: true,
    leaves: true,
    reflectionX: [1020, 1380],
    ripples: [{ x: 1100, y: 838, rx: 300, ry: 26, maxR: 34, flat: 0.3 }],
    palette: {
      far: "#9aa8bf",
      far2: "#b5c1d3",
      mid: "#e2d2b4",
      mid2: "#d5c3a2",
      near: "#c5b08f",
      roof: "#5d6d85",
      roof2: "#7d8ca0",
      dark: "#3a3944",
      light: "#f5ecda",
      sacre: "#f1e8d8",
      sacre2: "#c3b8a6",
      accent: "#8a6547",
      accent2: "#b4885f",
      accent3: "#5d4535",
      ground: "#b6a68d",
      ground2: "#95856d",
      water: "#7aa6bf",
      water2: "#456e8d",
      glass: "#7f9bb8",
      awning: "#9c4a3f",
      awning2: "#4f6b52",
      bouq: "#2f5548",
      bouq2: "#436e5c",
      peniche: "#3d5a63",
      peniche2: "#2c444c",
      flagb: "#3d5ba0",
      flagr: "#c9453a"
    },
    art: parisArt
  },
  {
    id: "le-mans",
    label: "Le Mans",
    names: ["le mans", "lemans"],
    country: "FR",
    lat: 48.0061,
    lon: 0.1996,
    radius: 11,
    biome: "mild",
    snowSeason: false,
    snowyPeaks: false,
    petals: true,
    leaves: true,
    reflectionX: null,
    ripples: [{ x: 1000, y: 862, rx: 200, ry: 14, maxR: 26, flat: 0.3 }],
    palette: {
      far: "#9fa6b6",
      far2: "#b8bece",
      stone: "#d8c7a8",
      stone2: "#bda683",
      light: "#f0e4cc",
      dark: "#3a332e",
      roof: "#5d6c81",
      roof2: "#b06c4f",
      plaster: "#eadfc6",
      plaster2: "#ddcdb0",
      timber: "#5a4030",
      rampart: "#b6a182",
      rampart2: "#8c7659",
      ground: "#b9a98b",
      ground2: "#938166",
      water: "#7aa6bf",
      glass: "#7d98b5",
      accent: "#b98a5c",
      accent2: "#d9b787",
      accent3: "#8d6a4d",
      roofShade: "#48566b",
      stained: "#5f86b8",
      flower: "#c9483a",
      flower2: "#e89aa8",
      shutter: "#5f8a74",
      shutter2: "#8a5f4c",
      tram: "#3f7a9a",
      tram2: "#5fb89a",
      tram3: "#eae4d4",
      gold: "#d9b25a"
    },
    art: lemansArt
  },
  {
    id: "strasbourg",
    label: "Strasbourg",
    names: ["strasbourg", "strassburg", "strasbourg grand est"],
    country: "FR",
    lat: 48.5734,
    lon: 7.7521,
    radius: 18,
    biome: "mild",
    snowSeason: false,
    snowyPeaks: false,
    petals: true,
    leaves: true,
    reflectionX: [900, 1280],
    ripples: [{ x: 900, y: 850, rx: 300, ry: 20, maxR: 30, flat: 0.3 }],
    palette: {
      far: "#a7b1c4",
      far2: "#c4cddc",
      roofFar: "#7c7f92",
      sand: "#cf957f",
      sand2: "#b37765",
      sand3: "#e6bca9",
      sandDark: "#7e5046",
      stained: "#6d8cb5",
      plaster: "#efe2c8",
      plaster2: "#e3d1b0",
      plaster3: "#d8c09a",
      plaster4: "#efdcc6",
      timber: "#5b3f30",
      roof: "#a9573f",
      roof2: "#8c4636",
      roof3: "#c17352",
      stone: "#d9c7a8",
      stone2: "#b59f80",
      dark: "#35303a",
      light: "#f8efdc",
      accent2: "#b0483c",
      gold: "#d9b25a",
      ground: "#b9aa90",
      ground2: "#95866d",
      water: "#7aa6bf",
      water2: "#456e8d",
      flower: "#c9463a",
      flower2: "#e58fa0",
      shutter: "#5f7f6a",
      shutter2: "#8a5a48",
      shutter3: "#4a6a86",
      awning: "#a8503c",
      awning2: "#3f6d7a",
      flagr: "#c9453a"
    },
    art: strasbourgArt
  },
  {
    id: "lyon",
    label: "Lyon",
    names: ["lyon"],
    country: "FR",
    lat: 45.764,
    lon: 4.8357,
    radius: 22,
    biome: "mild",
    snowSeason: false,
    snowyPeaks: false,
    petals: true,
    leaves: true,
    reflectionX: [860, 1260],
    ripples: [{ x: 900, y: 856, rx: 300, ry: 20, maxR: 30, flat: 0.3 }],
    palette: {
      far: "#9fa9bc",
      far2: "#bcc6d6",
      hill: "#9aa894",
      hill2: "#7e9179",
      dome: "#7a948c",
      cream: "#f1e3c8",
      ochre: "#d9a878",
      rose: "#d9a18c",
      peach: "#e8c2a0",
      stone: "#e3d4b6",
      stone2: "#c6b08d",
      roof: "#b25e42",
      roof2: "#c97a54",
      roof3: "#8f4a36",
      slate: "#5d6b80",
      dark: "#34323a",
      light: "#f8efdb",
      stained: "#5f80ad",
      accent: "#c99a4e",
      accent2: "#b4473a",
      gold: "#d9b25a",
      ground: "#b9ab92",
      ground2: "#95866d",
      water: "#7aa9c4",
      water2: "#3f6c8c",
      timber: "#5b3f30",
      awning: "#a8503c",
      awning2: "#3f6d7a",
      metal: "#6f7a86",
      white: "#f4ede0",
      shutter: "#7a5a44",
      flower: "#c9463a",
      flower2: "#e58fa0"
    },
    art: lyonArt
  },
  {
    id: "marseille",
    label: "Marseille",
    names: ["marseille", "marseille provence"],
    country: "FR",
    lat: 43.2965,
    lon: 5.3698,
    radius: 20,
    biome: "mediterranean",
    snowSeason: false,
    snowyPeaks: false,
    petals: true,
    leaves: true,
    reflectionX: [880, 1280],
    ripples: [{ x: 900, y: 852, rx: 300, ry: 20, maxR: 30, flat: 0.3 }],
    palette: {
      far2: "#c9d5e0",
      calcaire: "#d9c7a8",
      calcaire2: "#b79f80",
      stone: "#e9dcc4",
      stone2: "#cbb58f",
      basil: "#f6eedd",
      basil2: "#d5c6ae",
      sand: "#d7b48a",
      mucem: "#3d4450",
      cream: "#f0dcba",
      ochre: "#d9a46e",
      rose: "#dba48e",
      roof: "#b5623f",
      roof2: "#8f4a32",
      dome: "#6f8f88",
      gold: "#d9b25a",
      dark: "#33303a",
      light: "#faf1df",
      accent: "#c99a4e",
      accent2: "#b4473a",
      accent3: "#5d7f5c",
      ground: "#c2b294",
      ground2: "#9b8a6e",
      sea: "#4fa6c4",
      sea2: "#2a7a9e",
      timber: "#5b3f30",
      awning: "#a8503c",
      awning2: "#3f6d7a",
      flagb: "#3d5ba0",
      flagr: "#c9453a",
      flagw: "#f2ede2"
    },
    art: marseilleArt
  },
  {
    id: "nice",
    label: "Nice",
    names: ["nice", "nissa"],
    country: "FR",
    lat: 43.7102,
    lon: 7.262,
    radius: 18,
    biome: "mediterranean",
    snowSeason: false,
    snowyPeaks: false,
    petals: true,
    leaves: true,
    reflectionX: [920, 1340],
    ripples: [{ x: 1000, y: 854, rx: 300, ry: 20, maxR: 30, flat: 0.3 }],
    palette: {
      far2: "#c8d4e2",
      hill: "#8aa48c",
      hill2: "#6f8a74",
      cream: "#f0dcc0",
      white: "#f7efe0",
      rose: "#e6b6a4",
      salmon: "#e09a80",
      ochre: "#e0b87a",
      peach: "#eec4a2",
      stone: "#d9cdb8",
      stone2: "#b8aa94",
      roof: "#b5644a",
      roof2: "#96503a",
      slate: "#5d6b80",
      dome: "#c9806f",
      dome2: "#6f9a86",
      dark: "#34323c",
      light: "#fbf3e4",
      accent: "#c99a4e",
      accent2: "#3f7fa8",
      accent3: "#4f8a6a",
      gold: "#d9b25a",
      awning: "#3f7fa8",
      awning2: "#e7dcc6",
      parasol: "#e8b84a",
      parasol2: "#c96a5a",
      ground: "#d3c8b4",
      ground2: "#aca08a",
      pebble: "#cdc2ae",
      pebble2: "#a89c88",
      palais: "#f2d8bd",
      sea: "#3fa6c6",
      sea2: "#23789c",
      water2: "#23789c",
      chair: "#2f6fa8",
      flagb: "#3d5ba0",
      flagr: "#c9453a"
    },
    art: niceArt
  }
];
