import { buildSceneSnapshot, mixHex, tintHex } from "./weather.js";
import { findCityScene, BIOMES } from "./cityscapes.js";

const LAKE_PATH = "M1046 716 C 1110 684 1280 672 1402 690 C 1472 702 1492 734 1442 760 C 1370 794 1180 800 1092 772 C 1040 756 1018 732 1046 716 Z";
const FAR_MOUNTAIN_PATH = "M0 470 L90 436 L170 468 L250 402 L300 432 L360 380 L420 430 L480 398 L540 448 L640 395 L720 450 L800 420 L880 462 L980 398 L1050 444 L1140 372 L1200 414 L1260 392 L1330 448 L1420 410 L1500 456 L1560 438 L1600 462 L1600 610 L0 610 Z";
const MID_MOUNTAIN_PATH = "M0 512 L70 492 L150 522 L240 474 L300 506 L380 464 L460 520 L540 482 L620 530 L720 490 L800 536 L880 512 L960 540 L1060 478 L1130 514 L1220 462 L1300 512 L1380 490 L1460 532 L1540 502 L1600 528 L1600 780 L0 780 Z";
const FAR_HILLS_PATH = "M0 572 C120 545 230 548 360 580 C470 606 560 592 680 566 C790 542 880 562 990 588 C1100 612 1220 582 1340 560 C1450 540 1540 554 1600 566 L1600 790 L0 790 Z";
const MAIN_HILLS_PATH = "M0 646 C170 592 330 598 500 640 C660 678 800 652 960 618 C1130 582 1300 610 1600 584 L1600 900 L0 900 Z";
const GROUND_PATH = "M0 704 C200 676 380 684 560 704 C760 726 940 704 1120 688 C1300 672 1470 682 1600 668 L1600 900 L0 900 Z";
const GROUND_TRAIL = "M884 720 C898 760 800 790 742 820 C682 852 660 878 650 900 L760 900 C766 874 792 852 850 832 C930 804 956 752 936 722 Z";
const CLOUD_A = "M54 86 C29 86 10 68 10 46 C10 29 22 15 39 12 C48 2 62 0 75 8 C87 0 104 2 113 13 C129 7 148 14 156 30 C178 28 198 43 201 64 C204 76 194 86 180 86 Z";
const CLOUD_B = "M28 72 C12 72 2 62 2 48 C2 36 12 28 24 28 C28 14 42 5 58 8 C70 1 86 3 95 12 C108 7 124 11 131 23 C150 21 166 33 168 49 C184 49 196 57 196 65 C196 70 192 72 184 72 Z";

const TREE_SPECS = [
  { x: 46, y: 704, s: 0.78, kind: 0 },
  { x: 182, y: 706, s: 1.28, kind: 1 },
  { x: 336, y: 682, s: 0.84, kind: 2 },
  { x: 520, y: 696, s: 0.72, kind: 0 },
  { x: 706, y: 706, s: 0.7, kind: 2 },
  { x: 1476, y: 694, s: 0.8, kind: 0 },
  { x: 1552, y: 732, s: 1.32, kind: 1 },
  { x: 1600, y: 700, s: 0.9, kind: 2 }
];

const CLUSTER_SETS = [
  [[-48, -112, 40, 34], [-8, -146, 48, 40], [44, -126, 40, 36], [-26, -82, 42, 33], [34, -84, 42, 33], [2, -110, 46, 36]],
  [[-42, -132, 38, 34], [10, -154, 42, 36], [50, -112, 36, 32], [-44, -92, 36, 30], [0, -102, 46, 38], [36, -80, 40, 30]],
  [[-50, -104, 36, 32], [-14, -142, 42, 36], [40, -136, 40, 34], [52, -94, 34, 30], [-20, -82, 40, 31], [14, -104, 44, 36]]
];

const LEAF_DOTS = [[-76, -122, 9, 10], [-58, -158, 10, 8], [36, -172, 9, 8], [68, -140, 10, 9], [82, -100, 10, 9], [-76, -92, 9, 8], [-8, -64, 12, 8], [28, -60, 9, 7]];
const BLOSSOM_DOTS = [[-70, -112, 7], [-44, -156, 6], [-8, -176, 7], [28, -168, 6], [58, -142, 7], [74, -110, 6], [60, -78, 6], [28, -62, 6], [-8, -58, 6], [-44, -74, 7], [-76, -88, 6], [-28, -130, 7], [24, -122, 6]];
const GRASS_SHAPES = [
  ["M0 0 C-3 -22 -13 -40 -27 -54 C-11 -44 0 -24 5 0 Z", "grass-a"],
  ["M1 0 C2 -26 12 -46 26 -62 C14 -42 8 -22 7 0 Z", "grass-b"],
  ["M-2 0 C-4 -30 0 -50 6 -72 C10 -48 8 -22 6 0 Z", "grass-a"],
  ["M3 0 C8 -18 18 -30 32 -38 C20 -24 12 -12 8 0 Z", "grass-c"],
  ["M-4 0 C-12 -16 -22 -24 -34 -28 C-20 -18 -12 -8 -8 0 Z", "grass-b"]
];
const FAR_TREES = [
  [28, 566, 0.75], [62, 560, 0.6], [96, 557, 0.85], [132, 559, 0.65], [168, 563, 0.72], [205, 569, 0.6], [242, 576, 0.82],
  [284, 585, 0.7], [322, 594, 0.62], [704, 568, 0.7], [736, 560, 0.62], [772, 556, 0.82], [806, 555, 0.65], [842, 559, 0.78],
  [878, 568, 0.65], [916, 580, 0.8], [952, 590, 0.62], [992, 597, 0.75], [1178, 597, 0.72], [1214, 589, 0.62], [1250, 579, 0.84],
  [1288, 570, 0.66], [1324, 565, 0.78], [1362, 562, 0.62], [1410, 560, 0.72], [1460, 556, 0.8], [1520, 558, 0.65], [1572, 562, 0.76]
];

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function lerp(from, to, amount) {
  return from + (to - from) * amount;
}

