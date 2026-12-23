const FORECAST_ENDPOINT = "https://api.open-meteo.com/v1/forecast";
const GEOCODING_ENDPOINT = "https://geocoding-api.open-meteo.com/v1/search";

export const SEASON_LABELS = {
  spring: "Printemps",
  summer: "Été",
  autumn: "Automne",
  winter: "Hiver"
};

export const WEATHER_CODES = {
  0: { label: "Ciel dégagé", icon: "clear", scene: "clear", palette: "clear" },
  1: { label: "Principalement dégagé", icon: "partly", scene: "clear", palette: "partly" },
  2: { label: "Partiellement nuageux", icon: "partly", scene: "partly", palette: "partly" },
  3: { label: "Couvert", icon: "overcast", scene: "cloudy", palette: "cloudy" },
  45: { label: "Brouillard", icon: "fog", scene: "fog", palette: "cloudy" },
  48: { label: "Brouillard givrant", icon: "fog", scene: "fog", palette: "cloudy" },
  51: { label: "Bruine légère", icon: "drizzle", scene: "drizzle", palette: "rain" },
  53: { label: "Bruine modérée", icon: "drizzle", scene: "drizzle", palette: "rain" },
  55: { label: "Bruine dense", icon: "drizzle", scene: "drizzle", palette: "rain" },
  56: { label: "Bruine verglaçante légère", icon: "sleet", scene: "sleet", palette: "snow" },
  57: { label: "Bruine verglaçante dense", icon: "sleet", scene: "sleet", palette: "snow" },
  61: { label: "Pluie faible", icon: "rain", scene: "rain", palette: "rain" },
  63: { label: "Pluie modérée", icon: "rain", scene: "rain", palette: "rain" },
  65: { label: "Pluie forte", icon: "heavy-rain", scene: "rain", palette: "rain" },
  66: { label: "Pluie verglaçante légère", icon: "sleet", scene: "sleet", palette: "snow" },
  67: { label: "Pluie verglaçante forte", icon: "sleet", scene: "sleet", palette: "snow" },
  71: { label: "Neige faible", icon: "snow", scene: "snow", palette: "snow" },
  73: { label: "Neige modérée", icon: "snow", scene: "snow", palette: "snow" },
  75: { label: "Neige forte", icon: "snow", scene: "snow", palette: "snow" },
  77: { label: "Grains de neige", icon: "snow", scene: "snow", palette: "snow" },
  80: { label: "Averses faibles", icon: "rain", scene: "rain", palette: "rain" },
  81: { label: "Averses modérées", icon: "rain", scene: "rain", palette: "rain" },
  82: { label: "Averses violentes", icon: "heavy-rain", scene: "rain", palette: "rain" },
  85: { label: "Averses de neige faibles", icon: "snow", scene: "snow", palette: "snow" },
  86: { label: "Averses de neige fortes", icon: "snow", scene: "snow", palette: "snow" },
  95: { label: "Orage", icon: "storm", scene: "storm", palette: "storm" },
  96: { label: "Orage avec grêle légère", icon: "storm", scene: "storm", palette: "storm" },
  99: { label: "Orage avec grêle forte", icon: "storm", scene: "storm", palette: "storm" }
};

