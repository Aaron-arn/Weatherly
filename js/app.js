import {
  fetchWeather,
  searchCities,
  getLocalClock,
  parseLocalMinutes,
  buildSceneSnapshot,
  SEASON_LABELS,
  windDirectionLabel,
  uvLevel,
  pressureTrend,
  humidityLabel,
  formatDayLabel,
  formatShortDay,
  formatLocalTime,
  getHourLabel
} from "./weather.js";
import {
  loadPreferences,
  savePreferences,
  loadFavorites,
  saveFavorites,
  loadLastCity,
  saveLastCity,
  cityKey
} from "./storage.js";
import { getCurrentPosition } from "./geolocation.js";
import { LandscapeEngine } from "./landscape.js";
import { Soundscape } from "./audio.js";
import { ImmersiveController } from "./immersive.js";

const DEFAULT_CITY = {
  id: "paris",
  name: "Paris",
  admin1: "Île-de-France",
  country: "France",
  countryCode: "FR",
  latitude: 48.8566,
  longitude: 2.3522,
  timezone: "Europe/Paris"
};

const ACCENTS = {
  clear: { night: ["#4d6fd4", "#8faeff", "#c7d8ff"], dawn: ["#c57aa8", "#ffb38a", "#ffe0b8"], day: ["#3f8fe8", "#8fd0ff", "#fff1c2"], dusk: ["#c96f8e", "#ffa978", "#ffd0a0"] },
  partly: { night: ["#4a68b8", "#89a8e8", "#c7d8ff"], dawn: ["#b8769f", "#f0aa8c", "#ffe0c2"], day: ["#4a86c9", "#8cc0e8", "#f4efd8"], dusk: ["#bb6f8f", "#e89d7c", "#ffd0a8"] },
  cloudy: { night: ["#586b94", "#91a5c4", "#d3def0"], dawn: ["#9a809a", "#d4a99c", "#ecd5c6"], day: ["#6887a6", "#a3bfd6", "#e8eff4"], dusk: ["#8c7094", "#c89b96", "#ead0c5"] },
  rain: { night: ["#4a6390", "#84a3c9", "#cfdef2"], dawn: ["#6f7b9e", "#a6a6b5", "#d8cfd0"], day: ["#54789f", "#8fb1cf", "#dbe8f3"], dusk: ["#656b95", "#a59ab6", "#d6c6d0"] },
  storm: { night: ["#5757a8", "#8b88d8", "#cdc9ff"], dawn: ["#6f659a", "#9a8bb8", "#d7c7dd"], day: ["#5c5b9e", "#908fd0", "#d7d5f5"], dusk: ["#5e4f8f", "#9a82b6", "#dcc4db"] },
  snow: { night: ["#5b7db8", "#9cc0ee", "#e2efff"], dawn: ["#9c8fb8", "#d9b9c0", "#ffe3d6"], day: ["#6d9cc9", "#b4d7ef", "#f5fbff"], dusk: ["#7a7ba8", "#c7a7bb", "#f3d6d0"] }
};

const dom = {
  app: document.getElementById("app"),
  dashboard: document.getElementById("dashboard"),
  dashboardContent: document.getElementById("dashboard-content"),
  dashboardLoading: document.getElementById("dashboard-loading"),
  searchWrap: document.getElementById("search-wrap"),
  searchInput: document.getElementById("city-search"),
  searchResults: document.getElementById("search-results"),
  searchSpinner: document.getElementById("search-spinner"),
  searchClear: document.getElementById("search-clear"),
  geoBtn: document.getElementById("geo-btn"),
  unitBtn: document.getElementById("unit-btn"),
  unitLabel: document.getElementById("unit-label"),
  themeBtn: document.getElementById("theme-btn"),
  themeIcon: document.getElementById("theme-icon"),
  refreshBtn: document.getElementById("refresh-btn"),
  brandHome: document.getElementById("brand-home"),
  footerUpdate: document.getElementById("footer-update"),
  boot: document.getElementById("boot"),
  bootTitle: document.getElementById("boot-title"),
  bootText: document.getElementById("boot-text"),
  bootSpinner: document.getElementById("boot-spinner"),
  bootRetry: document.getElementById("boot-retry"),
  toastStack: document.getElementById("toast-stack")
};

const state = {
  city: loadLastCity() || DEFAULT_CITY,
  weather: null,
  favorites: loadFavorites(),
  preferences: loadPreferences(),
  chartRange: "hourly",
  chartLayout: null,
  chartWrapActive: null,
  searchResults: [],
  activeSearchIndex: -1,
  searchTimer: null,
  searchController: null,
  requestSeq: 0,
  weatherAbort: null,
  refreshTimer: null,
  lastUpdated: null,
  immersiveTrigger: null
};

const searchCache = new Map();
let landscape = null;
let audio = null;
let immersive = null;

function capitalize(text) {
  return text ? text.charAt(0).toUpperCase() + text.slice(1) : "";
}

function pad(value) {
  return String(value).padStart(2, "0");
}