function createRandom(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function buildSnowCaps(peaks, scale = 1) {
  return peaks.map(([x, y]) => {
    const left = x - 28 * scale;
    const right = x + 32 * scale;
    const midLeft = x - 13 * scale;
    const mid = x;
    const midRight = x + 15 * scale;
    const base = y + 22 * scale;
    const control = y + 34 * scale;
    return `<path d="M${x} ${y} L${left.toFixed(1)} ${(y + 27 * scale).toFixed(1)} Q${midLeft.toFixed(1)} ${control.toFixed(1)} ${mid} ${base.toFixed(1)} Q${midRight.toFixed(1)} ${control.toFixed(1)} ${right.toFixed(1)} ${(y + 19 * scale).toFixed(1)} Z"/>`;
  }).join("");
}

function buildGrass(x, y, scale, delay) {
  const blades = GRASS_SHAPES.map(([path, className]) => `<path class="${className}" d="${path}"/>`).join("");
  return `<g transform="translate(${x} ${y}) scale(${scale})"><g class="grass-sway" style="--delay:${delay}s">${blades}</g></g>`;
}

function buildFlower(x, y, scale, colorClass, height) {
  const stemHeight = height || 24;
  let petals = "";
  for (let index = 0; index < 5; index += 1) {
    const angle = (index / 5) * Math.PI * 2 - Math.PI / 2;
    const px = (Math.cos(angle) * 5).toFixed(1);
    const py = (-stemHeight + Math.sin(angle) * 5).toFixed(1);
    petals += `<circle cx="${px}" cy="${py}" r="3.8" class="${colorClass}"/>`;
  }
  return `<g transform="translate(${x} ${y}) scale(${scale})"><path d="M0 0 C3 -8 -2 -${stemHeight * 0.55} 0 -${stemHeight}" fill="none" stroke="var(--grass-2)" stroke-width="2.2" stroke-linecap="round"/><path d="M0 -8 C-9 -10 -13 -16 -14 -20 C-7 -18 -2 -14 0 -8Z" class="grass-a"/>${petals}<circle cx="0" cy="${-stemHeight}" r="2.6" fill="var(--flower-center, #ffd66b)"/></g>`;
}

function buildTree(spec, season, index) {
  const clusters = CLUSTER_SETS[spec.kind % CLUSTER_SETS.length];
  const delay = `-${((index * 0.83 + spec.kind * 0.37) % 4.2).toFixed(2)}s`;
  const trunk = `<path class="tree-trunk" d="M-17 0 C-12 -46 -14 -94 -8 -142 L4 -142 C10 -96 11 -48 20 0 Z"/><path class="tree-trunk-shade" d="M3 -141 C8 -94 9 -46 15 -3 L20 0 C11 -48 10 -96 3 -141 Z"/>`;
  const branches = `<g class="tree-branches"><path d="M-5 -98 C-26 -110 -42 -126 -54 -148" stroke-width="6"/><path d="M2 -114 C22 -124 38 -138 48 -156" stroke-width="5"/><path d="M-4 -64 C-20 -72 -32 -84 -40 -98" stroke-width="5"/><path d="M6 -72 C22 -80 34 -92 42 -108" stroke-width="4.5"/></g>`;
  let crown = "";
  if (season === "winter") {
    crown = `<g class="winter-branches"><path d="M-54 -148 C-62 -160 -68 -170 -70 -184 M-54 -148 C-44 -160 -38 -168 -32 -182 M48 -156 C58 -168 64 -176 66 -190 M48 -156 C40 -168 34 -176 26 -186 M-40 -98 C-50 -108 -60 -114 -68 -118 M42 -108 C54 -116 62 -122 70 -124 M-8 -138 C-12 -156 -10 -172 -4 -190 M2 -142 C10 -158 18 -168 26 -178" stroke-width="3.4"/><path d="M-70 -184 l-7 -8 M-70 -184 l5 -9 M-32 -182 l-4 -10 M-32 -182 l8 -6 M66 -190 l6 -8 M66 -190 l-5 -8 M26 -186 l4 -9 M26 -186 l-6 -7 M-68 -118 l-8 -3 M70 -124 l8 -4 M-4 -190 l-2 -9 M-4 -190 l6 -6 M26 -178 l7 -5 M26 -178 l-2 -8" stroke-width="2.4"/></g><g class="snow-pads"><ellipse class="snow-pad" cx="-52" cy="-143" rx="22" ry="7" transform="rotate(-28 -52 -143)"/><ellipse class="snow-pad" cx="46" cy="-151" rx="21" ry="7" transform="rotate(30 46 -151)"/><ellipse class="snow-pad" cx="-38" cy="-95" rx="15" ry="5.5" transform="rotate(-32 -38 -95)"/><ellipse class="snow-pad" cx="40" cy="-105" rx="15" ry="5.5" transform="rotate(28 40 -105)"/><ellipse class="snow-pad" cx="-8" cy="-140" rx="20" ry="6.5" transform="rotate(-8 -8 -140)"/><ellipse class="snow-pad" cx="3" cy="-2" rx="56" ry="12"/></g>`;
  } else if (season === "spring") {
    const shapes = clusters.map((cluster, clusterIndex) => {
      const [cx, cy, rx, ry] = cluster;
      const cls = ["foliage-1", "foliage-2", "foliage-3", "foliage-1", "foliage-3", "foliage-2"][clusterIndex];
      return `<ellipse class="${cls}" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/><ellipse class="foliage-light" cx="${cx - 9}" cy="${cy - 11}" rx="${(rx * 0.56).toFixed(1)}" ry="${(ry * 0.5).toFixed(1)}"/>`;
    }).join("");
    const blossoms = BLOSSOM_DOTS.map(([cx, cy, radius], dotIndex) => `<circle cx="${cx + (dotIndex % 2 ? 3 : -2)}" cy="${cy}" r="${radius + (dotIndex % 3) * 0.6}" class="${dotIndex % 3 === 0 ? "blossom-2" : "blossom"}"/>`).join("");
    crown = `${shapes}${blossoms}`;
  } else if (season === "summer") {
    const shapes = clusters.map((cluster, clusterIndex) => {
      const [cx, cy, rx, ry] = cluster;
      const cls = ["foliage-1", "foliage-2", "foliage-3", "foliage-1", "foliage-3", "foliage-2"][clusterIndex];
      return `<ellipse class="${cls}" cx="${(cx * 1.07).toFixed(1)}" cy="${(cy * 1.03 - 2).toFixed(1)}" rx="${(rx * 1.07).toFixed(1)}" ry="${(ry * 1.07).toFixed(1)}"/><ellipse class="foliage-light" cx="${(cx * 1.07 - 10).toFixed(1)}" cy="${(cy * 1.03 - 13).toFixed(1)}" rx="${(rx * 0.55).toFixed(1)}" ry="${(ry * 0.48).toFixed(1)}"/>`;
    }).join("");
    const dots = LEAF_DOTS.map(([cx, cy, rx, ry], dotIndex) => `<ellipse cx="${cx * 1.08}" cy="${cy}" rx="${rx * 0.8}" ry="${ry * 0.7}" class="${dotIndex % 2 ? "foliage-2" : "foliage-3"}"/>`).join("");
    crown = `${shapes}${dots}`;
  } else {
    const shapes = clusters.map((cluster, clusterIndex) => {
      const [cx, cy, rx, ry] = cluster;
      const cls = ["autumn-1", "autumn-2", "autumn-3", "autumn-2", "autumn-1", "autumn-3"][clusterIndex];
      return `<ellipse class="${cls}" cx="${cx}" cy="${cy}" rx="${(rx * 0.97).toFixed(1)}" ry="${(ry * 0.94).toFixed(1)}"/><ellipse class="autumn-light" cx="${cx - 9}" cy="${cy - 11}" rx="${(rx * 0.5).toFixed(1)}" ry="${(ry * 0.44).toFixed(1)}"/>`;
    }).join("");
    const dots = LEAF_DOTS.map(([cx, cy, rx, ry], dotIndex) => `<ellipse cx="${cx * 1.05}" cy="${cy + 4}" rx="${rx * 0.72}" ry="${ry * 0.6}" class="${["autumn-2", "autumn-3", "autumn-1"][dotIndex % 3]}"/>`).join("");
    const loose = [[-92, -78, 0.7], [88, -64, 0.8], [-12, -46, 0.65]].map(([cx, cy, scale]) => `<path d="M0 0 C5 -5 11 -4 14 0 C10 4 4 5 0 0 Z" class="leaf-part leaf-${index % 3}" transform="translate(${cx} ${cy}) rotate(${(index * 43 + cx) % 70 - 30}) scale(${scale})"/>`).join("");
    crown = `${shapes}${dots}${loose}`;
  }
  return `<g transform="translate(${spec.x} ${spec.y}) scale(${spec.s})"><g class="tree-sway" style="--delay:${delay}"><ellipse class="tree-shadow" cx="6" cy="2" rx="58" ry="11"/>${trunk}${branches}${crown}</g></g>`;
}

function buildButterflies() {
  const specs = [[426, 772, 20, -3], [762, 804, 25, -9], [1232, 806, 22, -14]];
  return specs.map(([x, y, duration, delay]) => `<g transform="translate(${x} ${y})"><g class="butterfly" style="--dur:${duration}s; --delay:${delay}s"><g class="butterfly-wings"><path d="M0 0 C-10 -16 -24 -16 -21 -3 C-18 4 -6 4 0 0Z" fill="var(--flower-2)"/><path d="M0 0 C10 -16 24 -16 21 -3 C18 4 6 4 0 0Z" fill="var(--flower-1)"/><path d="M0 0 C-8 8 -18 10 -16 2 C-13 -2 -4 1 0 0Z" fill="var(--flower-2)" opacity=".8"/><path d="M0 0 C8 8 18 10 16 2 C13 -2 4 1 0 0Z" fill="var(--flower-1)" opacity=".8"/></g><ellipse cx="0" cy="0" rx="1.6" ry="5" fill="var(--trunk-dark)"/></g></g>`).join("");
}

function buildReeds() {
  const clumps = [[1042, 772, 0.95], [1074, 782, 0.7], [1454, 752, 0.85], [1484, 762, 0.65]];
  return clumps.map(([x, y, scale], index) => {
    const stalks = [[-10, -64, -6], [0, -80, 0], [11, -58, 8]].map(([offset, height, bend]) => `<path class="reed-stem" d="M0 0 C${bend} ${height * 0.4} ${bend * 1.6} ${height * 0.75} ${offset + bend} ${height}" stroke-width="2.4"/><ellipse class="reed-head" cx="${offset + bend}" cy="${height - 8}" rx="4" ry="10" transform="rotate(${bend * 1.4} ${offset + bend} ${height - 8})"/>`).join("");
    return `<g transform="translate(${x} ${y}) scale(${scale})"><g class="reed-sway" style="--delay:-${(index * 0.9).toFixed(1)}s">${stalks}</g></g>`;
  }).join("");
}

function createSvgMarkup() {
  return `
<svg class="landscape-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Paysage naturel animé selon la météo, la saison et l'heure locale" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="l-sky-grad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--sky-top)"/><stop offset=".55" style="stop-color:var(--sky-mid)"/><stop offset="1" style="stop-color:var(--sky-bottom)"/></linearGradient>
    <radialGradient id="l-horizon-grad" cx=".5" cy=".5" r=".5"><stop offset="0" style="stop-color:var(--horizon-glow)" stop-opacity=".85"/><stop offset=".55" style="stop-color:var(--horizon-glow)" stop-opacity=".28"/><stop offset="1" style="stop-color:var(--horizon-glow)" stop-opacity="0"/></radialGradient>
    <radialGradient id="l-sun-glow" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="350"><stop offset="0" style="stop-color:var(--glow-color)" stop-opacity=".82"/><stop offset=".32" style="stop-color:var(--glow-color)" stop-opacity=".34"/><stop offset="1" style="stop-color:var(--glow-color)" stop-opacity="0"/></radialGradient>
    <radialGradient id="l-moon-glow" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="250"><stop offset="0" style="stop-color:var(--glow-color)" stop-opacity=".5"/><stop offset=".4" style="stop-color:var(--glow-color)" stop-opacity=".16"/><stop offset="1" style="stop-color:var(--glow-color)" stop-opacity="0"/></radialGradient>
    <linearGradient id="l-sun-shade" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".28"/><stop offset=".55" stop-color="#ffffff" stop-opacity="0"/><stop offset="1" stop-color="#000000" stop-opacity=".12"/></linearGradient>
    <linearGradient id="l-far-grad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--stream-far-1)"/><stop offset="1" style="stop-color:var(--stream-far-2)"/></linearGradient>
    <linearGradient id="l-mid-grad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--stream-mid-1)"/><stop offset="1" style="stop-color:var(--stream-mid-2)"/></linearGradient>
    <linearGradient id="l-hill-far-grad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--hill-far-1)"/><stop offset="1" style="stop-color:var(--hill-far-2)"/></linearGradient>
    <linearGradient id="l-hill-main-grad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--hill-1)"/><stop offset="1" style="stop-color:var(--hill-2)"/></linearGradient>
    <linearGradient id="l-ground-grad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--ground-1)"/><stop offset="1" style="stop-color:var(--ground-2)"/></linearGradient>
    <linearGradient id="l-foreground-grad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--ground-2)"/><stop offset="1" style="stop-color:var(--ground-deep)"/></linearGradient>
    <linearGradient id="l-accum-grad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--snow)"/><stop offset="1" style="stop-color:var(--snow-shade)"/></linearGradient>
    <linearGradient id="l-lake-grad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--water-1)"/><stop offset="1" style="stop-color:var(--water-2)"/></linearGradient>
    <radialGradient id="l-lake-reflection" cx=".5" cy=".5" r=".5"><stop offset="0" style="stop-color:var(--glow-color)" stop-opacity=".8"/><stop offset=".5" style="stop-color:var(--glow-color)" stop-opacity=".3"/><stop offset="1" style="stop-color:var(--glow-color)" stop-opacity="0"/></radialGradient>
    <linearGradient id="l-haze-grad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--haze-color)" stop-opacity="0"/><stop offset=".55" style="stop-color:var(--haze-color)" stop-opacity=".72"/><stop offset="1" style="stop-color:var(--haze-color)" stop-opacity="0"/></linearGradient>
    <linearGradient id="l-fog-grad" x1="0" y1="0" x2="1" y2="0"><stop offset="0" style="stop-color:var(--fog-color)" stop-opacity="0"/><stop offset=".25" style="stop-color:var(--fog-color)" stop-opacity=".72"/><stop offset=".6" style="stop-color:var(--fog-color)" stop-opacity=".9"/><stop offset="1" style="stop-color:var(--fog-color)" stop-opacity="0"/></linearGradient>
    <radialGradient id="l-cabin-halo" cx=".5" cy=".5" r=".5"><stop offset="0" style="stop-color:var(--window-glow)" stop-opacity=".6"/><stop offset="1" style="stop-color:var(--window-glow)" stop-opacity="0"/></radialGradient>
    <linearGradient id="l-cabin-roof" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--cabin-roof-1)"/><stop offset="1" style="stop-color:var(--cabin-roof-2)"/></linearGradient>
    <radialGradient id="l-vignette" cx=".5" cy=".5" r=".72"><stop offset=".56" stop-color="#030812" stop-opacity="0"/><stop offset="1" stop-color="#030812" stop-opacity=".42"/></radialGradient>
    <clipPath id="l-lake-clip"><path d="${LAKE_PATH}"/></clipPath>
    <mask id="l-moon-mask" maskUnits="userSpaceOnUse" x="-60" y="-60" width="120" height="120"><circle cx="0" cy="0" r="42" fill="#ffffff"/><circle id="l-moon-shadow" cx="0" cy="0" r="42" fill="#000000"/></mask>
    <symbol id="cloud-a" viewBox="0 0 220 96" overflow="visible"><path d="${CLOUD_A}"/><path d="M32 68 C50 79 78 81 100 80 C136 80 166 78 188 68 C185 79 176 86 164 86 H54 C42 86 35 80 32 68 Z" fill="#081120" opacity=".14"/><path d="M48 40 C56 25 72 17 88 21 C80 27 72 35 70 47 C62 43 55 41 48 40 Z" fill="#ffffff" opacity=".22"/></symbol>
    <symbol id="cloud-b" viewBox="0 0 220 96" overflow="visible"><path d="${CLOUD_B}"/><path d="M16 58 C32 67 54 69 74 68 C108 68 142 66 168 58 C164 66 154 72 140 72 H28 C20 72 16 66 16 58 Z" fill="#081120" opacity=".12"/><path d="M38 34 C44 22 58 14 72 17 C65 22 59 29 57 40 C51 37 45 35 38 35 Z" fill="#ffffff" opacity=".2"/></symbol>
  </defs>
  <rect width="1600" height="900" fill="url(#l-sky-grad)"/>
  <g id="l-stars"></g>
  <g id="l-shooting-star" class="shooting-star"><line x1="1080" y1="110" x2="1168" y2="154" stroke="var(--star-color)" stroke-width="2.2" stroke-linecap="round"/><line x1="1062" y1="101" x2="1080" y2="110" stroke="var(--star-color)" stroke-width="1.2" stroke-linecap="round" opacity=".5"/></g>
  <ellipse id="l-horizon-glow" cx="800" cy="522" rx="940" ry="255" fill="url(#l-horizon-grad)" opacity=".65"/>
  <g id="l-sun"><g class="celestial-body"><circle r="345" fill="url(#l-sun-glow)"/><g class="sun-rays" id="l-sun-rays"></g><circle r="72" fill="none" stroke="var(--sun-color)" stroke-opacity=".2" stroke-width="1.5"/><circle r="48" fill="var(--sun-color)"/><circle r="48" fill="url(#l-sun-shade)"/></g></g>
  <g id="l-moon"><g class="celestial-body"><circle r="245" fill="url(#l-moon-glow)"/><g class="moon-rays" id="l-moon-rays"></g><g mask="url(#l-moon-mask)"><circle r="42" fill="var(--sun-color)"/><g fill="var(--moon-crater)" opacity=".28"><circle cx="-14" cy="-10" r="9"/><circle cx="12" cy="8" r="12"/><circle cx="-4" cy="18" r="5"/><circle cx="18" cy="-18" r="4"/></g></g><circle r="50" fill="none" stroke="var(--sun-color)" stroke-opacity=".14" stroke-width="1.5"/></g></g>
  <g id="l-clouds">
    <g id="clouds-far" class="cloud-layer"></g>
    <g id="clouds-mid" class="cloud-layer"></g>
    <g id="clouds-storm" class="cloud-layer"></g>
    <g id="clouds-front" class="cloud-layer"></g>
  </g>
  <g id="l-birds" class="bird-layer"></g>
  <g id="l-far-mountains" class="parallax-plane">
    <path d="${FAR_MOUNTAIN_PATH}" fill="url(#l-far-grad)"/>
    <path d="M360 380 L420 430 L480 398 L540 448 L600 570 L400 606 Z" fill="var(--stream-far-1)" opacity=".34"/>
    <path d="M980 398 L1050 444 L1140 372 L1200 414 L1260 392 L1330 448 L1380 590 L1040 606 Z" fill="var(--stream-far-2)" opacity=".28"/>
    <path d="M90 436 L170 468 L250 402 L300 432 L360 380 L360 560 L150 590 Z" fill="var(--stream-far-1)" opacity=".24"/>
    <g class="mountain-snow" id="l-snow-far" fill="var(--snow)">${buildSnowCaps([[360, 380], [250, 402], [640, 395], [980, 398], [1140, 372], [1260, 392], [1420, 410], [480, 398], [800, 420]], 0.86)}</g>
  </g>
  <rect id="l-haze-far" x="0" y="350" width="1600" height="250" fill="url(#l-haze-grad)" opacity=".35"/>
  <g id="l-mid-mountains" class="parallax-plane">
    <path d="${MID_MOUNTAIN_PATH}" fill="url(#l-mid-grad)"/>
    <path d="M240 474 L300 506 L380 464 L420 570 L330 650 L220 600 Z" fill="var(--stream-mid-1)" opacity=".36"/>
    <path d="M720 490 L800 536 L880 512 L960 540 L1000 660 L800 690 L700 600 Z" fill="var(--stream-mid-2)" opacity=".34"/>
    <path d="M1060 478 L1130 514 L1220 462 L1300 512 L1380 490 L1460 532 L1480 650 L1160 700 Z" fill="var(--stream-mid-1)" opacity=".28"/>
    <path d="M540 482 L620 530 L640 610 L500 640 L470 560 Z" fill="var(--stream-mid-2)" opacity=".24"/>
    <g class="mountain-snow" id="l-snow-mid" fill="var(--snow)">${buildSnowCaps([[240, 474], [380, 464], [540, 482], [720, 490], [1060, 478], [1220, 462], [1380, 490], [1540, 502]], 1)}</g>
  </g>
  <g id="l-hills-far" class="parallax-plane">
    <path d="${FAR_HILLS_PATH}" fill="url(#l-hill-far-grad)"/>
    <path d="M-20 594 C140 560 280 574 420 602" fill="none" stroke="var(--hill-far-1)" stroke-width="3" opacity=".35" stroke-linecap="round"/>
    <g id="l-far-trees"></g>
  </g>
  <g id="l-fog-far" class="fog-group"><rect class="fog-band" x="-300" y="458" width="1220" height="152" rx="76" fill="url(#l-fog-grad)" style="--dur:74s; --delay:-12s"/><rect class="fog-band" x="420" y="510" width="1420" height="170" rx="85" fill="url(#l-fog-grad)" style="--dur:90s; --delay:-34s"/><rect class="fog-band" x="80" y="418" width="1040" height="112" rx="56" fill="url(#l-fog-grad)" style="--dur:62s; --delay:-46s"/></g>
  <g id="l-hills-main" class="parallax-plane">
    <path d="${MAIN_HILLS_PATH}" fill="url(#l-hill-main-grad)"/>
    <path d="M60 638 C220 604 370 612 520 646" fill="none" stroke="var(--hill-1)" stroke-width="3" opacity=".32" stroke-linecap="round"/>
    <path d="M1080 614 C1220 594 1380 604 1560 590" fill="none" stroke="var(--hill-far-1)" stroke-width="3" opacity=".25" stroke-linecap="round"/>
  </g>
  <g id="l-ground-layer" class="parallax-plane">
    <path d="${GROUND_PATH}" fill="url(#l-ground-grad)"/>
    <path class="contour" d="M-20 746 C180 720 380 746 590 730"/>
    <path class="contour" d="M1140 664 C1280 650 1460 662 1620 646" opacity=".5"/>
    <path class="contour" d="M-10 690 C120 678 240 682 340 696" opacity=".45"/>
    <path d="${GROUND_TRAIL}" fill="var(--path)" opacity=".62"/>
    <g id="l-puddles"><ellipse class="puddle" cx="356" cy="846" rx="48" ry="9"/><ellipse class="puddle" cx="638" cy="862" rx="58" ry="11"/><ellipse class="puddle" cx="924" cy="836" rx="37" ry="7"/><ellipse class="puddle" cx="474" cy="790" rx="30" ry="6"/></g>
    <g id="l-lake">
      <path d="${LAKE_PATH}" fill="url(#l-lake-grad)"/>
      <g clip-path="url(#l-lake-clip)">
        <ellipse id="l-lake-reflection" cx="0" cy="738" rx="52" ry="110" fill="url(#l-lake-reflection)"/>
        <g id="l-lake-shimmers">
          <path class="lake-shimmer-line water-shimmer" style="--delay:-1s" d="M1126 728 H1192"/>
          <path class="lake-shimmer-line water-shimmer" style="--delay:-3.2s" d="M1236 712 H1324"/>
          <path class="lake-shimmer-line water-shimmer" style="--delay:-2s" d="M1302 744 H1364"/>
          <path class="lake-shimmer-line water-shimmer" style="--delay:-4.4s" d="M1148 756 H1202"/>
          <path class="lake-shimmer-line water-shimmer" style="--delay:-1.7s" d="M1344 714 H1402"/>
          <path class="lake-shimmer-line water-shimmer" style="--delay:-5s" d="M1248 772 H1322"/>
          <path class="lake-shimmer-line water-shimmer" style="--delay:-2.8s" d="M1184 738 H1224"/>
          <path class="lake-shimmer-line water-shimmer" style="--delay:-3.8s" d="M1370 760 H1420"/>
        </g>
      </g>
      <g id="l-ripples"></g>
      <path class="lake-edge" d="${LAKE_PATH}"/>
    </g>
  </g>
  <g id="l-windmill-layer" class="parallax-plane">
    <g id="l-windmill" transform="translate(1152 641) scale(.72)">
      <ellipse cx="0" cy="3" rx="34" ry="8" class="tree-shadow"/>
      <path d="M-17 0 L-8 -92 H8 L17 0 Z" fill="var(--windmill-wall)"/>
      <path d="M2 -92 H8 L17 0 H3 Z" fill="var(--cabin-shade)" opacity=".42"/>
      <path d="M-15 -92 L0 -114 L15 -92 Z" fill="var(--windmill-roof)"/>
      <g id="l-windmill-snow"><path d="M-18 -92 L0 -116 L18 -92 L11 -88 Q0 -100 -11 -88 Z" fill="var(--snow)"/></g>
      <rect x="-8" y="-30" width="16" height="30" rx="2" fill="var(--cabin-door)"/>
      <rect x="-5" y="-66" width="10" height="12" rx="3" fill="var(--window-glow)"/>
      <g transform="translate(0 -94)"><g class="windmill-blades"><g transform="rotate(0)"><path d="M-2 -3 L-2 -48 L8 -43 L3 -3 Z" fill="var(--windmill-blade)"/></g><g transform="rotate(90)"><path d="M-2 -3 L-2 -48 L8 -43 L3 -3 Z" fill="var(--windmill-blade)"/></g><g transform="rotate(180)"><path d="M-2 -3 L-2 -48 L8 -43 L3 -3 Z" fill="var(--windmill-blade)"/></g><g transform="rotate(270)"><path d="M-2 -3 L-2 -48 L8 -43 L3 -3 Z" fill="var(--windmill-blade)"/></g></g></g>
      <circle cx="0" cy="-94" r="5.5" fill="var(--cabin-roof-edge)"/>
    </g>
  </g>
  <g id="l-trees-layer" class="parallax-plane">
    <g id="l-trees-spring" class="season-trees season-spring"></g>
    <g id="l-trees-summer" class="season-trees season-summer"></g>
    <g id="l-trees-autumn" class="season-trees season-autumn"></g>
    <g id="l-trees-winter" class="season-trees season-winter"></g>
  </g>
  <g id="l-cabin-layer" class="parallax-plane">
    <g id="l-cabin" transform="translate(880 722)">
      <ellipse cx="0" cy="-34" rx="176" ry="124" fill="url(#l-cabin-halo)" opacity="var(--cabin-halo-opacity)"/>
      <ellipse cx="0" cy="4" rx="88" ry="13" fill="var(--ground-deep)" opacity=".4"/>
      <rect x="30" y="-132" width="18" height="44" rx="3" fill="var(--cabin-shade)"/>
      <g id="l-smoke"><circle class="smoke-puff" cx="41" cy="-136" r="9" fill="var(--smoke-color)" style="--sd:-1s"/><circle class="smoke-puff" cx="41" cy="-136" r="7" fill="var(--smoke-color)" style="--sd:-3.3s"/><circle class="smoke-puff" cx="41" cy="-136" r="8" fill="var(--smoke-color)" style="--sd:-5.6s"/></g>
      <rect x="-58" y="-74" width="116" height="74" rx="4" fill="var(--cabin-wall)"/>
      <path d="M22 -74 H58 V0 H22 Z" fill="var(--cabin-shade)" opacity=".55"/>
      <path d="M-58 -22 H58 M-58 -46 H58" stroke="var(--cabin-shade)" stroke-width="1.5" opacity=".25"/>
      <path d="M-78 -72 L0 -124 L78 -72 Z" fill="url(#l-cabin-roof)"/>
      <path d="M-78 -72 L0 -124 L78 -72" fill="none" stroke="var(--cabin-roof-edge)" stroke-width="3" stroke-linejoin="round" opacity=".35"/>
      <g id="l-cabin-static-snow"><path d="M-82 -71 L0 -128 L82 -71 L68 -62 C38 -82 12 -92 0 -94 C-14 -92 -40 -82 -68 -62 Z" fill="var(--snow)"/><path d="M30 -133 Q42 -141 54 -133 L52 -127 Q42 -132 32 -127 Z" fill="var(--snow)"/></g>
      <rect x="-15" y="-48" width="29" height="48" rx="3" fill="var(--cabin-door)"/>
      <circle cx="7" cy="-24" r="2" fill="var(--cabin-roof-edge)"/>
      <rect x="-46" y="-58" width="22" height="24" rx="4" fill="var(--window-glow)"/>
      <rect x="24" y="-58" width="22" height="24" rx="4" fill="var(--window-glow)"/>
      <g stroke="var(--cabin-shade)" stroke-width="2" opacity=".65" fill="none"><path d="M-35 -58 V-34 M-46 -46 H-24 M35 -58 V-34 M24 -46 H46"/></g>
      <path d="M-62 0 H62" stroke="var(--cabin-shade)" stroke-width="5" opacity=".5"/>
    </g>
  </g>
  <g id="l-foreground-layer" class="parallax-plane">
    <path d="M0 810 C170 774 380 796 560 838 C740 880 900 852 1040 900 L0 900 Z" fill="url(#l-foreground-grad)"/>
    <path d="M1600 828 C1470 792 1340 814 1210 900 L1600 900 Z" fill="url(#l-foreground-grad)"/>
    <g id="l-ground-winter" class="season-ground season-winter"><path d="M0 806 C170 768 380 792 560 834 C740 876 900 848 1040 900 L0 900 Z" fill="var(--snow)"/><path d="M1600 824 C1470 788 1340 810 1210 900 L1600 900 Z" fill="var(--snow)"/><path d="M1040 764 C1140 798 1300 800 1462 762 C1430 796 1180 808 1040 782 Z" fill="var(--snow-shade)" opacity=".85"/><path d="M120 850 C240 832 380 836 520 858" fill="none" stroke="var(--snow-shade)" stroke-width="3" stroke-linecap="round" opacity=".6"/><path d="M1380 858 C1460 842 1520 840 1590 848" fill="none" stroke="var(--snow-shade)" stroke-width="3" stroke-linecap="round" opacity=".6"/></g>
    <g id="l-grass-clumps"></g>
    <g id="l-ground-spring" class="season-ground season-spring"></g>
    <g id="l-ground-summer" class="season-ground season-summer"></g>
    <g id="l-ground-autumn" class="season-ground season-autumn"></g>
    <g id="l-foreground-snow-accum"><path d="M0 830 C170 796 380 816 560 856 C740 894 900 868 1040 900 L0 900 Z" fill="url(#l-accum-grad)"/><path d="M1600 842 C1460 808 1350 830 1236 900 L1600 900 Z" fill="url(#l-accum-grad)"/></g>
    <g id="l-butterflies" class="butterflies"></g>
    <g id="l-reeds">${buildReeds()}</g>
  </g>
  <g id="l-fog-near" class="fog-group"><rect class="fog-band" x="-320" y="640" width="1320" height="150" rx="75" fill="url(#l-fog-grad)" style="--dur:54s; --delay:-8s"/><rect class="fog-band" x="520" y="696" width="1420" height="164" rx="82" fill="url(#l-fog-grad)" style="--dur:66s; --delay:-28s"/></g>
  <g id="l-rain" class="particle-layer"></g>
  <g id="l-snow" class="particle-layer"></g>
  <g id="l-petals" class="particle-layer"></g>
  <g id="l-leaves" class="particle-layer"></g>
  <g id="l-fireflies" class="particle-layer"></g>
  <g id="l-wind-streaks" class="particle-layer"></g>
  <rect id="l-flash" width="1600" height="900" fill="#dfe9ff" opacity="0"/>
  <g id="l-bolt" opacity="0"><path d="M0 0 L-26 72 L-6 70 L-38 162 L4 84 L-14 86 L16 0 Z" fill="#e8f0ff"/></g>
  <rect width="1600" height="900" fill="url(#l-vignette)" pointer-events="none"/>
</svg>
`;
}

function createCityDefs() {
  return `
  <defs>
    <linearGradient id="l-sky-grad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--sky-top)"/><stop offset=".55" style="stop-color:var(--sky-mid)"/><stop offset="1" style="stop-color:var(--sky-bottom)"/></linearGradient>
    <radialGradient id="l-horizon-grad" cx=".5" cy=".5" r=".5"><stop offset="0" style="stop-color:var(--horizon-glow)" stop-opacity=".85"/><stop offset=".55" style="stop-color:var(--horizon-glow)" stop-opacity=".28"/><stop offset="1" style="stop-color:var(--horizon-glow)" stop-opacity="0"/></radialGradient>
    <radialGradient id="l-sun-glow" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="350"><stop offset="0" style="stop-color:var(--glow-color)" stop-opacity=".82"/><stop offset=".32" style="stop-color:var(--glow-color)" stop-opacity=".34"/><stop offset="1" style="stop-color:var(--glow-color)" stop-opacity="0"/></radialGradient>
    <radialGradient id="l-moon-glow" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="250"><stop offset="0" style="stop-color:var(--glow-color)" stop-opacity=".5"/><stop offset=".4" style="stop-color:var(--glow-color)" stop-opacity=".16"/><stop offset="1" style="stop-color:var(--glow-color)" stop-opacity="0"/></radialGradient>
    <linearGradient id="l-sun-shade" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".28"/><stop offset=".55" stop-color="#ffffff" stop-opacity="0"/><stop offset="1" stop-color="#000000" stop-opacity=".12"/></linearGradient>
    <linearGradient id="l-haze-grad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--haze-color)" stop-opacity="0"/><stop offset=".55" style="stop-color:var(--haze-color)" stop-opacity=".72"/><stop offset="1" style="stop-color:var(--haze-color)" stop-opacity="0"/></linearGradient>
    <linearGradient id="l-fog-grad" x1="0" y1="0" x2="1" y2="0"><stop offset="0" style="stop-color:var(--fog-color)" stop-opacity="0"/><stop offset=".25" style="stop-color:var(--fog-color)" stop-opacity=".72"/><stop offset=".6" style="stop-color:var(--fog-color)" stop-opacity=".9"/><stop offset="1" style="stop-color:var(--fog-color)" stop-opacity="0"/></linearGradient>
    <radialGradient id="l-warm-glow" cx=".5" cy=".5" r=".5"><stop offset="0" style="stop-color:var(--window-glow)" stop-opacity=".85"/><stop offset=".45" style="stop-color:var(--window-glow)" stop-opacity=".32"/><stop offset="1" style="stop-color:var(--window-glow)" stop-opacity="0"/></radialGradient>
    <radialGradient id="l-glow-reflection" cx=".5" cy=".5" r=".5"><stop offset="0" style="stop-color:var(--glow-color)" stop-opacity=".8"/><stop offset=".5" style="stop-color:var(--glow-color)" stop-opacity=".3"/><stop offset="1" style="stop-color:var(--glow-color)" stop-opacity="0"/></radialGradient>
    <linearGradient id="l-accum-grad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--snow)"/><stop offset="1" style="stop-color:var(--snow-shade)"/></linearGradient>
    <radialGradient id="l-vignette" cx=".5" cy=".5" r=".72"><stop offset=".56" stop-color="#030812" stop-opacity="0"/><stop offset="1" stop-color="#030812" stop-opacity=".42"/></radialGradient>
    <mask id="l-moon-mask" maskUnits="userSpaceOnUse" x="-60" y="-60" width="120" height="120"><circle cx="0" cy="0" r="42" fill="#ffffff"/><circle id="l-moon-shadow" cx="0" cy="0" r="42" fill="#000000"/></mask>
    <symbol id="cloud-a" viewBox="0 0 220 96" overflow="visible"><path d="${CLOUD_A}"/><path d="M32 68 C50 79 78 81 100 80 C136 80 166 78 188 68 C185 79 176 86 164 86 H54 C42 86 35 80 32 68 Z" fill="#081120" opacity=".14"/><path d="M48 40 C56 25 72 17 88 21 C80 27 72 35 70 47 C62 43 55 41 48 40 Z" fill="#ffffff" opacity=".22"/></symbol>
    <symbol id="cloud-b" viewBox="0 0 220 96" overflow="visible"><path d="${CLOUD_B}"/><path d="M16 58 C32 67 54 69 74 68 C108 68 142 66 168 58 C164 66 154 72 140 72 H28 C20 72 16 66 16 58 Z" fill="#081120" opacity=".12"/><path d="M38 34 C44 22 58 14 72 17 C65 22 59 29 57 40 C51 37 45 35 38 35 Z" fill="#ffffff" opacity=".2"/></symbol>
  </defs>`;
}

function createCitySvgMarkup(scene) {
  const art = scene.art();
  const snowAccum = art.includes('id="l-foreground-snow-accum"')
    ? ""
    : `<g id="l-foreground-snow-accum"><path d="M-40 850 C 220 824 500 844 760 864 C 1020 884 1320 852 1640 828 L1640 904 L-40 904 Z" fill="url(#l-accum-grad)"/><path d="M160 874 C 340 860 520 866 700 880" fill="none" stroke="var(--snow-shade)" stroke-width="3" stroke-linecap="round" opacity=".55"/><path d="M1180 872 C 1320 858 1470 852 1600 856" fill="none" stroke="var(--snow-shade)" stroke-width="3" stroke-linecap="round" opacity=".55"/></g>`;
  return `
<svg class="landscape-svg" data-mode="city" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Paysage de ${scene.label} animé selon la météo, la saison et l'heure locale" xmlns="http://www.w3.org/2000/svg">
  ${createCityDefs()}
  <rect width="1600" height="900" fill="url(#l-sky-grad)"/>
  <g id="l-stars"></g>
  <g id="l-shooting-star" class="shooting-star"><line x1="1080" y1="110" x2="1168" y2="154" stroke="var(--star-color)" stroke-width="2.2" stroke-linecap="round"/><line x1="1062" y1="101" x2="1080" y2="110" stroke="var(--star-color)" stroke-width="1.2" stroke-linecap="round" opacity=".5"/></g>
  <ellipse id="l-horizon-glow" cx="800" cy="540" rx="960" ry="270" fill="url(#l-horizon-grad)" opacity=".65"/>
  <g id="l-sun"><g class="celestial-body"><circle r="345" fill="url(#l-sun-glow)"/><g class="sun-rays" id="l-sun-rays"></g><circle r="72" fill="none" stroke="var(--sun-color)" stroke-opacity=".2" stroke-width="1.5"/><circle r="48" fill="var(--sun-color)"/><circle r="48" fill="url(#l-sun-shade)"/></g></g>
  <g id="l-moon"><g class="celestial-body"><circle r="245" fill="url(#l-moon-glow)"/><g class="moon-rays" id="l-moon-rays"></g><g mask="url(#l-moon-mask)"><circle r="42" fill="var(--sun-color)"/><g fill="var(--moon-crater)" opacity=".28"><circle cx="-14" cy="-10" r="9"/><circle cx="12" cy="8" r="12"/><circle cx="-4" cy="18" r="5"/><circle cx="18" cy="-18" r="4"/></g></g><circle r="50" fill="none" stroke="var(--sun-color)" stroke-opacity=".14" stroke-width="1.5"/></g></g>
  <g id="l-clouds">
    <g id="clouds-far" class="cloud-layer"></g>
    <g id="clouds-mid" class="cloud-layer"></g>
    <g id="clouds-storm" class="cloud-layer"></g>
    <g id="clouds-front" class="cloud-layer"></g>
  </g>
  <g id="l-birds" class="bird-layer"></g>
  <rect id="l-haze-far" x="0" y="330" width="1600" height="300" fill="url(#l-haze-grad)" opacity=".3"/>
  ${art}
  <g id="l-ripples"></g>
  ${snowAccum}
  <g id="l-fog-far" class="fog-group"><rect class="fog-band" x="-300" y="440" width="1220" height="152" rx="76" fill="url(#l-fog-grad)" style="--dur:74s; --delay:-12s"/><rect class="fog-band" x="420" y="500" width="1420" height="170" rx="85" fill="url(#l-fog-grad)" style="--dur:90s; --delay:-34s"/><rect class="fog-band" x="80" y="400" width="1040" height="112" rx="56" fill="url(#l-fog-grad)" style="--dur:62s; --delay:-46s"/></g>
  <g id="l-fog-near" class="fog-group"><rect class="fog-band" x="-320" y="660" width="1320" height="150" rx="75" fill="url(#l-fog-grad)" style="--dur:54s; --delay:-8s"/><rect class="fog-band" x="520" y="716" width="1420" height="164" rx="82" fill="url(#l-fog-grad)" style="--dur:66s; --delay:-28s"/></g>
  <g id="l-rain" class="particle-layer"></g>
  <g id="l-snow" class="particle-layer"></g>
  <g id="l-petals" class="particle-layer"></g>
  <g id="l-leaves" class="particle-layer"></g>
  <g id="l-fireflies" class="particle-layer"></g>
  <g id="l-wind-streaks" class="particle-layer"></g>
  <rect id="l-flash" width="1600" height="900" fill="#dfe9ff" opacity="0"/>
  <g id="l-bolt" opacity="0"><path d="M0 0 L-26 72 L-6 70 L-38 162 L4 84 L-14 86 L16 0 Z" fill="#e8f0ff"/></g>
  <rect width="1600" height="900" fill="url(#l-vignette)" pointer-events="none"/>
</svg>`;
}

export class LandscapeEngine {
  constructor(root) {
    this.root = root;
    this.svg = null;
    this.refs = {};
    this.palette = null;
    this.terrain = null;
    this.lighting = null;
    this.snapshot = null;
    this.weather = null;
    this.city = null;
    this.cityId = null;
    this.active = false;
    this.rafId = null;
    this.lastTime = 0;
    this.quality = this.detectQuality();
    this.reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    this.windSpeed = 0;
    this.windDirection = 0;
    this.windX = 0;
    this.intensity = 0;
    this.cloudCover = 0;
    this.nightFactor = 0;
    this.fogAmount = 0;
    this.wetness = 0;
    this.snowAccum = 0;
    this.colorClock = 0;
    this.windClock = 0;
    this.visibilityClock = 0;
    this.snapshotClock = 0;
    this.rippleAccumulator = 0;
    this.lightning = null;
    this.lightningTimer = 3;
    this.wasStorming = false;
    this.cachedStatic = {};
    this.lastCloudFactor = 0;
    this.parallax = { x: 0, y: 0, targetX: 0, targetY: 0 };
    this.rainMax = 0;
    this.snowMax = 0;
    this.petalMax = 0;
    this.leafMax = 0;
    this.fireflyMax = 0;
    this.streakMax = 0;
    this.rippleMax = 14;
    this.rainDrops = [];
    this.snowFlakes = [];
    this.petals = [];
    this.leaves = [];
    this.fireflies = [];
    this.streaks = [];
    this.ripples = [];
    this.cloudPools = [];
    this.planes = [];
    this.hidden = false;
    this.visibilityHandler = () => this.handleVisibility();
    this.pointerMoveHandler = (event) => this.handlePointerMove(event);
    this.pointerLeaveHandler = () => {
      this.parallax.targetX = 0;
      this.parallax.targetY = 0;
    };
    this.reducedMotionHandler = () => {
      this.reducedMotion = this.reducedMotionQuery.matches;
      if (this.reducedMotion) this.clearTransientEffects();
    };
    document.addEventListener("visibilitychange", this.visibilityHandler);
    if (typeof this.reducedMotionQuery.addEventListener === "function") {
      this.reducedMotionQuery.addEventListener("change", this.reducedMotionHandler);
    }
    this.mode = "nature";
    this.sceneKey = "nature";
    this.cityScene = null;
    this.build();
  }

  detectQuality() {
    const cores = navigator.hardwareConcurrency || 4;
    const memory = navigator.deviceMemory || 4;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (cores <= 2 || memory <= 2) return { name: "low", particleFactor: 0.55, stars: 46 };
    if (cores <= 4 || coarse) return { name: "medium", particleFactor: 0.78, stars: 64 };
    return { name: "high", particleFactor: 1, stars: 82 };
  }

  build() {
    this.mode = this.cityScene ? "city" : "nature";
    this.root.innerHTML = this.mode === "city" ? createCitySvgMarkup(this.cityScene) : createSvgMarkup();
    this.svg = this.root.querySelector("svg");
    this.svg.classList.add(`quality-${this.quality.name}`);
    this.refs = {};
    this.cloudPools = [];
    this.cachedStatic = {};
    this.lastCloudFactor = 0;
    const sharedIds = ["l-stars", "l-shooting-star", "l-horizon-glow", "l-sun", "l-moon", "l-moon-shadow", "l-sun-rays", "l-moon-rays", "clouds-far", "clouds-mid", "clouds-storm", "clouds-front", "l-birds", "l-fog-far", "l-fog-near", "l-haze-far", "l-puddles", "l-ripples", "l-lake-reflection", "l-lake-shimmers", "l-rain", "l-snow", "l-petals", "l-leaves", "l-fireflies", "l-wind-streaks", "l-flash", "l-bolt"];
    const ids = this.mode === "city"
      ? [...sharedIds, "l-city-back", "l-city-far", "l-city-mid", "l-city-near", "l-city-front", "l-city-snow", "l-city-snow-far", "l-foreground-snow-accum"]
      : [...sharedIds, "l-far-trees", "l-snow-far", "l-snow-mid", "l-cabin-static-snow", "l-windmill-snow", "l-foreground-snow-accum", "l-butterflies", "l-reeds", "l-ground-winter", "l-grass-clumps", "l-ground-spring", "l-ground-summer", "l-ground-autumn", "l-trees-spring", "l-trees-summer", "l-trees-autumn", "l-trees-winter", "l-far-mountains", "l-mid-mountains", "l-hills-far", "l-hills-main", "l-ground-layer", "l-windmill-layer", "l-trees-layer", "l-cabin-layer", "l-foreground-layer"];
    for (const id of ids) {
      const node = this.svg.querySelector(`#${id}`);
      const key = id.replace(/^l-/, "").replace(/-([a-z])/g, (match, letter) => letter.toUpperCase());
      this.refs[key] = node;
    }
    this.refs.foregroundSnowAccums = Array.from(this.svg.querySelectorAll("#l-foreground-snow-accum"));
    this.buildCelestialRays();
    this.buildStars();
    this.buildClouds();
    this.buildBirds();
    this.setupParticles();
    if (this.mode === "city") this.buildCityLayers();
    else this.buildNatureLayers();
  }

  buildNatureLayers() {
    this.buildFarTrees();
    this.buildSeasonLayers();
    this.buildGroundLayers();
    this.refs.butterflies.innerHTML = buildButterflies();
    this.planes = [
      [this.refs.farMountains, 7], [this.refs.midMountains, 13], [this.refs.hillsFar, 9], [this.refs.hillsMain, 16],
      [this.refs.groundLayer, 18], [this.refs.windmillLayer, 21], [this.refs.treesLayer, 24], [this.refs.cabinLayer, 26],
      [this.refs.foregroundLayer, 34]
    ];
    this.refs.butterflies.style.display = "none";
    this.refs.birds.style.opacity = "0";
    this.refs.puddles.style.opacity = "0";
    this.refs.fogFar.style.opacity = "0";
    this.refs.fogNear.style.opacity = "0";
    for (const element of this.refs.foregroundSnowAccums || []) element.style.opacity = "0";
    this.refs.cabinStaticSnow.style.opacity = "0";
    this.refs.windmillSnow.style.opacity = "0";
    this.refs.snowFar.style.opacity = "0";
    this.refs.snowMid.style.opacity = "0";
    this.resetParallax();
  }

  buildCityLayers() {
    const entries = [[this.refs.cityBack, 5], [this.refs.cityFar, 9], [this.refs.cityMid, 13], [this.refs.cityNear, 19], [this.refs.cityFront, 27]];
    this.planes = entries.filter(([node]) => Boolean(node));
    if (this.refs.ripples && this.refs.cityFront) this.refs.cityFront.appendChild(this.refs.ripples);
    if (this.refs.birds) this.refs.birds.style.opacity = "0";
    if (this.refs.puddles) this.refs.puddles.style.opacity = "0";
    if (this.refs.fogFar) this.refs.fogFar.style.opacity = "0";
    if (this.refs.fogNear) this.refs.fogNear.style.opacity = "0";
    for (const element of this.refs.foregroundSnowAccums || []) element.style.opacity = "0";
    if (this.refs.citySnow) this.refs.citySnow.style.opacity = "0";
    if (this.refs.citySnowFar) this.refs.citySnowFar.style.opacity = "0";
    this.resetParallax();
  }

  resetParallax() {
    this.parallax.x = 0;
    this.parallax.y = 0;
    this.parallax.targetX = 0;
    this.parallax.targetY = 0;
    this.applyParallax();
  }

  buildCelestialRays() {
    let sunRays = "";
    for (let index = 0; index < 12; index += 1) {
      const angle = index * 30;
      const inner = index % 2 === 0 ? 82 : 88;
      const outer = index % 2 === 0 ? 118 : 104;
      sunRays += `<line x1="0" y1="-${inner}" x2="0" y2="-${outer}" stroke="var(--sun-color)" stroke-width="3.4" stroke-linecap="round" opacity="${index % 2 === 0 ? 0.6 : 0.36}" transform="rotate(${angle})"/>`;
    }
    this.refs.sunRays.innerHTML = sunRays;
    let moonRays = "";
    for (let index = 0; index < 8; index += 1) {
      moonRays += `<line x1="0" y1="-68" x2="0" y2="-84" stroke="var(--sun-color)" stroke-width="2" stroke-linecap="round" opacity=".22" transform="rotate(${index * 45 + 22.5})"/>`;
    }
    this.refs.moonRays.innerHTML = moonRays;
  }

  buildStars() {
    const random = createRandom(1771);
    let markup = "";
    for (let index = 0; index < this.quality.stars; index += 1) {
      const x = (random() * 1640 - 20).toFixed(1);
      const y = (10 + Math.pow(random(), 1.35) * 390).toFixed(1);
      const radius = (0.65 + random() * 1.75).toFixed(2);
      const duration = (2.8 + random() * 4.2).toFixed(2);
      const delay = (-random() * 7).toFixed(2);
      markup += `<circle class="star" cx="${x}" cy="${y}" r="${radius}" style="--tw:${duration}s; --td:${delay}s"/>`;
    }
    this.refs.stars.innerHTML = markup;
  }

  buildClouds() {
    const random = createRandom(3089);
    const specs = [
      { container: this.refs.cloudsFar, pool: "far", count: 6, fills: ["cloud-use-light"], shapes: ["cloud-a", "cloud-b"], sMin: 0.42, sMax: 0.68, yMin: 68, yMax: 205, dMin: 150, dMax: 220, opMin: 0.46, opMax: 0.68 },
      { container: this.refs.cloudsMid, pool: "mid", count: 5, fills: ["cloud-use-light"], shapes: ["cloud-a", "cloud-b"], sMin: 0.74, sMax: 1.06, yMin: 128, yMax: 252, dMin: 96, dMax: 142, opMin: 0.64, opMax: 0.86 },
      { container: this.refs.cloudsFront, pool: "front", count: 3, fills: ["cloud-use-light"], shapes: ["cloud-a"], sMin: 1.02, sMax: 1.38, yMin: 276, yMax: 346, dMin: 120, dMax: 170, opMin: 0.24, opMax: 0.36 },
      { container: this.refs.cloudsStorm, pool: "storm", count: 6, fills: ["cloud-use-dark", "cloud-use-storm"], shapes: ["cloud-a", "cloud-a", "cloud-b"], sMin: 1.35, sMax: 2.05, yMin: -48, yMax: 72, dMin: 56, dMax: 90, opMin: 0.86, opMax: 0.98 }
    ];
    for (const spec of specs) {
      const entries = [];
      for (let index = 0; index < spec.count; index += 1) {
        const duration = spec.dMin + random() * (spec.dMax - spec.dMin);
        const delay = -((index + random() * 0.85) / spec.count) * duration;
        const scale = spec.sMin + random() * (spec.sMax - spec.sMin);
        const scaleX = scale * (0.9 + random() * 0.35);
        const scaleY = scale * (0.82 + random() * 0.3);
        const y = spec.yMin + random() * (spec.yMax - spec.yMin);
        const opacity = spec.opMin + random() * (spec.opMax - spec.opMin);
        const fill = spec.fills[index % spec.fills.length];
        const shape = spec.shapes[index % spec.shapes.length];
        const element = document.createElementNS("http://www.w3.org/2000/svg", "g");
        element.setAttribute("class", "cloud-drift");
        element.style.setProperty("--dur", `${duration.toFixed(1)}s`);
        element.style.setProperty("--delay", `${delay.toFixed(1)}s`);
        element.style.opacity = opacity.toFixed(2);
        element.innerHTML = `<g transform="translate(0 ${y.toFixed(1)}) scale(${scaleX.toFixed(2)} ${scaleY.toFixed(2)}) translate(-110 -48)"><use href="#${shape}" width="220" height="96" class="${fill}"/></g>`;
        spec.container.appendChild(element);
        entries.push({ el: element, baseDur: duration, opacity });
      }
      this.cloudPools.push({ pool: spec.pool, entries });
    }
  }

  buildBirds() {
    const flocks = [[196, 52, -14, 0], [148, 64, -38, 1]];
    this.refs.birds.innerHTML = flocks.map(([y, duration, delay, index]) => {
      const offset = index === 0 ? 0 : 26;
      return `<g class="bird-flock" style="--dur:${duration}s; --delay:${delay}s"><g transform="translate(0 ${y})"><path class="bird" d="M${-12 + offset} 0 Q${-6 + offset} -8 ${offset} 0 Q${6 + offset} -8 ${12 + offset} 0"/><path class="bird" d="M${22 + offset} 18 Q${28 + offset} 11 ${34 + offset} 18 Q${40 + offset} 11 ${46 + offset} 18"/><path class="bird" d="M${-36 + offset} 24 Q${-30 + offset} 17 ${-24 + offset} 24 Q${-18 + offset} 17 ${-12 + offset} 24"/></g></g>`;
    }).join("");
  }

  buildFarTrees() {
    this.refs.farTrees.innerHTML = FAR_TREES.map(([x, y, scale], index) => `<path class="far-tree" d="${index % 3 === 0 ? "M0 0 L-7 20 L0 15 L7 20 Z" : "M0 0 L-5 15 L0 12 L5 15 Z"}" transform="translate(${x} ${y}) scale(${scale})"/>`).join("");
  }

  buildSeasonLayers() {
    const seasons = ["spring", "summer", "autumn", "winter"];
    for (const season of seasons) {
      this.refs[`trees${season[0].toUpperCase()}${season.slice(1)}`].innerHTML = TREE_SPECS.map((spec, index) => buildTree(spec, season, index)).join("");
    }
  }

  buildGroundLayers() {
    let clumps = "";
    const clumpSpecs = [[90, 854, 0.96], [242, 880, 1.05], [420, 898, 0.95], [610, 900, 1.1], [770, 884, 0.84], [1296, 898, 0.95], [1450, 876, 1.02], [1568, 852, 0.9]];
    clumpSpecs.forEach(([x, y, scale], index) => {
      clumps += buildGrass(x, y, scale, `-${(index * 0.71).toFixed(2)}s`);
    });
    this.refs.grassClumps.innerHTML = clumps;

    const springSpots = [[108, 846, 1.15], [196, 858, 1.0], [298, 874, 1.25], [388, 886, 0.95], [470, 874, 1.1], [568, 896, 1.2], [672, 886, 0.95], [760, 900, 1.05], [1260, 894, 1.05], [1346, 880, 1.1], [1432, 858, 1.2], [1520, 846, 1.0], [1576, 840, 0.9], [420, 742, 0.62], [556, 762, 0.56], [690, 742, 0.58], [820, 770, 0.62], [948, 748, 0.55], [112, 776, 0.64], [262, 790, 0.6], [880, 796, 0.62], [1300, 806, 0.56]];
    this.refs.groundSpring.innerHTML = springSpots.map(([x, y, scale], index) => buildFlower(x, y, scale, ["flower-b", "flower-c", "flower-a"][index % 3], 24 + (index % 4) * 3)).join("");

    let summerHtml = "";
    const summerFlowers = [[86, 850, 1.1], [238, 872, 1.0], [402, 888, 1.15], [540, 880, 1.0], [690, 892, 1.1], [806, 888, 1.0], [1310, 892, 1.0], [1420, 864, 1.1], [1540, 850, 1.05], [450, 738, 0.6], [600, 756, 0.55], [760, 766, 0.58], [910, 750, 0.6]];
    summerFlowers.forEach(([x, y, scale], index) => {
      summerHtml += buildFlower(x, y, scale, ["flower-a", "flower-b", "flower-c"][index % 3], 27 + (index % 3) * 4);
    });
    const summerGrass = [[160, 862, 0.76], [320, 880, 0.82], [588, 882, 0.7], [744, 872, 0.7], [1090, 792, 0.5], [1252, 884, 0.74], [1378, 862, 0.8], [1490, 842, 0.78]];
    summerGrass.forEach(([x, y, scale], index) => {
      summerHtml += buildGrass(x, y, scale, `-${(index * 0.53 + 0.4).toFixed(2)}s`);
    });
    this.refs.groundSummer.innerHTML = summerHtml;

    const random = createRandom(5221);
    const zones = [{ xMin: 20, xMax: 860, yMin: 824, yMax: 894, count: 22 }, { xMin: 1480, xMax: 1590, yMin: 820, yMax: 884, count: 6 }, { xMin: 420, xMax: 990, yMin: 724, yMax: 790, count: 12 }];
    let autumnHtml = "";
    let leafIndex = 0;
    for (const zone of zones) {
      for (let index = 0; index < zone.count; index += 1) {
        const x = zone.xMin + random() * (zone.xMax - zone.xMin);
        const y = zone.yMin + random() * (zone.yMax - zone.yMin);
        const rx = (5 + random() * 4.5).toFixed(1);
        const ry = (2.1 + random() * 1.5).toFixed(1);
        const rotation = (random() * 180).toFixed(0);
        autumnHtml += `<ellipse class="litter-${leafIndex % 3}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${rx}" ry="${ry}" transform="rotate(${rotation} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
        leafIndex += 1;
      }
    }
    const mushrooms = [[454, 868, 0.95], [492, 876, 0.65], [1408, 872, 0.8]];
    for (const [x, y, scale] of mushrooms) {
      autumnHtml += `<g transform="translate(${x} ${y}) scale(${scale})"><rect class="mushroom-stem" x="-3" y="-14" width="6" height="14" rx="3"/><path class="mushroom-cap" d="M-13 -13 C-11 -26 11 -26 13 -13 C7 -9 -7 -9 -13 -13 Z"/><circle class="mushroom-dot" cx="-4" cy="-17" r="1.7"/><circle class="mushroom-dot" cx="4" cy="-19" r="1.3"/></g>`;
    }
    this.refs.groundAutumn.innerHTML = autumnHtml;
  }

  setupParticles() {
    const factor = this.quality.particleFactor;
    const random = createRandom(8801);
    const ns = "http://www.w3.org/2000/svg";

    this.rainMax = Math.max(24, Math.round(88 * factor));
    this.rainDrops = [];
    let markup = "";
    for (let index = 0; index < this.rainMax; index += 1) {
      const len = 13 + random() * 21;
      const width = 1 + random() * 1.15;
      const opacity = 0.34 + random() * 0.44;
      markup += `<line class="rain-drop" stroke-width="${width.toFixed(2)}" opacity="${opacity.toFixed(2)}"/>`;
    }
    this.refs.rain.innerHTML = markup;
    this.rainDrops = Array.from(this.refs.rain.children).map((element, index) => {
      element.style.display = "none";
      return { el: element, active: false, len: 13 + ((index * 0.6180339) % 1) * 21, factor: 0.78 + random() * 0.5, x: 0, y: 0 };
    });

    this.snowMax = Math.max(20, Math.round(62 * factor));
    this.snowFlakes = [];
    markup = "";
    for (let index = 0; index < this.snowMax; index += 1) {
      const radius = 1.4 + random() * 3.1;
      const opacity = 0.55 + random() * 0.4;
      markup += `<circle class="snow-flake" r="${radius.toFixed(2)}" opacity="${opacity.toFixed(2)}"/>`;
    }
    this.refs.snow.innerHTML = markup;
    this.snowFlakes = Array.from(this.refs.snow.children).map((element) => {
      element.style.display = "none";
      return { el: element, active: false, factor: 0.62 + random() * 0.8, sway: 10 + random() * 22, freq: 0.8 + random() * 1.1, phase: random() * 6.283, x: 0, y: 0 };
    });

    this.petalMax = Math.max(7, Math.round(15 * factor));
    this.petals = [];
    markup = "";
    for (let index = 0; index < this.petalMax; index += 1) {
      const rx = (3.6 + random() * 2).toFixed(2);
      const ry = (2.1 + random() * 1.2).toFixed(2);
      markup += `<ellipse class="petal ${index % 3 === 0 ? "petal-b" : "petal-a"}" rx="${rx}" ry="${ry}"/>`;
    }
    this.refs.petals.innerHTML = markup;
    this.petals = Array.from(this.refs.petals.children).map((element) => {
      element.style.display = "none";
      return { el: element, active: false, vy: 26 + random() * 28, vxFactor: 0.5 + random() * 0.8, rot: random() * 360, rotSpeed: (random() * 2 - 1) * 150, sway: 14 + random() * 20, freq: 0.7 + random() * 0.8, phase: random() * 6.283, x: 0, y: 0 };
    });

    this.leafMax = Math.max(8, Math.round(16 * factor));
    this.leaves = [];
    markup = "";
    for (let index = 0; index < this.leafMax; index += 1) {
      markup += `<path class="leaf-part leaf-${index % 3}" d="M0 0 C5 -5 11 -4 15 0 C10 4 4 5 0 0 Z"/>`;
    }
    this.refs.leaves.innerHTML = markup;
    this.leaves = Array.from(this.refs.leaves.children).map((element) => {
      element.style.display = "none";
      return { el: element, active: false, vy: 42 + random() * 38, vxFactor: 0.5 + random() * 0.85, rot: random() * 360, rotSpeed: (random() * 2 - 1) * 170, sway: 16 + random() * 22, freq: 0.7 + random() * 0.9, phase: random() * 6.283, x: 0, y: 0 };
    });

    this.fireflyMax = Math.max(8, Math.round(16 * factor));
    this.fireflies = [];
    markup = "";
    for (let index = 0; index < this.fireflyMax; index += 1) {
      markup += `<circle class="firefly" r="${(1.6 + random() * 1.7).toFixed(2)}"/>`;
    }
    this.refs.fireflies.innerHTML = markup;
    this.fireflies = Array.from(this.refs.fireflies.children).map((element) => {
      element.style.display = "none";
      return { el: element, active: false, baseX: 250 + random() * 1140, baseY: 696 + random() * 176, speed: 0.45 + random() * 0.72, drift: 14 + random() * 24, phase: random() * 6.283, x: 0, y: 0 };
    });

    this.streakMax = 6;
    this.streaks = [];
    markup = "";
    for (let index = 0; index < this.streakMax; index += 1) {
      markup += `<path class="wind-streak" d="M0 0 C34 -10 62 8 104 0"/>`;
    }
    this.refs.windStreaks.innerHTML = markup;
    this.streaks = Array.from(this.refs.windStreaks.children).map((element) => {
      element.style.display = "none";
      return { el: element, active: false, factor: 0.7 + random() * 0.6, phase: random() * 6.283, x: 0, y: 0 };
    });

    this.ripples = [];
    markup = "";
    for (let index = 0; index < this.rippleMax; index += 1) {
      markup += "<ellipse class=\"rain-ripple\"/>";
    }
    this.refs.ripples.innerHTML = markup;
    this.ripples = Array.from(this.refs.ripples.children).map((element) => {
      element.style.display = "none";
      return { el: element, active: false, x: 0, y: 0, age: 0, duration: 1, maxR: 24, lake: true };
    });
    this.rippleCursor = 0;
  }

  setActiveCount(list, count, respawn) {
    const activeCount = clamp(Math.round(count), 0, list.length);
    for (let index = 0; index < list.length; index += 1) {
      const item = list[index];
      const shouldBeActive = index < activeCount;
      if (shouldBeActive && !item.active) {
        item.active = true;
        respawn(item);
        item.el.style.display = "";
      } else if (!shouldBeActive && item.active) {
        item.active = false;
        item.el.style.display = "none";
      }
    }
  }

  respawnRain(drop, anywhere) {
    drop.x = -140 + Math.random() * 1880;
    drop.y = anywhere ? -80 + Math.random() * 900 : -80 - Math.random() * 180;
    this.setDropVector(drop);
  }

  respawnSnow(flake, anywhere) {
    flake.x = -60 + Math.random() * 1720;
    flake.y = anywhere ? -30 + Math.random() * 880 : -20 - Math.random() * 60;
  }

  respawnPetal(petal, anywhere) {
    petal.x = -80 + Math.random() * 1760;
    petal.y = anywhere ? 40 + Math.random() * 800 : -30 - Math.random() * 90;
  }

  respawnLeaf(leaf, anywhere) {
    leaf.x = -80 + Math.random() * 1760;
    leaf.y = anywhere ? 40 + Math.random() * 810 : -30 - Math.random() * 100;
  }

  respawnFirefly(firefly) {
    firefly.phase = Math.random() * 6.283;
    firefly.x = firefly.baseX;
    firefly.y = firefly.baseY;
  }

  respawnStreak(streak) {
    const forward = this.windX >= 0;
    streak.x = forward ? -150 - Math.random() * 220 : 1750 + Math.random() * 220;
    streak.y = 170 + Math.random() * 560;
  }

  isRainLike(snapshot) {
    const scene = snapshot.scene;
    return scene === "drizzle" || scene === "rain" || scene === "storm" || scene === "sleet";
  }

  fogTarget(snapshot) {
    switch (snapshot.scene) {
      case "fog": return 1;
      case "storm": return 0.42;
      case "rain": return 0.34;
      case "drizzle": return 0.2;
      case "snow": case "sleet": return 0.28;
      case "cloudy": return 0.2;
      case "partly": return 0.05;
      default: return 0.02;
    }
  }

  configureClouds(snapshot) {
    const paletteClass = snapshot.paletteClass;
    const scene = snapshot.scene;
    const intensity = snapshot.intensity;
    let counts;
    if (paletteClass === "clear") counts = { far: 2, mid: 1, front: 0, storm: 0 };
    else if (paletteClass === "partly") counts = { far: 3, mid: 2, front: 1, storm: 0 };
    else if (paletteClass === "cloudy") counts = scene === "fog" ? { far: 4, mid: 2, front: 0, storm: 1 } : { far: 5, mid: 4, front: 1, storm: 1 };
    else if (paletteClass === "rain") counts = { far: 5, mid: scene === "drizzle" ? 3 : 2, front: 0, storm: scene === "drizzle" ? 1 : 2 + (intensity > 0.62 ? 1 : 0) };
    else if (paletteClass === "storm") counts = { far: 6, mid: 3, front: 0, storm: 5 };
    else counts = { far: 5, mid: 4, front: 1, storm: 1 + (intensity > 0.62 ? 1 : 0) };
    for (const pool of this.cloudPools) {
      const count = counts[pool.pool] ?? 0;
      pool.entries.forEach((entry, index) => {
        entry.el.classList.toggle("cloud-hidden", index >= count);
      });
    }
  }

  syncParticles(snapshot) {
    if (!this.rainDrops.length) return;
    const scene = snapshot.scene;
    const wet = this.isRainLike(snapshot);
    const fairDry = !wet && scene !== "snow" && scene !== "fog";
    const rainFactor = scene === "drizzle" ? 0.34 : scene === "rain" ? 0.52 + 0.48 * this.intensity : scene === "storm" ? 0.98 : scene === "sleet" ? 0.34 : 0;
    this.setActiveCount(this.rainDrops, this.rainMax * rainFactor, (drop) => this.respawnRain(drop, true));
    const snowFactor = scene === "snow" ? 0.42 + 0.58 * this.intensity : scene === "sleet" ? 0.36 : 0;
    this.setActiveCount(this.snowFlakes, this.snowMax * snowFactor, (flake) => this.respawnSnow(flake, true));
    const city = this.mode === "city";
    const driftAllowed = fairDry && this.windSpeed < 58;
    const allowPetals = !city || Boolean(this.cityScene.petals);
    const allowLeaves = !city || this.cityScene.leaves !== false;
    const petalCount = allowPetals && snapshot.season === "spring" && driftAllowed ? this.petalMax * clamp(0.38 + this.windSpeed / 46 + (this.windSpeed > 22 ? 0.3 : 0), 0.35, 1) : 0;
    this.setActiveCount(this.petals, petalCount, (petal) => this.respawnPetal(petal, true));
    const leafCount = allowLeaves && snapshot.season === "autumn" && driftAllowed ? this.leafMax * clamp(0.55 + this.windSpeed / 50, 0.5, 1) : 0;
    this.setActiveCount(this.leaves, leafCount, (leaf) => this.respawnLeaf(leaf, true));
    const fireflySeason = snapshot.season === "summer" || snapshot.season === "spring" || snapshot.season === "autumn";
    const fireflyCount = !city && fireflySeason && this.nightFactor > 0.62 && fairDry && this.windSpeed < 34 ? this.fireflyMax * (snapshot.season === "summer" ? 1 : snapshot.season === "spring" ? 0.75 : 0.45) : 0;
    this.setActiveCount(this.fireflies, fireflyCount, (firefly) => this.respawnFirefly(firefly));
    const streakCount = this.streakMax * clamp((this.windSpeed - 20) / 32, 0, 1) * (scene === "storm" ? 1 : 0.85);
    this.setActiveCount(this.streaks, streakCount, (streak) => this.respawnStreak(streak));
    const butterflies = !city && fairDry && this.nightFactor < 0.45 && (snapshot.season === "spring" || snapshot.season === "summer") && this.windSpeed < 38 && snapshot.temperature > 7;
    if (this.refs.butterflies) {
      const butterflyFlag = String(butterflies);
      if (this.refs.butterflies.dataset.visible !== butterflyFlag) {
        this.refs.butterflies.dataset.visible = butterflyFlag;
        this.refs.butterflies.style.display = butterflies ? "" : "none";
      }
    }
    const birds = fairDry && this.nightFactor < 0.5 && (scene === "clear" || scene === "partly" || (scene === "cloudy" && snapshot.cloudCover < 82));
    this.birdTargetOpacity = birds ? 0.82 : 0;
  }

  update(weather, city) {
    this.weather = weather;
    this.city = city;
    const newCityId = `${Number(city.latitude).toFixed(3)},${Number(city.longitude).toFixed(3)}`;
    const sceneChanged = this.setScene(findCityScene(city));
    const reset = sceneChanged || this.cityId !== newCityId || !this.palette;
    this.cityId = newCityId;
    const snapshot = this.refreshSnapshot();
    this.snapshotClock = 0;
    if (reset || !this.active) {
      this.palette = { ...snapshot.palette };
      this.terrain = { ...snapshot.terrain };
      this.lighting = { ...snapshot.lighting };
      this.windSpeed = snapshot.windSpeed;
      this.windDirection = snapshot.windDirection;
      this.intensity = snapshot.intensity;
      this.cloudCover = snapshot.cloudCover;
      this.nightFactor = snapshot.nightFactor;
      this.fogAmount = this.fogTarget(snapshot);
      this.wetness = this.isRainLike(snapshot) ? 0.6 : 0;
      if (reset) this.snowAccum = snapshot.season === "winter" && (this.mode !== "city" || this.cityScene.snowSeason) ? 0.34 : 0;
    }
    this.svg.dataset.season = snapshot.season;
    this.configureClouds(snapshot);
    this.applyColors();
    this.applyWindDynamics(snapshot);
    this.applySkyGeometry(snapshot);
    this.applyAtmosphere();
    this.syncParticles(snapshot);
    this.updateSnowLayer();
  }

  setScene(scene) {
    const key = scene ? scene.id : "nature";
    if (key === this.sceneKey) {
      this.cityScene = scene;
      return false;
    }
    this.sceneKey = key;
    this.cityScene = scene;
    this.snapshot = null;
    this.build();
    return true;
  }

  refreshSnapshot() {
    const snapshot = buildSceneSnapshot(this.weather, new Date());
    this.applyBiome(snapshot);
    this.snapshot = snapshot;
    return snapshot;
  }

  applyBiome(snapshot) {
    if (this.mode !== "city" || !this.cityScene) return;
    const biome = BIOMES[this.cityScene.biome];
    if (!biome) return;
    const source = biome.base || biome[snapshot.season];
    if (!source) return;
    const lighting = snapshot.lighting;
    const merged = { ...snapshot.terrain };
    for (const key of Object.keys(source)) merged[key] = tintHex(source[key], lighting.tint, lighting.mix, lighting.dim, lighting.desat);
    snapshot.terrain = merged;
  }

  start() {
    if (this.active) return;
    this.active = true;
    this.lastTime = performance.now();
    window.addEventListener("pointermove", this.pointerMoveHandler, { passive: true });
    document.addEventListener("pointerleave", this.pointerLeaveHandler);
    if (document.hidden) return;
    this.rafId = requestAnimationFrame((time) => this.loop(time));
  }

  stop() {
    this.active = false;
    if (this.rafId) cancelAnimationFrame(this.rafId);
    this.rafId = null;
    window.removeEventListener("pointermove", this.pointerMoveHandler);
    document.removeEventListener("pointerleave", this.pointerLeaveHandler);
    this.clearTransientEffects();
  }

  clearTransientEffects() {
    this.lightning = null;
    if (this.refs.flash) this.refs.flash.setAttribute("opacity", "0");
    if (this.refs.bolt) this.refs.bolt.setAttribute("opacity", "0");
  }

  handleVisibility() {
    if (!this.active) return;
    if (document.hidden) {
      this.hidden = true;
      if (this.rafId) cancelAnimationFrame(this.rafId);
      this.rafId = null;
    } else if (!this.rafId) {
      this.hidden = false;
      this.lastTime = performance.now();
      this.rafId = requestAnimationFrame((time) => this.loop(time));
    }
  }

  handlePointerMove(event) {
    if (!this.active || this.reducedMotion || event.pointerType === "touch") return;
    this.parallax.targetX = (event.clientX / window.innerWidth - 0.5) * 2;
    this.parallax.targetY = (event.clientY / window.innerHeight - 0.5) * 2;
  }

  loop(time) {
    if (!this.active || this.hidden) return;
    this.rafId = requestAnimationFrame((nextTime) => this.loop(nextTime));
    const delta = clamp((time - this.lastTime) / 1000, 0.001, 0.05);
    this.lastTime = time;
    this.tick(delta, time);
  }

  tick(delta, time) {
    if (!this.weather) return;
    this.snapshotClock += delta;
    if (!this.snapshot || this.snapshotClock >= 1) {
      this.refreshSnapshot();
      this.snapshotClock = 0;
    }
    const snapshot = this.snapshot;
    const easing = 1 - Math.exp(-delta * 1.8);
    this.lerpColors(snapshot, easing);
    this.windSpeed = lerp(this.windSpeed, snapshot.windSpeed, easing);
    const directionDelta = ((snapshot.windDirection - this.windDirection + 540) % 360) - 180;
    this.windDirection = (this.windDirection + directionDelta * easing + 360) % 360;
    this.intensity = lerp(this.intensity, snapshot.intensity, easing);
    this.cloudCover = lerp(this.cloudCover, snapshot.cloudCover, easing);
    this.nightFactor = lerp(this.nightFactor, snapshot.nightFactor, easing);
    this.fogAmount = lerp(this.fogAmount, this.fogTarget(snapshot), easing);
    const wetTarget = this.isRainLike(snapshot) ? 0.55 + this.intensity * 0.35 : 0;
    this.wetness = lerp(this.wetness, wetTarget, easing);
    if (this.svg.dataset.season !== snapshot.season) this.svg.dataset.season = snapshot.season;

    const snowing = snapshot.scene === "snow" || snapshot.scene === "sleet";
    if (snowing) this.snowAccum = Math.min(1, this.snowAccum + delta * (0.016 + this.intensity * 0.03));
    else if (this.wetness > 0.45 || snapshot.temperature > 2.5) this.snowAccum = Math.max(0, this.snowAccum - delta * 0.012);

    this.colorClock += delta;
    if (this.colorClock >= 0.07) {
      this.colorClock = 0;
      this.applyColors();
    }
    this.windClock += delta;
    if (this.windClock >= 0.16) {
      this.windClock = 0;
      this.applyWindDynamics(snapshot);
    }
    this.visibilityClock += delta;
    if (this.visibilityClock >= 0.5) {
      this.visibilityClock = 0;
      this.syncParticles(snapshot);
    }
    this.applySkyGeometry(snapshot);
    this.applyAtmosphere();
    this.updateSnowLayer();

    const hideLayers = this.reducedMotion;
    if (this.layersHidden !== hideLayers) {
      this.layersHidden = hideLayers;
      const keys = ["rain", "snow", "petals", "leaves", "fireflies", "windStreaks"];
      for (const key of keys) this.refs[key].style.display = hideLayers ? "none" : "";
    }
    if (hideLayers) {
      if (this.lightning) this.clearTransientEffects();
      this.parallax.x = 0;
      this.parallax.y = 0;
      this.parallax.targetX = 0;
      this.parallax.targetY = 0;
      this.applyParallax();
      return;
    }
    this.updateParallax(delta);
    this.updateParticles(delta, time);
    this.updateRipples(delta, snapshot);
    this.updateLightning(delta, snapshot);
  }

  lerpColors(snapshot, amount) {
    for (const key of Object.keys(snapshot.palette)) {
      this.palette[key] = mixHex(this.palette[key], snapshot.palette[key], amount);
    }
    for (const key of Object.keys(snapshot.terrain)) {
      this.terrain[key] = mixHex(this.terrain[key], snapshot.terrain[key], amount);
    }
    this.lighting.tint = mixHex(this.lighting.tint, snapshot.lighting.tint, amount);
    this.lighting.mix = lerp(this.lighting.mix, snapshot.lighting.mix, amount);
    this.lighting.dim = lerp(this.lighting.dim, snapshot.lighting.dim, amount);
    this.lighting.desat = lerp(this.lighting.desat, snapshot.lighting.desat, amount);
    this.lighting.fog = lerp(this.lighting.fog, snapshot.lighting.fog, amount);
    this.lighting.cloud = lerp(this.lighting.cloud, snapshot.lighting.cloud, amount);
  }

  applyColors() {
    if (!this.palette || !this.terrain || !this.lighting) return;
    const p = this.palette;
    const t = this.terrain;
    const l = this.lighting;
    const style = this.svg.style;
    const set = (name, value) => style.setProperty(name, value);

    set("--sky-top", p.top);
    set("--sky-mid", p.mid);
    set("--sky-bottom", p.bottom);
    set("--glow-color", p.glow);
    set("--sun-color", p.sun);
    set("--horizon-glow", p.horizon);
    set("--haze-color", p.haze);
    set("--fog-color", mixHex(p.haze, p.bottom, 0.35));
    set("--cloud-1", p.cloudLight);
    set("--cloud-2", mixHex(p.cloudLight, p.cloudDark, 0.52));
    set("--cloud-3", p.cloudDark);
    set("--cloud-4", mixHex(p.cloudDark, "#0a101d", 0.42));
    set("--star-color", mixHex("#ffffff", p.sun, 0.25));
    set("--moon-crater", mixHex(p.sun, "#6f7fa8", 0.35));

    set("--stream-far-1", t.far1);
    set("--stream-far-2", t.far2);
    set("--stream-mid-1", t.mid1);
    set("--stream-mid-2", t.mid2);
    set("--hill-far-1", t.hillFar1);
    set("--hill-far-2", t.hillFar2);
    set("--hill-1", t.hill1);
    set("--hill-2", t.hill2);
    set("--ground-1", t.ground1);
    set("--ground-2", t.ground2);
    set("--ground-deep", mixHex(t.ground2, t.trunkDark, 0.42));
    set("--contour", mixHex(t.ground2, t.trunkDark, 0.24));
    set("--foliage-1", t.foliage1);
    set("--foliage-2", t.foliage2);
    set("--foliage-3", t.foliage3);
    set("--foliage-light", t.foliageLight);
    set("--trunk", t.trunk);
    set("--trunk-dark", t.trunkDark);
    set("--grass-1", t.grass1);
    set("--grass-2", t.grass2);
    set("--grass-3", t.foliageLight);
    set("--blossom", t.blossom);
    set("--blossom-2", t.blossom2);
    set("--flower-1", t.flower1);
    set("--flower-2", t.flower2);
    set("--flower-3", t.flower3);
    set("--flower-center", "#ffd66b");
    set("--autumn-1", t.autumn1);
    set("--autumn-2", t.autumn2);
    set("--autumn-3", t.autumn3);
    set("--path", t.path);
    set("--water-1", t.water1);
    set("--water-2", t.water2);
    set("--water-shine", mixHex(p.sun, "#ffffff", 0.34));
    set("--water-edge", mixHex(t.water1, "#ffffff", 0.38));
    set("--silhouette-far", mixHex(t.hillFar2, p.haze, 0.3));
    set("--reed", t.grass2);
    set("--reed-head", mixHex(t.grass2, t.trunkDark, 0.42));
    set("--rock", mixHex(t.mid1, t.trunk, 0.42));
    set("--rain-color", mixHex(p.cloudLight, "#ffffff", 0.32));
    set("--ripple-color", mixHex(p.cloudLight, "#ffffff", 0.42));
    set("--wind-streak", mixHex(p.cloudLight, "#ffffff", 0.46));
    set("--smoke-color", mixHex(p.cloudLight, "#ffffff", 0.26));
    set("--bird-color", mixHex(p.top, "#13233e", 0.32));

    const snow = tintHex("#f8fbff", l.tint, l.mix * 0.62, 0.78 + 0.22 * l.dim, 0.05);
    set("--snow", snow);
    set("--snow-shade", mixHex(snow, l.tint, 0.26));

    set("--cabin-wall", tintHex("#b6906c", l.tint, l.mix, l.dim, l.desat));
    set("--cabin-shade", tintHex("#7f5f49", l.tint, l.mix, l.dim, l.desat));
    set("--cabin-roof-1", tintHex("#95604d", l.tint, l.mix, l.dim, l.desat));
    set("--cabin-roof-2", tintHex("#603e3a", l.tint, l.mix, l.dim, l.desat));
    set("--cabin-roof-edge", tintHex("#d7b48f", l.tint, l.mix, l.dim, l.desat));
    set("--cabin-door", tintHex("#5b3f31", l.tint, l.mix, l.dim, l.desat));
    set("--windmill-wall", tintHex("#c9b195", l.tint, l.mix, l.dim, l.desat * 0.5));
    set("--windmill-roof", tintHex("#7b5648", l.tint, l.mix, l.dim, l.desat));
    set("--windmill-blade", tintHex("#e0ccb0", l.tint, l.mix, l.dim, l.desat * 0.5));
    const warm = clamp(0.2 + this.nightFactor * 0.9, 0, 1);
    set("--window-glow", mixHex("#a3c7e6", "#ffd27a", warm));
    set("--cabin-halo-opacity", (0.07 + this.nightFactor * 0.82).toFixed(2));
    const lights = clamp((this.nightFactor - 0.14) * 1.7, 0, 1);
    set("--lights-on", lights.toFixed(3));
    set("--win-glass", mixHex(tintHex("#86a4c2", l.tint, l.mix * 0.7, l.dim, l.desat), p.top, 0.2));
    if (this.mode === "city" && this.cityScene) {
      const basePalette = this.cityScene.palette;
      for (const key of Object.keys(basePalette)) {
        let color = tintHex(basePalette[key], l.tint, l.mix, l.dim, l.desat);
        if (key.startsWith("far")) color = mixHex(color, p.haze, 0.2 + this.fogAmount * 0.25);
        set(`--c-${key}`, color);
      }
    }
  }

  applySkyGeometry(snapshot) {
    const sky = snapshot.sky;
    const scene = snapshot.scene;
    const cloud = clamp(this.cloudCover / 100, 0, 1);
    let clarity = 0.85;
    if (scene === "clear") clarity = 0.98;
    else if (scene === "partly") clarity = 0.88;
    else if (scene === "cloudy") clarity = 0.42;
    else if (scene === "fog") clarity = 0.22;
    else if (scene === "drizzle") clarity = 0.3;
    else if (scene === "rain") clarity = 0.18;
    else if (scene === "storm") clarity = 0.06;
    else if (scene === "snow" || scene === "sleet") clarity = 0.24;

    const sunOpacity = clamp(sky.daylight * 1.3, 0, 1) * clarity;
    const sunX = 150 + sky.sunProgress * 1300;
    const sunY = 516 - Math.sin(Math.PI * sky.sunProgress) * 360 - 12;
    this.refs.sun.setAttribute("transform", `translate(${sunX.toFixed(1)} ${sunY.toFixed(1)})`);
    this.refs.sun.style.opacity = sunOpacity.toFixed(3);

    const moonOpacity = clamp((1 - sky.daylight) * 1.15, 0, 1) * clamp(clarity + 0.14, 0, 0.94);
    const moonX = 720 + sky.moonProgress * 520;
    const moonY = 450 - Math.sin(Math.PI * sky.moonProgress) * 280;
    this.refs.moon.setAttribute("transform", `translate(${moonX.toFixed(1)} ${moonY.toFixed(1)})`);
    this.refs.moon.style.opacity = moonOpacity.toFixed(3);

    const starOpacity = clamp(sky.nightFactor * Math.pow(clamp(1 - cloud, 0, 1), 2) * (scene === "fog" ? 0.3 : 1) * (["drizzle", "rain", "storm", "snow", "sleet"].includes(scene) ? 0.35 : 1), 0, 1);
    this.refs.stars.style.opacity = starOpacity.toFixed(3);

    const horizonOpacity = clamp(0.14 + (sky.weights.dawn + sky.weights.dusk) * 0.72 + sky.weights.day * 0.22, 0, 1) * clamp(1 - cloud * 0.5, 0, 1);
    this.refs.horizonGlow.style.opacity = horizonOpacity.toFixed(3);

    const showShooting = sky.nightFactor > 0.72 && (scene === "clear" || scene === "partly") && cloud < 0.32;
    const shootingDisplay = showShooting ? "" : "none";
    if (this.refs.shootingStar.style.display !== shootingDisplay) this.refs.shootingStar.style.display = shootingDisplay;

    const celestialX = sunOpacity >= moonOpacity ? sunX : moonX;
    const celestialOpacity = Math.max(sunOpacity, moonOpacity);
    if (this.refs.lakeReflection) {
      const range = this.mode === "city" ? (this.cityScene.reflectionX || [760, 1080]) : [1110, 1420];
      const lakeX = clamp(celestialX, range[0], range[1]);
      this.refs.lakeReflection.setAttribute("transform", `translate(${lakeX.toFixed(1)} 0)`);
      this.refs.lakeReflection.style.opacity = (celestialOpacity * 0.62 + 0.03).toFixed(3);
    }
    if (this.refs.lakeShimmers) this.refs.lakeShimmers.style.opacity = clamp(0.42 + (1 - cloud) * 0.5, 0.25, 0.95).toFixed(2);

    const moonDays = Date.now() / 86400000;
    const phase = ((((moonDays - 10957.26) / 29.530588853) % 1) + 1) % 1;
    const illumination = (1 - Math.cos(phase * Math.PI * 2)) / 2;
    const shadowCx = (phase < 0.5 ? 1 : -1) * 88 * illumination;
    this.refs.moonShadow.setAttribute("cx", shadowCx.toFixed(1));
  }

  applyAtmosphere() {
    if (this.refs.fogFar) this.refs.fogFar.style.opacity = (this.fogAmount * 0.86).toFixed(3);
    if (this.refs.fogNear) this.refs.fogNear.style.opacity = (this.fogAmount * 0.5).toFixed(3);
    if (this.refs.hazeFar) this.refs.hazeFar.style.opacity = (0.22 + this.fogAmount * 0.55).toFixed(3);
    if (this.refs.puddles) this.refs.puddles.style.opacity = (this.wetness * 0.72).toFixed(2);
    if (this.refs.birds) this.refs.birds.style.opacity = (this.birdTargetOpacity ?? 0).toFixed(2);
  }

  setDropVector(drop) {
    const vertical = 780 + (this.intensity || 0) * 260;
    const horizontal = (this.rainDrift || 0) * drop.factor * 1.05;
    const total = Math.hypot(horizontal, vertical) || 1;
    drop.el.setAttribute("x2", ((drop.len * horizontal) / total).toFixed(1));
    drop.el.setAttribute("y2", ((drop.len * vertical) / total).toFixed(1));
  }

  applyWindDynamics(snapshot) {
    const wind = this.windSpeed;
    const scene = snapshot.scene;
    const toward = ((this.windDirection + 180) * Math.PI) / 180;
    const rawX = Math.sin(toward);
    this.windX = rawX >= 0 ? Math.max(0.18, rawX) : Math.min(-0.18, rawX);
    const windNorm = clamp(wind / 55, 0, 1.35);
    const amplitude = (0.75 + windNorm * 3.3) * (this.windX >= 0 ? 1 : -1);
    const style = this.svg.style;
    style.setProperty("--sway-amp", `${amplitude.toFixed(2)}deg`);
    style.setProperty("--sway-neg", `${(amplitude * -0.38).toFixed(2)}deg`);
    style.setProperty("--sway-duration", `${clamp(6.5 - wind * 0.07, 2.5, 6.5).toFixed(2)}s`);
    const millDuration = clamp(15 - wind * 0.4 - (scene === "storm" ? 1.6 : 0), 1.5, 15);
    style.setProperty("--windmill-duration", `${millDuration.toFixed(2)}s`);
    this.rainDrift = this.windX * (wind * 2.3 + 14);
    for (const drop of this.rainDrops) {
      if (drop.active) this.setDropVector(drop);
    }
    const factor = clamp(0.72 + wind / 30 + (scene === "storm" ? 0.35 : 0), 0.82, 2.7);
    if (Math.abs(factor - this.lastCloudFactor) > 0.035) {
      this.lastCloudFactor = factor;
      for (const pool of this.cloudPools) {
        for (const entry of pool.entries) {
          entry.el.style.animationDuration = `${(entry.baseDur / factor).toFixed(1)}s`;
        }
      }
    }
  }

  updateSnowLayer() {
    if (!this.snapshot) return;
    const season = this.snapshot.season;
    const scene = this.snapshot.scene;
    const snowing = scene === "snow" || scene === "sleet";
    const apply = (key, element, value) => {
      if (!element) return;
      const rounded = value.toFixed(2);
      if (this.cachedStatic[key] !== rounded) {
        this.cachedStatic[key] = rounded;
        element.style.opacity = rounded;
      }
    };
    const applyAll = (key, elements, value) => {
      if (!elements || !elements.length) return;
      const rounded = value.toFixed(2);
      if (this.cachedStatic[key] === rounded) return;
      this.cachedStatic[key] = rounded;
      for (const element of elements) element.style.opacity = rounded;
    };
    if (this.mode === "city") {
      const snowy = Boolean(this.cityScene.snowSeason) && season === "winter";
      const roofSnow = clamp((snowy ? 0.92 : 0) + (snowing ? 0.3 : 0) + this.snowAccum * 0.08, 0, 1);
      const peakSnow = clamp((this.cityScene.snowyPeaks ? 0.8 : 0) + (snowing ? 0.2 : 0) + (snowy ? 0.1 : 0), 0, 0.97);
      apply("citySnow", this.refs.citySnow, roofSnow);
      apply("citySnowFar", this.refs.citySnowFar, peakSnow);
      applyAll("foregroundSnow", this.refs.foregroundSnowAccums, snowy || snowing ? clamp((snowy ? 0.5 : 0) + this.snowAccum * 0.5, 0, 1) : 0);
      return;
    }
    const staticBase = season === "winter" ? 0.94 : season === "spring" ? 0.12 : season === "autumn" ? 0.06 : 0;
    const cabinSnow = clamp(staticBase + (snowing ? 0.3 : 0) + this.fogAmount * 0.04, 0, 1);
    const mountainSnow = clamp((season === "winter" ? 0.92 : season === "spring" ? 0.3 : season === "autumn" ? 0.14 : 0.04) + (snowing ? 0.45 : 0) + this.snowAccum * 0.08, 0, 0.97);
    apply("cabinSnow", this.refs.cabinStaticSnow, cabinSnow);
    apply("millSnow", this.refs.windmillSnow, cabinSnow);
    apply("snowFar", this.refs.snowFar, mountainSnow);
    apply("snowMid", this.refs.snowMid, Math.min(0.98, mountainSnow + 0.06));
    applyAll("foregroundSnow", this.refs.foregroundSnowAccums, this.snowAccum);
  }

  updateParallax(delta) {
    const easing = 1 - Math.exp(-delta * 4.5);
    this.parallax.x = lerp(this.parallax.x, this.parallax.targetX, easing);
    this.parallax.y = lerp(this.parallax.y, this.parallax.targetY, easing);
    this.applyParallax();
  }

  applyParallax() {
    for (const [plane, depth] of this.planes) {
      plane.style.transform = `translate(${(-this.parallax.x * depth).toFixed(2)}px, ${(-this.parallax.y * depth * 0.42).toFixed(2)}px)`;
    }
  }

  updateParticles(delta, time) {
    const seconds = time / 1000;
    const rainSpeed = 780 + this.intensity * 260;
    const rainDrift = this.rainDrift || 0;
    for (const drop of this.rainDrops) {
      if (!drop.active) continue;
      drop.x += rainDrift * drop.factor * 1.05 * delta;
      drop.y += rainSpeed * drop.factor * delta;
      if (drop.y > 930 + drop.len || drop.x < -360 || drop.x > 1960) this.respawnRain(drop, false);
      drop.el.setAttribute("transform", `translate(${drop.x.toFixed(1)} ${drop.y.toFixed(1)})`);
    }

    const snowWind = (this.windX || 0) * (this.windSpeed * 2.2 + 5);
    for (const flake of this.snowFlakes) {
      if (!flake.active) continue;
      const fall = 34 + flake.factor * 46;
      flake.x += (snowWind * 0.85 * flake.factor + Math.sin(seconds * flake.freq + flake.phase) * flake.sway * 1.8) * delta;
      flake.y += fall * delta;
      if (flake.y > 920 || flake.x < -90 || flake.x > 1690) this.respawnSnow(flake, false);
      flake.el.setAttribute("transform", `translate(${flake.x.toFixed(1)} ${flake.y.toFixed(1)})`);
    }

    const driftWind = (this.windX || 0) * (this.windSpeed * 2.4 + 20);
    for (const petal of this.petals) {
      if (!petal.active) continue;
      petal.x += (driftWind * petal.vxFactor + Math.sin(seconds * petal.freq + petal.phase) * petal.sway * 1.6) * delta;
      petal.y += petal.vy * (0.82 + 0.24 * Math.cos(seconds * petal.freq * 1.3 + petal.phase)) * delta;
      petal.rot += petal.rotSpeed * delta;
      if (petal.y > 930 || petal.x < -120 || petal.x > 1720) this.respawnPetal(petal, false);
      petal.el.setAttribute("transform", `translate(${petal.x.toFixed(1)} ${petal.y.toFixed(1)}) rotate(${petal.rot.toFixed(0)})`);
    }
    for (const leaf of this.leaves) {
      if (!leaf.active) continue;
      leaf.x += (driftWind * leaf.vxFactor + Math.sin(seconds * leaf.freq + leaf.phase) * leaf.sway * 1.6) * delta;
      leaf.y += leaf.vy * (0.82 + 0.24 * Math.cos(seconds * leaf.freq * 1.3 + leaf.phase)) * delta;
      leaf.rot += leaf.rotSpeed * delta;
      if (leaf.y > 930 || leaf.x < -120 || leaf.x > 1720) this.respawnLeaf(leaf, false);
      leaf.el.setAttribute("transform", `translate(${leaf.x.toFixed(1)} ${leaf.y.toFixed(1)}) rotate(${leaf.rot.toFixed(0)})`);
    }

    for (const firefly of this.fireflies) {
      if (!firefly.active) continue;
      firefly.x = firefly.baseX + Math.sin(seconds * firefly.speed * 0.32 + firefly.phase) * firefly.drift;
      firefly.y = firefly.baseY + Math.cos(seconds * firefly.speed * 0.27 + firefly.phase * 1.4) * firefly.drift * 0.45;
      const glow = 0.2 + 0.8 * Math.pow(Math.max(0, Math.sin(seconds * firefly.speed + firefly.phase)), 2);
      firefly.el.setAttribute("transform", `translate(${firefly.x.toFixed(1)} ${firefly.y.toFixed(1)})`);
      firefly.el.style.opacity = glow.toFixed(2);
    }

    const direction = this.windX >= 0 ? 1 : -1;
    const streakSpeed = 420 + this.windSpeed * 10;
    const streakOpacity = (0.22 + 0.18 * clamp((this.windSpeed - 20) / 30, 0, 1)).toFixed(2);
    for (const streak of this.streaks) {
      if (!streak.active) continue;
      streak.x += direction * streakSpeed * streak.factor * delta;
      streak.y += Math.sin(seconds * 1.6 + streak.phase) * 16 * delta;
      if ((direction > 0 && streak.x > 1700) || (direction < 0 && streak.x < -160)) this.respawnStreak(streak);
      streak.el.setAttribute("transform", `translate(${streak.x.toFixed(1)} ${streak.y.toFixed(1)}) scale(${direction} 1)`);
      streak.el.style.opacity = streakOpacity;
    }
  }

  spawnRipple() {
    let ripple = null;
    for (let offset = 0; offset < this.ripples.length; offset += 1) {
      const index = (this.rippleCursor + offset) % this.ripples.length;
      if (!this.ripples[index].active) {
        ripple = this.ripples[index];
        this.rippleCursor = (index + 1) % this.ripples.length;
        break;
      }
    }
    if (!ripple) return;
    if (this.mode === "city") {
      const zones = this.cityScene.ripples || [];
      if (!zones.length) return;
      const zone = zones[Math.floor(Math.random() * zones.length)];
      ripple.x = zone.x + (Math.random() * 2 - 1) * zone.rx;
      ripple.y = zone.y + (Math.random() * 2 - 1) * zone.ry;
      ripple.maxR = (zone.maxR || 26) * (0.55 + Math.random() * 0.6);
      ripple.flat = zone.flat ?? 0.34;
    } else {
      const lake = Math.random() < 0.7;
      ripple.lake = lake;
      ripple.flat = lake ? 0.34 : 0.4;
      if (lake) {
        ripple.x = 1132 + Math.random() * 268;
        ripple.y = 714 + Math.random() * 54;
        ripple.maxR = 20 + Math.random() * 24;
      } else {
        const puddleSpots = [[356, 846, 42], [638, 862, 50], [924, 836, 32], [474, 790, 26]];
        const puddle = puddleSpots[Math.floor(Math.random() * puddleSpots.length)];
        ripple.x = puddle[0] + (Math.random() * 2 - 1) * puddle[2] * 0.7;
        ripple.y = puddle[1] + (Math.random() * 2 - 1) * 4;
        ripple.maxR = 9 + Math.random() * 11;
      }
    }
    ripple.age = 0;
    ripple.duration = 0.85 + Math.random() * 0.6;
    ripple.active = true;
    ripple.el.setAttribute("cx", ripple.x.toFixed(1));
    ripple.el.setAttribute("cy", ripple.y.toFixed(1));
    ripple.el.setAttribute("rx", "3");
    ripple.el.setAttribute("ry", "1.2");
    ripple.el.setAttribute("opacity", "0.6");
    ripple.el.style.display = "";
  }

  updateRipples(delta, snapshot) {
    const scene = snapshot.scene;
    let rate = 0;
    if (scene === "storm") rate = 6.2;
    else if (scene === "rain") rate = 3.4 + this.intensity * 3.4;
    else if (scene === "drizzle") rate = 1.5;
    else if (scene === "sleet") rate = 1.3;
    if (rate > 0) {
      this.rippleAccumulator += delta * rate;
      let guard = 0;
      while (this.rippleAccumulator >= 1 && guard < 3) {
        this.rippleAccumulator -= 1;
        guard += 1;
        this.spawnRipple();
      }
    } else {
      this.rippleAccumulator = 0;
    }
    for (const ripple of this.ripples) {
      if (!ripple.active) continue;
      ripple.age += delta;
      const progress = ripple.age / ripple.duration;
      if (progress >= 1) {
        ripple.active = false;
        ripple.el.style.display = "none";
        continue;
      }
      const eased = 1 - Math.pow(1 - progress, 2.2);
      const radius = 3 + eased * ripple.maxR;
      ripple.el.setAttribute("rx", radius.toFixed(1));
      ripple.el.setAttribute("ry", (radius * (ripple.flat ?? 0.36)).toFixed(1));
      ripple.el.setAttribute("opacity", ((1 - progress) * 0.62).toFixed(2));
    }
  }

  updateLightning(delta, snapshot) {
    const storming = snapshot.scene === "storm" && this.intensity > 0.45;
    if (!storming) {
      if (this.wasStorming) this.wasStorming = false;
      if (!this.lightning) this.lightningTimer = clamp(this.lightningTimer, 2.4, 4.6);
    }
    if (storming && !this.wasStorming) {
      this.wasStorming = true;
      this.lightningTimer = 1.8 + Math.random() * 2.2;
    }
    if (this.lightning) {
      this.lightning.age += delta;
      const age = this.lightning.age;
      if (age > 0.75) {
        this.clearTransientEffects();
      } else {
        let flash = 0;
        const pulses = [[0, 0.07, 0.65], [0.12, 0.05, 0.36], [0.22, 0.2, 0.86]];
        for (const [start, duration, strength] of pulses) {
          if (age >= start && age <= start + duration) {
            flash = Math.max(flash, strength * Math.sin((Math.PI * (age - start)) / duration));
          }
        }
        this.refs.flash.setAttribute("opacity", (flash * 0.32).toFixed(3));
        const boltAmount = age >= 0.22 && age <= 0.43 ? Math.sin((Math.PI * (age - 0.22)) / 0.21) : 0;
        this.refs.bolt.setAttribute("opacity", (boltAmount * 0.95).toFixed(3));
      }
    }
    if (storming && !this.lightning) {
      this.lightningTimer -= delta;
      if (this.lightningTimer <= 0) {
        this.lightningTimer = 3.4 + Math.random() * 5.6;
        this.lightning = { age: 0 };
        const x = 360 + Math.random() * 860;
        const y = 46 + Math.random() * 48;
        const scale = 0.78 + Math.random() * 0.36;
        this.refs.bolt.setAttribute("transform", `translate(${x.toFixed(0)} ${y.toFixed(0)}) scale(${scale.toFixed(2)})`);
      }
    }
  }
}