export const SKY_PALETTES = {
  clear: {
    night: { top: "#050b1d", mid: "#0b1733", bottom: "#182c52", glow: "#7d9fe8", haze: "#6f86b9", cloudLight: "#4d618f", cloudDark: "#1c2a4b", sun: "#e8eeff", horizon: "#2c4a7a" },
    dawn: { top: "#25335f", mid: "#795b8f", bottom: "#f4a17e", glow: "#ffd1a3", haze: "#eab39c", cloudLight: "#ffd7c2", cloudDark: "#8c6e93", sun: "#ffe2b0", horizon: "#ffc196" },
    day: { top: "#2b75c9", mid: "#5fa8e6", bottom: "#b9e0f5", glow: "#fff3c4", haze: "#c6e2f2", cloudLight: "#ffffff", cloudDark: "#b7cde2", sun: "#fff3c2", horizon: "#d9eef8" },
    dusk: { top: "#1c2857", mid: "#76476f", bottom: "#f08d68", glow: "#ffc07a", haze: "#e6a088", cloudLight: "#ffc9b0", cloudDark: "#704e78", sun: "#ffd39a", horizon: "#ffab7e" }
  },
  partly: {
    night: { top: "#070d20", mid: "#11203f", bottom: "#21375a", glow: "#819fdf", haze: "#7086ae", cloudLight: "#5d7099", cloudDark: "#232f50", sun: "#e8eeff", horizon: "#334e78" },
    dawn: { top: "#2c3a63", mid: "#75628e", bottom: "#e8a084", glow: "#ffd0a6", haze: "#dcb09f", cloudLight: "#f7d5c5", cloudDark: "#7e6c90", sun: "#ffe2b2", horizon: "#f2bb9e" },
    day: { top: "#3377bf", mid: "#6da7d9", bottom: "#c4dfec", glow: "#fff1c8", haze: "#c4dce8", cloudLight: "#f8fbff", cloudDark: "#aec4d9", sun: "#fff1c0", horizon: "#dcecf3" },
    dusk: { top: "#202b58", mid: "#704b73", bottom: "#e28f73", glow: "#ffbf82", haze: "#d99f8e", cloudLight: "#f4c9b8", cloudDark: "#68507a", sun: "#ffd39a", horizon: "#f2aa86" }
  },
  cloudy: {
    night: { top: "#0a1020", mid: "#18243a", bottom: "#2a3a52", glow: "#7f95c2", haze: "#7b8ba6", cloudLight: "#5b6b85", cloudDark: "#28344b", sun: "#dfe7fa", horizon: "#3b4d68" },
    dawn: { top: "#313d5e", mid: "#6d6682", bottom: "#c69b90", glow: "#efc7ac", haze: "#c2ada8", cloudLight: "#e6d2ca", cloudDark: "#756f88", sun: "#f7ddbd", horizon: "#d8b3a2" },
    day: { top: "#557899", mid: "#83a1bb", bottom: "#b8ccda", glow: "#f1eee2", haze: "#b8cad7", cloudLight: "#eef3f8", cloudDark: "#98adc1", sun: "#f4edda", horizon: "#cfdde6" },
    dusk: { top: "#222c4c", mid: "#5f5070", bottom: "#ba897d", glow: "#e6b297", haze: "#ba9a97", cloudLight: "#e1c6bf", cloudDark: "#625a79", sun: "#f2cfae", horizon: "#d2a495" }
  },
  rain: {
    night: { top: "#080e1c", mid: "#142033", bottom: "#223449", glow: "#7890b2", haze: "#7b8fa8", cloudLight: "#53657e", cloudDark: "#222f43", sun: "#d6e0ef", horizon: "#31465d" },
    dawn: { top: "#2a3650", mid: "#566078", bottom: "#9c9294", glow: "#d6bfae", haze: "#aeb0b4", cloudLight: "#c7c6c9", cloudDark: "#5e677e", sun: "#e7d6c3", horizon: "#b0a7a5" },
    day: { top: "#435f7b", mid: "#68859f", bottom: "#9db3c5", glow: "#dbe5e8", haze: "#a9bccb", cloudLight: "#d6e1eb", cloudDark: "#7b91a8", sun: "#e6e7df", horizon: "#b6c8d5" },
    dusk: { top: "#1d2843", mid: "#484c69", bottom: "#8d7c86", glow: "#cba99e", haze: "#a1949f", cloudLight: "#c3b7c0", cloudDark: "#4f5570", sun: "#dfcab9", horizon: "#a58d95" }
  },
  storm: {
    night: { top: "#050913", mid: "#0d1628", bottom: "#18263b", glow: "#6c82ad", haze: "#677b98", cloudLight: "#3c4c66", cloudDark: "#141e32", sun: "#d0d9eb", horizon: "#233650" },
    dawn: { top: "#202a42", mid: "#444b63", bottom: "#786f80", glow: "#b9a3a3", haze: "#9691a0", cloudLight: "#9a9aa9", cloudDark: "#444b64", sun: "#d7c9c2", horizon: "#897f8d" },
    day: { top: "#2f4059", mid: "#4a5d76", bottom: "#74879d", glow: "#b9c8d4", haze: "#8b9db0", cloudLight: "#a8b7c8", cloudDark: "#56677e", sun: "#d0d5d2", horizon: "#8c9eb1" },
    dusk: { top: "#151c32", mid: "#353854", bottom: "#665e75", glow: "#ad9394", haze: "#878297", cloudLight: "#9892a6", cloudDark: "#3e435d", sun: "#d2bdb4", horizon: "#7d7088" }
  },
  snow: {
    night: { top: "#0a1424", mid: "#1a2c46", bottom: "#314966", glow: "#9fb9df", haze: "#94aac5", cloudLight: "#6a7e99", cloudDark: "#2e415c", sun: "#edf3ff", horizon: "#486482" },
    dawn: { top: "#334268", mid: "#7482a0", bottom: "#d7bdba", glow: "#ffe0cc", haze: "#d7c5c6", cloudLight: "#f3e6e3", cloudDark: "#8792ab", sun: "#fff0dc", horizon: "#e7cbc4" },
    day: { top: "#6f92b5", mid: "#a3bfd6", bottom: "#d7e6f0", glow: "#ffffff", haze: "#dbe7f0", cloudLight: "#ffffff", cloudDark: "#b6c8d9", sun: "#fff8e8", horizon: "#e6f0f6" },
    dusk: { top: "#253250", mid: "#5d6685", bottom: "#b59b9f", glow: "#f3c9b3", haze: "#c9b4bc", cloudLight: "#ead4d2", cloudDark: "#6d708e", sun: "#ffe0c4", horizon: "#d2b2b1" }
  }
};

