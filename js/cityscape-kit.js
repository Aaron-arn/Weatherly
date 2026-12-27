export function rng(seed) {
  let state = (seed >>> 0) || 1;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

export function n(value) {
  return Math.round(value * 10) / 10;
}

export function normalizeLabel(text) {
  return String(text || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9 ]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function facade(x, top, w, h, opts = {}) {
  const cols = Math.max(1, opts.cols ?? Math.floor(w / 15));
  const rows = Math.max(1, opts.rows ?? Math.floor(h / 22));
  const mx = opts.mx ?? Math.min(8, w * 0.14);
  const my = opts.my ?? Math.min(10, h * 0.12);
  const gx = opts.gx ?? Math.max(2, w * 0.035);
  const gy = opts.gy ?? Math.max(3, h * 0.045);
  const winW = Math.max(1.4, (w - mx * 2 - gx * (cols - 1)) / cols);
  const winH = Math.max(1.6, (h - my * 2 - gy * (rows - 1)) / rows);
  const random = rng(opts.seed ?? 7);
  const litRatio = opts.lit ?? 0.42;
  let glass = "";
  let lit = "";
  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      const px = x + mx + col * (winW + gx);
      const py = top + my + row * (winH + gy);
      const cell = `M${n(px)} ${n(py)}h${n(winW)}v${n(winH)}h${n(-winW)}z`;
      glass += cell;
      if (random() < litRatio) lit += cell;
    }
  }
  return `<path class="win-glass" d="${glass}"/>${lit ? `<path class="win-lit" d="${lit}"/>` : ""}`;
}

export function block(x, top, w, h, fill, o = {}) {
  let out = `<rect x="${n(x)}" y="${n(top)}" width="${n(w)}" height="${n(h)}" fill="${fill}"/>`;
  if (o.side !== false) out += `<rect x="${n(x + w * 0.78)}" y="${n(top)}" width="${n(w * 0.22)}" height="${n(h)}" fill="var(--c-dark)" opacity=".15"/>`;
  if (o.cap !== false) out += `<rect x="${n(x)}" y="${n(top)}" width="${n(w)}" height="3" fill="var(--c-light)" opacity=".2"/>`;
  if (o.win !== false) {
    out += facade(x, top, w, h, {
      cols: o.cols ?? Math.max(1, Math.floor(w / (o.winX ?? 16))),
      rows: o.rows ?? Math.max(1, Math.floor(h / (o.winY ?? 24))),
      mx: o.mx ?? 6,
      my: o.my ?? 8,
      gx: o.gx ?? 4,
      gy: o.gy ?? 6,
      lit: o.lit ?? 0.42,
      seed: o.seed ?? 3
    });
  }
  return out;
}

export function skyline(o) {
  const random = rng(o.seed ?? 13);
  const fills = Array.isArray(o.fills) ? o.fills : [o.fill || "var(--c-far)"];
  let x = o.x;
  let out = "";
  let index = 0;
  while (x < o.end) {
    const w = o.minW + random() * (o.maxW - o.minW);
    const t = Math.pow(random(), o.power ?? 1.3);
    const h = o.minH + t * (o.maxH - o.minH);
    const fill = fills[index % fills.length];
    const top = o.base - h;
    out += `<rect x="${n(x)}" y="${n(top)}" width="${n(w)}" height="${n(h)}" fill="${fill}"/>`;
    if (o.win) {
      out += facade(x + 2, top + 3, w - 4, h - 5, {
        cols: Math.max(1, Math.floor((w - 4) / (o.winX ?? 13))),
        rows: Math.max(1, Math.floor((h - 5) / (o.winY ?? 19))),
        mx: 3,
        my: 3,
        gx: 3,
        gy: 4,
        lit: o.lit ?? 0.36,
        seed: (o.seed ?? 13) * 31 + index * 17
      });
    }
    if (o.antenna && random() < (o.antennaChance ?? 0.28)) {
      const ax = x + w * (0.35 + random() * 0.3);
      out += `<rect x="${n(ax)}" y="${n(top - 16)}" width="2" height="18" fill="${fill}"/>`;
    }
    if (o.roofVar && random() < (o.roofChance ?? 0.5)) {
      out += `<rect x="${n(x + w * 0.16)}" y="${n(top - 5)}" width="${n(w * 0.4)}" height="6" fill="${o.roofVar}"/>`;
    }
    x += w + (o.gap ?? 1);
    index += 1;
  }
  return out;
}

