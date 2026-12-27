import { rng, n, facade, skyline, ridge, hill, roundTree, blossomTree, palm, conifer, bush, lampPost, puddles, person, sailboat, cypress } from "./cityscape-kit.js";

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

function tokyoArt() {
  const random = rng(1868);
  const leafTree = (x, base, s) => {
    const delay = -((x * 0.013) % 4).toFixed(2);
    return `<g transform="translate(${n(x)} ${n(base)}) scale(${n(s)})"><g class="tree-sway" style="--delay:${delay}s"><ellipse cx="2" cy="2" rx="46" ry="8" fill="var(--c-dark)" opacity=".22"/><path d="M-7 0 C-4 -32 -6 -58 -3 -86 L5 -86 C8 -58 6 -32 10 0 Z" fill="var(--trunk)"/><path d="M1 -84 C3 -58 5 -32 8 -2 L5 0 C6 -32 3 -58 1 -84 Z" fill="var(--trunk-dark)" opacity=".5"/><circle cx="-28" cy="-86" r="30" fill="var(--c-leaf2)"/><circle cx="28" cy="-90" r="32" fill="var(--c-leaf)"/><circle cx="0" cy="-118" r="34" fill="var(--c-leaf)"/><circle cx="-6" cy="-92" r="30" fill="var(--c-leaf2)"/><circle cx="14" cy="-122" r="20" fill="var(--c-leaf3)"/><circle cx="-16" cy="-128" r="13" fill="var(--c-leaf3)" opacity=".75"/></g></g>`;
  };
  const cherryTree = (x, base, s) => {
    const delay = -((x * 0.011) % 3.4).toFixed(2);
    return `<g transform="translate(${n(x)} ${n(base)}) scale(${n(s)})"><g class="tree-sway" style="--delay:${delay}s"><ellipse cx="2" cy="2" rx="44" ry="8" fill="var(--c-dark)" opacity=".2"/><path d="M-8 0 C-4 -28 -12 -50 -20 -68 M6 0 C4 -32 8 -54 18 -74 M-2 -42 C-20 -50 -34 -62 -40 -78 M4 -52 C20 -58 32 -70 38 -84" fill="none" stroke="var(--trunk-dark)" stroke-width="7" stroke-linecap="round"/><circle cx="-32" cy="-92" r="30" fill="var(--c-petal)"/><circle cx="28" cy="-98" r="32" fill="var(--c-petal)"/><circle cx="-4" cy="-120" r="34" fill="var(--c-petal)"/><circle cx="-12" cy="-92" r="26" fill="var(--c-petal2)"/><circle cx="14" cy="-124" r="20" fill="var(--c-cream)" opacity=".6"/><circle cx="30" cy="-90" r="18" fill="var(--c-petal2)"/><circle cx="-26" cy="-116" r="13" fill="var(--c-cream)" opacity=".55"/></g></g>`;
  };
  const bldg = (x, base, w, h, fill, glassFill, seed, o = {}) => {
    const top = base - h;
    let out = `<rect x="${n(x)}" y="${n(top)}" width="${n(w)}" height="${n(h)}" fill="${fill}"/>`;
    out += `<rect x="${n(x + w * 0.82)}" y="${n(top)}" width="${n(w * 0.18)}" height="${n(h)}" fill="var(--c-dark)" opacity=".16"/>`;
    out += `<rect x="${n(x)}" y="${n(top)}" width="${n(w * 0.14)}" height="${n(h)}" fill="var(--c-light)" opacity=".24"/>`;
    out += `<rect x="${n(x + 2)}" y="${n(top - 5)}" width="${n(w - 4)}" height="7" fill="${fill}"/>`;
    if (o.crown === "tank") {
      out += `<rect x="${n(x + w * 0.54)}" y="${n(top - 30)}" width="${n(w * 0.28)}" height="18" rx="2" fill="var(--c-mid2)"/>`;
      out += `<rect x="${n(x + w * 0.56)}" y="${n(top - 35)}" width="${n(w * 0.24)}" height="6" fill="var(--c-dark)" opacity=".45"/>`;
      out += `<path d="M${n(x + w * 0.6)} ${n(top - 12)} v12 M${n(x + w * 0.76)} ${n(top - 12)} v12" stroke="var(--c-steel2)" stroke-width="2.4"/>`;
    } else if (o.crown === "antenna") {
      out += `<rect x="${n(x + w * 0.22)}" y="${n(top - 12)}" width="${n(w * 0.3)}" height="13" fill="${fill}"/>`;
      out += `<path d="M${n(x + w * 0.34)} ${n(top - 12)} V${n(top - 54)}" stroke="var(--c-steel2)" stroke-width="2.6"/>`;
      out += `<path d="M${n(x + w * 0.34 - 8)} ${n(top - 38)} H${n(x + w * 0.34 + 8)} M${n(x + w * 0.34 - 5)} ${n(top - 48)} H${n(x + w * 0.34 + 5)}" stroke="var(--c-steel2)" stroke-width="2"/>`;
      out += `<circle class="lamp" cx="${n(x + w * 0.34)}" cy="${n(top - 56)}" r="3"/>`;
    } else if (o.crown === "step") {
      out += `<rect x="${n(x + w * 0.18)}" y="${n(top - 14)}" width="${n(w * 0.64)}" height="16" fill="${fill}"/>`;
      out += `<rect x="${n(x + w * 0.32)}" y="${n(top - 28)}" width="${n(w * 0.36)}" height="15" fill="${glassFill}"/>`;
    } else if (o.crown === "slant") {
      out += `<path d="M${n(x)} ${n(top + 1)} L${n(x + w)} ${n(top - 18)} V${n(top + 2)} Z" fill="${glassFill}"/>`;
    }
    const gx = x + w * 0.1;
    const gw = w * 0.8;
    const gy = top + 12;
    const gh = h - 26;
    out += `<rect x="${n(gx)}" y="${n(gy)}" width="${n(gw)}" height="${n(gh)}" fill="${glassFill}" opacity=".72"/>`;
    out += `<rect x="${n(gx)}" y="${n(gy)}" width="${n(gw)}" height="${n(gh * 0.36)}" fill="var(--c-light)" opacity=".22"/>`;
    const cols = Math.max(2, Math.floor(gw / 11));
    const rows = Math.max(2, Math.floor(gh / 18));
    out += facade(gx, gy, gw, gh, { cols, rows, mx: 3, my: 3, gx: 3, gy: 4, lit: 0.46, seed });
    out += `<g class="lights-layer">${facade(gx, gy, gw, gh, { cols, rows, mx: 3, my: 3, gx: 3, gy: 4, lit: 0.78, seed: seed + 5 })}</g>`;
    for (let i = 1; i < 4; i += 1) out += `<path d="M${n(gx)} ${n(gy + (gh * i) / 4)} H${n(gx + gw)}" stroke="var(--c-steel2)" stroke-width="1.8" opacity=".38"/>`;
    if (o.sign) {
      const sw = 13;
      const sh = Math.min(86, h * 0.56);
      const sx = o.signSide === "left" ? x - 7 : x + w - 6;
      const sy = top + 14;
      out += `<rect x="${n(sx)}" y="${n(sy)}" width="${sw}" height="${n(sh)}" rx="2.5" fill="var(--c-sign)"/>`;
      out += `<rect class="neon" x="${n(sx + 1.5)}" y="${n(sy + 2)}" width="${sw - 3}" height="${n(sh - 4)}" rx="2" fill="${o.sign}"/>`;
      const count = Math.floor((sh - 8) / 15);
      for (let i = 0; i < count; i += 1) out += `<rect x="${n(sx + 3.4)}" y="${n(sy + 7 + i * 15)}" width="${sw - 6.8}" height="8" rx="1.6" fill="var(--c-cream)" opacity=".86"/>`;
      out += `<g class="lights-layer"><rect x="${n(sx - 5)}" y="${n(sy - 5)}" width="${sw + 10}" height="${n(sh + 10)}" rx="4" fill="var(--window-glow)" opacity=".24"/></g>`;
    }
    if (o.board) {
      const bx = x + w * 0.08;
      const bw = w * 0.84;
      out += `<rect x="${n(bx)}" y="${n(top + 26)}" width="${n(bw)}" height="18" rx="2" fill="var(--c-sign)"/>`;
      out += `<rect class="neon" x="${n(bx + 3)}" y="${n(top + 29)}" width="${n(bw - 6)}" height="12" rx="1.6" fill="${o.board}"/>`;
    }
    return out;
  };
  const taxi = (x, y, s, flip) => `<g transform="translate(${x} ${y}) scale(${flip * s} ${s})">
      <ellipse cx="0" cy="8" rx="76" ry="6" fill="var(--c-dark)" opacity=".26"/>
      <path d="M-70 0 C -72 -18 -66 -30 -50 -32 L -30 -50 C -10 -56 24 -56 42 -48 L 62 -32 C 74 -28 76 -16 72 0 Z" fill="var(--c-dark)"/>
      <path d="M-30 -48 C -12 -53 22 -53 40 -46 L 54 -32 H -44 Z" fill="var(--c-glass)"/>
      <path d="M-44 -32 H 54" stroke="var(--c-accent2)" stroke-width="4" opacity=".9"/>
      <rect x="-14" y="-66" width="30" height="10" rx="4" fill="var(--c-accent2)"/>
      <rect class="lamp" x="-7" y="-64" width="16" height="6" rx="2"/>
      <path d="M54 -34 L66 -30 L62 -18 H50 Z" fill="var(--c-glass)"/>
      <circle cx="-46" cy="2" r="13" fill="var(--c-dark)"/><circle cx="-46" cy="2" r="6" fill="var(--c-light)"/>
      <circle cx="48" cy="2" r="13" fill="var(--c-dark)"/><circle cx="48" cy="2" r="6" fill="var(--c-light)"/>
      <g class="win-lit"><rect x="-26" y="-46" width="14" height="11" rx="2"/><rect x="2" y="-46" width="14" height="11" rx="2"/></g>
      <circle class="lamp" cx="70" cy="-12" r="4"/>
    </g>`;
  const bus = (x, y, s, flip) => `<g transform="translate(${x} ${y}) scale(${flip * s} ${s})">
      <ellipse cx="0" cy="4" rx="132" ry="9" fill="var(--c-dark)" opacity=".28"/>
      <rect x="-122" y="-70" width="244" height="66" rx="10" fill="var(--c-green)"/>
      <rect x="-122" y="-44" width="244" height="14" fill="var(--c-cream)"/>
      <rect x="-122" y="-70" width="244" height="8" rx="4" fill="var(--c-light)" opacity=".35"/>
      <path d="M-114 -30 H114 V-4 H-114 Z" fill="var(--c-cream)" opacity=".85"/>
      <g class="win-glass"><rect x="-106" y="-62" width="30" height="20" rx="3"/><rect x="-72" y="-62" width="30" height="20" rx="3"/><rect x="-38" y="-62" width="30" height="20" rx="3"/><rect x="-4" y="-62" width="30" height="20" rx="3"/><rect x="30" y="-62" width="30" height="20" rx="3"/><rect x="64" y="-62" width="30" height="20" rx="3"/><rect x="98" y="-62" width="16" height="20" rx="3"/></g>
      <g class="win-lit"><rect x="-106" y="-62" width="30" height="20" rx="3"/><rect x="-72" y="-62" width="30" height="20" rx="3"/><rect x="-38" y="-62" width="30" height="20" rx="3"/><rect x="-4" y="-62" width="30" height="20" rx="3"/><rect x="30" y="-62" width="30" height="20" rx="3"/><rect x="64" y="-62" width="30" height="20" rx="3"/></g>
      <path d="M-86 -30 V-4 M-22 -30 V-4 M44 -30 V-4" stroke="var(--c-green)" stroke-width="3" opacity=".75"/>
      <rect x="-56" y="-82" width="112" height="12" rx="4" fill="var(--c-cream)"/>
      <rect x="-40" y="-80" width="56" height="8" rx="2" fill="var(--c-accent2)"/>
      <path d="M-122 -18 H122" stroke="var(--c-dark)" stroke-width="3" opacity=".45"/>
      <circle cx="-82" cy="-2" r="17" fill="var(--c-dark)"/><circle cx="-82" cy="-2" r="8" fill="var(--c-stone2)"/>
      <circle cx="78" cy="-2" r="17" fill="var(--c-dark)"/><circle cx="78" cy="-2" r="8" fill="var(--c-stone2)"/>
      <circle class="lamp" cx="116" cy="-16" r="4.4"/>
      <path d="M-128 -36 H-122 V-10 H-128 Z" fill="var(--c-arch)"/>
    </g>`;
  const vending = (x, base, s, fill) => `<g transform="translate(${n(x)} ${n(base)}) scale(${s})">
      <ellipse cx="0" cy="2" rx="28" ry="5" fill="var(--c-dark)" opacity=".24"/>
      <rect x="-22" y="-74" width="44" height="74" rx="4" fill="${fill}"/>
      <rect x="-22" y="-74" width="44" height="6" rx="3" fill="var(--c-light)" opacity=".4"/>
      <rect class="win-glass" x="-17" y="-66" width="34" height="34" rx="2"/>
      <rect class="win-lit" x="-17" y="-66" width="34" height="34" rx="2"/>
      <g fill="var(--c-light)" opacity=".85"><rect x="-14" y="-62" width="6" height="10" rx="1.4"/><rect x="-5" y="-62" width="6" height="10" rx="1.4"/><rect x="4" y="-62" width="6" height="10" rx="1.4"/><rect x="-14" y="-48" width="6" height="10" rx="1.4"/><rect x="-5" y="-48" width="6" height="10" rx="1.4"/><rect x="4" y="-48" width="6" height="10" rx="1.4"/></g>
      <rect x="-15" y="-26" width="30" height="7" rx="2" fill="var(--c-dark)" opacity=".6"/>
      <rect x="-15" y="-14" width="30" height="8" rx="2" fill="var(--c-dark)" opacity=".45"/>
      <circle class="lamp" cx="14" cy="-56" r="2.4"/>
    </g>`;
  const yatai = `<g transform="translate(1342 868)">
      <ellipse cx="0" cy="6" rx="82" ry="8" fill="var(--c-dark)" opacity=".26"/>
      <rect x="-66" y="-44" width="132" height="42" rx="4" fill="var(--c-wood)"/>
      <rect x="-62" y="-40" width="124" height="8" fill="var(--c-cream)" opacity=".35"/>
      <path d="M-30 -44 V-56 M0 -44 V-58 M30 -44 V-56" stroke="var(--c-cream)" stroke-width="3" opacity=".4"/>
      <g fill="var(--c-accent)"><path d="M-74 -46 H74 L52 -74 H-52 Z"/></g>
      <path d="M-74 -46 H74" stroke="var(--c-cream)" stroke-width="4"/>
      <path d="M-52 -74 H52" stroke="var(--c-dark)" stroke-width="3" opacity=".35"/>
      <path d="M-42 -74 V-46 M-14 -74 V-46 M14 -74 V-46 M42 -74 V-46" stroke="var(--c-cream)" stroke-width="2.6" opacity=".5"/>
      <rect x="-18" y="-46" width="36" height="22" rx="2" fill="var(--c-dark)" opacity=".35"/>
      <ellipse class="lamp-glow" cx="-44" cy="-70" rx="24" ry="24"/><ellipse class="lamp-glow" cx="44" cy="-70" rx="24" ry="24"/>
      <ellipse cx="-44" cy="-70" rx="8" ry="10" fill="var(--c-accent2)"/><rect x="-48" y="-82" width="8" height="3.4" fill="var(--c-dark)"/><rect x="-48" y="-60" width="8" height="3.4" fill="var(--c-dark)"/>
      <ellipse cx="44" cy="-70" rx="8" ry="10" fill="var(--c-accent2)"/><rect x="40" y="-82" width="8" height="3.4" fill="var(--c-dark)"/><rect x="40" y="-60" width="8" height="3.4" fill="var(--c-dark)"/>
      <ellipse cx="-6" cy="-48" rx="14" ry="6" fill="var(--c-cream)"/><ellipse cx="16" cy="-48" rx="14" ry="6" fill="var(--c-cream)"/>
      <path d="M-8 -54 q 5 -11 0 -22 M12 -56 q 5 -11 0 -22" stroke="var(--c-light)" stroke-width="2.8" fill="none" opacity=".55" stroke-linecap="round"/>
      <circle cx="-52" cy="2" r="12" fill="var(--c-dark)"/><circle cx="-52" cy="2" r="5" fill="var(--c-light)"/>
      <circle cx="52" cy="2" r="12" fill="var(--c-dark)"/><circle cx="52" cy="2" r="5" fill="var(--c-light)"/>
      <path d="M-104 -28 H-88 V-8 H-104 Z M-98 -28 V-8" stroke="var(--c-dark)" stroke-width="0" fill="var(--c-wood)"/>
      <rect x="-108" y="-28" width="16" height="5" rx="2" fill="var(--c-accent2)"/><path d="M-104 -8 V8 M-96 -8 V8" stroke="var(--c-dark)" stroke-width="3.4" stroke-linecap="round"/>
      <rect x="84" y="-28" width="16" height="5" rx="2" fill="var(--c-accent2)"/><path d="M88 -8 V8 M96 -8 V8" stroke="var(--c-dark)" stroke-width="3.4" stroke-linecap="round"/>
    </g>`;
  const towerLights = `<circle class="lamp" cx="1168" cy="292" r="4.6"/><circle class="lamp" cx="1168" cy="506" r="4.4"/><circle class="lamp" cx="1168" cy="432" r="4"/>`;
  let fujiLines = "";
  for (let i = 0; i < 7; i += 1) fujiLines += `<path d="M${n(402 + i * 10)} ${n(352 + i * 8)} L${n(300 + i * 46)} 738" stroke="var(--c-fuji2)" stroke-width="3" opacity=".22"/>`;
  let petals = "";
  for (let i = 0; i < 34; i += 1) petals += `<ellipse cx="${n(30 + random() * 1540)}" cy="${n(800 + random() * 96)}" rx="${n(3 + random() * 3)}" ry="${n(1.4 + random() * 1.2)}" fill="var(--c-petal)" opacity=".8"/>`;
  let roadMarks = "";
  for (let i = 0; i < 12; i += 1) roadMarks += `<rect x="${n(-10 + i * 146)}" y="800" width="74" height="5" rx="2.4" fill="var(--c-roadLine)" opacity=".5"/>`;
  let zebra = "";
  for (let i = 0; i < 9; i += 1) zebra += `<rect x="${n(772 + i * 32)}" y="772" width="17" height="62" fill="var(--c-roadLine)" opacity=".82" transform="skewX(-12)"/>`;
  let zebraDiagA = "";
  for (let i = 0; i < 6; i += 1) zebraDiagA += `<rect x="${n(790 + i * 36)}" y="778" width="15" height="58" fill="var(--c-roadLine)" opacity=".62" transform="rotate(24 ${n(798 + i * 36)} 808)"/>`;
  let zebraDiagB = "";
  for (let i = 0; i < 6; i += 1) zebraDiagB += `<rect x="${n(800 + i * 36)}" y="784" width="15" height="52" fill="var(--c-roadLine)" opacity=".42" transform="rotate(-24 ${n(808 + i * 36)} 808)"/>`;
  let sidewalkTiles = "";
  for (let i = 0; i < 9; i += 1) sidewalkTiles += `<path d="M-40 ${n(846 + i * 7)} H1640" stroke="var(--c-ground2)" stroke-width="${n(1.6 + i * 0.24)}" opacity=".35"/>`;
  for (let j = 0; j < 15; j += 1) sidewalkTiles += `<path d="M${n(j * 118 - 20)} 840 L${n(j * 136 - 60)} 900" stroke="var(--c-ground2)" stroke-width="2" opacity=".3"/>`;
  let curbJoints = "";
  for (let i = 0; i < 20; i += 1) curbJoints += `<path d="M${n(i * 88)} 744 V752" stroke="var(--c-stone2)" stroke-width="2" opacity=".55"/>`;
  let stationBands = "";
  for (let i = 0; i < 12; i += 1) stationBands += `<rect x="${n(184 + i * 24)}" y="694" width="10" height="14" rx="2" fill="var(--c-dark)" opacity=".55"/>`;
  let stationWindows = "";
  for (let i = 0; i < 10; i += 1) stationWindows += `<rect x="${n(190 + i * 28)}" y="670" width="16" height="16" rx="2"/>`;
  let stationLit = "";
  for (let i = 0; i < 10; i += 1) if (i % 3 !== 1) stationLit += `<rect x="${n(190 + i * 28)}" y="670" width="16" height="16" rx="2"/>`;
  let towerBraces = "";
  const bracePairs = [[1112, 724, 1216, 688], [1224, 724, 1118, 688], [1118, 688, 1210, 654], [1220, 688, 1126, 654], [1126, 654, 1204, 624], [1214, 654, 1134, 624], [1134, 624, 1200, 596], [1204, 624, 1140, 596]];
  for (const [x1, y1, x2, y2] of bracePairs) towerBraces += `<path d="M${x1} ${y1} L${x2} ${y2}"/>`;
  for (const [x1, y1, x2, y2] of [[1152, 560, 1184, 520], [1184, 560, 1156, 520], [1156, 520, 1180, 500], [1180, 520, 1160, 500]]) towerBraces += `<path d="M${x1} ${y1} L${x2} ${y2}"/>`;
  return `
  <g id="l-city-back">
    <path d="M170 744 C 284 668 342 500 386 336 L 410 326 L 444 326 L 468 336 C 512 500 570 668 684 744 Z" fill="var(--c-fuji)"/>
    <g>${fujiLines}</g>
    <path d="M444 326 L468 336 C 512 500 570 668 684 744 L 596 744 C 548 640 500 520 468 400 Z" fill="var(--c-fuji2)" opacity=".34"/>
    <g id="l-city-snow-far" fill="var(--snow)">
      <path d="M386 336 L410 326 L444 326 L468 336 L496 414 C 482 400 472 426 458 406 C 446 430 434 406 420 424 C 408 404 396 428 384 412 C 372 398 364 420 350 410 Z"/>
      <path d="M404 332 L420 356 L434 334 L448 360 L420 372 Z" fill="var(--c-fuji2)" opacity=".18"/>
    </g>
    ${ridge([[-40, 700], [140, 678], [360, 692], [560, 700], [700, 676], [900, 664], [1120, 682], [1360, 656], [1520, 678], [1640, 670]], 800, "var(--c-far2)", { opacity: 0.55 })}
    ${hill([[680, 744], [840, 690], [1020, 660], [1200, 676], [1400, 644], [1640, 668]], 744, "var(--c-leaf2)", { opacity: 0.7 })}
  </g>
  <g id="l-city-far">
    ${bldg(690, 744, 62, 112, "var(--c-mid2)", "var(--c-glass)", 701, { crown: "tank", sign: "var(--c-neonB)", signSide: "left" })}
    ${bldg(748, 744, 58, 154, "var(--c-mid)", "var(--c-glass2)", 702, { crown: "step" })}
    ${bldg(804, 744, 46, 96, "var(--c-stone)", "var(--c-glass)", 703, { crown: "slant", board: "var(--c-neonC)" })}
    ${bldg(850, 744, 54, 188, "var(--c-mid2)", "var(--c-glass)", 704, { crown: "antenna" })}
    ${bldg(902, 744, 52, 138, "var(--c-mid)", "var(--c-glass2)", 705, { sign: "var(--c-neonA)" })}
    ${bldg(952, 744, 64, 216, "var(--c-stone2)", "var(--c-glass)", 706, { crown: "step", board: "var(--c-neonB)" })}
    ${bldg(1018, 744, 50, 166, "var(--c-mid2)", "var(--c-glass2)", 707, { sign: "var(--c-neonC)", signSide: "left" })}
    ${bldg(1074, 744, 58, 204, "var(--c-mid)", "var(--c-glass)", 708, { crown: "tank" })}
    ${bldg(1224, 744, 56, 176, "var(--c-mid2)", "var(--c-glass2)", 709, { sign: "var(--c-neonA)" })}
    ${bldg(1280, 744, 48, 128, "var(--c-stone)", "var(--c-glass)", 710, { crown: "slant", board: "var(--c-neonB)" })}
    ${bldg(1328, 744, 60, 220, "var(--c-mid)", "var(--c-glass2)", 711, { crown: "step", sign: "var(--c-neonC)" })}
    ${bldg(1388, 744, 52, 158, "var(--c-mid2)", "var(--c-glass)", 712, { crown: "antenna" })}
    ${bldg(1440, 744, 64, 196, "var(--c-stone2)", "var(--c-glass2)", 713, { board: "var(--c-neonA)" })}
    ${bldg(1504, 744, 54, 134, "var(--c-mid)", "var(--c-glass)", 714, { crown: "tank", sign: "var(--c-neonB)", signSide: "left" })}
    ${bldg(1558, 744, 66, 170, "var(--c-mid2)", "var(--c-glass2)", 715, { crown: "step" })}
    <g>
      <ellipse class="lamp-glow" cx="1168" cy="430" rx="120" ry="160" opacity=".55"/>
      <path d="M1088 744 Q 1128 630 1144 560 L1156 500 H1180 L1192 560 Q 1208 630 1248 744 H1224 Q 1192 640 1180 570 H1156 Q 1144 640 1112 744 Z" fill="var(--c-tower)"/>
      <path d="M1112 744 Q 1144 640 1156 570 H1166 Q 1152 640 1126 744 Z" fill="var(--c-tower2)" opacity=".7"/>
      <path d="M1088 744 Q 1128 630 1144 560 H1152 Q 1136 634 1104 744 Z" fill="var(--c-light)" opacity=".28"/>
      <g fill="none" stroke="var(--c-light)" stroke-width="2.8" opacity=".6">${towerBraces}</g>
      <g fill="var(--c-light)" opacity=".8"><path d="M1108 664 L1127 664 L1129 678 L1104 678 Z"/><path d="M1209 664 L1228 664 L1232 678 L1207 678 Z"/><path d="M1120 604 L1136 604 L1138 616 L1117 616 Z"/><path d="M1200 604 L1216 604 L1219 616 L1198 616 Z"/></g>
      <rect x="1132" y="536" width="72" height="22" rx="4" fill="var(--c-light)"/>
      <rect x="1132" y="536" width="72" height="6" rx="3" fill="var(--c-tower)"/>
      <g class="win-glass"><rect x="1138" y="544" width="9" height="10" rx="1.5"/><rect x="1150" y="544" width="9" height="10" rx="1.5"/><rect x="1162" y="544" width="9" height="10" rx="1.5"/><rect x="1174" y="544" width="9" height="10" rx="1.5"/><rect x="1186" y="544" width="9" height="10" rx="1.5"/></g>
      <g class="win-lit"><rect x="1138" y="544" width="9" height="10" rx="1.5"/><rect x="1150" y="544" width="9" height="10" rx="1.5"/><rect x="1162" y="544" width="9" height="10" rx="1.5"/><rect x="1174" y="544" width="9" height="10" rx="1.5"/><rect x="1186" y="544" width="9" height="10" rx="1.5"/></g>
      <rect x="1140" y="490" width="56" height="26" rx="4" fill="var(--c-light)"/>
      <rect x="1140" y="490" width="56" height="6" rx="3" fill="var(--c-tower)"/>
      <g class="win-glass"><rect x="1146" y="498" width="10" height="11" rx="1.5"/><rect x="1159" y="498" width="10" height="11" rx="1.5"/><rect x="1172" y="498" width="10" height="11" rx="1.5"/></g>
      <g class="win-lit"><rect x="1146" y="498" width="10" height="11" rx="1.5"/><rect x="1159" y="498" width="10" height="11" rx="1.5"/><rect x="1172" y="498" width="10" height="11" rx="1.5"/></g>
      <path d="M1156 490 L1160 440 H1176 L1180 490 Z" fill="var(--c-tower)"/>
      <path d="M1156 490 L1160 440 H1164 L1162 490 Z" fill="var(--c-light)" opacity=".25"/>
      <rect x="1150" y="418" width="36" height="24" rx="3" fill="var(--c-light)"/>
      <rect x="1150" y="418" width="36" height="5" rx="2.5" fill="var(--c-tower)"/>
      <g class="win-lit"><rect x="1155" y="425" width="7" height="9" rx="1.5"/><rect x="1165" y="425" width="7" height="9" rx="1.5"/><rect x="1175" y="425" width="6" height="9" rx="1.5"/></g>
      <path d="M1164 418 L1166 392 H1170 L1172 418 Z" fill="var(--c-tower)"/>
      <path d="M1168 392 V292" stroke="var(--c-tower)" stroke-width="3.6"/>
      <path d="M1164 356 H1172 M1165 336 H1171" stroke="var(--c-light)" stroke-width="2.6" opacity=".7"/>
      <path d="M1164 392 L1168 372 L1172 392 Z" fill="var(--c-tower2)"/>
      <g>${towerLights}</g>
    </g>
  </g>
  <g id="l-city-mid">
    <ellipse class="lamp-glow" cx="240" cy="650" rx="150" ry="100" opacity=".45"/>
    <g>
      <rect x="176" y="664" width="294" height="80" fill="var(--c-station)"/>
      <rect x="176" y="664" width="294" height="7" fill="var(--c-light)" opacity=".45"/>
      <rect x="176" y="694" width="294" height="4" fill="var(--c-light)" opacity=".6"/>
      <rect x="176" y="726" width="294" height="18" fill="var(--c-stone2)"/>
      <rect x="176" y="726" width="294" height="4" fill="var(--c-light)" opacity=".4"/>
      <rect x="440" y="664" width="30" height="80" fill="var(--c-dark)" opacity=".14"/>
      <g>${stationBands}</g>
      <g class="win-glass">${stationWindows}</g>
      <g class="win-lit">${stationLit}</g>
      <rect x="276" y="618" width="94" height="126" fill="var(--c-station)"/>
      <rect x="276" y="618" width="94" height="7" fill="var(--c-light)" opacity=".5"/>
      <rect x="276" y="694" width="94" height="4" fill="var(--c-light)" opacity=".6"/>
      <path d="M278 620 C 278 588 302 574 314 560 H 332 C 344 574 368 588 368 620 Z" fill="var(--c-roof)"/>
      <path d="M286 618 C 288 594 304 580 314 566 C 304 584 296 598 294 618 Z" fill="var(--c-light)" opacity=".25"/>
      <rect x="314" y="560" width="18" height="12" fill="var(--c-roof2)"/>
      <path d="M323 560 V540" stroke="var(--c-accent2)" stroke-width="2.8"/><circle cx="323" cy="537" r="4" fill="var(--c-accent2)"/>
      <circle cx="323" cy="600" r="11" fill="var(--c-cream)"/><circle cx="323" cy="600" r="11" fill="none" stroke="var(--c-accent2)" stroke-width="2.4"/>
      <path d="M323 600 V593 M323 600 L329 603" stroke="var(--c-dark)" stroke-width="2" stroke-linecap="round"/>
      <path d="M302 634 V656 H344 V634 Z" fill="var(--c-cream)" opacity=".75"/>
      <path d="M288 630 C 292 614 302 600 308 590 H 314 V630 Z M358 630 C 354 614 344 600 338 590 H 332 V630 Z" fill="var(--c-station)"/>
      <path d="M268 640 H 378" stroke="var(--c-roof2)" stroke-width="5"/>
      <rect x="300" y="646" width="46" height="13" rx="2" fill="var(--c-cream)"/><rect x="305" y="649" width="36" height="6" rx="1.5" fill="var(--c-dark)" opacity=".6"/>
      <g fill="var(--c-arch)"><path d="M292 744 V712 Q 300 696 308 712 V744 Z"/><path d="M314 744 V706 Q 323 688 332 706 V744 Z"/><path d="M338 744 V712 Q 346 696 354 712 V744 Z"/></g>
      <g class="win-lit"><path d="M294 744 V714 Q 300 702 306 714 V744 Z"/><path d="M316 744 V708 Q 323 694 330 708 V744 Z"/><path d="M340 744 V714 Q 346 702 352 714 V744 Z"/></g>
      <path d="M282 704 H 364 L 372 696 H 274 Z" fill="var(--c-cream)"/>
      <path d="M278 700 H 368" stroke="var(--c-roof2)" stroke-width="3"/>
      <ellipse class="lamp-glow" cx="323" cy="694" rx="44" ry="44"/>
      <g>
        <rect x="212" y="638" width="44" height="26" fill="var(--c-station)"/>
        <path d="M210 640 C 210 620 226 612 234 604 C 242 612 258 620 258 640 Z" fill="var(--c-roof)"/>
        <rect x="230" y="604" width="8" height="8" fill="var(--c-roof2)"/>
        <g class="win-lit"><rect x="220" y="646" width="9" height="12" rx="2"/><rect x="238" y="646" width="9" height="12" rx="2"/></g>
        <rect x="392" y="638" width="44" height="26" fill="var(--c-station)"/>
        <path d="M390 640 C 390 620 406 612 414 604 C 422 612 438 620 438 640 Z" fill="var(--c-roof)"/>
        <rect x="410" y="604" width="8" height="8" fill="var(--c-roof2)"/>
        <g class="win-lit"><rect x="400" y="646" width="9" height="12" rx="2"/><rect x="418" y="646" width="9" height="12" rx="2"/></g>
      </g>
    </g>
    <g>
      <ellipse class="lamp-glow" cx="922" cy="640" rx="130" ry="90" opacity=".5"/>
      <rect x="826" y="552" width="194" height="192" fill="var(--c-screen)"/>
      <rect x="826" y="552" width="194" height="7" fill="var(--c-light)" opacity=".3"/>
      <rect x="1010" y="552" width="10" height="192" fill="var(--c-dark)" opacity=".3"/>
      <rect x="838" y="566" width="170" height="118" rx="3" fill="var(--c-screen2)"/>
      <rect x="842" y="570" width="162" height="110" rx="2" fill="var(--c-dark)" opacity=".4"/>
      <g class="neon">
        <rect x="845" y="573" width="156" height="104" rx="1.5" fill="var(--c-neonB)"/>
        <rect x="845" y="573" width="156" height="44" fill="var(--c-neonA)"/>
        <circle cx="898" cy="612" r="24" fill="var(--c-neonC)"/>
        <rect x="932" y="596" width="60" height="11" rx="3" fill="var(--c-cream)"/>
        <rect x="932" y="615" width="44" height="8" rx="3" fill="var(--c-cream)" opacity=".85"/>
        <rect x="856" y="640" width="136" height="9" rx="3" fill="var(--c-cream)" opacity=".85"/>
        <rect x="856" y="656" width="94" height="9" rx="3" fill="var(--c-cream)" opacity=".65"/>
        <circle cx="960" cy="660" r="10" fill="var(--c-neonC)"/>
      </g>
      <rect x="838" y="566" width="170" height="118" rx="3" fill="none" stroke="var(--c-steel2)" stroke-width="5"/>
      <rect x="846" y="692" width="154" height="12" rx="2" fill="var(--c-accent)" opacity=".85"/>
      <rect x="846" y="692" width="154" height="12" rx="2" class="neon" fill="var(--c-neonC)"/>
      <rect x="838" y="710" width="168" height="34" fill="var(--c-mid2)"/>
      <g class="win-glass"><rect x="844" y="715" width="24" height="24" rx="2"/><rect x="872" y="715" width="24" height="24" rx="2"/><rect x="900" y="715" width="24" height="24" rx="2"/><rect x="928" y="715" width="24" height="24" rx="2"/><rect x="956" y="715" width="24" height="24" rx="2"/><rect x="984" y="715" width="16" height="24" rx="2"/></g>
      <g class="win-lit"><rect x="844" y="715" width="24" height="24" rx="2"/><rect x="872" y="715" width="24" height="24" rx="2"/><rect x="956" y="715" width="24" height="24" rx="2"/><rect x="984" y="715" width="16" height="24" rx="2"/></g>
      <rect x="896" y="738" width="26" height="6" rx="2" fill="var(--c-light)" opacity=".6"/>
    </g>
    <g>
      <rect x="610" y="676" width="74" height="68" fill="var(--c-stone)"/>
      <rect x="604" y="668" width="86" height="10" fill="var(--c-roof)"/>
      <rect x="606" y="668" width="82" height="4" fill="var(--c-light)" opacity=".4"/>
      <rect x="618" y="690" width="24" height="54" fill="var(--c-arch)" opacity=".8"/>
      <rect class="win-lit" x="621" y="694" width="18" height="34"/>
      <g class="win-lit"><rect x="650" y="688" width="22" height="18" rx="2"/></g>
      <g class="win-glass"><rect x="650" y="688" width="22" height="18" rx="2"/></g>
      <circle class="lamp" cx="647" cy="682" r="6" fill="var(--c-accent)"/>
      <rect x="640" y="662" width="14" height="8" rx="2" fill="var(--c-accent)"/>
      <ellipse class="lamp-glow" cx="647" cy="684" rx="26" ry="22"/>
    </g>
    ${cherryTree(560, 748, 0.56)}
    ${leafTree(1150, 748, 0.5)}
    ${leafTree(1630, 748, 0.56)}
    ${lampPost(724, 748, 0.86, { side: 1 })}
    ${lampPost(1062, 748, 0.86, { side: -1 })}
  </g>
  <g id="l-city-near">
    ${person(660, 760, 0.68)}
    ${person(694, 762, 0.58, "var(--c-accent2)")}
    ${person(890, 760, 0.64, "var(--c-accent3)")}
    ${person(1088, 760, 0.7)}
    ${person(1140, 762, 0.6, "var(--c-accent)")}
  </g>
  <g id="l-city-front">
    <rect x="-40" y="744" width="1680" height="26" fill="var(--c-stone)"/>
    <rect x="-40" y="744" width="1680" height="5" fill="var(--c-light)" opacity=".6"/>
    <rect x="-40" y="766" width="1680" height="74" fill="var(--c-road)"/>
    <rect x="-40" y="766" width="1680" height="4" fill="var(--c-stone2)"/>
    <rect x="-40" y="838" width="1680" height="66" fill="var(--c-ground)"/>
    <rect x="-40" y="838" width="1680" height="6" fill="var(--c-stone2)"/>
    <rect x="-40" y="838" width="1680" height="3" fill="var(--c-light)" opacity=".5"/>
    <g>${curbJoints}</g>
    <g>${roadMarks}</g>
    <g>${zebra}</g>
    <g>${zebraDiagA}</g>
    <g>${zebraDiagB}</g>
    <g>${sidewalkTiles}</g>
    <g stroke="var(--c-light)" stroke-width="4" opacity=".7"><path d="M752 772 V836 M1064 772 V836"/></g>
    ${bus(318, 798, 0.8, 1)}
    <g transform="translate(520 812) scale(.88)">${taxi(0, 0, 0.9, 1)}</g>
    <g transform="translate(1168 812) scale(.88)">${taxi(0, 0, 0.9, -1)}</g>
    <g transform="translate(1480 826) scale(.92)">${bus(0, 0, 0.8, 1)}</g>
    <g fill="none" stroke="var(--c-steel2)" stroke-width="4" stroke-linecap="round"><path d="M706 780 V734 M706 740 H736"/><circle cx="742" cy="742" r="8" fill="var(--c-dark)" stroke="none"/><circle class="lamp" cx="742" cy="742" r="4.4" stroke="none"/></g>
    <g>${petals}</g>
    ${puddles([[250, 862, 40, 6], [700, 876, 56, 8], [1090, 866, 40, 6], [1440, 884, 50, 7], [906, 856, 34, 5]])}
    ${vending(604, 852, 0.98, "var(--c-accent3)")}
    ${vending(654, 852, 0.98, "var(--c-accent)")}
    ${yatai}
    ${cherryTree(96, 858, 0.94)}
    ${cherryTree(1576, 862, 0.9)}
    ${leafTree(320, 854, 0.72)}
    ${leafTree(1234, 850, 0.66)}
    ${lampPost(742, 846, 0.94, { side: -1 })}
    ${lampPost(1090, 846, 0.94, { side: 1 })}
    ${lampPost(238, 852, 0.9, { side: 1 })}
    ${person(400, 872, 0.96)}
    ${person(440, 876, 0.82, "var(--c-accent2)")}
    ${person(486, 872, 0.72, "var(--c-green)")}
    ${person(666, 866, 0.9, "var(--c-accent)")}
    ${person(760, 894, 1.04)}
    ${person(806, 896, 0.88, "var(--c-accent2)")}
    ${person(860, 892, 0.96, "var(--c-accent3)")}
    ${person(950, 896, 1.06)}
    ${person(1002, 894, 0.9, "var(--c-accent)")}
    ${person(1150, 870, 0.94, "var(--c-green)")}
    ${person(1188, 874, 0.8)}
    ${person(1216, 868, 0.7, "var(--c-accent2)")}
    ${person(1508, 892, 0.98)}
    ${person(1554, 896, 0.84, "var(--c-accent3)")}
    ${person(820, 800, 0.6)}
    ${person(882, 800, 0.58, "var(--c-accent2)")}
  </g>`;
}
function kyotoArt() {
  const random = rng(794);
  const leafTree = (x, base, s) => {
    const delay = -((x * 0.013) % 4).toFixed(2);
    return `<g transform="translate(${n(x)} ${n(base)}) scale(${n(s)})"><g class="tree-sway" style="--delay:${delay}s"><ellipse cx="2" cy="2" rx="46" ry="8" fill="var(--c-dark)" opacity=".22"/><path d="M-7 0 C-4 -32 -6 -58 -3 -86 L5 -86 C8 -58 6 -32 10 0 Z" fill="var(--trunk)"/><path d="M1 -84 C3 -58 5 -32 8 -2 L5 0 C6 -32 3 -58 1 -84 Z" fill="var(--trunk-dark)" opacity=".5"/><circle cx="-28" cy="-86" r="30" fill="var(--c-leaf2)"/><circle cx="28" cy="-90" r="32" fill="var(--c-leaf)"/><circle cx="0" cy="-118" r="34" fill="var(--c-leaf)"/><circle cx="-6" cy="-92" r="30" fill="var(--c-leaf2)"/><circle cx="14" cy="-122" r="20" fill="var(--c-leaf3)"/><circle cx="-16" cy="-128" r="13" fill="var(--c-leaf3)" opacity=".75"/></g></g>`;
  };
  const cherryTree = (x, base, s) => {
    const delay = -((x * 0.011) % 3.4).toFixed(2);
    return `<g transform="translate(${n(x)} ${n(base)}) scale(${n(s)})"><g class="tree-sway" style="--delay:${delay}s"><ellipse cx="2" cy="2" rx="44" ry="8" fill="var(--c-dark)" opacity=".2"/><path d="M-8 0 C-4 -28 -12 -50 -20 -68 M6 0 C4 -32 8 -54 18 -74 M-2 -42 C-20 -50 -34 -62 -40 -78 M4 -52 C20 -58 32 -70 38 -84" fill="none" stroke="var(--trunk-dark)" stroke-width="7" stroke-linecap="round"/><circle cx="-32" cy="-92" r="30" fill="var(--c-petal)"/><circle cx="28" cy="-98" r="32" fill="var(--c-petal)"/><circle cx="-4" cy="-120" r="34" fill="var(--c-petal)"/><circle cx="-12" cy="-92" r="26" fill="var(--c-petal2)"/><circle cx="14" cy="-124" r="20" fill="var(--c-cream)" opacity=".6"/><circle cx="30" cy="-90" r="18" fill="var(--c-petal2)"/><circle cx="-26" cy="-116" r="13" fill="var(--c-cream)" opacity=".55"/></g></g>`;
  };
  const mapleTree = (x, base, s) => {
    const delay = -((x * 0.017) % 3.6).toFixed(2);
    return `<g transform="translate(${n(x)} ${n(base)}) scale(${n(s)})"><g class="tree-sway" style="--delay:${delay}s"><ellipse cx="2" cy="2" rx="44" ry="8" fill="var(--c-dark)" opacity=".2"/><path d="M-7 0 C-4 -26 -10 -48 -16 -64 M6 0 C4 -30 8 -50 16 -68 M-2 -40 C-20 -48 -32 -60 -38 -74 M4 -48 C20 -54 32 -64 38 -78" fill="none" stroke="var(--trunk-dark)" stroke-width="7" stroke-linecap="round"/><circle cx="-30" cy="-88" r="28" fill="var(--c-maple)"/><circle cx="26" cy="-94" r="30" fill="var(--c-maple)"/><circle cx="-2" cy="-114" r="32" fill="var(--c-maple2)"/><circle cx="-14" cy="-88" r="24" fill="var(--c-maple2)"/><circle cx="16" cy="-118" r="20" fill="var(--c-maple2)" opacity=".8"/><circle cx="32" cy="-86" r="16" fill="var(--c-maple)"/></g></g>`;
  };
  const kimono = (x, base, s, robe, obi, flip = 1) => `<g transform="translate(${n(x)} ${n(base)}) scale(${n(s * flip)} ${n(s)})">
      <ellipse cx="0" cy="1" rx="14" ry="4" fill="var(--c-dark)" opacity=".24"/>
      <path d="M-8 -36 C-13 -22 -15 -8 -14 0 H14 C15 -8 13 -22 8 -36 Z" fill="${robe}"/>
      <path d="M-1 -36 C-4 -24 -6 -10 -6 0 H2 C2 -12 1 -24 0 -36 Z" fill="var(--c-light)" opacity=".25"/>
      <path d="M-8 -44 C-10 -36 -9 -30 -8 -28 C-3 -25 3 -25 8 -28 C9 -30 10 -36 8 -44 C4 -47 -4 -47 -8 -44 Z" fill="${robe}"/>
      <rect x="-9" y="-34" width="18" height="7" rx="2" fill="${obi}"/>
      <path d="M3 -34 L14 -26 M-5 -32 L-14 -24" stroke="${robe}" stroke-width="6" stroke-linecap="round"/>
      <circle cx="0" cy="-53" r="8.4" fill="var(--c-skin)"/>
      <path d="M-9 -55 C-9 -66 9 -66 9 -55 C4 -60 -4 -60 -9 -55 Z" fill="var(--c-dark)"/>
      <circle cx="-7" cy="-62" r="4.4" fill="var(--c-dark)"/><circle cx="7" cy="-62" r="4.4" fill="var(--c-dark)"/>
      <path d="M8 -62 H17" stroke="var(--c-accent2)" stroke-width="2.2" stroke-linecap="round"/>
    </g>`;
  const toro = (x, base, s) => `
    <g transform="translate(${n(x)} ${n(base)}) scale(${s})">
      <ellipse cx="0" cy="1" rx="24" ry="5" fill="var(--c-dark)" opacity=".22"/>
      <rect x="-17" y="-9" width="34" height="9" rx="2" fill="var(--c-stone2)"/>
      <rect x="-7" y="-46" width="14" height="38" fill="var(--c-stone)"/>
      <rect x="-7" y="-46" width="4" height="38" fill="var(--c-light)" opacity=".4"/>
      <rect x="-17" y="-55" width="34" height="9" rx="2" fill="var(--c-stone2)"/>
      <rect x="-13" y="-82" width="26" height="27" rx="2" fill="var(--c-stone)"/>
      <rect class="win-lit" x="-7" y="-76" width="14" height="16" rx="1.5"/>
      <rect x="-7" y="-76" width="14" height="16" rx="1.5" fill="none" stroke="var(--c-arch)" stroke-width="2.4"/>
      <path d="M-24 -82 Q 0 -92 24 -82 L14 -98 H-14 Z" fill="var(--c-stone2)"/>
      <path d="M-24 -82 Q 0 -92 24 -82" fill="none" stroke="var(--c-light)" stroke-width="2.4" opacity=".5"/>
      <circle cx="0" cy="-103" r="5.4" fill="var(--c-stone)"/>
      <ellipse class="lamp-glow" cx="0" cy="-68" rx="30" ry="26"/>
    </g>`;
  const torii = (cx, base, s) => `<g transform="translate(${cx} ${base}) scale(${s})">
      <ellipse cx="0" cy="2" rx="100" ry="9" fill="var(--c-dark)" opacity=".22"/>
      <path d="M-86 0 L-78 -92 L-70 -322 H-46 L-50 -92 L-42 0 Z" fill="var(--c-red)"/>
      <path d="M-82 0 L-74 -92 L-67 -318 H-58 L-62 -92 L-70 0 Z" fill="var(--c-light)" opacity=".2"/>
      <path d="M86 0 L78 -92 L70 -322 H46 L50 -92 L42 0 Z" fill="var(--c-red)"/>
      <path d="M70 0 L64 -92 L58 -322 H46 L50 -92 L42 0 Z" fill="var(--c-red2)" opacity=".65"/>
      <rect x="-90" y="-16" width="50" height="16" rx="3" fill="var(--c-dark)"/>
      <rect x="40" y="-16" width="50" height="16" rx="3" fill="var(--c-dark)"/>
      <rect x="-90" y="-232" width="180" height="20" rx="3" fill="var(--c-red)"/>
      <rect x="-90" y="-232" width="180" height="6" rx="3" fill="var(--c-light)" opacity=".22"/>
      <path d="M-100 -270 H100 L104 -250 H-104 Z" fill="var(--c-red2)"/>
      <path d="M-118 -304 Q -60 -324 0 -324 Q 60 -324 118 -304 L112 -272 Q 58 -290 0 -290 Q -58 -290 -112 -272 Z" fill="var(--c-red)"/>
      <path d="M-122 -308 Q -60 -328 0 -328 Q 60 -328 122 -308 L118 -294 Q 60 -314 0 -314 Q -60 -314 -118 -294 Z" fill="var(--c-dark)"/>
      <path d="M-108 -282 Q -56 -298 0 -298 Q 56 -298 108 -282" fill="none" stroke="var(--c-light)" stroke-width="2.6" opacity=".22"/>
      <rect x="-7" y="-292" width="14" height="62" fill="var(--c-red2)"/>
      <rect x="-24" y="-268" width="48" height="40" rx="3" fill="var(--c-accent2)"/>
      <rect x="-19" y="-263" width="38" height="30" rx="2" fill="var(--c-arch)"/>
      <g fill="var(--c-accent2)"><rect x="-12" y="-256" width="24" height="4" rx="1.5"/><rect x="-12" y="-247" width="24" height="4" rx="1.5"/><rect x="-7" y="-238" width="14" height="3.4" rx="1.5"/></g>
      <rect x="-90" y="-148" width="42" height="6" fill="var(--c-light)" opacity=".3"/><rect x="48" y="-148" width="42" height="6" fill="var(--c-light)" opacity=".3"/>
    </g>`;
  const pagoda = (cx, base) => {
    let out = `<rect x="${cx - 98}" y="${base - 12}" width="196" height="14" fill="var(--c-stone2)"/>`;
    out += `<rect x="${cx - 98}" y="${base - 12}" width="196" height="5" fill="var(--c-light)" opacity=".5"/>`;
    out += `<rect x="${cx - 80}" y="${base - 22}" width="160" height="10" fill="var(--c-stone)"/>`;
    const tiers = [[70, 46, 104], [64, 42, 96], [57, 39, 88], [50, 36, 79], [43, 33, 70]];
    let y = base - 22;
    for (let i = 0; i < tiers.length; i += 1) {
      const [bw, bh, rw] = tiers[i];
      const top = y - bh;
      out += `<rect x="${cx - bw}" y="${top}" width="${bw * 2}" height="${bh}" fill="var(--c-red)"/>`;
      out += `<rect x="${cx - bw}" y="${top}" width="${bw * 0.34}" height="${bh}" fill="var(--c-light)" opacity=".18"/>`;
      out += `<rect x="${cx + bw - 9}" y="${top}" width="9" height="${bh}" fill="var(--c-red2)" opacity=".65"/>`;
      out += `<g fill="var(--c-arch)"><rect x="${cx - bw + 7}" y="${top + 8}" width="11" height="${bh - 15}"/><rect x="${cx - 5}" y="${top + 10}" width="10" height="${bh - 17}"/><rect x="${cx + bw - 18}" y="${top + 8}" width="11" height="${bh - 15}"/></g>`;
      out += `<g class="lights-layer" fill="var(--window-glow)"><rect x="${cx - bw + 7}" y="${top + 8}" width="11" height="${bh - 15}"/><rect x="${cx - 5}" y="${top + 10}" width="10" height="${bh - 17}"/><rect x="${cx + bw - 18}" y="${top + 8}" width="11" height="${bh - 15}"/></g>`;
      out += `<path d="M${cx - rw} ${top} Q ${cx - rw * 0.62} ${top - 2} ${cx - rw * 0.4} ${top - 18} H ${cx + rw * 0.4} Q ${cx + rw * 0.62} ${top - 2} ${cx + rw} ${top} Q ${cx + rw * 0.62} ${top + 6} ${cx + rw * 0.34} ${top + 3} H ${cx - rw * 0.34} Q ${cx - rw * 0.62} ${top + 6} ${cx - rw} ${top} Z" fill="var(--c-roof)"/>`;
      out += `<path d="M${cx - rw * 0.4} ${top - 18} H ${cx + rw * 0.4}" stroke="var(--c-roof2)" stroke-width="4"/>`;
      out += `<path d="M${cx - rw} ${top} Q ${cx - rw * 0.62} ${top - 2} ${cx - rw * 0.4} ${top - 18}" fill="none" stroke="var(--c-light)" stroke-width="2.2" opacity=".35"/>`;
      out += `<path d="M${cx - rw} ${top} q -8 -6 -3 -14 q 3 7 9 9 Z M${cx + rw} ${top} q 8 -6 3 -14 q -3 7 -9 9 Z" fill="var(--c-roof2)"/>`;
      for (let j = -3; j <= 3; j += 1) out += `<path d="M${cx + (j * rw) / 4.2} ${top - 15} L${cx + (j * rw) / 3.4} ${top + 1}" stroke="var(--c-roof2)" stroke-width="1.8" opacity=".4"/>`;
      out += `<path d="M${cx - bw - 6} ${top + bh - 4} H${cx + bw + 6}" stroke="var(--c-roof2)" stroke-width="5"/>`;
      y = top - 18;
    }
    out += `<rect x="${cx - 30}" y="${y - 4}" width="60" height="10" fill="var(--c-roof2)"/>`;
    out += `<path d="M${cx} ${y - 4} V${y - 112}" stroke="var(--c-accent2)" stroke-width="6"/>`;
    for (let i = 0; i < 9; i += 1) out += `<ellipse cx="${cx}" cy="${n(y - 18 - i * 8)}" rx="${n(15 - i * 1.1)}" ry="3" fill="var(--c-accent2)"/>`;
    out += `<path d="M${cx - 14} ${y - 74} Q ${cx} ${y - 92} ${cx + 14} ${y - 74} Q ${cx} ${y - 82} ${cx - 14} ${y - 74} Z" fill="var(--c-accent2)"/>`;
    out += `<circle cx="${cx}" cy="${y - 118}" r="6" fill="var(--c-accent2)"/><path d="M${cx} ${y - 124} V${y - 142}" stroke="var(--c-accent2)" stroke-width="3"/>`;
    return out;
  };
  let bamboo = "";
  const stalks = [[26, 300], [46, 338], [68, 312], [90, 356], [114, 318], [138, 344], [160, 286], [182, 308]];
  for (const [bx, bh] of stalks) {
    let nodes = "";
    for (let i = 1; i < 8; i += 1) nodes += `<path d="M${bx - 4.4} ${744 - (bh * i) / 8} h8.8" stroke="var(--c-bamboo2)" stroke-width="2.4"/>`;
    bamboo += `<path d="M${bx} 744 V${744 - bh}" stroke="var(--c-bamboo)" stroke-width="8" stroke-linecap="round"/>${nodes}<path d="M${bx} ${744 - bh + 26} q 24 -14 36 -32 q -6 24 -36 36 Z M${bx} ${744 - bh + 58} q -24 -12 -34 -32 q 28 8 34 32 Z M${bx} ${744 - bh + 92} q 22 -12 30 -28 q -2 22 -30 32 Z M${bx} ${744 - bh + 2} q 18 -10 24 -26 q 0 20 -24 30 Z" fill="var(--c-bamboo3)"/>`;
  }
  let machiya = "";
  const houseFills = ["var(--c-wood)", "var(--c-wood2)", "var(--c-stone)", "var(--c-wood)"];
  const buildRow = (start, end, seedBase, minH, maxH) => {
    let out = "";
    let hx = start;
    let hi = 0;
    while (hx < end - 26) {
      const hw = Math.min(46 + random() * 14, end - hx);
      const hh = minH + random() * (maxH - minH);
      const top = 744 - hh;
      out += `<rect x="${n(hx)}" y="${n(top)}" width="${n(hw)}" height="${n(hh)}" fill="${houseFills[(hi + seedBase) % houseFills.length]}"/>`;
      out += `<rect x="${n(hx)}" y="${n(top)}" width="${n(hw * 0.2)}" height="${n(hh)}" fill="var(--c-light)" opacity=".16"/>`;
      out += `<rect x="${n(hx + hw * 0.84)}" y="${n(top)}" width="${n(hw * 0.16)}" height="${n(hh)}" fill="var(--c-dark)" opacity=".16"/>`;
      out += `<path d="M${n(hx - 6)} ${n(top + 2)} L${n(hx + hw / 2)} ${n(top - 20)} L${n(hx + hw + 6)} ${n(top + 2)} Q ${n(hx + hw * 0.6)} ${n(top + 7)} ${n(hx + hw * 0.5)} ${n(top + 2)} Q ${n(hx + hw * 0.32)} ${n(top + 7)} ${n(hx - 6)} ${n(top + 2)} Z" fill="var(--c-roof)"/>`;
      out += `<path d="M${n(hx - 6)} ${n(top + 2)} H${n(hx + hw + 6)}" stroke="var(--c-roof2)" stroke-width="4"/>`;
      out += `<path d="M${n(hx + hw * 0.5)} ${n(top - 20)} L${n(hx + hw * 0.24)} ${n(top + 2)}" stroke="var(--c-roof2)" stroke-width="2" opacity=".4"/>`;
      out += `<path d="M${n(hx + hw * 0.5)} ${n(top - 20)} L${n(hx + hw * 0.76)} ${n(top + 2)}" stroke="var(--c-roof2)" stroke-width="2" opacity=".4"/>`;
      const rows = hh > 96 ? 2 : 1;
      out += facade(hx + 6, top + 12, hw - 12, hh - 46, { cols: 3, rows, mx: 4, my: 5, gx: 4, gy: 7, lit: 0.56, seed: seedBase + hi * 3 });
      out += `<g class="lights-layer">${facade(hx + 6, top + 12, hw - 12, hh - 46, { cols: 3, rows, mx: 4, my: 5, gx: 4, gy: 7, lit: 0.84, seed: seedBase + hi * 3 + 40 })}</g>`;
      out += `<rect x="${n(hx + 5)}" y="${n(top + 12)}" width="${n(hw - 10)}" height="4" fill="var(--c-cream)" opacity=".4"/>`;
      out += `<rect x="${n(hx + 5)}" y="${n(top + 12 + (hh - 46) * 0.5)}" width="${n(hw - 10)}" height="3.6" fill="var(--c-cream)" opacity=".3"/>`;
      out += `<rect x="${n(hx + hw * 0.34)}" y="726" width="${n(hw * 0.32)}" height="18" fill="var(--c-arch)"/>`;
      out += `<rect x="${n(hx + hw * 0.31)}" y="720" width="${n(hw * 0.38)}" height="8" rx="1.5" fill="${hi % 2 === 0 ? "var(--c-accent)" : "var(--c-accent3)"}"/>`;
      out += `<path d="M${n(hx + hw * 0.41)} 720 v8 M${n(hx + hw * 0.5)} 720 v8 M${n(hx + hw * 0.59)} 720 v8" stroke="var(--c-cream)" stroke-width="2" opacity=".7"/>`;
      out += `<rect x="${n(hx + hw - 15)}" y="${n(top + 26)}" width="9" height="24" rx="2" fill="var(--c-accent)" class="neon"/>`;
      out += `<ellipse class="lamp-glow" cx="${n(hx + hw * 0.14)}" cy="${n(top + hh - 30)}" rx="20" ry="22"/><ellipse cx="${n(hx + hw * 0.14)}" cy="${n(top + hh - 28)}" rx="6" ry="8" fill="var(--c-accent2)"/><rect x="${n(hx + hw * 0.14 - 3.8)}" y="${n(top + hh - 37)}" width="7.6" height="2.8" fill="var(--c-roof2)"/><rect x="${n(hx + hw * 0.14 - 3.8)}" y="${n(top + hh - 22)}" width="7.6" height="2.8" fill="var(--c-roof2)"/>`;
      hx += hw + 3;
      hi += 1;
    }
    return out;
  };
  machiya += buildRow(250, 640, 1, 72, 100);
  machiya += buildRow(1150, 1620, 2, 78, 122);
  const kiyomizu = `<g>
      ${hill([[1150, 744], [1230, 640], [1320, 584], [1400, 600], [1500, 560], [1640, 620]], 744, "var(--c-hill)")}
      ${hill([[1180, 744], [1260, 680], [1350, 636], [1440, 660], [1540, 630], [1640, 666]], 744, "var(--c-hill2)", { opacity: 0.72 })}
      <g fill="var(--c-leaf2)" opacity=".85"><path d="M1226 692 l-9 20 h18 Z M1258 660 l-9 20 h18 Z M1292 626 l-10 22 h20 Z M1330 606 l-9 20 h18 Z M1474 606 l-9 20 h18 Z M1512 588 l-10 22 h20 Z M1552 606 l-9 20 h18 Z M1592 632 l-9 20 h18 Z M1204 720 l-8 18 h16 Z"/></g>
      <g fill="var(--c-maple)" opacity=".85"><circle cx="1372" cy="640" r="17"/><circle cx="1456" cy="622" r="16"/><circle cx="1576" cy="650" r="15"/><circle cx="1246" cy="676" r="14"/></g>
      <g>
        <ellipse class="lamp-glow" cx="1352" cy="566" rx="120" ry="70" opacity=".45"/>
        <g fill="var(--c-wood2)"><rect x="1256" y="600" width="11" height="96"/><rect x="1296" y="600" width="11" height="110"/><rect x="1336" y="600" width="11" height="94"/><rect x="1376" y="600" width="11" height="112"/><rect x="1416" y="600" width="11" height="98"/></g>
        <g fill="none" stroke="var(--c-wood)" stroke-width="5" opacity=".85"><path d="M1256 654 L1306 690 M1306 654 L1256 690 M1310 662 L1370 700 M1370 662 L1310 700 M1376 660 L1430 692 M1430 660 L1376 692"/></g>
        <rect x="1238" y="592" width="204" height="12" fill="var(--c-wood)"/>
        <rect x="1238" y="592" width="204" height="4" fill="var(--c-light)" opacity=".45"/>
        <path d="M1244 592 H1436" stroke="var(--c-red2)" stroke-width="4"/>
        <rect x="1276" y="556" width="140" height="38" fill="var(--c-red2)"/>
        <g fill="var(--c-red)"><rect x="1278" y="558" width="10" height="36"/><rect x="1316" y="558" width="10" height="36"/><rect x="1356" y="558" width="10" height="36"/><rect x="1396" y="558" width="10" height="36"/></g>
        <g class="win-glass"><rect x="1292" y="564" width="20" height="24"/><rect x="1330" y="564" width="22" height="24"/><rect x="1370" y="564" width="22" height="24"/></g>
        <g class="win-lit"><rect x="1292" y="564" width="20" height="24"/><rect x="1330" y="564" width="22" height="24"/><rect x="1370" y="564" width="22" height="24"/></g>
        <path d="M1228 560 C 1268 548 1290 534 1310 506 H 1380 C 1400 534 1422 548 1462 560 C 1430 572 1400 564 1380 572 H 1310 C 1290 564 1260 572 1228 560 Z" fill="var(--c-roof)"/>
        <g stroke="var(--c-roof2)" stroke-width="2" opacity=".45"><path d="M1262 556 L1312 510 M1292 554 L1326 510 M1324 554 L1336 510 M1356 554 L1346 510 M1388 556 L1370 510 M1420 558 L1380 510"/></g>
        <rect x="1310" y="500" width="70" height="10" rx="2" fill="var(--c-roof2)"/>
        <path d="M1228 560 C 1268 548 1290 534 1310 506 M1462 560 C 1422 548 1400 534 1380 506" fill="none" stroke="var(--c-light)" stroke-width="2.4" opacity=".35"/>
      </g>
      <g>
        <rect x="1474" y="626" width="38" height="60" fill="var(--c-red)"/>
        <path d="M1462 628 Q 1493 620 1524 628 L1512 608 H 1474 Z" fill="var(--c-roof)"/>
        <rect x="1480" y="588" width="26" height="30" fill="var(--c-red)"/>
        <path d="M1468 590 Q 1493 582 1518 590 L1508 572 H 1478 Z" fill="var(--c-roof)"/>
        <rect x="1485" y="556" width="16" height="24" fill="var(--c-red)"/>
        <path d="M1472 558 Q 1493 550 1514 558 L1505 542 H 1481 Z" fill="var(--c-roof)"/>
        <path d="M1493 542 V508" stroke="var(--c-accent2)" stroke-width="4"/><circle cx="1493" cy="504" r="4.4" fill="var(--c-accent2)"/>
        <g class="win-lit"><rect x="1484" y="640" width="6" height="10"/><rect x="1496" y="640" width="6" height="10"/><rect x="1488" y="600" width="10" height="10"/><rect x="1489" y="566" width="8" height="8"/></g>
      </g>
    </g>`;
  let poolRing = "";
  for (let i = 0; i < 16; i += 1) {
    const a = (i / 16) * Math.PI * 2;
    poolRing += `<ellipse cx="${n(300 + Math.cos(a) * 252)}" cy="${n(848 + Math.sin(a) * 46)}" rx="${n(10 + (i % 3) * 4)}" ry="${n(5 + (i % 2))}" fill="var(--c-stone2)" opacity=".85"/>`;
  }
  let koi = `<g><path d="M180 842 q 18 -9 36 0 q -9 9 -36 0 Z" fill="var(--c-koi)"/><path d="M216 842 l11 -7 v14 Z" fill="var(--c-koi)"/><circle cx="192" cy="839" r="1.8" fill="var(--c-dark)"/><path d="M268 870 q 16 -8 32 0 q -8 8 -32 0 Z" fill="var(--c-white)"/><path d="M300 870 l10 -6 v12 Z" fill="var(--c-white)"/><circle cx="280" cy="867" r="1.8" fill="var(--c-dark)"/><path d="M420 852 q 14 -7 28 0 q -7 7 -28 0 Z" fill="var(--c-koi)" opacity=".9"/><path d="M448 852 l9 -5 v10 Z" fill="var(--c-koi)" opacity=".9"/><path d="M352 828 q 13 -6 26 0 q -6 6 -26 0 Z" fill="var(--c-white)" opacity=".85"/></g>`;
  let lily = "";
  for (const [lx, ly, r] of [[118, 846, 16], [154, 866, 14], [470, 866, 15], [500, 842, 12], [402, 878, 13], [86, 828, 12], [540, 856, 10]]) lily += `<ellipse cx="${lx}" cy="${ly}" rx="${r}" ry="${n(r * 0.42)}" fill="var(--c-lily)"/><circle cx="${lx - 4}" cy="${ly - 3}" r="4.6" fill="var(--c-petal)"/><circle cx="${lx + 4}" cy="${ly - 3}" r="4" fill="var(--c-cream)"/>`;
  let steps = "";
  const stepPath = [[838, 894, 19], [816, 874, 18], [790, 854, 17], [758, 836, 16], [726, 820, 15], [696, 804, 14], [664, 790, 13], [632, 776, 12], [596, 766, 11]];
  for (const [sx, sy, sr] of stepPath) steps += `<ellipse cx="${sx}" cy="${sy}" rx="${sr}" ry="${n(sr * 0.42)}" fill="var(--c-stone2)"/><ellipse cx="${sx - 2}" cy="${sy - 2}" rx="${sr - 3}" ry="${n((sr - 3) * 0.4)}" fill="var(--c-stone)"/>`;
  let rake = "";
  for (let i = 0; i < 5; i += 1) {
    rake += `<path d="M${n(1084 + i * 22)} 900 Q ${n(1150 + i * 18)} 856 ${n(1250 + i * 12)} 826" fill="none" stroke="var(--c-gravel2)" stroke-width="2.6" opacity=".75"/>`;
    rake += `<path d="M${n(1560 - i * 20)} 900 Q ${n(1510 - i * 16)} 860 ${n(1430 - i * 12)} 830" fill="none" stroke="var(--c-gravel2)" stroke-width="2.6" opacity=".7"/>`;
  }
  let rocks = `<g><ellipse cx="1336" cy="856" rx="56" ry="22" fill="var(--c-moss)"/><path d="M1300 852 C 1306 824 1322 812 1338 812 C 1354 814 1366 830 1372 852 Z" fill="var(--c-stone2)"/><path d="M1312 848 C 1318 830 1328 820 1338 818 C 1334 832 1326 842 1322 850 Z" fill="var(--c-stone)"/><ellipse cx="1470" cy="870" rx="44" ry="17" fill="var(--c-moss)"/><path d="M1444 866 C 1448 844 1462 834 1474 836 C 1486 840 1492 852 1494 866 Z" fill="var(--c-stone2)"/><ellipse cx="1238" cy="880" rx="36" ry="13" fill="var(--c-moss)"/><path d="M1216 878 C 1220 862 1232 856 1242 858 C 1250 862 1254 870 1256 878 Z" fill="var(--c-stone2)"/></g>`;
  let petals = "";
  for (let i = 0; i < 34; i += 1) petals += `<ellipse cx="${n(30 + random() * 1540)}" cy="${n(782 + random() * 102)}" rx="${n(3 + random() * 2.6)}" ry="${n(1.4 + random() * 1.2)}" fill="${i % 3 === 0 ? "var(--c-maple2)" : "var(--c-petal)"}" opacity=".82"/>`;
  let pebbles = "";
  for (let i = 0; i < 26; i += 1) pebbles += `<ellipse cx="${n(940 + random() * 600)}" cy="${n(770 + random() * 40)}" rx="${n(5 + random() * 6)}" ry="${n(2 + random() * 2)}" fill="var(--c-gravel2)" opacity=".7"/>`;
  let forestDots = "";
  for (let i = 0; i < 30; i += 1) {
    const fx = 30 + i * 53 + random() * 18;
    const fy = 596 + random() * 84;
    forestDots += `<path d="M${n(fx)} ${n(fy)} l-8 17 h16 Z" fill="${i % 3 === 0 ? "var(--c-maple)" : i % 3 === 1 ? "var(--c-leaf2)" : "var(--c-leaf)"}" opacity=".85"/>`;
  }
  let noren = "";
  for (let i = 0; i < 6; i += 1) noren += `<path d="M${n(1136 + i * 15)} 818 q 7 10 14 0" fill="none" stroke="var(--c-accent)" stroke-width="2.6" opacity=".8"/>`;
  return `
  <g id="l-city-back">
    ${ridge([[-40, 590], [160, 520], [360, 552], [560, 486], [760, 536], [980, 488], [1180, 540], [1380, 500], [1540, 536], [1640, 520]], 800, "var(--c-far)")}
    ${hill([[-40, 660], [220, 600], [460, 628], [700, 580], [940, 606], [1180, 566], [1400, 610], [1640, 588]], 800, "var(--c-hill)")}
    <g>${forestDots}</g>
    ${hill([[-40, 716], [280, 676], [560, 696], [840, 668], [1100, 690], [1360, 664], [1640, 686]], 800, "var(--c-hill2)", { opacity: 0.8 })}
    ${kiyomizu}
  </g>
  <g id="l-city-far">
    ${bamboo}
    ${machiya}
    ${pagoda(1004, 752)}
  </g>
  <g id="l-city-mid">
    ${cherryTree(196, 750, 0.62)}
    ${mapleTree(690, 748, 0.56)}
    ${leafTree(1240, 748, 0.52)}
    ${mapleTree(1584, 750, 0.66)}
    ${lampPost(748, 750, 0.86, { side: 1 })}
    ${toro(876, 754, 0.9)}
    ${toro(1140, 756, 0.84)}
    ${torii(700, 756, 0.6)}
    ${torii(520, 762, 1)}
  </g>
  <g id="l-city-near">
    ${kimono(596, 790, 0.84, "var(--c-red)", "var(--c-accent2)", 1)}
    ${kimono(650, 794, 0.76, "var(--c-accent3)", "var(--c-accent2)", -1)}
    ${person(744, 788, 0.74)}
    ${person(1128, 786, 0.7, "var(--c-red)")}
    ${mapleTree(1210, 792, 0.58)}
  </g>
  <g id="l-city-front">
    <rect x="-40" y="744" width="1680" height="160" fill="var(--c-gravel)"/>
    <rect x="-40" y="744" width="1680" height="8" fill="var(--c-stone2)"/>
    <rect x="-40" y="744" width="1680" height="3" fill="var(--c-light)" opacity=".6"/>
    <g>${rake}</g>
    <g>${pebbles}</g>
    <path d="M700 744 Q 900 742 1060 750 Q 1160 770 1200 900 L680 900 Q 690 820 700 744 Z" fill="var(--c-moss)" opacity=".22"/>
    <g>
      <path d="M60 848 C 76 812 230 798 380 804 C 520 810 576 830 568 860 C 556 888 420 900 270 898 C 140 896 48 876 60 848 Z" fill="var(--c-pond2)" opacity=".7"/>
      <path d="M78 846 C 94 818 240 806 382 812 C 506 818 556 834 548 858 C 538 880 418 890 272 888 C 152 886 68 870 78 846 Z" fill="var(--c-pond)"/>
      <path d="M78 846 C 94 818 240 806 382 812 C 506 818 556 834 548 858" fill="none" stroke="var(--c-light)" stroke-width="3.4" opacity=".42"/>
      <g>${poolRing}</g>
      <g>${lily}</g>
      <g>${koi}</g>
      <g class="water-shimmer" style="--delay:-2.4s"><path d="M190 862 h64 M310 836 h52 M432 868 h48" stroke="var(--water-shine)" stroke-width="3.2" stroke-linecap="round" fill="none" opacity=".75"/></g>
      <ellipse id="l-lake-reflection" cx="0" cy="850" rx="62" ry="44" fill="url(#l-glow-reflection)"/>
      <g>
        <path d="M368 838 Q 448 800 532 838" fill="none" stroke="var(--c-red2)" stroke-width="16" stroke-linecap="round"/>
        <path d="M368 830 Q 448 792 532 830" fill="none" stroke="var(--c-red)" stroke-width="12" stroke-linecap="round"/>
        <path d="M368 824 Q 448 786 532 824" fill="none" stroke="var(--c-light)" stroke-width="3" stroke-linecap="round" opacity=".45"/>
        <g stroke="var(--c-red)" stroke-width="4.4" stroke-linecap="round"><path d="M382 826 v-22 M408 815 v-22 M436 809 v-22 M464 809 v-22 M492 814 v-22 M518 824 v-22"/></g>
        <g fill="var(--c-accent2)"><circle cx="382" cy="802" r="3.4"/><circle cx="408" cy="791" r="3.4"/><circle cx="436" cy="785" r="3.4"/><circle cx="464" cy="785" r="3.4"/><circle cx="492" cy="790" r="3.4"/><circle cx="518" cy="800" r="3.4"/></g>
        <path d="M370 842 H 530" stroke="var(--c-dark)" stroke-width="3" opacity=".35"/>
      </g>
      <g class="lamp-glow"><ellipse cx="448" cy="826" rx="120" ry="30"/></g>
    </g>
    <g>${steps}</g>
    <g>${rocks}</g>
    <g>
      <ellipse cx="1392" cy="892" rx="56" ry="7" fill="var(--c-dark)" opacity=".2"/>
      <path d="M1336 888 V858 H1346 V888 Z M1438 888 V858 H1448 V888 Z" fill="var(--c-wood2)"/>
      <rect x="1330" y="852" width="124" height="10" rx="2" fill="var(--c-wood)"/>
      <rect x="1330" y="852" width="124" height="4" rx="2" fill="var(--c-light)" opacity=".3"/>
      <ellipse cx="1380" cy="849" rx="18" ry="5" fill="var(--c-cream)"/><ellipse cx="1404" cy="849" rx="18" ry="5" fill="var(--c-cream)"/>
      <rect x="1372" y="838" width="9" height="8" rx="2" fill="var(--c-accent3)"/><rect x="1398" y="838" width="9" height="8" rx="2" fill="var(--c-accent3)"/>
      <path d="M1392 840 V836" stroke="var(--c-dark)" stroke-width="2.4"/>
      <path d="M1392 852 V798" stroke="var(--c-wood2)" stroke-width="4"/>
      <path d="M1336 800 Q 1392 752 1448 800 Q 1392 814 1336 800 Z" fill="var(--c-red)"/>
      <path d="M1356 800 Q 1392 770 1428 800 Q 1392 808 1356 800 Z" fill="var(--c-accent2)"/>
      <path d="M1336 800 Q 1392 752 1448 800" fill="none" stroke="var(--c-red2)" stroke-width="3.4"/>
      <circle class="lamp" cx="1392" cy="808" r="4"/><ellipse class="lamp-glow" cx="1392" cy="808" rx="34" ry="26"/>
      <path d="M1392 752 V742" stroke="var(--c-accent2)" stroke-width="3"/><circle cx="1392" cy="740" r="4" fill="var(--c-accent2)"/>
    </g>
    ${puddles([[690, 884, 36, 6], [960, 872, 44, 6], [1120, 858, 30, 5], [1540, 886, 40, 6]])}
    <g>${petals}</g>
    ${cherryTree(66, 868, 0.92)}
    ${cherryTree(1560, 850, 0.82)}
    ${mapleTree(1010, 854, 0.62)}
    ${leafTree(1180, 846, 0.6)}
    ${toro(700, 868, 1.16)}
    ${toro(1150, 838, 1.04)}
    ${kimono(800, 858, 0.98, "var(--c-petal)", "var(--c-red)", 1)}
    ${kimono(858, 864, 0.9, "var(--c-accent3)", "var(--c-accent2)", -1)}
    ${kimono(934, 854, 0.86, "var(--c-cream)", "var(--c-red)", 1)}
    ${kimono(1252, 878, 0.98, "var(--c-red)", "var(--c-accent2)", 1)}
    ${kimono(1306, 884, 0.9, "var(--c-accent2)", "var(--c-red)", -1)}
    ${person(744, 894, 1.06)}
    ${person(790, 898, 0.9, "var(--c-accent3)")}
    ${person(1068, 892, 1.02)}
    ${person(1112, 896, 0.86, "var(--c-accent2)")}
    ${person(1484, 894, 0.96, "var(--c-accent3)")}
    ${person(680, 900, 0.94, "var(--c-red)")}
  </g>`;
}
function beijingArt() {
  const random = rng(1421);
  let wallArches = [];
  for (let i = 0; i < 5; i += 1) {
    const ax = 838 + i * 44;
    const aw = 30;
    const r = aw / 2;
    wallArches.push(`<path d="M${ax} 756 V710 A${r} ${r} 0 0 1 ${ax + aw} 710 V756 Z"/>`);
  }
  let hallColumns = "";
  for (let i = 0; i < 7; i += 1) hallColumns += `<rect x="${600 + i * 22}" y="662" width="7" height="54" fill="var(--c-accent2)"/>`;
  let palaceWindows = "";
  for (let i = 0; i < 6; i += 1) palaceWindows += `<rect x="${608 + i * 22}" y="664" width="12" height="11"/>`;
  let paving = "";
  for (let i = 0; i < 30; i += 1) paving += `<ellipse cx="${n(-20 + random() * 1680)}" cy="${n(808 + random() * 90)}" rx="${n(9 + random() * 12)}" ry="${n(2 + random() * 2)}" fill="var(--c-ground2)" opacity=".35"/>`;
  const lantern = (x, base, flip) => `
    <g transform="translate(${x} ${base}) scale(${flip} 1)">
      <ellipse cx="0" cy="2" rx="12" ry="3" fill="var(--c-dark)" opacity=".25"/>
      <rect x="-3" y="-122" width="6" height="124" fill="var(--c-dark)"/>
      <rect x="-10" y="-6" width="20" height="8" rx="2" fill="var(--c-stone2)"/>
      <path d="M0 -120 Q 26 -134 44 -122" fill="none" stroke="var(--c-dark)" stroke-width="4" stroke-linecap="round"/>
      <path d="M44 -122 V-104" stroke="var(--c-dark)" stroke-width="2.4"/>
      <ellipse class="lamp-glow" cx="44" cy="-86" rx="30" ry="34"/>
      <ellipse cx="44" cy="-86" rx="16" ry="19" fill="var(--c-accent)"/>
      <g class="lamp" fill="var(--c-accent)"><ellipse cx="44" cy="-86" rx="16" ry="19"/></g>
      <rect x="36" y="-107" width="16" height="6" rx="2" fill="var(--c-accent2)"/>
      <rect x="36" y="-69" width="16" height="6" rx="2" fill="var(--c-accent2)"/>
      <path d="M44 -63 V-48 M40 -52 V-44 M48 -52 V-44" stroke="var(--c-accent2)" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M44 -96 V-76 M36 -86 H52" stroke="var(--c-accent2)" stroke-width="1.8" opacity=".7"/>
    </g>`;
  const balustrade = (x1, x2, base) => {
    let out = `<path d="M${x1} ${base - 13} H${x2} M${x1} ${base - 5} H${x2}" stroke="var(--c-light)" stroke-width="3" opacity=".8"/>`;
    for (let bx = x1; bx <= x2; bx += 17) out += `<rect x="${bx - 2}" y="${base - 13}" width="4" height="13" fill="var(--c-light)"/><rect x="${bx - 3.4}" y="${base - 17}" width="6.8" height="4" rx="2" fill="var(--c-stone)"/>`;
    return out;
  };
  const lion = (x, y, flip) => `
    <g transform="translate(${x} ${y}) scale(${flip} 1)">
      <ellipse cx="0" cy="4" rx="34" ry="5" fill="var(--c-dark)" opacity=".2"/>
      <rect x="-28" y="-26" width="56" height="26" rx="3" fill="var(--c-stone2)"/>
      <rect x="-32" y="-32" width="64" height="8" rx="2" fill="var(--c-stone)"/>
      <rect x="-24" y="-22" width="48" height="4" fill="var(--c-light)" opacity=".4"/>
      <path d="M-20 -32 C-24 -48 -16 -60 0 -64 C16 -60 26 -48 26 -38 C26 -34 22 -32 18 -32 Z" fill="var(--c-stone)"/>
      <circle cx="-2" cy="-64" r="18" fill="var(--c-stone)"/>
      <g fill="var(--c-stone2)"><circle cx="-15" cy="-72" r="6"/><circle cx="11" cy="-74" r="6"/><circle cx="0" cy="-81" r="6"/><circle cx="-18" cy="-60" r="5"/><circle cx="15" cy="-61" r="5"/></g>
      <circle cx="-10" cy="-65" r="2.6" fill="var(--c-dark)"/><circle cx="7" cy="-65" r="2.6" fill="var(--c-dark)"/>
      <path d="M-6 -56 Q 0 -52 6 -56" stroke="var(--c-arch)" stroke-width="2.2" fill="none"/>
      <circle cx="17" cy="-36" r="9" fill="var(--c-stone2)"/>
    </g>`;
  return `
  <g id="l-city-back">
    ${ridge([[-40, 676], [220, 654], [480, 670], [740, 656], [1000, 670], [1260, 652], [1500, 668], [1640, 660]], 800, "var(--c-far)")}
    ${ridge([[-40, 716], [280, 696], [560, 708], [840, 700], [1120, 710], [1400, 696], [1640, 706]], 800, "var(--c-far2)", { opacity: 0.75 })}
    <g fill="none" stroke="var(--c-dark)" stroke-width="1.6" opacity=".45"><path d="M296 252 L332 336 M1238 216 L1204 306"/></g>
    <g transform="translate(296 252) rotate(18)"><path d="M0 -22 L16 0 L0 26 L-16 0 Z" fill="var(--c-accent)"/><path d="M0 -22 L0 26 M-16 0 H16" stroke="var(--c-dark)" stroke-width="1.6" opacity=".5"/><path d="M0 26 q 6 10 0 18 q -6 8 0 16" fill="none" stroke="var(--c-accent2)" stroke-width="2.4"/></g>
    <g transform="translate(1238 216) rotate(-16)"><path d="M0 -20 L14 0 L0 24 L-14 0 Z" fill="var(--c-accent2)"/><path d="M0 -20 L0 24 M-14 0 H14" stroke="var(--c-dark)" stroke-width="1.6" opacity=".5"/><path d="M0 24 q -6 10 0 18 q 6 8 0 16" fill="none" stroke="var(--c-accent)" stroke-width="2.4"/></g>
    <g transform="translate(130 214) rotate(-12)"><path d="M0 -16 L12 0 L0 19 L-12 0 Z" fill="var(--c-accent2)"/><path d="M0 19 q 5 8 0 14 q -5 6 0 12" fill="none" stroke="var(--c-accent)" stroke-width="2"/></g>
    <g fill="none" stroke="var(--c-dark)" stroke-width="2.4" stroke-linecap="round" opacity=".55"><path d="M420 340 q 8 -8 16 0 M444 328 q 7 -7 14 0 M470 346 q 7 -6 14 0 M1080 300 q 8 -8 16 0 M1104 288 q 7 -7 14 0"/></g>
  </g>
  <g id="l-city-far">
    <g opacity=".82">
      <rect x="236" y="678" width="150" height="80" fill="var(--c-far)"/>
      <path d="M224 680 C 250 674 262 664 270 640 H 352 C 360 664 372 674 398 680 Q 360 688 311 684 Q 260 688 224 680 Z" fill="var(--c-far2)"/>
      <rect x="286" y="652" width="50" height="24" fill="var(--c-far2)"/>
      <path d="M276 654 C 290 648 298 640 304 620 H 318 C 324 640 332 648 346 654 Q 320 658 311 656 Q 290 658 276 654 Z" fill="var(--c-far2)"/>
      <rect x="250" y="700" width="122" height="6" fill="var(--c-far2)" opacity=".7"/>
      <rect x="130" y="700" width="90" height="58" fill="var(--c-far)" opacity=".8"/>
      <path d="M120 702 L175 678 L230 702 Z" fill="var(--c-far2)" opacity=".8"/>
    </g>
    ${skyline({ x: 420, end: 566, base: 758, minW: 32, maxW: 50, minH: 50, maxH: 110, fills: ["var(--c-far2)", "var(--c-mid2)"], win: true, winX: 14, winY: 20, seed: 721 })}
    <g transform="translate(650 758) scale(1.08) translate(-664 -758)">
      <ellipse class="lamp-glow" cx="664" cy="610" rx="130" ry="100" opacity=".55"/>
      <rect x="552" y="712" width="232" height="46" fill="var(--c-stone)"/>
      <rect x="552" y="712" width="232" height="6" fill="var(--c-light)" opacity=".6"/>
      <path d="M552 726 H784 M552 740 H784" stroke="var(--c-stone2)" stroke-width="2" opacity=".5"/>
      <rect x="572" y="716" width="192" height="5" fill="var(--c-stone2)" opacity=".5"/>
      ${balustrade(558, 782, 756)}
      <rect x="586" y="658" width="170" height="58" fill="var(--c-red)"/>
      <rect x="586" y="658" width="170" height="6" fill="var(--c-red2)" opacity=".6"/>
      ${hallColumns}
      <g fill="var(--c-arch)">${palaceWindows}</g>
      <g class="lights-layer" fill="#ffd98a">${palaceWindows}</g>
      <path d="M568 666 C 590 658 604 646 614 614 H 726 C 736 646 750 658 772 666 Q 730 674 670 668 Q 610 674 568 666 Z" fill="var(--c-gold)"/>
      <path d="M568 666 Q 610 674 670 668 Q 730 674 772 666" fill="none" stroke="var(--c-gold2)" stroke-width="4"/>
      <rect x="632" y="598" width="78" height="18" fill="var(--c-red2)"/>
      <path d="M620 604 C 634 598 642 588 648 566 H 694 C 700 588 708 598 722 604 Q 690 610 652 604 Q 634 610 620 604 Z" fill="var(--c-gold)"/>
      <path d="M646 566 H 696" stroke="var(--c-gold2)" stroke-width="5"/>
      <path d="M646 566 l-4 -10 h8 Z M696 566 l-4 -10 h8 Z" fill="var(--c-gold2)"/>
      <rect x="660" y="676" width="22" height="14" fill="var(--c-accent3)"/>
      <rect x="660" y="676" width="22" height="14" fill="none" stroke="var(--c-accent2)" stroke-width="2"/>
    </g>
    </g>
    <g transform="translate(956 760) scale(1.08) translate(-950 -760)">
      <ellipse class="lamp-glow" cx="950" cy="620" rx="170" ry="110" opacity=".55"/>
      <path d="M788 644 C 812 640 824 630 830 606 H 1070 C 1076 630 1088 640 1112 644 Q 1050 652 950 646 Q 850 652 788 644 Z" fill="var(--c-gold)"/>
      <path d="M788 644 Q 850 652 950 646 Q 1050 652 1112 644" fill="none" stroke="var(--c-gold2)" stroke-width="4"/>
      <rect x="806" y="646" width="288" height="110" fill="var(--c-red)"/>
      <rect x="806" y="646" width="288" height="8" fill="var(--c-red2)" opacity=".55"/>
      <rect x="806" y="680" width="288" height="5" fill="var(--c-light)" opacity=".25"/>
      <g fill="var(--c-arch)">${wallArches}</g>
      <g class="lights-layer" fill="#ffd98a">${wallArches}</g>
      <circle cx="950" cy="666" r="11" fill="var(--c-gold2)"/>
      <path d="M950 658 V672 M944 666 H956" stroke="var(--c-red2)" stroke-width="2.4"/>
      <rect x="862" y="580" width="176" height="28" fill="var(--c-red)"/>
      <rect x="862" y="580" width="176" height="6" fill="var(--c-red2)" opacity=".55"/>
      <path d="M848 586 C 866 578 874 570 880 548 H 1020 C 1026 570 1034 578 1052 586 Q 1010 594 950 588 Q 890 594 848 586 Z" fill="var(--c-gold)"/>
      <path d="M848 586 Q 890 594 950 588 Q 1010 594 1052 586" fill="none" stroke="var(--c-gold2)" stroke-width="4"/>
      <path d="M878 548 H 1022" stroke="var(--c-gold2)" stroke-width="5"/>
      <path d="M878 548 l-5 -11 h10 Z M1022 548 l-5 -11 h10 Z" fill="var(--c-gold2)"/>
      <g fill="var(--c-arch)"><rect x="884" y="592" width="20" height="16" rx="2"/><rect x="996" y="592" width="20" height="16" rx="2"/></g>
      <g class="lights-layer" fill="#ffd98a"><rect x="884" y="592" width="20" height="16" rx="2"/><rect x="996" y="592" width="20" height="16" rx="2"/></g>
      <rect x="928" y="588" width="44" height="24" fill="var(--c-accent3)"/>
      <rect x="928" y="588" width="44" height="24" fill="none" stroke="var(--c-accent2)" stroke-width="2.6"/>
      <path d="M820 646 V602 M842 646 V598 M864 646 V604 M1036 646 V604 M1058 646 V598 M1080 646 V602 M950 548 V516" stroke="var(--c-dark)" stroke-width="2.6"/>
      <g fill="var(--c-accent)"><path d="M822 604 L846 598 L846 612 L822 618 Z"/><path d="M844 600 L868 594 L868 608 L844 614 Z"/><path d="M866 606 L890 600 L890 614 L866 620 Z"/><path d="M1038 606 L1062 600 L1062 614 L1038 620 Z"/><path d="M1060 600 L1084 594 L1084 608 L1060 614 Z"/><path d="M1082 604 L1106 598 L1106 612 L1082 618 Z"/><path d="M952 520 L974 516 L974 528 L952 532 Z"/></g>
      <g fill="var(--c-accent2)"><circle cx="826" cy="609" r="2"/><circle cx="848" cy="605" r="2"/><circle cx="870" cy="611" r="2"/><circle cx="1042" cy="611" r="2"/><circle cx="1064" cy="605" r="2"/><circle cx="1086" cy="609" r="2"/></g>
    </g>
    </g>
    <g>
      <rect x="1152" y="700" width="52" height="58" fill="var(--c-red)"/>
      <rect x="1152" y="700" width="52" height="5" fill="var(--c-red2)" opacity=".6"/>
      <path d="M1140 702 C 1154 696 1160 688 1164 672 H 1192 C 1196 688 1202 696 1216 702 Q 1196 708 1178 704 Q 1160 708 1140 702 Z" fill="var(--c-gold)"/>
      <path d="M1140 702 Q 1160 708 1178 704 Q 1196 708 1216 702" fill="none" stroke="var(--c-gold2)" stroke-width="3"/>
      <rect x="1168" y="660" width="20" height="12" fill="var(--c-red2)"/>
      <path d="M1160 666 C 1168 660 1172 654 1176 642 H 1180 C 1184 654 1188 660 1196 666 Z" fill="var(--c-gold)"/>
      <path d="M1178 642 V632" stroke="var(--c-gold2)" stroke-width="2.4"/><circle cx="1178" cy="630" r="3" fill="var(--c-accent2)"/>
      <g fill="var(--c-arch)"><path d="M1170 758 V738 Q 1178 726 1186 738 V758 Z"/></g>
      <g class="lights-layer" fill="#ffd98a"><path d="M1170 758 V738 Q 1178 726 1186 738 V758 Z"/></g>
    </g>
    <g transform="translate(1350 758) scale(1.28) translate(-1350 -758)">
      <ellipse class="lamp-glow" cx="1350" cy="580" rx="110" ry="90" opacity=".5"/>
      <path d="M1244 758 Q 1244 720 1350 720 Q 1456 720 1456 758 Z" fill="var(--c-stone)"/>
      <path d="M1262 745 Q 1262 706 1350 706 Q 1438 706 1438 745 Z" fill="var(--c-stone2)" opacity=".6"/>
      <path d="M1280 732 Q 1280 696 1350 696 Q 1420 696 1420 732 Z" fill="var(--c-light)" opacity=".8"/>
      <path d="M1244 758 Q 1244 720 1350 720 Q 1456 720 1456 758" fill="none" stroke="var(--c-stone2)" stroke-width="3" opacity=".6"/>
      <path d="M1262 745 Q 1262 706 1350 706 Q 1438 706 1438 745" fill="none" stroke="var(--c-light)" stroke-width="2.4" opacity=".5"/>
      <g stroke="var(--c-stone2)" stroke-width="3" opacity=".5"><path d="M1270 738 v14 M1296 726 v22 M1350 718 v22 M1404 726 v22 M1430 738 v14"/></g>
      <rect x="1300" y="622" width="100" height="74" fill="var(--c-red)"/>
      <path d="M1310 660 V696 M1330 660 V696 M1350 660 V696 M1370 660 V696 M1390 660 V696" stroke="var(--c-accent2)" stroke-width="5"/>
      <g fill="var(--c-arch)"><path d="M1316 696 V664 Q1326 650 1336 664 V696 Z M1344 696 V664 Q1350 652 1356 664 V696 Z M1364 696 V664 Q1374 650 1384 664 V696 Z"/></g>
      <g class="lights-layer" fill="#ffd98a"><path d="M1316 696 V664 Q1326 650 1336 664 V696 Z M1344 696 V664 Q1350 652 1356 664 V696 Z M1364 696 V664 Q1374 650 1384 664 V696 Z"/></g>
      <path d="M1268 628 C 1300 618 1316 606 1322 580 H 1378 C 1384 606 1400 618 1432 628 Q 1390 636 1350 630 Q 1310 636 1268 628 Z" fill="var(--c-blue)"/>
      <path d="M1268 628 Q 1310 636 1350 630 Q 1390 636 1432 628" fill="none" stroke="var(--c-blue2)" stroke-width="4"/>
      <rect x="1322" y="562" width="56" height="18" fill="var(--c-red2)"/>
      <path d="M1296 568 C 1316 560 1326 550 1332 524 H 1368 C 1374 550 1384 560 1404 568 Q 1380 574 1350 570 Q 1320 574 1296 568 Z" fill="var(--c-blue)"/>
      <path d="M1296 568 Q 1320 574 1350 570 Q 1380 574 1404 568" fill="none" stroke="var(--c-blue2)" stroke-width="4"/>
      <path d="M1316 528 C 1326 512 1336 496 1350 470 C 1364 496 1374 512 1384 528 Q 1350 536 1316 528 Z" fill="var(--c-blue)"/>
      <path d="M1316 528 Q 1350 536 1384 528" fill="none" stroke="var(--c-blue2)" stroke-width="4"/>
      <path d="M1350 470 V452" stroke="var(--c-accent2)" stroke-width="3"/>
      <circle cx="1350" cy="448" r="6" fill="var(--c-accent2)"/>
    </g>
    </g>
    ${skyline({ x: 1500, end: 1640, base: 758, minW: 32, maxW: 54, minH: 50, maxH: 84, fills: ["var(--c-mid2)", "var(--c-far2)"], win: true, winX: 14, winY: 20, seed: 722 })}
  </g>
  <g id="l-city-mid">
    ${roundTree(486, 764, 0.58)}
    ${roundTree(616, 762, 0.48)}
    ${conifer(1150, 764, 0.6)}
    ${roundTree(1206, 762, 0.5)}
    ${roundTree(1570, 762, 0.6)}
  </g>
  <g id="l-city-near"></g>
  <g id="l-city-front">
    <defs>
      <linearGradient id="beijing-ground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--c-ground)"/><stop offset="1" stop-color="var(--c-ground2)"/></linearGradient>
    </defs>
    <rect x="-40" y="756" width="1680" height="148" fill="url(#beijing-ground)"/>
    <rect x="-40" y="756" width="1680" height="12" fill="var(--c-stone2)" opacity=".6"/>
    <rect x="-40" y="768" width="1680" height="16" fill="var(--c-light)" opacity=".12"/>
    <path d="M-40 760 H1640" stroke="var(--c-light)" stroke-width="5" opacity=".35"/>
    <path d="M-40 784 H1640" stroke="var(--c-ground2)" stroke-width="3" opacity=".4"/>
    <g stroke="var(--c-ground2)" stroke-width="2" opacity=".3"><path d="M-40 806 H1640 M-40 848 H1640 M-40 888 H1640 M160 760 L100 900 M420 760 L390 900 M680 760 L670 900 M940 760 L950 900 M1200 760 L1230 900 M1460 760 L1510 900"/></g>
    <g>${paving}</g>
    ${puddles([[770, 862, 44, 7], [1006, 880, 64, 9], [1180, 852, 38, 6], [900, 890, 48, 8]])}
    ${lion(652, 850, 1)}
    ${lion(1164, 850, -1)}
    ${blossomTree(196, 792, 0.84)}
    ${roundTree(340, 786, 0.64)}
    ${roundTree(1514, 788, 0.78)}
    ${lantern(740, 800, 1)}
    ${lantern(1258, 798, -1)}
    <g transform="translate(704 806)">
      <ellipse cx="0" cy="2" rx="18" ry="4" fill="var(--c-dark)" opacity=".22"/>
      <rect x="-12" y="-8" width="24" height="10" rx="2" fill="var(--c-stone2)"/>
      <rect x="-7" y="-96" width="14" height="90" fill="var(--c-light)"/>
      <rect x="1" y="-96" width="6" height="90" fill="var(--c-stone2)" opacity=".45"/>
      <path d="M-7 -82 q -22 -4 -28 -14 q 18 0 28 6 Z M7 -82 q 22 -4 28 -14 q -18 0 -28 6 Z" fill="var(--c-stone)"/>
      <rect x="-18" y="-104" width="36" height="9" rx="3" fill="var(--c-stone)"/>
      <circle cx="0" cy="-110" r="6.5" fill="var(--c-stone)"/>
    </g>
    <g transform="translate(1198 806)">
      <ellipse cx="0" cy="2" rx="18" ry="4" fill="var(--c-dark)" opacity=".22"/>
      <rect x="-12" y="-8" width="24" height="10" rx="2" fill="var(--c-stone2)"/>
      <rect x="-7" y="-96" width="14" height="90" fill="var(--c-light)"/>
      <rect x="1" y="-96" width="6" height="90" fill="var(--c-stone2)" opacity=".45"/>
      <path d="M-7 -82 q -22 -4 -28 -14 q 18 0 28 6 Z M7 -82 q 22 -4 28 -14 q -18 0 -28 6 Z" fill="var(--c-stone)"/>
      <rect x="-18" y="-104" width="36" height="9" rx="3" fill="var(--c-stone)"/>
      <circle cx="0" cy="-110" r="6.5" fill="var(--c-stone)"/>
    </g>
    <g>
      <rect x="300" y="836" width="112" height="14" rx="3" fill="var(--c-stone2)"/>
      <rect x="300" y="836" width="112" height="4" rx="2" fill="var(--c-stone)"/>
      <g fill="var(--c-accent)"><circle cx="316" cy="832" r="5"/><circle cx="336" cy="830" r="6"/><circle cx="358" cy="833" r="5"/><circle cx="378" cy="830" r="6"/><circle cx="398" cy="833" r="5"/></g>
      <g fill="var(--c-accent2)"><circle cx="308" cy="835" r="3"/><circle cx="346" cy="835" r="3"/><circle cx="388" cy="835" r="3"/></g>
      <rect x="1420" y="836" width="112" height="14" rx="3" fill="var(--c-stone2)"/>
      <rect x="1420" y="836" width="112" height="4" rx="2" fill="var(--c-stone)"/>
      <g fill="var(--c-accent)"><circle cx="1436" cy="832" r="5"/><circle cx="1456" cy="830" r="6"/><circle cx="1478" cy="833" r="5"/><circle cx="1498" cy="830" r="6"/><circle cx="1518" cy="833" r="5"/></g>
      <g fill="var(--c-accent2)"><circle cx="1428" cy="835" r="3"/><circle cx="1466" cy="835" r="3"/><circle cx="1508" cy="835" r="3"/></g>
    </g>
    ${person(812, 792, 0.86, "var(--c-red)")}
    ${person(1088, 792, 0.86, "var(--c-red)")}
    ${person(856, 806, 0.7, "var(--c-gold2)")}
    ${person(1044, 806, 0.7, "var(--c-gold2)")}
    ${person(462, 862, 0.8, "var(--c-accent)")}
    ${person(498, 866, 0.66)}
    ${person(640, 860, 0.74, "var(--c-accent3)")}
    ${person(1220, 862, 0.82, "var(--c-red)")}
    ${person(1256, 866, 0.64)}
    ${person(1460, 856, 0.78, "var(--c-accent)")}
    ${person(1492, 860, 0.64, "var(--c-accent2)")}
    ${person(900, 852, 0.92)}
    ${person(944, 856, 0.78)}
    ${person(1074, 840, 0.84)}
    ${person(834, 838, 0.7)}
    ${person(1320, 850, 0.86)}
    ${person(1354, 854, 0.7)}
    ${person(564, 848, 0.8)}
  </g>`;
}

function shanghaiArt() {
  const random = rng(1843);
  let columns = "";
  for (let i = 0; i < 6; i += 1) columns += `<rect x="${532 + i * 26}" y="706" width="9" height="54" fill="var(--c-light)"/><rect x="${538 + i * 26}" y="706" width="3" height="54" fill="var(--c-stone2)" opacity=".45"/>`;
  let bundWindows = "";
  for (let i = 0; i < 4; i += 1) bundWindows += `<rect x="${432 + i * 20}" y="686" width="11" height="14"/>`;
  for (let i = 0; i < 3; i += 1) bundWindows += `<rect x="${706 + i * 16}" y="690" width="10" height="13"/>`;
  let curve = "";
  for (let i = 0; i < 6; i += 1) curve += `<path d="M${n(1212 + i * 3)} ${n(726 - i * 58)} Q ${n(1250 + i * 2)} ${n(720 - i * 60)} ${n(1284 - i * 2)} ${n(738 - i * 62)}" fill="none" stroke="var(--c-glass2)" stroke-width="2.4" opacity=".55"/>`;
  let stripe = "";
  for (let i = 0; i < 5; i += 1) stripe += `<rect x="1000" y="${n(654 + i * 20)}" width="20" height="10" fill="var(--c-light)" opacity=".25"/>`;
  let towerLights = [];
  for (let i = 0; i < 5; i += 1) towerLights.push(`<circle cx="${1110 + i * 10}" cy="${472 + (i % 2) * 20}" r="2.4" fill="#ffd98a"/>`);
  let pearlDots = "";
  for (let i = 0; i < 8; i += 1) {
    const a = (i / 8) * Math.PI * 2;
    pearlDots += `<circle cx="${n(950 + Math.cos(a) * 32)}" cy="${n(596 + Math.sin(a) * 32)}" r="3" fill="#ffe6b0"/>`;
  }
  for (let i = 0; i < 5; i += 1) {
    const a = (i / 5) * Math.PI * 2;
    pearlDots += `<circle cx="${n(950 + Math.cos(a) * 17)}" cy="${n(512 + Math.sin(a) * 17)}" r="2.6" fill="#ffe6b0"/>`;
  }
  let rail = `<path d="M-20 752 H500" stroke="var(--c-stone2)" stroke-width="2.4" opacity=".7"/>`;
  for (let bx = -20; bx < 500; bx += 26) rail += `<rect x="${bx}" y="750" width="3" height="10" fill="var(--c-stone2)"/><rect x="${bx - 3}" y="746" width="9" height="4" rx="2" fill="var(--c-light)" opacity=".7"/>`;
  let planters = "";
  for (const px of [180, 368]) {
    planters += `<rect x="${px}" y="742" width="48" height="14" rx="3" fill="var(--c-stone2)"/><ellipse cx="${px + 14}" cy="738" rx="13" ry="7" fill="var(--c-green)"/><ellipse cx="${px + 34}" cy="738" rx="13" ry="7" fill="var(--c-green)"/><circle cx="${px + 9}" cy="734" r="2.8" fill="var(--c-accent)"/><circle cx="${px + 24}" cy="731" r="2.8" fill="var(--c-accent2)"/><circle cx="${px + 39}" cy="734" r="2.8" fill="var(--c-accent)"/>`;
  }
  return `
  <g id="l-city-back">
    ${ridge([[-40, 700], [260, 684], [560, 696], [860, 688], [1160, 696], [1440, 686], [1640, 692]], 800, "var(--c-far2)", { opacity: 0.6 })}
  </g>
  <g id="l-city-far">
    ${skyline({ x: 420, end: 860, base: 760, minW: 34, maxW: 60, minH: 50, maxH: 130, fills: ["var(--c-far2)", "var(--c-mid2)", "var(--c-mid)"], win: true, winX: 15, winY: 21, seed: 731 })}
    ${skyline({ x: 1460, end: 1640, base: 760, minW: 34, maxW: 58, minH: 60, maxH: 160, fills: ["var(--c-mid)", "var(--c-far2)"], win: true, winX: 15, winY: 21, seed: 732 })}
    <g>
      <ellipse class="lamp-glow" cx="950" cy="540" rx="120" ry="130" opacity=".5"/>
      <path d="M950 640 L900 760 H922 L958 664 Z" fill="var(--c-pearl2)"/>
      <path d="M950 640 L1000 760 H978 L942 664 Z" fill="var(--c-pearl2)"/>
      <path d="M942 640 H958 L962 760 H938 Z" fill="var(--c-pearl2)"/>
      <rect x="943" y="466" width="14" height="90" fill="var(--c-pearl2)"/>
      <rect x="945" y="416" width="10" height="74" fill="var(--c-pearl2)"/>
      <ellipse cx="950" cy="760" rx="48" ry="8" fill="var(--c-stone2)" opacity=".7"/>
      <rect x="900" y="754" width="100" height="9" rx="3" fill="var(--c-stone)"/>
      <circle cx="950" cy="596" r="44" fill="var(--c-pearl)"/>
      <path d="M950 552 A44 44 0 0 0 950 640 A26 44 0 0 0 950 552 Z" fill="var(--c-pearl2)" opacity=".4"/>
      <g fill="none" stroke="var(--c-pearl2)" stroke-width="2" opacity=".55"><path d="M950 552 V640 M917 564 Q 928 596 917 628 M938 553 Q 944 596 938 639 M962 553 Q 956 596 962 639 M983 564 Q 972 596 983 628 M906 596 H994"/></g>
      <circle cx="950" cy="596" r="44" fill="none" stroke="var(--c-pearl2)" stroke-width="5" opacity=".6"/>
      <ellipse cx="950" cy="584" rx="34" ry="11" fill="var(--c-light)" opacity=".3"/>
      <path d="M912 620 Q 950 646 988 620 A44 44 0 0 1 912 620 Z" fill="var(--c-pearl2)" opacity=".35"/>
      <circle cx="950" cy="512" r="26" fill="var(--c-pearl)"/>
      <g fill="none" stroke="var(--c-pearl2)" stroke-width="1.8" opacity=".55"><path d="M950 486 V538 M924 512 H976 M932 494 Q 940 512 932 530 M968 494 Q 960 512 968 530"/></g>
      <ellipse cx="950" cy="504" rx="19" ry="7" fill="var(--c-light)" opacity=".3"/>
      <circle cx="950" cy="452" r="15" fill="var(--c-pearl)"/>
      <g fill="none" stroke="var(--c-pearl2)" stroke-width="1.6" opacity=".55"><path d="M950 437 V467 M935 452 H965"/></g>
      <path d="M945 440 L950 352 L955 440 Z" fill="var(--c-pearl2)"/>
      <path d="M950 352 V334" stroke="var(--c-pearl2)" stroke-width="2.6"/>
      <circle class="lamp" cx="950" cy="332" r="4.4"/>
      <g class="lights-layer">${pearlDots}</g>
    </g>
    <g>
      <ellipse class="lamp-glow" cx="1130" cy="500" rx="90" ry="120" opacity=".45"/>
      <rect x="1102" y="640" width="56" height="120" fill="var(--c-steel)"/>
      <rect x="1108" y="584" width="44" height="56" fill="var(--c-steel)"/>
      <rect x="1114" y="534" width="32" height="50" fill="var(--c-steel)"/>
      <rect x="1119" y="496" width="22" height="38" fill="var(--c-steel)"/>
      <rect x="1102" y="640" width="12" height="120" fill="var(--c-light)" opacity=".4"/>
      <rect x="1108" y="584" width="10" height="56" fill="var(--c-light)" opacity=".4"/>
      <rect x="1114" y="534" width="8" height="50" fill="var(--c-light)" opacity=".4"/>
      <rect x="1119" y="496" width="6" height="38" fill="var(--c-light)" opacity=".4"/>
      <path d="M1102 640 H1158 M1108 584 H1152 M1114 534 H1146 M1119 496 H1141" stroke="var(--c-steel2)" stroke-width="3"/>
      <g class="lights-layer">${towerLights.join("")}</g>
      ${facade(1110, 600, 40, 152, { cols: 3, rows: 7, mx: 4, my: 5, gx: 4, gy: 6, lit: 0.5, seed: 733 })}
      <g class="lights-layer">${facade(1110, 600, 40, 152, { cols: 3, rows: 7, mx: 4, my: 5, gx: 4, gy: 6, lit: 0.8, seed: 734 })}</g>
      <path d="M1124 496 L1130 424 L1136 496 Z" fill="var(--c-steel2)"/>
      <path d="M1130 424 V394" stroke="var(--c-steel2)" stroke-width="2.8"/>
    </g>
    <g>
      <ellipse class="lamp-glow" cx="1250" cy="450" rx="90" ry="140" opacity=".5"/>
      <path d="M1204 760 C 1210 610 1230 476 1252 350 C 1262 470 1276 616 1290 760 Z" fill="var(--c-glass)"/>
      <path d="M1204 760 C 1210 610 1230 476 1252 350 L1260 400 C 1244 520 1232 650 1228 760 Z" fill="var(--c-light)" opacity=".32"/>
      <g>${curve}</g>
      <path d="M1250 350 L1264 362 L1258 372 Z" fill="var(--c-glass2)"/>
      ${facade(1226, 576, 44, 178, { cols: 3, rows: 8, mx: 4, my: 5, gx: 4, gy: 6, lit: 0.5, seed: 735 })}
      <g class="lights-layer">${facade(1226, 576, 44, 178, { cols: 3, rows: 8, mx: 4, my: 5, gx: 4, gy: 6, lit: 0.8, seed: 736 })}</g>
    </g>
    <g>
      <ellipse class="lamp-glow" cx="1380" cy="480" rx="80" ry="130" opacity=".45"/>
      <path d="M1352 760 L1366 474 L1372 420 H1388 L1394 474 L1408 760 Z" fill="var(--c-glass2)"/>
      <path d="M1352 760 L1366 474 L1372 420 L1380 420 L1374 474 L1366 760 Z" fill="var(--c-light)" opacity=".28"/>
      <path d="M1374 436 H1386 L1389 464 H1371 Z" fill="var(--c-far2)"/>
      ${facade(1366, 500, 30, 254, { cols: 2, rows: 10, mx: 4, my: 5, gx: 4, gy: 7, lit: 0.5, seed: 737 })}
      <g class="lights-layer">${facade(1366, 500, 30, 254, { cols: 2, rows: 10, mx: 4, my: 5, gx: 4, gy: 7, lit: 0.8, seed: 738 })}</g>
    </g>
    <g fill="none" stroke="var(--c-light)" stroke-width="2" opacity=".3"><path d="M1212 700 H1284 M1218 660 H1278 M1226 620 H1268 M1368 520 H1400 M1370 560 H1402 M1354 700 H1408"/></g>
    <g class="lights-layer" fill="#ffd98a"><circle cx="1252" cy="352" r="3.4"/><circle cx="1130" cy="394" r="3"/><circle cx="1380" cy="422" r="3"/><circle cx="1010" cy="334" r="4"/></g>
  </g>
  <g id="l-city-mid">
    <g>
      <ellipse class="lamp-glow" cx="120" cy="690" rx="150" ry="80" opacity=".35"/>
      <rect x="20" y="672" width="190" height="90" fill="var(--c-stone)"/>
      <rect x="20" y="672" width="190" height="7" fill="var(--c-light)" opacity=".6"/>
      <path d="M12 674 L115 640 L218 674 Z" fill="var(--c-green)"/>
      <rect x="96" y="628" width="38" height="48" fill="var(--c-cream)"/>
      <path d="M90 632 C 90 606 104 594 115 588 C 126 594 140 606 140 632 Z" fill="var(--c-stone2)"/>
      <rect x="111" y="572" width="8" height="18" fill="var(--c-stone2)"/>
      <path d="M115 570 V556" stroke="var(--c-stone2)" stroke-width="2.4"/>
      <g>${facade(32, 688, 166, 56, { cols: 6, rows: 2, mx: 8, my: 6, gx: 10, gy: 8, lit: 0.5, seed: 741 })}</g>
      <g class="lights-layer">${facade(32, 688, 166, 56, { cols: 6, rows: 2, mx: 8, my: 6, gx: 10, gy: 8, lit: 0.8, seed: 742 })}</g>
      <rect x="20" y="752" width="190" height="10" fill="var(--c-stone2)"/>
    </g>
    <g>
      <rect x="222" y="652" width="196" height="110" fill="var(--c-cream)"/>
      <rect x="222" y="652" width="196" height="7" fill="var(--c-light)" opacity=".6"/>
      <rect x="236" y="632" width="168" height="20" fill="var(--c-stone)"/>
      <path d="M228 634 L320 606 L412 634 Z" fill="var(--c-stone2)"/>
      <path d="M252 634 H388" stroke="var(--c-light)" stroke-width="3" opacity=".5"/>
      <g fill="var(--c-light)"><rect x="244" y="672" width="9" height="80"/><rect x="274" y="672" width="9" height="80"/><rect x="304" y="672" width="9" height="80"/><rect x="334" y="672" width="9" height="80"/><rect x="364" y="672" width="9" height="80"/><rect x="394" y="672" width="9" height="80"/></g>
      <g fill="var(--c-stone2)" opacity=".5"><rect x="250" y="672" width="3" height="80"/><rect x="280" y="672" width="3" height="80"/><rect x="310" y="672" width="3" height="80"/><rect x="340" y="672" width="3" height="80"/><rect x="370" y="672" width="3" height="80"/><rect x="400" y="672" width="3" height="80"/></g>
      <g class="win-glass"><rect x="256" y="680" width="12" height="16" rx="2"/><rect x="286" y="680" width="12" height="16" rx="2"/><rect x="316" y="680" width="12" height="16" rx="2"/><rect x="346" y="680" width="12" height="16" rx="2"/><rect x="376" y="680" width="12" height="16" rx="2"/></g>
      <g class="lights-layer" fill="#ffe6b0"><rect x="256" y="680" width="12" height="16" rx="2"/><rect x="286" y="680" width="12" height="16" rx="2"/><rect x="316" y="680" width="12" height="16" rx="2"/><rect x="346" y="680" width="12" height="16" rx="2"/><rect x="376" y="680" width="12" height="16" rx="2"/></g>
      <rect x="222" y="752" width="196" height="10" fill="var(--c-stone2)"/>
      <path d="M412 672 V606" stroke="var(--c-dark)" stroke-width="2.4"/><path d="M414 608 L438 614 L414 622 Z" fill="var(--c-accent)"/>
    </g>
    <g>
      <rect x="420" y="672" width="100" height="90" fill="var(--c-cream)"/>
      <rect x="420" y="672" width="100" height="7" fill="var(--c-light)" opacity=".6"/>
      <path d="M420 672 L470 636 L520 672 Z" fill="var(--c-green)"/>
      <path d="M452 652 L470 636 L488 652 Z" fill="var(--c-light)" opacity=".18"/>
      <g fill="var(--c-arch)">${bundWindows}</g>
      <g class="lights-layer" fill="#ffd98a">${bundWindows}</g>
      <rect x="520" y="690" width="170" height="72" fill="var(--c-stone)"/>
      <rect x="520" y="690" width="170" height="7" fill="var(--c-light)" opacity=".65"/>
      <rect x="526" y="704" width="158" height="58" fill="var(--c-stone2)" opacity=".45"/>
      ${columns}
      <rect x="512" y="684" width="186" height="10" fill="var(--c-stone2)"/>
      <rect x="586" y="590" width="34" height="96" fill="var(--c-cream)"/>
      <rect x="586" y="590" width="9" height="96" fill="var(--c-light)" opacity=".4"/>
      <circle cx="603" cy="626" r="15" fill="var(--c-light)"/>
      <circle cx="603" cy="626" r="15" fill="none" stroke="var(--c-accent2)" stroke-width="3.4"/>
      <path d="M603 626 V616 M603 626 L611 630" stroke="var(--c-dark)" stroke-width="2.6" stroke-linecap="round"/>
      <g class="lights-layer"><circle cx="603" cy="626" r="13" fill="#ffe6b0"/><path d="M603 626 V616 M603 626 L611 630" stroke="var(--c-dark)" stroke-width="2.6" stroke-linecap="round"/></g>
      <rect x="580" y="584" width="46" height="8" fill="var(--c-stone2)"/>
      <path d="M582 584 L603 550 L624 584 Z" fill="var(--c-green)"/>
      <path d="M603 550 V534" stroke="var(--c-accent2)" stroke-width="2.4"/>
      <path d="M604 534 L626 530 L626 541 L604 545 Z" fill="var(--c-accent)"/>
      <rect x="690" y="676" width="70" height="86" fill="var(--c-stone2)"/>
      <rect x="690" y="676" width="70" height="6" fill="var(--c-light)" opacity=".55"/>
    </g>
    ${roundTree(792, 762, 0.5)}
    ${lampPost(820, 754, 0.84, { side: 1 })}
  </g>
  <g id="l-city-near"></g>
  <g id="l-city-front">
    <defs>
      <linearGradient id="shanghai-water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--c-water)"/><stop offset="1" stop-color="var(--c-water2)"/></linearGradient>
    </defs>
    <rect x="-40" y="764" width="1680" height="136" fill="url(#shanghai-water)"/>
    <rect x="-40" y="756" width="540" height="16" fill="var(--c-quay)"/>
    <path d="M-40 766 H620" stroke="var(--c-light)" stroke-width="4" opacity=".5"/>
    ${rail}
    ${planters}
    <g stroke="var(--c-light)" stroke-linecap="round" opacity=".25">
      <path d="M900 806 h54 M1060 838 h66 M1180 812 h52 M1320 854 h62 M1440 816 h46 M760 884 h56" stroke-width="3"/>
    </g>
    <g class="lamp-glow"><ellipse cx="950" cy="824" rx="74" ry="30"/><ellipse cx="1130" cy="818" rx="46" ry="22"/><ellipse cx="1250" cy="820" rx="60" ry="26"/><ellipse cx="1380" cy="816" rx="44" ry="20"/></g>
    <g stroke="var(--c-light)" stroke-linecap="round" opacity=".4"><path d="M928 784 v28 M950 780 v38 M972 784 v28 M1368 784 v22 M1386 780 v30 M1404 784 v22 M1118 786 v20 M1134 782 v26 M1240 786 v22 M1258 782 v30" stroke-width="3"/></g>
    ${lampPost(486, 760, 0.82, { side: 1 })}
    ${lampPost(318, 760, 0.82, { side: -1 })}
    ${person(544, 768, 0.72)}
    ${person(574, 768, 0.62)}
    ${person(404, 768, 0.7)}
    ${person(438, 768, 0.6)}
    ${person(628, 768, 0.68)}
    ${person(140, 768, 0.7, "var(--c-stone2)")}
    ${person(176, 770, 0.6, "var(--c-green)")}
    ${person(260, 768, 0.72, "var(--c-accent)")}
    ${person(300, 770, 0.58)}
    ${person(690, 768, 0.64, "var(--c-green)")}
    ${person(720, 770, 0.56, "var(--c-stone2)")}
    ${sailboat(560, 858, 0.56)}
    <g transform="translate(806 856)">
      <ellipse cx="0" cy="22" rx="100" ry="7" fill="var(--c-dark)" opacity=".25"/>
      <rect x="-80" y="-30" width="160" height="32" rx="4" fill="var(--c-cream)"/>
      <rect x="-80" y="-4" width="160" height="8" fill="var(--c-accent)"/>
      <rect x="-90" y="2" width="180" height="14" rx="6" fill="var(--c-dark)"/>
      <rect x="-48" y="-48" width="104" height="18" rx="4" fill="var(--c-cream)"/>
      <rect x="-48" y="-48" width="104" height="4" rx="2" fill="var(--c-light)" opacity=".7"/>
      <g class="win-glass"><rect x="-72" y="-22" width="15" height="14" rx="2"/><rect x="-51" y="-22" width="15" height="14" rx="2"/><rect x="-30" y="-22" width="15" height="14" rx="2"/><rect x="-9" y="-22" width="15" height="14" rx="2"/><rect x="12" y="-22" width="15" height="14" rx="2"/><rect x="33" y="-22" width="15" height="14" rx="2"/><rect x="54" y="-22" width="15" height="14" rx="2"/></g>
      <g class="win-lit"><rect x="-72" y="-22" width="15" height="14" rx="2"/><rect x="-51" y="-22" width="15" height="14" rx="2"/><rect x="-30" y="-22" width="15" height="14" rx="2"/><rect x="-9" y="-22" width="15" height="14" rx="2"/><rect x="12" y="-22" width="15" height="14" rx="2"/><rect x="33" y="-22" width="15" height="14" rx="2"/><rect x="54" y="-22" width="15" height="14" rx="2"/></g>
      <g class="win-lit"><rect x="-42" y="-44" width="12" height="11" rx="2"/><rect x="-22" y="-44" width="12" height="11" rx="2"/><rect x="-2" y="-44" width="12" height="11" rx="2"/><rect x="18" y="-44" width="12" height="11" rx="2"/><rect x="38" y="-44" width="12" height="11" rx="2"/></g>
      <circle class="lamp" cx="-84" cy="-10" r="3.6"/><circle class="lamp" cx="84" cy="-10" r="3.6"/>
    </g>
    <g transform="translate(1396 862)">
      <ellipse cx="0" cy="14" rx="56" ry="5" fill="var(--c-dark)" opacity=".22"/>
      <path d="M-48 0 L48 0 L38 12 H-38 Z" fill="var(--c-dark)"/>
      <rect x="-34" y="-20" width="58" height="20" rx="3" fill="var(--c-cream)"/>
      <rect x="-36" y="-25" width="62" height="6" rx="2" fill="var(--c-green)"/>
      <g class="win-lit"><rect x="-28" y="-16" width="12" height="10" rx="2"/><rect x="-12" y="-16" width="12" height="10" rx="2"/><rect x="4" y="-16" width="12" height="10" rx="2"/></g>
      <path d="M24 -24 V-44" stroke="var(--c-dark)" stroke-width="3"/>
      <circle class="lamp" cx="36" cy="-8" r="3.4"/>
    </g>
    ${sailboat(1598, 856, 0.5, { flip: true })}
    <g class="lamp-glow"><ellipse cx="950" cy="812" rx="70" ry="26"/><ellipse cx="1250" cy="810" rx="60" ry="24"/><ellipse cx="1130" cy="806" rx="44" ry="20"/><ellipse cx="1380" cy="808" rx="46" ry="20"/><ellipse cx="600" cy="804" rx="52" ry="18"/><ellipse cx="220" cy="804" rx="44" ry="16"/></g>
    <g fill="none" stroke="var(--c-light)" stroke-width="3" stroke-linecap="round" opacity=".4"><path d="M930 786 v30 M946 782 v44 M962 786 v30 M1240 786 v26 M1256 782 v36 M1272 786 v26 M1368 786 v22 M1384 782 v30 M1118 786 v22 M1134 782 v28"/></g>
    <g transform="translate(330 846)">
      <ellipse cx="0" cy="12" rx="70" ry="5" fill="var(--c-dark)" opacity=".22"/>
      <path d="M-64 0 H64 L52 13 H-52 Z" fill="var(--c-cream)"/>
      <path d="M-40 -22 H22 L36 -2 H-48 Z" fill="var(--c-light)"/>
      <path d="M-44 -24 H26" stroke="var(--c-green)" stroke-width="4"/>
      <g class="win-glass"><rect x="-34" y="-18" width="11" height="9" rx="2"/><rect x="-19" y="-18" width="11" height="9" rx="2"/><rect x="-4" y="-18" width="11" height="9" rx="2"/><rect x="11" y="-18" width="11" height="9" rx="2"/></g>
      <g class="win-lit"><rect x="-34" y="-18" width="11" height="9" rx="2"/><rect x="-19" y="-18" width="11" height="9" rx="2"/><rect x="-4" y="-18" width="11" height="9" rx="2"/><rect x="11" y="-18" width="11" height="9" rx="2"/></g>
      <path d="M26 -24 V-48" stroke="var(--c-dark)" stroke-width="3"/><path d="M28 -48 L50 -42 L28 -36 Z" fill="var(--c-accent)"/>
      <circle class="lamp" cx="44" cy="-8" r="3.2"/>
    </g>
    <ellipse id="l-lake-reflection" cx="0" cy="838" rx="66" ry="106" fill="url(#l-glow-reflection)"/>
  </g>`;
}

function hongKongArt() {
  const random = rng(1841);
  const sail = (mx, top, w, h, fill) => {
    let out = `<path d="M${mx} ${top} Q ${mx + w * 0.7} ${top + 2} ${mx + w} ${top + h * 0.26} L${mx + w * 0.94} ${top + h * 0.68} L${mx + w * 0.86} ${top + h} H ${mx} Z" fill="${fill}"/>`;
    for (let i = 1; i < 4; i += 1) out += `<path d="M${mx} ${n(top + (h * i) / 4)} H ${n(mx + w * (0.97 - i * 0.02))}" stroke="var(--c-wood2)" stroke-width="2.4" opacity=".7"/>`;
    return out;
  };
  let lower = "";
  for (let i = 0; i < 8; i += 1) lower += `<rect x="${-66 + i * 17}" y="-28" width="12" height="12" rx="2"/>`;
  let upper = "";
  for (let i = 0; i < 6; i += 1) upper += `<rect x="${-54 + i * 19}" y="-48" width="13" height="9" rx="2"/>`;
  let braces = "";
  for (let i = 0; i < 4; i += 1) braces += `<path d="M${n(882 - i * 2)} ${n(700 - i * 64)} L${n(904 + i * 1)} ${n(668 - i * 64)} M${n(904 + i * 1)} ${n(700 - i * 64)} L${n(882 - i * 2)} ${n(668 - i * 64)}" stroke="var(--c-light)" stroke-width="2.6" opacity=".55"/>`;
  let bctLights = [];
  for (let i = 0; i < 7; i += 1) bctLights.push(`<path d="M${n(880 - i * 1.4)} ${n(716 - i * 40)} H${n(906 + i * 0.8)}" stroke="#ffd98a" stroke-width="3" opacity=".85"/>`);
  let ifcLines = "";
  for (let i = 0; i < 8; i += 1) ifcLines += `<path d="M1098 ${n(520 + i * 30)} H1126" stroke="var(--c-glass2)" stroke-width="2.4" opacity=".5"/>`;
  let waveLines = "";
  for (let i = 0; i < 12; i += 1) waveLines += `<path d="M${n(380 + random() * 1240)} ${n(818 + random() * 66)} h${n(30 + random() * 40)}" stroke="var(--c-light)" stroke-width="3" stroke-linecap="round" opacity=".25"/>`;
  const shopSpecs = [[416, 58, 128, "var(--c-mid2)"], [474, 54, 106, "var(--c-stone)"], [528, 60, 136, "var(--c-mid)"], [588, 56, 112, "var(--c-mid2)"], [644, 62, 124, "var(--c-stone)"], [1448, 60, 122, "var(--c-mid2)"], [1508, 58, 138, "var(--c-stone)"], [1566, 66, 116, "var(--c-mid)"]];
  let shops = "";
  for (const [sx, sw, sh, fill] of shopSpecs) {
    const top = 758 - sh;
    shops += `<rect x="${sx}" y="${top}" width="${sw}" height="${sh}" fill="${fill}"/>`;
    shops += `<rect x="${sx}" y="${top - 6}" width="${sw}" height="8" fill="var(--c-dark)" opacity=".5"/>`;
    shops += `<rect x="${sx + sw - 10}" y="${top}" width="10" height="${sh}" fill="var(--c-dark)" opacity=".15"/>`;
    shops += facade(sx + 6, top + 12, sw - 12, sh - 48, { cols: 3, rows: 3, mx: 4, my: 5, gx: 5, gy: 7, lit: 0.58, seed: 747 + sx });
    shops += `<g class="lights-layer">${facade(sx + 6, top + 12, sw - 12, sh - 48, { cols: 3, rows: 3, mx: 4, my: 5, gx: 5, gy: 7, lit: 0.85, seed: 748 + sx })}</g>`;
    shops += `<rect x="${sx + 6}" y="722" width="${sw - 12}" height="36" fill="var(--c-wood)"/>`;
    shops += `<rect x="${sx + sw / 2 - 8}" y="732" width="16" height="26" fill="var(--c-arch)"/>`;
    shops += `<g class="lights-layer" fill="#ffd98a"><rect x="${sx + 6}" y="722" width="${sw - 12}" height="36"/></g>`;
    shops += `<path d="M${sx + 6} 722 h${sw - 12} l-6 9 h-${sw - 12} Z" fill="var(--c-accent)"/>`;
    shops += `<rect x="${sx + 4}" y="${top + 4}" width="${sw - 8}" height="5" fill="var(--c-light)" opacity=".35"/>`;
  }
  const neon = (x, top, h, fill) => {
    let bars = "";
    const count = Math.max(2, Math.floor((h - 14) / 24));
    for (let i = 0; i < count; i += 1) bars += `<rect x="${x - (i % 2 ? 12 : 9)}" y="${top + 10 + i * 23}" width="${i % 2 ? 24 : 18}" height="11" rx="2"/>`;
    return `<g><path d="M${x - 17} ${top + 12} h-18 M${x + 17} ${top + 12} h24 M${x} ${top} v-12" stroke="var(--c-dark)" stroke-width="4" opacity=".55"/><rect class="neon" x="${x - 17}" y="${top}" width="34" height="${h}" rx="4" fill="${fill}"/><rect x="${x - 17}" y="${top}" width="34" height="${h}" rx="4" fill="none" stroke="var(--c-light)" stroke-width="2.6" opacity=".6"/><g fill="var(--c-light)" opacity=".9">${bars}</g><ellipse class="lamp-glow" cx="${x}" cy="${top + h / 2}" rx="42" ry="${h * 0.6}"/></g>`;
  };
  const signs = `${neon(486, 596, 134, "var(--c-neonP)")}${neon(540, 568, 152, "var(--c-accent2)")}${neon(598, 602, 124, "var(--c-neonC)")}${neon(652, 576, 146, "var(--c-accent)")}${neon(1484, 588, 136, "var(--c-neonG)")}${neon(1540, 566, 154, "var(--c-accent)")}${neon(1596, 598, 130, "var(--c-neonP)")}`;
  return `
  <g id="l-city-back">
    ${ridge([[-40, 652], [160, 588], [380, 512], [600, 544], [830, 472], [1050, 540], [1270, 506], [1470, 566], [1640, 606]], 810, "var(--c-peak)")}
    ${ridge([[-40, 716], [240, 682], [500, 700], [760, 668], [1000, 700], [1260, 672], [1500, 704], [1640, 690]], 810, "var(--c-peak2)")}
    <g fill="var(--c-peak2)" opacity=".72">
      <circle cx="70" cy="648" r="14"/><circle cx="96" cy="640" r="16"/><circle cx="124" cy="648" r="12"/><circle cx="150" cy="628" r="15"/><circle cx="180" cy="618" r="13"/><circle cx="212" cy="604" r="16"/><circle cx="248" cy="596" r="13"/><circle cx="286" cy="580" r="15"/><circle cx="320" cy="572" r="12"/><circle cx="352" cy="556" r="14"/><circle cx="386" cy="548" r="12"/><circle cx="420" cy="534" r="11"/>
      <circle cx="660" cy="556" r="13"/><circle cx="692" cy="546" r="15"/><circle cx="726" cy="526" r="13"/><circle cx="760" cy="512" r="16"/><circle cx="794" cy="500" r="13"/><circle cx="828" cy="498" r="15"/><circle cx="860" cy="506" r="12"/><circle cx="1060" cy="546" r="14"/><circle cx="1096" cy="536" r="12"/><circle cx="1130" cy="530" r="15"/><circle cx="1166" cy="526" r="12"/><circle cx="1200" cy="516" r="14"/><circle cx="1236" cy="516" r="12"/><circle cx="1270" cy="508" r="13"/><circle cx="1310" cy="516" r="15"/><circle cx="1350" cy="530" r="12"/><circle cx="1390" cy="544" r="14"/><circle cx="1430" cy="554" r="12"/>
    </g>
    <g>
      <rect x="64" y="600" width="16" height="60" fill="var(--c-far2)"/><rect x="84" y="586" width="18" height="74" fill="var(--c-mid2)"/><rect x="106" y="606" width="14" height="54" fill="var(--c-far2)"/><rect x="150" y="566" width="16" height="70" fill="var(--c-mid2)"/><rect x="170" y="552" width="18" height="84" fill="var(--c-far2)"/><rect x="194" y="548" width="16" height="88" fill="var(--c-mid2)"/><rect x="216" y="562" width="14" height="74" fill="var(--c-far2)"/><rect x="246" y="530" width="16" height="84" fill="var(--c-mid2)"/><rect x="268" y="542" width="14" height="72" fill="var(--c-far2)"/><rect x="292" y="512" width="16" height="86" fill="var(--c-mid2)"/>
      <rect x="1080" y="556" width="16" height="64" fill="var(--c-mid2)"/><rect x="1100" y="544" width="14" height="76" fill="var(--c-far2)"/><rect x="1210" y="540" width="16" height="70" fill="var(--c-far2)"/><rect x="1230" y="552" width="14" height="58" fill="var(--c-mid2)"/>
      <g class="lights-layer" fill="#ffd98a"><rect x="68" y="610" width="4" height="5"/><rect x="76" y="622" width="4" height="5"/><rect x="88" y="598" width="4" height="5"/><rect x="96" y="614" width="4" height="5"/><rect x="154" y="578" width="4" height="5"/><rect x="162" y="594" width="4" height="5"/><rect x="174" y="564" width="4" height="5"/><rect x="182" y="584" width="4" height="5"/><rect x="198" y="560" width="4" height="5"/><rect x="206" y="578" width="4" height="5"/><rect x="250" y="544" width="4" height="5"/><rect x="258" y="562" width="4" height="5"/><rect x="296" y="524" width="4" height="5"/><rect x="304" y="546" width="4" height="5"/></g>
    </g>
    <path d="M-40 628 Q 180 566 380 524" fill="none" stroke="var(--c-light)" stroke-width="3" opacity=".18"/>
    <ellipse cx="420" cy="548" rx="150" ry="12" fill="var(--c-light)" opacity=".2"/>
    <path d="M330 496 L320 530 H 338 L348 500 Z M390 496 L400 530 H 382 L372 500 Z" fill="var(--c-steel2)"/>
    <path d="M314 486 Q 322 464 352 462 H 372 Q 402 464 410 486 L 394 496 H 330 Z" fill="var(--c-steel)"/>
    <path d="M314 486 Q 322 464 352 462" fill="none" stroke="var(--c-light)" stroke-width="4" opacity=".55"/>
    <rect x="346" y="450" width="30" height="14" fill="var(--c-steel2)"/>
    <ellipse cx="800" cy="552" rx="260" ry="15" fill="var(--c-light)" opacity=".22"/>
    <ellipse cx="1330" cy="588" rx="190" ry="13" fill="var(--c-light)" opacity=".18"/>
  </g>
  <g id="l-city-far">
    ${skyline({ x: 420, end: 870, base: 762, minW: 32, maxW: 58, minH: 70, maxH: 200, fills: ["var(--c-mid)", "var(--c-mid2)", "var(--c-glass)", "var(--c-far2)"], win: true, winX: 15, winY: 21, seed: 741, antenna: true, antennaChance: 0.42 })}
    <g>
      <ellipse class="lamp-glow" cx="892" cy="520" rx="100" ry="140" opacity=".45"/>
      <path d="M872 762 L880 440 L892 400 L904 440 L908 762 Z" fill="var(--c-glass2)"/>
      <path d="M880 440 L892 400 L892 762 H876 Z" fill="var(--c-light)" opacity=".25"/>
      <path d="M880 440 L904 440 M876 580 H908 M874 700 H908" stroke="var(--c-steel2)" stroke-width="3" opacity=".6"/>
      <g>${braces}</g>
      <path d="M888 400 V372 M895 400 V360" stroke="var(--c-steel2)" stroke-width="2.6"/>
      <g class="lights-layer">${bctLights.join("")}</g>
    </g>
    <g>
      <ellipse class="lamp-glow" cx="1112" cy="480" rx="100" ry="150" opacity=".5"/>
      <path d="M1092 762 L1094 366 Q1112 340 1130 366 L1132 762 Z" fill="var(--c-glass)"/>
      <path d="M1092 762 L1094 366 Q1102 352 1106 356 L1104 762 Z" fill="var(--c-light)" opacity=".3"/>
      <g>${ifcLines}</g>
      <path d="M1100 352 L1112 322 L1124 352" fill="none" stroke="var(--c-steel2)" stroke-width="3"/>
      ${facade(1100, 392, 24, 352, { cols: 2, rows: 11, mx: 3.4, my: 5, gx: 4, gy: 7, lit: 0.5, seed: 742 })}
      <g class="lights-layer">${facade(1100, 392, 24, 352, { cols: 2, rows: 11, mx: 3.4, my: 5, gx: 4, gy: 7, lit: 0.8, seed: 743 })}</g>
    </g>
    <g>
      <ellipse class="lamp-glow" cx="1300" cy="490" rx="90" ry="130" opacity=".45"/>
      <path d="M1280 762 L1286 440 L1300 396 L1314 440 L1320 762 Z" fill="var(--c-steel2)"/>
      <path d="M1286 440 L1300 396 L1300 762 H1284 Z" fill="var(--c-light)" opacity=".24"/>
      <path d="M1300 396 V372" stroke="var(--c-accent2)" stroke-width="3"/>
      <circle cx="1300" cy="368" r="4.4" fill="var(--c-accent2)"/>
      ${facade(1288, 470, 24, 280, { cols: 2, rows: 10, mx: 3.4, my: 5, gx: 4, gy: 7, lit: 0.5, seed: 744 })}
      <g class="lights-layer">${facade(1288, 470, 24, 280, { cols: 2, rows: 10, mx: 3.4, my: 5, gx: 4, gy: 7, lit: 0.8, seed: 745 })}</g>
    </g>
    ${skyline({ x: 1324, end: 1640, base: 762, minW: 32, maxW: 58, minH: 70, maxH: 210, fills: ["var(--c-mid2)", "var(--c-glass)", "var(--c-mid)"], win: true, winX: 15, winY: 21, seed: 746, antenna: true, antennaChance: 0.42 })}
    <g class="neon">
      <rect x="470" y="560" width="70" height="22" rx="3" fill="var(--c-neonP)"/>
      <rect x="470" y="594" width="24" height="86" rx="3" fill="var(--c-neonC)"/>
      <rect x="512" y="600" width="22" height="70" rx="3" fill="var(--c-accent2)"/>
      <rect x="706" y="540" width="60" height="20" rx="3" fill="var(--c-neonG)"/>
      <rect x="712" y="574" width="22" height="84" rx="3" fill="var(--c-neonP)"/>
      <rect x="760" y="584" width="22" height="74" rx="3" fill="var(--c-neonC)"/>
      <rect x="1368" y="544" width="64" height="22" rx="3" fill="var(--c-accent)"/>
      <rect x="1380" y="580" width="22" height="90" rx="3" fill="var(--c-neonG)"/>
      <rect x="1424" y="592" width="22" height="76" rx="3" fill="var(--c-neonP)"/>
      <rect x="1516" y="560" width="26" height="100" rx="3" fill="var(--c-neonC)"/>
    </g>
    <g fill="var(--c-light)" opacity=".75"><rect x="478" y="566" width="12" height="4"/><rect x="494" y="566" width="18" height="4"/><rect x="478" y="573" width="24" height="3"/><rect x="514" y="570" width="18" height="3"/><rect x="714" y="546" width="10" height="4"/><rect x="728" y="546" width="16" height="4"/><rect x="714" y="553" width="22" height="3"/><rect x="1376" y="550" width="14" height="4"/><rect x="1394" y="550" width="18" height="4"/><rect x="1376" y="557" width="26" height="3"/></g>
  </g>
  <g id="l-city-mid">
    ${shops}
    ${signs}
  </g>
  <g id="l-city-near"></g>
  <g id="l-city-front">
    <defs>
      <linearGradient id="hongkong-water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--c-water)"/><stop offset="1" stop-color="var(--c-water2)"/></linearGradient>
    </defs>
    <rect x="-40" y="786" width="1680" height="114" fill="url(#hongkong-water)"/>
    <g>${waveLines}</g>
    <g class="lamp-glow"><ellipse cx="892" cy="800" rx="52" ry="18"/><ellipse cx="1112" cy="800" rx="58" ry="20"/><ellipse cx="1300" cy="800" rx="46" ry="17"/><ellipse cx="500" cy="800" rx="60" ry="16"/><ellipse cx="1540" cy="800" rx="64" ry="16"/></g>
    <g stroke="var(--c-light)" stroke-linecap="round" opacity=".35"><path d="M884 788 v30 M900 784 v42 M916 788 v30 M1104 786 v36 M1120 782 v46 M1288 788 v26 M1312 786 v30 M1540 786 v26 M1560 782 v34" stroke-width="3"/></g>
    <rect x="-40" y="758" width="1680" height="30" fill="var(--c-quay)"/>
    <path d="M-40 762 H1640" stroke="var(--c-light)" stroke-width="3" opacity=".35"/>
    <path d="M-40 788 H1640" stroke="var(--c-light)" stroke-width="4" opacity=".5"/>
    <g stroke="var(--c-ground2)" stroke-width="2" opacity=".4"><path d="M-40 774 H1640"/></g>
    <g transform="translate(96 780)">
      <ellipse cx="0" cy="2" rx="66" ry="5" fill="var(--c-dark)" opacity=".2"/>
      <rect x="-60" y="-34" width="120" height="34" fill="var(--c-cream)"/>
      <rect x="-60" y="-34" width="120" height="6" fill="var(--c-light)" opacity=".6"/>
      <path d="M-70 -34 L0 -62 L70 -34 Z" fill="var(--c-ferry2)"/>
      <path d="M-56 -34 H56" stroke="var(--c-ferry2)" stroke-width="4"/>
      <g fill="var(--c-wood)"><rect x="-54" y="-34" width="6" height="34"/><rect x="-12" y="-34" width="6" height="34"/><rect x="34" y="-34" width="6" height="34"/></g>
      <rect x="-40" y="-26" width="78" height="26" fill="var(--c-dark)" opacity=".35"/>
      <g class="win-lit" fill="#ffd98a"><rect x="-36" y="-22" width="22" height="16" rx="2"/><rect x="-8" y="-22" width="22" height="16" rx="2"/><rect x="20" y="-22" width="14" height="16" rx="2"/></g>
      <rect x="50" y="-64" width="4" height="30" fill="var(--c-dark)"/><path d="M54 -64 L80 -56 L54 -48 Z" fill="var(--c-accent)"/>
    </g>
    <g transform="translate(1120 780)">
      <ellipse cx="0" cy="2" rx="86" ry="6" fill="var(--c-dark)" opacity=".22"/>
      <rect x="-80" y="-58" width="160" height="58" rx="5" fill="var(--c-ferry2)"/>
      <rect x="-80" y="-32" width="160" height="5" fill="var(--c-light)" opacity=".45"/>
      <rect x="-80" y="-58" width="160" height="5" rx="2" fill="var(--c-light)" opacity=".35"/>
      <g class="win-glass"><rect x="-72" y="-52" width="12" height="10" rx="2"/><rect x="-56" y="-52" width="12" height="10" rx="2"/><rect x="-40" y="-52" width="12" height="10" rx="2"/><rect x="-24" y="-52" width="12" height="10" rx="2"/><rect x="-8" y="-52" width="12" height="10" rx="2"/><rect x="8" y="-52" width="12" height="10" rx="2"/><rect x="24" y="-52" width="12" height="10" rx="2"/><rect x="40" y="-52" width="12" height="10" rx="2"/><rect x="56" y="-52" width="14" height="10" rx="2"/><rect x="-72" y="-24" width="20" height="15" rx="2"/><rect x="-48" y="-24" width="20" height="15" rx="2"/><rect x="-24" y="-24" width="20" height="15" rx="2"/><rect x="0" y="-24" width="20" height="15" rx="2"/><rect x="24" y="-24" width="20" height="15" rx="2"/><rect x="48" y="-24" width="22" height="15" rx="2"/></g>
      <g class="win-lit"><rect x="-72" y="-52" width="12" height="10" rx="2"/><rect x="-56" y="-52" width="12" height="10" rx="2"/><rect x="-40" y="-52" width="12" height="10" rx="2"/><rect x="-24" y="-52" width="12" height="10" rx="2"/><rect x="-8" y="-52" width="12" height="10" rx="2"/><rect x="8" y="-52" width="12" height="10" rx="2"/><rect x="24" y="-52" width="12" height="10" rx="2"/><rect x="40" y="-52" width="12" height="10" rx="2"/><rect x="56" y="-52" width="14" height="10" rx="2"/><rect x="-72" y="-24" width="20" height="15" rx="2"/><rect x="-48" y="-24" width="20" height="15" rx="2"/><rect x="-24" y="-24" width="20" height="15" rx="2"/><rect x="0" y="-24" width="20" height="15" rx="2"/><rect x="24" y="-24" width="20" height="15" rx="2"/><rect x="48" y="-24" width="22" height="15" rx="2"/></g>
      <rect x="-84" y="-8" width="168" height="6" rx="3" fill="var(--c-dark)" opacity=".65"/>
      <circle cx="-50" cy="-2" r="8" fill="var(--c-dark)"/><circle cx="-50" cy="-2" r="3" fill="var(--c-steel)"/>
      <circle cx="50" cy="-2" r="8" fill="var(--c-dark)"/><circle cx="50" cy="-2" r="3" fill="var(--c-steel)"/>
      <rect x="-80" y="-44" width="160" height="4" fill="var(--c-accent2)"/>
      <path d="M-80 -20 V-64 M-40 -20 V-64 M0 -20 V-64 M40 -20 V-64 M80 -20 V-64" stroke="var(--c-dark)" stroke-width="1.6" opacity=".5"/>
      <circle class="lamp" cx="76" cy="-10" r="3"/>
    </g>
    ${person(190, 774, 0.7, "var(--c-ferry2)")}
    ${person(226, 776, 0.6)}
    ${person(268, 774, 0.72, "var(--c-accent)")}
    ${person(330, 776, 0.62, "var(--c-neonC)")}
    ${person(366, 774, 0.68)}
    ${person(560, 774, 0.7, "var(--c-accent2)")}
    ${person(586, 776, 0.6, "var(--c-ferry2)")}
    ${roundTree(452, 780, 0.76)}
    ${roundTree(604, 782, 0.62)}
    ${roundTree(1514, 780, 0.78)}
    ${roundTree(1606, 782, 0.64)}
    ${lampPost(140, 776, 0.84, { side: 1 })}
    ${lampPost(704, 776, 0.84, { side: 1 })}
    ${lampPost(1462, 776, 0.84, { side: -1 })}
    ${person(796, 774, 0.72)}
    ${person(830, 776, 0.62)}
    ${person(1010, 774, 0.7)}
    ${person(1180, 774, 0.66)}
    ${person(1240, 776, 0.6, "var(--c-neonP)")}
    ${person(1272, 774, 0.7, "var(--c-accent2)")}
    ${person(1420, 776, 0.62)}
    <g transform="translate(884 854)">
      <ellipse cx="0" cy="16" rx="90" ry="6" fill="var(--c-dark)" opacity=".25"/>
      <path d="M-86 0 H86 L72 18 H-74 Z" fill="var(--c-ferry)"/>
      <path d="M-86 0 H86 L82 6 H-84 Z" fill="var(--c-ferry2)"/>
      <rect x="-74" y="-34" width="148" height="34" rx="4" fill="var(--c-ferry)"/>
      <rect x="-74" y="-12" width="148" height="6" fill="var(--c-ferry2)"/>
      <rect x="-60" y="-52" width="120" height="18" rx="4" fill="var(--c-ferry)"/>
      <rect x="-60" y="-52" width="120" height="4" rx="2" fill="var(--c-ferry2)"/>
      <rect x="-10" y="-66" width="20" height="14" rx="2" fill="var(--c-ferry2)"/>
      <g class="win-glass">${lower}</g>
      <g class="win-lit">${lower}</g>
      <g class="win-lit">${upper}</g>
      <path d="M58 -52 V-74" stroke="var(--c-dark)" stroke-width="2.6"/>
      <path d="M60 -74 L80 -68 L60 -62 Z" fill="var(--c-accent)"/>
      <circle class="lamp" cx="-80" cy="-8" r="3.4"/>
    </g>
    <g transform="translate(1196 872)">
      <ellipse cx="0" cy="8" rx="44" ry="4" fill="var(--c-dark)" opacity=".22"/>
      <path d="M-40 0 Q -30 12 0 12 Q 30 12 40 0 L26 -4 H-26 Z" fill="var(--c-wood)"/>
      <path d="M-22 -2 Q 0 -22 22 -2 Z" fill="var(--c-straw)"/>
      <circle class="lamp" cx="-34" cy="-8" r="4"/><ellipse class="lamp-glow" cx="-34" cy="-8" rx="18" ry="18"/>
      <path d="M-34 -8 V-42" stroke="var(--c-wood2)" stroke-width="2.6"/>
      <path d="M-34 -42 L-22 -38 L-34 -34 Z" fill="var(--c-accent)"/>
    </g>
    <g transform="translate(648 828)">
      <ellipse cx="0" cy="14" rx="74" ry="5" fill="var(--c-dark)" opacity=".22"/>
      <path d="M-70 0 H70 L60 13 H-60 Z" fill="var(--c-wood)"/>
      <rect x="-62" y="-64" width="124" height="64" rx="3" fill="var(--c-arch)"/>
      <rect class="neon" x="-56" y="-58" width="112" height="52" rx="2" fill="var(--c-neonP)"/>
      <g fill="var(--c-light)" opacity=".9"><rect x="-46" y="-50" width="26" height="8" rx="2"/><rect x="-46" y="-36" width="44" height="8" rx="2"/><rect x="12" y="-48" width="30" height="20" rx="2"/><path d="M-8 -22 H46" stroke="var(--c-light)" stroke-width="4" stroke-linecap="round"/></g>
      <path d="M-56 6 V-74 M0 6 V-78 M56 6 V-74" stroke="var(--c-steel2)" stroke-width="4"/>
      <circle class="lamp" cx="-66" cy="-6" r="3"/><circle class="lamp" cx="66" cy="-6" r="3"/>
    </g>
    <g transform="translate(230 860)">
      <ellipse cx="0" cy="12" rx="58" ry="5" fill="var(--c-dark)" opacity=".25"/>
      <path d="M-52 0 H52 L42 12 H-42 Z" fill="var(--c-ferry2)"/>
      <path d="M-52 0 H52 L48 5 H-48 Z" fill="var(--c-light)" opacity=".45"/>
      <rect x="-34" y="-26" width="56" height="26" rx="3" fill="var(--c-ferry)"/>
      <rect x="-16" y="-40" width="24" height="16" rx="2" fill="var(--c-ferry)"/>
      <rect class="win-glass" x="-12" y="-36" width="16" height="9" rx="2"/>
      <rect class="win-lit" x="-12" y="-36" width="16" height="9" rx="2"/>
      <rect x="-38" y="-30" width="64" height="5" rx="2" fill="var(--c-accent)"/>
      <circle class="lamp" cx="44" cy="-8" r="3"/>
    </g>
    <g transform="translate(1092 874)">
      <ellipse cx="0" cy="8" rx="40" ry="4" fill="var(--c-dark)" opacity=".22"/>
      <path d="M-36 0 Q -28 10 0 10 Q 28 10 36 0 L24 -4 H-24 Z" fill="var(--c-wood)"/>
      <path d="M-20 -2 Q 0 -20 20 -2 Z" fill="var(--c-straw)"/>
      <circle class="lamp" cx="-30" cy="-7" r="3.4"/>
    </g>
    ${sailboat(1572, 856, 0.5, { flip: true })}
    <g transform="translate(1372 856) scale(1.12)">
      <ellipse cx="0" cy="14" rx="78" ry="6" fill="var(--c-dark)" opacity=".25"/>
      <path d="M-70 0 C -60 16 60 16 74 0 L58 -6 H-56 Z" fill="var(--c-wood)"/>
      <path d="M-54 2 H54" stroke="var(--c-wood2)" stroke-width="3" opacity=".6"/>
      <path d="M-36 -6 V-58 M8 -6 V-92 M44 -6 V-56" stroke="var(--c-wood2)" stroke-width="4"/>
      ${sail(-36, -56, 38, 44, "var(--c-sail)")}
      ${sail(8, -92, 50, 80, "var(--c-sail)")}
      ${sail(44, -56, 34, 44, "var(--c-sail)")}
      <circle class="lamp" cx="-62" cy="-10" r="3.2"/>
    </g>
    <ellipse id="l-lake-reflection" cx="0" cy="838" rx="66" ry="106" fill="url(#l-glow-reflection)"/>
  </g>`;
}

function singaporeArt() {
  const random = rng(1819);
  const tower = (x) => `
    <path d="M${x} 760 L${x + 12} 472 H${x + 44} L${x + 52} 760 Z" fill="var(--c-glass)"/>
    <path d="M${x} 760 L${x + 12} 472 H${x + 24} L${x + 16} 760 Z" fill="var(--c-light)" opacity=".3"/>
    <path d="M${x + 22} 760 L${x + 30} 472 H${x + 38} L${x + 32} 760 Z" fill="var(--c-glass2)" opacity=".28"/>
    <path d="M${x + 40} 472 H${x + 44} L${x + 52} 760 H${x + 42} Z" fill="var(--c-glass2)" opacity=".62"/>
    <g fill="var(--c-glass2)" opacity=".55">${[500, 540, 580, 620, 660, 700, 740].map((y) => `<rect x="${x + 8}" y="${y}" width="38" height="3"/>`).join("")}</g>
    <rect x="${x + 10}" y="466" width="40" height="8" rx="2" fill="var(--c-steel2)"/>
    <path d="M${x + 12} 466 L${x + 20} 452 H${x + 40} L${x + 48} 466 Z" fill="var(--c-steel)"/>
    <g class="win-lit"><rect x="${x + 14}" y="457" width="6" height="5" rx="1"/><rect x="${x + 24}" y="457" width="6" height="5" rx="1"/><rect x="${x + 34}" y="457" width="6" height="5" rx="1"/></g>
    ${facade(x + 10, 490, 30, 258, { cols: 2, rows: 9, mx: 4, my: 5, gx: 4, gy: 7, lit: 0.5, seed: 751 + x })}
    <g class="lights-layer">${facade(x + 10, 490, 30, 258, { cols: 2, rows: 9, mx: 4, my: 5, gx: 4, gy: 7, lit: 0.8, seed: 752 + x })}</g>`;
  let deckLights = "";
  for (let i = 0; i < 14; i += 1) deckLights += `<rect x="${876 + i * 20}" y="456" width="12" height="4" rx="2"/>`;
  let parkTrees = "";
  for (let i = 0; i < 8; i += 1) parkTrees += `<circle cx="${886 + i * 36}" cy="446" r="7" fill="var(--c-green)"/>`;
  let spokes = "";
  for (let i = 0; i < 12; i += 1) {
    const a = (i / 12) * Math.PI * 2;
    spokes += `<path d="M650 606 L${n(650 + Math.cos(a) * 80)} ${n(606 + Math.sin(a) * 80)}" stroke="var(--c-light)" stroke-width="2.2" opacity=".7"/>`;
  }
  let capsules = "";
  let capsLit = "";
  for (let i = 0; i < 24; i += 1) {
    const a = (i / 24) * Math.PI * 2;
    const cxp = n(650 + Math.cos(a) * 84);
    const cyp = n(606 + Math.sin(a) * 84);
    capsules += `<circle cx="${cxp}" cy="${cyp}" r="7" fill="${i % 3 === 0 ? "var(--c-accent2)" : "var(--c-white)"}"/>`;
    capsLit += `<circle cx="${cxp}" cy="${cyp}" r="7"/>`;
  }
  let rail = "";
  for (let rx = 430; rx < 1640; rx += 34) {
    if (rx > 1272 && rx < 1364) continue;
    rail += `<rect x="${rx}" y="782" width="3" height="12" fill="var(--c-steel2)"/><rect x="${rx - 3}" y="779" width="9" height="4" rx="2" fill="var(--c-light)" opacity=".7"/>`;
  }
  rail += `<path d="M430 785 H1272 M1364 785 H1600" stroke="var(--c-steel2)" stroke-width="2.4" opacity=".7"/>`;
  let planters = "";
  for (const px of [930, 1160]) planters += `<rect x="${px}" y="758" width="66" height="14" rx="3" fill="var(--c-stone2)"/><ellipse cx="${px + 16}" cy="754" rx="16" ry="8" fill="var(--c-green)"/><ellipse cx="${px + 46}" cy="754" rx="16" ry="8" fill="var(--c-green)"/><circle cx="${px + 10}" cy="750" r="3.4" fill="var(--c-accent)"/><circle cx="${px + 28}" cy="746" r="3.4" fill="var(--c-accent2)"/><circle cx="${px + 48}" cy="750" r="3.4" fill="var(--c-accent)"/>`;
  const supertree = (cx, s) => `
    <g transform="translate(${cx} 766) scale(${s})">
      <ellipse cx="0" cy="2" rx="44" ry="6" fill="var(--c-dark)" opacity=".2"/>
      <path d="M-8 0 L-13 -112 H13 L8 0 Z" fill="var(--c-steel2)"/>
      <path d="M-3 0 L-5 -112 H0 L-2 0 Z" fill="var(--c-light)" opacity=".3"/>
      <path d="M-56 -138 Q -28 -110 -13 -100 H13 Q 28 -110 56 -138 Q 30 -160 0 -162 Q -30 -160 -56 -138 Z" fill="var(--c-green)"/>
      <path d="M-56 -138 Q -28 -110 -13 -100 H13 Q 28 -110 56 -138 Q 30 -150 0 -152 Q -30 -150 -56 -138 Z" fill="var(--c-tree)" opacity=".85"/>
      <path d="M-48 -140 Q 0 -158 48 -140" fill="none" stroke="var(--c-accent)" stroke-width="6"/>
      <path d="M-34 -118 Q 0 -128 34 -118" fill="none" stroke="var(--c-accent)" stroke-width="4" opacity=".7"/>
      <g fill="none" stroke="var(--c-tree2)" stroke-width="3" opacity=".7"><path d="M-28 -138 L-9 -106 M0 -156 V-100 M28 -138 L9 -106"/></g>
      <g fill="var(--c-light)" opacity=".55"><circle cx="-30" cy="-144" r="3"/><circle cx="0" cy="-154" r="3.4"/><circle cx="30" cy="-144" r="3"/><circle cx="-14" cy="-124" r="2.6"/><circle cx="14" cy="-124" r="2.6"/></g>
      <g class="win-lit"><circle cx="-30" cy="-136" r="3"/><circle cx="-12" cy="-144" r="3"/><circle cx="8" cy="-146" r="3"/><circle cx="28" cy="-138" r="3"/><circle cx="0" cy="-130" r="3"/></g>
    </g>`;
  let bumWindows = "";
  for (let i = 0; i < 6; i += 1) bumWindows += `<rect x="${-32 + i * 13}" y="-28" width="9" height="11" rx="2"/>`;
  return `
  <g id="l-city-back">
    ${ridge([[-40, 712], [260, 698], [560, 708], [860, 700], [1160, 708], [1440, 698], [1640, 704]], 800, "var(--c-far2)", { opacity: 0.6 })}
  </g>
  <g id="l-city-far">
    ${skyline({ x: 420, end: 860, base: 760, minW: 34, maxW: 62, minH: 70, maxH: 190, fills: ["var(--c-far2)", "var(--c-mid2)", "var(--c-glass)", "var(--c-mid)"], win: true, winX: 15, winY: 21, seed: 753 })}
    <g>
      <path d="M566 760 L636 606 H664 L734 760" fill="none" stroke="var(--c-steel2)" stroke-width="6"/>
      <circle cx="650" cy="606" r="80" fill="none" stroke="var(--c-white)" stroke-width="6"/>
      <circle cx="650" cy="606" r="72" fill="none" stroke="var(--c-glass2)" stroke-width="2.4" opacity=".7"/>
      <g>${spokes}</g>
      <g>${capsules}</g>
      <g class="lights-layer" fill="#ffe6b0">${capsLit}</g>
      <circle cx="650" cy="606" r="8" fill="var(--c-steel2)"/>
      <path d="M562 760 H738" stroke="var(--c-steel2)" stroke-width="8" stroke-linecap="round"/>
      <ellipse class="lamp-glow" cx="650" cy="606" rx="110" ry="110" opacity=".4"/>
    </g>
    <g transform="translate(851 764) scale(1.1) translate(-851 -764)">
      <rect x="796" y="748" width="96" height="12" fill="var(--c-stone)"/>
      <g fill="var(--c-white)">
        <path d="M810 750 Q 788 730 782 704 Q 806 718 824 750 Z"/>
        <path d="M824 750 Q 810 720 812 690 Q 830 714 840 750 Z"/>
        <path d="M840 750 Q 842 710 844 678 Q 856 716 858 750 Z"/>
        <path d="M858 750 Q 868 718 884 692 Q 876 724 870 750 Z"/>
        <path d="M870 750 Q 892 724 906 706 Q 892 736 884 750 Z"/>
      </g>
      <g fill="none" stroke="var(--c-stone)" stroke-width="2" opacity=".6"><path d="M810 750 Q 804 730 800 716 M826 750 Q 822 724 822 704 M844 750 Q 846 716 844 694 M860 750 Q 866 724 876 704 M874 750 Q 886 730 896 716"/></g>
      <g class="lights-layer" fill="#ffe6b0"><circle cx="844" cy="700" r="3"/><circle cx="820" cy="722" r="2.6"/><circle cx="876" cy="720" r="2.6"/><circle cx="800" cy="728" r="2.4"/><circle cx="896" cy="730" r="2.4"/></g>
    </g>
    </g>
    <g transform="translate(1010 760) scale(1.1) translate(-1010 -760)">
      <ellipse class="lamp-glow" cx="1010" cy="480" rx="200" ry="90" opacity=".5"/>
      ${tower(884)}
      ${tower(984)}
      ${tower(1084)}
      <path d="M846 470 C 870 452 898 444 930 444 H1112 C 1134 448 1154 458 1168 470 C 1146 478 1106 474 1066 476 H962 C 920 474 878 478 846 470 Z" fill="var(--c-white)"/>
      <path d="M846 470 C 870 452 898 444 930 444 H1112 C 1134 448 1154 458 1168 470" fill="none" stroke="var(--c-light)" stroke-width="5"/>
      <path d="M846 470 C 824 464 810 456 798 440 C 816 450 840 452 868 458 Z" fill="var(--c-white)"/>
      <path d="M868 458 H1156" stroke="var(--c-glass2)" stroke-width="3" opacity=".5"/>
      ${parkTrees}
      <g class="win-lit">${deckLights}</g>
      <g class="win-glass">${deckLights}</g>
    </g>
    </g>
    ${supertree(1424, 0.98)}
    ${supertree(1512, 1.12)}
    ${supertree(1584, 0.84)}
    <g>
      <path d="M1414 672 Q 1508 688 1624 670" fill="none" stroke="var(--c-steel2)" stroke-width="6"/>
      <path d="M1414 664 Q 1508 680 1624 662" fill="none" stroke="var(--c-light)" stroke-width="2.4" opacity=".6"/>
      <g fill="none" stroke="var(--c-steel2)" stroke-width="2.4" opacity=".8"><path d="M1436 668 v22 M1458 671 v22 M1480 674 v22 M1532 678 v22 M1554 675 v22 M1576 671 v22"/></g>
      <g fill="var(--c-dark)" opacity=".75"><rect x="1446" y="656" width="7" height="12" rx="2"/><rect x="1508" y="661" width="7" height="12" rx="2"/><rect x="1566" y="657" width="7" height="12" rx="2"/></g>
      <path d="M1414 672 Q 1508 688 1624 670" fill="none" stroke="#ffe6b0" stroke-width="2.4" class="lights-layer"/>
    </g>
    ${skyline({ x: 1180, end: 1430, base: 760, minW: 32, maxW: 56, minH: 60, maxH: 170, fills: ["var(--c-mid2)", "var(--c-glass)", "var(--c-far2)"], win: true, winX: 15, winY: 21, seed: 754 })}
  </g>
  <g id="l-city-mid"></g>
  <g id="l-city-near"></g>
  <g id="l-city-front">
    <defs>
      <linearGradient id="singapore-water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--c-water)"/><stop offset="1" stop-color="var(--c-water2)"/></linearGradient>
    </defs>
    <rect x="-40" y="776" width="1680" height="124" fill="url(#singapore-water)"/>
    <g stroke="var(--c-light)" stroke-linecap="round" opacity=".25"><path d="M880 812 h54 M1040 842 h66 M1160 818 h52 M700 856 h62 M560 820 h46 M900 884 h56 M1420 830 h48" stroke-width="3"/></g>
    <g class="lamp-glow"><ellipse cx="1010" cy="800" rx="150" ry="30"/><ellipse cx="1524" cy="798" rx="74" ry="24"/></g>
    <g stroke="var(--c-light)" stroke-linecap="round" opacity=".4"><path d="M900 788 v26 M920 784 v38 M940 788 v26 M1000 784 v34 M1020 786 v40 M1040 786 v30 M1100 788 v22 M1112 784 v30 M1510 788 v20 M1526 784 v28 M1542 788 v20" stroke-width="3"/></g>
    <g transform="translate(0 -10)">
    <rect x="-40" y="760" width="1680" height="30" fill="var(--c-quay)"/>
    <path d="M-40 764 H1640" stroke="var(--c-light)" stroke-width="3" opacity=".35"/>
    <path d="M-40 788 H1640" stroke="var(--c-light)" stroke-width="4" opacity=".5"/>
    <g stroke="var(--c-ground2)" stroke-width="2" opacity=".4"><path d="M-40 776 H1640"/></g>
    ${rail}
    ${planters}
    ${palm(452, 780, 0.74)}
    ${palm(586, 782, 0.64, { flip: true })}
    ${palm(694, 778, 0.6)}
    ${lampPost(780, 776, 0.84, { side: 1 })}
    ${person(830, 774, 0.72)}
    ${person(866, 776, 0.62)}
    ${person(1026, 774, 0.7)}
    ${person(1200, 774, 0.66)}
    ${person(1248, 772, 0.74)}
    ${person(1440, 774, 0.68)}
    ${person(470, 774, 0.7)}
    ${person(544, 772, 0.68, "var(--c-accent)")}
    ${person(612, 774, 0.6)}
    ${person(940, 772, 0.7, "var(--c-accent2)")}
    ${person(1352, 774, 0.68, "var(--c-accent)")}
    ${person(1388, 772, 0.6)}
    ${person(1512, 774, 0.66)}
    <g transform="translate(1302 780) scale(1.24)">
      <ellipse cx="0" cy="2" rx="34" ry="5" fill="var(--c-dark)" opacity=".2"/>
      <rect x="-32" y="-24" width="64" height="24" fill="var(--c-stone2)"/>
      <rect x="-28" y="-14" width="56" height="6" fill="var(--c-stone)" opacity=".5"/>
      <path d="M-22 -24 C -28 -56 -18 -80 4 -98 C 0 -110 6 -124 22 -126 C 36 -126 44 -114 38 -102 C 34 -92 24 -86 16 -84 C 18 -64 26 -40 30 -24 Z" fill="var(--c-white)"/>
      <path d="M-18 -30 C -22 -56 -12 -76 4 -92" fill="none" stroke="var(--c-stone2)" stroke-width="2.4" opacity=".5"/>
      <g fill="none" stroke="var(--c-accent2)" stroke-width="2.4" opacity=".7"><path d="M-12 -44 q 10 -6 20 0 M-14 -58 q 12 -7 24 0 M-8 -72 q 10 -6 20 0"/></g>
      <circle cx="20" cy="-112" r="3" fill="var(--c-dark)"/>
      <path d="M24 -100 C 34 -96 42 -100 46 -108" fill="none" stroke="var(--c-stone2)" stroke-width="3" stroke-linecap="round"/>
      <g fill="var(--c-cream)"><circle cx="8" cy="-120" r="8"/><circle cx="18" cy="-130" r="9"/><circle cx="30" cy="-132" r="9"/><circle cx="40" cy="-124" r="7"/><circle cx="2" cy="-106" r="8"/></g>
      <path d="M44 -110 C 74 -106 96 -70 102 -8" fill="none" stroke="var(--c-light)" stroke-width="6" stroke-linecap="round" opacity=".85"/>
      <path d="M44 -110 C 74 -106 96 -70 102 -8" fill="none" stroke="var(--c-water)" stroke-width="2.4" stroke-linecap="round" opacity=".8"/>
    </g>
    </g>
    <g transform="translate(700 856)">
      <ellipse cx="0" cy="14" rx="56" ry="5" fill="var(--c-dark)" opacity=".22"/>
      <path d="M-50 0 H50 L40 13 H-40 Z" fill="var(--c-wood)"/>
      <rect x="-36" y="-24" width="64" height="24" rx="3" fill="var(--c-cream)"/>
      <rect x="-40" y="-28" width="72" height="7" rx="3" fill="var(--c-accent)"/>
      <g class="win-glass">${bumWindows}</g>
      <g class="win-lit">${bumWindows}</g>
      <path d="M28 -24 V-44" stroke="var(--c-dark)" stroke-width="3"/>
      <circle class="lamp" cx="40" cy="-8" r="3.2"/>
    </g>
    <g transform="translate(1150 866)">
      <ellipse cx="0" cy="12" rx="46" ry="4" fill="var(--c-dark)" opacity=".22"/>
      <path d="M-42 0 H42 L34 11 H-34 Z" fill="var(--c-wood)"/>
      <rect x="-30" y="-20" width="52" height="20" rx="3" fill="var(--c-cream)"/>
      <rect x="-34" y="-24" width="60" height="6" rx="3" fill="var(--c-accent2)"/>
      <g class="win-glass"><rect x="-24" y="-15" width="10" height="9" rx="2"/><rect x="-10" y="-15" width="10" height="9" rx="2"/><rect x="4" y="-15" width="10" height="9" rx="2"/></g>
      <g class="win-lit"><rect x="-24" y="-15" width="10" height="9" rx="2"/><rect x="-10" y="-15" width="10" height="9" rx="2"/><rect x="4" y="-15" width="10" height="9" rx="2"/></g>
      <circle class="lamp" cx="34" cy="-6" r="3"/>
    </g>
    ${sailboat(1572, 856, 0.52, { flip: true })}
    <g transform="translate(1420 872)">
      <ellipse cx="0" cy="10" rx="50" ry="5" fill="var(--c-dark)" opacity=".22"/>
      <path d="M-46 0 H46 L36 11 H-36 Z" fill="var(--c-wood)"/>
      <path d="M-34 -20 H30 L44 -2 H-42 Z" fill="var(--c-cream)"/>
      <path d="M-40 -20 H36" stroke="var(--c-accent)" stroke-width="3.4"/>
      <g class="win-lit"><rect x="-26" y="-15" width="12" height="8" rx="2"/><rect x="-10" y="-15" width="12" height="8" rx="2"/><rect x="6" y="-15" width="12" height="8" rx="2"/></g>
      <circle class="lamp" cx="38" cy="-8" r="3"/>
    </g>
    <ellipse id="l-lake-reflection" cx="0" cy="838" rx="66" ry="106" fill="url(#l-glow-reflection)"/>
  </g>`;
}

function bangkokArt() {
  const random = rng(1782);
  let columns = "";
  for (let i = 0; i < 6; i += 1) columns += `<rect x="${764 + i * 18}" y="698" width="7" height="44" fill="var(--c-stone)"/><rect x="${769 + i * 18}" y="698" width="2.4" height="44" fill="var(--c-stone2)" opacity=".4"/>`;
  let prangBands = "";
  const bands = [[1170, 1250, 712], [1180, 1240, 654], [1188, 1232, 604], [1194, 1226, 562]];
  bands.forEach(([l, r, y], i) => {
    prangBands += `<rect x="${l - 2}" y="${y}" width="${r - l + 4}" height="7" fill="var(--c-gold2)"/>`;
    prangBands += `<rect x="${l + 10 + (i % 2) * 6}" y="${y + 13}" width="12" height="14" fill="var(--c-accent2)}"/><rect x="${r - 30 - (i % 2) * 6}" y="${y + 13}" width="12" height="14" fill="var(--c-accent)"/>`;
  });
  let wallGates = "";
  for (let i = 0; i < 5; i += 1) wallGates += `<path d="M${528 + i * 78} 760 V738 Q${540 + i * 78} 724 ${552 + i * 78} 738 V760 Z"/>`;
  let waterLines = "";
  for (let i = 0; i < 10; i += 1) waterLines += `<path d="M${n(380 + random() * 1240)} ${n(812 + random() * 66)} h${n(30 + random() * 40)}" stroke="var(--c-light)" stroke-width="3" stroke-linecap="round" opacity=".22"/>`;
  let crenels = "";
  for (let cx = 496; cx < 924; cx += 16) crenels += `<rect x="${cx}" y="644" width="10" height="12" fill="var(--c-roof)"/>`;
  let prangGems = "";
  const gemRows = [[1210, 738, 14], [1210, 688, 12], [1210, 634, 10], [1210, 584, 8], [1210, 544, 6], [1186, 726, 6], [1234, 726, 6]];
  gemRows.forEach(([gx, gy, gs], i) => { prangGems += `<path d="M${gx} ${gy - gs} L${gx + gs} ${gy} L${gx} ${gy + gs} L${gx - gs} ${gy} Z" fill="${i % 2 ? "var(--c-accent2)" : "var(--c-accent)"}" opacity=".85"/>`; });
  let lotusBeds = "";
  for (const bx of [548, 852, 1148, 1428]) lotusBeds += `<g transform="translate(${bx} 774)"><rect x="-24" y="-8" width="48" height="8" rx="3" fill="var(--c-stone2)"/><ellipse cx="-8" cy="-12" rx="16" ry="6" fill="var(--c-lotus2)"/><ellipse cx="12" cy="-12" rx="14" ry="6" fill="var(--c-lotus2)"/><path d="M-8 -14 q -8 -12 -2 -20 q 8 6 8 18 Z M-4 -14 q 6 -12 14 -18 q 0 12 -8 20 Z" fill="var(--c-lotus)"/><path d="M12 -14 q -6 -10 0 -18 q 8 6 6 16 Z" fill="var(--c-lotus)"/><circle cx="2" cy="-24" r="3" fill="var(--c-accent2)"/></g>`;
  return `
  <g id="l-city-back">
    ${ridge([[-40, 700], [260, 686], [560, 696], [860, 688], [1160, 696], [1440, 686], [1640, 692]], 800, "var(--c-far2)", { opacity: 0.6 })}
  </g>
  <g id="l-city-far">
    ${skyline({ x: 10, end: 452, base: 760, minW: 30, maxW: 54, minH: 64, maxH: 160, fills: ["var(--c-far2)", "var(--c-mid)", "var(--c-mid2)"], win: true, winX: 14, winY: 20, seed: 763 })}
    ${roundTree(70, 764, 0.62)}
    ${palm(160, 762, 0.5, { flip: true })}
    ${skyline({ x: 420, end: 500, base: 760, minW: 30, maxW: 48, minH: 46, maxH: 100, fills: ["var(--c-far2)", "var(--c-mid)"], win: true, winX: 14, winY: 20, seed: 761 })}
    <g>
      <ellipse class="lamp-glow" cx="760" cy="600" rx="200" ry="110" opacity=".55"/>
      <rect x="500" y="660" width="420" height="100" fill="var(--c-white)"/>
      <rect x="500" y="660" width="420" height="8" fill="var(--c-stone)" opacity=".7"/>
      <g fill="var(--c-arch)">${wallGates}</g>
      <g class="lights-layer" fill="#ffd98a">${wallGates}</g>
      ${crenels}
      <rect x="494" y="654" width="432" height="9" fill="var(--c-roof)"/>
      <path d="M494 658 H926" stroke="var(--c-roof2)" stroke-width="2.4" opacity=".55"/>
      <rect x="556" y="700" width="76" height="24" fill="var(--c-gold2)"/>
      <rect x="562" y="688" width="64" height="12" fill="var(--c-gold)"/>
      <path d="M574 688 C 554 662 564 628 594 618 C 624 628 634 662 614 688 Z" fill="var(--c-gold)"/>
      <path d="M578 684 C 564 660 572 634 594 622" fill="none" stroke="var(--c-light)" stroke-width="4" opacity=".45"/>
      <ellipse cx="594" cy="622" rx="20" ry="6" fill="var(--c-gold2)"/>
      <path d="M588 622 C 590 596 592 572 594 544 C 596 572 598 596 600 622 Z" fill="var(--c-gold2)"/>
      <g fill="var(--c-gold)"><ellipse cx="594" cy="606" rx="11" ry="3"/><ellipse cx="594" cy="590" rx="9" ry="2.6"/><ellipse cx="594" cy="574" rx="7" ry="2.2"/><ellipse cx="594" cy="560" rx="5" ry="1.8"/></g>
      <path d="M594 544 V530" stroke="var(--c-gold2)" stroke-width="2.6"/>
      <circle cx="594" cy="527" r="4" fill="var(--c-gold2)"/>
      <rect x="650" y="706" width="40" height="10" fill="var(--c-gold2)"/>
      <path d="M654 706 C 646 692 652 678 670 674 C 688 678 694 692 686 706 Z" fill="var(--c-gold)"/>
      <path d="M666 674 L670 638 L674 674 Z" fill="var(--c-gold2)"/>
      <circle cx="670" cy="636" r="3" fill="var(--c-gold2)"/>
      <rect x="742" y="690" width="146" height="70" fill="var(--c-white)"/>
      <rect x="742" y="690" width="146" height="6" fill="var(--c-stone)" opacity=".7"/>
      ${columns}
      <path d="M744 692 C 764 684 774 674 780 650 H 850 C 856 674 866 684 886 692 Q 850 698 815 694 Q 780 698 744 692 Z" fill="var(--c-roof)"/>
      <path d="M744 692 Q 780 698 815 694 Q 850 698 886 692" fill="none" stroke="var(--c-roof2)" stroke-width="4"/>
      <rect x="790" y="646" width="50" height="14" fill="var(--c-roof2)"/>
      <path d="M782 650 C 792 644 800 634 806 618 H 824 C 830 634 838 644 848 650 Q 830 654 815 652 Q 798 654 782 650 Z" fill="var(--c-roof)"/>
      <path d="M803 620 L815 580 L827 620 Z" fill="var(--c-gold)"/>
      <path d="M815 580 V566" stroke="var(--c-gold2)" stroke-width="2.6"/>
      <circle cx="815" cy="564" r="3.6" fill="var(--c-gold2)"/>
      <path d="M754 650 L764 618 L774 650 Z" fill="var(--c-gold)"/>
      <path d="M856 650 L866 618 L876 650 Z" fill="var(--c-gold)"/>
      <path d="M744 692 q -10 -8 -8 -20 q 10 6 12 18 Z M886 692 q 10 -8 8 -20 q -10 6 -12 18 Z" fill="var(--c-gold)"/>
      <g fill="var(--c-accent2)"><circle cx="762" cy="688" r="2.6"/><circle cx="786" cy="688" r="2.6"/><circle cx="810" cy="688" r="2.6"/><circle cx="820" cy="688" r="2.6"/><circle cx="844" cy="688" r="2.6"/><circle cx="868" cy="688" r="2.6"/></g>
      <g fill="var(--c-green)"><rect x="756" y="674" width="8" height="8" rx="1"/><rect x="788" y="674" width="8" height="8" rx="1"/><rect x="830" y="674" width="8" height="8" rx="1"/><rect x="862" y="674" width="8" height="8" rx="1"/></g>
      <path d="M782 650 C 790 644 798 634 802 622 H 830 C 834 634 842 644 850 650 Q 830 655 816 653 Q 802 655 782 650 Z" fill="var(--c-roof2)"/>
      <path d="M802 624 l-4 -10 h8 Z M830 624 l-4 -10 h8 Z" fill="var(--c-gold2)"/>
      <g fill="var(--c-gold)"><rect x="754" y="660" width="10" height="14" rx="1"/><rect x="870" y="660" width="10" height="14" rx="1"/></g>
      <g fill="var(--c-green)"><path d="M738 706 L742 692 L752 692 L754 706 Z"/><path d="M878 706 L880 692 L890 692 L894 706 Z"/></g>
      <g fill="var(--c-accent)"><circle cx="746" cy="690" r="4"/><circle cx="886" cy="690" r="4"/></g>
      <g fill="var(--c-arch)"><path d="M868 722 V706 Q 873 698 878 706 V722 Z M752 722 V706 Q 758 698 764 706 V722 Z"/></g>
      <g class="lights-layer" fill="#ffd98a"><path d="M868 722 V706 Q 873 698 878 706 V722 Z M752 722 V706 Q 758 698 764 706 V722 Z"/></g>
      <rect x="466" y="712" width="28" height="48" fill="var(--c-white)"/><path d="M466 712 L480 680 L494 712 Z" fill="var(--c-gold)"/>
      <rect x="926" y="712" width="28" height="48" fill="var(--c-white)"/><path d="M926 712 L940 680 L954 712 Z" fill="var(--c-gold)"/>
    </g>
    <g>
      <ellipse class="lamp-glow" cx="1210" cy="580" rx="130" ry="120" opacity=".5"/>
      <rect x="1108" y="710" width="204" height="50" fill="var(--c-prang2)"/>
      <rect x="1170" y="690" width="80" height="70" fill="var(--c-prang)"/>
      <rect x="1180" y="640" width="60" height="52" fill="var(--c-prang)"/>
      <rect x="1188" y="590" width="44" height="52" fill="var(--c-prang)"/>
      <rect x="1194" y="548" width="32" height="44" fill="var(--c-prang)"/>
      <rect x="1202" y="524" width="16" height="26" fill="var(--c-prang)"/>
      <g>${prangBands}</g>
      <g>${prangGems}</g>
      <path d="M1204 524 L1210 466 L1216 524 Z" fill="var(--c-gold)"/>
      <path d="M1208 470 V456" stroke="var(--c-gold2)" stroke-width="2.6"/>
      <circle cx="1210" cy="454" r="3.6" fill="var(--c-gold2)"/>
      <path d="M1116 760 L1122 690 L1138 690 L1144 760 Z" fill="var(--c-prang)"/>
      <path d="M1128 690 L1130 650 L1132 690 Z" fill="var(--c-gold)"/>
      <rect x="1114" y="728" width="32" height="6" fill="var(--c-gold2)"/>
      <path d="M1276 760 L1282 690 L1298 690 L1304 760 Z" fill="var(--c-prang)"/>
      <path d="M1288 690 L1290 650 L1292 690 Z" fill="var(--c-gold)"/>
      <rect x="1274" y="728" width="32" height="6" fill="var(--c-gold2)"/>
      <rect x="1102" y="756" width="216" height="6" fill="var(--c-stone2)"/>
      <g fill="var(--c-prang2)"><rect x="1138" y="690" width="16" height="66"/><rect x="1266" y="690" width="16" height="66"/></g>
      <path d="M1138 690 L1146 664 L1154 690 Z M1266 690 L1274 664 L1282 690 Z" fill="var(--c-gold)"/>
      <g fill="var(--c-accent)"><rect x="1142" y="706" width="8" height="12"/><rect x="1270" y="706" width="8" height="12"/></g>
      <g class="lights-layer" fill="#ffe6b0"><rect x="1142" y="706" width="8" height="12"/><rect x="1270" y="706" width="8" height="12"/></g>
      <g fill="var(--c-green)" opacity=".8"><path d="M1204 600 L1210 588 L1216 600 Z M1196 650 L1204 634 L1212 650 Z M1208 650 L1216 634 L1224 650 Z M1200 700 L1210 682 L1220 700 Z"/></g>
      <g fill="var(--c-accent2)" opacity=".85"><path d="M1160 622 L1164 610 L1168 622 Z M1252 622 L1256 610 L1260 622 Z M1178 572 L1182 560 L1186 572 Z M1234 572 L1238 560 L1242 572 Z"/></g>
    </g>
    ${skyline({ x: 1380, end: 1640, base: 760, minW: 32, maxW: 56, minH: 50, maxH: 150, fills: ["var(--c-mid)", "var(--c-far2)", "var(--c-mid2)"], win: true, winX: 14, winY: 20, seed: 762 })}
  </g>
  <g id="l-city-mid">
    ${palm(286, 764, 0.54)}
    ${roundTree(388, 764, 0.6)}
    ${palm(1034, 762, 0.52, { flip: true })}
    ${blossomTree(1340, 764, 0.56)}
    ${roundTree(1368, 764, 0.56)}
    ${palm(1464, 766, 0.72)}
    ${palm(1572, 762, 0.62, { flip: true })}
  </g>
  <g id="l-city-near"></g>
  <g id="l-city-front">
    <defs>
      <linearGradient id="bangkok-water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--c-water)"/><stop offset="1" stop-color="var(--c-water2)"/></linearGradient>
    </defs>
    <rect x="-40" y="766" width="1680" height="134" fill="url(#bangkok-water)"/>
    <g>${waterLines}</g>
    <g class="lamp-glow"><ellipse cx="594" cy="804" rx="58" ry="22"/><ellipse cx="815" cy="802" rx="52" ry="20"/><ellipse cx="1210" cy="806" rx="66" ry="24"/><ellipse cx="240" cy="806" rx="46" ry="18"/></g>
    <rect x="-40" y="746" width="1680" height="26" fill="var(--c-quay)"/>
    <path d="M-40 750 H1640" stroke="var(--c-light)" stroke-width="3" opacity=".35"/>
    <path d="M-40 770 H1640" stroke="var(--c-light)" stroke-width="4" opacity=".5"/>
    ${lotusBeds}
    <g transform="translate(128 822)">
      <ellipse cx="0" cy="12" rx="46" ry="5" fill="var(--c-dark)" opacity=".22"/>
      <path d="M-42 0 H42 L32 12 H-32 Z" fill="var(--c-wood)"/>
      <rect x="-30" y="-12" width="54" height="12" rx="2" fill="var(--c-cream)"/>
      <g><circle cx="-22" cy="-14" r="5" fill="var(--c-accent)"/><circle cx="-10" cy="-15" r="5" fill="var(--c-accent2)"/><circle cx="2" cy="-14" r="5" fill="var(--c-green)"/><circle cx="14" cy="-15" r="5" fill="var(--c-accent)"/></g>
      <path d="M16 -2 C 14 -16 18 -28 26 -32 C 34 -28 38 -16 36 -2 Z" fill="var(--c-roof)"/>
      <circle cx="26" cy="-36" r="6" fill="var(--c-light)"/>
      <path d="M12 -38 L26 -54 L40 -38 Z" fill="var(--c-accent2)"/>
      <path d="M38 -12 L64 10" stroke="var(--c-wood)" stroke-width="4" stroke-linecap="round"/>
      <circle class="lamp" cx="-38" cy="-8" r="3.4"/>
    </g>
    <g transform="translate(236 848)">
      <ellipse cx="0" cy="10" rx="40" ry="4" fill="var(--c-dark)" opacity=".22"/>
      <path d="M-36 0 H36 L28 10 H-28 Z" fill="var(--c-wood)"/>
      <rect x="-26" y="-10" width="46" height="10" rx="2" fill="var(--c-cream)"/>
      <g><circle cx="-18" cy="-12" r="4.4" fill="var(--c-green)"/><circle cx="-8" cy="-13" r="4.4" fill="var(--c-accent2)"/><circle cx="2" cy="-12" r="4.4" fill="var(--c-accent)"/></g>
      <path d="M12 -2 C 10 -14 14 -24 20 -27 C 26 -24 30 -14 28 -2 Z" fill="var(--c-accent)"/>
      <circle cx="20" cy="-31" r="5" fill="var(--c-light)"/>
      <path d="M8 -33 L20 -47 L32 -33 Z" fill="var(--c-cream)"/>
      <circle class="lamp" cx="-32" cy="-6" r="3"/>
    </g>
    <g transform="translate(330 812)">
      <ellipse cx="0" cy="8" rx="34" ry="4" fill="var(--c-dark)" opacity=".2"/>
      <path d="M-30 0 H30 L23 9 H-23 Z" fill="var(--c-wood)"/>
      <rect x="-20" y="-9" width="36" height="9" rx="2" fill="var(--c-cream)"/>
      <g><circle cx="-12" cy="-11" r="4" fill="var(--c-accent2)"/><circle cx="-2" cy="-11" r="4" fill="var(--c-accent)"/><circle cx="8" cy="-11" r="4" fill="var(--c-green)"/></g>
      <path d="M4 -2 C 2 -12 6 -20 12 -23 C 18 -20 22 -12 20 -2 Z" fill="var(--c-roof2)"/>
      <circle cx="12" cy="-27" r="4.4" fill="var(--c-light)"/>
    </g>
    <g transform="translate(972 868)">
      <ellipse cx="0" cy="10" rx="58" ry="5" fill="var(--c-dark)" opacity=".22"/>
      <path d="M-54 0 H54 L42 13 H-42 Z" fill="var(--c-wood)"/>
      <path d="M-50 2 H50" stroke="var(--c-roof2)" stroke-width="3" opacity=".5"/>
      <rect x="-44" y="-14" width="30" height="14" rx="2" fill="var(--c-cream)"/>
      <g><circle cx="-38" cy="-16" r="5" fill="var(--c-accent)"/><circle cx="-28" cy="-17" r="5" fill="var(--c-accent2)"/><circle cx="-18" cy="-16" r="5" fill="var(--c-green)"/><circle cx="-33" cy="-22" r="4.6" fill="var(--c-accent2)"/><circle cx="-23" cy="-23" r="4.6" fill="var(--c-accent)"/></g>
      <rect x="-10" y="-12" width="26" height="12" rx="2" fill="var(--c-cream)"/>
      <g><circle cx="-4" cy="-14" r="4.6" fill="var(--c-accent2)"/><circle cx="6" cy="-15" r="4.6" fill="var(--c-green)"/><circle cx="1" cy="-20" r="4.4" fill="var(--c-accent)"/></g>
      <path d="M24 0 C 22 -14 26 -28 34 -32 C 42 -28 46 -14 44 0 Z" fill="var(--c-roof)"/>
      <circle cx="34" cy="-36" r="7" fill="var(--c-light)"/>
      <path d="M12 -40 L34 -56 L56 -40 Z" fill="var(--c-accent2)"/>
      <path d="M12 -40 H56" stroke="var(--c-gold2)" stroke-width="2.4"/>
      <path d="M48 -18 L76 6" stroke="var(--c-wood)" stroke-width="4" stroke-linecap="round"/>
      <circle class="lamp" cx="-50" cy="-10" r="4"/><ellipse class="lamp-glow" cx="-50" cy="-10" rx="18" ry="18"/>
    </g>
    ${palm(444, 770, 0.78)}
    ${palm(924, 768, 0.6, { flip: true })}
    ${lampPost(1006, 764, 0.84, { side: 1 })}
    ${lampPost(1396, 764, 0.84, { side: -1 })}
    ${person(520, 768, 0.72, "var(--c-gold)")}
    ${person(556, 766, 0.62, "var(--c-roof)")}
    ${person(864, 768, 0.7)}
    ${person(900, 766, 0.6, "var(--c-accent2)")}
    ${person(1060, 764, 0.72)}
    ${person(1096, 766, 0.62)}
    ${person(720, 766, 0.7, "var(--c-roof)")}
    ${person(1330, 764, 0.68, "var(--c-accent2)")}
    ${person(1362, 766, 0.6, "var(--c-green)")}
    ${person(1488, 768, 0.68)}
    ${person(1520, 770, 0.58, "var(--c-accent)")}
    <g transform="translate(690 856)">
      <ellipse cx="0" cy="18" rx="112" ry="6" fill="var(--c-dark)" opacity=".25"/>
      <path d="M-104 4 L104 4 L92 18 H-92 Z" fill="var(--c-wood)"/>
      <path d="M-90 8 H90" stroke="var(--c-roof2)" stroke-width="3" opacity=".6"/>
      <path d="M100 6 C 124 -4 136 -30 130 -58 C 118 -40 108 -26 84 -16 Z" fill="var(--c-wood)"/>
      <path d="M-104 4 L-142 2" stroke="var(--c-dark)" stroke-width="4" stroke-linecap="round"/>
      <path d="M-46 4 V-40 M0 4 V-44 M46 4 V-40" stroke="var(--c-wood)" stroke-width="5"/>
      <path d="M-58 -38 H58 L48 -52 H-48 Z" fill="var(--c-accent)"/>
      <path d="M-48 -52 H-28 L-20 -38 H-40 Z M-8 -52 H12 L20 -38 H0 Z M32 -52 H48 L58 -38 H42 Z" fill="var(--c-light)"/>
      <path d="M-58 -38 H58" stroke="var(--c-accent2)" stroke-width="4"/>
      <g class="win-lit"><rect x="-36" y="-30" width="18" height="2"/><rect x="-8" y="-34" width="18" height="2"/><rect x="20" y="-30" width="18" height="2"/></g>
      <circle cx="-88" cy="-4" r="5" fill="var(--c-accent3)"/>
      <circle cx="-72" cy="-8" r="5" fill="var(--c-accent3)"/>
      <circle class="lamp" cx="72" cy="-14" r="3.4"/>
    </g>
    <g transform="translate(1310 862)">
      <ellipse cx="0" cy="14" rx="58" ry="5" fill="var(--c-dark)" opacity=".22"/>
      <path d="M-50 0 H52 L42 13 H-42 Z" fill="var(--c-wood)"/>
      <path d="M48 0 C 68 -6 74 -22 70 -38 C 62 -26 56 -16 40 -10 Z" fill="var(--c-wood)"/>
      <rect x="-34" y="-22" width="58" height="22" rx="3" fill="var(--c-cream)"/>
      <rect x="-38" y="-27" width="66" height="7" rx="3" fill="var(--c-accent2)"/>
      <g class="win-lit"><rect x="-28" y="-17" width="12" height="11" rx="2"/><rect x="-12" y="-17" width="12" height="11" rx="2"/><rect x="4" y="-17" width="12" height="11" rx="2"/></g>
      <circle class="lamp" cx="36" cy="-8" r="3.2"/>
    </g>
    <ellipse id="l-lake-reflection" cx="0" cy="838" rx="66" ry="106" fill="url(#l-glow-reflection)"/>
  </g>`;
}

function dubaiArt() {
  const random = rng(1833);
  let burjBands = "";
  for (let i = 0; i < 9; i += 1) burjBands += `<path d="M${n(974 - i * 0.6)} ${n(720 - i * 52)} H${n(1046 + i * 0.6)}" stroke="var(--c-glass2)" stroke-width="2" opacity=".45"/>`;
  let sailRibs = "";
  for (let i = 0; i < 5; i += 1) sailRibs += `<path d="M${n(1318 + i * 8)} ${n(730 - i * 22)} L${n(1338 + i * 10)} ${n(560 - i * 26)}" stroke="var(--c-steel2)" stroke-width="2" opacity=".4"/>`;
  const umbrella = (x, s, fill) => `
    <g transform="translate(${x} 780) scale(${s})">
      <ellipse cx="0" cy="2" rx="44" ry="5" fill="var(--c-dark)" opacity=".18"/>
      <path d="M0 0 V-58" stroke="var(--c-dark)" stroke-width="4"/>
      <path d="M-46 -56 Q 0 -94 46 -56 Q 23 -50 0 -56 Q -23 -50 -46 -56 Z" fill="${fill}"/>
      <path d="M-16 -58 Q 0 -92 16 -58 Q 0 -52 -16 -58 Z" fill="var(--c-light)"/>
      <path d="M20 -2 H64 M24 2 l-6 8 M60 2 l4 8" stroke="var(--c-wood)" stroke-width="4" stroke-linecap="round" fill="none"/>
    </g>`;
  let waveLines = "";
  for (let i = 0; i < 10; i += 1) waveLines += `<path d="M${n(380 + random() * 1240)} ${n(818 + random() * 62)} h${n(30 + random() * 40)}" stroke="var(--c-light)" stroke-width="3" stroke-linecap="round" opacity=".25"/>`;
  let jets = "";
  for (let i = 0; i < 7; i += 1) {
    const fx = 880 + i * 34;
    const fh = 34 + (i % 2) * 20;
    jets += `<path d="M${fx} 806 Q ${fx + 8} ${806 - fh} ${fx + 18} 806" fill="none" stroke="var(--c-light)" stroke-width="3.4" stroke-linecap="round" opacity=".8"/>`;
  }
  const camels = `<g fill="var(--c-camel2)" opacity=".85"><ellipse cx="90" cy="694" rx="14" ry="7"/><rect x="80" y="694" width="3" height="15"/><rect x="84" y="696" width="3" height="12"/><rect x="94" y="694" width="3" height="15"/><rect x="98" y="696" width="3" height="12"/><path d="M102 690 q 6 -4 6 -13 l4 0 q 0 9 2 13 Z"/><path d="M104 678 l8 -2 l1 4 l-8 2 Z"/><ellipse cx="140" cy="684" rx="12" ry="6"/><rect x="132" y="684" width="2.4" height="13"/><rect x="135" y="686" width="2.4" height="10"/><rect x="143" y="684" width="2.4" height="13"/><rect x="146" y="686" width="2.4" height="10"/><path d="M150 681 q 5 -3 5 -11 l3 0 q 0 7 2 11 Z"/></g>`;
  return `
  <g id="l-city-back">
    ${ridge([[-40, 650], [160, 620], [340, 640], [520, 664], [720, 672], [960, 660], [1200, 650], [1400, 664], [1640, 640]], 790, "var(--c-dune)")}
    ${ridge([[-40, 704], [260, 684], [520, 698], [780, 704], [1040, 692], [1300, 700], [1640, 684]], 790, "var(--c-dune2)", { opacity: 0.85 })}
    ${camels}
  </g>
  <g id="l-city-far">
    <g>
      <ellipse cx="150" cy="766" rx="220" ry="7" fill="var(--c-dark)" opacity=".16"/>
      <rect x="-20" y="690" width="330" height="10" fill="var(--c-stone2)"/>
      <rect x="-20" y="690" width="330" height="3" fill="var(--c-light)" opacity=".5"/>
      <g fill="var(--c-stone2)"><rect x="8" y="700" width="12" height="62"/><rect x="124" y="700" width="12" height="62"/><rect x="256" y="700" width="12" height="62"/></g>
      <g fill="var(--c-stone)" opacity=".55"><rect x="8" y="700" width="4" height="62"/><rect x="124" y="700" width="4" height="62"/><rect x="256" y="700" width="4" height="62"/></g>
      <g transform="translate(132 690)">
        <path d="M-116 0 Q -124 0 -126 -12 V-30 Q -124 -42 -112 -42 H96 Q 108 -42 118 -32 L136 -28 Q 144 -26 144 -16 V-6 Q 144 0 136 0 Z" fill="var(--c-white)"/>
        <path d="M-126 -14 H144" stroke="var(--c-accent)" stroke-width="5"/>
        <path d="M-126 -26 H142" stroke="var(--c-accent2)" stroke-width="3" opacity=".85"/>
        <g class="win-glass"><rect x="-110" y="-36" width="26" height="14" rx="3"/><rect x="-78" y="-36" width="26" height="14" rx="3"/><rect x="-46" y="-36" width="26" height="14" rx="3"/><rect x="-14" y="-36" width="26" height="14" rx="3"/><rect x="18" y="-36" width="26" height="14" rx="3"/><rect x="50" y="-36" width="26" height="14" rx="3"/><rect x="82" y="-36" width="24" height="14" rx="3"/></g>
        <g class="win-lit"><rect x="-110" y="-36" width="26" height="14" rx="3"/><rect x="-78" y="-36" width="26" height="14" rx="3"/><rect x="-46" y="-36" width="26" height="14" rx="3"/><rect x="-14" y="-36" width="26" height="14" rx="3"/><rect x="18" y="-36" width="26" height="14" rx="3"/><rect x="50" y="-36" width="26" height="14" rx="3"/><rect x="82" y="-36" width="24" height="14" rx="3"/></g>
        <rect x="-122" y="-8" width="262" height="6" rx="3" fill="var(--c-steel2)"/>
        <circle class="lamp" cx="140" cy="-12" r="3"/>
      </g>
    </g>
    <g>
      <rect x="300" y="556" width="17" height="204" fill="var(--c-accent2)"/>
      <rect x="383" y="556" width="17" height="204" fill="var(--c-accent2)"/>
      <g fill="var(--c-gold2)" opacity=".55"><rect x="308" y="556" width="4" height="204"/><rect x="391" y="556" width="4" height="204"/></g>
      <rect x="290" y="546" width="120" height="22" rx="2" fill="var(--c-accent2)"/>
      <rect x="290" y="546" width="120" height="6" fill="var(--c-light)" opacity=".55"/>
      <path d="M290 568 H410" stroke="var(--c-gold2)" stroke-width="3.4" opacity=".75"/>
      <g class="lights-layer" fill="#ffe6b0"><rect x="292" y="548" width="116" height="5"/><rect x="292" y="570" width="116" height="4"/><rect x="302" y="600" width="4" height="152"/><rect x="394" y="600" width="4" height="152"/></g>
      <rect x="262" y="752" width="176" height="8" fill="var(--c-sand2)"/>
    </g>
    <g fill="none" stroke="var(--c-dark)" stroke-width="2.4" stroke-linecap="round" opacity=".55"><path d="M420 380 q 8 -8 16 0 M446 366 q 7 -7 14 0 M1080 330 q 8 -8 16 0 M1108 342 q 7 -6 14 0"/></g>
    ${skyline({ x: 420, end: 900, base: 760, minW: 34, maxW: 60, minH: 60, maxH: 180, fills: ["var(--c-far2)", "var(--c-mid2)", "var(--c-mid)", "var(--c-glass)"], win: true, winX: 15, winY: 21, seed: 771 })}
    ${skyline({ x: 1100, end: 1640, base: 760, minW: 32, maxW: 58, minH: 56, maxH: 170, fills: ["var(--c-mid2)", "var(--c-mid)", "var(--c-far2)"], win: true, winX: 15, winY: 21, seed: 772 })}
    <g>
      <ellipse class="lamp-glow" cx="1010" cy="440" rx="110" ry="170" opacity=".5"/>
      <path d="M960 760 L970 600 H978 L986 480 H992 L998 390 H1002 L1006 320 H1008 L1010 246 L1012 320 H1014 L1018 390 H1022 L1028 480 H1034 L1042 600 H1050 L1060 760 Z" fill="var(--c-glass)"/>
      <path d="M960 760 L970 600 H978 L986 480 H992 L998 390 H1002 L1006 320 H1008 L1010 246 L1010 760 Z" fill="var(--c-light)" opacity=".3"/>
      <path d="M1032 480 H1028 L1034 480 Z" fill="var(--c-glass2)"/>
      <path d="M1018 390 H1022 L1028 480 H1034 L1042 600 H1050 L1060 760 H1046 L1038 600 H1030 L1024 480 H1018 Z" fill="var(--c-glass2)" opacity=".55"/>
      <g>${burjBands}</g>
      <path d="M1010 252 V756" stroke="var(--c-steel2)" stroke-width="2.4" opacity=".5"/>
      ${facade(984, 500, 40, 256, { cols: 3, rows: 10, mx: 4, my: 5, gx: 4, gy: 7, lit: 0.5, seed: 773 })}
      <g class="lights-layer">${facade(984, 500, 40, 256, { cols: 3, rows: 10, mx: 4, my: 5, gx: 4, gy: 7, lit: 0.8, seed: 774 })}</g>
      <path d="M1010 246 V222" stroke="var(--c-steel2)" stroke-width="2.4"/>
      <g fill="none" stroke="var(--c-light)" stroke-width="1.6" opacity=".45"><path d="M970 600 H1042 M986 480 H1028 M998 390 H1018 M1004 320 H1016"/></g>
      <path d="M996 330 L1010 252 L1024 330 Z" fill="var(--c-light)" opacity=".22"/>
      <g class="lights-layer" fill="#ffe6b0"><path d="M968 602 H1044 M980 522 H1038 M990 442 H1030 M999 382 H1020"/></g>
      <circle class="lamp-glow" cx="1010" cy="220" r="26"/>
      <circle class="lamp" cx="1010" cy="220" r="4"/>
    </g>
    <g>
      <ellipse cx="1340" cy="764" rx="76" ry="6" fill="var(--c-dark)" opacity=".2"/>
      <rect x="1284" y="756" width="122" height="10" fill="var(--c-sand2)"/>
      <path d="M1296 756 V452 C 1330 436 1372 420 1402 404 C 1388 492 1366 620 1360 756 Z" fill="var(--c-white)"/>
      <path d="M1306 756 V486 C 1330 470 1356 458 1380 446 C 1366 520 1346 636 1340 756 Z" fill="var(--c-glass)" opacity=".7"/>
      <g fill="none" stroke="var(--c-glass2)" stroke-width="2" opacity=".55"><path d="M1322 724 L1370 470 M1334 724 L1382 468 M1346 724 L1394 466"/></g>
      <path d="M1296 756 V380" stroke="var(--c-steel2)" stroke-width="4"/>
      <path d="M1296 452 C 1330 436 1372 420 1402 404" stroke="var(--c-light)" stroke-width="5" fill="none"/>
      <path d="M1296 430 L1276 430" stroke="var(--c-steel2)" stroke-width="3"/>
      <circle cx="1266" cy="430" r="16" fill="var(--c-stone2)"/>
      <circle cx="1266" cy="430" r="16" fill="none" stroke="var(--c-light)" stroke-width="3"/>
      <path d="M1258 430 H1274 M1258 422 V438 M1274 422 V438" stroke="var(--c-light)" stroke-width="2.6"/>
      <path d="M1400 408 V378" stroke="var(--c-accent2)" stroke-width="2.6"/><circle cx="1400" cy="376" r="3.4" fill="var(--c-accent2)"/>
      <ellipse cx="1308" cy="452" rx="16" ry="9" fill="var(--c-glass2)" opacity=".85"/>
      <path d="M1294 452 H1322" stroke="var(--c-light)" stroke-width="2" opacity=".6"/>
      <path d="M1284 760 H1406 V772 H1284 Z" fill="var(--c-sand2)"/>
      <path d="M1284 768 Q 1344 776 1406 768" fill="none" stroke="var(--c-light)" stroke-width="2.4" opacity=".55"/>
      <g class="lights-layer" fill="#ffe6b0"><circle cx="1330" cy="690" r="3"/><circle cx="1346" cy="640" r="3"/><circle cx="1358" cy="590" r="3"/><circle cx="1368" cy="540" r="2.6"/><circle cx="1378" cy="490" r="2.6"/><circle cx="1386" cy="450" r="2.4"/></g>
      ${facade(1318, 520, 26, 220, { cols: 2, rows: 8, mx: 3.4, my: 5, gx: 3.6, gy: 8, lit: 0.5, seed: 775 })}
      <g class="lights-layer">${facade(1318, 520, 26, 220, { cols: 2, rows: 8, mx: 3.4, my: 5, gx: 3.6, gy: 8, lit: 0.8, seed: 776 })}</g>
    </g>
    ${palm(1462, 762, 0.66)}
    ${palm(1556, 764, 0.74, { flip: true })}
  </g>
  <g id="l-city-mid"></g>
  <g id="l-city-near"></g>
  <g id="l-city-front">
    <defs>
      <linearGradient id="dubai-water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--c-water)"/><stop offset="1" stop-color="var(--c-water2)"/></linearGradient>
    </defs>
    <rect x="-40" y="780" width="1680" height="120" fill="url(#dubai-water)"/>
    <g>${waveLines}</g>
    <g>${jets}</g>
    <g class="lamp-glow"><ellipse cx="984" cy="808" rx="130" ry="28"/><ellipse cx="1236" cy="806" rx="60" ry="20"/><ellipse cx="1340" cy="806" rx="54" ry="18"/></g>
    <g stroke="var(--c-light)" stroke-linecap="round" opacity=".4"><path d="M1000 794 v26 M1010 790 v34 M1020 794 v26 M1334 794 v22 M1342 790 v28 M1350 794 v22" stroke-width="3"/></g>
    <rect x="-40" y="752" width="1680" height="30" fill="var(--c-sand)"/>
    <path d="M-40 756 H1640" stroke="var(--c-light)" stroke-width="3" opacity=".35"/>
    <path d="M-40 784 H1640" stroke="var(--c-light)" stroke-width="5" opacity=".6"/>
    <path d="M-40 790 Q 200 800 440 792 Q 700 784 960 794 Q 1220 802 1460 792 Q 1560 788 1640 794 L1640 802 Q 1400 810 1160 802 Q 900 794 640 804 Q 360 812 -40 800 Z" fill="var(--c-light)" opacity=".45"/>
    ${palm(452, 780, 0.76)}
    ${palm(560, 778, 0.58, { flip: true })}
    ${palm(716, 780, 0.66)}
    ${umbrella(632, 0.82, "var(--c-accent2)")}
    ${umbrella(850, 0.76, "var(--c-accent)")}
    <g transform="translate(748 780)"><rect x="-22" y="-4" width="44" height="8" rx="2" fill="var(--c-accent)"/><rect x="-13" y="-4" width="8" height="8" fill="var(--c-light)"/><rect x="5" y="-4" width="8" height="8" fill="var(--c-light)"/></g>
    <circle cx="806" cy="772" r="7" fill="var(--c-light)"/><path d="M806 765 a7 7 0 0 1 0 14 Z" fill="var(--c-accent2)"/><path d="M806 765 a7 7 0 0 0 0 14 Z" fill="var(--c-accent)"/>
    <g transform="translate(490 780)">
      <ellipse cx="0" cy="2" rx="28" ry="4" fill="var(--c-dark)" opacity=".2"/>
      <path d="M-18 0 L-12 -26 M18 0 L12 -26 M-11 0 L-7 -26 M11 0 L7 -26" stroke="var(--c-wood)" stroke-width="3"/>
      <rect x="-22" y="-50" width="44" height="26" rx="3" fill="var(--c-accent2)"/>
      <rect x="-22" y="-50" width="44" height="5" fill="var(--c-white)" opacity=".8"/>
      <rect class="win-glass" x="-14" y="-44" width="28" height="11" rx="2"/>
      <path d="M-30 -50 L0 -68 L30 -50 Z" fill="var(--c-accent)"/>
      <path d="M0 -68 V-86" stroke="var(--c-wood)" stroke-width="3"/>
      <path d="M2 -86 L22 -80 L2 -73 Z" fill="var(--c-accent)"/>
      <rect x="-22" y="-30" width="44" height="4" fill="var(--c-wood)"/>
    </g>
    <g transform="translate(930 779)">
      <path d="M0 0 C -8 -22 -8 -46 0 -66 C 8 -46 8 -22 0 0 Z" fill="var(--c-accent)"/>
      <path d="M0 -6 C 4 -24 4 -44 0 -60" fill="none" stroke="var(--c-light)" stroke-width="2.4" opacity=".6"/>
      <g transform="translate(16 2) scale(.9)"><path d="M0 0 C -8 -22 -8 -46 0 -66 C 8 -46 8 -22 0 0 Z" fill="var(--c-accent2)"/><path d="M0 -6 C 4 -24 4 -44 0 -60" fill="none" stroke="var(--c-light)" stroke-width="2.4" opacity=".6"/></g>
      <g transform="translate(30 4) scale(.8)"><path d="M0 0 C -8 -22 -8 -46 0 -66 C 8 -46 8 -22 0 0 Z" fill="var(--c-roof)"/></g>
    </g>
    ${person(900, 772, 0.72)}
    ${person(936, 774, 0.62)}
    ${person(680, 776, 0.66)}
    ${person(760, 774, 0.7)}
    ${person(1088, 774, 0.68)}
    ${person(1262, 776, 0.72)}
    ${person(1474, 778, 0.7)}
    ${person(1504, 778, 0.58)}
    ${palm(1180, 780, 0.64)}
    ${palm(1416, 780, 0.72)}
    ${palm(1552, 778, 0.7, { flip: true })}
    ${sailboat(1236, 852, 0.64)}
    <g transform="translate(1486 848)">
      <ellipse cx="0" cy="16" rx="74" ry="6" fill="var(--c-dark)" opacity=".25"/>
      <path d="M-68 0 H70 L58 14 H-56 Z" fill="var(--c-white)"/>
      <path d="M-54 -22 H34 L50 -2 H-64 Z" fill="var(--c-cream)"/>
      <path d="M-58 -22 H40" stroke="var(--c-accent)" stroke-width="3.4"/>
      <g class="win-glass"><rect x="-46" y="-17" width="12" height="8" rx="2"/><rect x="-30" y="-17" width="12" height="8" rx="2"/><rect x="-14" y="-17" width="12" height="8" rx="2"/><rect x="2" y="-17" width="12" height="8" rx="2"/><rect x="18" y="-17" width="12" height="8" rx="2"/></g>
      <g class="win-lit"><rect x="-46" y="-17" width="12" height="8" rx="2"/><rect x="-30" y="-17" width="12" height="8" rx="2"/><rect x="-14" y="-17" width="12" height="8" rx="2"/><rect x="2" y="-17" width="12" height="8" rx="2"/><rect x="18" y="-17" width="12" height="8" rx="2"/></g>
      <path d="M-4 -22 V-44" stroke="var(--c-dark)" stroke-width="3"/>
      <path d="M-2 -44 L20 -38 L-2 -32 Z" fill="var(--c-accent)"/>
      <circle class="lamp" cx="-64" cy="-8" r="3"/><circle class="lamp" cx="58" cy="-8" r="3"/>
    </g>
    <g transform="translate(770 858)">
      <ellipse cx="0" cy="10" rx="42" ry="4" fill="var(--c-dark)" opacity=".22"/>
      <path d="M-38 0 H38 L30 10 H-30 Z" fill="var(--c-wood)"/>
      <path d="M-20 -2 Q 0 -26 20 -2 Z" fill="var(--c-cream)"/>
      <path d="M-20 -2 H20" stroke="var(--c-accent)" stroke-width="3"/>
      <circle class="lamp" cx="30" cy="-8" r="3"/>
    </g>
    <g transform="translate(882 874)">
      <ellipse cx="0" cy="6" rx="22" ry="3" fill="var(--c-dark)" opacity=".25"/>
      <path d="M-20 0 Q 0 12 20 0 L12 -5 H-12 Z" fill="var(--c-accent)"/>
      <circle cx="0" cy="-14" r="5" fill="var(--c-dark)"/><path d="M-5 -8 H5 L7 0 H-7 Z" fill="var(--c-accent2)"/>
      <path d="M18 -4 q 10 0 14 6" fill="none" stroke="var(--c-light)" stroke-width="2.6" stroke-linecap="round" opacity=".8"/>
    </g>
    <g transform="translate(1010 860)">
      <ellipse cx="0" cy="14" rx="70" ry="5" fill="var(--c-dark)" opacity=".22"/>
      <path d="M-64 0 H64 L52 14 H-52 Z" fill="var(--c-white)"/>
      <path d="M-64 0 H64 L60 5 H-62 Z" fill="var(--c-accent2)"/>
      <path d="M-40 -22 H22 L36 -2 H-48 Z" fill="var(--c-cream)"/>
      <g class="win-glass"><rect x="-32" y="-17" width="10" height="8" rx="2"/><rect x="-18" y="-17" width="10" height="8" rx="2"/><rect x="-4" y="-17" width="10" height="8" rx="2"/><rect x="10" y="-17" width="10" height="8" rx="2"/></g>
      <g class="win-lit"><rect x="-32" y="-17" width="10" height="8" rx="2"/><rect x="-18" y="-17" width="10" height="8" rx="2"/><rect x="-4" y="-17" width="10" height="8" rx="2"/><rect x="10" y="-17" width="10" height="8" rx="2"/></g>
      <path d="M26 -24 V-48" stroke="var(--c-dark)" stroke-width="3"/>
      <circle class="lamp" cx="44" cy="-24" r="3.2"/>
    </g>
    <g transform="translate(566 862)">
      <ellipse cx="0" cy="10" rx="64" ry="5" fill="var(--c-dark)" opacity=".25"/>
      <path d="M-58 0 Q -44 14 0 14 Q 44 14 58 0 L42 -6 H-42 Z" fill="var(--c-wood)"/>
      <path d="M4 -6 V-84" stroke="var(--c-wood)" stroke-width="4"/>
      <path d="M8 -82 L58 -18 L8 -14 Z" fill="var(--c-cream)"/>
      <path d="M8 -82 L30 -18 L8 -14 Z" fill="var(--c-accent)" opacity=".8"/>
      <path d="M-40 -4 V-32 M-22 -4 V-26" stroke="var(--c-wood)" stroke-width="2.6"/>
      <circle class="lamp" cx="-52" cy="-8" r="3.2"/>
    </g>
    <ellipse id="l-lake-reflection" cx="0" cy="838" rx="66" ry="106" fill="url(#l-glow-reflection)"/>
  </g>`;
}

function mumbaiArt() {
  const random = rng(1661);
  let tajArches = arcade(862, 696, 196, 48, 7, "var(--c-arch)", 0.6);
  let tajArchesLit = arcade(862, 696, 196, 48, 7, "#ffd98a", 0.6);
  let gateArches = "M676 760 V704 A44 44 0 0 1 764 704 V760 Z";
  let sideArches = `<path d="M634 760 V734 A12 12 0 0 1 658 734 V760 Z M782 760 V734 A12 12 0 0 1 806 734 V760 Z"/>`;
  let flagWaves = `<path d="M964 560 L996 554 L996 566 L964 572 Z" fill="var(--c-accent3)"/><rect x="962" y="560" width="3" height="44" fill="var(--c-dark)"/>`;
  let merlons = "";
  for (let mx = 608; mx < 832; mx += 14) merlons += `<rect x="${mx}" y="646" width="8" height="8" fill="var(--c-stone2)"/>`;
  let tajUpper = "";
  for (let i = 0; i < 6; i += 1) tajUpper += `<path d="M${866 + i * 34} 692 V680 Q ${873 + i * 34} 672 ${880 + i * 34} 680 V692 Z"/>`;
  const pigeon = (px, py) => `<path d="M${px - 6} ${py} q 3 -6 6 -2 q 3 -4 6 2 q -3 3 -6 2 q -3 1 -6 -2 Z" fill="var(--c-dark)" opacity=".7"/>`;
  let waveLines = "";
  for (let i = 0; i < 12; i += 1) waveLines += `<path d="M${n(380 + random() * 1240)} ${n(814 + random() * 68)} h${n(30 + random() * 40)}" stroke="var(--c-light)" stroke-width="3" stroke-linecap="round" opacity=".25"/>`;
  return `
  <g id="l-city-back">
    ${ridge([[-40, 700], [260, 682], [560, 694], [860, 684], [1160, 694], [1440, 682], [1640, 690]], 800, "var(--c-far2)", { opacity: 0.6 })}
  </g>
  <g id="l-city-far">
    ${skyline({ x: 420, end: 1640, base: 762, minW: 32, maxW: 58, minH: 50, maxH: 150, fills: ["var(--c-far2)", "var(--c-mid2)", "var(--c-mid)", "var(--c-glass)"], win: true, winX: 15, winY: 21, seed: 781 })}
    <g>
      <ellipse class="lamp-glow" cx="220" cy="690" rx="160" ry="80" opacity=".4"/>
      <rect x="18" y="650" width="404" height="112" fill="var(--c-cream)"/>
      <rect x="18" y="650" width="404" height="8" fill="var(--c-light)" opacity=".65"/>
      <rect x="18" y="672" width="404" height="5" fill="var(--c-stone2)" opacity=".65"/>
      <path d="M12 652 L220 610 L428 652 Z" fill="var(--c-roof)"/>
      <path d="M58 646 L220 613 L382 646" fill="none" stroke="var(--c-light)" stroke-width="3" opacity=".35"/>
      <rect x="196" y="580" width="48" height="66" fill="var(--c-stone)"/>
      <rect x="196" y="580" width="10" height="66" fill="var(--c-light)" opacity=".4"/>
      <path d="M188 584 C 188 552 204 538 220 530 C 236 538 252 552 252 584 Z" fill="var(--c-stone)"/>
      <path d="M196 584 C 196 556 208 542 220 536" fill="none" stroke="var(--c-light)" stroke-width="3" opacity=".4"/>
      <rect x="216" y="512" width="8" height="20" fill="var(--c-stone2)"/>
      <path d="M220 510 V494" stroke="var(--c-stone2)" stroke-width="2.6"/><path d="M220 498 L242 504 L220 512 Z" fill="var(--c-accent2)"/>
      <g>${facade(34, 684, 372, 32, { cols: 11, rows: 1, mx: 8, my: 6, gx: 9, gy: 8, lit: 0.5, seed: 782 })}</g>
      <g class="lights-layer">${facade(34, 684, 372, 32, { cols: 11, rows: 1, mx: 8, my: 6, gx: 9, gy: 8, lit: 0.8, seed: 789 })}</g>
      <rect x="18" y="738" width="404" height="5" fill="var(--c-stone2)" opacity=".6"/>
      ${arcade(26, 720, 388, 42, 9, "var(--c-arch)", 0.6)}
      <g class="lights-layer" fill="#ffd98a">${arcade(26, 720, 388, 42, 9, "#ffd98a", 0.6)}</g>
      <rect x="18" y="760" width="404" height="6" fill="var(--c-stone2)"/>
    </g>
    <g>
      <ellipse class="lamp-glow" cx="1370" cy="690" rx="190" ry="80" opacity=".4"/>
      <rect x="1124" y="660" width="170" height="102" fill="var(--c-mid)"/>
      <rect x="1124" y="660" width="170" height="7" fill="var(--c-light)" opacity=".55"/>
      <path d="M1118 662 L1140 634 H1278 L1300 662 Z" fill="var(--c-red2)"/>
      <rect x="1140" y="634" width="138" height="5" fill="var(--c-light)" opacity=".25"/>
      <g>${facade(1138, 674, 142, 42, { cols: 5, rows: 2, mx: 8, my: 6, gx: 10, gy: 8, lit: 0.5, seed: 783 })}</g>
      <g class="lights-layer">${facade(1138, 674, 142, 42, { cols: 5, rows: 2, mx: 8, my: 6, gx: 10, gy: 8, lit: 0.8, seed: 784 })}</g>
      <rect x="1124" y="722" width="170" height="4" fill="var(--c-stone2)" opacity=".6"/>
      ${arcade(1130, 728, 158, 34, 5, "var(--c-arch)", 0.6)}
      <g class="lights-layer" fill="#ffd98a">${arcade(1130, 728, 158, 34, 5, "#ffd98a", 0.6)}</g>
      <rect x="1306" y="612" width="148" height="150" fill="var(--c-stone)"/>
      <rect x="1306" y="612" width="148" height="8" fill="var(--c-light)" opacity=".6"/>
      <rect x="1306" y="628" width="148" height="5" fill="var(--c-stone2)" opacity=".6"/>
      <rect x="1320" y="594" width="120" height="20" fill="var(--c-stone2)"/>
      <path d="M1312 596 H1448 L1428 580 H1332 Z" fill="var(--c-roof)"/>
      <path d="M1346 594 C 1346 560 1364 546 1380 538 C 1396 546 1414 560 1414 594 Z" fill="var(--c-cream)"/>
      <path d="M1352 594 C 1352 564 1366 550 1380 544" fill="none" stroke="var(--c-light)" stroke-width="3" opacity=".45"/>
      <rect x="1376" y="522" width="8" height="18" fill="var(--c-stone2)"/>
      <path d="M1380 520 V504" stroke="var(--c-stone2)" stroke-width="2.6"/>
      <g>${facade(1318, 642, 124, 56, { cols: 4, rows: 3, mx: 7, my: 6, gx: 9, gy: 8, lit: 0.5, seed: 785 })}</g>
      <g class="lights-layer">${facade(1318, 642, 124, 56, { cols: 4, rows: 3, mx: 7, my: 6, gx: 9, gy: 8, lit: 0.8, seed: 786 })}</g>
      <rect x="1306" y="706" width="148" height="4" fill="var(--c-stone2)" opacity=".55"/>
      ${arcade(1310, 714, 140, 48, 4, "var(--c-arch)", 0.62)}
      <g class="lights-layer" fill="#ffd98a">${arcade(1310, 714, 140, 48, 4, "#ffd98a", 0.62)}</g>
      <rect x="1460" y="650" width="168" height="112" fill="var(--c-mid2)"/>
      <rect x="1460" y="650" width="168" height="7" fill="var(--c-light)" opacity=".5"/>
      <path d="M1454 652 L1474 632 H1614 L1634 652 Z" fill="var(--c-red2)"/>
      <g>${facade(1472, 664, 144, 46, { cols: 5, rows: 2, mx: 8, my: 6, gx: 10, gy: 8, lit: 0.5, seed: 787 })}</g>
      <g class="lights-layer">${facade(1472, 664, 144, 46, { cols: 5, rows: 2, mx: 8, my: 6, gx: 10, gy: 8, lit: 0.8, seed: 788 })}</g>
      <rect x="1460" y="716" width="168" height="4" fill="var(--c-stone2)" opacity=".55"/>
      ${arcade(1464, 722, 160, 40, 5, "var(--c-arch)", 0.6)}
      <g class="lights-layer" fill="#ffd98a">${arcade(1464, 722, 160, 40, 5, "#ffd98a", 0.6)}</g>
      <rect x="1124" y="760" width="504" height="6" fill="var(--c-stone2)"/>
    </g>
    <g transform="translate(682 762) scale(1.12) translate(-720 -762)">
      <ellipse class="lamp-glow" cx="720" cy="640" rx="130" ry="100" opacity=".5"/>
      <rect x="620" y="664" width="200" height="96" fill="var(--c-stone)"/>
      <rect x="620" y="664" width="200" height="8" fill="var(--c-light)" opacity=".5"/>
      ${merlons}
      <rect x="612" y="652" width="216" height="14" fill="var(--c-stone2)"/>
      <rect x="618" y="666" width="204" height="4" fill="var(--c-light)" opacity=".4"/>
      <g fill="var(--c-arch)"><path d="${gateArches}"/>${sideArches}</g>
      <g class="lights-layer" fill="#ffd98a"><path d="${gateArches}"/>${sideArches}</g>
      <ellipse cx="720" cy="700" rx="44" ry="6" fill="var(--c-light)" opacity=".3"/>
      <rect x="702" y="636" width="36" height="18" fill="var(--c-stone)"/>
      <path d="M700 638 Q 720 612 740 638 Z" fill="var(--c-stone2)"/>
      <rect x="612" y="632" width="22" height="22" fill="var(--c-stone)"/><path d="M610 634 Q 623 614 636 634 Z" fill="var(--c-stone2)"/>
      <rect x="806" y="632" width="22" height="22" fill="var(--c-stone)"/><path d="M804 634 Q 817 614 830 634 Z" fill="var(--c-stone2)"/>
      <rect x="600" y="750" width="240" height="12" fill="var(--c-stone2)"/>
      <rect x="588" y="758" width="264" height="6" fill="var(--c-stone)"/>
      <g>${pigeon(700, 744)}${pigeon(716, 740)}${pigeon(742, 746)}${pigeon(806, 744)}${pigeon(632, 741)}${pigeon(770, 742)}</g>
    </g>
    </g>
    <g transform="translate(976 764) scale(1.16) translate(-960 -764)">
      <ellipse class="lamp-glow" cx="960" cy="620" rx="140" ry="110" opacity=".55"/>
      <rect x="850" y="652" width="220" height="110" fill="var(--c-cream)"/>
      <rect x="850" y="652" width="220" height="8" fill="var(--c-light)" opacity=".65"/>
      <rect x="856" y="694" width="208" height="50" fill="var(--c-stone2)" opacity=".4"/>
      ${tajArches}
      <g class="lights-layer" fill="#ffd98a">${tajArchesLit}</g>
      <g fill="var(--c-arch)">${tajUpper}</g>
      <g class="lights-layer" fill="#ffd98a">${tajUpper}</g>
      <rect x="850" y="668" width="220" height="8" fill="var(--c-stone2)" opacity=".55"/>
      <g stroke="var(--c-dark)" stroke-width="2.4" opacity=".4"><path d="M856 679 H1064 M856 692 H914 M1006 692 H1064"/></g>
      <rect x="898" y="632" width="124" height="22" fill="var(--c-cream)"/>
      <path d="M910 654 C 910 604 934 584 960 576 C 986 584 1010 604 1010 654 Z" fill="var(--c-red)"/>
      <path d="M910 654 C 910 604 934 584 960 576" fill="none" stroke="var(--c-light)" stroke-width="4" opacity=".25"/>
      <path d="M960 576 V562" stroke="var(--c-accent2)" stroke-width="2.6"/>
      <circle cx="960" cy="560" r="3.6" fill="var(--c-accent2)"/>
      <path d="M870 650 C 870 624 882 612 894 608 C 906 612 918 624 918 650 Z" fill="var(--c-red2)"/>
      <path d="M1002 650 C 1002 624 1014 612 1026 608 C 1038 612 1050 624 1050 650 Z" fill="var(--c-red2)"/>
      ${flagWaves}
      <rect x="842" y="756" width="236" height="6" fill="var(--c-stone2)"/>
    </g>
    </g>
  </g>
  <g id="l-city-mid">
    ${palm(470, 764, 0.72)}
    ${palm(566, 762, 0.56, { flip: true })}
    ${palm(1104, 762, 0.56)}
    ${roundTree(1196, 762, 0.5)}
    ${lampPost(506, 754, 0.84, { side: 1 })}
    ${lampPost(1132, 754, 0.84, { side: -1 })}
  </g>
  <g id="l-city-near"></g>
  <g id="l-city-front">
    <defs>
      <linearGradient id="mumbai-water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--c-water)"/><stop offset="1" stop-color="var(--c-water2)"/></linearGradient>
    </defs>
    <rect x="-40" y="776" width="1680" height="124" fill="url(#mumbai-water)"/>
    <g>${waveLines}</g>
    <g class="lamp-glow"><ellipse cx="720" cy="796" rx="110" ry="22"/><ellipse cx="960" cy="796" rx="120" ry="24"/></g>
    <g stroke="var(--c-light)" stroke-linecap="round" opacity=".35"><path d="M700 782 v18 M720 780 v26 M740 782 v18 M900 782 v20 M960 780 v30 M1020 782 v20" stroke-width="3"/></g>
    <rect x="-40" y="758" width="1680" height="22" fill="var(--c-quay)"/>
    <path d="M-40 761 H1640" stroke="var(--c-light)" stroke-width="3" opacity=".35"/>
    <path d="M-40 778 H1640" stroke="var(--c-light)" stroke-width="4" opacity=".5"/>
    ${palm(438, 780, 0.78)}
    ${palm(1546, 780, 0.74, { flip: true })}
    <g transform="translate(214 778)">
      <ellipse cx="0" cy="2" rx="66" ry="5" fill="var(--c-dark)" opacity=".25"/>
      <rect x="-62" y="-56" width="124" height="54" rx="5" fill="var(--c-red)"/>
      <rect x="-62" y="-30" width="124" height="5" fill="var(--c-red2)"/>
      <rect x="-62" y="-56" width="124" height="5" rx="2" fill="var(--c-light)" opacity=".3"/>
      <g class="win-glass"><rect x="-56" y="-50" width="12" height="10" rx="2"/><rect x="-40" y="-50" width="12" height="10" rx="2"/><rect x="-24" y="-50" width="12" height="10" rx="2"/><rect x="-8" y="-50" width="12" height="10" rx="2"/><rect x="8" y="-50" width="12" height="10" rx="2"/><rect x="26" y="-50" width="16" height="10" rx="2"/><rect x="-56" y="-22" width="22" height="16" rx="2"/><rect x="-28" y="-22" width="22" height="16" rx="2"/><rect x="0" y="-22" width="22" height="16" rx="2"/><rect x="28" y="-22" width="18" height="16" rx="2"/></g>
      <g class="win-lit"><rect x="-56" y="-50" width="12" height="10" rx="2"/><rect x="-40" y="-50" width="12" height="10" rx="2"/><rect x="-24" y="-50" width="12" height="10" rx="2"/><rect x="-8" y="-50" width="12" height="10" rx="2"/><rect x="8" y="-50" width="12" height="10" rx="2"/><rect x="26" y="-50" width="16" height="10" rx="2"/><rect x="-56" y="-22" width="22" height="16" rx="2"/><rect x="-28" y="-22" width="22" height="16" rx="2"/><rect x="0" y="-22" width="22" height="16" rx="2"/><rect x="28" y="-22" width="18" height="16" rx="2"/></g>
      <rect x="-64" y="-8" width="128" height="6" rx="3" fill="var(--c-dark)" opacity=".7"/>
      <circle cx="-38" cy="-2" r="8" fill="var(--c-dark)"/><circle cx="-38" cy="-2" r="3" fill="var(--c-stone)"/>
      <circle cx="38" cy="-2" r="8" fill="var(--c-dark)"/><circle cx="38" cy="-2" r="3" fill="var(--c-stone)"/>
      <rect x="-62" y="-40" width="124" height="4" fill="var(--c-accent2)"/>
      <circle class="lamp" cx="58" cy="-8" r="3"/>
    </g>
    <g transform="translate(1110 778)">
      <ellipse cx="0" cy="2" rx="34" ry="4" fill="var(--c-dark)" opacity=".25"/>
      <rect x="-32" y="-24" width="64" height="22" rx="8" fill="var(--c-dark)"/>
      <path d="M-24 -24 L-16 -38 H12 L22 -24 Z" fill="var(--c-accent2)"/>
      <rect x="-17" y="-36" width="26" height="10" rx="2" class="win-glass"/>
      <circle cx="-18" cy="-2" r="7" fill="var(--c-dark)"/><circle cx="-18" cy="-2" r="2.6" fill="var(--c-stone)"/>
      <circle cx="18" cy="-2" r="7" fill="var(--c-dark)"/><circle cx="18" cy="-2" r="2.6" fill="var(--c-stone)"/>
      <circle class="lamp" cx="30" cy="-10" r="2.8"/>
    </g>
    <g transform="translate(366 778)">
      <ellipse cx="0" cy="2" rx="42" ry="5" fill="var(--c-dark)" opacity=".22"/>
      <rect x="-34" y="-24" width="68" height="24" rx="2" fill="var(--c-wood)"/>
      <rect x="-36" y="-28" width="72" height="6" rx="2" fill="var(--c-accent)"/>
      <path d="M-44 -52 L0 -78 L44 -52 Z" fill="var(--c-accent2)"/>
      <path d="M-44 -52 H44" stroke="var(--c-accent)" stroke-width="4"/>
      <rect x="-40" y="-52" width="4" height="52" fill="var(--c-wood)"/><rect x="36" y="-52" width="4" height="52" fill="var(--c-wood)"/>
      <circle cx="-12" cy="-32" r="5" fill="var(--c-accent2)"/><circle cx="2" cy="-33" r="5" fill="var(--c-roof)"/><circle cx="16" cy="-32" r="5" fill="var(--c-accent)"/>
      <circle class="lamp" cx="0" cy="-56" r="3"/><ellipse class="lamp-glow" cx="0" cy="-54" rx="26" ry="20"/>
    </g>
    ${person(596, 776, 0.68, "var(--c-roof)")}
    ${person(628, 774, 0.8, "var(--c-accent)")}
    ${person(660, 776, 0.58)}
    ${person(786, 774, 0.74, "var(--c-accent2)")}
    ${person(840, 774, 0.72)}
    ${person(876, 776, 0.62)}
    ${person(942, 776, 0.66, "var(--c-red)")}
    ${person(1026, 774, 0.76)}
    ${person(1130, 774, 0.7)}
    ${person(1196, 776, 0.6, "var(--c-accent2)")}
    ${person(1244, 774, 0.72)}
    ${person(1280, 776, 0.62, "var(--c-accent)")}
    ${person(1420, 776, 0.7)}
    ${person(1452, 778, 0.58, "var(--c-accent)")}
    <g fill="var(--c-dark)" opacity=".72"><path d="M470 772 q 4 -7 8 -2 q 4 -5 8 2 q -4 3 -8 2 q -4 1 -8 -2 Z"/><path d="M900 770 q 4 -7 8 -2 q 4 -5 8 2 q -4 3 -8 2 q -4 1 -8 -2 Z"/><path d="M1330 772 q 4 -7 8 -2 q 4 -5 8 2 q -4 3 -8 2 q -4 1 -8 -2 Z"/></g>
    <g fill="none" stroke="var(--c-dark)" stroke-width="2.4" stroke-linecap="round" opacity=".6"><path d="M560 560 q 8 -8 16 0 M584 548 q 7 -7 14 0 M604 566 q 7 -6 14 0 M1060 470 q 8 -8 16 0 M1086 458 q 7 -7 14 0"/></g>
    <g transform="translate(1240 838)">
      <ellipse cx="0" cy="22" rx="112" ry="7" fill="var(--c-dark)" opacity=".25"/>
      <path d="M-104 4 C -90 20 90 20 108 2 L92 -6 H-92 Z" fill="var(--c-white)"/>
      <rect x="-88" y="-26" width="176" height="24" rx="4" fill="var(--c-cream)"/>
      <rect x="-88" y="-8" width="176" height="6" fill="var(--c-accent)"/>
      <rect x="-66" y="-44" width="128" height="18" rx="4" fill="var(--c-white)"/>
      <g class="win-glass"><rect x="-80" y="-21" width="13" height="11" rx="2"/><rect x="-62" y="-21" width="13" height="11" rx="2"/><rect x="-44" y="-21" width="13" height="11" rx="2"/><rect x="-26" y="-21" width="13" height="11" rx="2"/><rect x="-8" y="-21" width="13" height="11" rx="2"/><rect x="10" y="-21" width="13" height="11" rx="2"/><rect x="28" y="-21" width="13" height="11" rx="2"/><rect x="46" y="-21" width="13" height="11" rx="2"/><rect x="64" y="-21" width="12" height="11" rx="2"/></g>
      <g class="win-lit"><rect x="-80" y="-21" width="13" height="11" rx="2"/><rect x="-62" y="-21" width="13" height="11" rx="2"/><rect x="-44" y="-21" width="13" height="11" rx="2"/><rect x="-26" y="-21" width="13" height="11" rx="2"/><rect x="-8" y="-21" width="13" height="11" rx="2"/><rect x="10" y="-21" width="13" height="11" rx="2"/><rect x="28" y="-21" width="13" height="11" rx="2"/><rect x="46" y="-21" width="13" height="11" rx="2"/><rect x="64" y="-21" width="12" height="11" rx="2"/></g>
      <g class="win-lit"><rect x="-58" y="-40" width="11" height="9" rx="2"/><rect x="-40" y="-40" width="11" height="9" rx="2"/><rect x="-22" y="-40" width="11" height="9" rx="2"/><rect x="-4" y="-40" width="11" height="9" rx="2"/><rect x="14" y="-40" width="11" height="9" rx="2"/><rect x="32" y="-40" width="11" height="9" rx="2"/></g>
      <rect x="4" y="-62" width="16" height="18" rx="2" fill="var(--c-accent)"/><rect x="6" y="-80" width="12" height="8" fill="var(--c-stone2)"/><rect x="2" y="-86" width="20" height="6" rx="2" fill="var(--c-dark)"/>
      <circle class="lamp" cx="-92" cy="-16" r="3.4"/><circle class="lamp" cx="86" cy="-16" r="3.4"/>
    </g>
    <g transform="translate(560 862)">
      <ellipse cx="0" cy="12" rx="62" ry="5" fill="var(--c-dark)" opacity=".22"/>
      <path d="M-56 0 Q -42 14 0 14 Q 42 14 56 0 L40 -6 H-40 Z" fill="var(--c-accent2)"/>
      <path d="M-48 2 H48" stroke="var(--c-accent)" stroke-width="4" opacity=".8"/>
      <rect x="-10" y="-24" width="42" height="20" rx="3" fill="var(--c-wood)"/>
      <path d="M-46 -4 V-28 M-28 -4 V-22" stroke="var(--c-wood)" stroke-width="3"/>
      <path d="M26 -22 V-44" stroke="var(--c-dark)" stroke-width="3"/>
      <path d="M28 -44 L48 -38 L28 -32 Z" fill="var(--c-accent3)"/>
      <circle class="lamp" cx="-52" cy="-8" r="3.4"/><ellipse class="lamp-glow" cx="-52" cy="-8" rx="18" ry="18"/>
    </g>
    ${sailboat(1386, 852, 0.62)}
    <g transform="translate(1000 858)">
      <ellipse cx="0" cy="14" rx="70" ry="5" fill="var(--c-dark)" opacity=".22"/>
      <path d="M-64 0 H64 L52 14 H-52 Z" fill="var(--c-wood)"/>
      <path d="M-64 0 H64 L60 5 H-62 Z" fill="var(--c-light)" opacity=".5"/>
      <path d="M-40 -24 H22 L36 -2 H-48 Z" fill="var(--c-cream)"/>
      <rect x="-34" y="-30" width="44" height="7" rx="2" fill="var(--c-accent)"/>
      <g class="win-glass"><rect x="-32" y="-18" width="10" height="9" rx="2"/><rect x="-18" y="-18" width="10" height="9" rx="2"/><rect x="-4" y="-18" width="10" height="9" rx="2"/><rect x="10" y="-18" width="10" height="9" rx="2"/></g>
      <g class="win-lit"><rect x="-32" y="-18" width="10" height="9" rx="2"/><rect x="-18" y="-18" width="10" height="9" rx="2"/><rect x="-4" y="-18" width="10" height="9" rx="2"/><rect x="10" y="-18" width="10" height="9" rx="2"/></g>
      <path d="M26 -26 V-50" stroke="var(--c-dark)" stroke-width="3"/>
      <path d="M28 -50 L48 -44 L28 -38 Z" fill="var(--c-accent2)"/>
      <circle class="lamp" cx="44" cy="-8" r="3.2"/>
    </g>
    <ellipse id="l-lake-reflection" cx="0" cy="838" rx="66" ry="106" fill="url(#l-glow-reflection)"/>
  </g>`;
}

function delhiArt() {
  const random = rng(1911);
  const leafTree = (x, base, s) => {
    const delay = -((x * 0.013) % 4).toFixed(2);
    return `<g transform="translate(${n(x)} ${n(base)}) scale(${n(s)})"><g class="tree-sway" style="--delay:${delay}s"><ellipse cx="2" cy="2" rx="46" ry="8" fill="var(--c-dark)" opacity=".22"/><path d="M-7 0 C-4 -32 -6 -58 -3 -86 L5 -86 C8 -58 6 -32 10 0 Z" fill="var(--trunk)"/><path d="M1 -84 C3 -58 5 -32 8 -2 L5 0 C6 -32 3 -58 1 -84 Z" fill="var(--trunk-dark)" opacity=".5"/><circle cx="-28" cy="-86" r="30" fill="var(--c-leaf2)"/><circle cx="28" cy="-90" r="32" fill="var(--c-leaf)"/><circle cx="0" cy="-118" r="34" fill="var(--c-leaf)"/><circle cx="-6" cy="-92" r="30" fill="var(--c-leaf2)"/><circle cx="14" cy="-122" r="20" fill="var(--c-leaf3)"/><circle cx="-16" cy="-128" r="13" fill="var(--c-leaf3)" opacity=".75"/></g></g>`;
  };
  const lotusPetal = (cx, top, base, w, fill) => `<path d="M${cx - w} ${base} C ${cx - w * 1.06} ${base - (base - top) * 0.46} ${cx - w * 0.56} ${top + (base - top) * 0.16} ${cx} ${top} C ${cx + w * 0.56} ${top + (base - top) * 0.16} ${cx + w * 1.06} ${base - (base - top) * 0.46} ${cx + w} ${base} Z" fill="${fill}"/>`;
  const indianFlag = (x, base, h) => `<g transform="translate(${n(x)} ${base})">
      <ellipse cx="0" cy="1" rx="11" ry="3" fill="var(--c-dark)" opacity=".22"/>
      <path d="M0 0 V-${h}" stroke="var(--c-light)" stroke-width="4.2" stroke-linecap="round"/>
      <path d="M2 -${h + 2} C 22 -${h + 10} 46 -${h + 2} 64 -${h + 8} V-${h + 48} C 46 -${h + 40} 22 -${h + 48} 2 -${h + 38} Z" fill="var(--c-accent)"/>
      <path d="M2 -${h + 26} C 22 -${h + 18} 46 -${h + 26} 64 -${h + 20} V-${h + 34} C 46 -${h + 40} 22 -${h + 32} 2 -${h + 32} Z" fill="var(--c-light)"/>
      <path d="M2 -${h + 26} C 22 -${h + 18} 46 -${h + 26} 64 -${h + 20} V-${h + 6} C 46 -${h + 12} 22 -${h + 4} 2 -${h + 2} Z" fill="var(--c-green)"/>
      <circle cx="33" cy="-${h + 23}" r="5" fill="none" stroke="var(--c-flagBlue)" stroke-width="1.8"/>
      <circle cx="33" cy="-${h + 23}" r="1.4" fill="var(--c-flagBlue)"/>
    </g>`;
  const kite = (x, y, s, fill, tail) => `<g transform="translate(${n(x)} ${n(y)}) scale(${s}) rotate(${tail})">
      <path d="M0 -22 L18 0 L0 26 L-18 0 Z" fill="${fill}"/>
      <path d="M0 -22 L0 26 M-18 0 L18 0" stroke="var(--c-light)" stroke-width="1.8" opacity=".7"/>
      <path d="M0 26 C 8 40 -6 50 2 64 C 8 74 -4 82 0 92" fill="none" stroke="${fill}" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M2 46 l-8 4 M0 66 l8 4 M0 82 l-6 4" stroke="${fill}" stroke-width="2.6" stroke-linecap="round"/>
    </g>`;
  const auto = (x, y, s, flip, fill) => `<g transform="translate(${n(x)} ${n(y)}) scale(${n(s * flip)} ${n(s)})">
      <ellipse cx="0" cy="6" rx="48" ry="6" fill="var(--c-dark)" opacity=".24"/>
      <path d="M-42 -8 C -46 -30 -30 -46 -6 -46 C 14 -46 30 -36 36 -22 L44 -14 L40 -2 Z" fill="${fill}"/>
      <path d="M-34 -16 C -34 -34 -20 -42 -6 -42 C 8 -42 20 -36 26 -24 L-34 -16 Z" fill="var(--c-arch)" opacity=".7"/>
      <path d="M-42 -6 H40" stroke="var(--c-accent2)" stroke-width="4"/>
      <path d="M-30 -44 C -12 -52 12 -50 24 -40" fill="none" stroke="var(--c-dark)" stroke-width="4.4" stroke-linecap="round"/>
      <circle cx="-28" cy="2" r="11" fill="var(--c-dark)"/><circle cx="-28" cy="2" r="5" fill="var(--c-light)"/>
      <circle cx="30" cy="2" r="11" fill="var(--c-dark)"/><circle cx="30" cy="2" r="5" fill="var(--c-light)"/>
      <circle class="lamp" cx="38" cy="-14" r="4"/>
      <rect x="-12" y="-62" width="30" height="9" rx="3" fill="var(--c-accent2)"/>
    </g>`;
  const kingdom = (x0) => {
    const x1 = x0 + 220;
    let out = `<rect x="${x0}" y="496" width="220" height="150" fill="var(--c-sand)"/>`;
    out += `<rect x="${x0}" y="496" width="220" height="8" fill="var(--c-light)" opacity=".65"/>`;
    out += `<rect x="${x0 + 190}" y="496" width="30" height="150" fill="var(--c-dark)" opacity=".14"/>`;
    out += `<rect x="${x0 + 6}" y="520" width="208" height="5" fill="var(--c-sand2)"/>`;
    out += arcade(x0 + 14, 548, 192, 60, 9, "var(--c-arch)", 0.62);
    out += arcade(x0 + 14, 512, 192, 22, 13, "var(--c-arch)", 0.5);
    const cx = x0 + 110;
    out += `<rect x="${cx - 52}" y="470" width="104" height="30" fill="var(--c-sand)"/>`;
    out += `<path d="M${cx - 52} 472 C ${cx - 52} 436 ${cx - 24} 430 ${cx} 404 C ${cx + 24} 430 ${cx + 52} 436 ${cx + 52} 472 Z" fill="var(--c-light)"/>`;
    out += `<path d="M${cx + 6} 472 C ${cx + 24} 444 ${cx + 34} 436 ${cx} 404 C ${cx + 24} 430 ${cx + 52} 436 ${cx + 52} 472 Z" fill="var(--c-sand2)" opacity=".6"/>`;
    out += `<rect x="${cx - 56}" y="466" width="112" height="8" fill="${"var(--c-sand2)"}"/>`;
    out += `<path d="M${cx} 404 V384" stroke="var(--c-accent2)" stroke-width="2.8"/><circle cx="${cx}" cy="392" r="3.4" fill="var(--c-accent2)"/>`;
    out += `<path d="M${x0 + 34} 498 C ${x0 + 34} 482 ${x0 + 46} 478 ${x0 + 54} 464 C ${x0 + 62} 478 ${x0 + 74} 482 ${x0 + 74} 498 Z" fill="var(--c-light)"/>`;
    out += `<path d="M${x1 - 74} 498 C ${x1 - 74} 482 ${x1 - 62} 478 ${x1 - 54} 464 C ${x1 - 46} 478 ${x1 - 34} 482 ${x1 - 34} 498 Z" fill="var(--c-light)"/>`;
    return out;
  };
  let lotus = `<g>
      <ellipse cx="1390" cy="738" rx="168" ry="26" fill="var(--c-stone2)"/>
      <ellipse cx="1390" cy="734" rx="152" ry="20" fill="var(--c-water)"/>
      <ellipse cx="1390" cy="730" rx="120" ry="13" fill="var(--c-water2)" opacity=".5"/>
      <ellipse cx="1390" cy="724" rx="86" ry="15" fill="var(--c-stone)"/>
      <ellipse cx="1390" cy="720" rx="70" ry="11" fill="var(--c-light)"/>
      <g>
        ${lotusPetal(1390, 566, 720, 30, "var(--c-white)")}
        ${lotusPetal(1354, 582, 720, 28, "var(--c-light)")}
        ${lotusPetal(1426, 582, 720, 28, "var(--c-light)")}
        ${lotusPetal(1316, 604, 722, 30, "var(--c-stone)")}
        ${lotusPetal(1464, 604, 722, 30, "var(--c-stone)")}
        ${lotusPetal(1290, 634, 724, 28, "var(--c-white)")}
        ${lotusPetal(1490, 634, 724, 28, "var(--c-white)")}
        ${lotusPetal(1276, 672, 726, 24, "var(--c-stone)")}
        ${lotusPetal(1504, 672, 726, 24, "var(--c-stone)")}
      </g>
      <g fill="none" stroke="var(--c-stone2)" stroke-width="2" opacity=".65">
        <path d="M1390 572 V718 M1354 592 V718 M1426 592 V718 M1316 614 V718 M1464 614 V718 M1290 644 V720 M1490 644 V720 M1276 680 V722 M1504 680 V722"/>
        <path d="M1374 590 Q 1390 650 1390 716 M1420 590 Q 1404 650 1398 716 M1338 612 Q 1362 660 1374 716 M1450 612 Q 1426 660 1414 716"/>
      </g>
      <path d="M1330 720 H1450" stroke="var(--c-sand2)" stroke-width="4" opacity=".6"/>
      <ellipse class="lamp-glow" cx="1390" cy="660" rx="110" ry="80" opacity=".45"/>
      <g class="lights-layer" fill="var(--window-glow)" opacity=".55"><path d="M1386 700 Q 1380 660 1390 628 Q 1400 660 1394 700 Z"/></g>
    </g>`;
  let petals = "";
  for (let i = 0; i < 26; i += 1) petals += `<ellipse cx="${n(30 + random() * 1540)}" cy="${n(800 + random() * 96)}" rx="${n(3 + random() * 2.6)}" ry="${n(1.4 + random() * 1.2)}" fill="${i % 3 === 0 ? "var(--c-pink)" : "var(--c-lotus)"}" opacity=".8"/>`;
  let marigolds = "";
  const beds = [[64, 420, 812, 848], [90, 420, 866, 894], [1380, 1540, 812, 848], [1340, 1530, 866, 896], [460, 636, 812, 840], [1044, 1210, 812, 840]];
  for (const [x1, x2, y1, y2] of beds) {
    marigolds += `<path d="M${x1} ${y1} L${x2} ${y1} L${x2 + 14} ${y2} L${x1 - 14} ${y2} Z" fill="var(--c-leaf2)" opacity=".85"/>`;
    const cols = Math.max(3, Math.floor((x2 - x1) / 24));
    for (let i = 0; i <= cols; i += 1) {
      const fx = x1 + ((x2 - x1) * i) / cols;
      marigolds += `<circle cx="${n(fx)}" cy="${n(y1 - 3)}" r="4.8" fill="${i % 2 === 0 ? "var(--c-accent)" : "var(--c-accent2)"}"/><circle cx="${n(fx + i * 0.8)}" cy="${n(y2 + 3)}" r="4.4" fill="${i % 3 === 0 ? "var(--c-accent2)" : "var(--c-accent)"}"/>`;
      if (i > 0) marigolds += `<circle cx="${n(fx - 10)}" cy="${n((y1 + y2) / 2)}" r="4.2" fill="${i % 2 === 0 ? "var(--c-accent2)" : "var(--c-light)"}"/>`;
    }
  }
  let pebbles = "";
  for (let i = 0; i < 30; i += 1) pebbles += `<ellipse cx="${n(560 + random() * 480)}" cy="${n(770 + random() * 118)}" rx="${n(5 + random() * 6)}" ry="${n(2 + random() * 2)}" fill="var(--c-path2)" opacity=".5"/>`;
  let canalJets = "";
  for (let i = 0; i < 5; i += 1) {
    const fy = 790 + i * 22;
    const half = 26 + i * 6;
    canalJets += `<path d="M${800 - half * 0.36} ${fy + 8} Q ${800 - half * 0.12} ${fy - 14} 800 ${fy - 22} Q ${800 + half * 0.12} ${fy - 14} ${800 + half * 0.36} ${fy + 8}" fill="none" stroke="var(--c-light)" stroke-width="2.6" stroke-linecap="round" opacity=".8"/>`;
  }
  let canalPosts = "";
  for (const py of [766, 798, 834, 874]) {
    const off = 30 + (py - 752) * 0.4;
    canalPosts += `<rect x="${n(800 - off - 3)}" y="${py - 10}" width="6" height="12" rx="1.5" fill="var(--c-light)"/><rect x="${n(800 + off - 3)}" y="${py - 10}" width="6" height="12" rx="1.5" fill="var(--c-light)"/>`;
  }
  let flagsWall = "";
  for (let i = 0; i < 12; i += 1) flagsWall += `<path d="M${n(704 + i * 18)} 744 v-14" stroke="var(--c-sand2)" stroke-width="2.4"/><path d="M${n(705 + i * 18)} 731 h12 v5 h-12 Z" fill="var(--c-light)"/>`;
  let lawnDots = "";
  for (let i = 0; i < 26; i += 1) {
    const lx = random() < 0.5 ? 40 + random() * 520 : 1080 + random() * 480;
    const ly = 856 + random() * 38;
    lawnDots += `<circle cx="${n(lx)}" cy="${n(ly)}" r="${n(1.6 + random() * 1.4)}" fill="var(--c-accent2)" opacity=".6"/>`;
  }
  let vines = "";
  for (let i = 0; i < 9; i += 1) vines += `<circle cx="${n(38 + i * 6)}" cy="${n(868 - (i % 3) * 6)}" r="9" fill="${i % 2 === 0 ? "var(--c-leaf)" : "var(--c-accent)"}"/><circle cx="${n(1560 - i * 6)}" cy="${n(862 - (i % 3) * 6)}" r="9" fill="${i % 2 === 0 ? "var(--c-leaf2)" : "var(--c-accent2)"}"/>`;
  return `
  <g id="l-city-back">
    ${ridge([[-40, 706], [260, 692], [560, 700], [860, 690], [1160, 700], [1440, 690], [1640, 696]], 800, "var(--c-far2)", { opacity: 0.55 })}
    <g fill="var(--c-far)" opacity=".55"><circle cx="300" cy="648" r="34"/><circle cx="350" cy="636" r="40"/><circle cx="410" cy="650" r="32"/><circle cx="470" cy="642" r="36"/><circle cx="1180" cy="644" r="38"/><circle cx="1240" cy="630" r="42"/><circle cx="1300" cy="648" r="32"/><circle cx="120" cy="652" r="36"/><circle cx="172" cy="638" r="40"/></g>
    ${kingdom(398)}
    ${kingdom(1002)}
    <g>
      <ellipse class="lamp-glow" cx="800" cy="420" rx="80" ry="90" opacity=".45"/>
      <rect x="614" y="474" width="372" height="150" fill="var(--c-sand)"/>
      <rect x="614" y="474" width="372" height="8" fill="var(--c-light)" opacity=".6"/>
      <rect x="962" y="474" width="24" height="150" fill="var(--c-dark)" opacity=".12"/>
      <path d="M614 512 H 986 M614 542 H 986" stroke="var(--c-sand2)" stroke-width="3" opacity=".6"/>
      <g class="win-glass"><rect x="630" y="522" width="14" height="16" rx="2"/><rect x="654" y="522" width="14" height="16" rx="2"/><rect x="932" y="522" width="14" height="16" rx="2"/><rect x="956" y="522" width="14" height="16" rx="2"/></g>
      <g class="win-lit"><rect x="630" y="522" width="14" height="16" rx="2"/><rect x="654" y="522" width="14" height="16" rx="2"/><rect x="932" y="522" width="14" height="16" rx="2"/><rect x="956" y="522" width="14" height="16" rx="2"/></g>
      <rect x="770" y="420" width="60" height="56" fill="var(--c-sand)"/>
      <path d="M770 424 C 770 394 786 382 800 362 C 814 382 830 394 830 424 Z" fill="var(--c-light)"/>
      <path d="M804 424 C 816 398 822 390 800 362 C 814 382 830 394 830 424 Z" fill="var(--c-sand2)" opacity=".6"/>
      <rect x="766" y="418" width="68" height="7" fill="var(--c-sand2)"/>
      <path d="M800 362 V342" stroke="var(--c-accent2)" stroke-width="2.8"/><circle cx="800" cy="350" r="3.6" fill="var(--c-accent2)"/>
      <path d="M738 420 C 738 404 748 400 754 388 C 760 400 770 404 770 420 Z M830 420 C 830 404 840 400 846 388 C 852 400 862 404 862 420 Z" fill="var(--c-light)"/>
      <g fill="var(--c-arch)" opacity=".7"><rect x="628" y="560" width="24" height="40" rx="2"/><rect x="666" y="560" width="24" height="40" rx="2"/><rect x="910" y="560" width="24" height="40" rx="2"/><rect x="948" y="560" width="24" height="40" rx="2"/></g>
    </g>
    <g>
      <ellipse class="lamp-glow" cx="196" cy="420" rx="60" ry="120" opacity=".4"/>
      <path d="M168 744 L178 520 L182 380 L190 310 H 208 L 216 380 L 220 520 L 230 744 Z" fill="var(--c-sand)"/>
      <path d="M182 744 L188 520 L192 380 L196 310 H 202 L 204 380 L 204 520 L 202 744 Z" fill="var(--c-light)" opacity=".45"/>
      <path d="M214 744 L216 520 L214 380 L208 310 H 208 L 216 380 L 220 520 L 230 744 Z" fill="var(--c-sand2)" opacity=".7"/>
      <g fill="var(--c-sand2)"><rect x="170" y="668" width="58" height="7" rx="3"/><rect x="174" y="586" width="51" height="7" rx="3"/><rect x="178" y="512" width="43" height="6" rx="3"/><rect x="182" y="444" width="36" height="6" rx="3"/><rect x="186" y="382" width="27" height="6" rx="3"/></g>
      <g fill="var(--c-accent)"><rect x="172" y="676" width="54" height="5"/><rect x="176" y="594" width="47" height="5"/><rect x="180" y="520" width="39" height="4.4"/><rect x="184" y="452" width="32" height="4.4"/><rect x="188" y="390" width="23" height="4"/></g>
      <g fill="var(--c-arch)" opacity=".8"><path d="M190 730 V700 Q 198 684 206 700 V730 Z"/><path d="M192 656 V632 Q 198 620 204 632 V656 Z"/><path d="M194 578 V558 Q 198 550 202 558 V578 Z"/><path d="M195 506 V490 Q 198 482 201 490 V506 Z"/></g>
      <path d="M182 308 H 214 L 206 290 H 190 Z" fill="var(--c-sand2)"/>
      <path d="M190 290 Q 198 274 206 290 Z" fill="var(--c-accent)"/>
      <path d="M198 276 V264" stroke="var(--c-accent2)" stroke-width="2.4"/>
      <path d="M172 742 H 228" stroke="var(--c-sand2)" stroke-width="8" opacity=".7"/>
    </g>
    ${lotus}
    ${kite(520, 380, 1.1, "var(--c-accent)", -8)}
    ${kite(580, 330, 0.9, "var(--c-accent3)", 12)}
    ${kite(1150, 350, 1, "var(--c-pink)", 6)}
    ${kite(1230, 300, 0.8, "var(--c-accent2)", -14)}
  </g>
  <g id="l-city-far">
    <g fill="var(--c-leaf2)" opacity=".8"><circle cx="330" cy="700" r="46"/><circle cx="392" cy="686" r="52"/><circle cx="456" cy="700" r="44"/><circle cx="520" cy="690" r="50"/><circle cx="580" cy="702" r="40"/><circle cx="1080" cy="700" r="46"/><circle cx="1140" cy="686" r="52"/><circle cx="1200" cy="698" r="44"/><circle cx="1260" cy="688" r="40"/><circle cx="80" cy="700" r="44"/><circle cx="130" cy="686" r="50"/></g>
    <g fill="var(--c-leaf)" opacity=".75"><circle cx="360" cy="670" r="32"/><circle cx="430" cy="660" r="34"/><circle cx="540" cy="666" r="32"/><circle cx="1110" cy="664" r="32"/><circle cx="1180" cy="662" r="34"/><circle cx="1230" cy="670" r="28"/><circle cx="104" cy="666" r="30"/></g>
    <g>
      <ellipse class="lamp-glow" cx="800" cy="520" rx="190" ry="170" opacity=".5"/>
      <rect x="654" y="738" width="292" height="10" fill="var(--c-sand2)"/>
      <rect x="654" y="738" width="292" height="4" fill="var(--c-light)" opacity=".6"/>
      <rect x="676" y="464" width="248" height="274" fill="var(--c-sand)"/>
      <rect x="676" y="464" width="30" height="274" fill="var(--c-light)" opacity=".3"/>
      <rect x="894" y="464" width="30" height="274" fill="var(--c-sand2)" opacity=".75"/>
      <rect x="668" y="456" width="264" height="14" fill="var(--c-sand2)"/>
      <rect x="668" y="456" width="264" height="5" fill="var(--c-light)" opacity=".6"/>
      <path d="M676 506 H 924 M676 560 H 924 M676 640 H 924 M676 724 H 924" stroke="var(--c-sand2)" stroke-width="2.4" opacity=".45"/>
      <path d="M720 464 V506 M880 464 V506 M700 464 V738 M900 464 V738" stroke="var(--c-sand2)" stroke-width="2.4" opacity=".35"/>
      <rect x="740" y="472" width="120" height="24" rx="2" fill="var(--c-light)" opacity=".65"/>
      <g fill="var(--c-arch)" opacity=".7"><rect x="750" y="479" width="16" height="9" rx="1.5"/><rect x="772" y="479" width="16" height="9" rx="1.5"/><rect x="794" y="479" width="16" height="9" rx="1.5"/><rect x="816" y="479" width="16" height="9" rx="1.5"/><rect x="838" y="479" width="12" height="9" rx="1.5"/></g>
      <g fill="var(--c-arch)"><path d="M722 738 V634 A 78 78 0 0 1 878 634 V738 Z"/></g>
      <path d="M670 738 V 624 A 88 92 0 0 1 930 624" fill="none" stroke="var(--c-sand2)" stroke-width="5" opacity=".6"/>
      <path d="M736 738 V638 A 64 64 0 0 1 864 638 V738 Z" fill="var(--c-arch2)"/>
      <g class="lights-layer" fill="var(--window-glow)"><path d="M746 738 V644 A 54 58 0 0 1 854 644 V738 Z" opacity=".75"/></g>
      <path d="M800 584 V738 M728 676 H 872 M744 634 H 856" stroke="var(--c-sand2)" stroke-width="2.4" opacity=".35"/>
      <g fill="var(--c-sand2)" opacity=".75"><rect x="690" y="590" width="10" height="120" rx="3"/><rect x="900" y="590" width="10" height="120" rx="3"/><rect x="692" y="520" width="8" height="40" rx="3"/><rect x="900" y="520" width="8" height="40" rx="3"/></g>
      <g fill="var(--c-accent2)" opacity=".8"><circle cx="800" cy="516" r="5"/><circle cx="764" cy="516" r="3.4"/><circle cx="836" cy="516" r="3.4"/></g>
      <g class="lights-layer" fill="var(--window-glow)"><circle cx="690" cy="660" r="4"/><circle cx="910" cy="660" r="4"/><circle cx="800" cy="446" r="4"/></g>
    </g>
  </g>
  <g id="l-city-mid">
    ${leafTree(300, 752, 0.62)}
    ${leafTree(506, 752, 0.54)}
    ${leafTree(1136, 752, 0.54)}
    ${leafTree(1330, 752, 0.62)}
    ${lampPost(700, 752, 0.86, { side: 1 })}
    ${lampPost(900, 752, 0.86, { side: -1 })}
    ${indianFlag(644, 756, 150)}
    ${indianFlag(956, 756, 150)}
  </g>
  <g id="l-city-near">
    ${person(660, 778, 0.66)}
    ${person(700, 780, 0.58, "var(--c-accent)")}
    ${person(770, 778, 0.62, "var(--c-accent3)")}
    ${person(838, 780, 0.6, "var(--c-pink)")}
    ${person(904, 778, 0.66, "var(--c-accent2)")}
    ${person(952, 780, 0.58)}
  </g>
  <g id="l-city-front">
    <rect x="-40" y="744" width="1680" height="160" fill="var(--c-green)"/>
    <rect x="-40" y="744" width="1680" height="8" fill="var(--c-sand2)"/>
    <rect x="-40" y="744" width="1680" height="3" fill="var(--c-light)" opacity=".55"/>
    <path d="M688 744 H 912 L 1050 900 H 550 Z" fill="var(--c-path)"/>
    <path d="M688 744 H 912 L 1050 900 H 550 Z" fill="var(--c-green)" opacity=".16"/>
    <path d="M688 744 L 550 900 M912 744 L 1050 900" stroke="var(--c-path2)" stroke-width="5" opacity=".7"/>
    <path d="M36 782 L 536 858 L 520 876 L 20 800 Z" fill="var(--c-path)" opacity=".92"/>
    <path d="M36 874 L 512 786 L 528 800 L 54 890 Z" fill="var(--c-path)" opacity=".9"/>
    <path d="M1564 782 L 1064 858 L 1080 876 L 1580 800 Z" fill="var(--c-path)" opacity=".92"/>
    <path d="M1564 874 L 1088 786 L 1072 800 L 1546 890 Z" fill="var(--c-path)" opacity=".9"/>
    <g>${lawnDots}</g>
    <g>${marigolds}</g>
    <g>${pebbles}</g>
    <g>${vines}</g>
    <g>${flagsWall}</g>
    ${puddles([[600, 884, 36, 6], [960, 878, 40, 6], [300, 856, 30, 5], [1320, 862, 32, 5]])}
    <g>
      <path d="M762 750 H 838 L 912 900 H 688 Z" fill="var(--c-sand2)"/>
      <path d="M768 754 H 832 L 896 894 H 704 Z" fill="var(--c-water2)"/>
      <path d="M772 756 H 828 L 886 890 H 714 Z" fill="var(--c-water)"/>
      <path d="M772 756 H 828 L 834 766 H 766 Z" fill="var(--c-light)" opacity=".35"/>
      <g>${canalJets}</g>
      <g>${canalPosts}</g>
      <g class="water-shimmer" style="--delay:-2.4s"><path d="M766 826 h32 M790 858 h36 M808 876 h28" stroke="var(--water-shine)" stroke-width="3" stroke-linecap="round" fill="none" opacity=".72"/></g>
      <ellipse id="l-lake-reflection" cx="0" cy="826" rx="50" ry="82" fill="url(#l-glow-reflection)"/>
      <g class="lamp-glow"><ellipse cx="800" cy="826" rx="70" ry="90"/></g>
    </g>
    <g>${petals}</g>
    ${blossomTree(150, 786, 0.72)}
    ${blossomTree(1486, 790, 0.76)}
    ${leafTree(64, 800, 0.8)}
    ${leafTree(1566, 806, 0.76)}
    ${leafTree(474, 788, 0.62)}
    ${leafTree(1160, 790, 0.64)}
    ${lampPost(724, 800, 0.94, { side: -1 })}
    ${lampPost(876, 800, 0.94, { side: 1 })}
    ${auto(622, 888, 0.94, 1, "var(--c-green)")}
    ${auto(1010, 868, 0.82, -1, "var(--c-accent2)")}
    <g transform="translate(940 892)">
      <ellipse cx="0" cy="3" rx="26" ry="4" fill="var(--c-dark)" opacity=".22"/>
      <circle cx="-26" cy="-10" r="12" fill="none" stroke="var(--c-dark)" stroke-width="3.4"/><circle cx="26" cy="-10" r="12" fill="none" stroke="var(--c-dark)" stroke-width="3.4"/>
      <path d="M-26 -10 L-6 -34 L24 -34 L26 -10 M-6 -34 L2 -10 M24 -34 L12 -44 H2" fill="none" stroke="var(--c-accent3)" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="-4" cy="-52" r="7" fill="var(--c-skin)"/><path d="M-8 -54 C-8 -62 0 -62 0 -54 Z" fill="var(--c-light)"/>
      <path d="M-8 -45 C-6 -50 8 -50 12 -44 L16 -24 H-10 Z" fill="var(--c-cream)"/>
      <path d="M12 -44 L22 -32" stroke="var(--c-cream)" stroke-width="4.4" stroke-linecap="round"/>
      <rect x="-34" y="-42" width="22" height="16" rx="3" fill="var(--c-wood)"/><circle cx="-28" cy="-44" r="4.4" fill="var(--c-accent)"/><circle cx="-20" cy="-45" r="4.8" fill="var(--c-accent2)"/>
    </g>
    ${person(250, 846, 0.86, "var(--c-accent3)")}
    ${person(296, 850, 0.74, "var(--c-pink)")}
    ${person(420, 830, 0.78, "var(--c-accent)")}
    ${person(360, 876, 0.94, "var(--c-accent2)")}
    ${person(406, 880, 0.8)}
    ${person(520, 812, 0.7, "var(--c-accent)")}
    ${person(566, 824, 0.76)}
    ${person(690, 852, 0.9, "var(--c-pink)")}
    ${person(730, 858, 0.78, "var(--c-accent2)")}
    ${person(852, 846, 0.86, "var(--c-accent3)")}
    ${person(886, 852, 0.74)}
    ${person(1088, 846, 0.88, "var(--c-accent)")}
    ${person(1130, 852, 0.76, "var(--c-accent2)")}
    ${person(1256, 830, 0.78, "var(--c-pink)")}
    ${person(1338, 848, 0.86, "var(--c-accent3)")}
    ${person(1382, 854, 0.72)}
    ${person(1480, 886, 0.96)}
    ${person(1528, 890, 0.82, "var(--c-accent2)")}
    ${person(760, 894, 1.04)}
    ${person(806, 898, 0.9, "var(--c-accent3)")}
    ${person(856, 892, 0.96, "var(--c-pink)")}
  </g>`;
}
function agraArt() {
  const random = rng(1632);
  const leafTree = (x, base, s) => {
    const delay = -((x * 0.013) % 4).toFixed(2);
    return `<g transform="translate(${n(x)} ${n(base)}) scale(${n(s)})"><g class="tree-sway" style="--delay:${delay}s"><ellipse cx="2" cy="2" rx="46" ry="8" fill="var(--c-dark)" opacity=".22"/><path d="M-7 0 C-4 -32 -6 -58 -3 -86 L5 -86 C8 -58 6 -32 10 0 Z" fill="var(--trunk)"/><path d="M1 -84 C3 -58 5 -32 8 -2 L5 0 C6 -32 3 -58 1 -84 Z" fill="var(--trunk-dark)" opacity=".5"/><circle cx="-28" cy="-86" r="30" fill="var(--c-leaf2)"/><circle cx="28" cy="-90" r="32" fill="var(--c-leaf)"/><circle cx="0" cy="-118" r="34" fill="var(--c-leaf)"/><circle cx="-6" cy="-92" r="30" fill="var(--c-leaf2)"/><circle cx="14" cy="-122" r="20" fill="var(--c-leaf3)"/><circle cx="-16" cy="-128" r="13" fill="var(--c-leaf3)" opacity=".75"/></g></g>`;
  };
  const cypressTree = (x, base, s) => {
    const delay = -((x * 0.021) % 4).toFixed(2);
    return `<g transform="translate(${n(x)} ${n(base)}) scale(${n(s)})"><g class="tree-sway" style="--delay:${delay}s"><ellipse cx="2" cy="2" rx="20" ry="6" fill="var(--c-dark)" opacity=".22"/><rect x="-3" y="-16" width="6" height="16" fill="var(--trunk-dark)"/><path d="M0 -190 C-24 -150 -28 -92 -19 -46 C-12 -16 -5 -6 0 -2 C5 -6 12 -16 19 -46 C28 -92 24 -150 0 -190 Z" fill="var(--c-leaf2)"/><path d="M0 -172 C-13 -136 -15 -88 -9 -50 C-5 -28 -2 -18 0 -10 Z" fill="var(--c-leaf)" opacity=".85"/><path d="M4 -150 C 14 -118 15 -80 9 -48 C 6 -30 3 -18 0 -8 Z" fill="var(--c-leaf3)" opacity=".35"/></g></g>`;
  };
  const minaret = (cx, base, top) => {
    const h = base - top;
    let out = `<rect x="${cx - 11}" y="${base - 8}" width="22" height="9" fill="var(--c-ivoryShade)"/>`;
    out += `<path d="M${cx - 8} ${base - 7} L${cx - 6} ${top + 36} H${cx + 6} L${cx + 8} ${base - 7} Z" fill="var(--c-ivory)"/>`;
    out += `<path d="M${cx + 1} ${base - 7} L${cx + 2} ${top + 36} H${cx + 6} L${cx + 8} ${base - 7} Z" fill="var(--c-tajShade)" opacity=".55"/>`;
    for (const f of [0.3, 0.58, 0.82]) {
      const by = base - 8 - (h - 44) * f;
      out += `<rect x="${cx - 12}" y="${n(by)}" width="24" height="4.6" rx="1.8" fill="var(--c-light)"/>`;
      out += `<rect x="${cx - 12}" y="${n(by + 4.4)}" width="24" height="2.2" fill="var(--c-tajDark)" opacity=".45"/>`;
    }
    out += `<rect x="${cx - 9}" y="${top + 14}" width="3.4" height="22" fill="var(--c-ivory)"/><rect x="${cx - 1.8}" y="${top + 14}" width="3.6" height="22" fill="var(--c-ivory)"/><rect x="${cx + 5.6}" y="${top + 14}" width="3.4" height="22" fill="var(--c-tajShade)" opacity=".7"/>`;
    out += `<rect x="${cx - 12}" y="${top + 8}" width="24" height="6" fill="var(--c-light)"/>`;
    out += `<path d="M${cx - 12} ${top + 10} C ${cx - 14} ${top - 8} ${cx - 4} ${top - 10} ${cx} ${top - 20} C ${cx + 4} ${top - 10} ${cx + 14} ${top - 8} ${cx + 12} ${top + 10} Z" fill="var(--c-ivory)"/>`;
    out += `<path d="M${cx + 2} ${top + 8} C ${cx + 8} ${top - 2} ${cx + 8} ${top - 8} ${cx} ${top - 18} C ${cx + 4} ${top - 10} ${cx + 14} ${top - 8} ${cx + 12} ${top + 10} Z" fill="var(--c-tajShade)" opacity=".45"/>`;
    out += `<path d="M${cx} ${top - 20} V${top - 40}" stroke="var(--c-gold)" stroke-width="2.4"/><circle cx="${cx}" cy="${top - 32}" r="3.2" fill="var(--c-gold)"/><circle cx="${cx}" cy="${top - 26}" r="2.4" fill="var(--c-gold)"/>`;
    out += `<g class="lights-layer" fill="var(--window-glow)"><rect x="${cx - 2.4}" y="${top + 44}" width="4.8" height="8" rx="2"/></g>`;
    return out;
  };
  const chhatri = (cx, base, s) => `<g transform="translate(${n(cx)} ${n(base)}) scale(${s})">
      <rect x="-22" y="-6" width="44" height="7" fill="var(--c-light)"/>
      <g fill="var(--c-ivory)"><rect x="-19" y="-30" width="5" height="25"/><rect x="-8" y="-30" width="5" height="25"/><rect x="3" y="-30" width="5" height="25"/><rect x="14" y="-30" width="5" height="25"/></g>
      <rect x="-22" y="-34" width="44" height="5" fill="var(--c-ivoryShade)"/>
      <path d="M-22 -32 C -24 -48 -10 -50 -4 -58 L4 -58 C 10 -50 24 -48 22 -32 Z" fill="var(--c-ivory)"/>
      <path d="M2 -32 C 8 -40 12 -46 4 -56 C 14 -50 24 -48 22 -32 Z" fill="var(--c-tajShade)" opacity=".5"/>
      <path d="M0 -58 V-72" stroke="var(--c-gold)" stroke-width="2.2"/><circle cx="0" cy="-66" r="2.8" fill="var(--c-gold)"/>
    </g>`;
  const sandstone = (x0, x1, seed) => {
    let out = `<rect x="${x0}" y="646" width="${x1 - x0}" height="98" fill="var(--c-redstone)"/>`;
    out += `<rect x="${x0}" y="646" width="${x1 - x0}" height="8" fill="var(--c-light)" opacity=".35"/>`;
    out += `<rect x="${x0}" y="676" width="${x1 - x0}" height="4" fill="var(--c-ivory)" opacity=".55"/>`;
    out += `<rect x="${x1 - 26}" y="646" width="26" height="98" fill="var(--c-dark)" opacity=".15"/>`;
    const count = Math.max(2, Math.floor((x1 - x0) / 44));
    const step = (x1 - x0) / count;
    for (let i = 0; i < count; i += 1) out += `<path d="M${n(x0 + i * step + step * 0.18)} 744 V${n(696)} Q ${n(x0 + i * step + step * 0.5)} ${n(680)} ${n(x0 + i * step + step * 0.82)} ${n(696)} V744 Z" fill="var(--c-arch)" opacity=".78"/>`;
    out += `<g class="lights-layer" fill="var(--window-glow)">${Array.from({ length: count }, (_, i) => `<path d="M${n(x0 + i * step + step * 0.28)} 744 V${n(702)} Q ${n(x0 + i * step + step * 0.5)} ${n(690)} ${n(x0 + i * step + step * 0.72)} ${n(702)} V744 Z" opacity=".7"/>`).join("")}</g>`;
    const mx = (x0 + x1) / 2;
    out += chhatri(mx, 648, 0.9);
    out += `<rect x="${x0 + 6}" y="640" width="${x1 - x0 - 12}" height="7" fill="var(--c-ivoryShade)" opacity=".85"/>`;
    return out;
  };
  const dome = `<g>
      <rect x="852" y="602" width="96" height="36" fill="var(--c-ivory)"/>
      <rect x="852" y="602" width="22" height="36" fill="var(--c-light)" opacity=".55"/>
      <rect x="930" y="602" width="18" height="36" fill="var(--c-tajShade)" opacity=".6"/>
      <g fill="var(--c-tajShade)" opacity=".65"><path d="M862 634 V620 Q 866 612 870 620 V634 Z M878 634 V620 Q 882 612 886 620 V634 Z M894 634 V620 Q 898 612 902 620 V634 Z M910 634 V620 Q 914 612 918 620 V634 Z M926 634 V620 Q 930 612 934 620 V634 Z"/></g>
      <path d="M852 604 C 838 574 862 556 878 540 C 880 524 892 512 900 498 C 908 512 920 524 922 540 C 938 556 962 574 948 604 Z" fill="var(--c-ivory)"/>
      <path d="M900 498 C 908 512 920 524 922 540 C 938 556 962 574 948 604 L 920 604 C 934 580 924 560 910 544 C 906 528 904 512 900 498 Z" fill="var(--c-tajShade)" opacity=".55"/>
      <path d="M854 600 C 844 574 864 558 880 542 C 868 560 860 576 866 600 Z" fill="var(--c-light)" opacity=".6"/>
      <g fill="none" stroke="var(--c-tajShade)" stroke-width="2" opacity=".45"><path d="M870 566 C 884 572 916 572 930 566 M862 582 C 882 590 918 590 938 582 M856 596 C 880 604 920 604 944 596"/></g>
      <g fill="var(--c-light)"><ellipse cx="866" cy="602" rx="7" ry="5"/><ellipse cx="882" cy="603" rx="7" ry="5"/><ellipse cx="900" cy="604" rx="7" ry="5"/><ellipse cx="918" cy="603" rx="7" ry="5"/><ellipse cx="934" cy="602" rx="7" ry="5"/></g>
      <path class="night-soft" d="M852 604 C 838 574 862 556 878 540 C 880 524 892 512 900 498 C 908 512 920 524 922 540 C 938 556 962 574 948 604 Z"/><path d="M900 498 V452" stroke="var(--c-gold)" stroke-width="3.4"/>
      <circle cx="900" cy="484" r="5" fill="var(--c-gold)"/><circle cx="900" cy="472" r="4" fill="var(--c-gold)"/><circle cx="900" cy="461" r="3" fill="var(--c-gold)"/>
      <path d="M890 458 Q 900 446 910 458 Q 902 452 900 462 Q 898 452 890 458 Z" fill="var(--c-gold)"/>
      <rect x="892" y="596" width="16" height="8" rx="2" fill="var(--c-light)"/>
    </g>`;
  const mainHall = `<g>
      <rect x="790" y="640" width="220" height="64" fill="var(--c-ivory)"/><rect class="night-soft" x="790" y="640" width="220" height="64"/>
      <rect x="790" y="640" width="30" height="64" fill="var(--c-tajShade)" opacity=".45"/>
      <rect x="984" y="640" width="26" height="64" fill="var(--c-tajShade)" opacity=".7"/>
      <rect x="790" y="640" width="220" height="6" fill="var(--c-light)"/>
      <path d="M790 652 H 1010" stroke="var(--c-gold)" stroke-width="2.2" stroke-dasharray="4 5" opacity=".8"/>
      <path d="M790 664 H 1010" stroke="var(--c-tajShade)" stroke-width="2" opacity=".55"/>
      <g fill="var(--c-ivoryShade)"><rect x="792" y="632" width="216" height="10"/></g>
      <path d="M792 634 h 8 v -8 h 8 v 8 h 8 v -8 h 8 v 8 h 8 v -8 h 8 v 8 h 8 v -8 h 8 v 8 h 8 v -8 h 8 v 8 h 8 v -8 h 8 v 8 h 8 v -8 h 8 v 8 h 8 v -8 h 8 v 8 h 8 v -8 h 8 v 8 h 8 v -8 h 8 v 8 h 8 v -8 h 8 v 8 h 8 v -8 h 8 v 8 h 8 v -8 h 8 v 8 h 8 v -8 h 8 v 8 h 8 Z" fill="var(--c-light)"/>
      <rect x="836" y="666" width="128" height="6" fill="var(--c-ivoryShade)"/>
      <g fill="var(--c-arch)"><path d="M862 704 V674 Q 868 658 874 650 Q 886 636 900 624 Q 914 636 926 650 Q 932 658 938 674 V704 Z"/></g>
      <path d="M862 704 V674 Q 868 658 874 650 Q 886 636 900 624 Q 914 636 926 650 Q 932 658 938 674 V704 Z" fill="none" stroke="var(--c-tajShade)" stroke-width="4"/>
      <path d="M870 704 V676 Q 876 662 882 655 Q 890 644 900 634 Q 910 644 918 655 Q 924 662 930 676 V704 Z" fill="var(--c-arch2)"/>
      <g class="lights-layer" fill="var(--window-glow)"><path d="M876 704 V680 Q 882 666 890 658 Q 896 650 900 644 Q 904 650 910 658 Q 918 666 924 680 V704 Z" opacity=".8"/></g>
      <path d="M900 640 V704 M874 672 H 926 M884 656 H 916" stroke="var(--c-tajDark)" stroke-width="2" opacity=".4"/>
      <g fill="var(--c-arch)" opacity=".85"><path d="M806 704 V682 Q 812 670 818 666 Q 822 660 826 668 V704 Z M974 704 V668 Q 978 660 982 666 Q 988 670 994 682 V704 Z M810 660 V646 Q 814 640 818 646 V660 Z M982 660 V646 Q 986 640 990 646 V660 Z"/></g>
      <g class="lights-layer" fill="var(--window-glow)" opacity=".8"><path d="M810 704 V686 Q 815 676 822 672 V704 Z M978 704 V672 Q 985 676 990 686 V704 Z"/></g>
      <g fill="var(--c-gold)" opacity=".85"><circle cx="798" cy="648" r="2.2"/><circle cx="1002" cy="648" r="2.2"/><circle cx="838" cy="688" r="2.4"/><circle cx="962" cy="688" r="2.4"/><circle cx="790" cy="696" r="2.2"/><circle cx="1010" cy="696" r="2.2"/></g>
      <g fill="var(--c-redstone)" opacity=".8"><path d="M800 676 l 5 -6 l 5 6 l -5 6 Z M990 676 l 5 -6 l 5 6 l -5 6 Z M848 644 l 4 -5 l 4 5 l -4 5 Z M944 644 l 4 -5 l 4 5 l -4 5 Z"/></g>
    </g>`;
  let poolLines = "";
  for (let i = 0; i < 9; i += 1) {
    const t = i / 8;
    const half = 26 + t * 62;
    const py = 760 + t * 122;
    poolLines += `<path d="M${n(900 - half + 12)} ${n(py)} H${n(900 + half - 12)}" stroke="var(--c-light)" stroke-width="${n(1.8 + t * 1.6)}" opacity=".28"/>`;
  }
  let fountains = "";
  for (let i = 0; i < 5; i += 1) {
    const fy = 792 + i * 22;
    const half = 40 + i * 8;
    fountains += `<path d="M${n(900 - half * 0.34)} ${fy + 8} Q ${900 - half * 0.12} ${fy - 14} 900 ${fy - 20} Q ${900 + half * 0.12} ${fy - 14} ${900 + half * 0.34} ${fy + 8}" fill="none" stroke="var(--c-light)" stroke-width="2.6" stroke-linecap="round" opacity=".75"/>`;
  }
  let marigolds = "";
  const beds = [[64, 430, 806, 850], [96, 470, 862, 896], [1370, 1536, 806, 850], [1330, 1504, 862, 896], [520, 716, 816, 842], [1084, 1280, 816, 842]];
  for (const [x1, x2, y1, y2] of beds) {
    marigolds += `<path d="M${x1} ${y1} L${x2} ${y1} L${x2 + 14} ${y2} L${x1 - 14} ${y2} Z" fill="var(--c-leaf2)" opacity=".85"/>`;
    const cols = Math.floor((x2 - x1) / 22);
    for (let i = 0; i <= cols; i += 1) {
      const fx = x1 + ((x2 - x1) * i) / cols;
      marigolds += `<circle cx="${n(fx)}" cy="${n(y1 - 3)}" r="5" fill="${i % 2 === 0 ? "var(--c-accent)" : "var(--c-accent2)"}"/><circle cx="${n(fx + i * 0.9)}" cy="${n(y2 + 3)}" r="4.6" fill="${i % 3 === 0 ? "var(--c-accent2)" : "var(--c-accent)"}"/>`;
      if (i > 0) marigolds += `<circle cx="${n(fx - 10)}" cy="${n((y1 + y2) / 2)}" r="4.4" fill="${i % 2 === 0 ? "var(--c-gold)" : "var(--c-accent2)"}"/>`;
    }
  }
  let birds = "";
  for (const [bx, by, bs] of [[320, 430, 1], [352, 414, 0.8], [386, 436, 0.9], [1264, 360, 1], [1298, 344, 0.8], [1332, 368, 0.9], [1180, 420, 0.7]]) birds += `<path d="M${bx - 12 * bs} ${by} q ${6 * bs} ${-8 * bs} ${12 * bs} 0 q ${6 * bs} ${-8 * bs} ${12 * bs} 0" fill="none" stroke="var(--c-light)" stroke-width="${2.4 * bs}" stroke-linecap="round" opacity=".85"/>`;
  let petalsGarden = "";
  for (let i = 0; i < 26; i += 1) petalsGarden += `<circle cx="${n(40 + random() * 420)}" cy="${n(874 + random() * 20)}" r="${n(3 + random() * 2.6)}" fill="var(--c-accent)" opacity=".55"/><circle cx="${n(1320 + random() * 280)}" cy="${n(872 + random() * 22)}" r="${n(3 + random() * 2.6)}" fill="var(--c-accent2)" opacity=".5"/>`;
  let lawnDots = "";
  for (let i = 0; i < 24; i += 1) {
    const lx = random() < 0.5 ? 70 + random() * 480 : 1260 + random() * 280;
    const ly = 860 + random() * 34;
    lawnDots += `<circle cx="${n(lx)}" cy="${n(ly)}" r="${n(1.6 + random() * 1.4)}" fill="var(--c-accent2)" opacity=".6"/>`;
  }
  let steps = "";
  for (let i = 0; i < 4; i += 1) steps += `<rect x="${860 - i * 8}" y="${744 + i * 7}" width="${80 + i * 16}" height="5" fill="${i % 2 === 0 ? "var(--c-light)" : "var(--c-ivoryShade)"}"/>`;
  return `
  <g id="l-city-back">
    ${ridge([[-40, 700], [240, 682], [520, 692], [820, 680], [1100, 692], [1380, 678], [1640, 688]], 800, "var(--c-far2)", { opacity: 0.6 })}
    <g>${birds}</g>
  </g>
  <g id="l-city-far">
    ${sandstone(24, 214, 801)}
    ${sandstone(1500, 1620, 802)}
    ${cypressTree(262, 746, 0.84)}
    ${cypressTree(300, 748, 0.72)}
    ${cypressTree(1424, 748, 0.72)}
    ${cypressTree(1462, 746, 0.84)}
    <ellipse class="lamp-glow" cx="900" cy="590" rx="210" ry="170" opacity=".4"/>
    <g>
      <rect x="760" y="704" width="280" height="40" fill="var(--c-ivory)"/>
      <rect x="760" y="704" width="280" height="6" fill="var(--c-light)"/>
      <rect x="760" y="704" width="60" height="40" fill="var(--c-tajShade)" opacity=".45"/>
      <rect x="990" y="704" width="50" height="40" fill="var(--c-tajShade)" opacity=".65"/>
      <path d="M760 722 H 1040 M760 732 H 1040" stroke="var(--c-tajShade)" stroke-width="2" opacity=".4"/>
      ${steps}
      ${minaret(730, 706, 408)}
      ${minaret(1070, 706, 408)}
      ${minaret(776, 704, 430)}
      ${minaret(1024, 704, 430)}
      <rect x="704" y="698" width="392" height="10" fill="var(--c-light)"/>
      <rect x="704" y="698" width="392" height="3.4" fill="var(--c-ivoryShade)"/>
      <rect x="790" y="640" width="220" height="64" fill="var(--c-ivory)"/>
      <path d="M790 704 V 640" stroke="var(--c-tajShade)" stroke-width="3" opacity=".5"/>
      ${mainHall}
      ${chhatri(806, 636, 0.72)}
      ${chhatri(994, 636, 0.72)}
      ${chhatri(848, 640, 0.62)}
      ${chhatri(952, 640, 0.62)}
      ${dome}
    </g>
  </g>
  <g id="l-city-mid">
    ${cypressTree(510, 756, 0.6)}
    ${cypressTree(604, 760, 0.68)}
    ${cypressTree(1200, 760, 0.68)}
    ${cypressTree(1290, 756, 0.6)}
    ${blossomTree(392, 754, 0.5)}
    ${blossomTree(1420, 754, 0.52)}
    ${leafTree(206, 754, 0.56)}
    ${leafTree(1566, 754, 0.56)}
    ${lampPost(856, 756, 0.86, { side: -1 })}
    ${lampPost(944, 756, 0.86, { side: 1 })}
  </g>
  <g id="l-city-near">
    ${person(816, 774, 0.66)}
    ${person(856, 776, 0.58, "var(--c-accent3)")}
    ${person(948, 776, 0.58, "var(--c-accent)")}
    ${person(986, 774, 0.66, "var(--c-accent2)")}
    ${person(704, 776, 0.62, "var(--c-pink)")}
    ${person(1092, 776, 0.62)}
  </g>
  <g id="l-city-front">
    <rect x="-40" y="744" width="1680" height="160" fill="var(--c-path)"/>
    <rect x="-40" y="744" width="1680" height="8" fill="var(--c-stone2)"/>
    <rect x="-40" y="744" width="1680" height="3" fill="var(--c-light)" opacity=".6"/>
    <path d="M30 756 L 836 756 L 720 900 L 30 900 Z" fill="var(--c-green)"/>
    <path d="M964 756 L 1570 756 L 1570 900 L 1080 900 Z" fill="var(--c-green)"/>
    <path d="M30 756 L 836 756 L 720 900 L 30 900 Z" fill="var(--c-leaf2)" opacity=".38"/>
    <path d="M964 756 L 1570 756 L 1570 900 L 1080 900 Z" fill="var(--c-leaf2)" opacity=".38"/>
    <path d="M30 756 L 836 756 M964 756 L 1570 756" stroke="var(--c-path2)" stroke-width="5" opacity=".65"/>
    <path d="M720 900 L 836 756 M1080 900 L 964 756" stroke="var(--c-path2)" stroke-width="4" opacity=".5"/>
    <g>${lawnDots}</g>
    <g>${marigolds}</g>
    <g stroke="var(--c-leaf3)" stroke-width="2.2" opacity=".7"><path d="M118 884 v-12 M132 888 v-14 M146 884 v-12 M374 884 v-12 M388 888 v-14 M402 884 v-12 M1206 884 v-12 M1220 888 v-14 M1234 884 v-12 M1428 884 v-12 M1442 888 v-14 M1456 884 v-12"/></g>
    <g>
      <path d="M858 748 H 942 L 1000 894 H 800 Z" fill="var(--c-ivoryShade)"/>
      <path d="M866 752 H 934 L 984 888 H 816 Z" fill="var(--c-water2)"/>
      <path d="M870 754 H 930 L 978 884 H 822 Z" fill="var(--c-water)"/>
      <path d="M870 754 H 930 L 944 770 H 856 Z" fill="var(--c-light)" opacity=".3"/>
      <g>${poolLines}</g>
      <g>${fountains}</g>
      <g class="water-shimmer" style="--delay:-2s"><path d="M846 860 h28 M884 826 h34 M920 876 h30" stroke="var(--water-shine)" stroke-width="3" stroke-linecap="round" fill="none" opacity=".7"/></g>
      <ellipse id="l-lake-reflection" cx="0" cy="836" rx="56" ry="92" fill="url(#l-glow-reflection)"/>
      <g class="lamp-glow"><ellipse cx="900" cy="830" rx="60" ry="80"/></g>
      <g fill="var(--c-ivoryShade)"><path d="M858 748 h24 v6 h-24 Z M918 748 h24 v6 h-24 Z"/></g>
    </g>
    <g>${petalsGarden}</g>
    ${puddles([[900, 884, 40, 6], [700, 870, 30, 5], [1120, 880, 34, 5]])}
    ${cypressTree(786, 790, 0.64)}
    ${cypressTree(1014, 790, 0.64)}
    ${cypressTree(66, 792, 0.82)}
    ${cypressTree(1534, 792, 0.82)}
    ${blossomTree(300, 788, 0.86)}
    ${blossomTree(1490, 794, 0.8)}
    ${leafTree(180, 790, 0.74)}
    ${leafTree(1608, 800, 0.66)}
    ${lampPost(832, 798, 0.94, { side: 1 })}
    ${lampPost(968, 798, 0.94, { side: -1 })}
    ${person(590, 800, 0.84, "var(--c-accent3)")}
    ${person(626, 804, 0.72, "var(--c-pink)")}
    ${person(420, 806, 0.78, "var(--c-accent)")}
    ${person(1262, 802, 0.8, "var(--c-accent2)")}
    ${person(1310, 806, 0.7, "var(--c-accent3)")}
    ${person(1468, 810, 0.76)}
    ${person(700, 846, 0.9, "var(--c-accent2)")}
    ${person(742, 852, 0.78, "var(--c-pink)")}
    ${person(1088, 846, 0.9, "var(--c-accent)")}
    ${person(1140, 852, 0.76)}
    ${person(560, 872, 0.98, "var(--c-accent3)")}
    ${person(606, 878, 0.84, "var(--c-accent2)")}
    ${person(1290, 876, 0.96, "var(--c-pink)")}
    ${person(1338, 880, 0.82, "var(--c-white)")}
    ${person(880, 890, 1.04)}
    ${person(930, 894, 0.9, "var(--c-accent2)")}
    ${person(790, 898, 0.98, "var(--c-accent)")}
    ${person(1014, 898, 0.94, "var(--c-accent3)")}
    ${person(240, 862, 0.92, "var(--c-pink)")}
    ${person(286, 866, 0.8, "var(--c-accent2)")}
  </g>`;
}
function seoulArt() {
  const random = rng(1394);
  const leafTree = (x, base, s) => {
    const delay = -((x * 0.013) % 4).toFixed(2);
    return `<g transform="translate(${n(x)} ${n(base)}) scale(${n(s)})"><g class="tree-sway" style="--delay:${delay}s"><ellipse cx="2" cy="2" rx="46" ry="8" fill="var(--c-dark)" opacity=".22"/><path d="M-7 0 C-4 -32 -6 -58 -3 -86 L5 -86 C8 -58 6 -32 10 0 Z" fill="var(--trunk)"/><path d="M1 -84 C3 -58 5 -32 8 -2 L5 0 C6 -32 3 -58 1 -84 Z" fill="var(--trunk-dark)" opacity=".5"/><circle cx="-28" cy="-86" r="30" fill="var(--c-leaf2)"/><circle cx="28" cy="-90" r="32" fill="var(--c-leaf)"/><circle cx="0" cy="-118" r="34" fill="var(--c-leaf)"/><circle cx="-6" cy="-92" r="30" fill="var(--c-leaf2)"/><circle cx="14" cy="-122" r="20" fill="var(--c-leaf3)"/><circle cx="-16" cy="-128" r="13" fill="var(--c-leaf3)" opacity=".75"/></g></g>`;
  };
  const pine = (x, base, s) => {
    const delay = -((x * 0.019) % 4).toFixed(2);
    return `<g transform="translate(${n(x)} ${n(base)}) scale(${n(s)})"><g class="tree-sway" style="--delay:${delay}s"><ellipse cx="3" cy="2" rx="40" ry="8" fill="var(--c-dark)" opacity=".22"/><path d="M-5 0 C-3 -30 -6 -62 -2 -96 L4 -96 C7 -62 5 -30 9 0 Z" fill="var(--c-wood)"/><path d="M1 -94 C2 -62 4 -30 7 -2 L4 0 C4 -30 2 -62 1 -94 Z" fill="var(--c-dark)" opacity=".35"/><path d="M-4 -84 C-30 -88 -48 -104 -58 -124 C-36 -120 -16 -108 -2 -104 Z" fill="var(--c-leaf2)"/><path d="M4 -100 C28 -104 48 -118 58 -138 C36 -134 16 -124 2 -120 Z" fill="var(--c-leaf)"/><ellipse cx="-26" cy="-128" rx="34" ry="17" fill="var(--c-leaf2)"/><ellipse cx="24" cy="-142" rx="38" ry="18" fill="var(--c-leaf)"/><ellipse cx="0" cy="-160" rx="40" ry="20" fill="var(--c-leaf)"/><ellipse cx="-12" cy="-168" rx="24" ry="12" fill="var(--c-leaf3)"/><ellipse cx="18" cy="-158" rx="18" ry="9" fill="var(--c-leaf3)" opacity=".7"/></g></g>`;
  };
  const cherryTree = (x, base, s) => {
    const delay = -((x * 0.011) % 3.4).toFixed(2);
    return `<g transform="translate(${n(x)} ${n(base)}) scale(${n(s)})"><g class="tree-sway" style="--delay:${delay}s"><ellipse cx="2" cy="2" rx="44" ry="8" fill="var(--c-dark)" opacity=".2"/><path d="M-8 0 C-4 -28 -12 -50 -20 -68 M6 0 C4 -32 8 -54 18 -74 M-2 -42 C-20 -50 -34 -62 -40 -78 M4 -52 C20 -58 32 -70 38 -84" fill="none" stroke="var(--trunk-dark)" stroke-width="7" stroke-linecap="round"/><circle cx="-32" cy="-92" r="30" fill="var(--c-pink)"/><circle cx="28" cy="-98" r="32" fill="var(--c-pink)"/><circle cx="-4" cy="-120" r="34" fill="var(--c-pink)"/><circle cx="-12" cy="-92" r="26" fill="var(--c-pink2)"/><circle cx="14" cy="-124" r="20" fill="var(--c-cream)" opacity=".6"/><circle cx="30" cy="-90" r="18" fill="var(--c-pink2)"/><circle cx="-26" cy="-116" r="13" fill="var(--c-cream)" opacity=".55"/></g></g>`;
  };
  const office = (x, top, w, h, fill, glass, seed, crown) => {
    let out = `<rect x="${n(x)}" y="${n(top)}" width="${n(w)}" height="${n(h)}" fill="${fill}"/>`;
    out += `<rect x="${n(x + w * 0.8)}" y="${n(top)}" width="${n(w * 0.2)}" height="${n(h)}" fill="var(--c-dark)" opacity=".14"/>`;
    out += `<rect x="${n(x)}" y="${n(top)}" width="${n(w * 0.16)}" height="${n(h)}" fill="var(--c-light)" opacity=".22"/>`;
    if (crown === "step") {
      const sw = w * 0.56;
      out += `<rect x="${n(x + (w - sw) / 2)}" y="${n(top - 12)}" width="${n(sw)}" height="14" fill="${glass}"/>`;
      out += `<rect x="${n(x + (w - sw * 0.56) / 2)}" y="${n(top - 22)}" width="${n(sw * 0.56)}" height="11" fill="${fill}"/>`;
      out += `<path d="M${n(x + w / 2)} ${n(top - 22)} V${n(top - 46)}" stroke="var(--c-steel2)" stroke-width="2.4"/>`;
    } else if (crown === "slant") {
      out += `<path d="M${n(x)} ${n(top + 1)} L${n(x + w)} ${n(top - 16)} V${n(top + 2)} Z" fill="${glass}"/>`;
    } else if (crown === "dome") {
      const r = w * 0.26;
      out += `<rect x="${n(x + w / 2 - r)}" y="${n(top - 8)}" width="${n(r * 2)}" height="10" fill="${fill}"/>`;
      out += `<path d="M${n(x + w / 2 - r)} ${n(top - 7)} C ${n(x + w / 2 - r)} ${n(top - 34)} ${n(x + w / 2 + r)} ${n(top - 34)} ${n(x + w / 2 + r)} ${n(top - 7)} Z" fill="${glass}"/>`;
    } else {
      out += `<rect x="${n(x + 3)}" y="${n(top - 6)}" width="${n(w - 6)}" height="7" fill="${fill}"/>`;
      out += `<rect x="${n(x + w * 0.18)}" y="${n(top - 16)}" width="${n(w * 0.34)}" height="11" fill="var(--c-steel2)"/>`;
      out += `<path d="M${n(x + w * 0.7)} ${n(top - 6)} V${n(top - 34)}" stroke="var(--c-steel2)" stroke-width="2.2"/>`;
    }
    out += `<rect x="${n(x + w * 0.1)}" y="${n(top + 8)}" width="${n(w * 0.8)}" height="${n(h - 18)}" fill="${glass}" opacity=".82"/>`;
    out += `<rect x="${n(x + w * 0.1)}" y="${n(top + 8)}" width="${n(w * 0.8)}" height="${n((h - 18) * 0.34)}" fill="var(--c-light)" opacity=".26"/>`;
    const cols = Math.max(2, Math.floor((w * 0.8) / 11));
    const rows = Math.max(2, Math.floor((h - 18) / 20));
    out += facade(x + w * 0.1, top + 8, w * 0.8, h - 18, { cols, rows, mx: 3, my: 3, gx: 3, gy: 5, lit: 0.48, seed });
    out += `<g class="lights-layer">${facade(x + w * 0.1, top + 8, w * 0.8, h - 18, { cols, rows, mx: 3, my: 3, gx: 3, gy: 5, lit: 0.78, seed: seed + 3 })}</g>`;
    for (let i = 1; i < 4; i += 1) out += `<path d="M${n(x + w * 0.1)} ${n(top + 8 + ((h - 18) * i) / 4)} H${n(x + w * 0.9)}" stroke="var(--c-steel2)" stroke-width="2" opacity=".45"/>`;
    return out;
  };
  const hanbok = (x, base, s, jacket, skirt, flip = 1) => `<g transform="translate(${n(x)} ${n(base)}) scale(${n(s * flip)} ${n(s)})">
      <ellipse cx="0" cy="1" rx="15" ry="4" fill="var(--c-dark)" opacity=".24"/>
      <path d="M-7 -34 C-16 -22 -21 -8 -20 0 H20 C21 -8 16 -22 7 -34 Z" fill="${skirt}"/>
      <path d="M-2 -34 C-8 -22 -11 -8 -11 0 H2 C2 -10 2 -22 0 -34 Z" fill="var(--c-light)" opacity=".22"/>
      <path d="M-9 -42 C-10 -34 -8 -28 -7 -26 C-2 -23 2 -23 7 -26 C8 -28 10 -34 9 -42 C4 -45 -4 -45 -9 -42 Z" fill="${jacket}"/>
      <path d="M-4 -43 L0 -34 L4 -43" fill="none" stroke="var(--c-light)" stroke-width="2.2"/>
      <path d="M4 -34 L15 -24 M-6 -32 L-15 -22" stroke="${jacket}" stroke-width="6.4" stroke-linecap="round"/>
      <circle cx="0" cy="-51" r="8" fill="var(--c-skin)"/>
      <path d="M-9 -53 C-9 -63 9 -63 9 -53 C4 -57 -4 -57 -9 -53 Z" fill="var(--c-dark)"/>
      <circle cx="0" cy="-62" r="4.6" fill="var(--c-dark)"/>
      <path d="M8 -62 H16" stroke="var(--c-accent2)" stroke-width="2.2" stroke-linecap="round"/>
    </g>`;
  const guard = (x, y, s, flip) => `<g transform="translate(${x} ${y}) scale(${flip * s} ${s})">
      <ellipse cx="0" cy="2" rx="16" ry="4.4" fill="var(--c-dark)" opacity=".24"/>
      <path d="M-12 0 C -14 -20 -12 -38 -8 -45 H 8 C 12 -38 14 -20 12 0 Z" fill="var(--c-red)"/>
      <path d="M-8 -24 H 8 L 10 -4 H -10 Z" fill="var(--c-accent2)" opacity=".85"/>
      <path d="M-8 -45 L 8 -45 L 6 -56 H -6 Z" fill="var(--c-teal)"/>
      <circle cx="0" cy="-63" r="7.8" fill="var(--c-skin)"/>
      <path d="M-12 -69 Q 0 -86 12 -69 Z" fill="var(--c-dark)"/>
      <path d="M-11 -66 H12" stroke="var(--c-accent2)" stroke-width="2"/>
      <path d="M10 -42 L 28 -86" stroke="var(--c-wood)" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M24 -88 L 34 -83 L 28 -70 Z" fill="var(--c-steel2)"/>
      <path d="M-10 -30 L 8 -32" stroke="var(--c-accent2)" stroke-width="4.4" stroke-linecap="round"/>
    </g>`;
  const lanternPole = (x, base, dir) => {
    let out = `<g transform="translate(${x} ${base})">`;
    out += `<ellipse cx="0" cy="2" rx="16" ry="4.4" fill="var(--c-dark)" opacity=".24"/>`;
    out += `<rect x="-3.4" y="-196" width="6.8" height="198" fill="var(--c-wood)"/><rect x="-11" y="-6" width="22" height="9" rx="2" fill="var(--c-stone2)"/>`;
    out += `<path d="M0 -190 Q ${dir * 30} -206 ${dir * 66} -190" fill="none" stroke="var(--c-wood)" stroke-width="5" stroke-linecap="round"/>`;
    out += `<path d="M0 -168 Q ${dir * 24} -180 ${dir * 50} -166" fill="none" stroke="var(--c-wood)" stroke-width="3.4" stroke-linecap="round"/>`;
    for (const [dx, dy, r] of [[30, 14, 14], [50, 12, 15], [66, 10, 13]]) {
      const lx = dir * dx;
      const ly = -190 + dy;
      out += `<path d="M${lx} ${-190 + 2} V${ly - r}" stroke="var(--c-wood)" stroke-width="2"/>`;
      out += `<ellipse class="lamp-glow" cx="${lx}" cy="${ly}" rx="${r + 16}" ry="${r + 18}"/>`;
      out += `<ellipse cx="${lx}" cy="${ly}" rx="${r - 2}" ry="${r + 2}" fill="var(--c-red)"/>`;
      out += `<rect x="${lx - r + 2}" y="${ly - r - 6}" width="${r * 2 - 4}" height="5" rx="2" fill="var(--c-accent2)"/>`;
      out += `<rect x="${lx - r + 2}" y="${ly + r}" width="${r * 2 - 4}" height="5" rx="2" fill="var(--c-accent2)"/>`;
      out += `<path d="M${lx} ${ly + r + 5} V${ly + r + 15}" stroke="var(--c-accent2)" stroke-width="2.6" stroke-linecap="round"/>`;
      out += `<path d="M${lx - 5} ${ly - r + 2} V${ly + r - 2}" stroke="var(--c-accent2)" stroke-width="1.6" opacity=".5"/>`;
    }
    out += `</g>`;
    return out;
  };
  let hillsFar = "";
  const snowCaps = `<g id="l-city-snow-far" fill="var(--snow)">
      <path d="M300 420 L332 452 C 320 444 312 458 302 446 C 292 458 284 446 274 452 Z"/>
      <path d="M560 450 L594 482 C 582 474 572 490 560 476 C 548 490 538 474 526 482 Z"/>
      <path d="M840 470 L874 502 C 862 494 852 510 840 496 C 828 510 818 494 806 502 Z"/>
      <path d="M1000 430 L1034 464 C 1022 456 1012 472 1000 458 C 988 472 978 456 966 464 Z"/>
      <path d="M1260 440 L1292 472 C 1280 464 1270 480 1260 466 C 1250 480 1240 464 1228 472 Z"/>
      <path d="M1560 460 L1590 490 C 1580 482 1570 498 1560 484 C 1550 498 1540 482 1530 490 Z"/>
      <path d="M140 470 L162 494 C 154 488 148 500 140 490 C 132 500 126 488 118 494 Z"/>
    </g>`;
  let snowForest = "";
  for (let i = 0; i < 46; i += 1) {
    const fx = 20 + random() * 1560;
    const fy = 520 + random() * 150;
    snowForest += `<path d="M${n(fx)} ${n(fy)} l-6 12 h12 Z" fill="var(--c-mount2)" opacity="${(0.3 + random() * 0.3).toFixed(2)}"/>`;
  }
  let ridgeFacets = "";
  const facets = [[300, 420, 180, 560], [560, 450, 440, 580], [840, 470, 720, 570], [1000, 430, 1120, 580], [1260, 440, 1410, 590], [1560, 460, 1500, 580], [140, 470, 280, 580]];
  for (const [px, py, bx, by] of facets) ridgeFacets += `<path d="M${px} ${py} L${bx} ${by} L${px + 60} ${by} Z" fill="var(--c-mount2)" opacity=".35"/>`;
  let mountainTrees = "";
  for (let i = 0; i < 34; i += 1) {
    const tx = 30 + i * 47 + random() * 16;
    const ty = 588 + random() * 92;
    mountainTrees += `<path d="M${n(tx)} ${n(ty)} l-7 15 h14 Z" fill="${i % 2 === 0 ? "var(--c-leaf2)" : "var(--c-leaf)"}" opacity=".8"/>`;
  }
  let wallBricks = "";
  for (let wx = 388; wx < 700; wx += 34) wallBricks += `<path d="M${wx} 694 V736" stroke="var(--c-stoneDark)" stroke-width="1.6" opacity=".4"/>`;
  for (let wx = 1100; wx < 1412; wx += 34) wallBricks += `<path d="M${wx} 694 V736" stroke="var(--c-stoneDark)" stroke-width="1.6" opacity=".4"/>`;
  let roofTilesLow = "";
  for (let i = 0; i < 20; i += 1) roofTilesLow += `<path d="M${n(712 + i * 19.6)} 564 C ${n(716 + i * 19.4)} 552 ${n(722 + i * 18.6)} 544 ${n(730 + i * 17.4)} 534" fill="none" stroke="var(--c-roof2)" stroke-width="2" opacity=".5"/>`;
  let roofTilesUp = "";
  for (let i = 0; i < 16; i += 1) roofTilesUp += `<path d="M${n(760 + i * 17)} 502 C ${n(764 + i * 16.6)} 492 ${n(770 + i * 15.8)} 484 ${n(778 + i * 14.6)} 470" fill="none" stroke="var(--c-roof2)" stroke-width="2" opacity=".5"/>`;
  let hallTiles = "";
  for (let i = 0; i < 18; i += 1) hallTiles += `<path d="M${n(786 + i * 15.2)} 474 C ${n(790 + i * 14.8)} 460 ${n(796 + i * 14)} 444 ${n(804 + i * 13)} 424" fill="none" stroke="var(--c-roof2)" stroke-width="2" opacity=".48"/>`;
  let courtyardJoints = "";
  for (const yy of [768, 800, 838, 878]) courtyardJoints += `<path d="M-40 ${yy} H1640" stroke="var(--c-stoneDark)" stroke-width="2.2" opacity=".4"/>`;
  for (let i = -1; i < 16; i += 1) {
    courtyardJoints += `<path d="M${n(i * 118 + 20)} 744 L${n(i * 138 - 40)} 900" stroke="var(--c-stoneDark)" stroke-width="2" opacity=".34"/>`;
    courtyardJoints += `<path d="M${n(i * 118 + 78)} 744 L${n(i * 138 + 30)} 900" stroke="var(--c-light)" stroke-width="1.6" opacity=".22"/>`;
  }
  let pondRing = "";
  for (let i = 0; i < 22; i += 1) {
    const a = (i / 22) * Math.PI * 2;
    pondRing += `<ellipse cx="${n(318 + Math.cos(a) * 226)}" cy="${n(842 + Math.sin(a) * 46)}" rx="${n(9 + (i % 3) * 3)}" ry="${n(4 + (i % 2))}" fill="var(--c-stone2)" opacity=".85"/>`;
  }
  let lily = "";
  for (const [lx, ly, r] of [[128, 848, 15], [160, 862, 12], [498, 862, 14], [520, 842, 11], [420, 872, 13], [98, 834, 11], [470, 836, 9]]) lily += `<ellipse cx="${lx}" cy="${ly}" rx="${r}" ry="${n(r * 0.42)}" fill="var(--c-leaf)"/><circle cx="${lx - 4}" cy="${ly - 3}" r="4.4" fill="var(--c-pink)"/><circle cx="${lx + 4}" cy="${ly - 3}" r="3.8" fill="var(--c-light)"/>`;
  let petals = "";
  for (let i = 0; i < 30; i += 1) petals += `<ellipse cx="${n(40 + random() * 1520)}" cy="${n(786 + random() * 100)}" rx="${n(3 + random() * 2.6)}" ry="${n(1.4 + random() * 1.2)}" fill="var(--c-pink)" opacity=".8"/>`;
  let garland = "";
  for (let i = 0; i < 8; i += 1) garland += `<circle cx="${n(640 + i * 34)}" cy="${n(676 + i * 4)}" r="6.4" fill="${i % 2 === 0 ? "var(--c-red)" : "var(--c-accent2)"}"/>`;
  const gate = `<g>
      <ellipse class="lamp-glow" cx="900" cy="600" rx="230" ry="150" opacity=".5"/>
      <rect x="720" y="636" width="360" height="106" fill="var(--c-stone2)"/>
      <rect x="720" y="636" width="360" height="7" fill="var(--c-light)" opacity=".55"/>
      <rect x="720" y="668" width="360" height="3.4" fill="var(--c-stoneDark)" opacity=".5"/>
      <rect x="720" y="702" width="360" height="3.4" fill="var(--c-stoneDark)" opacity=".5"/>
      <rect x="1040" y="636" width="40" height="106" fill="var(--c-dark)" opacity=".14"/>
      <path d="M736 640 V742 M776 640 V742 M820 640 V742 M980 640 V742 M1024 640 V742 M1064 640 V742" stroke="var(--c-stoneDark)" stroke-width="2" opacity=".32"/>
      <g fill="var(--c-arch)"><path d="M766 742 V708 A 21 21 0 0 1 808 708 V742 Z"/><path d="M866 742 V694 A 34 34 0 0 1 934 694 V742 Z"/><path d="M992 742 V708 A 21 21 0 0 1 1034 708 V742 Z"/></g>
      <g class="lights-layer" fill="var(--window-glow)"><path d="M772 742 V712 A 15 15 0 0 1 802 712 V742 Z" opacity=".55"/><path d="M874 742 V700 A 26 26 0 0 1 926 700 V742 Z" opacity=".55"/><path d="M998 742 V712 A 15 15 0 0 1 1028 712 V742 Z" opacity=".55"/></g>
      <path d="M858 640 H942 V664 H858 Z" fill="var(--c-light)" opacity=".5"/><rect x="872" y="646" width="56" height="12" rx="2" fill="var(--c-roof2)" opacity=".6"/>
      <path d="M712 638 v-12 h12 v12 h12 v-12 h12 v12 h12 v-12 h12 v12 h12 v-12 h12 v12 h12 v-12 h12 v12 h12 v-12 h12 v12 h12 v-12 h12 v12 h12 v-12 h12 v12 h12 v-12 h12 v12 h12 v-12 h12 v12 h12 v-12 h12 v12 h12 v-12 h12 v12 h12 v-12 h12 v12 h12 v-12 h12 v12 h12 v-12 h12 v12 h12 v-12 h12 v12 h12 v-12 h12 v12 h12 v-12 h12 v12 h12 v-12 h12 v12 h12 v-12 h12 v12 h12 v-12 h12 v12 h12 Z" fill="var(--c-stone2)"/>
      <rect x="748" y="580" width="304" height="58" fill="var(--c-red2)"/>
      <rect x="748" y="580" width="16" height="58" fill="var(--c-light)" opacity=".14"/>
      <rect x="752" y="574" width="296" height="16" fill="var(--c-teal)"/>
      <g fill="var(--c-accent2)"><circle cx="770" cy="582" r="3.4"/><circle cx="798" cy="582" r="3.4"/><circle cx="826" cy="582" r="3.4"/><circle cx="854" cy="582" r="3.4"/><circle cx="882" cy="582" r="3.4"/><circle cx="910" cy="582" r="3.4"/><circle cx="938" cy="582" r="3.4"/><circle cx="966" cy="582" r="3.4"/><circle cx="994" cy="582" r="3.4"/><circle cx="1022" cy="582" r="3.4"/></g>
      <g fill="var(--c-red)"><rect x="756" y="590" width="12" height="48"/><rect x="796" y="590" width="12" height="48"/><rect x="836" y="590" width="12" height="48"/><rect x="876" y="590" width="12" height="48"/><rect x="912" y="590" width="12" height="48"/><rect x="952" y="590" width="12" height="48"/><rect x="992" y="590" width="12" height="48"/><rect x="1032" y="590" width="12" height="48"/></g>
      <g class="win-glass"><path d="M816 632 V606 Q 826 594 836 606 V632 Z M860 632 V602 H880 V632 Z M920 632 V602 H940 V632 Z M964 632 V606 Q 974 594 984 606 V632 Z"/></g>
      <g class="win-lit"><path d="M816 632 V606 Q 826 594 836 606 V632 Z M860 632 V602 H880 V632 Z M920 632 V602 H940 V632 Z M964 632 V606 Q 974 594 984 606 V632 Z"/></g>
      <rect x="704" y="566" width="8" height="10" fill="var(--c-wood)"/><rect x="1088" y="566" width="8" height="10" fill="var(--c-wood)"/>
      <path d="M690 568 C 722 562 744 552 760 536 H 1040 C 1056 552 1078 562 1110 568 C 1084 580 1060 572 1040 580 H 760 C 740 572 716 580 690 568 Z" fill="var(--c-roof)"/>
      <g>${roofTilesLow}</g>
      <rect x="760" y="530" width="280" height="12" rx="2" fill="var(--c-roof2)"/>
      <rect x="760" y="530" width="280" height="4" rx="2" fill="var(--c-light)" opacity=".3"/>
      <path d="M758 530 q -14 -8 -6 -20 q 4 10 14 12 Z M1042 530 q 14 -8 6 -20 q -4 10 -14 12 Z" fill="var(--c-roof2)"/>
      <path d="M690 568 C 722 562 744 552 760 536 M1110 568 C 1078 562 1056 552 1040 536" fill="none" stroke="var(--c-light)" stroke-width="2.6" opacity=".35"/>
      <rect x="788" y="502" width="224" height="30" fill="var(--c-red2)"/>
      <rect x="790" y="498" width="220" height="10" fill="var(--c-teal)"/>
      <g fill="var(--c-red)"><rect x="796" y="506" width="12" height="26"/><rect x="840" y="506" width="12" height="26"/><rect x="884" y="506" width="12" height="26"/><rect x="928" y="506" width="12" height="26"/><rect x="972" y="506" width="12" height="26"/><rect x="1012" y="506" width="12" height="26"/></g>
      <g class="win-glass"><rect x="812" y="510" width="24" height="18"/><rect x="856" y="510" width="24" height="18"/><rect x="900" y="510" width="24" height="18"/><rect x="944" y="510" width="24" height="18"/><rect x="986" y="510" width="22" height="18"/></g>
      <g class="win-lit"><rect x="812" y="510" width="24" height="18"/><rect x="856" y="510" width="24" height="18"/><rect x="900" y="510" width="24" height="18"/><rect x="944" y="510" width="24" height="18"/><rect x="986" y="510" width="22" height="18"/></g>
      <path d="M742 504 C 774 498 792 488 806 470 H 994 C 1008 488 1026 498 1058 504 C 1034 516 1010 508 992 516 H 808 C 790 508 766 516 742 504 Z" fill="var(--c-roof)"/>
      <g>${roofTilesUp}</g>
      <rect x="806" y="462" width="188" height="12" rx="2" fill="var(--c-roof2)"/>
      <rect x="806" y="462" width="188" height="4" rx="2" fill="var(--c-light)" opacity=".3"/>
      <path d="M804 462 q -12 -8 -4 -18 q 4 9 12 10 Z M996 462 q 12 -8 4 -18 q -4 9 -12 10 Z" fill="var(--c-roof2)"/>
      <path d="M742 504 C 774 498 792 488 806 470 M1058 504 C 1026 498 1008 488 994 470" fill="none" stroke="var(--c-light)" stroke-width="2.4" opacity=".35"/>
      <path d="M900 462 V446" stroke="var(--c-accent2)" stroke-width="3"/><circle cx="900" cy="456" r="4.6" fill="var(--c-accent2)"/>
      <g class="lights-layer" fill="var(--window-glow)"><circle cx="752" cy="576" r="3.6"/><circle cx="810" cy="576" r="3.6"/><circle cx="868" cy="576" r="3.6"/><circle cx="932" cy="576" r="3.6"/><circle cx="990" cy="576" r="3.6"/><circle cx="1048" cy="576" r="3.6"/></g>
      
    </g>`;
  const hall = `<g>
      <rect x="790" y="556" width="220" height="92" fill="var(--c-stone)"/>
      <rect x="790" y="556" width="220" height="7" fill="var(--c-light)" opacity=".6"/>
      <rect x="790" y="586" width="220" height="3" fill="var(--c-stoneDark)" opacity=".5"/>
      <g fill="var(--c-stone2)"><rect x="794" y="548" width="8" height="18"/><rect x="840" y="548" width="8" height="18"/><rect x="888" y="548" width="8" height="18"/><rect x="908" y="548" width="8" height="18"/><rect x="952" y="548" width="8" height="18"/><rect x="998" y="548" width="8" height="18"/></g>
      <rect x="816" y="480" width="168" height="76" fill="var(--c-red2)"/>
      <rect x="818" y="474" width="164" height="12" fill="var(--c-teal)"/>
      <g fill="var(--c-red)"><rect x="816" y="486" width="10" height="70"/><rect x="850" y="486" width="10" height="70"/><rect x="886" y="486" width="10" height="70"/><rect x="904" y="486" width="10" height="70"/><rect x="940" y="486" width="10" height="70"/><rect x="974" y="486" width="10" height="70"/></g>
      <g class="win-glass"><rect x="830" y="500" width="18" height="38"/><rect x="862" y="500" width="22" height="38"/><rect x="898" y="500" width="22" height="38"/><rect x="926" y="500" width="22" height="38"/><rect x="952" y="500" width="18" height="38"/></g>
      <g class="win-lit"><rect x="830" y="500" width="18" height="38"/><rect x="862" y="500" width="22" height="38"/><rect x="898" y="500" width="22" height="38"/><rect x="926" y="500" width="22" height="38"/><rect x="952" y="500" width="18" height="38"/></g>
      <path d="M766 474 C 800 464 816 450 832 420 H 968 C 984 450 1000 464 1034 474 C 1010 486 988 478 970 486 H 830 C 812 478 790 486 766 474 Z" fill="var(--c-roof)"/>
      <g>${hallTiles}</g>
      <rect x="832" y="414" width="136" height="11" rx="2" fill="var(--c-roof2)"/>
      <path d="M830 414 q -12 -8 -4 -18 q 4 8 12 10 Z M970 414 q 12 -8 4 -18 q -4 8 -12 10 Z" fill="var(--c-roof2)"/>
      <path d="M766 474 C 800 464 816 450 832 420 M1034 474 C 1000 464 984 450 968 420" fill="none" stroke="var(--c-light)" stroke-width="2.4" opacity=".32"/>
      
    </g>`;
  const walls = `<g>
      <rect x="384" y="684" width="338" height="58" fill="var(--c-wall)"/>
      <rect x="384" y="684" width="338" height="6" fill="var(--c-light)" opacity=".45"/>
      <rect x="384" y="716" width="338" height="3" fill="var(--c-stoneDark)" opacity=".35"/>
      <path d="M378 686 Q 470 678 562 684 Q 640 678 724 686 L724 676 Q 470 668 378 676 Z" fill="var(--c-roof)"/>
      <path d="M378 686 Q 470 678 562 684 Q 640 678 724 686" fill="none" stroke="var(--c-roof2)" stroke-width="4"/>
      <rect x="1090" y="684" width="328" height="58" fill="var(--c-wall)"/>
      <rect x="1090" y="684" width="328" height="6" fill="var(--c-light)" opacity=".45"/>
      <rect x="1090" y="716" width="328" height="3" fill="var(--c-stoneDark)" opacity=".35"/>
      <path d="M1084 686 Q 1200 678 1300 684 Q 1370 678 1422 686 L1422 676 Q 1200 668 1084 676 Z" fill="var(--c-roof)"/>
      <g>${wallBricks}</g>
      <path d="M378 678 Q 470 670 562 676 Q 640 670 724 678 M1084 678 Q 1200 670 1300 676 Q 1370 670 1422 678" fill="none" stroke="var(--c-light)" stroke-width="2.6" opacity=".35"/>
      
    </g>`;
  const namsan = `<g>
      ${hill([[1150, 744], [1210, 658], [1280, 586], [1340, 566], [1400, 612], [1462, 680], [1524, 744]], 744, "var(--c-hill)")}
      ${hill([[1220, 744], [1270, 676], [1320, 632], [1372, 664], [1430, 712], [1470, 744]], 744, "var(--c-mount2)", { opacity: 0.55 })}
      <g fill="var(--c-leaf2)" opacity=".8"><path d="M1210 690 l-6 12 h12 Z M1240 664 l-6 12 h12 Z M1274 634 l-7 13 h14 Z M1310 610 l-6 12 h12 Z M1352 604 l-7 13 h14 Z M1392 628 l-6 12 h12 Z M1424 664 l-6 12 h12 Z M1200 722 l-6 12 h12 Z M1458 706 l-6 12 h12 Z"/></g>
      <ellipse class="lamp-glow" cx="1318" cy="430" rx="70" ry="84" opacity=".5"/>
      <rect x="1298" y="520" width="40" height="46" fill="var(--c-stone2)"/>
      <path d="M1308 566 V542 Q 1318 528 1328 542 V566 Z" fill="var(--c-arch)"/>
      <path d="M1312 560 L1317 476 H1325 L1330 560 Z" fill="var(--c-steel)"/>
      <path d="M1312 560 L1317 476 H1319 L1316 560 Z" fill="var(--c-light)" opacity=".45"/>
      <path d="M1314 540 H1328 M1315 512 H1327 M1316 492 H1326" stroke="var(--c-steel2)" stroke-width="2.4"/>
      <rect x="1290" y="438" width="62" height="30" rx="7" fill="var(--c-stone)"/>
      <rect x="1290" y="438" width="62" height="6" rx="3" fill="var(--c-light)" opacity=".5"/>
      <g class="win-glass"><rect x="1296" y="447" width="10" height="12" rx="2"/><rect x="1311" y="447" width="10" height="12" rx="2"/><rect x="1326" y="447" width="10" height="12" rx="2"/><rect x="1341" y="447" width="6" height="12" rx="2"/></g>
      <g class="win-lit"><rect x="1296" y="447" width="10" height="12" rx="2"/><rect x="1311" y="447" width="10" height="12" rx="2"/><rect x="1326" y="447" width="10" height="12" rx="2"/><rect x="1341" y="447" width="6" height="12" rx="2"/></g>
      <rect x="1296" y="420" width="50" height="20" rx="6" fill="var(--c-steel)"/>
      <rect x="1296" y="420" width="50" height="5" rx="2.5" fill="var(--c-light)" opacity=".5"/>
      <g class="win-lit"><rect x="1302" y="427" width="8" height="8" rx="1.5"/><rect x="1320" y="427" width="8" height="8" rx="1.5"/><rect x="1336" y="427" width="6" height="8" rx="1.5"/></g>
      <path d="M1316 420 L1318 398 H1324 L1326 420 Z" fill="var(--c-steel2)"/>
      <rect x="1319" y="318" width="4.6" height="82" fill="var(--c-steel2)"/>
      <path d="M1315 372 H1328 M1316 352 H1327 M1317 334 H1326" stroke="var(--c-steel)" stroke-width="2.4"/>
      <circle class="lamp" cx="1321" cy="316" r="4.4"/>
      <rect x="1302" y="514" width="32" height="8" rx="2" fill="var(--c-red)" opacity=".7"/>
    </g>`;
  let courtyardBase = `<rect x="-40" y="742" width="1680" height="158" fill="var(--c-ground)"/><rect x="-40" y="742" width="1680" height="8" fill="var(--c-stone2)"/><rect x="-40" y="742" width="1680" height="3" fill="var(--c-light)" opacity=".55"/>`;
  let ceilingLights = "";
  for (const [lx, ly] of [[770, 724], [880, 716], [1010, 724], [512, 744], [1500, 744]]) ceilingLights += `<circle class="lamp" cx="${lx}" cy="${ly}" r="4"/>`;
  return `
  <g id="l-city-back">
    ${ridge([[-40, 590], [140, 470], [300, 420], [440, 500], [560, 450], [700, 540], [840, 470], [1000, 430], [1120, 500], [1260, 440], [1420, 500], [1560, 460], [1640, 480]], 800, "var(--c-mount)")}
    <g>${ridgeFacets}</g>
    <g>${snowForest}</g>
    ${hill([[-40, 660], [240, 624], [500, 644], [760, 612], [1000, 640], [1240, 600], [1420, 632], [1640, 630]], 800, "var(--c-mount2)", { opacity: 0.82 })}
    <g>${mountainTrees}</g>
    ${snowCaps}
  </g>
  <g id="l-city-far">
    ${office(36, 640, 62, 102, "var(--c-mid)", "var(--c-glass)", 1101, "flat")}
    ${office(104, 588, 70, 154, "var(--c-mid2)", "var(--c-glass2)", 1102, "step")}
    ${office(180, 628, 56, 114, "var(--c-stone)", "var(--c-glass)", 1103, "slant")}
    ${office(242, 600, 64, 142, "var(--c-steel)", "var(--c-glass2)", 1104, "dome")}
    ${office(312, 646, 60, 96, "var(--c-mid)", "var(--c-glass)", 1105, "flat")}
    ${hall}
    ${walls}
    ${gate}
    ${namsan}
    ${office(1470, 606, 58, 136, "var(--c-mid2)", "var(--c-glass)", 1106, "step")}
    ${office(1534, 640, 70, 102, "var(--c-mid)", "var(--c-glass2)", 1107, "flat")}
  </g>
  <g id="l-city-mid">
    ${cherryTree(462, 748, 0.62)}
    ${cherryTree(610, 746, 0.48)}
    ${leafTree(416, 748, 0.54)}
    ${cherryTree(1120, 748, 0.52)}
    ${leafTree(1470, 748, 0.56)}
    ${lampPost(690, 748, 0.86, { side: 1 })}
    ${lampPost(1112, 748, 0.86, { side: -1 })}
  </g>
  <g id="l-city-near">
    ${guard(786, 772, 1.08, 1)}
    ${guard(1002, 772, 1.08, -1)}
    ${hanbok(840, 778, 0.92, "var(--c-pink)", "var(--c-red)", 1)}
    ${hanbok(904, 780, 0.84, "var(--c-cream)", "var(--c-teal)", -1)}
    ${hanbok(962, 776, 0.78, "var(--c-blue)", "var(--c-light)", 1)}
    ${person(730, 778, 0.76)}
    ${person(1074, 778, 0.7, "var(--c-teal)")}
  </g>
  <g id="l-city-front">
    ${courtyardBase}
    <g>${courtyardJoints}</g>
    <path d="M856 742 H944 L1016 900 H784 Z" fill="var(--c-light)" opacity=".5"/>
    <path d="M856 742 L784 900 M944 742 L1016 900" stroke="var(--c-stone2)" stroke-width="5" opacity=".75"/>
    <path d="M872 742 L816 900 M928 742 L984 900" stroke="var(--c-stone2)" stroke-width="2.4" opacity=".5"/>
    <g>
      <path d="M80 826 C 100 796 250 786 380 792 C 500 798 560 816 556 846 C 548 876 430 892 290 890 C 160 888 70 862 80 826 Z" fill="var(--c-water2)" opacity=".7"/>
      <path d="M96 826 C 114 802 252 794 378 800 C 486 806 542 822 540 846 C 532 870 426 884 292 882 C 172 880 88 858 96 826 Z" fill="var(--c-water)"/>
      <path d="M96 826 C 114 802 252 794 378 800 C 486 806 542 822 540 846" fill="none" stroke="var(--c-light)" stroke-width="3" opacity=".4"/>
      <g>${pondRing}</g>
      <g stroke="var(--c-light)" stroke-linecap="round" opacity=".35"><path d="M130 838 h44 M400 862 h52 M470 836 h38 M200 872 h40" stroke-width="3"/></g>
      <g>${lily}</g>
      <g class="water-shimmer" style="--delay:-2.4s"><path d="M214 856 h58 M340 832 h46" stroke="var(--water-shine)" stroke-width="3" stroke-linecap="round" fill="none" opacity=".7"/></g>
      <ellipse id="l-lake-reflection" cx="0" cy="842" rx="54" ry="42" fill="url(#l-glow-reflection)"/>
      <g>
        <ellipse class="lamp-glow" cx="330" cy="720" rx="160" ry="96" opacity=".5"/>
        <g fill="var(--c-stone2)"><rect x="204" y="772" width="15" height="62"/><rect x="244" y="772" width="15" height="62"/><rect x="290" y="772" width="15" height="62"/><rect x="356" y="772" width="15" height="62"/><rect x="402" y="772" width="15" height="62"/><rect x="442" y="772" width="15" height="62"/></g>
        <g fill="var(--c-light)" opacity=".35"><rect x="204" y="772" width="5" height="62"/><rect x="244" y="772" width="5" height="62"/><rect x="290" y="772" width="5" height="62"/><rect x="356" y="772" width="5" height="62"/><rect x="402" y="772" width="5" height="62"/><rect x="442" y="772" width="5" height="62"/></g>
        <rect x="188" y="758" width="288" height="16" fill="var(--c-stone2)"/>
        <rect x="188" y="758" width="288" height="5" fill="var(--c-light)" opacity=".6"/>
        <rect x="204" y="708" width="256" height="52" fill="var(--c-wood2)"/>
        <g fill="var(--c-red)"><rect x="196" y="700" width="12" height="60"/><rect x="240" y="700" width="12" height="60"/><rect x="288" y="700" width="12" height="60"/><rect x="364" y="700" width="12" height="60"/><rect x="412" y="700" width="12" height="60"/><rect x="456" y="700" width="12" height="60"/></g>
        <g fill="var(--c-teal)"><rect x="204" y="702" width="256" height="9"/></g>
        <g class="win-glass"><rect x="216" y="720" width="20" height="30"/><rect x="256" y="720" width="28" height="30"/><rect x="304" y="720" width="56" height="30"/><rect x="380" y="720" width="28" height="30"/><rect x="418" y="720" width="34" height="30"/></g>
        <g class="win-lit"><rect x="216" y="720" width="20" height="30"/><rect x="256" y="720" width="28" height="30"/><rect x="304" y="720" width="56" height="30"/><rect x="380" y="720" width="28" height="30"/><rect x="418" y="720" width="34" height="30"/></g>
        <path d="M196 760 V746 M238 760 V746 M276 760 V746 M321 760 V746 M364 760 V746 M408 760 V746 M444 760 V746 M462 760 V746" stroke="var(--c-red)" stroke-width="5"/>
        <path d="M194 747 H464" stroke="var(--c-red2)" stroke-width="4.4"/>
        <path d="M172 708 C 206 700 222 690 236 674 H 428 C 442 690 458 700 492 708 C 464 720 440 712 422 720 H 242 C 224 712 200 720 172 708 Z" fill="var(--c-roof)"/>
        <g stroke="var(--c-roof2)" stroke-width="2" opacity=".45"><path d="M214 704 L238 678 M246 702 L254 678 M278 702 L270 678 M310 702 L286 678 M342 702 L304 678 M374 702 L322 678 M406 702 L344 678 M438 702 L378 678 M462 706 L410 678"/></g>
        <rect x="236" y="670" width="192" height="10" rx="2" fill="var(--c-roof2)"/>
        <path d="M234 670 q -12 -8 -4 -18 q 4 8 12 10 Z M430 670 q 12 -8 4 -18 q -4 8 -12 10 Z" fill="var(--c-roof2)"/>
        <path d="M172 708 C 206 700 222 690 236 674 M492 708 C 458 700 442 690 428 674" fill="none" stroke="var(--c-light)" stroke-width="2.4" opacity=".35"/>
        <g class="lights-layer" fill="var(--window-glow)"><circle cx="214" cy="706" r="3.4"/><circle cx="262" cy="706" r="3.4"/><circle cx="330" cy="704" r="3.4"/><circle cx="398" cy="706" r="3.4"/><circle cx="452" cy="706" r="3.4"/></g>
        
      </g>
    </g>
    <g>
      <ellipse class="lamp-glow" cx="1356" cy="696" rx="130" ry="80" opacity=".5"/>
      <rect x="1260" y="692" width="196" height="50" fill="var(--c-cream)"/>
      <rect x="1260" y="692" width="196" height="6" fill="var(--c-light)" opacity=".55"/>
      <rect x="1260" y="728" width="196" height="14" fill="var(--c-wood)"/>
      <g fill="var(--c-wood2)"><rect x="1262" y="690" width="12" height="52"/><rect x="1306" y="690" width="12" height="52"/><rect x="1352" y="690" width="12" height="52"/><rect x="1398" y="690" width="12" height="52"/><rect x="1442" y="690" width="12" height="52"/></g>
      <g class="win-glass"><rect x="1280" y="704" width="22" height="26"/><rect x="1322" y="704" width="26" height="26"/><rect x="1368" y="704" width="26" height="26"/><rect x="1414" y="704" width="24" height="26"/></g>
      <g class="win-lit"><rect x="1280" y="704" width="22" height="26"/><rect x="1322" y="704" width="26" height="26"/><rect x="1368" y="704" width="26" height="26"/><rect x="1414" y="704" width="24" height="26"/></g>
      <path d="M1281 704 h20 v24 h-20 Z M1323 704 h24 v24 h-24 Z M1369 704 h24 v24 h-24 Z M1415 704 h22 v24 h-22 Z" fill="none" stroke="var(--c-wood)" stroke-width="2.2" opacity=".7"/>
      <path d="M1238 692 C 1272 684 1288 674 1302 654 H 1414 C 1428 674 1444 684 1478 692 C 1452 704 1430 696 1412 704 H 1304 C 1286 696 1262 704 1238 692 Z" fill="var(--c-roof)"/>
      <g stroke="var(--c-roof2)" stroke-width="2" opacity=".45"><path d="M1274 688 L1304 658 M1298 686 L1316 658 M1322 686 L1330 658 M1346 686 L1344 658 M1370 686 L1358 658 M1394 686 L1372 658 M1418 688 L1388 658 M1442 690 L1404 658"/></g>
      <rect x="1302" y="650" width="112" height="10" rx="2" fill="var(--c-roof2)"/>
      <path d="M1300 650 q -12 -8 -4 -18 q 4 8 12 10 Z M1416 650 q 12 -8 4 -18 q -4 8 -12 10 Z" fill="var(--c-roof2)"/>
      <path d="M1238 692 C 1272 684 1288 674 1302 654 M1478 692 C 1444 684 1428 674 1414 654" fill="none" stroke="var(--c-light)" stroke-width="2.4" opacity=".35"/>
      <rect x="1268" y="742" width="180" height="8" fill="var(--c-stone2)"/>
      
    </g>
    ${puddles([[600, 862, 40, 6], [700, 846, 30, 5], [1080, 848, 42, 6], [1260, 868, 36, 5], [960, 884, 52, 7]])}
    <g>${petals}</g>
    ${lanternPole(566, 824, 1)}
    ${lanternPole(1236, 824, -1)}
    <g class="lamp-glow"><ellipse cx="640" cy="676" rx="80" ry="30"/></g>
    ${leafTree(40, 800, 0.74)}
    ${pine(642, 800, 0.94)}
    ${cherryTree(150, 786, 0.72)}
    ${pine(1170, 792, 0.62)}
    ${cherryTree(1536, 792, 0.8)}
    ${leafTree(1592, 806, 0.62)}
    ${hanbok(704, 856, 1.02, "var(--c-red)", "var(--c-accent2)", 1)}
    ${hanbok(762, 862, 0.94, "var(--c-teal)", "var(--c-pink)", -1)}
    ${hanbok(1064, 852, 0.98, "var(--c-cream)", "var(--c-blue)", 1)}
    ${hanbok(1128, 858, 0.9, "var(--c-accent2)", "var(--c-red)", -1)}
    ${hanbok(1336, 850, 0.94, "var(--c-pink)", "var(--c-cream)", 1)}
    ${person(824, 848, 0.94)}
    ${person(868, 852, 0.8, "var(--c-blue)")}
    ${person(986, 854, 0.9, "var(--c-accent2)")}
    ${person(1028, 848, 0.76)}
    ${person(1440, 848, 0.86, "var(--c-teal)")}
    ${person(1478, 852, 0.72, "var(--c-pink)")}
    ${person(560, 870, 0.9)}
    ${person(600, 874, 0.76, "var(--c-red)")}
    ${person(1264, 882, 1)}
    ${person(1308, 886, 0.86, "var(--c-blue)")}
    ${person(846, 894, 1.08, "var(--c-teal)")}
    ${person(902, 890, 0.96, "var(--c-accent2)")}
    <g class="lamp-glow"><ellipse cx="704" cy="800" rx="52" ry="26"/><ellipse cx="1064" cy="800" rx="52" ry="26"/></g>
    <g id="l-city-snow">
      <path d="M744 502 C 774 496 792 486 806 470 H 994 C 1008 486 1026 496 1056 502" fill="none" stroke="var(--snow)" stroke-width="7.4" stroke-linecap="round"/>
      <path d="M810 466 H 990" fill="none" stroke="var(--snow)" stroke-width="6.4" stroke-linecap="round"/>
      <path d="M692 566 C 724 560 746 550 762 535 H 1038 C 1054 550 1076 560 1108 566" fill="none" stroke="var(--snow)" stroke-width="7" stroke-linecap="round"/>
      <path d="M764 534 H 1036" fill="none" stroke="var(--snow)" stroke-width="5.6" stroke-linecap="round"/>
      <path d="M766 472 C 800 462 816 448 832 420 H 968 C 984 448 1000 462 1034 472" fill="none" stroke="var(--snow)" stroke-width="7" stroke-linecap="round"/>
      <path d="M836 418 H 964" fill="none" stroke="var(--snow)" stroke-width="6" stroke-linecap="round"/>
      <path d="M380 676 Q 470 668 562 674 Q 640 668 722 676 M1086 676 Q 1200 668 1300 674 Q 1370 668 1420 676" fill="none" stroke="var(--snow)" stroke-width="6" stroke-linecap="round"/>
      <path d="M174 706 C 206 698 222 688 236 672 H 428 C 442 688 458 698 490 706" fill="none" stroke="var(--snow)" stroke-width="6.6" stroke-linecap="round"/>
      <path d="M240 668 H 424" fill="none" stroke="var(--snow)" stroke-width="5.6" stroke-linecap="round"/>
      <path d="M1240 690 C 1272 682 1288 672 1302 652 H 1414 C 1428 672 1444 682 1476 690" fill="none" stroke="var(--snow)" stroke-width="6.4" stroke-linecap="round"/>
      <path d="M1306 648 H 1412" fill="none" stroke="var(--snow)" stroke-width="5.4" stroke-linecap="round"/>
    </g>
    <g id="l-foreground-snow-accum">
      <path d="M-40 900 V884 Q 140 876 320 886 Q 520 896 720 884 Q 920 874 1120 886 Q 1340 896 1500 884 Q 1580 878 1640 884 V900 Z" fill="var(--snow)" opacity=".92"/>
      <ellipse cx="642" cy="802" rx="52" ry="11" fill="var(--snow)" opacity=".85"/>
      <ellipse cx="1538" cy="794" rx="46" ry="10" fill="var(--snow)" opacity=".85"/>
    </g>
  </g>`;
}
function hanoiArt() {
  const random = rng(1010);
  const leafTree = (x, base, s) => {
    const delay = -((x * 0.013) % 4).toFixed(2);
    return `<g transform="translate(${n(x)} ${n(base)}) scale(${n(s)})"><g class="tree-sway" style="--delay:${delay}s"><ellipse cx="2" cy="2" rx="46" ry="8" fill="var(--c-dark)" opacity=".22"/><path d="M-7 0 C-4 -32 -6 -58 -3 -86 L5 -86 C8 -58 6 -32 10 0 Z" fill="var(--trunk)"/><path d="M1 -84 C3 -58 5 -32 8 -2 L5 0 C6 -32 3 -58 1 -84 Z" fill="var(--trunk-dark)" opacity=".5"/><circle cx="-28" cy="-86" r="30" fill="var(--c-leaf2)"/><circle cx="28" cy="-90" r="32" fill="var(--c-leaf)"/><circle cx="0" cy="-118" r="34" fill="var(--c-leaf)"/><circle cx="-6" cy="-92" r="30" fill="var(--c-leaf2)"/><circle cx="14" cy="-122" r="20" fill="var(--c-leaf3)"/><circle cx="-16" cy="-128" r="13" fill="var(--c-leaf3)" opacity=".75"/></g></g>`;
  };
  const tower = (x, base, w, h, fill, glassFill, seed, crown) => {
    const top = base - h;
    let out = `<rect x="${n(x)}" y="${n(top)}" width="${n(w)}" height="${n(h)}" fill="${fill}"/>`;
    out += `<rect x="${n(x + w * 0.82)}" y="${n(top)}" width="${n(w * 0.18)}" height="${n(h)}" fill="var(--c-dark)" opacity=".15"/>`;
    out += `<rect x="${n(x)}" y="${n(top)}" width="${n(w * 0.14)}" height="${n(h)}" fill="var(--c-light)" opacity=".24"/>`;
    out += `<rect x="${n(x + 2)}" y="${n(top - 5)}" width="${n(w - 4)}" height="7" fill="${fill}"/>`;
    if (crown === "step") {
      out += `<rect x="${n(x + w * 0.2)}" y="${n(top - 15)}" width="${n(w * 0.6)}" height="17" fill="${fill}"/>`;
      out += `<rect x="${n(x + w * 0.34)}" y="${n(top - 29)}" width="${n(w * 0.32)}" height="15" fill="${glassFill}"/>`;
    } else if (crown === "spire") {
      out += `<path d="M${n(x + w * 0.24)} ${n(top - 5)} V${n(top - 46)}" stroke="var(--c-steel2)" stroke-width="2.6"/>`;
      out += `<path d="M${n(x + w * 0.24 - 8)} ${n(top - 30)} H${n(x + w * 0.24 + 8)}" stroke="var(--c-steel2)" stroke-width="2"/>`;
      out += `<circle class="lamp" cx="${n(x + w * 0.24)}" cy="${n(top - 48)}" r="3"/>`;
    } else if (crown === "slant") {
      out += `<path d="M${n(x)} ${n(top + 1)} L${n(x + w)} ${n(top - 18)} V${n(top + 2)} Z" fill="${glassFill}"/>`;
    } else {
      out += `<rect x="${n(x + w * 0.56)}" y="${n(top - 24)}" width="${n(w * 0.26)}" height="19" rx="2" fill="var(--c-mid2)"/>`;
      out += `<rect x="${n(x + w * 0.58)}" y="${n(top - 28)}" width="${n(w * 0.22)}" height="5" fill="var(--c-dark)" opacity=".45"/>`;
    }
    const gx = x + w * 0.1;
    const gw = w * 0.8;
    const gy = top + 11;
    const gh = h - 22;
    out += `<rect x="${n(gx)}" y="${n(gy)}" width="${n(gw)}" height="${n(gh)}" fill="${glassFill}" opacity=".75"/>`;
    out += `<rect x="${n(gx)}" y="${n(gy)}" width="${n(gw)}" height="${n(gh * 0.34)}" fill="var(--c-light)" opacity=".22"/>`;
    const cols = Math.max(2, Math.floor(gw / 11));
    const rows = Math.max(2, Math.floor(gh / 18));
    out += facade(gx, gy, gw, gh, { cols, rows, mx: 3, my: 3, gx: 3, gy: 4, lit: 0.44, seed });
    out += `<g class="lights-layer">${facade(gx, gy, gw, gh, { cols, rows, mx: 3, my: 3, gx: 3, gy: 4, lit: 0.76, seed: seed + 4 })}</g>`;
    for (let i = 1; i < 4; i += 1) out += `<path d="M${n(gx)} ${n(gy + (gh * i) / 4)} H${n(gx + gw)}" stroke="var(--c-steel2)" stroke-width="1.8" opacity=".35"/>`;
    return out;
  };
  const tubeHouse = (x, base, w, h, fill, seed, accentFill) => {
    const top = base - h;
    let out = `<rect x="${n(x)}" y="${n(top)}" width="${n(w)}" height="${n(h)}" fill="${fill}"/>`;
    out += `<rect x="${n(x)}" y="${n(top)}" width="${n(w * 0.18)}" height="${n(h)}" fill="var(--c-light)" opacity=".22"/>`;
    out += `<rect x="${n(x + w * 0.84)}" y="${n(top)}" width="${n(w * 0.16)}" height="${n(h)}" fill="var(--c-dark)" opacity=".14"/>`;
    out += `<rect x="${n(x - 3)}" y="${n(top + 2)}" width="${n(w + 6)}" height="7" rx="2" fill="var(--c-roof)"/>`;
    out += `<rect x="${n(x - 3)}" y="${n(top + 2)}" width="${n(w + 6)}" height="3" rx="1.5" fill="var(--c-light)" opacity=".35"/>`;
    out += `<path d="M${n(x - 3)} ${n(top + 2)} h${n(w * 0.2)} v-9 h${n(w * 0.2)} v9 h${n(w * 0.2)} v-9 h${n(w * 0.2)} v9 h${n(w * 0.2)} Z" fill="var(--c-roof)"/>`;
    out += `<path d="M${n(x)} ${n(top + 2)} h${n(w * 0.2)} v-9 h${n(w * 0.2)} v9 h${n(w * 0.2)} v-9 h${n(w * 0.2)} v9 h${n(w * 0.2)} Z" fill="var(--c-roof2)" opacity=".45"/>`;
    const floors = Math.max(1, Math.floor((h - 52) / 40));
    const floorH = (h - 52) / floors;
    for (let i = 0; i < floors; i += 1) {
      const fy = top + 14 + i * floorH;
      out += facade(x + 6, fy, w - 12, floorH - 10, { cols: 3, rows: 1, mx: 3, my: 3, gx: 4, gy: 4, lit: 0.5, seed: seed + i * 5 });
      out += `<g class="lights-layer">${facade(x + 6, fy, w - 12, floorH - 10, { cols: 3, rows: 1, mx: 3, my: 3, gx: 4, gy: 4, lit: 0.82, seed: seed + i * 5 + 30 })}</g>`;
      out += `<path d="M${n(x + 4)} ${n(fy + floorH - 7)} H${n(x + w - 4)}" stroke="var(--c-dark)" stroke-width="2.4" opacity=".55"/>`;
      for (let j = 0; j < 8; j += 1) out += `<path d="M${n(x + 6 + (j * (w - 12)) / 7)} ${n(fy + floorH - 7)} v-7" stroke="var(--c-dark)" stroke-width="1.6" opacity=".5"/>`;
      out += `<circle cx="${n(x + 12)}" cy="${n(fy + floorH - 16)}" r="5" fill="var(--c-leaf)"/><circle cx="${n(x + w - 13)}" cy="${n(fy + floorH - 16)}" r="4.6" fill="var(--c-leaf2)"/>`;
    }
    const shopY = base - 36;
    out += `<rect x="${n(x + 4)}" y="${n(shopY)}" width="${n(w - 8)}" height="36" fill="var(--c-arch)" opacity=".86"/>`;
    out += `<rect class="win-lit" x="${n(x + 7)}" y="${n(shopY + 4)}" width="${n(w - 14)}" height="26"/>`;
    out += `<path d="M${n(x)} ${n(shopY)} H${n(x + w)} L${n(x + w + 4)} ${n(shopY - 10)} H${n(x - 4)} Z" fill="${accentFill}"/>`;
    out += `<path d="M${n(x)} ${n(shopY)} H${n(x + w)}" stroke="var(--c-cream)" stroke-width="2.4" opacity=".6"/>`;
    out += `<path d="M${n(x + w * 0.2)} ${n(shopY)} L${n(x + w * 0.26)} ${n(shopY - 10)} M${n(x + w * 0.56)} ${n(shopY)} L${n(x + w * 0.62)} ${n(shopY - 10)} M${n(x + w * 0.86)} ${n(shopY)} L${n(x + w * 0.9)} ${n(shopY - 10)}" stroke="var(--c-cream)" stroke-width="2" opacity=".45"/>`;
    out += `<rect x="${n(x + 5)}" y="${n(shopY + 39)}" width="${n(w - 10)}" height="12" rx="2" fill="var(--c-wood)"/>`;
    out += `<rect x="${n(x + 8)}" y="${n(shopY + 42)}" width="${n(w - 16)}" height="6" rx="1.5" fill="var(--c-cream)" opacity=".4"/>`;
    out += `<rect class="neon" x="${n(x + w - 13)}" y="${n(top + 22)}" width="9" height="${n(Math.min(40, h * 0.3))}" rx="2" fill="${accentFill}"/>`;
    for (let i = 0; i < 3; i += 1) out += `<rect x="${n(x + w - 10.4)}" y="${n(top + 26 + i * 11)}" width="3.8" height="6" rx="1.2" fill="var(--c-cream)"/>`;
    out += `<g class="lights-layer"><rect x="${n(x + w - 18)}" y="${n(top + 18)}" width="19" height="${n(Math.min(40, h * 0.3) + 8)}" rx="4" fill="var(--window-glow)" opacity=".22"/></g>`;
    out += `<ellipse class="lamp-glow" cx="${n(x + w * 0.2)}" cy="${n(shopY - 12)}" rx="22" ry="22"/><ellipse cx="${n(x + w * 0.2)}" cy="${n(shopY - 12)}" rx="6.4" ry="8.6" fill="var(--c-red)"/><rect x="${n(x + w * 0.2 - 4)}" y="${n(shopY - 21)}" width="8" height="3" fill="var(--c-accent2)"/><rect x="${n(x + w * 0.2 - 4)}" y="${n(shopY - 5.6)}" width="8" height="3" fill="var(--c-accent2)"/>`;
    return out;
  };
  const hf = ["var(--c-h1)", "var(--c-h2)", "var(--c-h3)", "var(--c-h4)"];
  const af = ["var(--c-accent)", "var(--c-accent3)", "var(--c-teal)", "var(--c-accent2)"];
  const buildRow = (start, end, seedBase, minH, maxH) => {
    let out = "";
    let hx = start;
    let hi = 0;
    while (hx < end - 26) {
      const hw = Math.min(46 + random() * 14, end - hx);
      const hh = minH + random() * (maxH - minH);
      out += tubeHouse(hx, 760, hw, hh, hf[(hi + seedBase) % hf.length], seedBase * 100 + hi * 7, af[(hi + seedBase) % af.length]);
      hx += hw + 2;
      hi += 1;
    }
    return out;
  };
  const cathedral = `<g>
      <ellipse class="lamp-glow" cx="140" cy="600" rx="100" ry="120" opacity=".4"/>
      <rect x="74" y="636" width="132" height="118" fill="var(--c-stone)"/>
      <rect x="74" y="636" width="22" height="118" fill="var(--c-light)" opacity=".25"/>
      <rect x="188" y="636" width="18" height="118" fill="var(--c-dark)" opacity=".18"/>
      <path d="M70 640 L140 606 L210 640 Z" fill="var(--c-roof)"/>
      <path d="M70 640 L140 606 L210 640" fill="none" stroke="var(--c-roof2)" stroke-width="4"/>
      <rect x="54" y="560" width="44" height="196" fill="var(--c-stone2)"/>
      <rect x="182" y="560" width="44" height="196" fill="var(--c-stone2)"/>
      <rect x="54" y="560" width="12" height="196" fill="var(--c-light)" opacity=".22"/>
      <rect x="182" y="560" width="12" height="196" fill="var(--c-light)" opacity=".22"/>
      <rect x="208" y="560" width="18" height="196" fill="var(--c-dark)" opacity=".16"/>
      <path d="M50 562 L76 508 L102 562 Z" fill="var(--c-roof)"/>
      <path d="M178 562 L204 508 L230 562 Z" fill="var(--c-roof)"/>
      <path d="M76 508 V484 M204 508 V484" stroke="var(--c-accent2)" stroke-width="2.6"/><path d="M76 492 H86 M204 492 H214" stroke="var(--c-accent2)" stroke-width="2.4"/>
      <g fill="var(--c-arch)"><path d="M64 620 V592 Q 76 578 88 592 V620 Z M190 620 V592 Q 202 578 214 592 V620 Z M64 684 V650 Q 76 636 88 650 V684 Z M190 684 V650 Q 202 636 214 650 V684 Z"/></g>
      <g class="win-lit"><path d="M66 618 V594 Q 76 582 86 594 V618 Z M192 618 V594 Q 202 582 212 594 V618 Z"/></g>
      <circle cx="140" cy="684" r="19" fill="var(--c-arch)"/><circle cx="140" cy="684" r="19" fill="none" stroke="var(--c-light)" stroke-width="3"/>
      <path d="M140 666 V702 M122 684 H158 M128 672 L152 696 M152 672 L128 696" stroke="var(--c-stone2)" stroke-width="2" opacity=".7"/>
      <circle cx="140" cy="684" r="12" fill="var(--c-glass2)" opacity=".85"/><circle class="win-lit" cx="140" cy="684" r="12"/>
      <path d="M118 754 V720 Q 128 698 140 690 Q 152 698 162 720 V754 Z" fill="var(--c-arch)"/>
      <path d="M122 754 V724 Q 130 706 140 698 Q 150 706 158 724 V754 Z" fill="var(--c-wood2)"/>
      <g class="lights-layer" fill="var(--window-glow)"><path d="M124 754 V726 Q 131 710 140 702 Q 149 710 156 726 V754 Z" opacity=".55"/></g>
      <path d="M112 700 H168" stroke="var(--c-light)" stroke-width="4"/>
      <rect x="70" y="744" width="140" height="10" fill="var(--c-stone2)"/>
      <path d="M74 748 H206" stroke="var(--c-light)" stroke-width="3" opacity=".45"/>
    </g>`;
  const ngocSon = `<g>
      <ellipse class="lamp-glow" cx="492" cy="770" rx="110" ry="70" opacity=".5"/>
      <ellipse cx="492" cy="826" rx="102" ry="17" fill="var(--c-stone2)"/>
      <ellipse cx="492" cy="823" rx="92" ry="13" fill="var(--c-leaf2)"/>
      <path d="M452 822 V772 H532 V822 Z" fill="var(--c-stone)"/>
      <path d="M452 822 V772 H470 V822 Z" fill="var(--c-light)" opacity=".35"/>
      <g fill="var(--c-red)"><rect x="448" y="766" width="9" height="56"/><rect x="474" y="770" width="7" height="52"/><rect x="504" y="770" width="7" height="52"/><rect x="528" y="766" width="9" height="56"/></g>
      <path d="M438 770 C 460 764 470 754 480 738 H 504 C 514 754 524 764 546 770 C 524 780 510 774 498 778 H 486 C 474 774 458 780 438 770 Z" fill="var(--c-roof)"/>
      <rect x="480" y="732" width="24" height="8" rx="2" fill="var(--c-roof2)"/>
      <path d="M438 770 C 460 764 470 754 480 738 M546 770 C 524 764 514 754 504 738" fill="none" stroke="var(--c-light)" stroke-width="2.2" opacity=".35"/>
      <path d="M456 766 C 476 760 484 752 492 740 H 500 C 508 752 516 760 526 762" fill="none" stroke="var(--c-light)" stroke-width="2.4" opacity=".3"/>
      <g fill="var(--c-arch)"><path d="M466 770 V752 Q 474 740 482 752 V770 Z"/><rect x="484" y="758" width="22" height="12"/><path d="M506 770 V752 Q 514 740 522 752 V770 Z"/></g>
      <g class="lights-layer" fill="var(--window-glow)"><path d="M482 764 V754 Q 486 748 490 754 V764 Z M494 764 V754 Q 498 748 502 754 V764 Z M508 764 V754 Q 512 748 516 754 V764 Z" opacity=".9"/></g>
      <g fill="var(--c-accent2)"><circle cx="492" cy="750" r="4"/><rect x="484" y="730" width="16" height="4" rx="1.4"/></g>
      <g>
        <rect x="430" y="776" width="11" height="46" fill="var(--c-red)"/><rect x="543" y="776" width="11" height="46" fill="var(--c-red)"/>
        <path d="M420 780 Q 492 762 564 780 L556 768 Q 492 754 428 768 Z" fill="var(--c-roof)"/>
        <rect x="470" y="776" width="44" height="12" rx="2" fill="var(--c-accent2)"/><rect x="474" y="779" width="36" height="6" rx="1.5" fill="var(--c-arch)"/>
      </g>
      ${leafTree(414, 824, 0.4)}
      ${leafTree(570, 824, 0.36)}
      <g>
        <path d="M262 824 Q 334 764 412 822" fill="none" stroke="var(--c-red2)" stroke-width="13" stroke-linecap="round"/>
        <path d="M262 818 Q 334 756 412 816" fill="none" stroke="var(--c-red)" stroke-width="10" stroke-linecap="round"/>
        <path d="M262 810 Q 334 748 412 808" fill="none" stroke="var(--c-red)" stroke-width="4.4" stroke-linecap="round"/>
        <g stroke="var(--c-red)" stroke-width="3.6" stroke-linecap="round"><path d="M286 812 V800 M312 802 V790 M340 796 V784 M368 798 V786 M394 808 V796"/></g>
        <g fill="var(--c-accent2)"><circle cx="286" cy="798" r="3.4"/><circle cx="312" cy="788" r="3.4"/><circle cx="340" cy="782" r="3.4"/><circle cx="368" cy="784" r="3.4"/><circle cx="394" cy="794" r="3.4"/></g>
        <g class="lamp-glow"><ellipse cx="336" cy="794" rx="70" ry="26"/></g>
      </g>
    </g>`;
  const turtleTower = `<g>
      <ellipse class="lamp-glow" cx="924" cy="760" rx="60" ry="70" opacity=".45"/>
      <ellipse cx="924" cy="824" rx="66" ry="13" fill="var(--c-stone2)"/>
      <ellipse cx="924" cy="821" rx="56" ry="9" fill="var(--c-leaf2)"/>
      <rect x="896" y="768" width="56" height="56" fill="var(--c-stone)"/>
      <rect x="896" y="768" width="14" height="56" fill="var(--c-light)" opacity=".35"/>
      <rect x="938" y="768" width="14" height="56" fill="var(--c-dark)" opacity=".16"/>
      <rect x="892" y="762" width="64" height="8" fill="var(--c-stone2)"/>
      <rect x="902" y="736" width="44" height="28" fill="var(--c-stone)"/>
      <rect x="902" y="736" width="11" height="28" fill="var(--c-light)" opacity=".3"/>
      <rect x="898" y="730" width="52" height="7" fill="var(--c-stone2)"/>
      <rect x="908" y="708" width="32" height="23" fill="var(--c-stone)"/>
      <rect x="904" y="702" width="40" height="7" fill="var(--c-stone2)"/>
      <path d="M900 704 Q 924 692 948 704 L940 692 H 908 Z" fill="var(--c-roof)"/>
      <path d="M924 692 V678" stroke="var(--c-accent2)" stroke-width="2.4"/><path d="M925 680 L940 684 L925 690 Z" fill="var(--c-red)"/><circle cx="929" cy="685" r="1.6" fill="var(--c-accent2)"/>
      <g fill="var(--c-arch)"><path d="M908 820 V796 Q 914 784 920 796 V820 Z M916 758 V744 Q 921 736 926 744 V758 Z M930 758 V744 Q 935 736 940 744 V758 Z M930 820 V796 Q 936 784 942 796 V820 Z M918 726 V714 Q 924 706 930 714 V726 Z"/></g>
      <g class="lights-layer" fill="var(--window-glow)"><path d="M908 820 V796 Q 914 784 920 796 V820 Z M916 758 V744 Q 921 736 926 744 V758 Z M930 758 V744 Q 935 736 940 744 V758 Z M930 820 V796 Q 936 784 942 796 V820 Z M918 726 V714 Q 924 706 930 714 V726 Z" opacity=".85"/></g>
      <g fill="var(--c-dark)" opacity=".35"><path d="M896 792 H952 M902 760 H946 M908 730 H940"/></g>
      <path d="M858 820 C 862 810 872 808 878 810 C 872 814 866 818 858 820 Z" fill="var(--c-leaf2)"/><path d="M986 814 C 992 806 1002 806 1008 808 C 1000 812 994 814 988 816 Z" fill="var(--c-leaf)"/>
    </g>`;
  const sampan = (x, y, s, flip) => `<g transform="translate(${n(x)} ${n(y)}) scale(${n(s * flip)} ${n(s)})">
      <ellipse cx="0" cy="8" rx="58" ry="6" fill="var(--c-water2)" opacity=".5"/>
      <path d="M-56 -4 C -34 10 32 10 56 -4 L44 -12 H-42 Z" fill="var(--c-wood2)"/>
      <path d="M-48 -10 H44 L36 -18 H-38 Z" fill="var(--c-wood)"/>
      <path d="M-30 -18 Q 0 -42 30 -18 Z" fill="var(--c-stone2)"/>
      <path d="M-30 -18 Q 0 -42 30 -18" fill="none" stroke="var(--c-wood2)" stroke-width="3"/>
      <path d="M-14 -18 V-32 M0 -18 V-36 M14 -18 V-32" stroke="var(--c-wood)" stroke-width="2.4"/>
      <circle cx="-42" cy="-24" r="6" fill="var(--c-skin)"/><path d="M-56 -24 L-42 -38 L-28 -24 Z" fill="var(--c-accent2)"/>
      <path d="M-48 -16 C -46 -26 -38 -26 -36 -16 Z" fill="var(--c-red)"/>
      <path d="M52 -8 L78 12" stroke="var(--c-wood)" stroke-width="3.4" stroke-linecap="round"/>
      <circle class="lamp" cx="-34" cy="-12" r="3"/>
    </g>`;
  const cyclo = (x, base, s, flip, coat) => `<g transform="translate(${n(x)} ${n(base)}) scale(${n(s * flip)} ${n(s)})">
      <ellipse cx="0" cy="3" rx="58" ry="6" fill="var(--c-dark)" opacity=".24"/>
      <circle cx="-38" cy="-12" r="13" fill="none" stroke="var(--c-dark)" stroke-width="4.4"/><circle cx="-38" cy="-12" r="3.4" fill="var(--c-dark)"/>
      <circle cx="38" cy="-12" r="13" fill="none" stroke="var(--c-dark)" stroke-width="4.4"/><circle cx="38" cy="-12" r="3.4" fill="var(--c-dark)"/>
      <path d="M-38 -12 L-18 -40 L34 -40 L38 -12" fill="none" stroke="var(--c-teal)" stroke-width="5" stroke-linejoin="round"/>
      <rect x="-34" y="-74" width="40" height="34" rx="7" fill="var(--c-teal)"/>
      <rect x="-32" y="-70" width="36" height="18" rx="6" fill="var(--c-light)" opacity=".35"/>
      <path d="M-36 -74 C -36 -92 -14 -98 4 -92 L8 -74 Z" fill="var(--c-accent)" opacity=".9"/>
      <circle cx="20" cy="-34" r="8" fill="var(--c-skin)"/><path d="M4 -36 L20 -56 L36 -36 Z" fill="var(--c-accent2)"/>
      <path d="M10 -30 C 14 -40 30 -40 34 -30 L38 -4 H 8 Z" fill="${coat}"/>
      <path d="M36 -34 L46 -14" stroke="var(--c-dark)" stroke-width="3.4" stroke-linecap="round"/>
      <rect x="-52" y="-62" width="14" height="12" rx="3" fill="var(--c-cream)"/><path d="M-48 -62 q 4 -10 0 -18" stroke="var(--c-light)" stroke-width="2.4" fill="none" opacity=".5"/>
    </g>`;
  const moto = (x, base, s, fill, flip) => `<g transform="translate(${n(x)} ${n(base)}) scale(${n(s * flip)} ${n(s)})">
      <ellipse cx="0" cy="3" rx="40" ry="5" fill="var(--c-dark)" opacity=".22"/>
      <circle cx="-26" cy="-10" r="11" fill="var(--c-dark)"/><circle cx="-26" cy="-10" r="5" fill="var(--c-light)"/>
      <circle cx="28" cy="-10" r="11" fill="var(--c-dark)"/><circle cx="28" cy="-10" r="5" fill="var(--c-light)"/>
      <path d="M-38 -12 C -28 -28 -12 -30 4 -24 L20 -22 C 30 -22 36 -18 40 -12 L20 -8 H-18 Z" fill="${fill}"/>
      <path d="M-20 -24 C -8 -34 14 -34 26 -26 L16 -22 H-8 Z" fill="var(--c-dark)"/>
      <path d="M26 -24 L36 -44" stroke="var(--c-dark)" stroke-width="3.4" stroke-linecap="round"/>
      <circle cx="0" cy="-38" r="7" fill="var(--c-skin)"/><path d="M-16 -40 L0 -60 L16 -40 Z" fill="var(--c-accent2)"/>
      <path d="M-8 -32 C -4 -42 10 -42 14 -32 L18 -14 H-10 Z" fill="${fill}"/>
      <circle class="lamp" cx="38" cy="-22" r="3.4"/>
      <rect x="-48" y="-36" width="26" height="20" rx="3" fill="var(--c-wood)"/><rect x="-46" y="-33" width="22" height="5" fill="var(--c-accent2)" opacity=".8"/>
    </g>`;
  const hatVendor = (x, base, s, coat) => `<g transform="translate(${n(x)} ${n(base)}) scale(${n(s)})">
      <ellipse cx="0" cy="1" rx="14" ry="4" fill="var(--c-dark)" opacity=".24"/>
      <path d="M-8 -24 C-9 -13 -7 -4 -6 0 H6 C7 -4 9 -13 8 -24 C4 -27 -4 -27 -8 -24 Z" fill="${coat}"/>
      <circle cx="0" cy="-32" r="7" fill="var(--c-skin)"/>
      <path d="M-24 -36 L0 -50 L24 -36 Q 0 -31 -24 -36 Z" fill="var(--c-accent2)"/>
      <path d="M-24 -36 Q 0 -31 24 -36" fill="none" stroke="var(--c-wood2)" stroke-width="1.8"/>
      <path d="M-12 -28 L-20 -16 L-10 -14 Z" fill="var(--c-cream)"/><circle cx="-16" cy="-13" r="4.6" fill="var(--c-accent)"/>
      <path d="M12 -26 L18 -12" stroke="var(--c-wood)" stroke-width="3" stroke-linecap="round"/><path d="M14 -12 H30 V-6 H14 Z" fill="var(--c-wood)"/>
    </g>`;
  const oldQuarterLeft = buildRow(18, 60, 3, 96, 120);
  const oldQuarterRight = buildRow(1086, 1620, 1, 104, 172);
  let waterShine = `<g class="water-shimmer" style="--delay:-2.2s"><path d="M360 800 h56 M640 786 h64 M980 812 h52 M760 838 h48 M520 844 h44" stroke="var(--water-shine)" stroke-width="3.2" stroke-linecap="round" fill="none" opacity=".7"/></g>`;
  let poolDecor = "";
  const pads = [[320, 812, 15], [352, 830, 12], [420, 850, 14], [600, 834, 16], [636, 852, 12], [700, 820, 14], [1042, 816, 13], [1060, 836, 11], [300, 840, 12], [580, 806, 12], [1000, 846, 14], [860, 782, 11], [480, 790, 11]];
  for (const [px, py, pr] of pads) poolDecor += `<ellipse cx="${px}" cy="${py}" rx="${pr}" ry="5" fill="var(--c-green)"/><circle cx="${px - 3}" cy="${py - 4}" r="4.4" fill="var(--c-lotus)"/><circle cx="${px + 3}" cy="${py - 4}" r="3.8" fill="var(--c-light)"/>`;
  let pebbles = "";
  for (let i = 0; i < 26; i += 1) pebbles += `<ellipse cx="${n(-10 + random() * 1620)}" cy="${n(764 + random() * 130)}" rx="${n(8 + random() * 8)}" ry="${n(2 + random() * 2)}" fill="var(--c-ground2)" opacity=".4"/>`;
  let quayLines = "";
  for (let i = 0; i < 8; i += 1) quayLines += `<path d="M-40 ${n(864 + i * 5)} H1640" stroke="var(--c-ground2)" stroke-width="${n(1.6 + i * 0.3)}" opacity=".38"/>`;
  for (let j = 0; j < 15; j += 1) quayLines += `<path d="M${n(j * 116 - 20)} 858 L${n(j * 132 - 50)} 900" stroke="var(--c-ground2)" stroke-width="2" opacity=".3"/>`;
  let flags = `<g><path d="M240 782 V742" stroke="var(--c-light)" stroke-width="3.4"/><path d="M242 744 L262 750 L242 758 Z" fill="var(--c-red)"/><circle cx="248" cy="750" r="2" fill="var(--c-accent2)"/><path d="M1068 786 V746" stroke="var(--c-light)" stroke-width="3.4"/><path d="M1070 748 L1090 754 L1070 762 Z" fill="var(--c-red)"/><circle cx="1076" cy="754" r="2" fill="var(--c-accent2)"/></g>`;
  let petals = "";
  for (let i = 0; i < 22; i += 1) petals += `<ellipse cx="${n(30 + random() * 1540)}" cy="${n(862 + random() * 36)}" rx="${n(3 + random() * 2.4)}" ry="${n(1.4 + random() * 1.1)}" fill="var(--c-lotus)" opacity=".8"/>`;
  return `
  <g id="l-city-back">
    ${ridge([[-40, 704], [260, 686], [560, 696], [860, 686], [1160, 696], [1440, 684], [1640, 692]], 800, "var(--c-far2)", { opacity: 0.55 })}
    ${hill([[760, 752], [900, 698], [1040, 670], [1180, 700], [1320, 752]], 752, "var(--c-far)", { opacity: 0.6 })}
  </g>
  <g id="l-city-far">
    ${tower(330, 752, 58, 148, "var(--c-mid)", "var(--c-glass)", 821, "step")}
    ${tower(394, 752, 50, 100, "var(--c-mid2)", "var(--c-glass2)", 822, "flat")}
    ${tower(452, 752, 64, 190, "var(--c-stone)", "var(--c-glass)", 823, "spire")}
    ${tower(524, 752, 52, 120, "var(--c-mid)", "var(--c-glass2)", 824, "flat")}
    ${tower(584, 752, 60, 222, "var(--c-mid2)", "var(--c-glass)", 825, "step")}
    ${tower(652, 752, 50, 136, "var(--c-stone)", "var(--c-glass2)", 826, "slant")}
    ${tower(710, 752, 58, 170, "var(--c-mid)", "var(--c-glass)", 827, "flat")}
    ${tower(776, 752, 54, 128, "var(--c-mid2)", "var(--c-glass2)", 828, "spire")}
    ${tower(838, 752, 62, 204, "var(--c-stone)", "var(--c-glass)", 829, "step")}
    ${tower(908, 752, 50, 146, "var(--c-mid)", "var(--c-glass2)", 830, "flat")}
    ${tower(966, 752, 58, 110, "var(--c-mid2)", "var(--c-glass)", 831, "slant")}
    ${tower(1030, 752, 46, 132, "var(--c-stone)", "var(--c-glass2)", 832, "tank")}
    ${cathedral}
    ${oldQuarterLeft}
    ${oldQuarterRight}
    ${leafTree(1080, 758, 0.5)}
    ${leafTree(10, 760, 0.48)}
  </g>
  <g id="l-city-mid">
    ${leafTree(300, 760, 0.62)}
    ${leafTree(1120, 760, 0.56)}
    ${palm(246, 762, 0.62)}
    ${palm(1616, 760, 0.66, { flip: true })}
    ${lampPost(608, 760, 0.86, { side: 1 })}
    ${lampPost(1048, 760, 0.86, { side: -1 })}
    ${blossomTree(688, 758, 0.5)}
  </g>
  <g id="l-city-near">
    ${person(544, 774, 0.64)}
    ${person(582, 776, 0.56, "var(--c-accent)")}
    ${person(742, 776, 0.6, "var(--c-accent3)")}
    ${person(906, 774, 0.62, "var(--c-accent2)")}
  </g>
  <g id="l-city-front">
    <rect x="-40" y="744" width="1680" height="160" fill="var(--c-quay)"/>
    <rect x="-40" y="744" width="1680" height="8" fill="var(--c-stone2)"/>
    <rect x="-40" y="744" width="1680" height="3" fill="var(--c-light)" opacity=".55"/>
    <g>${pebbles}</g>
    <rect x="-40" y="852" width="1680" height="52" fill="var(--c-quay)"/>
    <rect x="-40" y="852" width="1680" height="5" fill="var(--c-stone2)"/>
    <rect x="-40" y="852" width="1680" height="3" fill="var(--c-light)" opacity=".5"/>
    <g>${quayLines}</g>
    <g>
      <path d="M240 782 C 300 760 420 756 560 758 C 740 760 920 762 1060 782 C 1100 796 1096 830 1056 846 C 920 864 680 868 480 864 C 320 860 214 840 206 818 C 200 804 214 790 240 782 Z" fill="var(--c-water2)"/>
      <path d="M254 784 C 310 766 424 762 560 764 C 736 766 912 768 1046 786 C 1080 798 1076 826 1040 840 C 910 856 678 860 482 856 C 332 852 232 834 224 816 C 220 804 232 792 254 784 Z" fill="var(--c-water)"/>
      <path d="M254 784 C 310 766 424 762 560 764 C 736 766 912 768 1046 786" fill="none" stroke="var(--c-light)" stroke-width="3.4" opacity=".4"/>
      <path d="M240 782 C 300 760 420 756 560 758 C 740 760 920 762 1060 782" fill="none" stroke="var(--c-stone2)" stroke-width="6" opacity=".75"/>
      <g stroke="var(--c-stone2)" stroke-width="4" opacity=".7"><path d="M300 764 v10 M360 759 v10 M430 757 v10 M520 756 v10 M620 757 v10 M720 759 v10 M820 761 v10 M920 764 v10 M1000 771 v10 M1052 780 v10"/></g>
      <g>${poolDecor}</g>
      ${waterShine}
      <g class="lamp-glow"><ellipse cx="660" cy="812" rx="150" ry="42"/></g>
      <ellipse id="l-lake-reflection" cx="0" cy="812" rx="64" ry="44" fill="url(#l-glow-reflection)"/>
      ${ngocSon}
      ${turtleTower}
      ${sampan(760, 836, 0.9, 1)}
      ${sampan(1004, 846, 0.74, -1)}
      ${sampan(624, 782, 0.62, 1)}
      <g>
        <path d="M336 846 q 10 6 20 0 M380 848 q 9 5 18 0" fill="none" stroke="var(--c-light)" stroke-width="2" opacity=".5"/>
        <ellipse cx="358" cy="844" rx="13" ry="7" fill="var(--c-leaf2)"/><circle cx="370" cy="838" r="5" fill="var(--c-leaf2)"/><path d="M375 838 l6 2 l-6 2.4 Z" fill="var(--c-accent2)"/><circle cx="371" cy="837" r="1" fill="var(--c-dark)"/>
      </g>
    </g>
    ${puddles([[620, 880, 40, 6], [900, 888, 54, 8], [1180, 874, 34, 5], [230, 884, 38, 5]])}
    <g>${petals}</g>
    ${flags}
    <g>
      <rect x="1064" y="788" width="56" height="8" rx="2" fill="var(--c-wood)"/>
      <path d="M1072 788 V852 M1112 788 V852" stroke="var(--c-wood2)" stroke-width="4"/>
      <ellipse class="lamp-glow" cx="1092" cy="766" rx="34" ry="26"/>
      <path d="M1062 786 Q 1092 756 1122 786 Z" fill="var(--c-accent)"/>
      <path d="M1072 782 Q 1092 764 1112 782 Z" fill="var(--c-accent2)"/>
      <ellipse cx="1068" cy="778" rx="7" ry="9" fill="var(--c-red)"/><ellipse cx="1116" cy="778" rx="7" ry="9" fill="var(--c-red)"/>
      <circle cx="1092" cy="798" r="10" fill="var(--c-skin)"/><path d="M1078 798 L1092 776 L1106 798 Z" fill="var(--c-accent2)"/>
      <path d="M1082 806 C 1086 796 1098 796 1102 806 L1106 850 H 1080 Z" fill="var(--c-teal)"/>
      <rect x="1040" y="836" width="36" height="22" rx="3" fill="var(--c-wood)"/><circle cx="1050" cy="832" r="6" fill="var(--c-leaf)"/><circle cx="1064" cy="830" r="7" fill="var(--c-accent)"/><circle cx="1072" cy="834" r="5" fill="var(--c-accent2)"/>
    </g>
    ${cyclo(452, 888, 0.98, 1, "var(--c-teal)")}
    ${moto(1148, 866, 0.82, "var(--c-red)", -1)}
    ${moto(1014, 890, 0.94, "var(--c-h4)", 1)}
    <g transform="translate(742 890) scale(.86)">
      <ellipse cx="0" cy="4" rx="40" ry="5" fill="var(--c-dark)" opacity=".22"/>
      <circle cx="-20" cy="-8" r="9" fill="var(--c-dark)"/><circle cx="20" cy="-8" r="9" fill="var(--c-dark)"/>
      <path d="M-36 -46 H34 L28 -12 H-30 Z" fill="var(--c-teal)"/>
      <path d="M-36 -46 H34" stroke="var(--c-light)" stroke-width="4" opacity=".5"/>
      <path d="M-30 -46 V-64 H-4 V-46 Z" fill="var(--c-glass)"/><path d="M2 -46 V-64 H26 V-46 Z" fill="var(--c-glass)"/>
      <circle cx="-14" cy="-2" r="11" fill="var(--c-dark)"/><circle cx="-14" cy="-2" r="5" fill="var(--c-stone2)"/><circle cx="18" cy="-2" r="11" fill="var(--c-dark)"/><circle cx="18" cy="-2" r="5" fill="var(--c-stone2)"/>
      <circle class="lamp" cx="30" cy="-28" r="3.6"/>
    </g>
    ${leafTree(52, 880, 0.86)}
    ${leafTree(1584, 882, 0.84)}
    ${hatVendor(336, 876, 0.9, "var(--c-h4)")}
    ${hatVendor(382, 880, 0.78, "var(--c-h3)")}
    ${hatVendor(1268, 878, 0.9, "var(--c-red)")}
    ${hatVendor(1318, 882, 0.76, "var(--c-h2)")}
    ${person(242, 868, 0.8)}
    ${person(290, 874, 0.7, "var(--c-accent)")}
    ${person(560, 870, 0.84)}
    ${person(600, 876, 0.72, "var(--c-accent3)")}
    ${person(858, 864, 0.86, "var(--c-red)")}
    ${person(896, 868, 0.74)}
    ${person(1088, 872, 0.82, "var(--c-accent2)")}
    ${person(1424, 872, 0.86, "var(--c-accent)")}
    ${person(1468, 878, 0.72)}
    ${person(680, 896, 1)}
    ${person(726, 896, 0.84, "var(--c-accent3)")}
    ${person(1190, 894, 0.98, "var(--c-accent2)")}
    ${person(1234, 898, 0.86, "var(--c-h4)")}
    ${person(1540, 894, 0.94)}
  </g>`;
}
function kualaLumpurArt() {
  const random = rng(1957);
  const leafTree = (x, base, s) => {
    const delay = -((x * 0.013) % 4).toFixed(2);
    return `<g transform="translate(${n(x)} ${n(base)}) scale(${n(s)})"><g class="tree-sway" style="--delay:${delay}s"><ellipse cx="2" cy="2" rx="46" ry="8" fill="var(--c-dark)" opacity=".22"/><path d="M-7 0 C-4 -32 -6 -58 -3 -86 L5 -86 C8 -58 6 -32 10 0 Z" fill="var(--trunk)"/><path d="M1 -84 C3 -58 5 -32 8 -2 L5 0 C6 -32 3 -58 1 -84 Z" fill="var(--trunk-dark)" opacity=".5"/><circle cx="-28" cy="-86" r="30" fill="var(--c-leaf2)"/><circle cx="28" cy="-90" r="32" fill="var(--c-leaf)"/><circle cx="0" cy="-118" r="34" fill="var(--c-leaf)"/><circle cx="-6" cy="-92" r="30" fill="var(--c-leaf2)"/><circle cx="14" cy="-122" r="20" fill="var(--c-leaf3)"/><circle cx="-16" cy="-128" r="13" fill="var(--c-leaf3)" opacity=".75"/></g></g>`;
  };
  const office = (x, top, w, h, fill, glass, seed, crown) => {
    let out = `<rect x="${n(x)}" y="${n(top)}" width="${n(w)}" height="${n(h)}" fill="${fill}"/>`;
    out += `<rect x="${n(x + w * 0.8)}" y="${n(top)}" width="${n(w * 0.2)}" height="${n(h)}" fill="var(--c-dark)" opacity=".14"/>`;
    out += `<rect x="${n(x)}" y="${n(top)}" width="${n(w * 0.16)}" height="${n(h)}" fill="var(--c-light)" opacity=".22"/>`;
    if (crown === "step") {
      const sw = w * 0.56;
      out += `<rect x="${n(x + (w - sw) / 2)}" y="${n(top - 12)}" width="${n(sw)}" height="14" fill="${glass}"/>`;
      out += `<rect x="${n(x + (w - sw * 0.56) / 2)}" y="${n(top - 22)}" width="${n(sw * 0.56)}" height="11" fill="${fill}"/>`;
      out += `<path d="M${n(x + w / 2)} ${n(top - 22)} V${n(top - 44)}" stroke="var(--c-steel2)" stroke-width="2.4"/>`;
    } else if (crown === "slant") {
      out += `<path d="M${n(x)} ${n(top + 1)} L${n(x + w)} ${n(top - 16)} V${n(top + 2)} Z" fill="${glass}"/>`;
    } else if (crown === "dome") {
      const r = w * 0.26;
      out += `<rect x="${n(x + w / 2 - r)}" y="${n(top - 8)}" width="${n(r * 2)}" height="10" fill="${fill}"/>`;
      out += `<path d="M${n(x + w / 2 - r)} ${n(top - 7)} C ${n(x + w / 2 - r)} ${n(top - 34)} ${n(x + w / 2 + r)} ${n(top - 34)} ${n(x + w / 2 + r)} ${n(top - 7)} Z" fill="${glass}"/>`;
      out += `<path d="M${n(x + w / 2)} ${n(top - 28)} V${n(top - 42)}" stroke="var(--c-accent2)" stroke-width="2.2"/>`;
    } else {
      out += `<rect x="${n(x + 3)}" y="${n(top - 6)}" width="${n(w - 6)}" height="7" fill="${fill}"/>`;
      out += `<rect x="${n(x + w * 0.18)}" y="${n(top - 16)}" width="${n(w * 0.34)}" height="11" fill="var(--c-steel2)"/>`;
      out += `<path d="M${n(x + w * 0.7)} ${n(top - 6)} V${n(top - 34)}" stroke="var(--c-steel2)" stroke-width="2.2"/>`;
    }
    out += `<rect x="${n(x + w * 0.1)}" y="${n(top + 8)}" width="${n(w * 0.8)}" height="${n(h - 18)}" fill="${glass}" opacity=".82"/>`;
    out += `<rect x="${n(x + w * 0.1)}" y="${n(top + 8)}" width="${n(w * 0.8)}" height="${n((h - 18) * 0.34)}" fill="var(--c-light)" opacity=".26"/>`;
    const cols = Math.max(2, Math.floor((w * 0.8) / 11));
    const rows = Math.max(2, Math.floor((h - 18) / 20));
    out += facade(x + w * 0.1, top + 8, w * 0.8, h - 18, { cols, rows, mx: 3, my: 3, gx: 3, gy: 5, lit: 0.48, seed });
    out += `<g class="lights-layer">${facade(x + w * 0.1, top + 8, w * 0.8, h - 18, { cols, rows, mx: 3, my: 3, gx: 3, gy: 5, lit: 0.78, seed: seed + 3 })}</g>`;
    for (let i = 1; i < 4; i += 1) out += `<path d="M${n(x + w * 0.1)} ${n(top + 8 + ((h - 18) * i) / 4)} H${n(x + w * 0.9)}" stroke="var(--c-steel2)" stroke-width="2" opacity=".45"/>`;
    return out;
  };
  const petronas = (cx, seed) => {
    const tiers = [[742, 42], [566, 40], [506, 36], [452, 33], [400, 29], [352, 24], [314, 19], [282, 15], [256, 11]];
    let out = "";
    for (let i = 0; i < tiers.length - 1; i += 1) {
      const [y0, w0] = tiers[i];
      const [y1, w1] = tiers[i + 1];
      const fill = i % 2 === 0 ? "var(--c-towerGlass)" : "var(--c-towerGlass2)";
      out += `<path d="M${n(cx - w0)} ${y0} L${n(cx - w1)} ${y1} L${n(cx + w1)} ${y1} L${n(cx + w0)} ${y0} Z" fill="${fill}"/>`;
      out += `<path d="M${n(cx - w0)} ${y0} L${n(cx - w1)} ${y1} L${n(cx - w1 + w1 * 0.5)} ${y1} L${n(cx - w0 + w0 * 0.44)} ${y0} Z" fill="var(--c-towerRib)" opacity=".34"/>`;
      out += `<path d="M${n(cx + w0 * 0.6)} ${y0} L${n(cx + w1 * 0.56)} ${y1} L${n(cx + w1)} ${y1} L${n(cx + w0)} ${y0} Z" fill="var(--c-towerDark)" opacity=".42"/>`;
      const inset = 4;
      const cols = Math.max(2, Math.floor((2 * w1 - inset * 2) / 11));
      const rows = Math.max(1, Math.floor((y0 - y1 - 10) / 17));
      out += facade(cx - w1 + inset, y1 + 5, 2 * w1 - inset * 2, y0 - y1 - 9, { cols, rows, mx: 2, my: 3, gx: 3, gy: 4, lit: 0.42, seed: seed + i * 7 });
      out += `<g class="lights-layer">${facade(cx - w1 + inset, y1 + 5, 2 * w1 - inset * 2, y0 - y1 - 9, { cols, rows, mx: 2, my: 3, gx: 3, gy: 4, lit: 0.74, seed: seed + i * 7 + 2 })}</g>`;
      out += `<rect x="${n(cx - w1 - 2)}" y="${n(y1 - 2)}" width="${n(2 * w1 + 4)}" height="4.4" rx="1.4" fill="var(--c-towerRib)"/>`;
      out += `<rect x="${n(cx - w1 - 2)}" y="${n(y1 + 2)}" width="${n(2 * w1 + 4)}" height="2.6" fill="var(--c-towerDark)" opacity=".5"/>`;
      if (i < 3) {
        const stepD = 46;
        for (let yy = y1 + 34; yy < y0 - 12; yy += stepD) {
          const hw = w1 + ((y0 - yy) / (y0 - y1)) * (w0 - w1) - 3;
          out += `<path d="M${n(cx - hw)} ${yy} L${n(cx)} ${yy - 20} L${n(cx + hw)} ${yy} L${n(cx)} ${yy + 20} Z" fill="none" stroke="var(--c-towerRib)" stroke-width="1.5" opacity=".2"/>`;
        }
      }
    }
    out += `<g fill="none" stroke="var(--c-towerDark)" stroke-width="1.2" opacity=".3"><path d="M${n(cx - 26)} 560 V506 M${n(cx - 12)} 560 V506 M${n(cx + 12)} 560 V506 M${n(cx + 26)} 560 V506 M${n(cx - 22)} 450 V400 M${n(cx)} 450 V400 M${n(cx + 22)} 450 V400"/></g>`;
    out += `<rect x="${n(cx - 3.4)}" y="196" width="6.8" height="62" fill="var(--c-towerRib)"/>`;
    out += `<rect x="${n(cx - 5.6)}" y="236" width="11.2" height="5" rx="2" fill="var(--c-towerDark)"/>`;
    out += `<rect x="${n(cx - 4.6)}" y="216" width="9.2" height="4" rx="2" fill="var(--c-towerDark)"/>`;
    out += `<circle cx="${n(cx)}" cy="196" r="4.6" fill="var(--c-towerRib)"/><circle class="lamp" cx="${n(cx)}" cy="192" r="3.4"/>`;
    out += `<g class="lights-layer" fill="var(--window-glow)"><rect x="${n(cx - 28)}" y="566" width="56" height="3.4"/><rect x="${n(cx - 25)}" y="452" width="50" height="3.4"/><rect x="${n(cx - 19)}" y="352" width="38" height="3.2"/><rect x="${n(cx - 12)}" y="282" width="24" height="3"/></g>`;
    return out;
  };
  const brickRow = (startX, endX) => {
    const fills = ["var(--c-cream)", "var(--c-brick)", "var(--c-accent3)", "var(--c-stone)", "var(--c-mid2)"];
    let out = "";
    let hx = startX;
    let idx = 0;
    while (hx < endX - 30) {
      const hw = Math.min(46 + random() * 14, endX - hx);
      const hh = 86 + random() * 34;
      const top = 742 - hh;
      out += `<rect x="${n(hx)}" y="${n(top)}" width="${n(hw)}" height="${n(hh)}" fill="${fills[(idx + 1) % fills.length]}"/>`;
      out += `<rect x="${n(hx + hw * 0.82)}" y="${n(top)}" width="${n(hw * 0.18)}" height="${n(hh)}" fill="var(--c-dark)" opacity=".12"/>`;
      out += `<path d="M${n(hx - 4)} ${n(top + 2)} L${n(hx + hw / 2)} ${n(top - 22)} L${n(hx + hw + 4)} ${n(top + 2)} Z" fill="var(--c-roof)"/>`;
      out += `<path d="M${n(hx - 4)} ${n(top + 2)} L${n(hx + hw / 2)} ${n(top - 22)} L${n(hx + hw * 0.5)} ${n(top + 2)} Z" fill="var(--c-roof2)" opacity=".5"/>`;
      out += facade(hx + 5, top + 12, hw - 10, hh - 58, { cols: 3, rows: 2, mx: 4, my: 5, gx: 4, gy: 6, lit: 0.5, seed: 2100 + idx });
      out += `<g class="lights-layer">${facade(hx + 5, top + 12, hw - 10, hh - 58, { cols: 3, rows: 2, mx: 4, my: 5, gx: 4, gy: 6, lit: 0.82, seed: 2160 + idx })}</g>`;
      const awn = idx % 3 === 0 ? "var(--c-accent)" : idx % 3 === 1 ? "var(--c-accent2)" : "var(--c-accent3)";
      out += `<path d="M${n(hx + 2)} 726 H${n(hx + hw - 2)} L${n(hx + hw + 3)} 714 H${n(hx - 3)} Z" fill="${awn}"/>`;
      out += `<path d="M${n(hx + 2)} 726 H${n(hx + hw - 2)}" stroke="var(--c-cream)" stroke-width="2.4" opacity=".6"/>`;
      out += `<path d="M${n(hx + hw * 0.14)} 726 L${n(hx + hw * 0.2)} 714 M${n(hx + hw * 0.52)} 726 L${n(hx + hw * 0.56)} 714 M${n(hx + hw * 0.84)} 726 L${n(hx + hw * 0.86)} 714" stroke="var(--c-cream)" stroke-width="2.2" opacity=".45"/>`;
      out += `<rect x="${n(hx + 4)}" y="728" width="${n(hw - 8)}" height="14" fill="var(--c-arch)" opacity=".82"/>`;
      out += `<rect class="win-lit" x="${n(hx + 6.5)}" y="730" width="${n(hw - 13)}" height="10"/>`;
      const sign = idx % 2 === 0 ? "var(--c-accent)" : "var(--c-accent2)";
      out += `<rect class="neon" x="${n(hx + hw - 11)}" y="${n(top + 28)}" width="7" height="30" rx="2" fill="${sign}"/>`;
      out += `<circle cx="${n(hx + 10)}" cy="708" r="6" fill="var(--c-leaf)"/><circle cx="${n(hx + hw - 12)}" cy="708" r="5" fill="var(--c-leaf2)"/>`;
      out += `<rect x="${n(hx + 4)}" y="${n(top + 2)}" width="${n(hw - 8)}" height="3.6" fill="var(--c-light)" opacity=".4"/>`;
      hx += hw + 4;
      idx += 1;
    }
    return out;
  };
  let hillsFar = "";
  const distant = (x0, x1, seed) => skyline({ x: x0, end: x1, base: 742, minW: 24, maxW: 46, minH: 34, maxH: 96, fills: ["var(--c-far)", "var(--c-far2)", "var(--c-far)"], win: true, winX: 13, winY: 19, lit: 0.3, seed });
  let sasDomes = "";
  for (const dx of [420, 604]) {
    sasDomes += `<rect x="${dx - 20}" y="608" width="40" height="18" fill="var(--c-cream)"/><rect x="${dx - 20}" y="608" width="40" height="4" fill="var(--c-stone2)" opacity=".6"/>`;
    sasDomes += `<path d="M${dx - 25} 610 C ${dx - 32} 584 ${dx - 12} 578 ${dx - 6} 566 C ${dx - 9} 552 ${dx - 2} 544 ${dx} 536 C ${dx + 2} 544 ${dx + 9} 552 ${dx + 6} 566 C ${dx + 12} 578 ${dx + 32} 584 ${dx + 25} 610 Z" fill="var(--c-copper)"/>`;
    sasDomes += `<path d="M${dx - 22} 606 C ${dx - 24} 586 ${dx - 9} 580 ${dx - 4} 568 C ${dx - 4} 560 ${dx - 1} 554 ${dx} 548 C ${dx - 8} 560 ${dx - 16} 584 ${dx - 12} 606 Z" fill="var(--c-light)" opacity=".22"/>`;
    sasDomes += `<path d="M${dx} 536 V520" stroke="var(--c-accent2)" stroke-width="2.6"/><circle cx="${dx}" cy="518" r="3.6" fill="var(--c-accent2)"/>`;
  }
  let sasArches = arcade(388, 668, 246, 74, 9, "var(--c-arch)", 0.6);
  let sasTopArches = arcade(388, 640, 246, 18, 9, "var(--c-arch)", 0.46);
  let sasCols = "";
  for (let i = 0; i <= 9; i += 1) sasCols += `<rect x="${n(388 + (i * 246) / 9 - 2.4)}" y="642" width="4.8" height="100" fill="var(--c-cream)" opacity=".85"/>`;
  let sasLights = "";
  for (let i = 0; i < 9; i += 1) sasLights += `<path d="M${n(388 + ((i + 0.22) * 246) / 9)} 738 V${n(696 + (i % 2) * 6)} Q ${n(388 + ((i + 0.5) * 246) / 9)} ${n(684 + (i % 2) * 4)} ${n(388 + ((i + 0.78) * 246) / 9)} ${n(696 + (i % 2) * 6)} V738 Z"/>`;
  const clockTower = `<g>
      <rect x="492" y="516" width="40" height="112" fill="var(--c-brick)"/>
      <rect x="492" y="516" width="9" height="112" fill="var(--c-light)" opacity=".2"/>
      <rect x="522" y="516" width="10" height="112" fill="var(--c-dark)" opacity=".16"/>
      <path d="M490 560 H534 M490 606 H534 M490 626 H534" stroke="var(--c-cream)" stroke-width="4" opacity=".8"/>
      <rect x="486" y="606" width="52" height="7" fill="var(--c-cream)"/>
      <circle cx="512" cy="584" r="15" fill="var(--c-cream)"/><circle cx="512" cy="584" r="15" fill="none" stroke="var(--c-accent2)" stroke-width="3"/>
      <path d="M512 584 V575 M512 584 L519 588" stroke="var(--c-dark)" stroke-width="2.4" stroke-linecap="round"/>
      <g fill="var(--c-arch)"><path d="M500 548 V534 Q 506 524 512 534 V548 Z M518 548 V534 Q 524 524 530 534 V548 Z"/></g>
      <g class="lights-layer" fill="var(--window-glow)"><path d="M500 548 V534 Q 506 524 512 534 V548 Z M518 548 V534 Q 524 524 530 534 V548 Z"/><circle cx="512" cy="584" r="12" opacity=".5"/></g>
      <rect x="486" y="510" width="52" height="10" fill="var(--c-cream)"/>
      <path d="M492 510 C 488 486 504 478 508 468 C 506 456 511 450 512 444 C 513 450 518 456 516 468 C 520 478 536 486 532 510 Z" fill="var(--c-copper)"/>
      <path d="M498 506 C 496 488 508 480 512 470 C 508 484 504 492 504 506 Z" fill="var(--c-light)" opacity=".25"/>
      <path d="M512 444 V426" stroke="var(--c-accent2)" stroke-width="2.6"/><circle cx="512" cy="424" r="3.6" fill="var(--c-accent2)"/>
    </g>`;
  const sas = `<g>
      <ellipse class="lamp-glow" cx="512" cy="640" rx="180" ry="120" opacity=".5"/>
      <rect x="372" y="630" width="280" height="112" fill="var(--c-brick)"/>
      <rect x="372" y="630" width="280" height="7" fill="var(--c-cream)"/>
      <rect x="372" y="664" width="280" height="5" fill="var(--c-cream)" opacity=".8"/>
      <rect x="372" y="630" width="18" height="112" fill="var(--c-light)" opacity=".18"/>
      <rect x="624" y="630" width="28" height="112" fill="var(--c-dark)" opacity=".14"/>
      <rect x="366" y="620" width="292" height="12" fill="var(--c-brick2)"/>
      <path d="M366 620 h10 v-8 h9 v8 h10 v-8 h9 v8 h10 v-8 h9 v8 h10 v-8 h9 v8 h10 v-8 h9 v8 h10 v-8 h9 v8 h10 v-8 h9 v8 h10 v-8 h9 v8 h10 v-8 h9 v8 h10 v-8 h9 v8 h10 v-8 h9 v8 h10 v-8 h9 v8 h10 v-8 h9 v8 h10 v-8 h9 v8 h10 v-8 h9 v8 h10 v-8 h9 v8 h10 v-8 h9 v8 h10 v-8 h9 v8 h10 v-8 h9 v8 h10 v-8 h9 v8 h10 v-8 h9 v8 h10 Z" fill="var(--c-brick2)"/>
      ${sasTopArches}
      ${sasArches}
      ${sasCols}
      <g class="lights-layer" fill="var(--window-glow)">${sasLights}</g>
      ${sasDomes}
      ${clockTower}
      <rect x="372" y="738" width="280" height="6" fill="var(--c-stone2)"/>
    </g>`;
  const klTower = `<g>
      <ellipse class="lamp-glow" cx="1248" cy="466" rx="74" ry="90" opacity=".5"/>
      <rect x="1214" y="704" width="68" height="38" fill="var(--c-stone)"/>
      <rect x="1214" y="704" width="68" height="5" fill="var(--c-light)" opacity=".5"/>
      <path d="M1238 742 V722 Q 1248 710 1258 722 V742 Z" fill="var(--c-arch)"/>
      <g class="win-lit"><rect x="1220" y="724" width="10" height="8" rx="1.5"/><rect x="1264" y="724" width="10" height="8" rx="1.5"/></g>
      <path d="M1234 704 L1242 512 H1254 L1262 704 Z" fill="var(--c-steel)"/>
      <path d="M1234 704 L1242 512 H1246 L1240 704 Z" fill="var(--c-light)" opacity=".5"/>
      <path d="M1256 704 L1252 512 H1254 L1262 704 Z" fill="var(--c-steel2)" opacity=".8"/>
      <path d="M1238 690 H1258 M1240 640 H1256 M1241 590 H1255 M1242 546 H1254" stroke="var(--c-steel2)" stroke-width="3"/>
      <rect x="1212" y="484" width="72" height="30" rx="6" fill="var(--c-stone)"/>
      <rect x="1212" y="484" width="72" height="6" rx="3" fill="var(--c-light)" opacity=".5"/>
      <g class="win-glass"><rect x="1218" y="494" width="12" height="13" rx="2"/><rect x="1234" y="494" width="12" height="13" rx="2"/><rect x="1250" y="494" width="12" height="13" rx="2"/><rect x="1266" y="494" width="12" height="13" rx="2"/></g>
      <g class="win-lit"><rect x="1218" y="494" width="12" height="13" rx="2"/><rect x="1234" y="494" width="12" height="13" rx="2"/><rect x="1250" y="494" width="12" height="13" rx="2"/><rect x="1266" y="494" width="12" height="13" rx="2"/></g>
      <path d="M1218 484 C 1218 452 1236 442 1248 434 C 1260 442 1278 452 1278 484 Z" fill="var(--c-steel)"/>
      <path d="M1222 480 C 1224 458 1238 448 1248 440 C 1238 452 1230 462 1228 482 Z" fill="var(--c-light)" opacity=".45"/>
      <path d="M1238 452 H1258" stroke="var(--c-steel2)" stroke-width="2.6"/>
      <path d="M1246 434 V302" stroke="var(--c-steel2)" stroke-width="4"/>
      <path d="M1242 402 H1250 M1243 360 H1249 M1244 330 H1248" stroke="var(--c-steel)" stroke-width="3"/>
      <circle class="lamp" cx="1248" cy="300" r="4.6"/>
      <g class="win-lit"><rect x="1246" y="464" width="4" height="12" rx="1"/></g>
    </g>`;
  const hawker = (x, y, s, kind) => {
    const canopy = kind === 0 ? "var(--c-accent)" : "var(--c-accent3)";
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <ellipse cx="0" cy="3" rx="66" ry="7" fill="var(--c-dark)" opacity=".24"/>
      <rect x="-54" y="-40" width="108" height="40" rx="4" fill="var(--c-wood)"/>
      <rect x="-56" y="-42" width="112" height="26" fill="${canopy}"/>
      <path d="M-28 -42 V-16 M0 -42 V-16 M28 -42 V-16" stroke="var(--c-cream)" stroke-width="3"/>
      <circle cx="0" cy="-30" r="6" fill="none" stroke="var(--c-cream)" stroke-width="2.4"/>
      <path d="M-64 -42 H64 L46 -64 H-46 Z" fill="var(--c-roof)"/>
      <path d="M-64 -42 H64" stroke="var(--c-cream)" stroke-width="3.4" opacity=".7"/>
      <path d="M-38 -64 V-72 M0 -64 V-74 M38 -64 V-72" stroke="var(--c-roof2)" stroke-width="4"/>
      <ellipse class="lamp-glow" cx="-44" cy="-64" rx="24" ry="24"/><ellipse class="lamp-glow" cx="44" cy="-64" rx="24" ry="24"/>
      <ellipse cx="-44" cy="-64" rx="7" ry="9" fill="var(--c-accent2)"/><rect x="-48" y="-74" width="8" height="3" fill="var(--c-roof2)"/><rect x="-48" y="-55" width="8" height="3" fill="var(--c-roof2)"/>
      <ellipse cx="44" cy="-64" rx="7" ry="9" fill="var(--c-accent2)"/><rect x="40" y="-74" width="8" height="3" fill="var(--c-roof2)"/><rect x="40" y="-55" width="8" height="3" fill="var(--c-roof2)"/>
      <ellipse cx="-10" cy="-44" rx="12" ry="5" fill="var(--c-cream)"/><ellipse cx="12" cy="-44" rx="12" ry="5" fill="var(--c-cream)"/>
      <path d="M-12 -50 q 5 -10 0 -20 M10 -52 q 5 -10 0 -20" stroke="var(--c-light)" stroke-width="2.6" fill="none" opacity=".5" stroke-linecap="round"/>
      <circle cx="-42" cy="2" r="11" fill="var(--c-dark)"/><circle cx="-42" cy="2" r="4.6" fill="var(--c-light)"/>
      <circle cx="42" cy="2" r="11" fill="var(--c-dark)"/><circle cx="42" cy="2" r="4.6" fill="var(--c-light)"/>
    </g>`;
  };
  const flag = (x, base, h) => `<g transform="translate(${x} ${base})">
      <ellipse cx="0" cy="1" rx="12" ry="3" fill="var(--c-dark)" opacity=".22"/>
      <path d="M0 0 V-${h}" stroke="var(--c-light)" stroke-width="4.4" stroke-linecap="round"/>
      <path d="M2 -${h + 2} C 22 -${h + 12} 46 -${h + 2} 66 -${h + 10} V-${h + 48} C 46 -${h + 40} 22 -${h + 50} 2 -${h + 40} Z" fill="var(--c-flagW)"/>
      <g fill="var(--c-flagR)"><rect x="2" y="-${h + 30}" width="64" height="6"/><rect x="2" y="-${h + 18}" width="64" height="6"/><rect x="2" y="-${h + 6}" width="64" height="6"/></g>
      <path d="M2 -${h + 40} H34 V-${h + 20} H2 Z" fill="var(--c-flagB)"/>
      <circle cx="15" cy="-${h + 32}" r="5.4" fill="var(--c-flagY)"/><circle cx="18" cy="-${h + 32}" r="4.2" fill="var(--c-flagB)"/>
      <circle cx="13" cy="-${h + 14}" r="6.4" fill="var(--c-flagY)"/>
    </g>`;
  const bus = `<g transform="translate(330 886)">
      <ellipse cx="0" cy="4" rx="136" ry="9" fill="var(--c-dark)" opacity=".28"/>
      <rect x="-124" y="-70" width="248" height="66" rx="10" fill="var(--c-bus)"/>
      <rect x="-124" y="-46" width="248" height="12" fill="var(--c-cream)"/>
      <rect x="-124" y="-70" width="248" height="8" rx="4" fill="var(--c-light)" opacity=".35"/>
      <path d="M-116 -30 H116 V-4 H-116 Z" fill="var(--c-busCream)" opacity=".9"/>
      <g class="win-glass"><rect x="-108" y="-62" width="30" height="20" rx="3"/><rect x="-74" y="-62" width="30" height="20" rx="3"/><rect x="-40" y="-62" width="30" height="20" rx="3"/><rect x="-6" y="-62" width="30" height="20" rx="3"/><rect x="28" y="-62" width="30" height="20" rx="3"/><rect x="62" y="-62" width="30" height="20" rx="3"/><rect x="96" y="-62" width="18" height="20" rx="3"/></g>
      <g class="win-lit"><rect x="-108" y="-62" width="30" height="20" rx="3"/><rect x="-74" y="-62" width="30" height="20" rx="3"/><rect x="-40" y="-62" width="30" height="20" rx="3"/><rect x="-6" y="-62" width="30" height="20" rx="3"/><rect x="28" y="-62" width="30" height="20" rx="3"/><rect x="62" y="-62" width="30" height="20" rx="3"/></g>
      <path d="M-90 -30 V-4 M-22 -30 V-4 M46 -30 V-4" stroke="var(--c-bus)" stroke-width="3" opacity=".7"/>
      <rect x="-62" y="-82" width="112" height="12" rx="4" fill="var(--c-busCream)"/>
      <rect x="-46" y="-80" width="56" height="8" rx="2" fill="var(--c-accent2)"/>
      <path d="M-124 -18 H124" stroke="var(--c-dark)" stroke-width="3" opacity=".45"/>
      <circle cx="-84" cy="-2" r="17" fill="var(--c-dark)"/><circle cx="-84" cy="-2" r="8" fill="var(--c-stone2)"/>
      <circle cx="78" cy="-2" r="17" fill="var(--c-dark)"/><circle cx="78" cy="-2" r="8" fill="var(--c-stone2)"/>
      <circle class="lamp" cx="120" cy="-16" r="4.4"/><rect x="114" y="-22" width="12" height="8" rx="2" fill="var(--c-flagY)" opacity=".75"/>
      <path d="M-130 -36 H-124 V-10 H-130 Z" fill="var(--c-arch)"/>
    </g>`;
  const taxi = `<g transform="translate(1418 882) scale(-1 1)">
      <ellipse cx="0" cy="8" rx="74" ry="6" fill="var(--c-dark)" opacity=".25"/>
      <path d="M-68 0 C -70 -18 -64 -30 -48 -32 L -28 -50 C -8 -56 24 -56 42 -48 L 60 -32 C 72 -28 74 -16 70 0 Z" fill="var(--c-bus)"/>
      <path d="M-28 -48 C -10 -53 20 -53 38 -46 L 52 -32 H -42 Z" fill="var(--c-glass)"/>
      <path d="M-42 -32 H 52" stroke="var(--c-cream)" stroke-width="4"/>
      <rect x="-14" y="-64" width="28" height="9" rx="4" fill="var(--c-flagY)"/>
      <circle cx="-44" cy="2" r="12" fill="var(--c-dark)"/><circle cx="-44" cy="2" r="5.4" fill="var(--c-light)"/>
      <circle cx="44" cy="2" r="12" fill="var(--c-dark)"/><circle cx="44" cy="2" r="5.4" fill="var(--c-light)"/>
      <circle class="lamp" cx="68" cy="-12" r="4"/>
      <g class="win-lit"><rect x="-24" y="-46" width="14" height="11" rx="2"/><rect x="4" y="-46" width="14" height="11" rx="2"/></g>
    </g>`;
  let paving = "";
  for (let i = 0; i < 64; i += 1) {
    const py = 760 + random() * 160;
    const k = 0.7 + (py - 760) / 210;
    paving += `<ellipse cx="${n(-10 + random() * 1620)}" cy="${n(py)}" rx="${n((9 + random() * 12) * k)}" ry="${n((2 + random() * 2) * k)}" fill="var(--c-ground2)" opacity=".38"/>`;
  }
  let tiles = "";
  for (let i = 0; i < 7; i += 1) {
    const ty = 758 + i * 14;
    const hh = 10 + i * 1.6;
    tiles += `<path d="M-40 ${ty} H1640" stroke="var(--c-ground2)" stroke-width="${n(1.6 + i * 0.3)}" opacity=".34"/>`;
    for (let j = -1; j < 21; j += 1) {
      const tx = j * 82 + (i % 2) * 41;
      tiles += `<path d="M${tx} ${ty} l${n(-16 - i * 2)} ${n(hh)}" stroke="var(--c-light)" stroke-width="1.6" opacity=".2"/>`;
    }
  }
  let flowerRow = "";
  for (let i = 0; i < 16; i += 1) {
    const fx = i < 8 ? 120 + i * 26 : 1140 + (i - 8) * 34;
    const fy = i < 8 ? 760 + (i % 3) * 7 : 762 + (i % 3) * 6;
    flowerRow += `<circle cx="${fx}" cy="${fy}" r="3.8" fill="${i % 2 === 0 ? "var(--c-accent)" : "var(--c-accent2)"}"/><circle cx="${fx + 6}" cy="${fy + 3}" r="3" fill="${i % 3 === 0 ? "var(--c-accent3)" : "var(--c-accent)"}"/>`;
  }
  let jets = "";
  const jetColors = ["var(--c-accent3)", "var(--c-accent2)", "var(--c-accent)", "var(--c-light)", "var(--c-accent3)", "var(--c-accent2)", "var(--c-accent)", "var(--c-accent2)", "var(--c-accent3)"];
  for (let i = 0; i < 9; i += 1) {
    const fx = 704 + i * 24;
    const fh = 52 + (i % 2) * 26 + (i === 4 ? 18 : 0);
    jets += `<path d="M${fx} 812 Q ${fx + 6} ${812 - fh} ${fx + 14} 812" fill="none" stroke="${jetColors[i]}" stroke-width="4" stroke-linecap="round" opacity=".9"/>`;
  }
  let hibiscus = "";
  for (const [hx, hy] of [[150, 834], [188, 848], [226, 832], [256, 852], [1048, 838], [1086, 852], [1132, 834], [1176, 848], [1498, 820], [1536, 836], [606, 792], [1002, 794], [520, 816], [1082, 812]]) {
    hibiscus += `<ellipse cx="${hx}" cy="${hy}" rx="17" ry="7" fill="var(--c-leaf2)"/><circle cx="${hx - 5}" cy="${hy - 5}" r="4.8" fill="var(--c-accent)"/><circle cx="${hx + 5}" cy="${hy - 5}" r="4.8" fill="var(--c-accent)"/><circle cx="${hx}" cy="${hy - 1}" r="4.2" fill="var(--c-accent2)"/>`;
  }
  let petals = "";
  for (let i = 0; i < 24; i += 1) petals += `<ellipse cx="${n(40 + random() * 1520)}" cy="${n(800 + random() * 92)}" rx="${n(3 + random() * 2.6)}" ry="${n(1.4 + random() * 1.2)}" fill="var(--c-petal)" opacity=".8"/>`;
  let roadMarks = "";
  for (let i = 0; i < 9; i += 1) roadMarks += `<rect x="${n(-20 + i * 190)}" y="878" width="92" height="5" rx="2.4" fill="var(--c-roadLine)" opacity=".55"/>`;
  let zebra = "";
  for (let i = 0; i < 6; i += 1) zebra += `<rect x="${n(984 + i * 24)}" y="856" width="14" height="42" fill="var(--c-roadLine)" opacity=".78" transform="skewX(-10)"/>`;
  return `
  <g id="l-city-back">
    ${ridge([[-40, 650], [200, 606], [420, 630], [640, 590], [880, 624], [1100, 590], [1320, 616], [1500, 580], [1640, 606]], 800, "var(--c-far)")}
    ${hill([[-40, 704], [240, 678], [500, 692], [760, 674], [1000, 686], [1240, 652], [1440, 680], [1640, 688]], 800, "var(--c-hill)")}
    ${hill([[-40, 728], [300, 706], [620, 718], [900, 706], [1200, 714], [1480, 700], [1640, 710]], 800, "var(--c-hill2)", { opacity: 0.8 })}
    ${distant(-40, 250, 851)}
  </g>
  <g id="l-city-far">
    ${distant(236, 560, 852)}
    ${office(52, 610, 58, 132, "var(--c-mid2)", "var(--c-glass)", 861, "step")}
    ${office(118, 580, 66, 162, "var(--c-mid)", "var(--c-glass2)", 862, "flat")}
    ${office(190, 630, 50, 112, "var(--c-stone)", "var(--c-towerGlass)", 863, "slant")}
    ${office(286, 650, 78, 92, "var(--c-brick)", "var(--c-glass)", 864, "flat")}
    ${office(368, 596, 62, 146, "var(--c-stone)", "var(--c-towerGlass)", 865, "dome")}
    ${office(1016, 620, 72, 122, "var(--c-mid)", "var(--c-glass)", 866, "step")}
    ${office(1094, 588, 60, 154, "var(--c-stone)", "var(--c-glass2)", 867, "flat")}
    <g>
      <ellipse class="lamp-glow" cx="818" cy="500" rx="160" ry="230" opacity=".55"/>
      ${petronas(768, 900)}
      ${petronas(868, 960)}
      <rect x="804" y="498" width="28" height="17" rx="2" fill="var(--c-steel2)"/>
      <path d="M806 501 L830 512 M830 501 L806 512 M806 506 H830" stroke="var(--c-light)" stroke-width="2" opacity=".7"/>
      <path d="M804 506 L788 542 M832 506 L848 542" stroke="var(--c-steel2)" stroke-width="4" stroke-linecap="round"/>
      <g class="win-lit"><rect x="808" y="502" width="5" height="9"/><rect x="817" y="502" width="5" height="9"/><rect x="826" y="502" width="4" height="9"/></g>
      <g class="lights-layer" fill="var(--window-glow)"><rect x="762" y="736" width="12" height="6"/><rect x="778" y="736" width="12" height="6"/><rect x="858" y="736" width="12" height="6"/><rect x="874" y="736" width="12" height="6"/></g>
    </g>
    ${klTower}
    ${distant(1390, 1640, 853)}
    ${office(1470, 606, 58, 136, "var(--c-stone)", "var(--c-towerGlass)", 868, "step")}
    ${office(1534, 636, 62, 106, "var(--c-mid2)", "var(--c-glass)", 869, "flat")}
    <rect x="-40" y="734" width="1680" height="10" fill="var(--c-hill2)" opacity=".55"/>
  </g>
  <g id="l-city-mid">
    ${sas}
    ${brickRow(1338, 1616)}
    ${palm(318, 748, 0.56)}
    ${palm(1326, 746, 0.56)}
    ${leafTree(206, 748, 0.6)}
    ${leafTree(1636, 748, 0.62)}
  </g>
  <g id="l-city-near">
    ${lampPost(646, 760, 0.94, { side: 1 })}
    ${lampPost(954, 760, 0.94, { side: -1 })}
    ${lampPost(1250, 756, 0.88, { side: 1 })}
    ${person(688, 790, 0.72)}
    ${person(722, 792, 0.62, "var(--c-accent3)")}
    ${person(882, 790, 0.7, "var(--c-accent2)")}
    ${person(916, 792, 0.6)}
    ${person(500, 792, 0.68, "var(--c-brick)")}
    ${person(1046, 790, 0.66, "var(--c-accent)")}
  </g>
  <g id="l-city-front">
    <rect x="-40" y="742" width="1680" height="158" fill="var(--c-ground)"/>
    <rect x="-40" y="742" width="1680" height="8" fill="var(--c-stone2)"/>
    <rect x="-40" y="742" width="1680" height="3" fill="var(--c-light)" opacity=".55"/>
    <g>${tiles}</g>
    <g>${paving}</g>
    <rect x="-40" y="852" width="1680" height="52" fill="var(--c-road)"/>
    <rect x="-40" y="852" width="1680" height="4" fill="var(--c-stone2)"/>
    <rect x="-40" y="856" width="1680" height="3" fill="var(--c-light)" opacity=".3"/>
    <g>${roadMarks}</g>
    <g>${zebra}</g>
    <g>${petals}</g>
    <g>
      <ellipse cx="800" cy="832" rx="164" ry="34" fill="var(--c-stone2)"/>
      <ellipse cx="800" cy="828" rx="154" ry="29" fill="var(--c-stone)"/>
      <ellipse cx="800" cy="827" rx="142" ry="24" fill="var(--c-water)"/>
      <ellipse cx="800" cy="824" rx="132" ry="18" fill="var(--c-water2)" opacity=".5"/>
      <rect x="790" y="780" width="20" height="44" rx="3" fill="var(--c-stone)"/><rect x="790" y="780" width="7" height="44" fill="var(--c-light)" opacity=".6"/>
      <ellipse cx="800" cy="782" rx="34" ry="9" fill="var(--c-stone)"/><ellipse cx="800" cy="780" rx="30" ry="7" fill="var(--c-light)" opacity=".75"/>
      <ellipse cx="800" cy="772" rx="12" ry="8" fill="var(--c-stone)"/>
      <g>${jets}</g>
      <g>${hibiscus}</g>
      <g class="lamp-glow"><ellipse cx="800" cy="824" rx="140" ry="34"/></g>
      <g class="lamp" fill="var(--c-accent2)"><circle cx="700" cy="826" r="4"/><circle cx="754" cy="818" r="4"/><circle cx="846" cy="818" r="4"/><circle cx="900" cy="826" r="4"/></g>
    </g>
    <g>${flowerRow}</g>
    ${puddles([[600, 862, 40, 6], [700, 844, 30, 5], [1080, 846, 42, 6], [1260, 866, 36, 5]])}
    ${bus}
    ${taxi}
    ${hawker(486, 842, 0.92, 0)}
    ${hawker(1232, 802, 0.86, 1)}
    <g transform="translate(1118 802) scale(.9)">
      <ellipse cx="0" cy="2" rx="34" ry="5" fill="var(--c-dark)" opacity=".22"/>
      <rect x="-30" y="-16" width="60" height="16" rx="3" fill="var(--c-wood)"/>
      <circle cx="-18" cy="-20" r="8" fill="var(--c-leaf)"/><circle cx="0" cy="-24" r="9" fill="var(--c-accent2)"/><circle cx="16" cy="-19" r="8" fill="var(--c-accent)"/>
      <rect x="-26" y="-4" width="52" height="3" fill="var(--c-cream)" opacity=".5"/>
    </g>
    ${flag(624, 806, 150)}
    ${flag(976, 806, 150)}
    ${palm(78, 846, 0.94)}
    ${palm(1572, 842, 0.9, { flip: true })}
    ${blossomTree(566, 804, 0.78)}
    ${leafTree(1120, 800, 0.72)}
    ${leafTree(1608, 806, 0.68)}
    ${leafTree(34, 800, 0.62)}
    ${person(470, 856, 0.92, "var(--c-accent3)")}
    ${person(512, 858, 0.78, "var(--c-accent2)")}
    ${person(544, 860, 0.84)}
    ${person(744, 852, 0.86)}
    ${person(850, 862, 0.96, "var(--c-accent)")}
    ${person(886, 858, 0.82)}
    ${person(1040, 880, 0.98)}
    ${person(1074, 884, 0.84, "var(--c-accent2)")}
    ${person(1138, 882, 0.94, "var(--c-accent3)")}
    ${person(1176, 886, 0.74)}
    ${person(1284, 834, 0.88, "var(--c-brick)")}
    ${person(1320, 838, 0.74, "var(--c-accent2)")}
    ${person(1540, 796, 0.82, "var(--c-accent3)")}
    ${person(610, 892, 1.02, "var(--c-accent2)")}
    ${person(646, 896, 0.86)}
    ${person(1366, 824, 0.8)}
  </g>`;
}
function taipeiScooter(x, base, s, fill, flip = 1) {
  return `<g transform="translate(${n(x)} ${n(base)}) scale(${n(s * flip)} ${n(s)})">
    <ellipse cx="0" cy="3" rx="46" ry="6" fill="var(--c-dark)" opacity=".22"/>
    <circle cx="-30" cy="-9" r="12" fill="var(--c-dark)"/><circle cx="-30" cy="-9" r="5.5" fill="var(--c-light)"/>
    <circle cx="32" cy="-9" r="12" fill="var(--c-dark)"/><circle cx="32" cy="-9" r="5.5" fill="var(--c-light)"/>
    <path d="M-44 -14 C-34 -30 -14 -32 4 -26 L22 -24 C34 -24 42 -20 46 -14 L22 -10 H-20 Z" fill="${fill}"/>
    <path d="M-22 -26 C-8 -38 16 -38 30 -28 L18 -24 H-8 Z" fill="var(--c-dark)"/>
    <path d="M36 -24 L42 -56 L30 -58" fill="none" stroke="var(--c-dark)" stroke-width="5" stroke-linecap="round"/>
    <circle class="lamp" cx="48" cy="-28" r="4.5"/>
    <path d="M-16 -28 C-28 -34 -30 -46 -24 -54 L-8 -62 C2 -64 10 -58 12 -48 L14 -28 Z" fill="var(--c-cream)"/>
    <circle cx="-4" cy="-72" r="13" fill="var(--c-cream)"/>
    <path d="M-18 -74 C-18 -88 -4 -92 6 -88 C14 -84 16 -76 12 -68 L-6 -70 Z" fill="var(--c-red)"/>
    <path d="M-8 -42 L8 -54 L22 -50" fill="none" stroke="var(--c-cream)" stroke-width="7" stroke-linecap="round"/>
    <path d="M4 -62 C10 -66 14 -72 12 -80" fill="none" stroke="var(--c-red)" stroke-width="3.4" stroke-linecap="round"/>
  </g>`;
}

function taipeiLantern(x, y, s = 1) {
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${s})">
    <path d="M0 -24 V-15" stroke="var(--c-dark)" stroke-width="2"/>
    <ellipse class="lamp-glow" cx="0" cy="0" rx="26" ry="22"/>
    <ellipse cx="0" cy="0" rx="12" ry="15" fill="var(--c-red)"/>
    <ellipse cx="0" cy="0" rx="5" ry="14" fill="var(--c-red2)" opacity=".55"/>
    <rect x="-6" y="-17" width="12" height="4" rx="1.5" fill="var(--c-gold)"/>
    <rect x="-6" y="13" width="12" height="4" rx="1.5" fill="var(--c-gold)"/>
    <path d="M0 17 V29 M-4 21 V29 M4 21 V29" stroke="var(--c-gold)" stroke-width="2" stroke-linecap="round" fill="none"/>
    <ellipse class="lamp" cx="0" cy="0" rx="5" ry="7"/>
  </g>`;
}

function taipeiBackLayer() {
  const gondolas = [0.24, 0.52, 0.8].map((t) => {
    const gx = 372 + 418 * t;
    const gy = 560 - 74 * t;
    return `<g transform="translate(${n(gx)} ${n(gy)})"><path d="M0 0 V14" stroke="var(--c-dark)" stroke-width="2.4"/><rect x="-13" y="14" width="26" height="20" rx="5" fill="var(--c-red)"/><rect x="-9" y="17" width="18" height="9" rx="2" fill="var(--c-glass)"/><rect x="-13" y="24" width="26" height="4" fill="var(--c-gold)"/></g>`;
  }).join("");
  return `
  <g id="l-city-back">
    ${hill([[-40, 590], [160, 544], [340, 520], [520, 500], [700, 530], [880, 560], [1060, 540], [1260, 520], [1440, 548], [1640, 580]], 760, "var(--c-far)")}
    ${hill([[-40, 636], [220, 600], [430, 574], [640, 590], [860, 618], [1080, 600], [1300, 580], [1480, 604], [1640, 624]], 780, "var(--c-far2)", { opacity: 0.75 })}
    ${hill([[-40, 676], [180, 650], [380, 630], [560, 646], [760, 662], [980, 648], [1220, 628], [1420, 644], [1640, 660]], 790, "var(--c-hill)", { opacity: 0.9 })}
    ${hill([[-40, 712], [240, 692], [520, 700], [800, 716], [1080, 696], [1340, 690], [1640, 706]], 800, "var(--c-hill2)", { opacity: 0.92 })}
    <g fill="var(--c-hill3)" opacity=".5">
      <circle cx="150" cy="690" r="26"/><circle cx="196" cy="682" r="32"/><circle cx="248" cy="692" r="26"/>
      <circle cx="1220" cy="678" r="24"/><circle cx="1270" cy="668" r="30"/><circle cx="1322" cy="678" r="24"/>
      <circle cx="1480" cy="692" r="22"/><circle cx="1530" cy="684" r="28"/><circle cx="1584" cy="692" r="24"/>
    </g>
    <path d="M372 560 L790 486" stroke="var(--c-steel2)" stroke-width="2" fill="none" opacity=".85"/>
    <path d="M372 560 V602 M790 486 V522" stroke="var(--c-steel2)" stroke-width="3" opacity=".85"/>
    <path d="M372 560 L392 556 M790 486 L772 490" stroke="var(--c-steel2)" stroke-width="4" stroke-linecap="round"/>
    ${gondolas}
    <g fill="none" stroke="var(--c-dark)" stroke-width="2.4" stroke-linecap="round" opacity=".4">
      <path d="M226 214 q 8 -8 16 0 q 8 -8 16 0 M292 240 q 6 -6 12 0 q 6 -6 12 0 M1280 190 q 8 -8 16 0 q 8 -8 16 0 M1340 224 q 6 -6 12 0 q 6 -6 12 0 M900 168 q 7 -7 14 0 q 7 -7 14 0"/>
    </g>
  </g>
  <g id="l-city-far">
    ${skyline({ x: -20, end: 340, base: 746, minW: 30, maxW: 54, minH: 32, maxH: 86, fills: ["var(--c-far2)", "var(--c-mid2)"], win: true, winX: 14, winY: 20, seed: 511 })}
    ${skyline({ x: 1200, end: 1620, base: 746, minW: 30, maxW: 56, minH: 36, maxH: 104, fills: ["var(--c-far2)", "var(--c-mid)"], win: true, winX: 14, winY: 20, seed: 512 })}
    <rect x="-40" y="740" width="1680" height="14" fill="var(--c-far2)" opacity=".6"/>
  </g>`;
}

function taipeiTower() {
  const cx = 1010;
  let towerBody = "";
  let towerGlass = "";
  let towerLit = "";
  let towerMullions = "";
  for (let i = 0; i < 8; i += 1) {
    const yb = 706 - i * 43;
    const yt = yb - 43;
    const hb = 58 - i * 3.3;
    const ht = hb + 9;
    const d = `M${n(cx - hb)} ${yb} L${n(cx - ht)} ${yt + 1} L${n(cx + ht)} ${yt + 1} L${n(cx + hb)} ${yb} Z`;
    towerBody += `<path d="${d}" fill="var(--c-tower)"/>`;
    towerBody += `<path d="M${n(cx)} ${yb} L${n(cx)} ${yt + 1} L${n(cx + ht)} ${yt + 1} L${n(cx + hb)} ${yb} Z" fill="var(--c-tower2)" opacity=".64"/>`;
    towerBody += `<path d="M${n(cx - hb + 4)} ${yb} L${n(cx - ht + 4)} ${yt + 2} L${n(cx - ht + 13)} ${yt + 2} L${n(cx - hb + 13)} ${yb} Z" fill="var(--c-tower3)" opacity=".52"/>`;
    towerBody += `<path d="M${n(cx - ht + 16)} ${yt + 7} L${n(cx - ht + 25)} ${yt + 7} L${n(cx - hb + 24)} ${yb - 8} L${n(cx - hb + 15)} ${yb - 8} Z" fill="var(--c-tower3)" opacity=".66"/>`;
    towerBody += `<path d="M${n(cx + ht - 21)} ${yt + 7} L${n(cx + ht - 13)} ${yt + 7} L${n(cx + hb - 12)} ${yb - 8} L${n(cx + hb - 20)} ${yb - 8} Z" fill="var(--c-tower2)" opacity=".55"/>`;
    towerBody += `<circle cx="${cx}" cy="${yt + 9}" r="3.4" fill="var(--c-gold)" opacity=".9"/>`;
    towerBody += `<rect x="${n(cx - ht - 2.5)}" y="${n(yt - 4)}" width="${n(ht * 2 + 5)}" height="4.6" rx="1.6" fill="var(--c-light)" opacity=".78"/>`;
    towerBody += `<rect x="${n(cx - hb - 1.5)}" y="${n(yb - 3.6)}" width="${n(hb * 2 + 3)}" height="3.6" rx="1.4" fill="var(--c-tower2)"/>`;
    for (let k = 1; k <= 3; k += 1) {
      const f = k / 4;
      towerMullions += `M${n(cx - hb + hb * 2 * f)} ${yb - 4} L${n(cx - ht + ht * 2 * f)} ${yt + 3} `;
    }
    const bandW = ht * 2 - 24;
    towerGlass += `<rect class="win-glass" x="${n(cx - bandW / 2)}" y="${n(yt + 12)}" width="${n(bandW)}" height="7" rx="1.5"/><rect class="win-glass" x="${n(cx - bandW / 2 + 4)}" y="${n(yt + 27)}" width="${n(bandW - 8)}" height="5" rx="1.5"/>`;
    towerLit += `<rect class="win-lit" x="${n(cx - bandW / 2)}" y="${n(yt + 12)}" width="${n(bandW)}" height="7" rx="1.5"/><rect class="win-lit" x="${n(cx - bandW / 2 + 4)}" y="${n(yt + 27)}" width="${n(bandW - 8)}" height="5" rx="1.5"/>`;
  }
  return `
    <g>
      <ellipse class="lamp-glow" cx="${cx}" cy="540" rx="200" ry="230"/>
      <rect x="912" y="704" width="196" height="46" fill="var(--c-stone)"/>
      <rect x="912" y="704" width="196" height="5" fill="var(--c-light)" opacity=".65"/>
      <rect x="912" y="709" width="196" height="3" fill="var(--c-dark)" opacity=".18"/>
      <rect x="932" y="686" width="156" height="20" fill="var(--c-mid)"/>
      <rect x="932" y="686" width="156" height="4" fill="var(--c-light)" opacity=".55"/>
      <rect x="932" y="702" width="156" height="3" fill="var(--c-dark)" opacity=".22"/>
      <rect x="924" y="712" width="5" height="28" rx="1.5" fill="var(--c-gold)" opacity=".85"/>
      <rect x="1091" y="712" width="5" height="28" rx="1.5" fill="var(--c-gold)" opacity=".85"/>
      <rect x="942" y="716" width="14" height="34" fill="var(--c-tower)" opacity=".85"/>
      <rect x="1064" y="716" width="14" height="34" fill="var(--c-tower)" opacity=".85"/>
      <path d="M962 750 V728 Q979 712 996 728 V750 Z" fill="var(--c-tower2)"/>
      <path d="M1024 750 V728 Q1041 712 1058 728 V750 Z" fill="var(--c-tower2)"/>
      <path d="M965 750 V729 Q979 716 993 729 V750 Z" fill="var(--c-glass)"/>
      <path d="M1027 750 V729 Q1041 716 1055 729 V750 Z" fill="var(--c-glass)"/>
      <path d="M1000 750 V722 Q1010 708 1020 722 V750 Z" fill="var(--c-arch)" opacity=".85"/>
      <path d="M1003 750 V724 Q1010 713 1017 724 V750 Z" fill="var(--c-gold)" opacity=".75"/>
      <g class="win-lit"><path d="M965 750 V729 Q979 716 993 729 V750 Z"/><path d="M1027 750 V729 Q1041 716 1055 729 V750 Z"/><path d="M1003 750 V724 Q1010 713 1017 724 V750 Z"/></g>
      <path d="M962 750 V728 Q979 712 996 728 V750 M1024 750 V728 Q1041 712 1058 728 V750 M979 716 V748 M1041 716 V748" fill="none" stroke="var(--c-steel)" stroke-width="2.4"/>
      <rect x="896" y="750" width="228" height="5" rx="2" fill="var(--c-light)" opacity=".6"/>
      <rect x="906" y="745" width="208" height="4" rx="2" fill="var(--c-light)" opacity=".45"/>
      ${towerBody}
      <g>${towerGlass}</g>
      <g class="lights-layer">${towerLit}</g>
      <path d="${towerMullions}" fill="none" stroke="var(--c-tower3)" stroke-width="1.8" opacity=".55" stroke-linecap="round"/>
      <path d="M${cx - 34} 362 L${cx - 26} 340 H${cx + 26} L${cx + 34} 362 Z" fill="var(--c-tower)"/>
      <path d="M${cx} 362 L${cx} 340 H${cx + 26} L${cx + 34} 362 Z" fill="var(--c-tower2)" opacity=".5"/>
      <path d="M${cx - 26} 340 L${cx - 16} 316 H${cx + 16} L${cx + 26} 340 Z" fill="var(--c-tower2)"/>
      <rect x="${cx - 32}" y="337" width="64" height="4.4" rx="1.6" fill="var(--c-light)" opacity=".72"/>
      <rect x="${cx - 22}" y="313" width="44" height="4.4" rx="1.6" fill="var(--c-light)" opacity=".72"/>
      <path d="M${cx - 13} 316 L${cx - 8} 286 H${cx + 8} L${cx + 13} 316 Z" fill="var(--c-tower3)"/>
      <path d="M${cx - 6} 286 L${cx - 2.6} 192 H${cx + 2.6} L${cx + 6} 286 Z" fill="var(--c-steel)"/>
      <path d="M${cx} 192 V168" stroke="var(--c-steel)" stroke-width="3"/>
      <ellipse class="lamp-glow" cx="${cx}" cy="166" rx="26" ry="26"/>
      <circle class="lamp" cx="${cx}" cy="166" r="5"/>
      <g class="lights-layer"><rect x="${cx - 2.4}" y="372" width="4.8" height="326" fill="var(--c-light)" opacity=".55"/><rect x="${cx - 20}" y="350" width="40" height="3" fill="var(--c-gold)"/><rect x="${cx - 26}" y="338" width="52" height="3" fill="var(--c-gold)"/></g>
    </g>`;
}

function taipeiTemple() {
  const cxT = 546;
  const baseT = 746;
  const hw = 164;
  let temple = `<ellipse cx="${cxT}" cy="${baseT}" rx="${hw + 22}" ry="8" fill="var(--c-dark)" opacity=".2"/>`;
  temple += `<rect x="${cxT - hw}" y="${baseT - 70}" width="${hw * 2}" height="70" fill="var(--c-red2)"/>`;
  temple += `<rect x="${cxT - hw}" y="${baseT - 70}" width="${hw * 2}" height="5" fill="var(--c-light)" opacity=".22"/>`;
  temple += `<rect x="${cxT - hw + 16}" y="${baseT - 58}" width="${hw * 2 - 32}" height="46" fill="var(--c-arch)" opacity=".85"/>`;
  let lattice = "";
  for (let i = 0; i < 9; i += 1) {
    const lx = cxT - hw + 30 + i * ((hw * 2 - 60) / 8);
    lattice += `M${n(lx)} ${baseT - 56} v42 M${n(lx - 7)} ${baseT - 35} h14 `;
  }
  temple += `<path d="${lattice}" stroke="var(--c-gold)" stroke-width="1.6" opacity=".5" fill="none"/>`;
  for (let i = 0; i < 6; i += 1) {
    const colX = cxT - hw + 10 + i * ((hw * 2 - 20) / 5);
    temple += `<rect x="${n(colX - 4.5)}" y="${baseT - 66}" width="9" height="66" fill="var(--c-red)"/>`;
    temple += `<rect x="${n(colX - 7)}" y="${baseT - 68}" width="14" height="5" rx="1.5" fill="var(--c-gold)"/>`;
    temple += `<rect x="${n(colX - 7)}" y="${baseT - 6}" width="14" height="6" rx="1.5" fill="var(--c-stone2)"/>`;
  }
  temple += `<path d="M${cxT - hw - 26} ${baseT - 68} Q${cxT - hw - 4} ${baseT - 74} ${cxT - hw + 4} ${baseT - 86} L${cxT - hw * 0.6} ${baseT - 118} H${cxT + hw * 0.6} L${cxT + hw - 4} ${baseT - 86} Q${cxT + hw + 4} ${baseT - 74} ${cxT + hw + 26} ${baseT - 68} L${cxT + hw + 14} ${baseT - 62} H${cxT - hw - 14} Z" fill="var(--c-roof)"/>`;
  temple += `<path d="M${cxT - hw - 12} ${baseT - 66} H${cxT + hw + 12}" stroke="var(--c-roof2)" stroke-width="3" opacity=".65"/>`;
  temple += `<rect x="${cxT - hw * 0.56}" y="${baseT - 136}" width="${hw * 1.12}" height="22" fill="var(--c-red2)"/>`;
  temple += `<rect x="${cxT - hw * 0.56}" y="${baseT - 136}" width="${hw * 1.12}" height="4" fill="var(--c-light)" opacity=".2"/>`;
  temple += `<rect x="${cxT - hw * 0.3}" y="${baseT - 127}" width="${hw * 0.6}" height="12" fill="var(--c-arch)" opacity=".8"/>`;
  temple += `<path d="M${cxT - hw - 8} ${baseT - 132} Q${cxT - hw + 10} ${baseT - 137} ${cxT - hw + 16} ${baseT - 145} L${cxT - hw * 0.34} ${baseT - 170} H${cxT + hw * 0.34} L${cxT + hw - 16} ${baseT - 145} Q${cxT + hw - 10} ${baseT - 137} ${cxT + hw + 8} ${baseT - 132} L${cxT + hw - 2} ${baseT - 128} H${cxT - hw + 2} Z" fill="var(--c-roof)"/>`;
  temple += `<path d="M${cxT - hw + 4} ${baseT - 130} H${cxT + hw - 4}" stroke="var(--c-roof2)" stroke-width="2.6" opacity=".6"/>`;
  let tiles = "";
  for (let i = -5; i <= 5; i += 1) tiles += `M${n(cxT + i * 17)} ${baseT - 114} L${n(cxT + i * 22)} ${baseT - 90} `;
  temple += `<path d="${tiles}" stroke="var(--c-roof2)" stroke-width="1.8" opacity=".5" fill="none"/>`;
  temple += `<path d="M${cxT - hw * 0.34} ${baseT - 170} H${cxT + hw * 0.34}" stroke="var(--c-gold)" stroke-width="4"/>`;
  temple += `<path d="M${cxT - hw * 0.34} ${baseT - 172} q -10 -2 -14 -12 M${cxT + hw * 0.34} ${baseT - 172} q 10 -2 14 -12" fill="none" stroke="var(--c-gold)" stroke-width="4" stroke-linecap="round"/>`;
  temple += `<circle cx="${cxT}" cy="${baseT - 176}" r="6.5" fill="var(--c-gold)"/>`;
  for (const lx of [cxT - hw + 6, cxT - hw * 0.34, cxT + hw * 0.34, cxT + hw - 6]) {
    temple += `<path d="M${n(lx)} ${baseT - 62} v8" stroke="var(--c-dark)" stroke-width="2"/>` + taipeiLantern(lx, baseT - 42, 0.8);
  }
  return temple;
}

function taipeiBlocks() {
  let blocks = "";
  const segments = [[14, 322, 40, 74, 84, 150, 401], [1184, 1602, 42, 72, 100, 196, 601]];
  const fills = ["var(--c-stone)", "var(--c-sand)", "var(--c-mid)", "var(--c-brick)", "var(--c-cream)", "var(--c-mid2)", "var(--c-jade)"];
  const signFills = ["var(--c-red)", "var(--c-gold)", "var(--c-water)", "var(--c-brick)", "var(--c-roof)", "var(--c-teal)"];
  for (const [startX, endX, minW, maxW, minH, maxH, seed] of segments) {
    const bRandom = rng(seed);
    let bx = startX;
    let bi = 0;
    while (bx < endX) {
      const w = Math.min(minW + bRandom() * (maxW - minW), endX - bx + 6);
      if (w < 22) break;
      const h = minH + bRandom() * (maxH - minH);
      const top = 746 - h;
      const fill = fills[(bi + seed) % fills.length];
      let block = `<rect x="${n(bx)}" y="${n(top)}" width="${n(w)}" height="${n(h)}" fill="${fill}"/>`;
      block += `<rect x="${n(bx + w * 0.78)}" y="${n(top)}" width="${n(w * 0.22)}" height="${n(h)}" fill="var(--c-dark)" opacity=".12"/>`;
      block += `<rect x="${n(bx)}" y="${n(top)}" width="${n(w)}" height="3" fill="var(--c-light)" opacity=".55"/>`;
      if (bi % 3 === 0) block += `<rect x="${n(bx + 3)}" y="${n(top + 3)}" width="${n(w - 6)}" height="5" fill="var(--c-light)" opacity=".3"/>`;
      const cols = Math.max(2, Math.floor(w / 13));
      const rows = Math.max(3, Math.floor(h / 19));
      block += facade(bx + 3, top + 9, w - 6, h - 15, { cols, rows, mx: 2, my: 3, gx: 3, gy: 4, lit: 0.36, seed: seed + bi });
      block += `<g class="lights-layer">${facade(bx + 3, top + 9, w - 6, h - 15, { cols, rows, mx: 2, my: 3, gx: 3, gy: 4, lit: 0.72, seed: seed + 50 + bi })}</g>`;
      let bands = "";
      for (let fy = top + 24; fy < 738; fy += 22) bands += `M${n(bx + 2)} ${n(fy)} H${n(bx + w - 2)} `;
      block += `<path d="${bands}" stroke="var(--c-dark)" stroke-width="1.2" opacity=".14" fill="none"/>`;
      if (bi % 2 === 0) {
        const tx = bx + w * 0.24;
        block += `<rect x="${n(tx)}" y="${n(top - 17)}" width="16" height="17" rx="2" fill="var(--c-steel2)"/><rect x="${n(tx + 2)}" y="${n(top - 13)}" width="12" height="2" fill="var(--c-dark)" opacity=".35"/><path d="M${n(tx + 3)} ${n(top)} v-6 M${n(tx + 13)} ${n(top)} v-6" stroke="var(--c-steel2)" stroke-width="2.4"/>`;
      } else {
        block += `<rect x="${n(bx + 8)}" y="${n(top - 12)}" width="${n(Math.min(34, w - 14))}" height="12" rx="1.5" fill="var(--c-roof)"/><rect x="${n(bx + 10)}" y="${n(top - 9)}" width="${n(Math.min(30, w - 18))}" height="4" fill="var(--c-light)" opacity=".4"/><path d="M${n(bx + w * 0.62)} ${n(top)} v-10 M${n(bx + w * 0.7)} ${n(top)} v-10 M${n(bx + w * 0.62)} ${n(top - 7)} h${n(w * 0.08)}" stroke="var(--c-steel2)" stroke-width="2"/>`;
      }
      if (bi % 3 === 1) {
        block += `<path d="M${n(bx + w * 0.18)} ${n(top - 13)} v13 M${n(bx + w * 0.18 + 22)} ${n(top - 13)} v13 M${n(bx + w * 0.18)} ${n(top - 10)} h22" stroke="var(--c-steel2)" stroke-width="2.4" fill="none"/>`;
      }
      if (bi % 2 === 0) {
        const sx = bx + w - 15;
        const sy = top + 13 + bRandom() * Math.max(4, h * 0.3);
        const sf = signFills[(bi + seed) % signFills.length];
        block += `<rect x="${n(sx)}" y="${n(sy)}" width="11" height="48" rx="2" fill="${sf}"/><rect x="${n(sx)}" y="${n(sy)}" width="11" height="48" rx="2" fill="none" stroke="var(--c-light)" stroke-width="1.4" opacity=".6"/>`;
        block += `<g fill="var(--c-light)" opacity=".9"><rect x="${n(sx + 2.7)}" y="${n(sy + 5)}" width="5.6" height="4" rx="1"/><rect x="${n(sx + 2.7)}" y="${n(sy + 12)}" width="5.6" height="4" rx="1"/><rect x="${n(sx + 2.7)}" y="${n(sy + 19)}" width="5.6" height="4" rx="1"/><rect x="${n(sx + 2.7)}" y="${n(sy + 26)}" width="5.6" height="4" rx="1"/><rect x="${n(sx + 2.7)}" y="${n(sy + 33)}" width="5.6" height="4" rx="1"/></g>`;
        block += `<ellipse class="lamp-glow" cx="${n(sx + 5.5)}" cy="${n(sy + 20)}" rx="20" ry="26"/>`;
      }
      if (bi % 4 === 2) {
        block += `<path d="M${n(bx + 2)} 726 H${n(bx + w - 2)} L${n(bx + w - 4)} 738 H${n(bx + 4)} Z" fill="var(--c-red2)" opacity=".85"/><path d="M${n(bx + 2)} 726 H${n(bx + w - 2)}" stroke="var(--c-light)" stroke-width="2" opacity=".55"/>`;
        block += `<g class="win-lit"><rect x="${n(bx + 5)}" y="729" width="${n(w - 10)}" height="7" rx="1"/></g>`;
      }
      blocks += block;
      bx += w + 3 + bRandom() * 5;
      bi += 1;
    }
  }
  return blocks;
}

function taipeiStreet() {
  const random = rng(808);
  let cobbles = "";
  for (let i = 0; i < 70; i += 1) {
    const sx = -20 + random() * 1640;
    const sy = 756 + random() * 42;
    cobbles += `<ellipse cx="${n(sx)}" cy="${n(sy)}" rx="${n(8 + random() * 9)}" ry="${n(1.6 + (sy - 756) * 0.05)}" fill="var(--c-ground2)" opacity=".45"/>`;
  }
  let rails = "";
  for (let rx = 0; rx <= 1600; rx += 56) rails += `<rect x="${rx}" y="793" width="3.4" height="13" fill="var(--c-steel)"/><circle cx="${rx + 1.7}" cy="792" r="4" fill="var(--c-steel2)"/>`;
  let crosswalk = "";
  for (let i = 0; i < 9; i += 1) crosswalk += `<rect x="${666 + i * 22}" y="768" width="12" height="22" rx="2" fill="var(--c-light)" opacity=".55"/>`;
  const lanternRow = (x1, x2, y1, sag, count, scale) => {
    const mx = (x1 + x2) / 2;
    let row = `<path d="M${x1} ${y1} Q${mx} ${y1 + sag} ${x2} ${y1}" fill="none" stroke="var(--c-dark)" stroke-width="2.4" opacity=".7"/>`;
    row += `<rect x="${x1 - 4}" y="${y1}" width="8" height="${748 - y1}" rx="3" fill="var(--c-dark)"/><rect x="${x2 - 4}" y="${y1}" width="8" height="${748 - y1}" rx="3" fill="var(--c-dark)"/>`;
    row += `<circle cx="${x1}" cy="${y1 - 2}" r="5" fill="var(--c-gold)"/><circle cx="${x2}" cy="${y1 - 2}" r="5" fill="var(--c-gold)"/>`;
    for (let i = 1; i <= count; i += 1) {
      const t = i / (count + 1);
      const lx = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * mx + t * t * x2;
      const ly = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (y1 + sag) + t * t * y1;
      row += taipeiLantern(lx, ly + 18 * scale, scale);
    }
    return row;
  };
  const lanternString = lanternRow(122, 424, 660, 56, 5, 0.68) + lanternRow(904, 1116, 664, 62, 6, 0.72) + lanternRow(1170, 1420, 656, 58, 6, 0.7);
  const planters = [494, 860, 1114].map((px) => `<g transform="translate(${px} 782)"><ellipse cx="24" cy="6" rx="30" ry="4" fill="var(--c-dark)" opacity=".2"/><rect x="0" y="-8" width="48" height="13" rx="3" fill="var(--c-stone2)"/><rect x="0" y="-8" width="48" height="4" rx="2" fill="var(--c-light)" opacity=".55"/><circle cx="12" cy="-14" r="8" fill="var(--c-roof)"/><circle cx="26" cy="-18" r="10" fill="var(--c-roof2)"/><circle cx="38" cy="-13" r="7" fill="var(--c-roof)"/><circle cx="18" cy="-22" r="3" fill="var(--c-red)"/><circle cx="32" cy="-24" r="3" fill="var(--c-gold)"/><circle cx="42" cy="-17" r="2.6" fill="var(--c-cream)"/></g>`).join("");
  let sidewalkJoints = "";
  for (let jx = -20; jx < 1640; jx += 84) sidewalkJoints += `M${jx} 752 L${jx - 14} 766 `;
  const stall = `<g transform="translate(1310 784)">
    <ellipse cx="0" cy="6" rx="92" ry="8" fill="var(--c-dark)" opacity=".22"/>
    <rect x="-78" y="-44" width="156" height="44" rx="3" fill="var(--c-wood)"/>
    <rect x="-78" y="-44" width="156" height="5" fill="var(--c-light)" opacity=".3"/>
    <path d="M-88 -44 H88 L72 -74 H-72 Z" fill="var(--c-cream)"/>
    <path d="M-64 -74 L-74 -44 H-48 L-44 -74 Z M-18 -74 L-20 -44 H6 L4 -74 Z M28 -74 L32 -44 H58 L50 -74 Z" fill="var(--c-red)"/>
    <path d="M-88 -44 H88" stroke="var(--c-dark)" stroke-width="3" opacity=".4"/>
    <g transform="translate(-40 -26)">
      <path d="M-12 -28 H12 L8 4 H-8 Z" fill="var(--c-cream)"/>
      <path d="M-13 -28 H13" stroke="var(--c-light)" stroke-width="4" stroke-linecap="round"/>
      <path d="M3 -30 L9 -52" stroke="var(--c-red)" stroke-width="4" stroke-linecap="round"/>
      <circle cx="-4" cy="-6" r="2.6" fill="var(--c-arch)"/><circle cx="2" cy="-12" r="2.6" fill="var(--c-arch)"/><circle cx="-1" cy="-1" r="2.6" fill="var(--c-arch)"/>
    </g>
    <g transform="translate(30 -26)">
      <rect x="-34" y="-10" width="68" height="16" rx="7" fill="var(--c-dark)"/>
      <g fill="var(--c-gold)"><circle cx="-22" cy="-2" r="5"/><circle cx="-8" cy="-2" r="5"/><circle cx="6" cy="-2" r="5"/><circle cx="20" cy="-2" r="5"/></g>
    </g>
    <path d="M-28 -50 q 7 -12 0 -24 M-6 -52 q 7 -12 0 -26 M16 -50 q 7 -12 0 -24 M38 -50 q 6 -10 0 -20" stroke="var(--c-light)" stroke-width="2.8" fill="none" opacity=".5" stroke-linecap="round"/>
    <path d="M70 -74 V-104" stroke="var(--c-dark)" stroke-width="3.6"/>
    <path d="M70 -102 L112 -92 L70 -82 Z" fill="var(--c-red)"/>
    <circle cx="-60" cy="-60" r="7" fill="var(--c-red)"/><rect x="-64" y="-72" width="8" height="5" rx="1.5" fill="var(--c-gold)"/>
    <circle cx="62" cy="-60" r="7" fill="var(--c-red)"/><rect x="58" y="-72" width="8" height="5" rx="1.5" fill="var(--c-gold)"/>
    <ellipse class="lamp-glow" cx="0" cy="-38" rx="64" ry="36"/>
  </g>`;
  return `
  <g id="l-city-near">
    <rect x="-40" y="750" width="1680" height="58" fill="var(--c-ground)"/>
    <rect x="-40" y="750" width="1680" height="6" fill="var(--c-light)" opacity=".35"/>
    <path d="M-40 766 H1640" stroke="var(--c-light)" stroke-width="2.4" opacity=".4"/>
    <path d="${sidewalkJoints}" stroke="var(--c-ground2)" stroke-width="1.6" opacity=".5" fill="none"/>
    <rect x="-40" y="766" width="1680" height="26" fill="var(--c-ground2)"/>
    <g>${cobbles}</g>
    <path d="M-20 779 H1620" stroke="var(--c-light)" stroke-width="3" stroke-dasharray="26 24" opacity=".5"/>
    ${crosswalk}
    <rect x="-40" y="790" width="1680" height="18" fill="var(--c-ground)"/>
    <path d="M-40 790 H1640" stroke="var(--c-light)" stroke-width="2.4" opacity=".45"/>
    <rect x="-40" y="791" width="1680" height="3.4" fill="var(--c-steel)"/>
    <rect x="-40" y="798" width="1680" height="2.4" fill="var(--c-steel2)" opacity=".8"/>
    ${rails}
    ${puddles([[560, 780, 34, 4.6], [880, 782, 42, 5.2], [1180, 778, 30, 4.2], [1440, 784, 38, 4.8]])}
    ${lanternString}
    ${stall}
    ${planters}
    ${roundTree(92, 780, 0.72)}
    ${roundTree(196, 782, 0.58)}
    ${roundTree(1170, 778, 0.62)}
    ${roundTree(1566, 780, 0.7)}
    ${blossomTree(1504, 782, 0.62)}
    ${lampPost(330, 766, 0.92, { side: 1 })}
    ${lampPost(1226, 766, 0.92, { side: -1 })}
    ${lampPost(742, 766, 0.84, { side: 1 })}
    ${taipeiScooter(430, 795, 0.82, "var(--c-red)", 1)}
    ${taipeiScooter(600, 796, 0.86, "var(--c-cream)", -1)}
    ${taipeiScooter(1460, 795, 0.82, "var(--c-arch)", -1)}
    ${person(252, 780, 0.8)}
    ${person(286, 782, 0.68, "var(--c-red)")}
    ${person(360, 782, 0.78, "var(--c-roof2)")}
    ${person(944, 780, 0.76)}
    ${person(976, 782, 0.64, "var(--c-gold)")}
    ${person(1060, 794, 0.8, "var(--c-steel2)")}
    ${person(1100, 794, 0.7, "var(--c-red)")}
    ${person(1140, 780, 0.72, "var(--c-teal)")}
    ${person(1236, 780, 0.72)}
    ${person(1272, 782, 0.6, "var(--c-brick)")}
    ${person(1440, 780, 0.7, "var(--c-roof2)")}
    ${person(1548, 782, 0.64, "var(--c-red)")}
  </g>`;
}

function taipeiWater() {
  let shimmer = "";
  const lines = [[110, 832, 78], [260, 852, 92], [470, 880, 70], [640, 840, 84], [820, 872, 96], [1160, 836, 86], [1320, 866, 78], [1470, 842, 92], [1560, 884, 60]];
  lines.forEach(([sx, sy, len], index) => {
    shimmer += `<path class="water-shimmer" style="--delay:-${(0.8 + index * 0.6).toFixed(1)}s" d="M${sx} ${sy} H${sx + len}"/>`;
  });
  return `
  <g id="l-city-front">
    <rect x="-40" y="808" width="1680" height="98" fill="var(--c-water)"/>
    <rect x="-40" y="858" width="1680" height="48" fill="var(--c-water2)" opacity=".5"/>
    <path d="M-40 810 H1640" stroke="var(--c-light)" stroke-width="2.6" opacity=".4"/>
    <path d="M-40 836 Q 220 832 460 837 T 940 836 T 1380 838 T 1640 834" fill="none" stroke="var(--c-water2)" stroke-width="2.4" opacity=".35"/>
    <path d="M-40 872 Q 280 866 560 873 T 1100 872 T 1640 870" fill="none" stroke="var(--c-water2)" stroke-width="2.6" opacity=".3"/>
    <g fill="none" stroke="var(--water-shine)" stroke-width="2.4" stroke-linecap="round" opacity=".5">${shimmer}</g>
    <g opacity=".28">
      <rect x="994" y="822" width="32" height="40" rx="12" fill="var(--c-tower)"/>
      <rect x="1004" y="866" width="12" height="30" rx="6" fill="var(--c-tower)"/>
      <rect x="560" y="822" width="60" height="24" rx="8" fill="var(--c-red2)"/>
      <rect x="1180" y="822" width="46" height="34" rx="8" fill="var(--c-mid2)"/>
    </g>
    <g class="lights-layer">
      <rect x="1002" y="822" width="5" height="76" rx="2.5" fill="var(--c-gold)" opacity=".6"/>
      <rect x="1014" y="822" width="4" height="58" rx="2" fill="var(--c-gold)" opacity=".5"/>
      <rect x="432" y="822" width="4" height="30" rx="2" fill="var(--c-gold)" opacity=".35"/>
      <rect x="556" y="822" width="4" height="32" rx="2" fill="var(--c-gold)" opacity=".35"/>
      <rect x="742" y="822" width="5" height="42" rx="2.5" fill="var(--c-gold)" opacity=".4"/>
      <rect x="1192" y="822" width="4" height="36" rx="2" fill="var(--c-gold)" opacity=".35"/>
      <rect x="1276" y="822" width="4" height="28" rx="2" fill="var(--c-gold)" opacity=".3"/>
      <rect x="1474" y="822" width="4" height="34" rx="2" fill="var(--c-gold)" opacity=".32"/>
    </g>
    <ellipse id="l-lake-reflection" cx="0" cy="852" rx="62" ry="80" fill="url(#l-glow-reflection)"/>
    <g transform="translate(430 860)">
      <g class="city-bob" style="--bob-dur:7s">
        <ellipse cx="0" cy="20" rx="140" ry="8" fill="var(--c-water2)" opacity=".55"/>
        <path d="M-132 -2 H130 L112 18 H-114 Z" fill="var(--c-cream)"/>
        <path d="M-132 -2 H130 L126 4 H-128 Z" fill="var(--c-red)"/>
        <rect x="-104" y="-34" width="190" height="32" rx="4" fill="var(--c-light)"/>
        <g class="win-glass"><rect x="-96" y="-27" width="24" height="16" rx="2"/><rect x="-66" y="-27" width="24" height="16" rx="2"/><rect x="-36" y="-27" width="24" height="16" rx="2"/><rect x="-6" y="-27" width="24" height="16" rx="2"/><rect x="24" y="-27" width="24" height="16" rx="2"/><rect x="54" y="-27" width="24" height="16" rx="2"/></g>
        <g class="win-lit"><rect x="-96" y="-27" width="24" height="16" rx="2"/><rect x="-66" y="-27" width="24" height="16" rx="2"/><rect x="-36" y="-27" width="24" height="16" rx="2"/><rect x="-6" y="-27" width="24" height="16" rx="2"/><rect x="24" y="-27" width="24" height="16" rx="2"/><rect x="54" y="-27" width="24" height="16" rx="2"/></g>
        <rect x="-88" y="-50" width="150" height="18" rx="3" fill="var(--c-light)"/>
        <rect x="-80" y="-45" width="134" height="8" rx="2" fill="var(--c-glass)"/>
        <rect x="-80" y="-45" width="134" height="8" rx="2" class="win-lit"/>
        <rect x="58" y="-64" width="12" height="16" rx="2" fill="var(--c-steel2)"/>
        <path d="M64 -64 V-82" stroke="var(--c-dark)" stroke-width="2.4"/>
        <path d="M64 -82 L88 -76 L64 -70 Z" fill="var(--c-red)"/>
        <circle class="lamp" cx="110" cy="-10" r="3.4"/><ellipse class="lamp-glow" cx="110" cy="-10" rx="18" ry="18"/>
        <path d="M-118 4 q 22 8 44 4 M-124 10 q 26 8 52 4" fill="none" stroke="var(--c-light)" stroke-width="2.4" opacity=".55" stroke-linecap="round"/>
      </g>
    </g>
    <g transform="translate(1338 868)">
      <g class="city-bob" style="--bob-dur:5.4s">
        <ellipse cx="0" cy="8" rx="70" ry="5" fill="var(--c-water2)" opacity=".55"/>
        <path d="M-64 0 Q -50 12 0 12 Q 50 12 64 0 L50 -8 H-50 Z" fill="var(--c-wood)"/>
        <path d="M-50 -8 Q -20 -36 30 -32 Q 14 -18 -34 -6 Z" fill="var(--c-cream)"/>
        <path d="M-50 -8 Q -20 -28 14 -28" fill="none" stroke="var(--c-wood2)" stroke-width="3"/>
        <circle class="lamp" cx="44" cy="-12" r="3.4"/><ellipse class="lamp-glow" cx="44" cy="-12" rx="18" ry="16"/>
      </g>
    </g>
  </g>`;
}

function taipeiArt() {
  return `
  ${taipeiBackLayer()}
  <g id="l-city-mid">
    ${taipeiBlocks()}
    ${taipeiTemple()}
    ${taipeiTower()}
  </g>
  ${taipeiStreet()}
  ${taipeiWater()}`;
}

function osakaRoof(cx, y, w, h, fill, shade, ridgeFill) {
  const rw = w * 0.56;
  const d = `M${n(cx - w)} ${n(y - 8)} Q${n(cx - w * 0.86)} ${n(y + 2)} ${n(cx - w * 0.58)} ${n(y)} L${n(cx - rw)} ${n(y - h)} H${n(cx + rw)} L${n(cx + w * 0.58)} ${n(y)} Q${n(cx + w * 0.86)} ${n(y + 2)} ${n(cx + w)} ${n(y - 8)} L${n(cx + w * 0.9)} ${n(y + 5)} H${n(cx - w * 0.9)} Z`;
  let out = `<path d="${d}" fill="${fill}"/>`;
  out += `<path d="M${n(cx)} ${n(y - h)} H${n(cx + rw)} L${n(cx + w * 0.58)} ${n(y)} Q${n(cx + w * 0.86)} ${n(y + 2)} ${n(cx + w)} ${n(y - 8)} L${n(cx + w * 0.9)} ${n(y + 5)} H${n(cx)} Z" fill="${shade}" opacity=".42"/>`;
  out += `<path d="M${n(cx - rw)} ${n(y - h)} H${n(cx + rw)}" stroke="${ridgeFill}" stroke-width="3.4" stroke-linecap="round"/>`;
  out += `<path d="M${n(cx - w * 0.86)} ${n(y + 1)} Q${n(cx)} ${n(y + 8)} ${n(cx + w * 0.86)} ${n(y + 1)}" fill="none" stroke="${ridgeFill}" stroke-width="2.2" opacity=".65"/>`;
  out += `<path d="M${n(cx - w * 0.9)} ${n(y + 5)} H${n(cx + w * 0.9)}" stroke="var(--c-dark)" stroke-width="2.4" opacity=".28"/>`;
  let ribs = "";
  for (let i = -3; i <= 3; i += 1) ribs += `M${n(cx + i * w * 0.16)} ${n(y - h + 2)} L${n(cx + i * w * 0.2)} ${n(y - 1)} `;
  out += `<path d="${ribs}" stroke="${shade}" stroke-width="1.6" opacity=".45" fill="none"/>`;
  return out;
}

function osakaToro(x, s) {
  return `<g transform="translate(${x} 744) scale(${s})">
    <ellipse cx="0" cy="2" rx="18" ry="4" fill="var(--c-dark)" opacity=".22"/>
    <rect x="-12" y="-8" width="24" height="8" rx="2" fill="var(--c-stone2)"/>
    <rect x="-4" y="-34" width="8" height="26" fill="var(--c-stone)"/>
    <rect x="-10" y="-40" width="20" height="7" rx="2" fill="var(--c-stone2)"/>
    <rect x="-9" y="-58" width="18" height="18" rx="2" fill="var(--c-stone)"/>
    <rect x="-5" y="-54" width="10" height="10" rx="1.5" fill="var(--c-arch)"/>
    <rect class="win-lit" x="-5" y="-54" width="10" height="10" rx="1.5"/>
    <path d="M0 -54 v10 M-5 -49 h10" stroke="var(--c-stone2)" stroke-width="2"/>
    <path d="M-22 -58 Q 0 -76 22 -58 Z" fill="var(--c-stone2)"/>
    <rect x="-22" y="-60" width="44" height="5" rx="2" fill="var(--c-stone3)"/>
    <circle cx="0" cy="-72" r="5" fill="var(--c-stone)"/>
    <ellipse class="lamp-glow" cx="0" cy="-49" rx="26" ry="22"/>
  </g>`;
}

function osakaStall(x = 1044, s = 1) {
  return `<g transform="translate(${x} 780) scale(${s})">
    <ellipse cx="0" cy="6" rx="80" ry="7" fill="var(--c-dark)" opacity=".22"/>
    <rect x="-66" y="-42" width="132" height="42" rx="3" fill="var(--c-wood)"/>
    <rect x="-66" y="-42" width="132" height="5" fill="var(--c-light)" opacity=".3"/>
    <path d="M-74 -42 H74 L60 -68 H-60 Z" fill="var(--c-cream)"/>
    <path d="M-54 -68 L-62 -42 H-42 L-40 -68 Z M-16 -68 L-18 -42 H4 L0 -68 Z M22 -68 L24 -42 H44 L40 -68 Z M52 -68 L58 -42 H70 L60 -68 Z" fill="var(--c-red)"/>
    <path d="M-74 -42 H74" stroke="var(--c-dark)" stroke-width="3" opacity=".4"/>
    <rect x="-48" y="-24" width="92" height="15" rx="7" fill="var(--c-dark)"/>
    <g fill="var(--c-gold)"><circle cx="-32" cy="-16.5" r="4.8"/><circle cx="-18" cy="-16.5" r="4.8"/><circle cx="-4" cy="-16.5" r="4.8"/><circle cx="10" cy="-16.5" r="4.8"/><circle cx="24" cy="-16.5" r="4.8"/><circle cx="37" cy="-16.5" r="4.8"/></g>
    <path d="M-26 -26 q 6 -12 0 -24 M-6 -28 q 6 -12 0 -26 M14 -26 q 6 -12 0 -24 M34 -26 q 5 -10 0 -20" stroke="var(--c-light)" stroke-width="2.6" fill="none" opacity=".5" stroke-linecap="round"/>
    <path d="M60 -68 V-94" stroke="var(--c-dark)" stroke-width="3.6"/>
    <path d="M60 -92 L100 -83 L60 -74 Z" fill="var(--c-red)"/>
    <path d="M-76 -62 V-80 M76 -62 V-80" stroke="var(--c-dark)" stroke-width="3"/>
    <circle class="lamp" cx="-76" cy="-60" r="4"/><circle class="lamp" cx="76" cy="-60" r="4"/>
    <ellipse class="lamp-glow" cx="0" cy="-36" rx="58" ry="34"/>
    <path d="M-46 -60 v8" stroke="var(--c-dark)" stroke-width="2"/><ellipse cx="-46" cy="-48" rx="7" ry="9" fill="var(--c-red)"/><rect x="-50" y="-58" width="8" height="3" fill="var(--c-gold)"/>
    <path d="M44 -60 v8" stroke="var(--c-dark)" stroke-width="2"/><ellipse cx="44" cy="-48" rx="7" ry="9" fill="var(--c-red)"/><rect x="40" y="-58" width="8" height="3" fill="var(--c-gold)"/>
  </g>`;
}

function osakaShops() {
  const shops = [
    [236, 44, 676, "var(--c-cream)", "var(--c-red)", "var(--c-roof2)"],
    [282, 50, 660, "var(--c-warm)", "var(--c-gold)", "var(--c-wood)"],
    [422, 46, 668, "var(--c-mid)", "var(--c-teal)", "var(--c-roof)"],
    [470, 54, 644, "var(--c-cream)", "var(--c-red2)", "var(--c-roof2)"],
    [526, 50, 662, "var(--c-warm)", "var(--c-brick)", "var(--c-wood)"]
  ];
  let out = "";
  shops.forEach(([x, w, top, wall, sign, roofFill], idx) => {
    const h = 746 - top;
    out += `<rect x="${top < 650 ? x - 2 : x}" y="${top}" width="${w}" height="${h}" fill="${wall}"/>`;
    out += `<rect x="${n(x + w * 0.78)}" y="${top}" width="${n(w * 0.22)}" height="${h}" fill="var(--c-dark)" opacity=".13"/>`;
    out += `<path d="M${x - 5} ${top} L${x - 2} ${top - 12} H${x + w + 2} L${x + w + 5} ${top} Z" fill="${roofFill}"/>`;
    out += `<rect x="${x - 3}" y="${top - 3}" width="${w + 6}" height="4" fill="var(--c-light)" opacity=".35"/>`;
    out += facade(x + 5, top + 14, w - 10, 42, { cols: Math.max(2, Math.floor((w - 10) / 15)), rows: 2, mx: 2, my: 3, gx: 3, gy: 4, lit: 0.45, seed: 2100 + idx });
    out += `<g class="lights-layer">${facade(x + 5, top + 14, w - 10, 42, { cols: Math.max(2, Math.floor((w - 10) / 15)), rows: 2, mx: 2, my: 3, gx: 3, gy: 4, lit: 0.7, seed: 2200 + idx })}</g>`;
    out += `<rect x="${x + 3}" y="716" width="${w - 6}" height="30" fill="var(--c-arch)" opacity=".82"/>`;
    out += `<rect class="win-lit" x="${x + 6}" y="719" width="${w - 12}" height="22" rx="1.5"/>`;
    out += `<path d="M${x + 1} 714 H${x + w - 1} L${x + w - 5} 704 H${x + 5} Z" fill="${idx % 2 === 0 ? "var(--c-red)" : "var(--c-teal)"}"/>`;
    const sx = x + w - 17;
    out += `<rect x="${sx}" y="${top + 12}" width="11" height="42" rx="2" fill="${sign}"/><rect x="${sx}" y="${top + 12}" width="11" height="42" rx="2" fill="none" stroke="var(--c-light)" stroke-width="1.3" opacity=".55"/>`;
    out += `<g fill="var(--c-light)" opacity=".9"><rect x="${n(sx + 2.7)}" y="${top + 17}" width="5.6" height="4" rx="1"/><rect x="${n(sx + 2.7)}" y="${top + 25}" width="5.6" height="4" rx="1"/><rect x="${n(sx + 2.7)}" y="${top + 33}" width="5.6" height="4" rx="1"/><rect x="${n(sx + 2.7)}" y="${top + 41}" width="5.6" height="4" rx="1"/></g>`;
    out += `<ellipse class="lamp-glow" cx="${n(sx + 5.5)}" cy="${top + 32}" rx="22" ry="28"/>`;
  });
  return out;
}

function osakaBackLayer() {
  let bands = "";
  for (let i = 0; i < 13; i += 1) bands += `<path d="M136 ${372 + i * 28} H188" stroke="var(--c-glass2)" stroke-width="2.4" opacity=".5"/>`;
  let braces = "";
  for (let i = 0; i < 7; i += 1) {
    const y = 612 + i * 20;
    braces += `M1502 ${y} L1546 ${y - 20} M1546 ${y} L1502 ${y - 20} `;
  }
  return `
  <g id="l-city-back">
    ${hill([[-40, 590], [200, 560], [420, 548], [640, 568], [880, 590], [1120, 566], [1360, 552], [1640, 580]], 770, "var(--c-far)")}
    ${hill([[-40, 640], [260, 610], [520, 600], [780, 622], [1040, 604], [1300, 598], [1640, 628]], 790, "var(--c-far2)", { opacity: 0.75 })}
    ${hill([[-40, 684], [220, 662], [480, 656], [720, 674], [980, 660], [1260, 648], [1640, 672]], 800, "var(--c-hill)", { opacity: 0.85 })}
    <g fill="var(--c-hill2)" opacity=".55">
      <circle cx="120" cy="676" r="26"/><circle cx="168" cy="666" r="32"/><circle cx="220" cy="674" r="26"/>
      <circle cx="1260" cy="662" r="24"/><circle cx="1310" cy="652" r="30"/><circle cx="1364" cy="662" r="24"/>
      <circle cx="1500" cy="676" r="24"/><circle cx="1552" cy="666" r="30"/><circle cx="1600" cy="676" r="24"/>
    </g>
    <g fill="none" stroke="var(--c-dark)" stroke-width="2.4" stroke-linecap="round" opacity=".4">
      <path d="M420 220 q 8 -8 16 0 q 8 -8 16 0 M700 180 q 6 -6 12 0 q 6 -6 12 0 M980 236 q 8 -8 16 0 q 8 -8 16 0"/>
    </g>
  </g>
  <g id="l-city-far">
    ${skyline({ x: -20, end: 430, base: 750, minW: 38, maxW: 64, minH: 60, maxH: 140, fills: ["var(--c-far2)", "var(--c-mid2)", "var(--c-mid)"], win: true, winX: 15, winY: 21, seed: 911 })}
    ${osakaShops()}
    <g>
      <rect x="136" y="352" width="52" height="398" fill="var(--c-glass)"/>
      <rect x="136" y="352" width="18" height="398" fill="var(--c-light)" opacity=".26"/>
      <rect x="170" y="352" width="18" height="398" fill="var(--c-glass2)" opacity=".55"/>
      <path d="M136 352 L148 330 H178 L188 340 V352 Z" fill="var(--c-glass2)"/>
      <g>${bands}</g>
      ${facade(140, 372, 44, 366, { cols: 3, rows: 12, mx: 3, my: 5, gx: 4, gy: 8, lit: 0.4, seed: 913 })}
      <path d="M162 330 V296" stroke="var(--c-steel)" stroke-width="3"/>
      <circle class="lamp" cx="162" cy="294" r="4.4"/>
    </g>
    ${skyline({ x: 1184, end: 1452, base: 752, minW: 44, maxW: 70, minH: 100, maxH: 180, fills: ["var(--c-far2)", "var(--c-mid2)", "var(--c-mid)"], win: true, winX: 15, winY: 20, seed: 912 })}
    <g>
      <ellipse class="lamp-glow" cx="1524" cy="440" rx="90" ry="130"/>
      <path d="M1482 752 Q1500 640 1506 566 H1514 Q1510 650 1502 752 Z" fill="var(--c-steel)"/>
      <path d="M1566 752 Q1548 640 1542 566 H1534 Q1538 650 1546 752 Z" fill="var(--c-steel)"/>
      <path d="${braces}" fill="none" stroke="var(--c-steel2)" stroke-width="2.6"/>
      <rect x="1488" y="548" width="72" height="20" rx="4" fill="var(--c-steel2)"/>
      <rect x="1488" y="548" width="72" height="5" rx="2" fill="var(--c-light)" opacity=".5"/>
      <g class="neon"><rect x="1492" y="552" width="64" height="11" rx="2" fill="var(--c-neonY)"/><path d="M1500 557.5 h7 M1512 557.5 h7 M1524 557.5 h7 M1536 557.5 h7 M1547 557.5 h4" stroke="var(--c-arch)" stroke-width="3" stroke-linecap="round"/></g>
      <rect x="1512" y="486" width="24" height="64" fill="var(--c-steel)"/>
      <rect x="1518" y="500" width="12" height="42" rx="2" class="neon" fill="var(--c-neonY)"/>
      <rect x="1494" y="466" width="60" height="22" rx="4" fill="var(--c-steel2)"/>
      <rect x="1494" y="466" width="60" height="5" rx="2" fill="var(--c-light)" opacity=".55"/>
      <g class="lights-layer"><rect x="1498" y="474" width="52" height="8" rx="2" fill="var(--c-gold)"/></g>
      <path d="M1518 466 L1524 398 H1528 L1530 466 Z" fill="var(--c-steel)"/>
      <path d="M1524 402 V376" stroke="var(--c-steel2)" stroke-width="2.6"/>
      <circle class="lamp" cx="1524" cy="372" r="4.6"/>
      <path d="M1492 580 q 32 8 64 0" fill="none" stroke="var(--c-steel2)" stroke-width="2.4" opacity=".7"/>
    </g>
  </g>`;
}

function osakaCastle() {
  const cx = 760;
  const tiers = [
    { yTop: 588, x1: 660, x2: 860, h: 56, roofW: 118, roofH: 23 },
    { yTop: 524, x1: 688, x2: 832, h: 46, roofW: 96, roofH: 20 },
    { yTop: 470, x1: 712, x2: 808, h: 40, roofW: 74, roofH: 17 },
    { yTop: 424, x1: 732, x2: 788, h: 34, roofW: 56, roofH: 15 },
    { yTop: 392, x1: 746, x2: 774, h: 24, roofW: 44, roofH: 19 }
  ];
  let castle = `<ellipse class="lamp-glow" cx="${cx}" cy="560" rx="240" ry="230"/>`;
  const srand = rng(552);
  let baseBlocks = "";
  for (let row = 0; row < 6; row += 1) {
    const y = 644 + row * 18;
    const halfW = 110 + row * 9.2;
    const bw = 26 + row * 3;
    const count = Math.ceil((halfW * 2) / bw) + 1;
    for (let i = 0; i < count; i += 1) {
      const x = cx - halfW + i * bw + (row % 2) * (bw / 2) - (row % 2) * 14;
      if (x < cx - halfW + 2) continue;
      const w2 = Math.min(bw - 3, cx + halfW - x - 2);
      if (w2 < 14) continue;
      baseBlocks += `<rect x="${n(x)}" y="${n(y)}" width="${n(w2)}" height="15" rx="2" fill="${i % 2 === 0 ? "var(--c-stone)" : "var(--c-stone2)"}" opacity="${(0.65 + srand() * 0.35).toFixed(2)}"/>`;
    }
  }
  castle += `<path d="M604 752 L648 642 H872 L916 752 Z" fill="var(--c-stone3)"/>`;
  castle += baseBlocks;
  castle += `<path d="M760 642 H872 L916 752 H760 Z" fill="var(--c-dark)" opacity=".16"/>`;
  castle += `<path d="M604 752 L648 642 H872 L916 752 Z" fill="none" stroke="var(--c-stone3)" stroke-width="3.4" opacity=".8"/>`;
  castle += `<rect x="596" y="746" width="328" height="8" rx="2" fill="var(--c-stone3)"/>`;
  castle += `<path d="M614 748 q 16 -8 34 -2 q -8 4 -18 6 Z M880 746 q 14 -10 30 -4 q -8 6 -18 8 Z M666 640 q 14 -6 28 0 q -8 4 -16 4 Z" fill="var(--c-moss)" opacity=".7"/>`;
  let lit = "";
  tiers.forEach((t, idx) => {
    const w = t.x2 - t.x1;
    const bottom = idx === 0 ? 644 : t.yTop + t.h;
    const hh = bottom - t.yTop;
    castle += `<rect x="${t.x1}" y="${t.yTop}" width="${w}" height="${hh}" fill="var(--c-plaster)"/>`;
    castle += `<rect x="${n(t.x1 + w * 0.7)}" y="${t.yTop}" width="${n(w * 0.3)}" height="${hh}" fill="var(--c-plaster2)" opacity=".55"/>`;
    castle += `<rect x="${t.x1}" y="${t.yTop}" width="${w}" height="4" fill="var(--c-light)" opacity=".65"/>`;
    const wc = Math.max(2, Math.floor(w / 30));
    for (let k = 0; k < wc; k += 1) {
      const wx = t.x1 + (k + 0.5) * (w / wc) - 5;
      const wy = t.yTop + hh * 0.42;
      castle += `<rect x="${n(wx - 2)}" y="${n(wy - 2)}" width="14" height="18" rx="1.5" fill="var(--c-dark)" opacity=".82"/>`;
      castle += `<rect class="win-glass" x="${n(wx)}" y="${n(wy)}" width="10" height="14" rx="1"/>`;
      if ((k + idx) % 3 !== 1) lit += `<rect class="win-lit" x="${n(wx)}" y="${n(wy)}" width="10" height="14" rx="1"/>`;
      castle += `<path d="M${n(wx + 5)} ${n(wy)} v14 M${n(wx)} ${n(wy + 7)} h10" stroke="var(--c-dark)" stroke-width="1.2" opacity=".55" fill="none"/>`;
    }
    if (idx < 2) {
      const ry = bottom - 13;
      let rails = "";
      for (let rx = t.x1 + 8; rx < t.x2 - 6; rx += 8) rails += `M${n(rx)} ${n(ry)} v10 `;
      castle += `<path d="${rails}" stroke="var(--c-wood)" stroke-width="1.8" opacity=".8" fill="none"/>`;
      castle += `<path d="M${t.x1 + 4} ${n(ry)} H${t.x2 - 4}" stroke="var(--c-wood)" stroke-width="2.4" opacity=".85"/>`;
      castle += `<path d="M${t.x1 + 4} ${n(ry + 5)} H${t.x2 - 4}" stroke="var(--c-wood)" stroke-width="1.6" opacity=".6"/>`;
    }
    castle += osakaRoof(cx, t.yTop + (idx === 0 ? 4 : 3), t.roofW, t.roofH, "var(--c-roof)", "var(--c-roof2)", "var(--c-gold)");
    const eaveY = t.yTop + (idx === 0 ? 4 : 3) - 8;
    castle += `<path d="M${n(cx - t.roofW)} ${n(eaveY)} q -7 -3 -10 -9 M${n(cx + t.roofW)} ${n(eaveY)} q 7 -3 10 -9" fill="none" stroke="var(--c-gold)" stroke-width="3" stroke-linecap="round"/>`;
    castle += `<circle cx="${n(cx - t.roofW - 9)}" cy="${n(eaveY - 8)}" r="2.6" fill="var(--c-gold)"/><circle cx="${n(cx + t.roofW + 9)}" cy="${n(eaveY - 8)}" r="2.6" fill="var(--c-gold)"/>`;
  });
  castle += `<path d="M${cx - 16} 396 L${cx} 378 L${cx + 16} 396 Z" fill="var(--c-plaster)"/><path d="M${cx - 16} 396 L${cx} 378 L${cx + 16} 396" fill="none" stroke="var(--c-gold)" stroke-width="2.4"/>`;
  castle += `<path d="M${cx - 25} 378 q -7 -10 -1 -18 q 8 7 6 18 Z M${cx + 25} 378 q 7 -10 1 -18 q -8 7 -6 18 Z" fill="var(--c-gold)"/>`;
  castle += `<path d="M${cx} 378 V356" stroke="var(--c-gold)" stroke-width="2.6"/><circle cx="${cx}" cy="354" r="4.8" fill="var(--c-gold)"/>`;
  const gable = (gy, gw, gh) => `<path d="M${cx - gw} ${gy} Q${cx - gw * 0.4} ${gy - gh * 0.2} ${cx} ${gy - gh} Q${cx + gw * 0.4} ${gy - gh * 0.2} ${cx + gw} ${gy} Z" fill="var(--c-plaster)"/><path d="M${cx - gw} ${gy} Q${cx - gw * 0.4} ${gy - gh * 0.2} ${cx} ${gy - gh} Q${cx + gw * 0.4} ${gy - gh * 0.2} ${cx + gw} ${gy}" fill="none" stroke="var(--c-gold)" stroke-width="2.6"/><circle cx="${cx}" cy="${gy - gh + 2}" r="4" fill="var(--c-gold)"/>`;
  castle += gable(516, 28, 14);
  castle += gable(462, 22, 11);
  castle += `<g>${lit}</g>`;
  castle += `<g class="lights-layer"><ellipse cx="${cx}" cy="648" rx="230" ry="80" fill="#ffd98a" opacity=".07"/><rect x="742" y="404" width="36" height="8" fill="#ffd98a" opacity=".22"/></g>`;
  return castle;
}

function osakaDotonbori() {
  const specs = [
    [1010, 86, 560, "var(--c-cream)"],
    [1100, 92, 520, "var(--c-warm)"],
    [1196, 96, 532, "var(--c-mid)"],
    [1296, 90, 524, "var(--c-teal)"],
    [1390, 84, 566, "var(--c-cream)"]
  ];
  let out = "";
  specs.forEach(([x, w, top, fill], idx) => {
    const h = 752 - top;
    const cols = Math.max(3, Math.floor((w - 12) / 14));
    const rows = Math.max(4, Math.floor((h - 60) / 22));
    out += `<rect x="${x}" y="${top}" width="${w}" height="${h}" fill="${fill}"/>`;
    out += `<rect x="${n(x + w * 0.78)}" y="${top}" width="${n(w * 0.22)}" height="${h}" fill="var(--c-dark)" opacity=".12"/>`;
    out += `<rect x="${x - 3}" y="${top - 6}" width="${w + 6}" height="8" rx="2" fill="var(--c-stone2)"/>`;
    out += `<rect x="${x}" y="${top + 8}" width="${w}" height="4" fill="var(--c-light)" opacity=".45"/>`;
    out += facade(x + 6, top + 16, w - 12, h - 60, { cols, rows, mx: 2, my: 3, gx: 3, gy: 5, lit: 0.4, seed: 1200 + idx });
    out += `<g class="lights-layer">${facade(x + 6, top + 16, w - 12, h - 60, { cols, rows, mx: 2, my: 3, gx: 3, gy: 5, lit: 0.72, seed: 1300 + idx })}</g>`;
    out += `<rect x="${x + 4}" y="712" width="${w - 8}" height="40" rx="2" fill="var(--c-arch)" opacity=".85"/>`;
    out += `<rect class="win-lit" x="${x + 8}" y="717" width="${w - 16}" height="30" rx="2"/>`;
    out += `<path d="M${x + 4} 708 H${x + w - 4} L${x + w - 10} 696 H${x + 10} Z" fill="${idx % 2 === 0 ? "var(--c-red)" : "var(--c-roof2)"}"/>`;
    out += `<path d="M${x + 8} 712 H${x + w - 8} L${x + w - 4} 722 H${x + 4} Z" fill="${idx % 2 === 0 ? "var(--c-red2)" : "var(--c-warm)"}" opacity=".9"/>`;
    if (idx % 2 === 1) {
      out += `<rect x="${x + 10}" y="${top - 26}" width="${w - 20}" height="22" rx="3" fill="${idx === 1 ? "var(--c-neonP)" : "var(--c-neonY)"}"/><rect x="${x + 10}" y="${top - 26}" width="${w - 20}" height="22" rx="3" fill="none" stroke="var(--c-light)" stroke-width="2" opacity=".75"/><path d="M${x + 20} ${top - 19} H${x + w - 20} M${x + 20} ${top - 13} H${x + w - 34}" stroke="var(--c-light)" stroke-width="5" stroke-linecap="round" opacity=".85"/>`;
    } else {
      out += `<rect x="${x + w - 46}" y="${top - 16}" width="34" height="11" rx="2" fill="var(--c-roof2)"/><path d="M${x + w - 38} ${top} v-5 M${x + w - 22} ${top} v-5" stroke="var(--c-steel2)" stroke-width="2.2"/>`;
    }
  });
  const signs = [[1018, 596, 20, 82, "var(--c-neonC)"], [1252, 532, 18, 76, "var(--c-neonY)"], [1388, 566, 22, 84, "var(--c-neonG)"], [1172, 598, 16, 48, "var(--c-neonP)"], [1448, 600, 18, 68, "var(--c-neonC)"], [1062, 648, 16, 54, "var(--c-neonY)"]];
  let neonSigns = "";
  signs.forEach(([x, y, w, h, fill], idx) => {
    let glyphs = "";
    const rows = Math.floor((h - 12) / 12);
    for (let r = 0; r < rows; r += 1) {
      if ((r + idx) % 3 === 0) glyphs += `<circle cx="${n(x + w / 2)}" cy="${y + 10 + r * 12}" r="3.4" fill="var(--c-light)"/>`;
      else glyphs += `<rect x="${x + 4}" y="${y + 7 + r * 12}" width="${w - 8}" height="5" rx="1.5" fill="var(--c-light)"/>`;
    }
    neonSigns += `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${fill}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="none" stroke="var(--c-light)" stroke-width="2" opacity=".75"/><g opacity=".9">${glyphs}</g></g>`;
  });
  const glico = `<g>
    <rect x="1096" y="504" width="128" height="86" rx="5" fill="var(--c-neonB)"/>
    <rect x="1096" y="504" width="128" height="86" rx="5" fill="none" stroke="var(--c-light)" stroke-width="3" opacity=".85"/>
    <circle cx="1200" cy="532" r="10" fill="var(--c-neonY)"/>
    <path d="M1108 576 H1212" stroke="var(--c-red)" stroke-width="10"/>
    <path d="M1108 568 H1212" stroke="var(--c-light)" stroke-width="3" opacity=".8"/>
    <circle cx="1158" cy="528" r="7.5" fill="var(--c-light)"/>
    <path d="M1158 536 L1146 552 L1162 560 M1146 552 L1130 554 M1162 560 L1146 574 L1164 570 M1162 560 L1180 568 L1194 560" fill="none" stroke="var(--c-light)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M1152 542 L1136 532 M1164 542 L1182 532" fill="none" stroke="var(--c-red)" stroke-width="5" stroke-linecap="round"/>
  </g>`;
  const crab = `<g>
    <rect x="1286" y="530" width="112" height="78" rx="6" fill="var(--c-cream)"/>
    <rect x="1286" y="530" width="112" height="78" rx="6" fill="none" stroke="var(--c-red)" stroke-width="4"/>
    <ellipse cx="1342" cy="576" rx="26" ry="17" fill="var(--c-red)"/>
    <path d="M1318 568 q -18 -16 -28 -30 q 18 2 30 22 Z M1366 568 q 18 -16 28 -30 q -18 2 -30 22 Z" fill="var(--c-red)"/>
    <path d="M1322 586 l-14 12 M1332 592 l-8 14 M1352 592 l8 14 M1362 586 l14 12 M1320 562 l-16 -8 M1364 562 l16 -8" stroke="var(--c-red)" stroke-width="4" stroke-linecap="round" fill="none"/>
    <path d="M1332 566 V554 M1352 566 V554" stroke="var(--c-red)" stroke-width="3"/>
    <circle cx="1332" cy="552" r="5" fill="var(--c-light)"/><circle cx="1332" cy="552" r="2.2" fill="var(--c-dark)"/>
    <circle cx="1352" cy="552" r="5" fill="var(--c-light)"/><circle cx="1352" cy="552" r="2.2" fill="var(--c-dark)"/>
    <path d="M1330 582 q 12 7 24 0" fill="none" stroke="var(--c-dark)" stroke-width="2.4" stroke-linecap="round"/>
  </g>`;
  const glow = `<g class="lights-layer">
    <rect x="1096" y="504" width="128" height="86" rx="5" fill="none" stroke="#ffe9a8" stroke-width="4"/>
    <rect x="1104" y="572" width="112" height="12" rx="2" fill="#ff5a5a" opacity=".85"/>
    <circle cx="1200" cy="532" r="10" fill="#ffd24a"/>
    <circle cx="1158" cy="528" r="7.5" fill="#fff6da"/>
    <path d="M1158 536 L1146 552 L1162 560 M1146 552 L1130 554 M1162 560 L1146 574 L1164 570 M1162 560 L1180 568 L1194 560" fill="none" stroke="#fff6da" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="1286" y="530" width="112" height="78" rx="6" fill="none" stroke="#ff7a5a" stroke-width="4"/>
    <path d="M1318 568 q -18 -16 -28 -30 q 18 2 30 22 Z M1366 568 q 18 -16 28 -30 q -18 2 -30 22 Z" fill="#ff5a3a" opacity=".75"/>
    <ellipse cx="1342" cy="576" rx="26" ry="17" fill="none" stroke="#ffd0a0" stroke-width="3"/>
    <circle cx="1332" cy="552" r="5" fill="#fff6da"/><circle cx="1352" cy="552" r="5" fill="#fff6da"/>
    ${signs.map(([sx, sy, sw, sh], idx) => `<rect x="${sx}" y="${sy}" width="${sw}" height="${sh}" rx="4" fill="none" stroke="${["#ff5aa0", "#ffd24a", "#5fe0b0", "#c06aff", "#5fc8ff", "#ffd24a"][idx % 6]}" stroke-width="3"/>`).join("")}
  </g>`;
  return out + neonSigns + glico + crab + glow;
}

function osakaStreet() {
  const random = rng(717);
  let stones = "";
  for (let i = 0; i < 64; i += 1) {
    const sx = -20 + random() * 1640;
    const sy = 756 + random() * 32;
    stones += `<ellipse cx="${n(sx)}" cy="${n(sy)}" rx="${n(9 + random() * 10)}" ry="${n(1.6 + (sy - 756) * 0.05)}" fill="var(--c-ground2)" opacity=".45"/>`;
  }
  let rails = "";
  for (let rx = 0; rx <= 1600; rx += 60) rails += `<rect x="${rx}" y="793" width="4" height="13" fill="var(--c-wood2)"/><circle cx="${rx + 2}" cy="792" r="4.4" fill="var(--c-wood)"/>`;
  let lanternRow = `<path d="M980 682 Q1220 704 1460 682" fill="none" stroke="var(--c-dark)" stroke-width="2.4" opacity=".65"/><rect x="977" y="682" width="6" height="70" fill="var(--c-wood2)"/><rect x="1457" y="682" width="6" height="70" fill="var(--c-wood2)"/><circle cx="980" cy="680" r="4.4" fill="var(--c-gold)"/><circle cx="1460" cy="680" r="4.4" fill="var(--c-gold)"/>`;
  for (let i = 0; i < 7; i += 1) {
    const lx = 990 + i * 77;
    lanternRow += `<path d="M${lx} 682 v12" stroke="var(--c-dark)" stroke-width="2"/><ellipse cx="${lx}" cy="721" rx="10" ry="13" fill="var(--c-red)"/><rect x="${lx - 5}" y="706" width="10" height="3.4" rx="1" fill="var(--c-gold)"/><rect x="${lx - 5}" y="733" width="10" height="3.4" rx="1" fill="var(--c-gold)"/><ellipse class="lamp" cx="${lx}" cy="720" rx="4" ry="6"/><ellipse class="lamp-glow" cx="${lx}" cy="720" rx="18" ry="16"/>`;
  }
  let leftLanterns = `<path d="M236 640 Q398 688 560 640" fill="none" stroke="var(--c-dark)" stroke-width="2.4" opacity=".65"/><rect x="233" y="640" width="6" height="112" fill="var(--c-wood2)"/><rect x="557" y="640" width="6" height="112" fill="var(--c-wood2)"/><circle cx="236" cy="638" r="4.4" fill="var(--c-gold)"/><circle cx="560" cy="638" r="4.4" fill="var(--c-gold)"/>`;
  for (let i = 1; i <= 5; i += 1) {
    const t = i / 6;
    const lx = (1 - t) * (1 - t) * 236 + 2 * (1 - t) * t * 398 + t * t * 560;
    const ly = 640 + 2 * (1 - t) * t * 48;
    leftLanterns += `<path d="M${n(lx)} ${n(ly)} v8" stroke="var(--c-dark)" stroke-width="2"/><ellipse cx="${n(lx)}" cy="${n(ly + 22)}" rx="9" ry="12" fill="var(--c-red)"/><rect x="${n(lx - 4.5)}" y="${n(ly + 8)}" width="9" height="3.2" rx="1" fill="var(--c-gold)"/><rect x="${n(lx - 4.5)}" y="${n(ly + 34)}" width="9" height="3.2" rx="1" fill="var(--c-gold)"/><ellipse class="lamp" cx="${n(lx)}" cy="${n(ly + 21)}" rx="3.6" ry="5.5"/><ellipse class="lamp-glow" cx="${n(lx)}" cy="${n(ly + 21)}" rx="16" ry="14"/>`;
  }
  return `
  <g id="l-city-near">
    <rect x="-40" y="750" width="1680" height="56" fill="var(--c-ground)"/>
    <rect x="-40" y="750" width="1680" height="6" fill="var(--c-light)" opacity=".35"/>
    <path d="M-40 766 H1640" stroke="var(--c-light)" stroke-width="2.4" opacity=".4"/>
    <rect x="-40" y="766" width="1680" height="26" fill="var(--c-ground2)"/>
    <g>${stones}</g>
    <path d="M-20 779 H1620" stroke="var(--c-light)" stroke-width="3" stroke-dasharray="28 24" opacity=".45"/>
    <rect x="-40" y="790" width="1680" height="18" fill="var(--c-ground)"/>
    <path d="M-40 790 H1640" stroke="var(--c-light)" stroke-width="2.4" opacity=".45"/>
    <rect x="-40" y="791" width="1680" height="3.4" fill="var(--c-wood)"/>
    <rect x="-40" y="798" width="1680" height="2.4" fill="var(--c-wood2)" opacity=".8"/>
    ${rails}
    ${puddles([[250, 780, 36, 4.6], [640, 776, 30, 4.2], [1180, 782, 42, 5], [1460, 778, 34, 4.4]])}
    ${leftLanterns}
    ${lanternRow}
    ${osakaStall(1044, 1)}
    ${osakaStall(770, 0.8)}
    <g style="--blossom:#f7b6cc; --blossom-2:#ec8fb0">
      ${blossomTree(64, 780, 0.8)}
      ${blossomTree(206, 778, 0.66)}
      ${blossomTree(492, 780, 0.7)}
      ${blossomTree(884, 780, 0.62)}
      ${blossomTree(1548, 780, 0.78)}
    </g>
    ${roundTree(1236, 780, 0.56)}
    ${osakaToro(372, 1)}
    ${osakaToro(672, 0.9)}
    ${osakaToro(1420, 1)}
    ${lampPost(120, 768, 0.9, { side: 1 })}
    ${lampPost(1380, 768, 0.9, { side: -1 })}
    ${person(280, 780, 0.84)}
    ${person(316, 782, 0.7, "var(--c-red2)")}
    ${person(350, 780, 0.68, "var(--c-cream)")}
    ${person(430, 782, 0.76, "var(--c-cream)")}
    ${person(600, 794, 0.82)}
    ${person(634, 796, 0.68, "var(--c-red)")}
    ${person(902, 780, 0.74, "var(--c-cream)")}
    ${person(1120, 780, 0.8, "var(--c-teal)")}
    ${person(1150, 782, 0.66, "var(--c-cream)")}
    ${person(1338, 782, 0.72, "var(--c-red2)")}
    ${person(1486, 780, 0.74, "var(--c-cream)")}
  </g>`;
}

function osakaWater() {
  let shimmer = "";
  const lines = [[80, 838, 90], [230, 868, 76], [560, 836, 84], [700, 884, 92], [1120, 842, 96], [1250, 872, 80], [1420, 838, 88], [1530, 886, 60]];
  lines.forEach(([sx, sy, len], index) => {
    shimmer += `<path class="water-shimmer" style="--delay:-${(0.7 + index * 0.55).toFixed(1)}s" d="M${sx} ${sy} H${sx + len}"/>`;
  });
  let paper = "";
  for (const [px, py] of [[150, 870], [560, 872], [700, 866], [880, 852], [1040, 880], [1400, 852], [1470, 878], [1548, 860]]) {
    paper += `<g transform="translate(${px} ${py})"><g class="city-bob" style="--bob-dur:${(4.6 + (px % 7) * 0.2).toFixed(1)}s"><ellipse cx="0" cy="8" rx="20" ry="4" fill="var(--c-water2)" opacity=".5"/><rect x="-12" y="2" width="24" height="6" rx="2" fill="var(--c-wood2)"/><rect x="-8" y="-10" width="16" height="14" rx="2" fill="var(--c-cream)"/><rect class="win-lit" x="-8" y="-10" width="16" height="14" rx="2"/><rect x="-8" y="-10" width="16" height="3" fill="var(--c-red)"/><circle class="lamp" cx="0" cy="-3" r="3"/></g></g>`;
  }
  const lanterns = [-88, -50, -12, 26, 64].map((lx) => `<path d="M${lx} -40 v6" stroke="var(--c-dark)" stroke-width="2"/><ellipse cx="${lx}" cy="-24" rx="8" ry="10" fill="var(--c-red)"/><rect x="${lx - 4}" y="-35" width="8" height="3" fill="var(--c-gold)"/><rect x="${lx - 4}" y="-15" width="8" height="3" fill="var(--c-gold)"/><ellipse class="lamp" cx="${lx}" cy="-24" rx="3.5" ry="5"/><ellipse class="lamp-glow" cx="${lx}" cy="-24" rx="16" ry="14"/>`).join("");
  const boat = `<g transform="translate(336 864)">
    <g class="city-bob" style="--bob-dur:6.8s">
      <ellipse cx="0" cy="16" rx="150" ry="8" fill="var(--c-water2)" opacity=".55"/>
      <path d="M-140 0 Q -112 16 0 16 Q 112 16 140 0 L118 -12 H-118 Z" fill="var(--c-wood2)"/>
      <path d="M-126 -10 H126 L118 -2 H-120 Z" fill="var(--c-wood)"/>
      <rect x="-112" y="-40" width="212" height="28" rx="4" fill="var(--c-wood)"/>
      <g class="win-glass"><rect x="-102" y="-36" width="26" height="18" rx="2"/><rect x="-70" y="-36" width="26" height="18" rx="2"/><rect x="-38" y="-36" width="26" height="18" rx="2"/><rect x="-6" y="-36" width="26" height="18" rx="2"/><rect x="26" y="-36" width="26" height="18" rx="2"/><rect x="58" y="-36" width="26" height="18" rx="2"/></g>
      <g class="win-lit"><rect x="-102" y="-36" width="26" height="18" rx="2"/><rect x="-70" y="-36" width="26" height="18" rx="2"/><rect x="-38" y="-36" width="26" height="18" rx="2"/><rect x="-6" y="-36" width="26" height="18" rx="2"/><rect x="26" y="-36" width="26" height="18" rx="2"/><rect x="58" y="-36" width="26" height="18" rx="2"/></g>
      <path d="M-122 -40 H122 L104 -56 H-104 Z" fill="var(--c-roof2)"/>
      <path d="M-122 -40 H122" stroke="var(--c-gold)" stroke-width="3"/>
      <path d="M-104 -56 V-70 H-86 V-56 M64 -56 V-70 H82 V-56" fill="none" stroke="var(--c-roof2)" stroke-width="3"/>
      ${lanterns}
      <circle class="lamp" cx="112" cy="-44" r="3.4"/>
      <path d="M46 0 q 16 2 24 8 M38 6 q 14 2 22 6" fill="none" stroke="var(--c-light)" stroke-width="2.2" opacity=".5" stroke-linecap="round"/>
      <path d="M-116 -8 v-22" stroke="var(--c-wood2)" stroke-width="3"/><path d="M-116 -30 l20 6 l-20 7 Z" fill="var(--c-red)"/>
    </g>
  </g>`;
  const boat2 = `<g transform="translate(1216 868)">
    <g class="city-bob" style="--bob-dur:5.8s">
      <ellipse cx="0" cy="12" rx="84" ry="6" fill="var(--c-water2)" opacity=".55"/>
      <path d="M-78 0 Q -60 12 0 12 Q 60 12 78 0 L64 -10 H-64 Z" fill="var(--c-wood)"/>
      <path d="M-66 -8 H66 L60 0 H-68 Z" fill="var(--c-wood2)"/>
      <rect x="-48" y="-32" width="96" height="24" rx="3" fill="var(--c-cream)"/>
      <g class="win-glass"><rect x="-40" y="-28" width="18" height="15" rx="2"/><rect x="-16" y="-28" width="18" height="15" rx="2"/><rect x="8" y="-28" width="18" height="15" rx="2"/><rect x="32" y="-28" width="12" height="15" rx="2"/></g>
      <g class="win-lit"><rect x="-40" y="-28" width="18" height="15" rx="2"/><rect x="-16" y="-28" width="18" height="15" rx="2"/><rect x="8" y="-28" width="18" height="15" rx="2"/><rect x="32" y="-28" width="12" height="15" rx="2"/></g>
      <path d="M-56 -32 H56 L44 -46 H-44 Z" fill="var(--c-roof2)"/>
      <path d="M-56 -32 H56" stroke="var(--c-gold)" stroke-width="3"/>
      <path d="M-52 -46 V-58 H-34 V-46 M18 -46 V-58 H36 V-46" fill="none" stroke="var(--c-wood2)" stroke-width="3"/>
      <path d="M-42 -60 v6" stroke="var(--c-dark)" stroke-width="2"/><ellipse cx="-42" cy="-52" rx="6" ry="8" fill="var(--c-red)"/><ellipse class="lamp" cx="-42" cy="-52" rx="3" ry="4.4"/><ellipse class="lamp-glow" cx="-42" cy="-52" rx="14" ry="12"/>
      <path d="M-64 -8 v-22" stroke="var(--c-wood2)" stroke-width="3"/><path d="M-64 -30 l18 5 l-18 6 Z" fill="var(--c-red)"/>
      <path d="M-66 2 q 16 2 24 8 M-72 8 q 16 2 24 6" fill="none" stroke="var(--c-light)" stroke-width="2.2" opacity=".5" stroke-linecap="round"/>
    </g>
  </g>`;
  return `
  <g id="l-city-front">
    <rect x="-40" y="806" width="1680" height="100" fill="var(--c-water)"/>
    <rect x="-40" y="860" width="1680" height="46" fill="var(--c-water2)" opacity=".5"/>
    <path d="M-40 808 H1640" stroke="var(--c-light)" stroke-width="2.6" opacity=".4"/>
    <path d="M-40 838 Q 240 834 480 839 T 980 838 T 1400 840 T 1640 836" fill="none" stroke="var(--c-water2)" stroke-width="2.4" opacity=".35"/>
    <path d="M-40 874 Q 280 868 560 875 T 1100 874 T 1640 872" fill="none" stroke="var(--c-water2)" stroke-width="2.6" opacity=".3"/>
    <g fill="none" stroke="var(--water-shine)" stroke-width="2.4" stroke-linecap="round" opacity=".5">${shimmer}</g>
    <g opacity=".26">
      <rect x="648" y="812" width="224" height="22" rx="6" fill="var(--c-plaster)"/>
      <rect x="700" y="836" width="120" height="40" rx="8" fill="var(--c-plaster)"/>
      <rect x="1110" y="812" width="90" height="26" rx="6" fill="var(--c-neonB)"/>
      <rect x="1310" y="812" width="70" height="24" rx="6" fill="var(--c-red)"/>
      <rect x="1480" y="812" width="60" height="34" rx="6" fill="var(--c-steel)"/>
    </g>
    <g class="lights-layer">
      <rect x="570" y="812" width="4" height="40" rx="2" fill="var(--c-gold)" opacity=".4"/>
      <rect x="760" y="812" width="5" height="56" rx="2.5" fill="var(--c-gold)" opacity=".48"/>
      <rect x="1130" y="812" width="5" height="38" rx="2.5" fill="var(--c-gold)" opacity=".38"/>
      <rect x="1340" y="812" width="4" height="34" rx="2" fill="var(--c-gold)" opacity=".36"/>
      <rect x="1504" y="812" width="4" height="44" rx="2" fill="var(--c-gold)" opacity=".36"/>
      <rect x="1124" y="808" width="6" height="48" rx="3" fill="#ff5aa0" opacity=".5"/>
      <rect x="1150" y="808" width="5" height="36" rx="2.5" fill="#ffd24a" opacity=".45"/>
      <rect x="1318" y="808" width="6" height="42" rx="3" fill="#ff8a5a" opacity=".45"/>
      <rect x="1376" y="808" width="5" height="34" rx="2.5" fill="#5fe0b0" opacity=".42"/>
      <rect x="742" y="808" width="6" height="52" rx="3" fill="#ffd24a" opacity=".42"/>
      <rect x="1256" y="808" width="5" height="38" rx="2.5" fill="#5fc8ff" opacity=".42"/>
    </g>
    <ellipse id="l-lake-reflection" cx="0" cy="852" rx="64" ry="82" fill="url(#l-glow-reflection)"/>
    ${paper}
    ${boat}
    ${boat2}
  </g>`;
}

function osakaArt() {
  return `
  ${osakaBackLayer()}
  <g id="l-city-mid">
    ${osakaDotonbori()}
    <g transform="translate(760 752) scale(1.09) translate(-760 -752)">${osakaCastle()}</g>
  </g>
  ${osakaStreet()}
  ${osakaWater()}`;
}

function jaipurChhatri(cx, base, s = 1) {
  return `<g transform="translate(${cx} ${base}) scale(${s})">
    <rect x="-22" y="-6" width="44" height="6" rx="2" fill="var(--c-cream2)"/>
    <rect x="-16" y="-24" width="5" height="18" fill="var(--c-cream)"/>
    <rect x="11" y="-24" width="5" height="18" fill="var(--c-cream)"/>
    <rect x="-10" y="-24" width="3" height="18" fill="var(--c-cream2)" opacity=".7"/>
    <rect x="7" y="-24" width="3" height="18" fill="var(--c-cream2)" opacity=".7"/>
    <path d="M-27 -24 Q 0 -33 27 -24 L21 -29 Q 0 -35 -21 -29 Z" fill="var(--c-rose)"/>
    <path d="M-20 -29 C-20 -42 -8 -48 0 -55 C8 -48 20 -42 20 -29 Z" fill="var(--c-cream)"/>
    <path d="M0 -55 C8 -48 20 -42 20 -29 H0 Z" fill="var(--c-cream2)" opacity=".6"/>
    <path d="M0 -55 V-67" stroke="var(--c-gold)" stroke-width="2.6"/>
    <circle cx="0" cy="-61" r="2.6" fill="var(--c-gold)"/>
    <path d="M0 -65 q 5 -3 7 -8" fill="none" stroke="var(--c-gold)" stroke-width="2" stroke-linecap="round"/>
  </g>`;
}

function jaipurFolk(x, base, s, kind, c1, c2) {
  const shadow = `<ellipse cx="0" cy="1" rx="15" ry="3.4" fill="var(--c-dark)" opacity=".22"/>`;
  if (kind === "woman") {
    return `<g transform="translate(${x} ${base}) scale(${s})">${shadow}<path d="M-13 0 C-12 -16 -8 -28 -5 -34 H5 C8 -28 12 -16 13 0 Z" fill="${c1}"/><path d="M-5 -32 C-9 -42 -8 -49 0 -53 C8 -49 9 -42 5 -32 Z" fill="${c2}"/><circle cx="0" cy="-49" r="6.4" fill="var(--c-sand2)"/><path d="M-8 -51 C-9 -61 9 -61 8 -51 C4 -55 -4 -55 -8 -51 Z" fill="${c1}"/><path d="M12 -28 L16 -40" stroke="var(--c-sand2)" stroke-width="5" stroke-linecap="round"/><circle cx="17" cy="-44" r="6.6" fill="${c2}"/><circle cx="17" cy="-51" r="4.6" fill="var(--c-gold)"/><path d="M-10 -14 q 10 5 20 0" fill="none" stroke="var(--c-gold)" stroke-width="2" opacity=".8"/></g>`;
  }
  if (kind === "turban") {
    return `<g transform="translate(${x} ${base}) scale(${s})">${shadow}<path d="M-7 -26 C-8 -14 -6 -5 -5 0 H-1 L0 -12 L1 0 H5 C6 -8 8 -15 7 -26 C4 -29 -4 -29 -7 -26 Z" fill="${c1}"/><path d="M-6 -26 L-3 -44 H4 L6 -26 Z" fill="${c2}"/><circle cx="0" cy="-50" r="7" fill="var(--c-sand2)"/><path d="M-10 -52 C-11 -63 11 -63 10 -52 C10 -47 -10 -47 -10 -52 Z" fill="${c1}"/><path d="M6 -53 q 10 -2 12 -10" fill="none" stroke="${c1}" stroke-width="4" stroke-linecap="round"/><path d="M4 -22 L14 -30" stroke="var(--c-sand2)" stroke-width="4.6" stroke-linecap="round"/></g>`;
  }
  if (kind === "drummer") {
    return `<g transform="translate(${x} ${base}) scale(${s})">${shadow}<path d="M-7 -26 C-8 -13 -6 -4 -5 0 H-1 L0 -11 L1 0 H5 C6 -8 8 -14 7 -26 C4 -29 -4 -29 -7 -26 Z" fill="${c1}"/><circle cx="0" cy="-33" r="6.6" fill="var(--c-sand2)"/><path d="M-10 -35 C-11 -46 11 -46 10 -35 Z" fill="${c2}"/><ellipse cx="12" cy="-21" rx="10" ry="8" fill="var(--c-wood)"/><ellipse cx="12" cy="-27" rx="10" ry="4" fill="var(--c-cream)"/><path d="M4 -31 L12 -38 L20 -31" fill="none" stroke="var(--c-gold)" stroke-width="2.4"/><path d="M-5 -22 L6 -26 M-5 -16 L6 -18" stroke="var(--c-sand2)" stroke-width="4" stroke-linecap="round"/></g>`;
  }
  if (kind === "basket") {
    return `<g transform="translate(${x} ${base}) scale(${s})">${shadow}<path d="M-13 0 C-12 -16 -8 -28 -5 -34 H5 C8 -28 12 -16 13 0 Z" fill="${c1}"/><path d="M-5 -32 C-9 -41 -8 -49 0 -53 C8 -49 9 -41 5 -32 Z" fill="${c2}"/><circle cx="0" cy="-49" r="6.2" fill="var(--c-sand2)"/><path d="M-9 -51 C-9 -61 9 -61 9 -51 Z" fill="${c1}"/><path d="M-17 -64 H17 L11 -54 H-11 Z" fill="var(--c-wood)"/><circle cx="-8" cy="-65" r="4.4" fill="var(--c-gold)"/><circle cx="0" cy="-66" r="4.6" fill="var(--c-red)"/><circle cx="8" cy="-65" r="4.4" fill="var(--c-green)"/><path d="M8 -32 L20 -42" stroke="var(--c-sand2)" stroke-width="4.6" stroke-linecap="round"/></g>`;
  }
  return `<g transform="translate(${x} ${base}) scale(${s})">${shadow}<path d="M-7 -26 C-8 -13 -6 -4 -5 0 H-1 L0 -11 L1 0 H5 C6 -8 8 -14 7 -26 C4 -29 -4 -29 -7 -26 Z" fill="${c1}"/><circle cx="0" cy="-33" r="6.4" fill="var(--c-sand2)"/><path d="M-10 -36 Q 0 -45 10 -36 Z" fill="${c2}"/><path d="M2 -30 L12 -40" stroke="var(--c-sand2)" stroke-width="4.6" stroke-linecap="round"/></g>`;
}

function jaipurHawaTier(cx, yTop, w, h, rows) {
  let out = `<rect x="${n(cx - w / 2)}" y="${yTop}" width="${w}" height="${h}" fill="var(--c-pink)"/>`;
  out += `<rect x="${n(cx + w * 0.28)}" y="${yTop}" width="${n(w * 0.22)}" height="${h}" fill="var(--c-pink2)" opacity=".38"/>`;
  out += `<rect x="${n(cx - w / 2 - 6)}" y="${yTop - 6}" width="${n(w + 12)}" height="8" rx="2" fill="var(--c-cream)"/>`;
  out += `<rect x="${n(cx - w / 2 - 6)}" y="${yTop + 2}" width="${n(w + 12)}" height="3" fill="var(--c-pink2)" opacity=".55"/>`;
  out += `<rect x="${n(cx - w / 2 - 4)}" y="${n(yTop + h - 4)}" width="${n(w + 8)}" height="4" fill="var(--c-cream2)"/>`;
  const margin = 14;
  const usable = w - margin * 2;
  const cols = Math.max(3, Math.round(usable / 24));
  const cw = usable / cols;
  const rh = (h - 14) / rows;
  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      const wx = cx - usable / 2 + (c + 0.5) * cw;
      const wy = yTop + 12 + r * rh;
      const ww = Math.min(13, cw * 0.6);
      const wh = Math.min(17, rh * 0.62);
      const variant = (r * 3 + c * 2 + Math.round(w)) % 4;
      const x0 = wx - ww / 2;
      const x1 = wx + ww / 2;
      let arch = `M${n(x0)} ${n(wy + wh)} V${n(wy + ww * 0.55)} Q${n(wx)} ${n(wy - ww * 0.12)} ${n(x1)} ${n(wy + ww * 0.55)} V${n(wy + wh)} Z`;
      if (variant === 1) arch = `M${n(x0)} ${n(wy + wh)} V${n(wy + ww * 0.5)} Q${n(x0)} ${n(wy + ww * 0.12)} ${n(wx)} ${n(wy)} Q${n(x1)} ${n(wy + ww * 0.12)} ${n(x1)} ${n(wy + ww * 0.5)} V${n(wy + wh)} Z`;
      else if (variant === 2) arch = `M${n(x0 - 1)} ${n(wy + wh)} V${n(wy + ww * 0.42)} L${n(x0 + 1.5)} ${n(wy + ww * 0.16)} H${n(x1 - 1.5)} L${n(x1 + 1)} ${n(wy + ww * 0.42)} V${n(wy + wh)} Z`;
      else if (variant === 3) arch = `M${n(x0)} ${n(wy + wh)} V${n(wy + ww * 0.62)} Q${n(x0)} ${n(wy + ww * 0.2)} ${n(wx - ww * 0.16)} ${n(wy + ww * 0.22)} Q${n(wx)} ${n(wy - ww * 0.06)} ${n(wx + ww * 0.16)} ${n(wy + ww * 0.22)} Q${n(x1)} ${n(wy + ww * 0.2)} ${n(x1)} ${n(wy + ww * 0.62)} V${n(wy + wh)} Z`;
      out += `<path d="${arch}" fill="${variant === 2 ? "var(--c-dark)" : "var(--c-arch)"}"/>`;
      out += `<path d="${arch}" fill="none" stroke="${variant % 2 === 0 ? "var(--c-cream)" : "var(--c-rose)"}" stroke-width="1.4" opacity=".9"/>`;
      if (variant === 3) out += `<circle cx="${n(wx)}" cy="${n(wy + ww * 0.26)}" r="1.7" fill="var(--c-cream)"/>`;
      out += `<path d="M${n(x0 - 3.8)} ${n(wy + 1)} Q${n(wx)} ${n(wy - 6.4)} ${n(x1 + 3.8)} ${n(wy + 1)} Z" fill="${variant % 2 === 0 ? "var(--c-rose)" : "var(--c-cream2)"}"/>`;
      out += `<rect x="${n(x0 - 1.4)}" y="${n(wy + wh)}" width="${n(ww + 2.8)}" height="2" fill="var(--c-cream2)" opacity=".9"/>`;
      if ((r * 5 + c * 3 + Math.round(w)) % 8 === 0) out += `<path class="win-lit" d="${arch}"/>`;
    }
  }
  return out;
}

function jaipurKite(x, y, s, fill, tail) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M0 -22 L15 0 L0 26 L-15 0 Z" fill="${fill}"/>
    <path d="M0 -22 L15 0 L0 26 Z" fill="var(--c-cream)" opacity=".28"/>
    <path d="M0 -22 V26 M-15 0 H15" stroke="var(--c-cream2)" stroke-width="1.4" opacity=".7" fill="none"/>
    <path d="M0 26 q ${tail} 12 ${-tail} 26 q ${tail} 10 ${-tail} 24" fill="none" stroke="${fill}" stroke-width="2" opacity=".85"/>
    <path d="M0 26 L-38 96" stroke="var(--c-dark)" stroke-width="1.2" opacity=".25" fill="none"/>
  </g>`;
}

function jaipurAmberFort() {
  let crenels = "";
  for (let cx0 = -106; cx0 <= 100; cx0 += 12) {
    if (cx0 > -80 && cx0 < -62) continue;
    if (cx0 > 14 && cx0 < 58) continue;
    crenels += `M${cx0} -44 v-7 h6 v7 h6 `;
  }
  let crenels2 = "";
  for (let cx0 = -66; cx0 <= 76; cx0 += 11) {
    if (cx0 > 4 && cx0 < 44) continue;
    crenels2 += `M${cx0} -68 v-7 h5.5 v7 h5.5 `;
  }
  return `<g transform="translate(344 618)">
    <ellipse cx="0" cy="2" rx="176" ry="9" fill="var(--c-dark)" opacity=".18"/>
    <path d="M-158 0 L-134 -44 H-90 L-78 -68 H84 L94 -48 H120 L142 0 Z" fill="var(--c-hill3)"/>
    <path d="M-158 0 L-134 -44 H-90 L-78 -68 H-30 L-44 -36 L-72 0 Z" fill="var(--c-hill2)" opacity=".85"/>
    <path d="M-132 -44 H116" stroke="var(--c-cream2)" stroke-width="3" opacity=".45"/>
    <path d="M-76 -68 H88" stroke="var(--c-cream2)" stroke-width="3" opacity=".45"/>
    <path d="${crenels}" fill="var(--c-hill3)"/>
    <path d="${crenels2}" fill="var(--c-hill2)"/>
    <rect x="-34" y="-104" width="96" height="36" fill="var(--c-hill2)"/>
    <rect x="-34" y="-104" width="96" height="5" fill="var(--c-cream2)" opacity=".55"/>
    <path d="M-24 -86 V-90 Q-18 -96 -12 -90 V-86 Z M-2 -86 V-90 Q4 -96 10 -90 V-86 Z M22 -86 V-90 Q28 -96 34 -90 V-86 Z M44 -86 V-90 Q50 -96 56 -90 V-86 Z" fill="var(--c-arch)"/>
    <g class="win-lit"><path d="M-24 -86 V-90 Q-18 -96 -12 -90 V-86 Z M22 -86 V-90 Q28 -96 34 -90 V-86 Z"/></g>
    ${jaipurChhatri(-12, -104, 0.5)}
    ${jaipurChhatri(30, -104, 0.62)}
    ${jaipurChhatri(70, -104, 0.5)}
    <path d="M30 -136 V-168" stroke="var(--c-gold)" stroke-width="2.8"/>
    <path d="M30 -168 h28 v8 h-28 Z" fill="var(--c-flag1)"/><path d="M30 -160 h28 v8 h-28 Z" fill="var(--c-flag2)"/><path d="M30 -152 h28 v8 h-28 Z" fill="var(--c-flag3)"/>
    <path d="M-98 -8 L-72 -30 H-56 L-64 -8 Z M64 -6 L76 -26 H96 L110 -6 Z" fill="var(--c-rose)" opacity=".8"/>
    <path d="M-94 -8 h10 v8 h-10 Z M-78 -8 h8 v8 h-8 Z" fill="var(--c-arch)" opacity=".7"/>
    <circle cx="-120" cy="-30" r="18" fill="none" stroke="var(--c-hill3)" stroke-width="8"/>
    <circle cx="-120" cy="-30" r="18" fill="none" stroke="var(--c-cream2)" stroke-width="2.4" stroke-dasharray="5 7" opacity=".6"/>
  </g>`;
}

function jaipurBackLayer() {
  const kites = jaipurKite(300, 214, 1.15, "var(--c-flag1)", 12) + jaipurKite(420, 168, 0.85, "var(--c-flag3)", 9) + jaipurKite(1250, 196, 1.0, "var(--c-accent)", 10) + jaipurKite(1360, 252, 0.75, "var(--c-teal)", 8) + jaipurKite(760, 142, 0.7, "var(--c-flag2)", 7);
  const bastion = (x, y) => `<g transform="translate(${x} ${y})"><rect x="-11" y="-24" width="22" height="34" fill="var(--c-hill3)"/><rect x="-11" y="-24" width="22" height="4" fill="var(--c-hill2)"/><rect x="-13" y="-29" width="5" height="6" fill="var(--c-hill3)"/><rect x="-2.5" y="-29" width="5" height="6" fill="var(--c-hill3)"/><rect x="8" y="-29" width="5" height="6" fill="var(--c-hill3)"/><path d="M-9 -30 Q 0 -40 9 -30 Z" fill="var(--c-hill2)"/><path d="M0 -38 V-52" stroke="var(--c-hill3)" stroke-width="2.4"/><path d="M0 -52 L14 -47 L0 -42 Z" fill="var(--c-flag1)"/></g>`;
  const wallA = "M-20 606 L120 578 L250 592 L380 566 L520 588 L650 572";
  const wallB = "M980 584 L1120 560 L1250 574 L1390 552 L1510 568 L1640 556";
  return `
  <g id="l-city-back">
    ${hill([[-40, 590], [180, 560], [400, 540], [620, 560], [840, 586], [1080, 562], [1320, 540], [1640, 570]], 770, "var(--c-far)")}
    ${hill([[-40, 630], [220, 600], [460, 586], [700, 606], [960, 620], [1220, 596], [1460, 582], [1640, 604]], 790, "var(--c-far2)", { opacity: 0.8 })}
    ${hill([[-40, 668], [200, 640], [430, 630], [640, 590], [860, 624], [1100, 640], [1340, 628], [1640, 652]], 800, "var(--c-hill)", { opacity: 0.95 })}
    ${hill([[-40, 716], [260, 692], [520, 698], [800, 716], [1080, 700], [1360, 692], [1640, 710]], 800, "var(--c-hill2)", { opacity: 0.95 })}
    ${jaipurAmberFort()}
    <path d="${wallA} M${wallB}" fill="none" stroke="var(--c-hill3)" stroke-width="9" stroke-linejoin="round"/>
    <path d="${wallA} M${wallB}" fill="none" stroke="var(--c-hill2)" stroke-width="4.6" stroke-dasharray="5 7"/>
    ${bastion(120, 578)}${bastion(380, 566)}${bastion(1250, 574)}${bastion(1510, 568)}
    ${kites}
    <g fill="none" stroke="var(--c-dark)" stroke-width="2.2" stroke-linecap="round" opacity=".35">
      <path d="M520 250 q 8 -8 16 0 q 8 -8 16 0 M700 210 q 6 -6 12 0 q 6 -6 12 0 M1100 300 q 8 -8 16 0 q 8 -8 16 0"/>
    </g>
  </g>
  <g id="l-city-far">
    ${skyline({ x: -20, end: 420, base: 746, minW: 34, maxW: 60, minH: 40, maxH: 100, fills: ["var(--c-far2)", "var(--c-cream2)"], win: true, winX: 15, winY: 20, seed: 821 })}
    ${skyline({ x: 980, end: 1300, base: 746, minW: 36, maxW: 62, minH: 44, maxH: 110, fills: ["var(--c-far2)", "var(--c-rose)"], win: true, winX: 15, winY: 20, seed: 822 })}
    <g fill="var(--c-cream2)">
      <path d="M60 700 h70 v46 h-70 Z M150 680 h56 v66 h-56 Z M240 694 h80 v52 h-80 Z"/>
    </g>
    <g fill="var(--c-pink2)" opacity=".55">
      <path d="M60 700 h70 v5 h-70 Z M150 680 h56 v5 h-56 Z M240 694 h80 v5 h-80 Z"/>
      <path d="M72 690 q 12 -14 24 0 Z M164 670 q 12 -14 24 0 Z M262 684 q 12 -14 24 0 Z M290 684 q 12 -14 24 0 Z"/>
    </g>
    <g fill="var(--c-arch)" opacity=".55">
      <path d="M72 746 V726 Q82 714 92 726 V746 Z M110 746 V726 Q120 714 130 726 V746 Z M164 746 V724 Q174 712 184 724 V746 Z M256 746 V724 Q266 712 276 724 V746 Z M296 746 V724 Q306 712 316 724 V746 Z"/>
    </g>
  </g>`;
}

function jaipurYantra() {
  let courses = "";
  for (let i = 0; i < 7; i += 1) {
    const y = 600 + i * 20;
    const f = (738 - y) / 164;
    const xl = 100 + 76 * f;
    const xr = 300 - 86 * f;
    if (xr - xl < 10) continue;
    courses += `<path d="M${n(xl)} ${y} H${n(xr)}" stroke="var(--c-stone2)" stroke-width="2.4" opacity=".6"/>`;
    for (let tx = xl + 10; tx < xr - 4; tx += 14) courses += `<path d="M${n(tx)} ${y} v-6" stroke="var(--c-stone2)" stroke-width="2" opacity=".5"/>`;
  }
  return `<g>
    <ellipse cx="196" cy="746" rx="130" ry="8" fill="var(--c-dark)" opacity=".2"/>
    <rect x="86" y="738" width="222" height="10" rx="2" fill="var(--c-cream2)"/>
    <path d="M100 738 L176 574 Q 196 560 214 574 L300 738 Z" fill="var(--c-stone)"/>
    <path d="M196 566 L214 574 L300 738 H206 Z" fill="var(--c-stone2)" opacity=".5"/>
    ${courses}
    <path d="M176 574 Q 196 560 214 574" fill="none" stroke="var(--c-cream)" stroke-width="5" stroke-linecap="round"/>
    <path d="M176 574 L196 604 L214 574 Z" fill="var(--c-cream)"/>
    <circle cx="196" cy="588" r="7" fill="var(--c-gold)"/>
    <g transform="translate(292 700)"><rect x="-18" y="-10" width="36" height="32" fill="var(--c-stone)"/><path d="M-22 -10 Q 0 -28 22 -10 Z" fill="var(--c-cream2)"/><rect x="-6" y="2" width="12" height="20" fill="var(--c-arch)" opacity=".8"/></g>
    <g transform="translate(104 712)"><rect x="-14" y="-8" width="28" height="26" fill="var(--c-stone)"/><path d="M-18 -8 Q 0 -24 18 -8 Z" fill="var(--c-cream2)"/><rect x="-5" y="2" width="10" height="16" fill="var(--c-arch)" opacity=".8"/></g>
    ${palm(64, 742, 0.5)}
    ${roundTree(340, 742, 0.44)}
  </g>`;
}

function jaipurHawaMahal() {
  const cx = 660;
  let out = `<ellipse cx="${cx}" cy="748" rx="234" ry="10" fill="var(--c-dark)" opacity=".2"/>`;
  out += `<rect x="430" y="738" width="460" height="12" rx="3" fill="var(--c-cream2)"/>`;
  out += `<rect x="442" y="746" width="436" height="6" rx="2" fill="var(--c-pink2)"/>`;
  out += jaipurHawaTier(cx, 642, 420, 98, 3);
  out += jaipurHawaTier(cx, 562, 364, 82, 2);
  out += jaipurHawaTier(cx, 492, 308, 72, 2);
  out += jaipurHawaTier(cx, 432, 252, 62, 2);
  out += jaipurHawaTier(cx, 382, 196, 52, 1);
  out += `<rect x="446" y="638" width="14" height="104" fill="var(--c-rose)" opacity=".5"/><rect x="860" y="638" width="14" height="104" fill="var(--c-pink2)" opacity=".5"/>`;
  out += `<path d="M446 646 q -10 46 4 94 M874 646 q 10 46 -4 94" fill="none" stroke="var(--c-cream2)" stroke-width="3" opacity=".8"/>`;
  out += jaipurChhatri(556, 384, 0.58) + jaipurChhatri(764, 384, 0.58);
  out += jaipurChhatri(596, 382, 0.95) + jaipurChhatri(724, 382, 0.95);
  out += `<g transform="translate(660 382)">
    <rect x="-34" y="-8" width="68" height="8" rx="2" fill="var(--c-cream2)"/>
    <path d="M-30 -8 C-30 -34 -12 -46 0 -58 C12 -46 30 -34 30 -8 Z" fill="var(--c-cream)"/>
    <path d="M0 -58 C12 -46 30 -34 30 -8 H0 Z" fill="var(--c-cream2)" opacity=".6"/>
    <path d="M-30 -8 Q 0 -18 30 -8" fill="none" stroke="var(--c-gold)" stroke-width="2.4" opacity=".8"/>
    <path d="M0 -58 V-84" stroke="var(--c-gold)" stroke-width="3"/>
    <circle cx="0" cy="-70" r="4.2" fill="var(--c-gold)"/>
    <path d="M0 -84 q 6 -4 8 -10" fill="none" stroke="var(--c-gold)" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M2 -106 h26 v8 h-26 Z" fill="var(--c-flag1)"/>
    <path d="M2 -98 h26 v8 h-26 Z" fill="var(--c-flag2)"/>
    <path d="M2 -90 h26 v8 h-26 Z" fill="var(--c-flag3)"/>
    <path d="M0 -84 V-108" stroke="var(--c-gold)" stroke-width="2.6"/>
  </g>`;
  out += `<path d="M596 318 V298 M724 318 V298" stroke="var(--c-gold)" stroke-width="2.4"/><path d="M596 298 l16 5 l-16 6 Z M724 298 l16 5 l-16 6 Z" fill="var(--c-flag1)"/>`;
  out += `<path d="M626 748 V700 Q660 668 694 700 V748 Z" fill="var(--c-arch)"/>`;
  out += `<path d="M632 748 V702 Q660 676 688 702 V748 Z" fill="var(--c-pink2)"/>`;
  out += `<path d="M642 748 V708 Q660 690 678 708 V748 Z" fill="var(--c-arch)" opacity=".85"/>`;
  out += `<path d="M626 748 V700 Q660 668 694 700 V748" fill="none" stroke="var(--c-cream)" stroke-width="3"/>`;
  for (const dx of [486, 526, 760, 800]) out += `<path d="M${dx} 748 V720 Q${dx + 11} 704 ${dx + 22} 720 V748 Z" fill="var(--c-arch)" opacity=".85"/><path d="M${dx} 748 V720 Q${dx + 11} 704 ${dx + 22} 720 V748" fill="none" stroke="var(--c-cream)" stroke-width="2"/>`;
  return out;
}

function jaipurCityPalace() {
  const cx = 1220;
  let out = `<ellipse cx="1220" cy="748" rx="230" ry="9" fill="var(--c-dark)" opacity=".2"/>`;
  out += `<rect x="1010" y="672" width="440" height="76" fill="var(--c-rose)"/>`;
  out += `<rect x="1010" y="672" width="440" height="6" fill="var(--c-cream)" opacity=".75"/>`;
  out += `<rect x="1010" y="678" width="440" height="3" fill="var(--c-pink2)" opacity=".55"/>`;
  out += `<rect x="1010" y="704" width="440" height="4" fill="var(--c-pink2)" opacity=".55"/>`;
  out += `<rect x="1442" y="672" width="8" height="76" fill="var(--c-cream2)" opacity=".8"/>`;
  let arches = "";
  let archLit = "";
  for (let i = 0; i < 13; i += 1) {
    const ax = 1024 + i * 32;
    if (ax > 1110 && ax < 1326) continue;
    const arch = `M${ax} 748 V716 Q${ax + 11} 702 ${ax + 22} 716 V748 Z`;
    arches += `<path d="${arch}" fill="var(--c-arch)" opacity=".85"/><path d="${arch}" fill="none" stroke="var(--c-cream)" stroke-width="2"/><path d="M${ax - 4} 720 Q${ax + 11} 698 ${ax + 26} 720" fill="none" stroke="var(--c-cream2)" stroke-width="2.4"/>`;
    if (i % 3 === 0) archLit += `<path class="win-lit" d="${arch}"/>`;
  }
  out += arches + `<g>${archLit}</g>`;
  for (const bx of [1050, 1090, 1352, 1392]) {
    out += `<g transform="translate(${bx} 668)"><rect x="-10" y="-14" width="20" height="14" rx="4" fill="var(--c-cream)"/><path d="M-12 -14 Q 0 -26 12 -14 Z" fill="var(--c-pink2)"/><rect x="-5" y="-10" width="10" height="9" fill="var(--c-arch)"/></g>`;
  }
  out += `<rect x="1120" y="480" width="200" height="268" fill="var(--c-pink)"/>`;
  out += `<rect x="1286" y="480" width="34" height="268" fill="var(--c-pink2)" opacity=".35"/>`;
  out += `<rect x="1112" y="474" width="216" height="10" rx="2" fill="var(--c-cream)"/>`;
  for (let f = 1; f < 4; f += 1) {
    const fy = 480 + f * 64;
    out += `<rect x="1114" y="${fy}" width="212" height="8" rx="2" fill="var(--c-cream)"/>`;
    out += `<rect x="1114" y="${fy + 8}" width="212" height="4" fill="var(--c-pink2)" opacity=".55"/>`;
  }
  let wins = "";
  let litWins = "";
  for (let f = 0; f < 4; f += 1) {
    const top = 492 + f * 64;
    for (let c = 0; c < 5; c += 1) {
      const wx = 1138 + c * 36;
      const arch = `M${wx} ${top + 36} V${top + 18} Q${wx + 10} ${top + 4} ${wx + 20} ${top + 18} V${top + 36} Z`;
      wins += `<path d="${arch}" fill="var(--c-arch)"/><path d="${arch}" fill="none" stroke="var(--c-cream)" stroke-width="2"/><path d="M${wx - 4} ${top + 38} h28" stroke="var(--c-cream2)" stroke-width="2.6"/><path d="M${wx - 5} ${top + 2} Q${wx + 10} ${top - 6} ${wx + 25} ${top + 2} Z" fill="var(--c-rose)"/>`;
      if ((f + c) % 3 === 0) litWins += `<path class="win-lit" d="${arch}"/>`;
    }
  }
  out += wins + `<g>${litWins}</g>`;
  for (const bx of [1120, 1320]) {
    for (let f = 0; f < 4; f += 1) {
      const by = 502 + f * 64;
      out += `<rect x="${bx - 10}" y="${by - 6}" width="20" height="22" rx="6" fill="var(--c-cream)"/><path d="M${bx - 10} ${by + 8} Q ${bx} ${by - 4} ${bx + 10} ${by + 8} Z" fill="var(--c-pink2)"/><rect x="${bx - 4}" y="${by + 3}" width="8" height="12" rx="3" fill="var(--c-arch)"/>`;
    }
  }
  out += `<g transform="translate(${cx} 480)">
    <rect x="-40" y="-6" width="80" height="6" rx="2" fill="var(--c-cream2)"/>
    <rect x="-30" y="-26" width="6" height="20" fill="var(--c-cream)"/><rect x="-4" y="-26" width="6" height="20" fill="var(--c-cream)"/><rect x="24" y="-26" width="6" height="20" fill="var(--c-cream)"/>
    <path d="M-42 -26 Q 0 -36 42 -26 L34 -32 Q 0 -40 -34 -32 Z" fill="var(--c-rose)"/>
    <path d="M-34 -32 C-34 -56 -14 -66 0 -80 C14 -66 34 -56 34 -32 Z" fill="var(--c-cream)"/>
    <path d="M0 -80 C14 -66 34 -56 34 -32 H0 Z" fill="var(--c-cream2)" opacity=".6"/>
    <path d="M-34 -32 Q 0 -44 34 -32" fill="none" stroke="var(--c-gold)" stroke-width="2.6" opacity=".85"/>
    <path d="M0 -80 V-118" stroke="var(--c-gold)" stroke-width="3"/>
    <circle cx="0" cy="-92" r="4.6" fill="var(--c-gold)"/>
    <rect x="2" y="-116" width="28" height="8" fill="var(--c-flag1)"/><rect x="2" y="-108" width="28" height="8" fill="var(--c-flag2)"/><rect x="2" y="-100" width="28" height="8" fill="var(--c-flag3)"/>
  </g>`;
  out += jaipurChhatri(1150, 480, 0.72) + jaipurChhatri(1290, 480, 0.72);
  out += jaipurChhatri(1044, 672, 0.66) + jaipurChhatri(1090, 672, 0.5) + jaipurChhatri(1352, 672, 0.5) + jaipurChhatri(1396, 672, 0.66);
  return out;
}

function jaipurCamel(x, base, s, flip, cloth) {
  return `<g transform="translate(${x} ${base}) scale(${s * flip} ${s})">
    <ellipse cx="4" cy="4" rx="70" ry="8" fill="var(--c-dark)" opacity=".22"/>
    <path d="M-40 -46 L-44 0 M-26 -40 L-28 0 M24 -42 L26 0 M40 -44 L44 0" stroke="var(--c-sand2)" stroke-width="8" stroke-linecap="round"/>
    <path d="M-50 0 h12 M-34 0 h12 M20 0 h12 M38 0 h12" stroke="var(--c-dark)" stroke-width="5" stroke-linecap="round"/>
    <path d="M-46 -46 C-50 -66 -34 -78 -18 -72 C-12 -86 6 -88 14 -74 C28 -80 44 -74 46 -58 C52 -52 50 -42 44 -40 C26 -34 -26 -34 -46 -46 Z" fill="var(--c-sand)"/>
    <path d="M-46 -46 C-26 -36 26 -36 46 -46 C40 -36 18 -30 0 -32 C-20 -32 -36 -38 -46 -46 Z" fill="var(--c-sand2)" opacity=".55"/>
    <path d="M-48 -54 q -12 12 -8 28" fill="none" stroke="var(--c-sand2)" stroke-width="5" stroke-linecap="round"/>
    <path d="M34 -62 C46 -78 58 -86 70 -82 L74 -66 C64 -68 54 -62 48 -50 Z" fill="var(--c-sand)"/>
    <ellipse cx="73" cy="-77" rx="12" ry="8.5" fill="var(--c-sand)" transform="rotate(-12 73 -77)"/>
    <path d="M64 -85 q -4 -8 -10 -6 q 2 8 8 10 Z" fill="var(--c-sand2)"/>
    <path d="M84 -76 l9 3 l-9 4 Z" fill="var(--c-sand2)"/>
    <circle cx="73" cy="-80" r="2.4" fill="var(--c-dark)"/>
    <path d="M66 -84 q 8 4 6 12 M62 -70 q 10 0 14 -6" fill="none" stroke="var(--c-red)" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M-14 -74 Q 6 -90 28 -70 L26 -48 Q 8 -40 -14 -50 Z" fill="${cloth}"/>
    <path d="M-14 -50 Q 8 -40 26 -48" fill="none" stroke="var(--c-gold)" stroke-width="3.4"/>
    <path d="M-10 -70 L-8 -50 M2 -74 L4 -48 M16 -70 L16 -46" stroke="var(--c-gold)" stroke-width="2" opacity=".8"/>
    <path d="M-28 -84 Q -6 -97 12 -85 L8 -77 Q -8 -85 -24 -78 Z" fill="var(--c-red)"/>
    <path d="M4 -98 L20 -96 L22 -68 L2 -68 Z" fill="var(--c-flag1)"/>
    <path d="M4 -98 L20 -96 L20 -88 L4 -90 Z" fill="var(--c-flag3)"/>
    <path d="M14 -94 L36 -72" stroke="var(--c-cream)" stroke-width="4" stroke-linecap="round"/>
    <circle cx="12" cy="-107" r="8" fill="var(--c-cream)"/>
    <path d="M3 -110 Q 12 -122 22 -110 Z" fill="var(--c-red)"/>
    <circle cx="15" cy="-108" r="1.6" fill="var(--c-dark)"/>
    <path d="M4 -86 q 8 -4 16 0" fill="none" stroke="var(--c-gold)" stroke-width="2.4"/>
  </g>`;
}

function jaipurElephant(x, base, s, flip) {
  return `<g transform="translate(${x} ${base}) scale(${s * flip} ${s})">
    <ellipse cx="4" cy="4" rx="100" ry="11" fill="var(--c-dark)" opacity=".24"/>
    <rect x="-64" y="-58" width="34" height="58" rx="12" fill="var(--c-sand2)"/>
    <rect x="-24" y="-56" width="34" height="56" rx="12" fill="var(--c-sand)"/>
    <rect x="24" y="-56" width="34" height="56" rx="12" fill="var(--c-sand2)"/>
    <rect x="56" y="-58" width="34" height="58" rx="12" fill="var(--c-sand)"/>
    <path d="M-64 -4 h34 M-24 -4 h34 M24 -4 h34 M56 -4 h34" stroke="var(--c-cream2)" stroke-width="6" opacity=".8"/>
    <path d="M-70 -62 C-74 -112 -28 -132 20 -124 C58 -118 80 -94 76 -62 C72 -42 44 -36 12 -38 C-24 -38 -62 -42 -70 -62 Z" fill="var(--c-sand)"/>
    <path d="M-42 -40 C-10 -32 40 -32 74 -46 L76 -62 C 60 -46 20 -42 -18 -46 Z" fill="var(--c-sand2)" opacity=".55"/>
    <path d="M52 -86 C64 -102 84 -110 98 -102 C110 -94 110 -78 102 -66 C96 -58 86 -56 80 -62 L88 -74 C 94 -80 92 -88 86 -90 C 78 -92 68 -86 62 -76 Z" fill="var(--c-sand)"/>
    <path d="M62 -84 C72 -98 88 -104 98 -98 L92 -66 C 82 -68 70 -74 62 -84 Z" fill="var(--c-sand2)" opacity=".6"/>
    <path d="M96 -68 C102 -50 98 -30 86 -14 C80 -8 72 -12 76 -22 C84 -36 86 -52 84 -66 Z" fill="var(--c-sand)"/>
    <path d="M88 -72 q 14 2 18 14" fill="none" stroke="var(--c-cream)" stroke-width="6" stroke-linecap="round"/>
    <circle cx="95" cy="-91" r="3.6" fill="var(--c-dark)"/>
    <path d="M84 -86 q 10 2 12 10" fill="none" stroke="var(--c-red)" stroke-width="3" stroke-linecap="round"/>
    <path d="M-66 -68 Q 0 -104 70 -78 L64 -58 Q 0 -82 -60 -50 Z" fill="var(--c-red)"/>
    <path d="M-64 -60 Q 0 -86 68 -68" fill="none" stroke="var(--c-gold)" stroke-width="4"/>
    <path d="M-50 -60 q 6 14 -2 26 M-26 -68 q 8 16 -2 30 M2 -74 q 8 16 -2 32 M30 -76 q 8 16 -2 30 M54 -72 q 6 12 -2 24" fill="none" stroke="var(--c-gold)" stroke-width="3.4" stroke-linecap="round"/>
    <g fill="var(--c-teal)"><circle cx="-36" cy="-62" r="4"/><circle cx="-10" cy="-68" r="4"/><circle cx="18" cy="-72" r="4"/><circle cx="44" cy="-72" r="4"/></g>
    <path d="M-70 -62 q -12 12 -10 28" fill="none" stroke="var(--c-cream)" stroke-width="4" stroke-linecap="round"/>
    <g transform="translate(-6 -126)">
      <path d="M-28 -4 H32 L24 -28 H-20 Z" fill="var(--c-gold)"/>
      <path d="M-24 -28 Q 2 -46 28 -28 Z" fill="var(--c-red)"/>
      <circle cx="2" cy="-36" r="4.4" fill="var(--c-gold)"/>
      <path d="M-24 -28 V-52 M28 -28 V-52 M-24 -52 Q 2 -64 28 -52" fill="none" stroke="var(--c-gold)" stroke-width="3"/>
      <path d="M-14 -4 V-32 M20 -4 V-32" stroke="var(--c-gold)" stroke-width="3"/>
      <path d="M-10 -40 H14 L16 -4 H-8 Z" fill="var(--c-teal)"/>
      <circle cx="2" cy="-49" r="7.5" fill="var(--c-cream)"/>
      <path d="M-7 -52 Q 2 -64 12 -52 Z" fill="var(--c-flag1)"/>
      <path d="M10 -42 L26 -32" stroke="var(--c-cream)" stroke-width="3.6" stroke-linecap="round"/>
    </g>
    <path d="M-2 -128 V-144" stroke="var(--c-gold)" stroke-width="2.6"/>
    <path d="M-2 -144 l18 5 l-18 6 Z" fill="var(--c-flag1)"/>
  </g>`;
}

function jaipurStreet() {
  const random = rng(303);
  let pavers = "";
  for (let i = 0; i < 84; i += 1) {
    const sx = -20 + random() * 1640;
    const sy = 756 + random() * 52;
    pavers += `<rect x="${n(sx)}" y="${n(sy)}" width="${n(14 + random() * 16)}" height="${n(4 + (sy - 756) * 0.05)}" rx="2" fill="var(--c-ground2)" opacity=".4"/>`;
  }
  const stripFills = ["var(--c-flag1)", "var(--c-flag3)", "var(--c-rose)", "var(--c-teal)", "var(--c-accent)", "var(--c-flag2)", "var(--c-red)"];
  let strips = "";
  stripFills.forEach((fill, i) => {
    const sx = -70 + i * 20;
    strips += `<path d="M${sx} -74 h14 l-1 46 h-14 Z" fill="${fill}"/><path d="M${sx} -74 h14 l-1 7 h-14 Z" fill="var(--c-gold)" opacity=".7"/>`;
  });
  const textileStall = `<g transform="translate(140 792)">
    <ellipse cx="0" cy="6" rx="86" ry="8" fill="var(--c-dark)" opacity=".22"/>
    <path d="M-72 0 V-96 M72 0 V-96 M-72 -96 H72" stroke="var(--c-wood2)" stroke-width="5" fill="none"/>
    <path d="M-84 -96 L-84 -84 L84 -84 L84 -96 Z" fill="var(--c-wood)"/>
    <g transform="translate(0 -10)">${strips}</g>
    <rect x="-74" y="-24" width="148" height="24" rx="2" fill="var(--c-wood)"/>
    <rect x="-74" y="-24" width="148" height="5" fill="var(--c-light)" opacity=".3"/>
    <rect x="-62" y="-19" width="26" height="14" rx="2" fill="var(--c-flag1)"/><rect x="-32" y="-19" width="26" height="14" rx="2" fill="var(--c-teal)"/><rect x="-2" y="-19" width="26" height="14" rx="2" fill="var(--c-rose)"/><rect x="28" y="-19" width="30" height="14" rx="2" fill="var(--c-gold)"/>
    <path d="M-84 -96 Q 0 -116 84 -96" fill="none" stroke="var(--c-gold)" stroke-width="2.4"/>
    <g fill="var(--c-accent)"><circle cx="-60" cy="-104" r="5"/><circle cx="-40" cy="-109" r="5"/><circle cx="-20" cy="-112" r="5"/><circle cx="0" cy="-113" r="5"/><circle cx="20" cy="-112" r="5"/><circle cx="40" cy="-109" r="5"/><circle cx="60" cy="-104" r="5"/></g>
    <circle class="lamp" cx="0" cy="-114" r="4"/><ellipse class="lamp-glow" cx="0" cy="-108" rx="52" ry="28"/>
  </g>`;
  const spiceStall = `<g transform="translate(952 788)">
    <ellipse cx="0" cy="6" rx="82" ry="8" fill="var(--c-dark)" opacity=".22"/>
    <rect x="-70" y="-36" width="140" height="36" rx="3" fill="var(--c-wood)"/>
    <rect x="-70" y="-36" width="140" height="5" fill="var(--c-light)" opacity=".3"/>
    <path d="M-80 -36 H80 L64 -64 H-64 Z" fill="var(--c-cream)"/>
    <path d="M-62 -64 L-70 -36 H-50 L-46 -64 Z M-22 -64 L-24 -36 H-4 L-4 -64 Z M18 -64 L20 -36 H40 L36 -64 Z M52 -64 L60 -36 H72 L64 -64 Z" fill="var(--c-flag3)"/>
    <path d="M-80 -36 H80" stroke="var(--c-dark)" stroke-width="3" opacity=".4"/>
    <ellipse cx="-48" cy="-38" rx="16" ry="6" fill="var(--c-gold)"/><ellipse cx="-48" cy="-40" rx="13" ry="4" fill="var(--c-accent)"/>
    <ellipse cx="-16" cy="-38" rx="16" ry="6" fill="var(--c-gold)"/><ellipse cx="-16" cy="-40" rx="13" ry="4" fill="var(--c-red)"/>
    <ellipse cx="16" cy="-38" rx="16" ry="6" fill="var(--c-gold)"/><ellipse cx="16" cy="-40" rx="13" ry="4" fill="var(--c-flag1)"/>
    <ellipse cx="48" cy="-38" rx="16" ry="6" fill="var(--c-gold)"/><ellipse cx="48" cy="-40" rx="13" ry="4" fill="var(--c-green)"/>
    <path d="M56 -64 V-90" stroke="var(--c-dark)" stroke-width="3.4"/>
    <path d="M56 -88 L94 -80 L56 -72 Z" fill="var(--c-flag1)"/>
    <path d="M-64 -64 H64" stroke="var(--c-gold)" stroke-width="2.4"/>
    <g fill="var(--c-accent)"><circle cx="-52" cy="-52" r="5"/><circle cx="-36" cy="-56" r="5"/><circle cx="-20" cy="-58" r="5"/></g>
    <g fill="var(--c-gold)"><circle cx="14" cy="-58" r="5"/><circle cx="30" cy="-56" r="5"/><circle cx="46" cy="-52" r="5"/></g>
    <ellipse class="lamp-glow" cx="0" cy="-34" rx="56" ry="30"/>
  </g>`;
  return `
  <g id="l-city-near">
    <rect x="-40" y="750" width="1680" height="62" fill="var(--c-ground)"/>
    <rect x="-40" y="750" width="1680" height="5" fill="var(--c-light)" opacity=".4"/>
    <path d="M-40 764 H1640" stroke="var(--c-cream2)" stroke-width="3" opacity=".85"/>
    <path d="M-40 770 H1640" stroke="var(--c-pink2)" stroke-width="2" opacity=".6"/>
    <g>${pavers}</g>
    <path d="M-40 806 H1640" stroke="var(--c-cream2)" stroke-width="3" opacity=".8"/>
    <rect x="-40" y="808" width="1680" height="4" fill="var(--c-pink2)" opacity=".5"/>
    ${puddles([[600, 802, 36, 4.6], [820, 798, 42, 5.2], [1250, 804, 34, 4.4], [160, 806, 30, 4]])}
    ${textileStall}
    ${spiceStall}
    ${jaipurCamel(228, 802, 0.64, 1, "var(--c-teal)")}
    ${jaipurCamel(352, 804, 0.56, 1, "var(--c-flag1)")}
    ${roundTree(46, 788, 0.66)}
    ${roundTree(906, 786, 0.52)}
    ${roundTree(1546, 788, 0.7)}
    ${palm(1602, 790, 0.7, { flip: true })}
    ${lampPost(424, 768, 0.9, { side: 1 })}
    ${lampPost(1478, 768, 0.9, { side: -1 })}
    ${person(300, 792, 0.86)}
    ${person(338, 794, 0.72, "var(--c-teal)")}
    ${person(478, 790, 0.8)}
    ${person(518, 792, 0.66, "var(--c-flag1)")}
    ${person(742, 792, 0.8, "var(--c-flag2)")}
    ${person(780, 794, 0.7, "var(--c-accent)")}
    ${person(1060, 790, 0.82)}
    ${person(1096, 792, 0.68, "var(--c-teal)")}
    ${person(1450, 792, 0.76, "var(--c-rose)")}
    ${person(1500, 794, 0.64)}
    ${jaipurFolk(140, 800, 0.82, "woman", "var(--c-flag1)", "var(--c-gold)")}
    ${jaipurFolk(170, 802, 0.74, "basket", "var(--c-teal)", "var(--c-red)")}
    ${jaipurFolk(700, 790, 0.78, "turban", "var(--c-flag2)", "var(--c-flag1)")}
    ${jaipurFolk(726, 792, 0.66, "woman", "var(--c-plum)", "var(--c-rose)")}
    ${jaipurFolk(1002, 790, 0.8, "turban", "var(--c-indigo)", "var(--c-gold)")}
    ${jaipurFolk(1204, 792, 0.76, "drummer", "var(--c-flag3)", "var(--c-red)")}
    ${jaipurFolk(1240, 794, 0.7, "woman", "var(--c-red)", "var(--c-marigold)")}
    ${jaipurFolk(1528, 794, 0.66, "turban", "var(--c-teal)", "var(--c-accent)")}
  </g>`;
}

function jaipurFront() {
  let petals = "";
  const random = rng(919);
  for (let i = 0; i < 26; i += 1) {
    const px = 60 + random() * 1480;
    const py = 824 + random() * 68;
    petals += `<ellipse cx="${n(px)}" cy="${n(py)}" rx="${n(3 + random() * 3)}" ry="${n(1.6 + random() * 1.4)}" fill="${i % 3 === 0 ? "var(--c-accent)" : i % 3 === 1 ? "var(--c-rose)" : "var(--c-gold)"}" opacity=".7"/>`;
  }
  let plaza = "";
  for (let i = 0; i < 5; i += 1) plaza += `<path d="M${-40 + i * 340} 900 Q ${130 + i * 340} 846 ${300 + i * 340} 900" fill="none" stroke="var(--c-ground2)" stroke-width="2.4" opacity=".45"/>`;
  const rickshaw = `<g transform="translate(548 878)">
    <ellipse cx="0" cy="10" rx="76" ry="7" fill="var(--c-dark)" opacity=".22"/>
    <circle cx="-42" cy="-2" r="24" fill="none" stroke="var(--c-dark)" stroke-width="4"/>
    <circle cx="-42" cy="-2" r="4" fill="var(--c-dark)"/>
    <circle cx="48" cy="-4" r="26" fill="none" stroke="var(--c-dark)" stroke-width="4"/>
    <circle cx="48" cy="-4" r="4" fill="var(--c-dark)"/>
    <path d="M-42 -2 L-4 -40 H30 L48 -4 M-4 -40 L-18 -66 H8 L30 -40 M-18 -66 L -4 -40" fill="none" stroke="var(--c-teal)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M-30 -70 H20 L14 -52 H-24 Z" fill="var(--c-flag1)"/>
    <path d="M-34 -70 H24 Q 22 -88 0 -92 Q -26 -88 -34 -70 Z" fill="var(--c-red)"/>
    <path d="M-34 -70 Q 0 -78 24 -70" fill="none" stroke="var(--c-gold)" stroke-width="3"/>
    <path d="M-22 -52 H10 L14 -34 H-26 Z" fill="var(--c-wood)"/>
    <circle cx="-20" cy="-86" r="8" fill="var(--c-cream)"/><path d="M-29 -89 Q -20 -100 -11 -89 Z" fill="var(--c-flag3)"/>
    <path d="M-22 -78 L-10 -60 L8 -64" fill="none" stroke="var(--c-cream)" stroke-width="6" stroke-linecap="round"/>
    <circle cx="-30" cy="-62" r="6" fill="var(--c-cream)"/><path d="M-38 -64 Q -30 -74 -22 -64 Z" fill="var(--c-flag1)"/><path d="M-34 -58 H-24 L-22 -38 H-36 Z" fill="var(--c-flag3)"/>
    <circle class="lamp" cx="26" cy="-58" r="3.4"/><ellipse class="lamp-glow" cx="26" cy="-58" rx="16" ry="16"/>
  </g>`;
  const rangoli = (rx, ry, s) => `<g transform="translate(${rx} ${ry}) scale(${s})"><ellipse cx="0" cy="0" rx="46" ry="16" fill="var(--c-cream)" opacity=".85"/><ellipse cx="0" cy="0" rx="38" ry="12.6" fill="var(--c-rose)"/><ellipse cx="0" cy="0" rx="28" ry="9.2" fill="var(--c-cream)"/><ellipse cx="0" cy="0" rx="19" ry="6.2" fill="var(--c-teal)"/><ellipse cx="0" cy="0" rx="10" ry="3.4" fill="var(--c-gold)"/><g fill="var(--c-flag1)"><circle cx="-43" cy="-2" r="2.4"/><circle cx="-30" cy="-11" r="2.4"/><circle cx="-12" cy="-15" r="2.4"/><circle cx="10" cy="-15" r="2.4"/><circle cx="30" cy="-11" r="2.4"/><circle cx="43" cy="-2" r="2.4"/><circle cx="30" cy="8" r="2.4"/><circle cx="10" cy="12" r="2.4"/><circle cx="-12" cy="12" r="2.4"/><circle cx="-30" cy="8" r="2.4"/></g></g>`;
  return `
  <g id="l-city-front">
    <rect x="-40" y="812" width="1680" height="92" fill="var(--c-ground)"/>
    <rect x="-40" y="812" width="1680" height="4" fill="var(--c-cream2)" opacity=".7"/>
    <rect x="-40" y="862" width="1680" height="42" fill="var(--c-ground2)" opacity=".55"/>
    <g>${plaza}</g>
    ${rangoli(372, 848, 0.86)}
    ${rangoli(1600, 856, 0.7)}
    ${petals}
    ${jaipurElephant(1000, 886, 0.8, 1)}
    ${rickshaw}
    ${person(352, 886, 0.9, "var(--c-teal)")}
    ${person(392, 888, 0.78, "var(--c-red)")}
    ${person(1340, 884, 0.86, "var(--c-cream)")}
    ${person(1384, 886, 0.72, "var(--c-flag1)")}
    ${person(1480, 890, 0.8, "var(--c-teal)")}
    ${jaipurFolk(96, 890, 0.94, "woman", "var(--c-flag3)", "var(--c-gold)")}
    ${jaipurFolk(132, 892, 0.82, "woman", "var(--c-rose)", "var(--c-teal)")}
    ${jaipurFolk(232, 886, 0.86, "basket", "var(--c-marigold)", "var(--c-red)")}
    ${jaipurFolk(660, 890, 0.86, "drummer", "var(--c-flag1)", "var(--c-plum)")}
    ${jaipurFolk(706, 892, 0.92, "woman", "var(--c-red)", "var(--c-gold)")}
    ${jaipurFolk(752, 890, 0.8, "woman", "var(--c-indigo)", "var(--c-rose)")}
    ${jaipurFolk(792, 892, 0.76, "turban", "var(--c-flag3)", "var(--c-accent)")}
    ${jaipurFolk(1228, 888, 0.86, "turban", "var(--c-teal)", "var(--c-red)")}
    ${jaipurFolk(1262, 890, 0.76, "woman", "var(--c-marigold)", "var(--c-flag1)")}
    ${jaipurFolk(1566, 890, 0.9, "woman", "var(--c-plum)", "var(--c-gold)")}
    ${jaipurFolk(1602, 892, 0.8, "turban", "var(--c-flag2)", "var(--c-teal)")}
    <g fill="none" stroke="var(--c-dark)" stroke-width="2.2" stroke-linecap="round" opacity=".35">
      <path d="M180 842 q 8 -8 16 0 q 8 -8 16 0 M1260 852 q 7 -7 14 0 q 7 -7 14 0"/>
    </g>
  </g>`;
}

function jaipurArt() {
  return `
  ${jaipurBackLayer()}
  <g id="l-city-mid">
    ${jaipurYantra()}
    ${jaipurHawaMahal()}
    ${jaipurCityPalace()}
  </g>
  ${jaipurStreet()}
  ${jaipurFront()}`;
}

function abuDhabiDome(cx, base, w, h, finial = true) {
  const hw = w / 2;
  const d = `M${n(cx - hw)} ${n(base)} C${n(cx - hw * 1.24)} ${n(base - h * 0.3)} ${n(cx - hw * 0.72)} ${n(base - h * 0.52)} ${n(cx - hw * 0.36)} ${n(base - h * 0.68)} C${n(cx - hw * 0.16)} ${n(base - h * 0.82)} ${n(cx - hw * 0.26)} ${n(base - h * 0.93)} ${n(cx)} ${n(base - h)} C${n(cx + hw * 0.26)} ${n(base - h * 0.93)} ${n(cx + hw * 0.16)} ${n(base - h * 0.82)} ${n(cx + hw * 0.36)} ${n(base - h * 0.68)} C${n(cx + hw * 0.72)} ${n(base - h * 0.52)} ${n(cx + hw * 1.24)} ${n(base - h * 0.3)} ${n(cx + hw)} ${n(base)} Z`;
  let out = `<path d="${d}" fill="var(--c-white)"/>`;
  let ribs = "";
  for (const f of [-0.72, -0.38, 0.38, 0.72]) ribs += `M${n(cx)} ${n(base - h)} Q${n(cx + hw * f * 1.25)} ${n(base - h * 0.56)} ${n(cx + hw * f)} ${n(base - 2)} `;
  out += `<path d="${ribs}" fill="none" stroke="var(--c-stone2)" stroke-width="1.6" opacity=".34"/>`;
  out += `<path d="M${n(cx)} ${n(base - h)} C${n(cx + hw * 0.26)} ${n(base - h * 0.93)} ${n(cx + hw * 0.16)} ${n(base - h * 0.82)} ${n(cx + hw * 0.36)} ${n(base - h * 0.68)} C${n(cx + hw * 0.72)} ${n(base - h * 0.52)} ${n(cx + hw * 1.24)} ${n(base - h * 0.3)} ${n(cx + hw)} ${n(base)} H${n(cx)} Z" fill="var(--c-stone2)" opacity=".22"/>`;
  out += `<path d="M${n(cx)} ${n(base - h)} C${n(cx + hw * 0.26)} ${n(base - h * 0.93)} ${n(cx + hw * 0.16)} ${n(base - h * 0.82)} ${n(cx + hw * 0.36)} ${n(base - h * 0.68)} C${n(cx + hw * 0.72)} ${n(base - h * 0.52)} ${n(cx + hw * 1.24)} ${n(base - h * 0.3)} ${n(cx + hw)} ${n(base)} H${n(cx)} Z" fill="var(--c-blue)" opacity=".15"/>`;
  out += `<path d="M${n(cx - hw * 0.8)} ${n(base - h * 0.2)} C${n(cx - hw * 0.98)} ${n(base - h * 0.48)} ${n(cx - hw * 0.56)} ${n(base - h * 0.74)} ${n(cx - hw * 0.24)} ${n(base - h * 0.86)} C${n(cx - hw * 0.56)} ${n(base - h * 0.64)} ${n(cx - hw * 0.72)} ${n(base - h * 0.42)} ${n(cx - hw * 0.64)} ${n(base - h * 0.2)} Z" fill="var(--c-light)" opacity=".75"/>`;
  out += `<path d="M${n(cx - hw * 0.56)} ${n(base - h * 0.5)} Q${n(cx)} ${n(base - h * 0.84)} ${n(cx + hw * 0.56)} ${n(base - h * 0.5)}" fill="none" stroke="var(--c-gold)" stroke-width="2" opacity=".7"/>`;
  let drumWin = "";
  for (let i = -2; i <= 2; i += 1) drumWin += `M${n(cx + i * hw * 0.26 - 2.4)} ${n(base - 1)} v-2.8 h4.8 v2.8 `;
  out += `<path d="${drumWin}" fill="var(--c-blue)" opacity=".5"/>`;
  out += `<rect x="${n(cx - hw * 0.98)}" y="${n(base - 4)}" width="${n(hw * 1.96)}" height="6" rx="2" fill="var(--c-stone)"/>`;
  if (finial) out += `<path d="M${n(cx)} ${n(base - h)} V${n(base - h - 22)}" stroke="var(--c-gold)" stroke-width="3"/><circle cx="${n(cx)}" cy="${n(base - h - 11)}" r="4.6" fill="var(--c-gold)"/><path d="M${n(cx)} ${n(base - h - 22)} q 6 -4 9 -10" fill="none" stroke="var(--c-gold)" stroke-width="2.4" stroke-linecap="round"/>`;
  return out;
}

function abuDhabiMinaret(cx, base, top, s = 1) {
  const hw = 9 * s;
  let out = `<rect x="${n(cx - hw)}" y="${n(top + 36 * s)}" width="${n(hw * 2)}" height="${n(base - top - 36 * s)}" fill="var(--c-white)"/>`;
  out += `<rect x="${n(cx + hw * 0.3)}" y="${n(top + 36 * s)}" width="${n(hw * 0.7)}" height="${n(base - top - 36 * s)}" fill="var(--c-stone2)" opacity=".3"/>`;
  out += `<rect x="${n(cx - hw)}" y="${n(base - 72 * s)}" width="${n(hw * 2)}" height="${n(5 * s)}" fill="var(--c-gold)" opacity=".8"/>`;
  out += `<rect x="${n(cx - hw)}" y="${n(base - 146 * s)}" width="${n(hw * 2)}" height="${n(4 * s)}" fill="var(--c-blue)" opacity=".65"/>`;
  out += `<rect x="${n(cx - 3 * s)}" y="${n(top + 96 * s)}" width="${n(6 * s)}" height="${n(46 * s)}" rx="${n(3 * s)}" fill="var(--c-arch)" opacity=".65"/>`;
  out += `<rect x="${n(cx - hw - 7 * s)}" y="${n(top + 40 * s)}" width="${n(hw * 2 + 14 * s)}" height="${n(7 * s)}" rx="${n(2 * s)}" fill="var(--c-stone)"/>`;
  out += `<rect x="${n(cx - hw - 5 * s)}" y="${n(top + 34 * s)}" width="${n(hw * 2 + 10 * s)}" height="${n(4 * s)}" rx="${n(2 * s)}" fill="var(--c-stone2)"/>`;
  let balusters = "";
  for (let i = -3; i <= 3; i += 1) balusters += `M${n(cx + i * 4 * s)} ${n(top + 34 * s)} v-9 `;
  out += `<path d="${balusters}" stroke="var(--c-stone)" stroke-width="${n(2.2 * s)}"/>`;
  out += `<rect x="${n(cx - hw - 6 * s)}" y="${n(top + 23 * s)}" width="${n(hw * 2 + 12 * s)}" height="${n(3.4 * s)}" rx="${n(1.6 * s)}" fill="var(--c-stone)"/>`;
  out += `<rect x="${n(cx - hw * 0.62)}" y="${n(top + 5 * s)}" width="${n(hw * 1.24)}" height="${n(20 * s)}" fill="var(--c-white)"/>`;
  out += `<rect x="${n(cx + hw * 0.2)}" y="${n(top + 5 * s)}" width="${n(hw * 0.42)}" height="${n(20 * s)}" fill="var(--c-stone2)" opacity=".3"/>`;
  out += `<path d="M${n(cx - hw * 0.92)} ${n(top + 8 * s)} C${n(cx - hw * 1.05)} ${n(top - 2 * s)} ${n(cx - hw * 0.4)} ${n(top - 8 * s)} ${n(cx)} ${n(top - 18 * s)} C${n(cx + hw * 0.4)} ${n(top - 8 * s)} ${n(cx + hw * 1.05)} ${n(top - 2 * s)} ${n(cx + hw * 0.92)} ${n(top + 8 * s)} Z" fill="var(--c-white)"/>`;
  out += `<path d="M${n(cx)} ${n(top - 18 * s)} V${n(top - 34 * s)}" stroke="var(--c-gold)" stroke-width="${n(2.8 * s)}"/><circle cx="${n(cx)}" cy="${n(top - 26 * s)}" r="${n(3.6 * s)}" fill="var(--c-gold)"/>`;
  out += `<path d="M${n(cx)} ${n(top - 34 * s)} q ${n(5 * s)} ${n(-3 * s)} ${n(7 * s)} ${n(-8 * s)}" fill="none" stroke="var(--c-gold)" stroke-width="${n(2 * s)}" stroke-linecap="round"/>`;
  return out;
}

function abuDhabiBackLayer() {
  const towers = [
    [1016, 46, 474, "var(--c-glass)"],
    [1072, 54, 424, "var(--c-glass2)"],
    [1136, 58, 378, "var(--c-glass)"],
    [1204, 50, 436, "var(--c-glass2)"],
    [1266, 46, 500, "var(--c-glass3)"]
  ];
  let etihad = "";
  towers.forEach(([x, w, top, fill], idx) => {
    const h = 748 - top;
    etihad += `<path d="M${x} 748 V${top + 20} L${x + w} ${top} V748 Z" fill="${fill}"/>`;
    etihad += `<path d="M${x} 748 V${top + 20} L${x + w * 0.28} ${top + 14} V748 Z" fill="var(--c-light)" opacity=".3"/>`;
    etihad += `<path d="M${x + w * 0.74} 748 V${top + 5} L${x + w} ${top} V748 Z" fill="var(--c-dark)" opacity=".16"/>`;
    let floors = "";
    for (let fy = top + 30; fy < 744; fy += 16) floors += `M${x + 2} ${fy} H${x + w - 2} `;
    etihad += `<path d="${floors}" stroke="var(--c-steel2)" stroke-width="1.6" opacity=".5"/>`;
    etihad += `<rect x="${n(x + w * 0.1)}" y="${top + 24}" width="4.5" height="${h - 38}" fill="var(--c-light)" opacity=".4"/><rect x="${n(x + w * 0.6)}" y="${top + 14}" width="3.5" height="${h - 24}" fill="var(--c-dark)" opacity=".14"/>`;
    etihad += `<g class="lights-layer">${facade(x + 5, top + 28, w - 10, h - 40, { cols: Math.max(3, Math.floor((w - 10) / 11)), rows: Math.max(8, Math.floor((h - 40) / 18)), mx: 2, my: 3, gx: 2, gy: 4, lit: 0.62, seed: 2100 + idx })}</g>`;
    etihad += `<path d="M${x + w * 0.5} ${top + 12} V${top - 26}" stroke="var(--c-steel)" stroke-width="2.4"/><circle class="lamp" cx="${x + w * 0.5}" cy="${top - 28}" r="3.4"/>`;
  });
  return `
  <g id="l-city-back">
    ${hill([[-40, 590], [200, 566], [420, 552], [640, 568], [880, 592], [1120, 566], [1360, 548], [1640, 574]], 780, "var(--c-far)")}
    ${hill([[-40, 636], [240, 610], [500, 596], [760, 616], [1020, 610], [1280, 590], [1640, 616]], 790, "var(--c-far2)", { opacity: 0.82 })}
    ${hill([[-40, 680], [220, 660], [480, 650], [740, 670], [1000, 662], [1280, 646], [1640, 668]], 800, "var(--c-dune)")}
    ${hill([[-40, 718], [280, 696], [560, 702], [840, 720], [1120, 700], [1400, 694], [1640, 710]], 800, "var(--c-dune2)", { opacity: 0.95 })}
    <g fill="var(--c-dune3)" opacity=".5">
      <circle cx="130" cy="700" r="24"/><circle cx="176" cy="690" r="30"/><circle cx="228" cy="700" r="24"/>
      <circle cx="1320" cy="686" r="22"/><circle cx="1370" cy="676" r="28"/><circle cx="1424" cy="686" r="22"/>
      <circle cx="1520" cy="700" r="22"/><circle cx="1568" cy="690" r="28"/><circle cx="1616" cy="700" r="22"/>
    </g>
    <g fill="none" stroke="var(--c-dark)" stroke-width="2.4" stroke-linecap="round" opacity=".36">
      <path d="M420 220 q 8 -8 16 0 q 8 -8 16 0 M680 180 q 6 -6 12 0 q 6 -6 12 0 M950 230 q 8 -8 16 0 q 8 -8 16 0 M1280 190 q 7 -7 14 0 q 7 -7 14 0"/>
    </g>
  </g>
  <g id="l-city-far">
    ${skyline({ x: -20, end: 200, base: 746, minW: 34, maxW: 56, minH: 34, maxH: 84, fills: ["var(--c-far2)", "var(--c-mid2)"], win: true, winX: 15, winY: 21, seed: 2001 })}
    ${etihad}
    ${skyline({ x: 1336, end: 1620, base: 748, minW: 34, maxW: 58, minH: 50, maxH: 130, fills: ["var(--c-far2)", "var(--c-mid)", "var(--c-mid2)"], win: true, winX: 15, winY: 21, seed: 2002 })}
    <rect x="-40" y="742" width="1680" height="12" fill="var(--c-far2)" opacity=".65"/>
  </g>`;
}

function abuDhabiMosque() {
  const cx = 540;
  let out = `<ellipse class="lamp-glow" cx="${cx}" cy="600" rx="380" ry="200"/>`;
  out += `<rect x="204" y="740" width="672" height="8" rx="2" fill="var(--c-stone)"/>`;
  out += `<rect x="210" y="656" width="660" height="84" fill="var(--c-white2)"/>`;
  out += `<rect x="210" y="700" width="660" height="40" fill="var(--c-stone)" opacity=".35"/>`;
  let piers = "";
  let arches = "";
  let archLights = "";
  for (let i = 0; i < 19; i += 1) {
    const ax = 222 + i * 34;
    const arch = `M${ax} 740 V694 A11 11 0 0 1 ${ax + 22} 694 V740 Z`;
    arches += `<path d="${arch}" fill="var(--c-arch)"/>`;
    arches += `<rect class="win-lit" x="${ax + 3}" y="718" width="16" height="18" rx="2"/>`;
    if (i % 2 === 0) archLights += `<path class="win-lit" d="${arch}"/>`;
    piers += `<rect x="${ax + 22}" y="682" width="12" height="58" fill="var(--c-white)"/><rect x="${ax + 20}" y="678" width="16" height="5" rx="1.5" fill="var(--c-gold)"/>`;
    piers += `<rect x="${ax + 19.5}" y="734" width="17" height="6" rx="1.5" fill="var(--c-stone2)" opacity=".55"/><rect x="${ax + 23}" y="700" width="4" height="34" fill="var(--c-stone2)" opacity=".28"/>`;
    if (i % 2 === 0) piers += `<circle cx="${ax + 11}" cy="670" r="4.6" fill="var(--c-blue)" opacity=".4"/><circle cx="${ax + 11}" cy="670" r="2" fill="var(--c-gold)" opacity=".85"/>`;
    arches += `<path d="${arch}" fill="none" stroke="var(--c-cream)" stroke-width="2"/>`;
  }
  out += piers + arches;
  out += `<g class="lights-layer">${archLights}</g>`;
  out += `<rect x="202" y="648" width="676" height="10" rx="2" fill="var(--c-white)"/>`;
  out += `<rect x="202" y="656" width="676" height="3" fill="var(--c-gold)" opacity=".75"/>`;
  out += `<rect x="210" y="659" width="660" height="4" fill="var(--c-dark)" opacity=".14"/>`;
  let tiles = "";
  for (let tx = 218; tx < 864; tx += 14) tiles += `M${tx} 661 l3.4 3.4 l-3.4 3.4 l-3.4 -3.4 Z `;
  out += `<path d="${tiles}" fill="var(--c-blue)" opacity=".55"/>`;
  let merlons = "";
  for (let mx = 208; mx < 874; mx += 18) merlons += `M${mx} 648 v-8 h9 v8 h9 `;
  out += `<path d="${merlons}" fill="var(--c-white)"/>`;
  out += `<rect x="268" y="612" width="64" height="36" fill="var(--c-white2)"/>`;
  out += `<rect x="268" y="612" width="64" height="5" fill="var(--c-light)" opacity=".6"/>`;
  out += abuDhabiDome(300, 612, 84, 58);
  out += `<rect x="748" y="612" width="64" height="36" fill="var(--c-white2)"/>`;
  out += `<rect x="748" y="612" width="64" height="5" fill="var(--c-light)" opacity=".6"/>`;
  out += abuDhabiDome(780, 612, 84, 58);
  out += abuDhabiDome(428, 580, 74, 54);
  out += abuDhabiDome(652, 580, 74, 54);
  out += `<rect x="484" y="566" width="112" height="16" fill="var(--c-white)"/>`;
  out += `<rect x="484" y="576" width="112" height="4" fill="var(--c-gold)" opacity=".8"/>`;
  let drum = "";
  for (let i = 0; i < 7; i += 1) {
    const dx = 494 + i * 14;
    drum += `<path d="M${dx} 574 V570 A4 4 0 0 1 ${dx + 8} 570 V574 Z" fill="var(--c-blue)" opacity=".7"/>`;
  }
  out += drum;
  out += abuDhabiDome(cx, 566, 162, 112);
  out += `<rect x="380" y="590" width="320" height="150" fill="var(--c-white)"/>`;
  out += `<rect x="636" y="590" width="34" height="150" fill="var(--c-stone2)" opacity=".22"/>`;
  out += `<rect x="670" y="590" width="30" height="150" fill="var(--c-blue)" opacity=".18"/>`;
  out += `<rect x="380" y="590" width="320" height="12" fill="var(--c-stone2)" opacity=".2"/>`;
  out += `<rect x="392" y="692" width="296" height="48" fill="var(--c-stone)" opacity=".2"/>`;
  out += `<rect x="372" y="580" width="336" height="11" rx="2" fill="var(--c-white)"/>`;
  out += `<rect x="372" y="589" width="336" height="3.4" fill="var(--c-gold)" opacity=".8"/>`;
  let frieze = "";
  for (let fx = 382; fx < 698; fx += 14) frieze += `M${fx} 584 l3.6 3.6 l-3.6 3.6 l-3.6 -3.6 Z `;
  out += `<path d="${frieze}" fill="var(--c-blue)" opacity=".6"/>`;
  let hallMerlons = "";
  for (let mx = 378; mx < 702; mx += 18) hallMerlons += `M${mx} 580 v-9 h9 v9 h9 `;
  out += `<path d="${hallMerlons}" fill="var(--c-white)"/>`;
  for (const [mx, my] of [[404, 610], [676, 610], [488, 606], [592, 606]]) {
    out += `<path d="M${mx} ${my - 7} l7 7 l-7 7 l-7 -7 Z" fill="var(--c-gold)" opacity=".7"/>`;
    out += `<circle cx="${mx}" cy="${my}" r="2.4" fill="var(--c-blue)"/>`;
  }
  out += `<rect x="392" y="636" width="96" height="3" fill="var(--c-gold)" opacity=".45"/><rect x="592" y="636" width="96" height="3" fill="var(--c-gold)" opacity=".45"/>`;
  for (const ax of [414, 614]) {
    out += `<path d="M${ax} 740 V676 Q${ax + 26} 642 ${ax + 52} 676 V740 Z" fill="var(--c-cream)"/>`;
    out += `<path d="M${ax + 6} 740 V678 Q${ax + 26} 654 ${ax + 46} 678 V740 Z" fill="var(--c-arch)"/>`;
    out += `<path class="win-lit" d="M${ax + 6} 740 V678 Q${ax + 26} 654 ${ax + 46} 678 V740 Z"/>`;
    out += `<path d="M${ax} 740 V676 Q${ax + 26} 642 ${ax + 52} 676 V740" fill="none" stroke="var(--c-gold)" stroke-width="2.4"/>`;
    out += `<circle cx="${ax + 26}" cy="674" r="6" fill="var(--c-teal)" opacity=".75"/>`;
  }
  for (const [mx, my] of [[502, 640], [578, 640], [418, 660], [662, 660]]) {
    out += `<g transform="translate(${mx} ${my})"><circle r="6.5" fill="var(--c-blue)" opacity=".35"/><circle r="3" fill="var(--c-gold)" opacity=".85"/>${[0, 60, 120, 180, 240, 300].map((a) => `<ellipse cx="0" cy="-8.6" rx="2.2" ry="4" fill="var(--c-teal)" opacity=".6" transform="rotate(${a})"/>`).join("")}</g>`;
  }
  out += `<path d="M486 740 V628 Q540 556 594 628 V740 Z" fill="var(--c-cream)"/>`;
  out += `<path d="M494 740 V630 Q540 568 586 630 V740 Z" fill="none" stroke="var(--c-gold)" stroke-width="3"/>`;
  out += `<path d="M504 740 V634 Q540 588 576 634 V740 Z" fill="var(--c-arch)"/>`;
  out += `<path class="win-lit" d="M504 740 V634 Q540 588 576 634 V740 Z"/>`;
  out += `<path d="M504 740 V634 Q540 588 576 634 V740" fill="none" stroke="var(--c-gold)" stroke-width="2.4"/>`;
  out += `<circle class="lamp" cx="540" cy="646" r="6"/><ellipse class="lamp-glow" cx="540" cy="660" rx="46" ry="48"/>`;
  out += `<path d="M540 600 V622" stroke="var(--c-gold)" stroke-width="2.4"/><circle cx="540" cy="624" r="5" fill="var(--c-gold)"/>`;
  out += abuDhabiMinaret(372, 744, 392, 0.92);
  out += abuDhabiMinaret(708, 744, 392, 0.92);
  out += abuDhabiMinaret(214, 748, 344, 1.16);
  out += abuDhabiMinaret(866, 748, 344, 1.16);
  out += `<ellipse class="lamp-glow" cx="300" cy="584" rx="86" ry="74"/><ellipse class="lamp-glow" cx="780" cy="584" rx="86" ry="74"/><ellipse class="lamp-glow" cx="428" cy="562" rx="72" ry="62"/><ellipse class="lamp-glow" cx="652" cy="562" rx="72" ry="62"/><ellipse class="lamp-glow" cx="540" cy="524" rx="160" ry="118"/>`;
  return out;
}

function abuDhabiMidRight() {
  const cx = 1470;
  let out = "";
  const villas = [[924, 62, 690], [992, 54, 704], [1252, 66, 684], [1324, 52, 700], [1572, 62, 680]];
  villas.forEach(([x, w, top], idx) => {
    const h = 748 - top;
    out += `<rect x="${x}" y="${top}" width="${w}" height="${h}" fill="${idx % 2 === 0 ? "var(--c-cream)" : "var(--c-mid)"}"/>`;
    out += `<rect x="${x}" y="${top}" width="${w}" height="4" fill="var(--c-light)" opacity=".6"/>`;
    out += `<rect x="${n(x + w * 0.82)}" y="${top}" width="${n(w * 0.18)}" height="${h}" fill="var(--c-dark)" opacity=".1"/>`;
    out += `<path d="M${x + 10} 748 V${top + 26} A10 10 0 0 1 ${x + 30} ${top + 26} V748 Z" fill="var(--c-arch)" opacity=".8"/>`;
    out += `<path class="win-lit" d="M${x + 10} 748 V${top + 26} A10 10 0 0 1 ${x + 30} ${top + 26} V748 Z"/>`;
    out += `<path d="M${x + w - 30} 748 V${top + 30} Q${x + w - 21} ${top + 20} ${x + w - 12} ${top + 30} V748 Z" fill="var(--c-arch)" opacity=".7"/>`;
    out += `<path d="M${n(x + w * 0.42)} ${top} q 8 -10 16 0 Z" fill="var(--c-white)"/>`;
  });
  out += `<ellipse cx="${cx}" cy="748" rx="96" ry="8" fill="var(--c-dark)" opacity=".2"/>`;
  out += `<path d="M1386 748 L1424 692 H1516 L1554 748 Z" fill="var(--c-stone)"/>`;
  out += `<path d="M1386 748 L1424 692 H1470 V748 Z" fill="var(--c-light)" opacity=".35"/>`;
  out += `<path d="M1424 692 L1442 668 H1498 L1516 692 Z" fill="var(--c-stone2)"/>`;
  out += `<path d="M1428 740 L1436 716 H1462 V740 Z M1478 740 V716 H1504 L1512 740 Z" fill="var(--c-arch)" opacity=".8"/>`;
  out += `<path class="win-lit" d="M1428 740 L1436 716 H1462 V740 Z M1478 740 V716 H1504 L1512 740 Z"/>`;
  out += `<rect x="1376" y="704" width="54" height="44" fill="var(--c-stone2)"/>`;
  out += `<path d="M1384 742 V720 H1394 V742 Z M1402 742 V720 H1412 V742 Z" fill="var(--c-glass2)"/>`;
  out += `<rect x="1376" y="704" width="54" height="4" fill="var(--c-light)" opacity=".5"/>`;
  out += `<circle cx="${cx}" cy="606" r="68" fill="var(--c-steel)"/>`;
  out += `<circle cx="${cx}" cy="606" r="62" fill="var(--c-glass2)"/>`;
  out += `<circle cx="${cx}" cy="606" r="54" fill="var(--c-glass)"/>`;
  let floors = "";
  for (let k = -3; k <= 3; k += 1) {
    const fy = 606 + k * 14;
    const hw = Math.sqrt(Math.max(0, 54 * 54 - (fy - 606) * (fy - 606)));
    floors += `M${n(cx - hw)} ${fy} H${n(cx + hw)} `;
  }
  out += `<path d="${floors}" stroke="var(--c-steel)" stroke-width="2" opacity=".55" fill="none"/>`;
  for (let k = -2; k <= 2; k += 1) {
    const fx = cx + k * 20;
    const hh = Math.sqrt(Math.max(0, 54 * 54 - k * 20 * k * 20));
    out += `<path d="M${fx} ${n(606 - hh)} V${n(606 + hh)}" stroke="var(--c-steel)" stroke-width="1.6" opacity=".32"/>`;
  }
  out += `<circle cx="${cx}" cy="606" r="22" fill="var(--c-glass3)" opacity=".8"/><circle cx="${cx}" cy="606" r="13" fill="var(--c-steel)"/>`;
  out += `<path d="M1420 574 A62 62 0 0 1 1462 545 L1452 566 A40 40 0 0 0 1432 588 Z" fill="var(--c-glass3)" opacity=".55"/>`;
  out += `<g class="lights-layer"><circle cx="${cx}" cy="606" r="54" fill="none" stroke="var(--c-gold)" stroke-width="2.4" opacity=".5"/><path d="${floors}" stroke="var(--c-gold)" stroke-width="1.8" opacity=".4" fill="none"/></g>`;
  out += palm(968, 748, 0.5) + palm(1232, 748, 0.56, { flip: true }) + palm(1596, 748, 0.5);
  return out;
}

function abuDhabiStreet() {
  const random = rng(505);
  let joints = "";
  for (let jx = -20; jx < 1640; jx += 84) joints += `M${jx} 768 L${jx - 26} 800 `;
  joints += "M-40 780 H1640 ";
  let tiles = "";
  for (let i = 0; i < 60; i += 1) {
    const sx = -20 + random() * 1640;
    const sy = 768 + random() * 30;
    tiles += `<ellipse cx="${n(sx)}" cy="${n(sy)}" rx="${n(10 + random() * 12)}" ry="${n(1.6 + (sy - 764) * 0.05)}" fill="var(--c-ground2)" opacity=".4"/>`;
  }
  let balusters = "";
  for (let bx = -4; bx <= 1610; bx += 22) {
    if (bx % 154 < 22) balusters += `<rect x="${bx - 4}" y="786" width="14" height="22" rx="2" fill="var(--c-white)"/><circle cx="${bx + 3}" cy="783" r="6" fill="var(--c-white)"/>`;
    else balusters += `<rect x="${bx}" y="790" width="5" height="18" rx="2" fill="var(--c-white)"/>`;
  }
  const bench = (x, s) => `<g transform="translate(${x} 790) scale(${s})"><ellipse cx="0" cy="3" rx="46" ry="5" fill="var(--c-dark)" opacity=".2"/><rect x="-40" y="-22" width="80" height="7" rx="2" fill="var(--c-wood)"/><rect x="-40" y="-34" width="80" height="6" rx="2" fill="var(--c-wood)"/><path d="M-34 -22 V0 M34 -22 V0 M-34 -34 V-22 M34 -34 V-22" stroke="var(--c-steel2)" stroke-width="4"/></g>`;
  const flag = `<g transform="translate(1560 800)"><ellipse cx="0" cy="2" rx="16" ry="4" fill="var(--c-dark)" opacity=".22"/><rect x="-2.6" y="-150" width="5.2" height="150" fill="var(--c-steel)"/><circle cx="0" cy="-152" r="5" fill="var(--c-gold)"/><rect x="2.6" y="-150" width="16" height="34" fill="var(--c-red)"/><rect x="18.6" y="-150" width="58" height="11.4" fill="var(--c-green)"/><rect x="18.6" y="-138.6" width="58" height="11.4" fill="var(--c-white)"/><rect x="18.6" y="-127.2" width="58" height="11.2" fill="var(--c-dark)"/></g>`;
  const car = (cx0, fill, flip = 1) => `<g transform="translate(${cx0} 761) scale(${flip * 0.8} 0.8)"><ellipse cx="0" cy="3" rx="66" ry="6" fill="var(--c-dark)" opacity=".25"/><path d="M-60 0 C-62 -12 -54 -18 -40 -19 L-24 -20 L-8 -36 H26 L42 -20 L56 -17 C64 -15 66 -8 64 0 Z" fill="${fill}"/><path d="M-6 -33 H12 L10 -21 H-18 Z M16 -33 H25 L39 -21 H18 Z" fill="var(--c-glass2)"/><path d="M-24 -20 L-8 -36 H26 L42 -20 Z" fill="none" stroke="var(--c-light)" stroke-width="1.6" opacity=".55"/><path d="M-60 -8 H64" stroke="var(--c-light)" stroke-width="2.4" opacity=".5"/><circle cx="-38" cy="0" r="12" fill="var(--c-dark)"/><circle cx="-38" cy="0" r="5.4" fill="var(--c-steel)"/><circle cx="38" cy="0" r="12" fill="var(--c-dark)"/><circle cx="38" cy="0" r="5.4" fill="var(--c-steel)"/><rect class="lamp" x="55" y="-14" width="9" height="5" rx="2"/><rect class="lamp" x="-63" y="-14" width="7" height="5" rx="2"/></g>`;
  return `
  <g id="l-city-near">
    <rect x="-40" y="750" width="1680" height="58" fill="var(--c-ground)"/>
    <rect x="-40" y="750" width="1680" height="6" fill="var(--c-light)" opacity=".45"/>
    <rect x="-40" y="750" width="1680" height="14" fill="var(--c-asphalt)"/>
    <rect x="-40" y="750" width="1680" height="2" fill="var(--c-light)" opacity=".4"/>
    <path d="M-40 757 H1640" stroke="var(--c-light)" stroke-width="2.2" stroke-dasharray="34 26" opacity=".6"/>
    <rect x="-40" y="764" width="1680" height="3" fill="var(--c-stone2)"/>
    <path d="M-40 767 H1640" stroke="var(--c-light)" stroke-width="1.6" opacity=".5"/>
    ${car(118, "var(--c-white)")}
    ${car(664, "var(--c-red)")}
    ${car(1262, "var(--c-gold)", -1)}
    <g>${tiles}</g>
    <path d="${joints}" stroke="var(--c-ground2)" stroke-width="2" opacity=".5" fill="none"/>
    ${puddles([[340, 778, 34, 4.6], [720, 782, 40, 5], [1180, 776, 32, 4.4], [1460, 780, 36, 4.6]])}
    <path d="M-40 786 H1640" stroke="var(--c-stone2)" stroke-width="2.4" opacity=".7"/>
    <g>
      <rect x="380" y="768" width="180" height="9" rx="3" fill="var(--c-stone)"/>
      <rect x="386" y="770" width="168" height="5" rx="2" fill="var(--c-water)"/>
      <path d="M398 772.5 H470 M486 772.5 H542" stroke="var(--c-light)" stroke-width="1.4" opacity=".65"/>
      <rect x="900" y="768" width="220" height="9" rx="3" fill="var(--c-stone)"/>
      <rect x="906" y="770" width="208" height="5" rx="2" fill="var(--c-water)"/>
      <path d="M922 772.5 H1000 M1030 772.5 H1100" stroke="var(--c-light)" stroke-width="1.4" opacity=".65"/>
    </g>
    ${bench(178, 0.9)}
    ${bench(1028, 0.9)}
    ${flag}
    ${palm(62, 790, 0.82)}
    ${palm(244, 788, 0.64, { flip: true })}
    ${palm(432, 790, 0.74)}
    ${palm(930, 788, 0.62)}
    ${palm(1136, 790, 0.78, { flip: true })}
    ${palm(1344, 788, 0.66)}
    ${palm(1672, 788, 0.72, { flip: true })}
    ${lampPost(322, 768, 0.95, { side: 1 })}
    ${lampPost(742, 768, 0.9, { side: -1 })}
    ${lampPost(1206, 768, 0.95, { side: 1 })}
    ${lampPost(1436, 768, 0.9, { side: -1 })}
    <g transform="translate(1496 792)">
      <ellipse cx="0" cy="4" rx="52" ry="6" fill="var(--c-dark)" opacity=".22"/>
      <rect x="-44" y="-46" width="88" height="46" rx="3" fill="var(--c-cream)"/>
      <rect x="-44" y="-46" width="88" height="5" fill="var(--c-light)" opacity=".7"/>
      <rect x="-34" y="-36" width="42" height="24" rx="2" fill="var(--c-arch)" opacity=".85"/>
      <rect class="win-lit" x="-34" y="-36" width="42" height="24" rx="2"/>
      <path d="M-30 -34 L20 -16 M-30 -16 L20 -34" stroke="var(--c-cream)" stroke-width="2" opacity=".5"/>
      <rect x="16" y="-40" width="22" height="40" rx="2" fill="var(--c-teal)"/>
      <rect x="-52" y="-62" width="104" height="16" rx="3" fill="var(--c-teal)"/>
      <path d="M-58 -62 H58 L48 -80 H-48 Z" fill="var(--c-white)"/>
      <path d="M-58 -62 H58" stroke="var(--c-gold)" stroke-width="3"/>
      <g fill="var(--c-white)"><rect x="-36" y="-56" width="14" height="4" rx="1"/><rect x="-16" y="-56" width="14" height="4" rx="1"/><rect x="4" y="-56" width="14" height="4" rx="1"/><rect x="24" y="-56" width="14" height="4" rx="1"/></g>
      <path d="M-30 -44 v8 M0 -44 v8 M30 -44 v8" stroke="var(--c-teal)" stroke-width="2" opacity=".5"/>
      <circle class="lamp" cx="0" cy="-44" r="3"/><ellipse class="lamp-glow" cx="0" cy="-42" rx="40" ry="28"/>
    </g>
    <rect x="-40" y="791" width="1680" height="5" rx="2" fill="var(--c-white)"/>
    ${balusters}
    <rect x="-40" y="802" width="1680" height="4" fill="var(--c-stone)"/>
    ${person(162, 778, 0.8, "var(--c-white)")}
    ${person(520, 776, 0.86, "var(--c-light)")}
    ${person(560, 778, 0.72, "var(--c-dark)")}
    ${person(620, 780, 0.72, "var(--c-teal)")}
    ${person(650, 782, 0.56, "var(--c-gold)")}
    ${person(820, 778, 0.78, "var(--c-light)")}
    ${person(852, 776, 0.82, "var(--c-light)")}
    ${person(888, 778, 0.68, "var(--c-teal)")}
    ${person(1092, 780, 0.8, "var(--c-white)")}
    ${person(1160, 778, 0.74, "var(--c-red)")}
    ${person(1272, 776, 0.78, "var(--c-dark)")}
    ${person(1312, 778, 0.64, "var(--c-red)")}
    ${person(1394, 778, 0.8, "var(--c-white)")}
  </g>`;
}

function abuDhabiWater() {
  let shimmer = "";
  const lines = [[80, 838, 90], [230, 868, 80], [560, 836, 86], [720, 884, 92], [1120, 842, 96], [1250, 872, 80], [1420, 838, 88], [1530, 886, 60]];
  lines.forEach(([sx, sy, len], index) => {
    shimmer += `<path class="water-shimmer" style="--delay:-${(0.7 + index * 0.55).toFixed(1)}s" d="M${sx} ${sy} H${sx + len}"/>`;
  });
  const dhow = `<g transform="translate(1140 864)">
    <g class="city-bob" style="--bob-dur:6.4s">
      <ellipse cx="0" cy="20" rx="112" ry="7" fill="var(--c-water2)" opacity=".55"/>
      <path d="M-104 4 Q -84 20 0 20 Q 84 20 104 4 L88 -10 H-88 Z" fill="var(--c-wood2)"/>
      <path d="M-94 -8 H96 L88 0 H-96 Z" fill="var(--c-wood)"/>
      <rect x="-74" y="-22" width="120" height="14" rx="3" fill="var(--c-cream)"/>
      <path d="M-66 -16 H36" stroke="var(--c-gold)" stroke-width="3" opacity=".8"/>
      <path d="M-6 -10 V-152" stroke="var(--c-wood2)" stroke-width="5"/>
      <path d="M2 -146 Q 66 -102 84 -26 L2 -24 Z" fill="var(--c-sail)"/>
      <path d="M2 -146 Q 40 -102 54 -26 L2 -24 Z" fill="var(--c-cream)" opacity=".35"/>
      <path d="M-10 -122 Q -50 -86 -64 -30 L-10 -26 Z" fill="var(--c-white2)"/>
      <path d="M2 -26 H88" stroke="var(--c-wood2)" stroke-width="4"/>
      <path d="M-6 -152 L26 -144 L-6 -136 Z" fill="var(--c-red)"/>
      <circle class="lamp" cx="-74" cy="-10" r="4"/><circle class="lamp" cx="82" cy="-10" r="4"/>
      <ellipse class="lamp-glow" cx="0" cy="-8" rx="70" ry="26"/>
      <path d="M-90 14 q 22 8 46 5 M-98 20 q 28 8 58 5" fill="none" stroke="var(--c-light)" stroke-width="2.4" opacity=".55" stroke-linecap="round"/>
    </g>
  </g>`;
  const boat = `<g transform="translate(300 872)">
    <g class="city-bob" style="--bob-dur:5.2s">
      <ellipse cx="0" cy="10" rx="66" ry="5" fill="var(--c-water2)" opacity=".55"/>
      <path d="M-58 0 Q -44 12 0 12 Q 44 12 58 0 L44 -8 H-44 Z" fill="var(--c-wood)"/>
      <rect x="-32" y="-30" width="64" height="22" rx="3" fill="var(--c-cream)"/>
      <rect x="-24" y="-26" width="14" height="14" rx="2" class="win-lit"/>
      <rect x="-4" y="-26" width="14" height="14" rx="2" class="win-lit"/>
      <rect x="16" y="-26" width="12" height="14" rx="2" class="win-lit"/>
      <path d="M-40 -30 H40 L32 -42 H-32 Z" fill="var(--c-teal)"/>
      <path d="M-40 -30 H40" stroke="var(--c-gold)" stroke-width="2.4"/>
      <circle class="lamp" cx="46" cy="-14" r="3.4"/><ellipse class="lamp-glow" cx="46" cy="-14" rx="18" ry="16"/>
    </g>
  </g>`;
  const fountain = (fx, fy) => `<g transform="translate(${fx} ${fy})"><ellipse cx="0" cy="2" rx="34" ry="6" fill="var(--c-water2)" opacity=".6"/><ellipse cx="0" cy="0" rx="26" ry="4" fill="var(--c-light)" opacity=".45"/><path d="M0 0 C-4 -26 -10 -34 -18 -40 M0 0 C-2 -32 2 -44 0 -56 M0 0 C4 -28 10 -36 18 -40" fill="none" stroke="var(--water-shine)" stroke-width="2.6" stroke-linecap="round" opacity=".85"/><path d="M-22 -40 q 4 8 8 2 M22 -40 q -4 8 -8 2 M0 -56 q -5 8 -2 12 M0 -56 q 5 8 2 12" fill="none" stroke="var(--water-shine)" stroke-width="2" stroke-linecap="round" opacity=".7"/></g>`;
  return `
  <g id="l-city-front">
    <rect x="-40" y="808" width="1680" height="100" fill="var(--c-water)"/>
    <rect x="-40" y="860" width="1680" height="46" fill="var(--c-water2)" opacity=".5"/>
    <path d="M-40 810 H1640" stroke="var(--c-light)" stroke-width="2.6" opacity=".45"/>
    <path d="M-40 838 Q 240 834 480 839 T 980 838 T 1400 840 T 1640 836" fill="none" stroke="var(--c-water2)" stroke-width="2.4" opacity=".35"/>
    <path d="M-40 874 Q 280 868 560 875 T 1100 874 T 1640 872" fill="none" stroke="var(--c-water2)" stroke-width="2.6" opacity=".3"/>
    <g fill="none" stroke="var(--water-shine)" stroke-width="2.4" stroke-linecap="round" opacity=".5">${shimmer}</g>
    <g opacity=".28">
      <rect x="300" y="814" width="60" height="22" rx="8" fill="var(--c-white)"/>
      <rect x="486" y="814" width="110" height="34" rx="10" fill="var(--c-white)"/>
      <rect x="640" y="814" width="60" height="24" rx="8" fill="var(--c-white)"/>
      <rect x="1440" y="814" width="60" height="44" rx="14" fill="var(--c-glass2)"/>
    </g>
    <g class="lights-layer">
      <rect x="318" y="814" width="4" height="34" rx="2" fill="var(--c-gold)" opacity=".4"/>
      <rect x="520" y="814" width="5" height="56" rx="2.5" fill="var(--c-gold)" opacity=".5"/>
      <rect x="558" y="814" width="4" height="42" rx="2" fill="var(--c-gold)" opacity=".42"/>
      <rect x="660" y="814" width="4" height="34" rx="2" fill="var(--c-gold)" opacity=".4"/>
      <rect x="1458" y="814" width="5" height="52" rx="2.5" fill="var(--c-gold)" opacity=".42"/>
    </g>
    <ellipse id="l-lake-reflection" cx="0" cy="852" rx="74" ry="82" fill="url(#l-glow-reflection)"/>
    ${fountain(170, 872)}
    ${fountain(640, 884)}
    ${fountain(1440, 876)}
    <g fill="none" stroke="var(--c-dark)" stroke-width="2" stroke-linecap="round" opacity=".35"><path d="M240 828 q 8 -8 16 0 q 8 -8 16 0 M700 836 q 6 -6 12 0 q 6 -6 12 0 M1280 826 q 7 -7 14 0 q 7 -7 14 0"/></g>
    ${boat}
    ${dhow}
  </g>`;
}

function abuDhabiArt() {
  return `
  ${abuDhabiBackLayer()}
  <g id="l-city-mid">
    ${abuDhabiMidRight()}
    ${abuDhabiMosque()}
  </g>
  ${abuDhabiStreet()}
  ${abuDhabiWater()}`;
}

export const ASIA_SCENES = [
  {
    id: "kuala-lumpur",
    label: "Kuala Lumpur",
    names: ["kuala lumpur", "kl"],
    country: "MY",
    lat: 3.139,
    lon: 101.6869,
    radius: 26,
    biome: "tropical",
    snowSeason: false,
    snowyPeaks: false,
    petals: true,
    leaves: true,
    reflectionX: null,
    ripples: [{ x: 800, y: 826, rx: 130, ry: 22, maxR: 26, flat: 0.3 }],
    palette: {
      far: "#a8b4c0",
      far2: "#c6d0da",
      mid: "#d2cac0",
      mid2: "#b8b0a4",
      hill: "#5f8a6a",
      hill2: "#4a6f56",
      glass: "#8fb8d4",
      glass2: "#6f98b8",
      steel: "#cfd6de",
      steel2: "#9aa6b4",
      stone: "#e2dcd0",
      stone2: "#bcb4a6",
      light: "#f5f2ea",
      dark: "#2c3240",
      arch: "#3f3430",
      wood: "#7a4a30",
      cream: "#f4ead6",
      roof: "#4f9a7a",
      roof2: "#3a7560",
      green: "#4f9a6a",
      leaf: "#3f8a58",
      leaf2: "#2f6f4a",
      leaf3: "#69a86f",
      brick: "#b2664a",
      brick2: "#8f4d38",
      copper: "#5f9a7a",
      towerGlass: "#7fa9c4",
      towerGlass2: "#5a86a8",
      towerRib: "#dbe8f0",
      towerDark: "#3f6484",
      accent: "#d97a3a",
      accent2: "#e8b84a",
      accent3: "#4f9a8a",
      flagW: "#f5f2ea",
      flagR: "#c9483f",
      flagB: "#2f4f9a",
      flagY: "#e8b84a",
      bus: "#c9483f",
      busCream: "#f2ead8",
      road: "#5f6470",
      roadLine: "#e8e2d2",
      petal: "#f3c1cf",
      ground: "#c9c3b7",
      ground2: "#9c968a",
      water: "#7aa6bf",
      water2: "#456e8d"
    },
    art: kualaLumpurArt
  },
  {
    id: "seoul",
    label: "Séoul",
    names: ["seoul"],
    country: "KR",
    lat: 37.5665,
    lon: 126.978,
    radius: 28,
    biome: "mild",
    snowSeason: true,
    snowyPeaks: true,
    petals: true,
    leaves: true,
    reflectionX: [280, 440],
    ripples: [{ x: 320, y: 842, rx: 200, ry: 26, maxR: 26, flat: 0.3 }],
    palette: {
      far: "#a8b4c4",
      far2: "#c6d0dc",
      mount: "#8f9eb0",
      mount2: "#6f7f96",
      snow: "#f4f8fc",
      hill: "#6f8f7a",
      teal: "#3f8a7a",
      wall: "#d6ccb8",
      stoneDark: "#9a917e",
      leaf: "#3f7a52",
      leaf2: "#2f6144",
      leaf3: "#63a066",
      pink: "#e8a0b4",
      blue: "#5f8fd0",
      cream: "#f0e6d2",
      skin: "#f0d6bc",
      wood2: "#4a3224",
      pink2: "#c97a94",
      red: "#b84a3a",
      red2: "#943a2e",
      roof: "#4a5560",
      roof2: "#363f48",
      steel: "#cfd6de",
      steel2: "#9aa6b4",
      wood: "#7a5238",
      mid: "#d2cac0",
      mid2: "#b8b0a4",
      stone: "#e2dcd0",
      stone2: "#bcb4a6",
      light: "#f5f1e8",
      dark: "#2c3240",
      arch: "#3f3430",
      glass: "#8fb2d0",
      glass2: "#6f95b8",
      accent: "#b84a3a",
      accent2: "#e8b23f",
      accent3: "#3f8a6a",
      ground: "#c2bcb0",
      ground2: "#9c968a",
      water: "#7aa6bf",
      water2: "#456e8d"
    },
    art: seoulArt
  },
  {
    id: "hanoi",
    label: "Hanoï",
    names: ["hanoi", "ha noi"],
    country: "VN",
    lat: 21.0278,
    lon: 105.8342,
    radius: 26,
    biome: "tropical",
    snowSeason: false,
    snowyPeaks: false,
    petals: true,
    leaves: true,
    reflectionX: [560, 780],
    ripples: [{ x: 660, y: 812, rx: 420, ry: 44, maxR: 30, flat: 0.3 }],
    palette: {
      far: "#c2b8a4",
      far2: "#ddd2bc",
      mid: "#cfc2ac",
      mid2: "#b8a890",
      leaf: "#3f8a58",
      leaf2: "#2f6f48",
      leaf3: "#69a86f",
      skin: "#f0d6bc",
      cream: "#f7f1e2",
      steel2: "#9aa6b4",
      wood2: "#4a3020",
      glass2: "#6f95b8",
      red2: "#a8352c",
      h1: "#e8c95a",
      h2: "#f0e2c0",
      h3: "#e8a878",
      h4: "#8fb8a8",
      stone: "#d9d0bc",
      stone2: "#b0a690",
      roof: "#5a5e66",
      roof2: "#3f434a",
      teal: "#3f8a7a",
      red: "#d9483a",
      light: "#f7f1e2",
      dark: "#2c2a30",
      arch: "#3f3630",
      green: "#5f9a5c",
      accent: "#d9483a",
      accent2: "#e8b23f",
      accent3: "#3f8a7a",
      glass: "#8fb2d0",
      wood: "#7a5238",
      lotus: "#e8849a",
      quay: "#cfc4aa",
      ground: "#cfc4aa",
      ground2: "#a89c84",
      water: "#5f9a8a",
      water2: "#3a6e62"
    },
    art: hanoiArt
  },
  {
    id: "new-delhi",
    label: "New Delhi",
    names: ["new delhi", "delhi", "nouvelle delhi"],
    country: "IN",
    lat: 28.6139,
    lon: 77.209,
    radius: 28,
    biome: "subtropical",
    snowSeason: false,
    snowyPeaks: false,
    petals: true,
    leaves: true,
    reflectionX: [774, 826],
    ripples: [{ x: 800, y: 826, rx: 80, ry: 26, maxR: 24, flat: 0.3 }],
    palette: {
      far: "#c2b49c",
      far2: "#ddcfb6",
      mid: "#cfc2ac",
      mid2: "#b8a890",
      sand: "#e0cba0",
      sand2: "#bfa77c",
      leaf: "#3f7a52",
      leaf2: "#2f6144",
      leaf3: "#63a066",
      pink: "#e8a0b4",
      lotus: "#f2c6d2",
      skin: "#f0d6bc",
      cream: "#f7f1e2",
      arch2: "#5d5040",
      flagBlue: "#2f4f9a",
      wood: "#7a5238",
      wood2: "#4a3020",
      steel2: "#9aa6b4",
      stone: "#d9b885",
      stone2: "#b8935c",
      red: "#b56a4a",
      red2: "#94523a",
      white: "#f5f2ea",
      light: "#f7f0e0",
      dark: "#2c2a30",
      arch: "#3f342c",
      roof: "#b56a4a",
      green: "#4f8a5a",
      accent: "#d97a3a",
      accent2: "#e8b23f",
      accent3: "#4f9a7a",
      glass: "#8fb2d0",
      ground: "#7fa85c",
      ground2: "#5f8646",
      path: "#d2c4a8",
      path2: "#b0a084",
      water: "#7aa6bf",
      water2: "#456e8d"
    },
    art: delhiArt
  },
  {
    id: "agra",
    label: "Agra",
    names: ["agra"],
    country: "IN",
    lat: 27.1767,
    lon: 78.0081,
    radius: 27,
    biome: "subtropical",
    snowSeason: false,
    snowyPeaks: false,
    petals: true,
    leaves: true,
    reflectionX: [862, 938],
    ripples: [{ x: 900, y: 836, rx: 90, ry: 22, maxR: 26, flat: 0.2 }],
    palette: {
      far: "#c2b4a0",
      far2: "#e0d2bc",
      mid: "#d9cdb8",
      mid2: "#c2b49c",
      white: "#f4ead6",
      ivory: "#f6ecd8",
      ivoryShade: "#d9c9ad",
      tajShade: "#c2b294",
      tajDark: "#8c7c64",
      arch2: "#4f4438",
      leaf: "#3f7a52",
      leaf2: "#2f6144",
      leaf3: "#63a066",
      redstone: "#b8694a",
      gold: "#e0b23f",
      pink: "#e8a0b4",
      stone: "#e2d8c4",
      stone2: "#bcae94",
      shade: "#a2967f",
      light: "#f8f4ea",
      dark: "#2c2a30",
      arch: "#7f7462",
      roof: "#b56a4a",
      green: "#5f9a5c",
      accent: "#d97a3a",
      accent2: "#e8b23f",
      accent3: "#4f9a8a",
      glass: "#8fb2d0",
      ground: "#7fa85c",
      ground2: "#5f8646",
      path: "#d9ccb0",
      path2: "#b8aa8c",
      water: "#6fa8c4",
      water2: "#3a7a9a"
    },
    art: agraArt
  },
  {
    id: "dubai",
    label: "Dubaï",
    names: ["dubai"],
    country: "AE",
    lat: 25.2048,
    lon: 55.2708,
    radius: 28,
    biome: "desert",
    snowSeason: false,
    snowyPeaks: false,
    petals: false,
    leaves: true,
    reflectionX: [920, 1380],
    ripples: [{ x: 1060, y: 846, rx: 280, ry: 20, maxR: 30, flat: 0.3 }],
    palette: {
      far: "#d9c8a8",
      far2: "#ecdcc0",
      dune: "#e8d2a8",
      dune2: "#d2b888",
      mid: "#d9c2a0",
      mid2: "#c2a884",
      glass: "#8fb8d4",
      glass2: "#6f98b8",
      steel: "#cfd6de",
      steel2: "#9aa6b4",
      white: "#f5f2ea",
      stone: "#e6dcc8",
      stone2: "#c2b69e",
      cream: "#f0ead8",
      light: "#f7f2e6",
      dark: "#2c3240",
      wood: "#7a5238",
      roof: "#4f9a7a",
      accent: "#d95a5a",
      accent2: "#e8b84a",
      accent3: "#4f9a8a",
      gold2: "#b8862f",
      camel2: "#a87c44",
      sand: "#e6cfa0",
      sand2: "#c9ac78",
      ground: "#e6cfa0",
      ground2: "#c9ac78",
      water: "#4fb6c8",
      water2: "#2a86a8"
    },
    art: dubaiArt
  },
  {
    id: "mumbai",
    label: "Mumbai",
    names: ["mumbai", "bombay"],
    country: "IN",
    lat: 19.076,
    lon: 72.8777,
    radius: 28,
    biome: "tropical",
    snowSeason: false,
    snowyPeaks: false,
    petals: true,
    leaves: true,
    reflectionX: [900, 1250],
    ripples: [{ x: 1040, y: 846, rx: 280, ry: 20, maxR: 30, flat: 0.3 }],
    palette: {
      far: "#b0b8c4",
      far2: "#cfd6e0",
      mid: "#d9cdb8",
      mid2: "#c2b49c",
      stone: "#e6cf9e",
      stone2: "#c2a670",
      arch: "#3f342e",
      cream: "#f0dcb8",
      red: "#c9563f",
      red2: "#a03f2e",
      white: "#f5f2ea",
      light: "#f7f1e2",
      dark: "#2c2a30",
      wood: "#7a5238",
      roof: "#4f8a7a",
      green: "#3f8a6a",
      accent: "#c9563f",
      accent2: "#e8b23f",
      accent3: "#4f9a8a",
      glass: "#8fb2d0",
      quay: "#c9bca2",
      ground: "#c9bca2",
      ground2: "#a89a80",
      water: "#3f9fc0",
      water2: "#256f96"
    },
    art: mumbaiArt
  },
  {
    id: "singapour",
    label: "Singapour",
    names: ["singapour", "singapore"],
    country: "SG",
    lat: 1.3521,
    lon: 103.8198,
    radius: 26,
    biome: "tropical",
    snowSeason: false,
    snowyPeaks: false,
    petals: true,
    leaves: true,
    reflectionX: [900, 1180],
    ripples: [{ x: 1040, y: 846, rx: 280, ry: 20, maxR: 30, flat: 0.3 }],
    palette: {
      far: "#9fb0c8",
      far2: "#c2cede",
      mid: "#d9d2c4",
      mid2: "#c2b9a6",
      glass: "#8fb8d4",
      glass2: "#6f98b8",
      steel: "#cfd6de",
      steel2: "#9aa6b4",
      white: "#f5f2ea",
      stone: "#e2dcd0",
      stone2: "#bcb4a6",
      cream: "#f0ead8",
      light: "#f7f4ec",
      dark: "#2c3240",
      roof: "#4f9a7a",
      green: "#4f9a6a",
      tree: "#3f8f86",
      tree2: "#2f6f6a",
      wood: "#7a5238",
      accent: "#e05a9a",
      accent2: "#e8b84a",
      accent3: "#4f9a8a",
      quay: "#d2c8b4",
      ground: "#d2c8b4",
      ground2: "#aca28c",
      water: "#4fa8c4",
      water2: "#2a7ea3"
    },
    art: singaporeArt
  },
  {
    id: "bangkok",
    label: "Bangkok",
    names: ["bangkok"],
    country: "TH",
    lat: 13.7563,
    lon: 100.5018,
    radius: 28,
    biome: "tropical",
    snowSeason: false,
    snowyPeaks: false,
    petals: true,
    leaves: true,
    reflectionX: [900, 1220],
    ripples: [{ x: 1040, y: 846, rx: 280, ry: 20, maxR: 30, flat: 0.3 }],
    palette: {
      far: "#a8b4c0",
      far2: "#c6d0da",
      mid: "#d9d0bc",
      mid2: "#c2b69e",
      white: "#f2ede0",
      stone: "#e2dcc8",
      stone2: "#bcb49e",
      gold: "#e8b23f",
      gold2: "#c28e2a",
      roof: "#d96a3a",
      roof2: "#b8522a",
      green: "#3f8a6a",
      prang: "#d9d2c8",
      prang2: "#b0a898",
      cream: "#f0ead8",
      light: "#f7f1e2",
      dark: "#2c2a30",
      arch: "#3f3430",
      wood: "#6a482e",
      lotus: "#e8849a",
      lotus2: "#4f9a5c",
      brick: "#8f5a3a",
      accent: "#d95a4a",
      accent2: "#3f8fb0",
      accent3: "#e8b23f",
      quay: "#c9bca2",
      ground: "#c9bca2",
      ground2: "#a89a80",
      water: "#5f9a9a",
      water2: "#356a72"
    },
    art: bangkokArt
  },
  {
    id: "shanghai",
    label: "Shanghai",
    names: ["shanghai"],
    country: "CN",
    lat: 31.2304,
    lon: 121.4737,
    radius: 30,
    biome: "mild",
    snowSeason: false,
    snowyPeaks: false,
    petals: true,
    leaves: true,
    reflectionX: [880, 1400],
    ripples: [{ x: 1060, y: 846, rx: 280, ry: 20, maxR: 30, flat: 0.3 }],
    palette: {
      far: "#9fb0c8",
      far2: "#c2cede",
      pearl: "#cf95b0",
      pearl2: "#8c5a78",
      glass: "#7fb0d0",
      glass2: "#5f8fb4",
      steel: "#cfd6de",
      steel2: "#9aa6b4",
      stone: "#e2d8c4",
      stone2: "#bcae94",
      cream: "#efe6d2",
      green: "#4f9a7a",
      mid: "#d9cfba",
      mid2: "#c2b69e",
      light: "#f5f1e6",
      dark: "#2c3240",
      arch: "#3f3a3e",
      roof: "#4f9a7a",
      accent: "#d95a86",
      accent2: "#e8b84a",
      accent3: "#4f9a7a",
      quay: "#c9bca2",
      ground: "#c9bca2",
      ground2: "#a89a80",
      water: "#4f8fb0",
      water2: "#2a5f86"
    },
    art: shanghaiArt
  },
  {
    id: "hong-kong",
    label: "Hong Kong",
    names: ["hong kong", "hongkong"],
    country: "HK",
    lat: 22.3193,
    lon: 114.1694,
    radius: 28,
    biome: "subtropical",
    snowSeason: false,
    snowyPeaks: false,
    petals: true,
    leaves: true,
    reflectionX: [760, 1420],
    ripples: [{ x: 1060, y: 846, rx: 280, ry: 20, maxR: 30, flat: 0.3 }],
    palette: {
      far: "#9fb0c4",
      far2: "#c2cedc",
      peak: "#6f8f7a",
      peak2: "#4f6f5e",
      glass: "#8fb8d4",
      glass2: "#6f98b8",
      steel2: "#8f9aa8",
      steel: "#cfd6de",
      arch: "#3a3d46",
      mid: "#d2cac0",
      mid2: "#b8b0a4",
      stone: "#e2dcd0",
      light: "#f4f1e8",
      dark: "#2c3038",
      roof: "#4a5266",
      cream: "#f0ead8",
      ferry: "#f2f0e8",
      ferry2: "#2f7a5a",
      sail: "#c8452f",
      wood: "#7a5238",
      wood2: "#4a3020",
      neonP: "#d95a9a",
      neonC: "#3fb8c8",
      neonG: "#4fb87a",
      straw: "#d9b26a",
      accent: "#c8452f",
      accent2: "#e8b84a",
      accent3: "#e8b84a",
      quay: "#c2b6a0",
      ground: "#c2b6a0",
      ground2: "#9c9078",
      water: "#3f8fb0",
      water2: "#215f86"
    },
    art: hongKongArt
  },
  {
    id: "kyoto",
    label: "Kyoto",
    names: ["kyoto"],
    country: "JP",
    lat: 35.0116,
    lon: 135.7681,
    radius: 26,
    biome: "mild",
    snowSeason: false,
    snowyPeaks: false,
    petals: true,
    leaves: true,
    reflectionX: [220, 480],
    ripples: [{ x: 300, y: 848, rx: 240, ry: 26, maxR: 26, flat: 0.3 }],
    palette: {
      far: "#a8b8b0",
      far2: "#c6d2c8",
      mid: "#d2cac0",
      hill: "#7f9a7a",
      hill2: "#5f7f62",
      red: "#d9483a",
      red2: "#b53a2e",
      roof: "#4a4e58",
      roof2: "#33363f",
      wood: "#6a4a36",
      wood2: "#4a3224",
      stone: "#d9d2c2",
      stone2: "#b0a894",
      light: "#f2ede0",
      dark: "#2c2a30",
      arch: "#3f3430",
      cream: "#f0e8d6",
      accent: "#d9483a",
      accent2: "#e0b23f",
      accent3: "#4f8a6a",
      pond: "#5f9fb0",
      pond2: "#2f6f8a",
      white: "#f5f2ea",
      koi: "#e07a3a",
      lily: "#4f8a6a",
      petal: "#f3c1cf",
      bamboo: "#6f9a5c",
      bamboo2: "#4f7a48",
      bamboo3: "#7fae6a",
      ground: "#d2c9b6",
      ground2: "#a89c84",
      water: "#5f9fb8",
      water2: "#31688a",
      glass: "#8fb2d0",
      leaf: "#3f7a52",
      leaf2: "#2f6144",
      leaf3: "#63a066",
      maple: "#c9503a",
      maple2: "#e07a4a",
      moss: "#5f8a54",
      gravel: "#e6dfcf",
      gravel2: "#c4baa4",
      petal2: "#e58aa4",
      skin: "#f0d6bc"
    },
    art: kyotoArt
  },
  {
    id: "pekin",
    label: "Pékin",
    names: ["pekin", "beijing", "beijing shi"],
    country: "CN",
    lat: 39.9042,
    lon: 116.4074,
    radius: 30,
    biome: "mild",
    snowSeason: false,
    snowyPeaks: false,
    petals: true,
    leaves: true,
    reflectionX: null,
    ripples: [{ x: 1000, y: 864, rx: 280, ry: 14, maxR: 24, flat: 0.3 }],
    palette: {
      far: "#a8b0c0",
      far2: "#c6ccd8",
      mid: "#d2c8bc",
      mid2: "#b8ac9e",
      red: "#c0392f",
      red2: "#962a24",
      gold: "#e8b23f",
      gold2: "#c28e2a",
      stone: "#e2dcd0",
      stone2: "#bcb4a6",
      light: "#f5f0e4",
      dark: "#2c2a30",
      arch: "#3f2f2a",
      glass: "#8fb2d0",
      blue: "#3f7fbf",
      blue2: "#2f5f96",
      accent: "#d9483a",
      accent2: "#e8b23f",
      accent3: "#3f7fbf",
      ground: "#c2bcb0",
      ground2: "#9c968a",
      water: "#7aa6bf",
      water2: "#456e8d"
    },
    art: beijingArt
  },
  {
    id: "tokyo",
    label: "Tokyo",
    names: ["tokyo"],
    country: "JP",
    lat: 35.6762,
    lon: 139.6503,
    radius: 32,
    biome: "mild",
    snowSeason: false,
    snowyPeaks: true,
    petals: true,
    leaves: true,
    reflectionX: null,
    ripples: [{ x: 1000, y: 866, rx: 280, ry: 14, maxR: 24, flat: 0.3 }],
    palette: {
      far: "#9fb0c4",
      far2: "#c2cedc",
      fuji: "#8fa6bc",
      fuji2: "#6f88a4",
      snow: "#f6f9fc",
      mid: "#d9d4cc",
      mid2: "#c2bcb2",
      stone: "#e6e2da",
      stone2: "#bcb6ac",
      light: "#f5f3ee",
      dark: "#2c3240",
      roof: "#4a5266",
      station: "#b5563f",
      petal: "#f3b7c8",
      arch: "#3a3640",
      roof2: "#3a4050",
      wood: "#7a5238",
      cream: "#f0e8d6",
      tree: "#3f6a4a",
      tower: "#e05a3a",
      tower2: "#b8402a",
      accent: "#e05a3a",
      accent2: "#e8b84a",
      accent3: "#5f8fd0",
      glass: "#8fb2d0",
      glass2: "#6f95b8",
      steel2: "#9aa6b4",
      leaf: "#3f7a52",
      leaf2: "#2f6144",
      leaf3: "#63a066",
      petal2: "#e58aa4",
      neonA: "#e85a8a",
      neonB: "#4fb8e8",
      neonC: "#f2c14a",
      screen: "#232c3e",
      screen2: "#3a4860",
      sign: "#f5f2ea",
      green: "#4f9a7c",
      road: "#5f6470",
      roadLine: "#e8e2d2",
      ground: "#b9bcc4",
      ground2: "#8f94a0",
      water: "#7aa6bf",
      water2: "#456e8d"
    },
    art: tokyoArt
  },
  {
    id: "taipei",
    label: "Taipei",
    names: ["taipei", "taipei city"],
    country: "TW",
    lat: 25.033,
    lon: 121.5654,
    radius: 24,
    biome: "subtropical",
    snowSeason: false,
    snowyPeaks: false,
    petals: true,
    leaves: true,
    reflectionX: [880, 1140],
    ripples: [{ x: 1000, y: 852, rx: 300, ry: 18, maxR: 28, flat: 0.3 }],
    palette: {
      far: "#9fb2c4",
      far2: "#c2d0de",
      hill: "#6f9a7a",
      hill2: "#4f7a62",
      hill3: "#3f6552",
      tower: "#2f8a72",
      tower2: "#1f5c50",
      tower3: "#b6e4d2",
      glass: "#7fb4c8",
      brick: "#c58a6a",
      jade: "#5f9a8a",
      sand: "#d9c6a4",
      teal: "#3f6f8a",
      steel: "#cfd8de",
      steel2: "#93a2ae",
      mid: "#d2cac0",
      mid2: "#b6aea2",
      stone: "#e2dcd0",
      stone2: "#bcb4a6",
      light: "#f5f2ea",
      dark: "#26303a",
      arch: "#3a3438",
      red: "#c8483a",
      red2: "#a2362c",
      gold: "#e8b84a",
      roof: "#3f7a66",
      roof2: "#2f5a4c",
      wood: "#7a563c",
      wood2: "#4a3222",
      cream: "#f4ead6",
      ground: "#b0aca4",
      ground2: "#84827c",
      water: "#4f93ac",
      water2: "#2c627e"
    },
    art: taipeiArt
  },
  {
    id: "osaka",
    label: "Osaka",
    names: ["osaka"],
    country: "JP",
    lat: 34.6937,
    lon: 135.5023,
    radius: 26,
    biome: "mild",
    snowSeason: false,
    snowyPeaks: false,
    petals: true,
    leaves: true,
    reflectionX: [700, 980],
    ripples: [{ x: 840, y: 852, rx: 300, ry: 18, maxR: 28, flat: 0.3 }],
    palette: {
      far: "#a8b4c0",
      far2: "#c6d0da",
      hill: "#7f9a8a",
      hill2: "#5f7a6c",
      roof: "#3f8a6a",
      roof2: "#2c6a52",
      plaster: "#f2ede2",
      plaster2: "#d9d2c2",
      stone: "#cfc4b0",
      stone2: "#a89a84",
      stone3: "#7f7260",
      moss: "#6a8a4a",
      gold: "#e8b84a",
      wood: "#6a4a36",
      wood2: "#42301f",
      red: "#c8483a",
      red2: "#9c362c",
      cream: "#f4ead6",
      mid: "#d9cfba",
      mid2: "#c2b69e",
      light: "#f5f1e6",
      dark: "#2a2a32",
      arch: "#3a3236",
      glass: "#8fb8d4",
      glass2: "#6f98b8",
      steel: "#cfd6de",
      steel2: "#93a2ae",
      neonP: "#d95a9a",
      neonC: "#3fb8c8",
      neonG: "#4fb87a",
      neonY: "#e8c24a",
      neonB: "#3f7fd0",
      warm: "#d9a870",
      teal: "#4f8f8a",
      plum: "#9a5a6a",
      indigo: "#3f5a8a",
      brick: "#b86a52",
      ground: "#b3aca2",
      ground2: "#88817a",
      water: "#3f8299",
      water2: "#22536a"
    },
    art: osakaArt
  },
  {
    id: "jaipur",
    label: "Jaipur",
    names: ["jaipur", "jaypur"],
    country: "IN",
    lat: 26.9124,
    lon: 75.7873,
    radius: 24,
    biome: "desert",
    snowSeason: false,
    snowyPeaks: false,
    petals: true,
    leaves: true,
    reflectionX: null,
    ripples: [{ x: 1250, y: 852, rx: 160, ry: 10, maxR: 20, flat: 0.3 }],
    palette: {
      far: "#c2b09a",
      far2: "#dccdb8",
      hill: "#c2a682",
      hill2: "#a88c6a",
      hill3: "#8e7658",
      pink: "#d98a76",
      pink2: "#c26f5c",
      rose: "#e8a48e",
      cream: "#f4e6cc",
      cream2: "#e2c8a2",
      stone: "#e6d2b0",
      stone2: "#c2a884",
      arch: "#4a3a36",
      dark: "#3a2c2a",
      light: "#fbf3e4",
      gold: "#e8b84a",
      red: "#b84a3a",
      accent: "#d9783a",
      teal: "#3f7a8a",
      flag1: "#e07a2f",
      flag2: "#f2ede0",
      flag3: "#3f8a4c",
      green: "#4f8a5c",
      indigo: "#3f5a8a",
      plum: "#8a4a6a",
      marigold: "#f0a23a",
      sand: "#d9bd92",
      sand2: "#b8986e",
      wood: "#7a563c",
      wood2: "#4a3222",
      ground: "#d2b48c",
      ground2: "#b0906c",
      water: "#4f9bb0"
    },
    art: jaipurArt
  },
  {
    id: "abu-dhabi",
    label: "Abou Dabi",
    names: ["abu dhabi", "abou dabi"],
    country: "AE",
    lat: 24.4539,
    lon: 54.3773,
    radius: 26,
    biome: "desert",
    snowSeason: false,
    snowyPeaks: false,
    petals: false,
    leaves: true,
    reflectionX: [470, 720],
    ripples: [{ x: 820, y: 852, rx: 360, ry: 18, maxR: 28, flat: 0.3 }],
    palette: {
      far: "#b9c2cc",
      far2: "#d6dde4",
      dune: "#dcc9a8",
      dune2: "#c2ab88",
      dune3: "#a8906e",
      white: "#f5f2ea",
      white2: "#e4ddd0",
      stone: "#e6dccb",
      stone2: "#c2b6a2",
      gold: "#d9b25a",
      blue: "#3f7aa8",
      teal: "#3f8f9a",
      glass: "#8fb8d4",
      glass2: "#6f98b8",
      glass3: "#a8cce0",
      steel: "#cfd6de",
      steel2: "#93a2ae",
      mid: "#e2d8c4",
      mid2: "#c9bca6",
      cream: "#f4ead6",
      light: "#fbf8f0",
      dark: "#2c3240",
      arch: "#3a4354",
      green: "#3f8a4c",
      wood: "#7a5238",
      wood2: "#4a3020",
      sail: "#f2ede0",
      asphalt: "#6b707c",
      ground: "#d9cbb0",
      ground2: "#b8a588",
      water: "#3f9fb8",
      water2: "#236f8a",
      red: "#c8483a"
    },
    art: abuDhabiArt
  }
];