export const SEASON_COLORS = {
  spring: {
    far1: "#8ea2c4", far2: "#b5c3da", mid1: "#738fa8", mid2: "#9ab3c4", hillFar1: "#93c88c", hillFar2: "#77b17f",
    hill1: "#80bf73", hill2: "#5d9e63", ground1: "#86c173", ground2: "#5c9c5f", foliage1: "#74bb64", foliage2: "#9bd382",
    foliage3: "#4f9d5e", foliageLight: "#c4e6a4", trunk: "#6e5547", trunkDark: "#4f3b34", grass1: "#8acb6f", grass2: "#5ca35e",
    blossom: "#ffd3e2", blossom2: "#ff9ec2", flower1: "#fff0a8", flower2: "#ffb3d1", flower3: "#c9b6ff", accent: "#f7b7d2",
    autumn1: "#e59a48", autumn2: "#f0c35b", autumn3: "#c8673b", path: "#d8c9a5", water1: "#7fb9d4", water2: "#4d8cae",
    snow: "#f7fbff", snowShade: "#cbdbeb", note: "#d9e8cf"
  },
  summer: {
    far1: "#7d93b4", far2: "#a6b9d1", mid1: "#5f8197", mid2: "#89a6b6", hillFar1: "#76ae74", hillFar2: "#5b9664",
    hill1: "#5b9f5b", hill2: "#3e7f4d", ground1: "#63a957", ground2: "#3f8249", foliage1: "#489352", foliage2: "#70b65c",
    foliage3: "#2f7547", foliageLight: "#a4d77d", trunk: "#68503f", trunkDark: "#49372d", grass1: "#64ab55", grass2: "#3e8249",
    blossom: "#fff2c4", blossom2: "#ffd978", flower1: "#ffe27a", flower2: "#ff9f68", flower3: "#fff6da", accent: "#f4d35e",
    autumn1: "#d7a247", autumn2: "#e7c15b", autumn3: "#bd7a3d", path: "#d7c49a", water1: "#62aed0", water2: "#377fa6",
    snow: "#f7fbff", snowShade: "#cbdbeb", note: "#cfe4bf"
  },
  autumn: {
    far1: "#94819a", far2: "#beaab4", mid1: "#8d7069", mid2: "#b49585", hillFar1: "#d0a25e", hillFar2: "#b8854e",
    hill1: "#c2864a", hill2: "#99633a", ground1: "#b98045", ground2: "#8e5d35", foliage1: "#dc7a2f", foliage2: "#eab544",
    foliage3: "#b94d2d", foliageLight: "#f6d37a", trunk: "#5d4438", trunkDark: "#402e28", grass1: "#b48b4a", grass2: "#87643a",
    blossom: "#f6d27a", blossom2: "#e9a24b", flower1: "#f3c15b", flower2: "#d97a45", flower3: "#f4dfae", accent: "#e8a54b",
    autumn1: "#e07d2f", autumn2: "#efbf47", autumn3: "#bf4f2d", path: "#d7bd93", water1: "#7ca2b9", water2: "#507893",
    snow: "#f7fbff", snowShade: "#cbdbeb", note: "#ead9b8"
  },
  winter: {
    far1: "#9aaec8", far2: "#c4d2e2", mid1: "#8399b7", mid2: "#aebfd3", hillFar1: "#e2ebf4", hillFar2: "#c6d7e8",
    hill1: "#eef4fa", hill2: "#c7d8e9", ground1: "#f3f7fb", ground2: "#cbdbea", foliage1: "#dde9f3", foliage2: "#bccddd",
    foliage3: "#8ea5bc", foliageLight: "#ffffff", trunk: "#5b514c", trunkDark: "#3e3838", grass1: "#d9e4ee", grass2: "#aebfd1",
    blossom: "#ffffff", blossom2: "#dce9f6", flower1: "#ffffff", flower2: "#d6e4f2", flower3: "#bfd3e8", accent: "#bcd8f2",
    autumn1: "#a88a6d", autumn2: "#c9ad7f", autumn3: "#8f6b52", path: "#d9e3ee", water1: "#9cc3dc", water2: "#5f8eb1",
    snow: "#f8fbff", snowShade: "#c5d8ea", note: "#dbe7f2"
  }
};