export function gableRoof(x, top, w, h, fill, o = {}) {
  const over = o.over ?? 3;
  return `<path d="M${n(x - over)} ${n(top)} L${n(x + w / 2)} ${n(top - h)} L${n(x + w + over)} ${n(top)} Z" fill="${fill}"/>`;
}

export function ridge(points, bottom, fill, o = {}) {
  let d = `M${n(points[0][0])} ${n(bottom)} L${n(points[0][0])} ${n(points[0][1])}`;
  for (let index = 1; index < points.length; index += 1) {
    d += ` L${n(points[index][0])} ${n(points[index][1])}`;
  }
  d += ` L${n(points[points.length - 1][0])} ${n(bottom)} Z`;
  return `<path d="${d}" fill="${fill}"${o.opacity != null ? ` opacity="${o.opacity}"` : ""}/>`;
}

export function hill(points, bottom, fill, o = {}) {
  let d = `M${n(points[0][0])} ${n(bottom)} L${n(points[0][0])} ${n(points[0][1])}`;
  for (let index = 1; index < points.length; index += 1) {
    const prev = points[index - 1];
    const cur = points[index];
    const mid = (prev[0] + cur[0]) / 2;
    d += ` C${n(mid)} ${n(prev[1])} ${n(mid)} ${n(cur[1])} ${n(cur[0])} ${n(cur[1])}`;
  }
  d += ` L${n(points[points.length - 1][0])} ${n(bottom)} Z`;
  return `<path d="${d}" fill="${fill}"${o.opacity != null ? ` opacity="${o.opacity}"` : ""}/>`;
}

export function roundTree(x, base, s = 1, o = {}) {
  const delay = o.delay ?? -((x * 0.013) % 4).toFixed(2);
  return `<g transform="translate(${n(x)} ${n(base)}) scale(${n(s)})"><g class="tree-sway" style="--delay:${delay}s"><ellipse cx="2" cy="2" rx="${o.rx ?? 52}" ry="9" fill="var(--c-dark)" opacity=".22"/><path d="M-8 0 C-5 -36 -7 -66 -4 -98 L6 -98 C9 -66 7 -36 12 0 Z" fill="var(--trunk)"/><path d="M2 -96 C4 -66 6 -36 10 -2 L6 0 C7 -36 4 -66 2 -96 Z" fill="var(--trunk-dark)" opacity=".55"/><circle cx="-34" cy="-98" r="36" class="foliage-2"/><circle cx="34" cy="-102" r="38" class="foliage-1"/><circle cx="0" cy="-136" r="42" class="foliage-1"/><circle cx="-6" cy="-104" r="38" class="foliage-3"/><circle cx="12" cy="-138" r="26" class="foliage-2"/><circle cx="-18" cy="-146" r="18" class="foliage-light"/></g></g>`;
}

export function blossomTree(x, base, s = 1, o = {}) {
  const delay = o.delay ?? -((x * 0.011) % 3.4).toFixed(2);
  return `<g transform="translate(${n(x)} ${n(base)}) scale(${n(s)})"><g class="tree-sway" style="--delay:${delay}s"><ellipse cx="2" cy="2" rx="44" ry="8" fill="var(--c-dark)" opacity=".2"/><path d="M-9 0 C-5 -30 -14 -52 -22 -70 M6 0 C4 -34 8 -56 20 -78 M-2 -44 C-22 -52 -36 -66 -42 -82 M4 -54 C22 -60 34 -72 40 -88" fill="none" stroke="var(--trunk-dark)" stroke-width="7" stroke-linecap="round"/><circle cx="-34" cy="-98" r="30" class="blossom"/><circle cx="30" cy="-104" r="32" class="blossom"/><circle cx="-4" cy="-128" r="36" class="blossom"/><circle cx="-14" cy="-100" r="30" class="blossom-2"/><circle cx="12" cy="-132" r="22" class="blossom"/><circle cx="34" cy="-96" r="20" class="blossom-2"/><circle cx="-24" cy="-126" r="14" class="blossom-2"/></g></g>`;
}

export function cypress(x, base, s = 1) {
  const delay = -((x * 0.021) % 4).toFixed(2);
  return `<g transform="translate(${n(x)} ${n(base)}) scale(${n(s)})"><g class="tree-sway" style="--delay:${delay}s"><rect x="-3" y="-16" width="6" height="16" fill="var(--trunk-dark)"/><path d="M0 -178 C-22 -140 -26 -86 -18 -44 C-12 -16 -5 -6 0 -2 C5 -6 12 -16 18 -44 C26 -86 22 -140 0 -178 Z" class="foliage-3"/><path d="M0 -160 C-12 -128 -14 -82 -9 -48 C-5 -28 -2 -18 0 -10 Z" class="foliage-2" opacity=".7"/></g></g>`;
}