function escapeHtml(value) {
  return String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function convertTemperature(celsius, units) {
  return units === "f" ? (celsius * 9) / 5 + 32 : celsius;
}

function tempNumber(celsius) {
  return Math.round(convertTemperature(celsius, state.preferences.units));
}

function tempText(celsius) {
  return `${tempNumber(celsius)}°`;
}

function tempWithUnit(celsius) {
  return `${tempNumber(celsius)} °${state.preferences.units === "f" ? "F" : "C"}`;
}

function formatUpdatedTime(weather) {
  try {
    return new Intl.DateTimeFormat("fr-FR", { timeZone: weather.timezone || "UTC", hour: "2-digit", minute: "2-digit" }).format(new Date(weather.fetchedAt));
  } catch (error) {
    return "";
  }
}

function formatLocalDateLine(weather, now = new Date()) {
  const clock = getLocalClock(weather.timezone, weather.utcOffsetSeconds, now);
  let weekday = "";
  let month = "";
  try {
    const zone = weather.timezone || "UTC";
    weekday = new Intl.DateTimeFormat("fr-FR", { timeZone: zone, weekday: "long" }).format(now);
    month = new Intl.DateTimeFormat("fr-FR", { timeZone: zone, month: "long" }).format(now);
  } catch (error) {
    weekday = "";
    month = "";
  }
  const datePart = [capitalize(weekday), clock.day, month].filter(Boolean).join(" ");
  return `${datePart} · ${pad(clock.hour)}:${pad(clock.minute)}`;
}

function locationSubtitle(city) {
  const parts = [];
  if (city.admin1 && city.admin1 !== city.name) parts.push(city.admin1);
  if (city.country) parts.push(city.country);
  return parts.join(", ") || "Position actuelle";
}

function applySceneAccent(weather) {
  if (!weather) return;
  const snapshot = buildSceneSnapshot(weather, new Date());
  const weights = snapshot.sky.weights;
  let phase = "day";
  let best = weights.day;
  for (const key of ["night", "dawn", "dusk"]) {
    if (weights[key] > best) {
      best = weights[key];
      phase = key;
    }
  }
  const set = ACCENTS[snapshot.paletteClass] || ACCENTS.clear;
  const colors = set[phase] || set.day;
  const style = document.documentElement.style;
  style.setProperty("--scene-a", colors[0]);
  style.setProperty("--scene-b", colors[1]);
  style.setProperty("--scene-glow", colors[2]);
}

function showToast(message, iconName = "info") {
  while (dom.toastStack.children.length >= 3) dom.toastStack.firstElementChild.remove();
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `<svg class="icon" aria-hidden="true"><use href="#i-${iconName}"/></svg><span></span>`;
  toast.querySelector("span").textContent = message;
  dom.toastStack.appendChild(toast);
  window.setTimeout(() => {
    toast.classList.add("is-leaving");
    window.setTimeout(() => toast.remove(), 320);
  }, 3600);
}

function updateThemeButton() {
  const theme = document.documentElement.dataset.theme === "light" ? "light" : "dark";
  const nextLabel = theme === "dark" ? "Passer en mode clair" : "Passer en mode sombre";
  dom.themeIcon.setAttribute("href", theme === "dark" ? "#i-sun-theme" : "#i-moon-theme");
  dom.themeBtn.setAttribute("aria-label", nextLabel);
  dom.themeBtn.title = nextLabel;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", theme === "dark" ? "#070b13" : "#edf1f7");
}

function updateUnitButton() {
  const units = state.preferences.units === "f" ? "f" : "c";
  dom.unitLabel.textContent = units === "f" ? "°F" : "°C";
  dom.unitBtn.title = `Unité : ${units === "f" ? "Fahrenheit" : "Celsius"}`;
}

function toggleTheme() {
  const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
  document.documentElement.dataset.theme = next;
  state.preferences.theme = next;
  savePreferences(state.preferences);
  updateThemeButton();
}

function toggleUnits() {
  state.preferences.units = state.preferences.units === "f" ? "c" : "f";
  savePreferences(state.preferences);
  updateUnitButton();
  if (state.weather) {
    applySceneAccent(state.weather);
    renderDashboard();
  }
  if (immersive) immersive.setUnits(state.preferences.units);
}

function hideBoot() {
  dom.boot.classList.add("is-hidden");
  dom.boot.setAttribute("aria-hidden", "true");
}

function showBootLoading() {
  dom.boot.classList.remove("is-hidden");
  dom.boot.removeAttribute("aria-hidden");
  dom.bootTitle.textContent = "Weatherly";
  dom.bootText.textContent = "Lecture des conditions météo en cours...";
  dom.bootSpinner.hidden = false;
  dom.bootRetry.hidden = true;
}

function showBootError(message) {
  dom.boot.classList.remove("is-hidden");
  dom.boot.removeAttribute("aria-hidden");
  dom.bootTitle.textContent = "Connexion impossible";
  dom.bootText.textContent = message;
  dom.bootSpinner.hidden = true;
  dom.bootRetry.hidden = false;
  dom.dashboard.setAttribute("aria-busy", "false");
}

function setDashboardLoading(loading) {
  dom.dashboard.classList.toggle("is-loading", loading);
  dom.dashboardLoading.hidden = !loading;
  dom.dashboard.setAttribute("aria-busy", String(loading));
}

function smoothPath(points) {
  if (!points.length) return "";
  if (points.length === 1) return `M${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
  let path = `M${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
  for (let index = 0; index < points.length - 1; index += 1) {
    const p0 = points[Math.max(0, index - 1)];
    const p1 = points[index];
    const p2 = points[index + 1];
    const p3 = points[Math.min(points.length - 1, index + 2)];
    const c1x = p1.x + (p2.x - p0.x) / 6;
    const c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6;
    const c2y = p2.y - (p3.y - p1.y) / 6;
    path += ` C${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }
  return path;
}

function sunArcMarkup(progress) {
  const t = clamp(progress, 0, 1);
  const x = 2 + 96 * t;
  const y = 22 - 64 * t * (1 - t);
  const bottom = ((24 - y) / 24) * 100;
  return `<div class="sun-arc"><svg viewBox="0 0 100 24" preserveAspectRatio="none" aria-hidden="true"><path d="M2 22 Q50 -10 98 22"/></svg><span class="sun-arc-dot" style="--dot-x:${x.toFixed(1)}%;--dot-y:${clamp(bottom, 4, 98).toFixed(1)}%"></span></div>`;
}

function renderMetrics(weather, snapshot) {
  const current = weather.current;
  const day = weather.daily[weather.currentDayIndex] || weather.daily[0];
  const uv = uvLevel(current.uv);
  const uvColors = ["#6ed49a", "#ffd166", "#ffa552", "#ff6b6b", "#b388ff"];
  const uvSegments = [0, 1, 2, 3, 4].map((index) => `<span class="uv-seg ${index <= uv.level ? "is-active" : ""}" style="--seg-color:${uvColors[index]}"></span>`).join("");
  const humidity = clamp(current.humidity, 0, 100);
  const pressurePosition = clamp(((current.pressure - 970) / 70) * 100, 3, 97);
  const progress = snapshot.sky.daylight >= 0.5 ? snapshot.sky.sunProgress : snapshot.sky.moonProgress;
  const arc = sunArcMarkup(progress);
  const cards = [
    `<article class="card metric-card" style="--i:2"><div class="metric-head"><span class="metric-icon"><svg class="icon" aria-hidden="true"><use href="#i-humidity"/></svg></span><span class="metric-label">Humidité</span></div><p class="metric-value">${Math.round(current.humidity)}<span class="metric-unit">%</span></p><p class="metric-note">${humidityLabel(current.humidity)}</p><div class="metric-visual"><div class="meter"><div class="meter-fill" style="--fill:${humidity.toFixed(0)}%"></div></div></div></article>`,
    `<article class="card metric-card" style="--i:3"><div class="metric-head"><span class="metric-icon"><svg class="icon" aria-hidden="true"><use href="#i-wind"/></svg></span><span class="metric-label">Vent</span></div><p class="metric-value">${Math.round(current.windSpeed)}<span class="metric-unit">km/h</span></p><p class="metric-note">Du ${windDirectionLabel(current.windDirection)} · rafales ${Math.round(current.windGusts)} km/h</p><div class="metric-visual"><div class="wind-compass" title="Direction du vent"><span class="wind-needle" style="--wind-angle:${(current.windDirection + 180) % 360}deg"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 L16.2 19 L12 15.5 L7.8 19 Z" fill="currentColor"/></svg></span></div></div></article>`,
    `<article class="card metric-card" style="--i:4"><div class="metric-head"><span class="metric-icon"><svg class="icon" aria-hidden="true"><use href="#i-gauge"/></svg></span><span class="metric-label">Pression</span></div><p class="metric-value">${Math.round(current.pressure)}<span class="metric-unit">hPa</span></p><p class="metric-note">${pressureTrend(current.pressure)}</p><div class="metric-visual"><div class="pressure-bar"><span class="pressure-marker" style="--pos:${pressurePosition.toFixed(1)}%"></span></div></div></article>`,
    `<article class="card metric-card" style="--i:5"><div class="metric-head"><span class="metric-icon"><svg class="icon" aria-hidden="true"><use href="#i-uv"/></svg></span><span class="metric-label">Indice UV</span></div><p class="metric-value">${current.uv.toFixed(1)}</p><p class="metric-note">${uv.label} · max ${day.uvMax.toFixed(1)}</p><div class="metric-visual"><div class="uv-scale" role="presentation">${uvSegments}</div></div></article>`,
    `<article class="card metric-card" style="--i:6"><div class="metric-head"><span class="metric-icon"><svg class="icon" aria-hidden="true"><use href="#i-sunrise"/></svg></span><span class="metric-label">Lever du soleil</span></div><p class="metric-value">${formatLocalTime(day.sunrise)}</p><p class="metric-note">Heure locale</p><div class="metric-visual">${arc}</div></article>`,
    `<article class="card metric-card" style="--i:7"><div class="metric-head"><span class="metric-icon"><svg class="icon" aria-hidden="true"><use href="#i-sunset"/></svg></span><span class="metric-label">Coucher du soleil</span></div><p class="metric-value">${formatLocalTime(day.sunset)}</p><p class="metric-note">Heure locale</p><div class="metric-visual">${arc}</div></article>`
  ];
  return cards.join("");
}

function renderHourly(weather) {
  return weather.hourly.map((hour, index) => {
    const isNow = index === 0;
    const timeLabel = isNow ? "Maint." : getHourLabel(hour.time);
    const probability = Math.round(hour.precipProb);
    const label = `${timeLabel}, ${tempText(hour.temperature)}, ${hour.info.label}`;
    return `<div class="hour-item ${isNow ? "is-now" : ""}" role="listitem" aria-label="${escapeHtml(label)}"><span class="hour-time">${timeLabel}</span><svg class="weather-icon hour-icon" aria-hidden="true"><use href="#w-${hour.icon}"/></svg><span class="hour-temp">${tempText(hour.temperature)}</span><span class="hour-precip ${probability >= 5 ? "" : "is-zero"}">${probability >= 5 ? `${probability} %` : "—"}</span></div>`;
  }).join("");
}

function renderDaily(weather, snapshot) {
  const weekMin = Math.min(...weather.daily.map((day) => day.tmin));
  const weekMax = Math.max(...weather.daily.map((day) => day.tmax));
  const span = Math.max(1, weekMax - weekMin);
  const dateKey = snapshot.sky.clock.dateKey;
  const hasDateMatch = weather.daily.some((day) => day.date === dateKey);
  return weather.daily.map((day, index) => {
    const label = capitalize(formatDayLabel(day.date, index, weather.timezone, dateKey));
    let start = ((day.tmin - weekMin) / span) * 100;
    let width = Math.max(8, ((day.tmax - day.tmin) / span) * 100);
    start = clamp(start, 0, 100 - width);
    width = Math.min(width, 100 - start);
    const isToday = day.date === dateKey || (!hasDateMatch && index === weather.currentDayIndex);
    const nowPosition = clamp(((weather.current.temperature - weekMin) / span) * 100, 2, 98);
    const probability = Math.round(day.precipProbMax);
    const title = `${label} · ${day.info.label} · ${tempWithUnit(day.tmax)} / ${tempWithUnit(day.tmin)}`;
    return `<div class="daily-row ${isToday ? "is-today" : ""}" title="${escapeHtml(title)}"><span class="daily-name">${escapeHtml(label)}</span><svg class="weather-icon daily-icon" aria-hidden="true"><use href="#w-${day.icon}"/></svg><span class="daily-precip ${probability >= 5 ? "" : "is-zero"}">${probability >= 5 ? `${probability} %` : "—"}</span><span class="daily-temp-min">${tempText(day.tmin)}</span><span class="temp-range"><span class="temp-range-fill" style="--range-start:${start.toFixed(1)}%;--range-width:${width.toFixed(1)}%"></span>${isToday ? `<span class="temp-range-now" style="--now-pos:${nowPosition.toFixed(1)}%"></span>` : ""}</span><span class="daily-temp-max">${tempText(day.tmax)}</span></div>`;
  }).join("");
}

function renderFavorites() {
  if (!state.favorites.length) {
    return `<p class="empty-state">Ajoutez vos villes avec le cœur sur la fiche météo pour les retrouver ici.</p>`;
  }
  return state.favorites.map((city, index) => {
    const active = Boolean(state.weather && cityKey(city) === cityKey(state.city));
    const subtitle = [city.admin1, city.country].filter(Boolean).join(", ") || "Position actuelle";
    return `<div class="favorite-row ${active ? "is-active" : ""}"><button class="favorite-chip" type="button" data-action="switch-city" data-index="${index}" aria-label="Afficher la météo de ${escapeHtml(city.name)}"><span class="favorite-dot"></span><span class="favorite-copy"><span class="favorite-name">${escapeHtml(city.name)}</span><span class="favorite-country">${escapeHtml(subtitle)}</span></span></button><button class="favorite-remove" type="button" data-action="remove-favorite" data-index="${index}" aria-label="Retirer ${escapeHtml(city.name)} des favoris"><svg class="icon" aria-hidden="true"><use href="#i-close"/></svg></button></div>`;
  }).join("");
}

function buildChartSection(weather, range, units) {
  const width = 680;
  const height = 340;
  const pad = { left: 40, right: 16, top: 26, bottom: 46 };
  const plot = { left: pad.left, top: pad.top, width: width - pad.left - pad.right, height: height - pad.top - pad.bottom };
  plot.bottom = plot.top + plot.height;
  plot.right = plot.left + plot.width;
  const clock = getLocalClock(weather.timezone, weather.utcOffsetSeconds, new Date());
  const dateKey = clock.dateKey;
  const unitLetter = units === "f" ? "F" : "C";
  let rawPoints;
  if (range === "hourly") {
    rawPoints = weather.hourly.map((hour, index) => ({
      value: convertTemperature(hour.temperature, units),
      value2: null,
      label: index === 0 ? "Maintenant" : getHourLabel(hour.time),
      axis: index === 0 ? "Maint." : getHourLabel(hour.time),
      lines: [`${Math.round(convertTemperature(hour.temperature, units))} °${unitLetter} · ${hour.info.label}`, `Pluie ${Math.round(hour.precipProb)} % · Vent ${Math.round(hour.windSpeed)} km/h`]
    }));
  } else {
    rawPoints = weather.daily.map((day, index) => ({
      value: convertTemperature(day.tmax, units),
      value2: convertTemperature(day.tmin, units),
      label: capitalize(formatDayLabel(day.date, index, weather.timezone, dateKey)),
      axis: capitalize(formatShortDay(day.date)),
      lines: [`Max ${Math.round(convertTemperature(day.tmax, units))} °${unitLetter} · Min ${Math.round(convertTemperature(day.tmin, units))} °${unitLetter}`, `${day.info.label} · Pluie ${Math.round(day.precipProbMax)} %`]
    }));
  }
  const allValues = [];
  for (const point of rawPoints) {
    allValues.push(point.value);
    if (point.value2 !== null) allValues.push(point.value2);
  }
  let min = Math.min(...allValues);
  let max = Math.max(...allValues);
  if (max - min < 4) {
    const middle = (max + min) / 2;
    min = middle - 2.4;
    max = middle + 2.4;
  }
  const padding = (max - min) * 0.16;
  min -= padding;
  max += padding;
  const count = rawPoints.length;
  const xFor = (index) => (count <= 1 ? plot.left + plot.width / 2 : plot.left + (index / (count - 1)) * plot.width);
  const yFor = (value) => plot.top + (1 - (value - min) / (max - min)) * plot.height;
  const points = rawPoints.map((point, index) => ({
    ...point,
    x: xFor(index),
    y: yFor(point.value),
    yLow: point.value2 === null ? null : yFor(point.value2)
  }));
  let grid = "";
  for (let index = 0; index < 4; index += 1) {
    const value = min + ((max - min) * index) / 3;
    const y = yFor(value);
    grid += `<line class="chart-grid-line" x1="${plot.left}" y1="${y.toFixed(1)}" x2="${plot.right}" y2="${y.toFixed(1)}"/><text class="chart-axis-label" x="${plot.left - 9}" y="${(y + 3.5).toFixed(1)}" text-anchor="end">${Math.round(value)}°</text>`;
  }
  let axisLabels = "";
  const tickIndexes = range === "hourly" ? [0, 4, 8, 12, 16, 20, 23] : points.map((point, index) => index);
  for (const index of tickIndexes) {
    const point = points[index];
    if (!point) continue;
    axisLabels += `<text class="chart-axis-label" x="${point.x.toFixed(1)}" y="${height - 12}" text-anchor="middle">${escapeHtml(point.axis)}</text>`;
  }
  let series = "";
  let legend = "";
  let hoverDots = "";
  if (range === "hourly") {
    const linePoints = points.map((point) => ({ x: point.x, y: point.y }));
    const linePath = smoothPath(linePoints);
    const areaPath = `${linePath} L${points[count - 1].x.toFixed(1)} ${plot.bottom.toFixed(1)} L${points[0].x.toFixed(1)} ${plot.bottom.toFixed(1)} Z`;
    const dots = points.map((point, index) => (index % 3 === 0 || index === count - 1 ? `<circle cx="${point.x.toFixed(1)}" cy="${point.y.toFixed(1)}" r="2.7" fill="var(--chart-line)" opacity=".85"/>` : "")).join("");
    series = `<path d="${areaPath}" fill="url(#chart-area-grad)"/><path class="chart-line" d="${linePath}" stroke="var(--chart-line)"/>${dots}`;
    hoverDots = `<circle class="chart-hover-dot" r="6" fill="var(--chart-line)"/>`;
    legend = `<span class="chart-legend-item"><span class="chart-legend-dot" style="--legend-color:var(--chart-line)"></span>Température · °${unitLetter}</span><span class="chart-legend-item"><span class="chart-legend-dot" style="--legend-color:var(--text-3)"></span>Prochaines 24 heures</span>`;
  } else {
    const highPoints = points.map((point) => ({ x: point.x, y: point.y }));
    const lowPoints = points.map((point) => ({ x: point.x, y: point.yLow }));
    const highPath = smoothPath(highPoints);
    const lowPath = smoothPath(lowPoints);
    const reversedLow = smoothPath([...lowPoints].reverse()).replace(/^M[-\d.]+ [-\d.]+/, "");
    const bandPath = `${highPath} L${lowPoints[count - 1].x.toFixed(1)} ${lowPoints[count - 1].y.toFixed(1)}${reversedLow} Z`;
    const highDots = points.map((point) => `<circle cx="${point.x.toFixed(1)}" cy="${point.y.toFixed(1)}" r="3" fill="var(--chart-line-2)"/>`).join("");
    const lowDots = points.map((point) => `<circle cx="${point.x.toFixed(1)}" cy="${point.yLow.toFixed(1)}" r="3" fill="var(--chart-line)"/>`).join("");
    series = `<path d="${bandPath}" fill="url(#chart-band-grad)"/><path class="chart-line" d="${highPath}" stroke="var(--chart-line-2)"/><path class="chart-line chart-line-secondary" d="${lowPath}" stroke="var(--chart-line)"/>${highDots}${lowDots}`;
    hoverDots = `<circle class="chart-hover-dot" r="6" fill="var(--chart-line-2)"/><circle class="chart-hover-dot" r="6" fill="var(--chart-line)"/>`;
    legend = `<span class="chart-legend-item"><span class="chart-legend-dot" style="--legend-color:var(--chart-line-2)"></span>Température maximale</span><span class="chart-legend-item"><span class="chart-legend-dot" style="--legend-color:var(--chart-line)"></span>Température minimale</span>`;
  }
  const wrapMarkup = `<div class="chart-wrap"><svg viewBox="0 0 ${width} ${height}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Graphique d'évolution des températures sur ${range === "hourly" ? "24 heures" : "7 jours"}"><defs><linearGradient id="chart-area-grad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--chart-line)" stop-opacity=".32"/><stop offset="1" style="stop-color:var(--chart-line)" stop-opacity="0"/></linearGradient><linearGradient id="chart-band-grad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--chart-line-2)" stop-opacity=".26"/><stop offset="1" style="stop-color:var(--chart-line)" stop-opacity=".12"/></linearGradient></defs>${grid}${axisLabels}${series}<g class="chart-hover-group"><line class="chart-hover-line" x1="0" y1="${plot.top}" x2="0" y2="${plot.bottom}"/>${hoverDots}</g></svg><div class="chart-tooltip" role="status"></div></div>`;
  return {
    legend: `<div class="chart-legend">${legend}</div>`,
    wrap: wrapMarkup,
    layout: {
      mode: range,
      plot,
      points: points.map((point) => ({ x: point.x, y: point.y, yLow: point.yLow, label: point.label, lines: point.lines }))
    }
  };
}

function renderDashboard() {
  const weather = state.weather;
  if (!weather) return;
  const city = state.city;
  const snapshot = buildSceneSnapshot(weather, new Date());
  const current = weather.current;
  const day = weather.daily[weather.currentDayIndex] || weather.daily[0];
  applySceneAccent(weather);
  const isFavorite = state.favorites.some((favorite) => cityKey(favorite) === cityKey(city));
  const chart = buildChartSection(weather, state.chartRange, state.preferences.units);
  state.chartLayout = chart.layout;
  state.chartWrapActive = null;
  const location = locationSubtitle(city);
  const favoriteLabel = isFavorite ? "Retirer des favoris" : "Ajouter aux favoris";
  const chartTabs = `<div class="segmented" role="tablist" aria-label="Période du graphique"><button type="button" role="tab" data-action="chart-range" data-chart="hourly" class="${state.chartRange === "hourly" ? "is-active" : ""}" aria-selected="${state.chartRange === "hourly"}">24 h</button><button type="button" role="tab" data-action="chart-range" data-chart="daily" class="${state.chartRange === "daily" ? "is-active" : ""}" aria-selected="${state.chartRange === "daily"}">7 jours</button></div>`;
  const html = `
    <div class="dash-grid">
      <aside class="side-column">
        <section class="card current-card" style="--i:0" aria-label="Météo actuelle à ${escapeHtml(city.name)}">
          <div class="current-head">
            <div>
              <p class="eyebrow">Météo actuelle</p>
              <h1 class="city-title">${escapeHtml(city.name)}</h1>
              <p class="city-sub">${escapeHtml(location)}</p>
            </div>
            <button class="favorite-btn ${isFavorite ? "is-active" : ""}" type="button" data-action="favorite" aria-pressed="${isFavorite}" aria-label="${favoriteLabel}" title="${favoriteLabel}"><svg class="icon" aria-hidden="true"><use href="#i-heart"/></svg></button>
          </div>
          <div class="current-time"><svg class="icon" aria-hidden="true"><use href="#i-clock"/></svg><span id="local-clock-line" title="Heure locale de ${escapeHtml(city.name)}">${escapeHtml(formatLocalDateLine(weather))}</span></div>
          <div class="current-main">
            <div class="current-temp" aria-label="Température actuelle ${tempWithUnit(current.temperature)}"><span>${tempNumber(current.temperature)}</span><span class="temp-unit">°</span></div>
            <svg class="weather-icon current-icon" aria-hidden="true"><use href="#w-${current.icon}"/></svg>
          </div>
          <p class="current-condition">${current.info.label}</p>
          <div class="current-pills">
            <span class="pill">Ressenti <strong>${tempText(current.apparent)}</strong></span>
            <span class="pill">Max <strong>${tempText(day.tmax)}</strong> <span aria-hidden="true">·</span> Min <strong>${tempText(day.tmin)}</strong></span>
          </div>
          <button class="btn-immersive" type="button" data-action="immersive" aria-label="Ouvrir le mode paysage immersif">
            <span class="btn-immersive-icon"><svg class="icon" aria-hidden="true"><use href="#i-landscape"/></svg></span>
            <span class="btn-immersive-copy"><strong>Explorer le paysage</strong><small>Mode immersif · ${SEASON_LABELS[snapshot.season]}</small></span>
            <svg class="icon" aria-hidden="true"><use href="#i-arrow-right"/></svg>
          </button>
        </section>
        <section class="card favorites-card" style="--i:1" aria-label="Villes favorites">
          <div class="card-heading">
            <div><p class="eyebrow">Favoris</p><h2 class="card-title">Mes villes</h2></div>
            <span class="count-badge" aria-label="${state.favorites.length} ville${state.favorites.length > 1 ? "s" : ""} favorite${state.favorites.length > 1 ? "s" : ""}">${state.favorites.length}</span>
          </div>
          <div class="favorites-list">${renderFavorites()}</div>
        </section>
      </aside>
      <div class="main-column">
        <section class="metrics-grid" aria-label="Indicateurs météo">${renderMetrics(weather, snapshot)}</section>
        <section class="card hourly-card" style="--i:8" aria-label="Prévisions horaires">
          <div class="card-heading">
            <div><p class="eyebrow">Prochaines 24 heures</p><h2 class="card-title">Prévisions horaires</h2></div>
            <span class="count-badge">24 h</span>
          </div>
          <div class="hourly-scroll" role="list" tabindex="0" aria-label="Prévisions météo heure par heure">${renderHourly(weather)}</div>
        </section>
        <div class="insights-grid">
          <section class="card chart-card" style="--i:9" aria-label="Évolution des températures">
            <div class="card-heading">
              <div><p class="eyebrow">Tendance</p><h2 class="card-title">Évolution des températures</h2></div>
              ${chartTabs}
            </div>
            <div id="chart-body">${chart.legend}${chart.wrap}</div>
          </section>
          <section class="card daily-card" style="--i:10" aria-label="Prévisions sur 7 jours">
            <div class="card-heading">
              <div><p class="eyebrow">Prochains jours</p><h2 class="card-title">Prévisions sur 7 jours</h2></div>
              <span class="count-badge">7 j</span>
            </div>
            <div class="daily-list">${renderDaily(weather, snapshot)}</div>
          </section>
        </div>
      </div>
    </div>`;
  dom.dashboardContent.innerHTML = html;
  dom.footerUpdate.textContent = `Données actualisées à ${formatUpdatedTime(weather)} (heure locale)`;
  setDashboardLoading(false);
}

function updateChartBody() {
  if (!state.weather) return;
  const chart = buildChartSection(state.weather, state.chartRange, state.preferences.units);
  state.chartLayout = chart.layout;
  state.chartWrapActive = null;
  const body = document.getElementById("chart-body");
  if (body) body.innerHTML = `${chart.legend}${chart.wrap}`;
  for (const button of dom.dashboardContent.querySelectorAll('[data-action="chart-range"]')) {
    const active = button.dataset.chart === state.chartRange;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-selected", String(active));
  }
}

function setChartRange(range) {
  if ((range !== "hourly" && range !== "daily") || range === state.chartRange) return;
  state.chartRange = range;
  updateChartBody();
}

function hideChartHover() {
  const wrap = state.chartWrapActive;
  if (!wrap) return;
  const group = wrap.querySelector(".chart-hover-group");
  if (group) group.classList.remove("is-visible");
  const tooltip = wrap.querySelector(".chart-tooltip");
  if (tooltip) tooltip.classList.remove("is-visible");
  state.chartWrapActive = null;
}

function handleChartPointerMove(event) {
  const wrap = event.target.closest ? event.target.closest(".chart-wrap") : null;
  if (!wrap || !state.chartLayout) {
    hideChartHover();
    return;
  }
  const layout = state.chartLayout;
  const svg = wrap.querySelector("svg");
  if (!svg) return;
  const matrix = svg.getScreenCTM();
  if (!matrix) return;
  const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
  let nearest = 0;
  let best = Infinity;
  layout.points.forEach((item, index) => {
    const distance = Math.abs(item.x - point.x);
    if (distance < best) {
      best = distance;
      nearest = index;
    }
  });
  const active = layout.points[nearest];
  if (!active) return;
  const group = wrap.querySelector(".chart-hover-group");
  const line = wrap.querySelector(".chart-hover-line");
  const dots = wrap.querySelectorAll(".chart-hover-dot");
  const tooltip = wrap.querySelector(".chart-tooltip");
  if (!group || !line || !dots.length || !tooltip) return;
  state.chartWrapActive = wrap;
  group.classList.add("is-visible");
  line.setAttribute("x1", active.x.toFixed(1));
  line.setAttribute("x2", active.x.toFixed(1));
  line.setAttribute("y1", String(layout.plot.top));
  line.setAttribute("y2", String(layout.plot.bottom));
  if (layout.mode === "hourly") {
    dots[0].setAttribute("cx", active.x.toFixed(1));
    dots[0].setAttribute("cy", active.y.toFixed(1));
  } else {
    dots[0].setAttribute("cx", active.x.toFixed(1));
    dots[0].setAttribute("cy", active.y.toFixed(1));
    dots[1].setAttribute("cx", active.x.toFixed(1));
    dots[1].setAttribute("cy", active.yLow.toFixed(1));
  }
  tooltip.innerHTML = `<strong>${escapeHtml(active.label)}</strong>${active.lines.map((lineText) => `<span>${escapeHtml(lineText)}</span>`).join("")}`;
  tooltip.classList.add("is-visible");
  const wrapRect = wrap.getBoundingClientRect();
  const dotRect = dots[0].getBoundingClientRect();
  const centerX = dotRect.left + dotRect.width / 2 - wrapRect.left;
  const centerY = dotRect.top + dotRect.height / 2 - wrapRect.top;
  const halfWidth = Math.min(120, tooltip.offsetWidth / 2);
  const left = clamp(centerX, Math.min(halfWidth + 4, wrapRect.width / 2), Math.max(wrapRect.width - halfWidth - 4, wrapRect.width / 2));
  tooltip.style.left = `${left.toFixed(0)}px`;
  tooltip.style.top = `${Math.max(58, centerY - 14).toFixed(0)}px`;
}

function normalizeCity(city) {
  return {
    id: String(city.id ?? `${Number(city.latitude).toFixed(4)},${Number(city.longitude).toFixed(4)}`),
    name: String(city.name || "Ville"),
    admin1: String(city.admin1 || ""),
    country: String(city.country || ""),
    countryCode: String(city.countryCode || ""),
    latitude: Number(city.latitude),
    longitude: Number(city.longitude),
    timezone: city.timezone || "auto"
  };
}

function updateSearchClear() {
  const hasValue = dom.searchInput.value.length > 0;
  dom.searchClear.hidden = !hasValue;
  const field = dom.searchInput.closest(".search-field");
  if (field) field.classList.toggle("has-value", hasValue);
}

function closeSearch() {
  dom.searchResults.hidden = true;
  dom.searchResults.innerHTML = "";
  dom.searchInput.setAttribute("aria-expanded", "false");
  dom.searchInput.removeAttribute("aria-activedescendant");
  state.searchResults = [];
  state.activeSearchIndex = -1;
  state.searchQuery = "";
}

function renderSearchMessage(message) {
  state.searchResults = [];
  state.activeSearchIndex = -1;
  state.searchQuery = dom.searchInput.value.trim().toLowerCase();
  dom.searchResults.innerHTML = `<div class="search-message"><svg class="icon" aria-hidden="true"><use href="#i-search"/></svg><span></span></div>`;
  dom.searchResults.querySelector("span").textContent = message;
  dom.searchResults.hidden = false;
  dom.searchInput.setAttribute("aria-expanded", "true");
  dom.searchInput.removeAttribute("aria-activedescendant");
}

function renderSearchResults(results, query) {
  state.searchResults = results;
  state.activeSearchIndex = -1;
  state.searchQuery = query.trim().toLowerCase();
  if (!results.length) {
    renderSearchMessage(`Aucune ville trouvée pour « ${query} ».`);
    return;
  }
  dom.searchResults.innerHTML = results.map((city, index) => {
    const subtitle = [city.admin1, city.admin2, city.country].filter(Boolean).join(", ") || "Résultat";
    const country = city.countryCode ? `<span class="search-result-country">${escapeHtml(city.countryCode)}</span>` : "";
    return `<button class="search-result" type="button" role="option" id="search-option-${index}" data-search-index="${index}" aria-selected="false"><span class="search-result-icon"><svg class="icon" aria-hidden="true"><use href="#i-location"/></svg></span><span class="search-result-copy"><span class="search-result-name">${escapeHtml(city.name)}</span><span class="search-result-sub">${escapeHtml(subtitle)}</span></span>${country}</button>`;
  }).join("");
  dom.searchResults.hidden = false;
  dom.searchResults.scrollTop = 0;
  dom.searchInput.setAttribute("aria-expanded", "true");
  dom.searchInput.removeAttribute("aria-activedescendant");
}

function updateSearchActive(scrollIntoView) {
  for (const option of dom.searchResults.querySelectorAll(".search-result")) {
    const active = Number(option.dataset.searchIndex) === state.activeSearchIndex;
    option.classList.toggle("is-active", active);
    option.setAttribute("aria-selected", String(active));
    if (active && scrollIntoView) option.scrollIntoView({ block: "nearest" });
  }
  if (state.activeSearchIndex >= 0) dom.searchInput.setAttribute("aria-activedescendant", `search-option-${state.activeSearchIndex}`);
  else dom.searchInput.removeAttribute("aria-activedescendant");
}

function chooseSearchResult(index) {
  const city = state.searchResults[index];
  if (!city) return;
  dom.searchInput.value = city.name;
  updateSearchClear();
  closeSearch();
  dom.searchInput.blur();
  selectCity(city);
}

async function runSearch(query) {
  if (state.searchController) state.searchController.abort();
  const key = query.trim().toLowerCase();
  if (searchCache.has(key)) {
    state.searchController = null;
    showSearchLoading(false);
    renderSearchResults(searchCache.get(key), query);
    return;
  }
  const controller = new AbortController();
  state.searchController = controller;
  closeSearch();
  showSearchLoading(true);
  try {
    const results = await searchCities(query, controller.signal);
    searchCache.set(key, results);
    if (state.searchController !== controller) return;
    if (dom.searchInput.value.trim().toLowerCase() !== key) return;
    showSearchLoading(false);
    renderSearchResults(results, query);
  } catch (error) {
    if (error.name === "AbortError") return;
    if (state.searchController !== controller) return;
    showSearchLoading(false);
    renderSearchMessage(error.message || "La recherche a échoué. Vérifiez votre connexion.");
  } finally {
    if (state.searchController === controller) state.searchController = null;
  }
}

function showSearchLoading(loading) {
  dom.searchSpinner.hidden = !loading;
}

function scheduleSearch() {
  const query = dom.searchInput.value.trim();
  updateSearchClear();
  clearTimeout(state.searchTimer);
  if (query.length < 2) {
    if (state.searchController) {
      state.searchController.abort();
      state.searchController = null;
    }
    showSearchLoading(false);
    closeSearch();
    return;
  }
  state.searchTimer = setTimeout(() => runSearch(query), 250);
}

async function submitSearchFromInput() {
  const query = dom.searchInput.value.trim();
  if (query.length < 2) {
    closeSearch();
    return;
  }
  clearTimeout(state.searchTimer);
  const key = query.toLowerCase();
  if (searchCache.has(key)) {
    showSearchLoading(false);
    renderSearchResults(searchCache.get(key), query);
  } else {
    await runSearch(query);
  }
  if (state.searchQuery === key && state.searchResults.length) {
    chooseSearchResult(state.activeSearchIndex >= 0 ? state.activeSearchIndex : 0);
  }
}

function handleSearchKeydown(event) {
  if (event.key === "ArrowDown" || event.key === "ArrowUp") {
    if (dom.searchResults.hidden || !state.searchResults.length) return;
    event.preventDefault();
    const direction = event.key === "ArrowDown" ? 1 : -1;
    if (state.activeSearchIndex === -1) state.activeSearchIndex = direction > 0 ? 0 : state.searchResults.length - 1;
    else state.activeSearchIndex = (state.activeSearchIndex + direction + state.searchResults.length) % state.searchResults.length;
    updateSearchActive(true);
    return;
  }
  if (event.key === "Enter") {
    event.preventDefault();
    const query = dom.searchInput.value.trim().toLowerCase();
    if (!dom.searchResults.hidden && state.searchResults.length && state.searchQuery === query) {
      chooseSearchResult(state.activeSearchIndex >= 0 ? state.activeSearchIndex : 0);
    } else {
      submitSearchFromInput();
    }
    return;
  }
  if (event.key === "Escape") {
    event.preventDefault();
    clearTimeout(state.searchTimer);
    state.searchTimer = null;
    if (state.searchController) {
      state.searchController.abort();
      state.searchController = null;
    }
    showSearchLoading(false);
    closeSearch();
    dom.searchInput.blur();
  }
}

async function selectCity(city) {
  const normalized = normalizeCity(city);
  if (state.weather && cityKey(normalized) === cityKey(state.city) && normalized.name === state.city.name) {
    showToast(`${state.city.name} est déjà affichée.`, "check");
    return;
  }
  dom.searchInput.value = normalized.name;
  updateSearchClear();
  closeSearch();
  dom.searchInput.blur();
  await loadWeather(normalized, "switch");
}

async function loadWeather(city, mode = "switch") {
  const sequence = ++state.requestSeq;
  if (state.weatherAbort) state.weatherAbort.abort();
  const controller = new AbortController();
  state.weatherAbort = controller;
  const previousCity = state.city;
  if (mode === "initial") showBootLoading();
  else if (mode === "switch" && state.weather) setDashboardLoading(true);
  else if (mode === "refresh") {
    dom.refreshBtn.classList.add("is-busy");
    dom.refreshBtn.disabled = true;
  }
  try {
    const weather = await fetchWeather(city.latitude, city.longitude, controller.signal);
    if (sequence !== state.requestSeq) return;
    const resolvedCity = { ...city, timezone: weather.timezone };
    state.city = resolvedCity;
    state.weather = weather;
    state.lastUpdated = weather.fetchedAt;
    saveLastCity(resolvedCity);
    renderDashboard();
    hideBoot();
    if (immersive && immersive.isOpen) immersive.updateContent(weather, resolvedCity);
    if (mode === "refresh") showToast("Météo actualisée.", "refresh");
    if (mode === "switch") showToast(`${resolvedCity.name} · ${weather.current.info.label}`, "check");
  } catch (error) {
    if (error.name === "AbortError") return;
    if (sequence !== state.requestSeq) return;
    if (!state.weather) {
      showBootError(error.message || "Impossible de charger la météo.");
    } else {
      state.city = previousCity;
      saveLastCity(previousCity);
      setDashboardLoading(false);
      if (mode === "switch") {
        dom.searchInput.value = previousCity.name;
        updateSearchClear();
      }
      showToast(error.message || "La météo n'a pas pu être chargée.");
    }
  } finally {
    if (sequence === state.requestSeq) {
      state.weatherAbort = null;
      dom.refreshBtn.classList.remove("is-busy");
      dom.refreshBtn.disabled = false;
      if (state.weather) setDashboardLoading(false);
    }
  }
}

async function handleGeolocationClick() {
  if (dom.geoBtn.classList.contains("is-busy")) return;
  dom.geoBtn.classList.add("is-busy");
  dom.geoBtn.disabled = true;
  try {
    const place = await getCurrentPosition();
    await selectCity(place);
  } catch (error) {
    showToast(error.message || "Votre position est indisponible.");
  } finally {
    dom.geoBtn.classList.remove("is-busy");
    dom.geoBtn.disabled = false;
  }
}

function toggleFavorite() {
  if (!state.weather) return;
  const key = cityKey(state.city);
  const index = state.favorites.findIndex((favorite) => cityKey(favorite) === key);
  if (index >= 0) {
    state.favorites.splice(index, 1);
    showToast(`${state.city.name} retirée des favoris.`, "heart");
  } else {
    if (state.favorites.length >= 12) {
      showToast("La limite de 12 villes favorites est atteinte.");
      return;
    }
    state.favorites.push(normalizeCity(state.city));
    showToast(`${state.city.name} ajoutée aux favoris.`, "heart");
  }
  saveFavorites(state.favorites);
  renderDashboard();
}

function removeFavorite(index) {
  const city = state.favorites[index];
  if (!city) return;
  state.favorites.splice(index, 1);
  saveFavorites(state.favorites);
  showToast(`${city.name} retirée des favoris.`, "heart");
  if (state.weather) renderDashboard();
}

function openImmersive(trigger) {
  if (!state.weather || !immersive) return;
  state.immersiveTrigger = trigger || null;
  clearTimeout(state.searchTimer);
  closeSearch();
  hideChartHover();
  immersive.open(state.weather, state.city, trigger);
}

function handleImmersiveOpen() {
  dom.app.inert = true;
  dom.app.setAttribute("aria-hidden", "true");
}

function handleImmersiveClose() {
  dom.app.inert = false;
  dom.app.removeAttribute("aria-hidden");
  const trigger = state.immersiveTrigger;
  state.immersiveTrigger = null;
  if (trigger && document.contains(trigger)) {
    window.setTimeout(() => trigger.focus({ preventScroll: true }), 80);
  }
}

function handleDashboardClick(event) {
  const target = event.target.closest ? event.target.closest("[data-action]") : null;
  if (!target) return;
  const action = target.dataset.action;
  if (action === "favorite") toggleFavorite();
  else if (action === "immersive") openImmersive(target);
  else if (action === "switch-city") {
    const city = state.favorites[Number(target.dataset.index)];
    if (city) selectCity(city);
  } else if (action === "remove-favorite") {
    removeFavorite(Number(target.dataset.index));
  } else if (action === "chart-range") {
    setChartRange(target.dataset.chart);
  }
}

function startAutoRefresh() {
  if (state.refreshTimer) clearInterval(state.refreshTimer);
  state.refreshTimer = setInterval(() => {
    if (document.hidden || !state.weather || state.weatherAbort) return;
    loadWeather(state.city, "auto");
  }, 600000);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden || !state.weather || state.weatherAbort) return;
    if (Date.now() - (state.lastUpdated || 0) > 600000) loadWeather(state.city, "auto");
  });
  setInterval(() => {
    if (!state.weather) return;
    const clockLine = document.getElementById("local-clock-line");
    if (clockLine) clockLine.textContent = formatLocalDateLine(state.weather);
    applySceneAccent(state.weather);
  }, 15000);
}