const NORMAL_STYLES = {
  spring: { terrainTint: "#ffd7c8", terrainMix: 0.08, terrainDim: 0.98, terrainDesat: 0.02, fogBase: 0.06 },
  summer: { terrainTint: "#ffe8b8", terrainMix: 0.06, terrainDim: 1.02, terrainDesat: 0.0, fogBase: 0.03 },
  autumn: { terrainTint: "#ffd2a8", terrainMix: 0.08, terrainDim: 0.97, terrainDesat: 0.03, fogBase: 0.08 },
  winter: { terrainTint: "#d5e6ff", terrainMix: 0.14, terrainDim: 0.95, terrainDesat: 0.08, fogBase: 0.1 }
};

const PHASE_LIGHT = {
  night: { tint: "#16264b", mix: 0.54, dim: 0.62, desat: 0.22, fog: 0.14 },
  dawn: { tint: "#ffb58c", mix: 0.2, dim: 0.93, desat: 0.04, fog: 0.16 },
  day: { tint: "#ffffff", mix: 0.0, dim: 1.02, desat: 0.0, fog: 0.05 },
  dusk: { tint: "#ff9c78", mix: 0.27, dim: 0.82, desat: 0.06, fog: 0.14 }
};

const WEATHER_LIGHT = {
  clear: { dim: 1.0, desat: 0.0, fog: 0.0, cloud: 0 },
  partly: { dim: 0.99, desat: 0.03, fog: 0.02, cloud: 0.2 },
  cloudy: { dim: 0.9, desat: 0.2, fog: 0.1, cloud: 0.55 },
  rain: { dim: 0.76, desat: 0.33, fog: 0.24, cloud: 0.8 },
  storm: { dim: 0.6, desat: 0.4, fog: 0.28, cloud: 1 },
  snow: { dim: 0.95, desat: 0.12, fog: 0.2, cloud: 0.6 }
};

const PHASES = ["night", "dawn", "day", "dusk"];

export function hexToRgb(hex) {
  const clean = String(hex || "#000000").replace("#", "");
  const full = clean.length === 3 ? clean.split("").map((char) => char + char).join("") : clean.padEnd(6, "0").slice(0, 6);
  const value = parseInt(full, 16);
  return { r: (value >> 16) & 255, g: (value >> 8) & 255, b: value & 255 };
}

export function rgbToHex({ r, g, b }) {
  const channel = (value) => Math.round(Math.min(255, Math.max(0, value))).toString(16).padStart(2, "0");
  return `#${channel(r)}${channel(g)}${channel(b)}`;
}

export function mixHex(first, second, amount) {
  const a = hexToRgb(first);
  const b = hexToRgb(second);
  return rgbToHex({
    r: a.r + (b.r - a.r) * amount,
    g: a.g + (b.g - a.g) * amount,
    b: a.b + (b.b - a.b) * amount
  });
}

export function tintHex(hex, tint, amount, dim = 1, desat = 0) {
  const color = hexToRgb(hex);
  const gray = color.r * 0.3 + color.g * 0.59 + color.b * 0.11;
  const desaturated = {
    r: color.r + (gray - color.r) * desat,
    g: color.g + (gray - color.g) * desat,
    b: color.b + (gray - color.b) * desat
  };
  const target = hexToRgb(tint);
  return rgbToHex({
    r: (desaturated.r + (target.r - desaturated.r) * amount) * dim,
    g: (desaturated.g + (target.g - desaturated.g) * amount) * dim,
    b: (desaturated.b + (target.b - desaturated.b) * amount) * dim
  });
}