export function umbrellaPine(x, base, s = 1, o = {}) {
  const delay = o.delay ?? -((x * 0.07) % 3).toFixed(2);
  return `<g transform="translate(${n(x)} ${n(base)}) scale(${n(s)})"><g class="tree-sway" style="--delay:${delay}s"><ellipse cx="4" cy="2" rx="62" ry="10" fill="var(--c-dark)" opacity=".22"/><path d="M-8 0 C-4 -40 -16 -82 -4 -128 L8 -128 C-2 -84 8 -42 12 0 Z" fill="var(--trunk)"/><path d="M-2 -122 C-18 -150 -50 -160 -74 -156 C-50 -174 -14 -168 2 -140 Z" fill="var(--trunk-dark)" opacity=".8"/><ellipse cx="-38" cy="-158" rx="46" ry="24" class="foliage-3"/><ellipse cx="34" cy="-164" rx="52" ry="26" class="foliage-3"/><ellipse cx="0" cy="-184" rx="56" ry="30" class="foliage-2"/><ellipse cx="-20" cy="-192" rx="34" ry="17" class="foliage-1"/><ellipse cx="22" cy="-198" rx="24" ry="12" class="foliage-light" opacity=".45"/></g></g>`;
}

export function conifer(x, base, s = 1, o = {}) {
  const delay = o.delay ?? -((x * 0.019) % 4).toFixed(2);
  return `<g transform="translate(${n(x)} ${n(base)}) scale(${n(s)})"><g class="tree-sway" style="--delay:${delay}s"><rect x="-4" y="-22" width="8" height="22" fill="var(--trunk-dark)"/><path d="M0 -176 L30 -122 L18 -122 L44 -74 L26 -74 L54 -28 L0 -40 L-54 -28 L-26 -74 L-44 -74 L-18 -122 L-30 -122 Z" class="foliage-3"/><path d="M0 -160 L18 -122 L6 -122 L24 -80 L4 -84 L0 -40 Z" class="foliage-2" opacity=".6"/></g></g>`;
}

export function acacia(x, base, s = 1) {
  return `<g transform="translate(${n(x)} ${n(base)}) scale(${n(s)})"><g class="tree-sway" style="--delay:-1.3s"><ellipse cx="4" cy="2" rx="64" ry="9" fill="var(--c-dark)" opacity=".22"/><path d="M-7 0 C-4 -34 -12 -62 -4 -96 M7 0 C4 -36 12 -60 8 -92 M-2 -58 C-24 -70 -42 -84 -58 -100 M4 -64 C24 -74 42 -86 58 -102 M0 -78 C-8 -92 -14 -104 -18 -116 M2 -80 C10 -94 18 -104 24 -116" fill="none" stroke="var(--trunk-dark)" stroke-width="7" stroke-linecap="round"/><ellipse cx="-44" cy="-112" rx="52" ry="15" class="foliage-3"/><ellipse cx="42" cy="-116" rx="56" ry="16" class="foliage-3"/><ellipse cx="0" cy="-132" rx="74" ry="20" class="foliage-2"/><ellipse cx="-22" cy="-142" rx="40" ry="11" class="foliage-1"/><ellipse cx="26" cy="-138" rx="32" ry="9" class="foliage-light" opacity=".4"/></g></g>`;
}

const PALM_FRONDS = [-82, -58, -32, -6, 22, 50, 80, 108, 136, 164, 190, 214, 238, 260];

export function palm(x, base, s = 1, o = {}) {
  const lean = o.lean ?? 0.16;
  const flip = o.flip ? -1 : 1;
  const delay = -((x * 0.017) % 4).toFixed(2);
  const tx = lean * 150;
  const ty = -218;
  let fronds = "";
  PALM_FRONDS.forEach((angle, index) => {
    const cls = index % 3 === 0 ? "foliage-3" : index % 3 === 1 ? "foliage-1" : "foliage-2";
    const len = 122 + (index % 4) * 10;
    fronds += `<g transform="translate(${n(tx)} ${n(ty)}) rotate(${angle})"><path class="${cls}" d="M0 0 C${n(len * 0.24)} -34 ${n(len * 0.74)} -40 ${n(len)} -4 C${n(len * 0.7)} -18 ${n(len * 0.32)} -12 0 0 Z"/></g>`;
  });
  return `<g transform="translate(${n(x)} ${n(base)}) scale(${n(s * flip)} ${n(s)})"><g class="tree-sway" style="--delay:${delay}s"><ellipse cx="${n(tx * 0.3)}" cy="2" rx="34" ry="7" fill="var(--c-dark)" opacity=".2"/><path d="M-10 0 C-6 -70 ${n(tx * 0.45)} -150 ${n(tx - 6)} -218 L${n(tx + 8)} -214 C${n(tx * 0.5 + 8)} -148 8 -68 10 0 Z" fill="var(--trunk)"/><path d="M-5 -30 H5 M-4 -62 H6 M-2 -94 H7 M${n(tx * 0.35 - 4)} -126 H${n(tx * 0.35 + 7)} M${n(tx * 0.55 - 3)} -158 H${n(tx * 0.55 + 8)} M${n(tx * 0.72 - 2)} -190 H${n(tx * 0.72 + 9)}" stroke="var(--trunk-dark)" stroke-width="2.4" opacity=".5"/>${fronds}<circle cx="${n(tx - 6)}" cy="${n(ty + 8)}" r="9" fill="var(--trunk-dark)"/><circle cx="${n(tx + 8)}" cy="${n(ty + 12)}" r="8" fill="var(--trunk)"/></g></g>`;
}