function bindEvents() {
  dom.brandHome.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  dom.themeBtn.addEventListener("click", toggleTheme);
  dom.unitBtn.addEventListener("click", toggleUnits);
  dom.refreshBtn.addEventListener("click", () => {
    if (state.weatherAbort) return;
    loadWeather(state.city, "refresh");
  });
  dom.geoBtn.addEventListener("click", handleGeolocationClick);
  dom.bootRetry.addEventListener("click", () => loadWeather(normalizeCity(state.city), "initial"));
  dom.dashboardContent.addEventListener("click", handleDashboardClick);
  dom.dashboardContent.addEventListener("pointermove", handleChartPointerMove);
  dom.dashboardContent.addEventListener("pointerleave", hideChartHover);
  dom.searchInput.addEventListener("input", scheduleSearch);
  dom.searchInput.addEventListener("focus", () => {
    const query = dom.searchInput.value.trim();
    if (query.length >= 2 && dom.searchResults.hidden) scheduleSearch();
  });
  dom.searchInput.addEventListener("keydown", handleSearchKeydown);
  dom.searchClear.addEventListener("click", () => {
    dom.searchInput.value = "";
    updateSearchClear();
    clearTimeout(state.searchTimer);
    if (state.searchController) {
      state.searchController.abort();
      state.searchController = null;
    }
    showSearchLoading(false);
    closeSearch();
    dom.searchInput.focus();
  });
  dom.searchResults.addEventListener("click", (event) => {
    const option = event.target.closest(".search-result");
    if (!option) return;
    chooseSearchResult(Number(option.dataset.searchIndex));
  });
  dom.searchResults.addEventListener("pointermove", (event) => {
    const option = event.target.closest(".search-result");
    if (!option) return;
    const index = Number(option.dataset.searchIndex);
    if (index !== state.activeSearchIndex) {
      state.activeSearchIndex = index;
      updateSearchActive(false);
    }
  });
  document.addEventListener("pointerdown", (event) => {
    if (!dom.searchWrap.contains(event.target)) closeSearch();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "/" || event.ctrlKey || event.metaKey || event.altKey) return;
    if (immersive && immersive.isOpen) return;
    const tag = document.activeElement?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA") return;
    event.preventDefault();
    dom.searchInput.focus();
    dom.searchInput.select();
  });
}

async function init() {
  state.searchQuery = "";
  landscape = new LandscapeEngine(document.getElementById("landscape-root"));
  audio = new Soundscape();
  immersive = new ImmersiveController({
    landscape,
    audio,
    onOpen: handleImmersiveOpen,
    onClose: handleImmersiveClose,
    onVolumeChange: (volume) => {
      state.preferences.volume = volume;
      savePreferences(state.preferences);
    }
  });
  immersive.setUnits(state.preferences.units);
  immersive.setVolume(state.preferences.volume, false);
  updateThemeButton();
  updateUnitButton();
  updateSearchClear();
  bindEvents();
  startAutoRefresh();
  await loadWeather(normalizeCity(state.city), "initial");
}

init();