export function relativeLuminance(hex) {
  const { r, g, b } = hexToRgb(hex);
  const convert = (value) => {
    const channel = value / 255;
    return channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * convert(r) + 0.7152 * convert(g) + 0.0722 * convert(b);
}

function toNumber(value, fallback = 0) {
  const number = Number(value);
  return Number.isFinite(number) ? number : fallback;
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function smoothstep(edge0, edge1, value) {
  if (edge0 === edge1) return value < edge0 ? 0 : 1;
  const t = clamp((value - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function bell(value) {
  if (Math.abs(value) >= 1) return 0;
  return 0.5 * (1 + Math.cos(Math.PI * value));
}

function resolveIcon(base, isDay) {
  if (base === "clear") return isDay ? "clear-day" : "clear-night";
  if (base === "partly") return isDay ? "partly-day" : "partly-night";
  return base;
}

export function describeWeather(code, isDay = true) {
  const entry = WEATHER_CODES[Number(code)] || { label: "Conditions variables", icon: "cloudy", scene: "cloudy", palette: "cloudy" };
  return { ...entry, icon: resolveIcon(entry.icon, Boolean(isDay)) };
}

function normalizeWeather(raw, latitude, longitude) {
  const currentRaw = raw.current;
  const hourlyRaw = raw.hourly;
  const dailyRaw = raw.daily;
  if (!currentRaw || !hourlyRaw || !dailyRaw) throw new Error("La réponse météo est incomplète.");

  const currentTime = String(currentRaw.time);
  const hourKey = `${currentTime.slice(0, 13)}:00`;
  let hourIndex = hourlyRaw.time.indexOf(hourKey);
  if (hourIndex < 0) hourIndex = hourlyRaw.time.findIndex((time) => time >= currentTime);
  if (hourIndex < 0) hourIndex = 0;

  const isDay = Boolean(currentRaw.is_day);
  const currentInfo = describeWeather(currentRaw.weather_code, isDay);

  const current = {
    time: currentTime,
    temperature: toNumber(currentRaw.temperature_2m),
    apparent: toNumber(currentRaw.apparent_temperature),
    humidity: toNumber(currentRaw.relative_humidity_2m),
    precipitation: Math.max(0, toNumber(currentRaw.precipitation)),
    rain: Math.max(0, toNumber(currentRaw.rain)),
    showers: Math.max(0, toNumber(currentRaw.showers)),
    snowfall: Math.max(0, toNumber(currentRaw.snowfall)),
    code: toNumber(currentRaw.weather_code),
    cloudCover: clamp(toNumber(currentRaw.cloud_cover), 0, 100),
    pressure: toNumber(currentRaw.pressure_msl),
    windSpeed: Math.max(0, toNumber(currentRaw.wind_speed_10m)),
    windDirection: toNumber(currentRaw.wind_direction_10m),
    windGusts: Math.max(0, toNumber(currentRaw.wind_gusts_10m)),
    isDay,
    uv: clamp(toNumber(hourlyRaw.uv_index?.[hourIndex]), 0, 20),
    visibilityKm: Math.max(0, toNumber(hourlyRaw.visibility?.[hourIndex], 0) / 1000),
    info: currentInfo,
    icon: currentInfo.icon
  };

  const hourly = [];
  const hourlyEnd = Math.min(hourlyRaw.time.length, hourIndex + 24);
  for (let index = hourIndex; index < hourlyEnd; index += 1) {
    const hourIsDay = Boolean(hourlyRaw.is_day?.[index]);
    const info = describeWeather(hourlyRaw.weather_code?.[index], hourIsDay);
    hourly.push({
      time: hourlyRaw.time[index],
      temperature: toNumber(hourlyRaw.temperature_2m?.[index]),
      apparent: toNumber(hourlyRaw.apparent_temperature?.[index]),
      precipitation: Math.max(0, toNumber(hourlyRaw.precipitation?.[index])),
      precipProb: clamp(toNumber(hourlyRaw.precipitation_probability?.[index]), 0, 100),
      windSpeed: Math.max(0, toNumber(hourlyRaw.wind_speed_10m?.[index])),
      humidity: clamp(toNumber(hourlyRaw.relative_humidity_2m?.[index]), 0, 100),
      uv: Math.max(0, toNumber(hourlyRaw.uv_index?.[index])),
      cloudCover: clamp(toNumber(hourlyRaw.cloud_cover?.[index]), 0, 100),
      isDay: hourIsDay,
      code: toNumber(hourlyRaw.weather_code?.[index]),
      info,
      icon: info.icon
    });
  }

  const daily = [];
  const dailyEnd = Math.min(dailyRaw.time.length, 7);
  for (let index = 0; index < dailyEnd; index += 1) {
    const info = describeWeather(dailyRaw.weather_code?.[index], true);
    daily.push({
      date: dailyRaw.time[index],
      code: toNumber(dailyRaw.weather_code?.[index]),
      info,
      icon: info.icon,
      tmax: toNumber(dailyRaw.temperature_2m_max?.[index]),
      tmin: toNumber(dailyRaw.temperature_2m_min?.[index]),
      sunrise: dailyRaw.sunrise?.[index] || null,
      sunset: dailyRaw.sunset?.[index] || null,
      uvMax: Math.max(0, toNumber(dailyRaw.uv_index_max?.[index])),
      precipSum: Math.max(0, toNumber(dailyRaw.precipitation_sum?.[index])),
      precipProbMax: clamp(toNumber(dailyRaw.precipitation_probability_max?.[index]), 0, 100),
      windMax: Math.max(0, toNumber(dailyRaw.wind_speed_10m_max?.[index])),
      windDir: toNumber(dailyRaw.wind_direction_10m_dominant?.[index])
    });
  }

  let currentDayIndex = daily.findIndex((day) => day.date === currentTime.slice(0, 10));
  if (currentDayIndex < 0) currentDayIndex = 0;

  return {
    latitude,
    longitude,
    elevation: toNumber(raw.elevation),
    timezone: raw.timezone || "UTC",
    utcOffsetSeconds: toNumber(raw.utc_offset_seconds),
    current,
    hourly,
    daily,
    currentDayIndex,
    fetchedAt: Date.now()
  };
}

export async function fetchWeather(latitude, longitude, signal) {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    timezone: "auto",
    forecast_days: "7",
    temperature_unit: "celsius",
    wind_speed_unit: "kmh",
    precipitation_unit: "mm",
    current: "temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,rain,showers,snowfall,weather_code,cloud_cover,pressure_msl,wind_speed_10m,wind_direction_10m,wind_gusts_10m",
    hourly: "temperature_2m,apparent_temperature,precipitation_probability,precipitation,weather_code,wind_speed_10m,relative_humidity_2m,uv_index,is_day,cloud_cover,visibility",
    daily: "weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max,precipitation_sum,precipitation_probability_max,wind_speed_10m_max,wind_direction_10m_dominant"
  });
  let response;
  try {
    response = await fetch(`${FORECAST_ENDPOINT}?${params.toString()}`, { signal });
  } catch (error) {
    if (error.name === "AbortError") throw error;
    throw new Error("Connexion impossible. Vérifiez votre accès à Internet puis réessayez.");
  }
  if (!response.ok) throw new Error("Les données météo sont momentanément indisponibles.");
  const raw = await response.json();
  if (raw.error) throw new Error(raw.reason || "Les données météo sont momentanément indisponibles.");
  return normalizeWeather(raw, latitude, longitude);
}

export async function searchCities(query, signal) {
  const params = new URLSearchParams({ name: query, count: "7", language: "fr", format: "json" });
  let response;
  try {
    response = await fetch(`${GEOCODING_ENDPOINT}?${params.toString()}`, { signal });
  } catch (error) {
    if (error.name === "AbortError") throw error;
    throw new Error("La recherche de villes est indisponible.");
  }
  if (!response.ok) throw new Error("La recherche de villes est indisponible.");
  const data = await response.json();
  const results = Array.isArray(data.results) ? data.results : [];
  return results
    .filter((item) => Number.isFinite(Number(item.latitude)) && Number.isFinite(Number(item.longitude)))
    .map((item) => ({
      id: String(item.id ?? `${item.latitude},${item.longitude}`),
      name: item.name,
      admin1: item.admin1 || "",
      admin2: item.admin2 || "",
      country: item.country || "",
      countryCode: item.country_code || "",
      latitude: Number(item.latitude),
      longitude: Number(item.longitude),
      timezone: item.timezone || "auto",
      population: Number(item.population) || 0
    }));
}

const clockFormatters = new Map();

export function getLocalClock(timezone, utcOffsetSeconds = 0, date = new Date()) {
  const zone = timezone || "UTC";
  try {
    let formatter = clockFormatters.get(zone);
    if (!formatter) {
      formatter = new Intl.DateTimeFormat("en-GB", {
        timeZone: zone,
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hourCycle: "h23"
      });
      clockFormatters.set(zone, formatter);
    }
    const parts = {};
    for (const part of formatter.formatToParts(date)) {
      if (part.type !== "literal") parts[part.type] = part.value;
    }
    const hour = Number(parts.hour) % 24;
    const minute = Number(parts.minute);
    const second = Number(parts.second);
    return {
      year: Number(parts.year),
      month: Number(parts.month),
      day: Number(parts.day),
      hour,
      minute,
      second,
      dateKey: `${parts.year}-${parts.month}-${parts.day}`,
      minutes: hour * 60 + minute + second / 60
    };
  } catch (error) {
    const shifted = new Date(date.getTime() + utcOffsetSeconds * 1000);
    const year = shifted.getUTCFullYear();
    const month = shifted.getUTCMonth() + 1;
    const day = shifted.getUTCDate();
    const hour = shifted.getUTCHours();
    const minute = shifted.getUTCMinutes();
    const second = shifted.getUTCSeconds();
    const pad = (value) => String(value).padStart(2, "0");
    return {
      year,
      month,
      day,
      hour,
      minute,
      second,
      dateKey: `${year}-${pad(month)}-${pad(day)}`,
      minutes: hour * 60 + minute + second / 60
    };
  }
}

export function getSeason(weather, date = new Date()) {
  const clock = getLocalClock(weather.timezone, weather.utcOffsetSeconds, date);
  const seasons = ["spring", "summer", "autumn", "winter"];
  let index = Math.floor(((clock.month + 9) % 12) / 3);
  if (weather.latitude < 0) index = (index + 2) % 4;
  return seasons[index];
}

export function parseLocalMinutes(isoString) {
  if (!isoString || typeof isoString !== "string" || !isoString.includes("T")) return null;
  const timePart = isoString.split("T")[1];
  const pieces = timePart.split(":");
  const hours = Number(pieces[0]);
  const minutes = Number(pieces[1]);
  if (!Number.isFinite(hours) || !Number.isFinite(minutes)) return null;
  return hours * 60 + minutes;
}

export function formatLocalTime(isoString, fallback = "--:--") {
  const minutes = parseLocalMinutes(isoString);
  if (minutes === null) return fallback;
  const hours = Math.floor(minutes / 60) % 24;
  const mins = Math.floor(minutes % 60);
  return `${String(hours).padStart(2, "0")}:${String(mins).padStart(2, "0")}`;
}

export function computeSkyState(weather, date = new Date()) {
  const clock = getLocalClock(weather.timezone, weather.utcOffsetSeconds, date);
  const season = getSeason(weather, date);
  let dayIndex = weather.daily.findIndex((day) => day.date === clock.dateKey);
  if (dayIndex < 0) dayIndex = weather.currentDayIndex;
  const day = weather.daily[dayIndex] || weather.daily[0] || null;
  const sunrise = parseLocalMinutes(day?.sunrise);
  const sunset = parseLocalMinutes(day?.sunset);
  const minutes = clock.minutes;
  let weights = { night: 0, dawn: 0, day: 0, dusk: 0 };
  let daylight = 0;
  let sunProgress = 0.5;
  let moonProgress = 0.5;

  if (sunrise === null || sunset === null) {
    const dayFlag = weather.current.isDay;
    weights[dayFlag ? "day" : "night"] = 1;
    daylight = dayFlag ? 1 : 0;
    sunProgress = clamp((minutes - 360) / 720, 0, 1);
    moonProgress = clamp(((minutes + 720) % 1440) / 720, 0, 1);
  } else if (sunset - sunrise > 60) {
    const dawnWeight = bell((minutes - sunrise) / 55);
    const duskWeight = bell((minutes - sunset) / 55);
    const rest = Math.max(0, 1 - dawnWeight - duskWeight);
    const inDay = minutes >= sunrise && minutes <= sunset;
    weights = { night: inDay ? 0 : rest, dawn: dawnWeight, day: inDay ? rest : 0, dusk: duskWeight };
    const sum = weights.night + weights.dawn + weights.day + weights.dusk;
    if (sum > 0) {
      weights.night /= sum;
      weights.dawn /= sum;
      weights.day /= sum;
      weights.dusk /= sum;
    }
    daylight = smoothstep(sunrise - 30, sunrise + 30, minutes) * (1 - smoothstep(sunset - 30, sunset + 30, minutes));
    sunProgress = clamp((minutes - sunrise) / (sunset - sunrise), 0, 1);
    const nightLength = Math.max(60, 1440 - (sunset - sunrise));
    let nightElapsed;
    if (minutes > sunset) nightElapsed = minutes - sunset;
    else if (minutes < sunrise) nightElapsed = minutes + 1440 - sunset;
    else nightElapsed = minutes < sunrise + 30 ? 0 : minutes > sunset - 30 ? nightLength : nightLength / 2;
    moonProgress = clamp(nightElapsed / nightLength, 0, 1);
  } else {
    const polarDay = Boolean(weather.current.isDay);
    weights[polarDay ? "day" : "night"] = 1;
    daylight = polarDay ? 1 : 0;
    sunProgress = clamp((minutes % 1440) / 1440, 0, 1);
    moonProgress = sunProgress;
  }

  const nightFactor = weights.night + weights.dawn * 0.42 + weights.dusk * 0.42;
  return {
    clock,
    season,
    day,
    sunrise,
    sunset,
    weights,
    daylight,
    sunProgress,
    moonProgress,
    isNight: nightFactor > 0.6,
    nightFactor
  };
}

export function getSkyPalette(weather, skyState) {
  const paletteSet = SKY_PALETTES[weather.current.info.palette] || SKY_PALETTES.clear;
  const result = {};
  const keys = Object.keys(paletteSet.day);
  for (const key of keys) {
    const total = { r: 0, g: 0, b: 0 };
    for (const phase of PHASES) {
      const weight = skyState.weights[phase] || 0;
      const color = hexToRgb(paletteSet[phase][key]);
      total.r += color.r * weight;
      total.g += color.g * weight;
      total.b += color.b * weight;
    }
    result[key] = rgbToHex(total);
  }
  return result;
}

export function getLighting(skyState, paletteClass) {
  const phase = { tint: { r: 0, g: 0, b: 0 }, mix: 0, dim: 0, desat: 0, fog: 0 };
  for (const name of PHASES) {
    const weight = skyState.weights[name] || 0;
    const light = PHASE_LIGHT[name];
    const tint = hexToRgb(light.tint);
    phase.tint.r += tint.r * weight;
    phase.tint.g += tint.g * weight;
    phase.tint.b += tint.b * weight;
    phase.mix += light.mix * weight;
    phase.dim += light.dim * weight;
    phase.desat += light.desat * weight;
    phase.fog += light.fog * weight;
  }
  const weatherLight = WEATHER_LIGHT[paletteClass] || WEATHER_LIGHT.clear;
  return {
    tint: rgbToHex(phase.tint),
    mix: phase.mix,
    dim: phase.dim * weatherLight.dim,
    desat: clamp(phase.desat + weatherLight.desat, 0, 1),
    fog: clamp(phase.fog + weatherLight.fog, 0, 1),
    cloud: weatherLight.cloud
  };
}

export function getTerrainColors(season, lighting) {
  const base = SEASON_COLORS[season] || SEASON_COLORS.spring;
  const result = {};
  const extraKeys = ["snow", "snowShade", "note"];
  for (const key of Object.keys(base)) {
    result[key] = extraKeys.includes(key) ? base[key] : tintHex(base[key], lighting.tint, lighting.mix, lighting.dim, lighting.desat);
  }
  return result;
}

export function getSceneIntensity(weather) {
  const current = weather.current;
  const code = current.code;
  const scene = current.info.scene;
  if (scene === "storm") return 0.95;
  if (scene === "snow") {
    if (code === 75 || code === 86) return 1;
    if (code === 73) return 0.68;
    if (code === 71 || code === 85) return 0.48;
    return 0.4;
  }
  if (scene === "sleet") return 0.55;
  if (scene === "drizzle") return clamp(0.28 + current.precipitation * 0.08, 0.25, 0.5);
  if (scene === "rain") {
    if (code === 65 || code === 82) return 1;
    if (code === 63 || code === 81) return 0.72;
    return clamp(0.42 + current.precipitation * 0.05, 0.38, 0.68);
  }
  if (scene === "fog") return 0.8;
  return 0;
}

export function buildSceneSnapshot(weather, date = new Date()) {
  const sky = computeSkyState(weather, date);
  const paletteClass = weather.current.info.palette;
  const palette = getSkyPalette(weather, sky);
  const lighting = getLighting(sky, paletteClass);
  const terrain = getTerrainColors(sky.season, lighting);
  return {
    sky,
    palette,
    paletteClass,
    lighting,
    terrain,
    season: sky.season,
    scene: weather.current.info.scene,
    intensity: getSceneIntensity(weather),
    isNight: sky.isNight,
    nightFactor: sky.nightFactor,
    windSpeed: weather.current.windSpeed,
    windDirection: weather.current.windDirection,
    windGusts: weather.current.windGusts,
    cloudCover: weather.current.cloudCover,
    precipitation: weather.current.precipitation,
    snowfall: weather.current.snowfall,
    temperature: weather.current.temperature,
    humidity: weather.current.humidity,
    visibilityKm: weather.current.visibilityKm,
    uv: weather.current.uv,
    label: weather.current.info.label
  };
}

export function windDirectionLabel(degrees) {
  const directions = ["N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE", "S", "SSO", "SO", "OSO", "O", "ONO", "NO", "NNO"];
  const normalized = ((Number(degrees) % 360) + 360) % 360;
  return directions[Math.round(normalized / 22.5) % 16];
}

export function uvLevel(uv) {
  if (uv < 3) return { label: "Faible", level: 0 };
  if (uv < 6) return { label: "Modéré", level: 1 };
  if (uv < 8) return { label: "Élevé", level: 2 };
  if (uv < 11) return { label: "Très élevé", level: 3 };
  return { label: "Extrême", level: 4 };
}

export function pressureTrend(pressure) {
  if (pressure >= 1020) return "Anticyclone";
  if (pressure <= 1000) return "Dépression";
  return "Pression stable";
}

export function humidityLabel(humidity) {
  if (humidity < 30) return "Air sec";
  if (humidity < 60) return "Humidité confortable";
  if (humidity < 80) return "Air humide";
  return "Air très humide";
}

export function formatDayLabel(dateString, index, timezone, currentDateKey) {
  if (dateString === currentDateKey) return "Aujourd'hui";
  if (index === 1) return "Demain";
  try {
    const date = new Date(`${dateString}T12:00:00Z`);
    return new Intl.DateTimeFormat("fr-FR", { weekday: "long", timeZone: "UTC" }).format(date);
  } catch (error) {
    return dateString;
  }
}

export function formatShortDay(dateString) {
  try {
    const date = new Date(`${dateString}T12:00:00Z`);
    return new Intl.DateTimeFormat("fr-FR", { weekday: "short", timeZone: "UTC" }).format(date).replace(".", "");
  } catch (error) {
    return dateString;
  }
}

export function getHourLabel(timeString) {
  const minutes = parseLocalMinutes(timeString);
  if (minutes === null) return "--";
  return `${String(Math.floor(minutes / 60) % 24).padStart(2, "0")} h`;
}