export function bush(x, base, s = 1) {
  return `<g transform="translate(${n(x)} ${n(base)}) scale(${n(s)})"><ellipse cx="0" cy="-8" rx="26" ry="14" class="foliage-3"/><circle cx="-16" cy="-18" r="14" class="foliage-2"/><circle cx="10" cy="-22" r="16" class="foliage-1"/><circle cx="24" cy="-12" r="11" class="foliage-2"/></g>`;
}

export function sailboat(x, y, s = 1, o = {}) {
  const flip = o.flip ? -1 : 1;
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${n(s * flip)} ${n(s)})"><g class="city-bob" style="--bob-dur:${o.dur ?? 4.8}s"><ellipse cx="0" cy="10" rx="60" ry="7" fill="var(--c-water2)" opacity=".35"/><path d="M-52 -4 C-36 10 32 10 56 -4 L44 -14 H-38 Z" fill="var(--c-dark)"/><path d="M-36 -12 H42" stroke="var(--c-light)" stroke-width="2" opacity=".5"/><rect x="-2" y="-122" width="4" height="108" fill="var(--c-dark)"/><path d="M4 -118 C34 -102 50 -66 44 -18 L4 -18 Z" fill="var(--c-light)"/><path d="M-6 -102 C-30 -86 -42 -58 -36 -20 L-6 -20 Z" fill="var(--c-light)" opacity=".88"/><path d="M-2 -122 L18 -128 L-2 -116 Z" fill="var(--c-accent)"/><circle class="lamp" cx="2" cy="-118" r="3"/></g></g>`;
}

export function lampPost(x, base, s = 1, o = {}) {
  const h = (o.h ?? 120) * s;
  const side = o.side ?? 1;
  const g = s * 34;
  const lx = x + side * 28 * s;
  const ly = base - h + 8 * s;
  return `<g><ellipse cx="${n(x)}" cy="${n(base + 2)}" rx="${n(16 * s)}" ry="${n(4 * s)}" fill="var(--c-dark)" opacity=".25"/><rect x="${n(x - 2.2 * s)}" y="${n(base - h)}" width="${n(4.4 * s)}" height="${n(h)}" fill="var(--c-dark)"/><path d="M${n(x)} ${n(base - h + 6 * s)} q${n(side * 18 * s)} ${n(-10 * s)} ${n(side * 26 * s)} 0" fill="none" stroke="var(--c-dark)" stroke-width="${n(4 * s)}" stroke-linecap="round"/><ellipse class="lamp" cx="${n(lx)}" cy="${n(ly)}" rx="${n(7 * s)}" ry="${n(5 * s)}"/><ellipse class="lamp-glow" cx="${n(lx)}" cy="${n(ly)}" rx="${n(g)}" ry="${n(g)}"/></g>`;
}

export function puddles(list) {
  return `<g id="l-puddles">${list.map(([x, y, rx, ry]) => `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(ry)}" fill="var(--c-water)" opacity=".7"/>`).join("")}</g>`;
}

export function person(x, base, s = 1, fill = "var(--c-dark)") {
  return `<g transform="translate(${n(x)} ${n(base)}) scale(${n(s)})" fill="${fill}"><ellipse cx="0" cy="1" rx="12" ry="3" opacity=".25"/><circle cx="0" cy="-31" r="6.5"/><path d="M-7 -23 C-8 -13 -6 -4 -5 0 H-1 L0 -11 L1 0 H5 C6 -7 8 -14 7 -23 C4 -26 -4 -26 -7 -23 Z"/></g>`;
}
