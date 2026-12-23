const PREFERENCES_KEY = "weatherly.preferences";
const FAVORITES_KEY = "weatherly.favorites";
const LAST_CITY_KEY = "weatherly.lastCity";

const DEFAULT_PREFERENCES = {
  theme: null,
  units: "c",
  volume: 0.55
};

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (error) {
    return fallback;
  }
}

function writeJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    return false;
  }
}

export function loadPreferences() {
  const stored = readJson(PREFERENCES_KEY, {});
  const theme = stored.theme === "light" || stored.theme === "dark" ? stored.theme : null;
  const units = stored.units === "f" ? "f" : "c";
  const volume = Number.isFinite(Number(stored.volume)) ? Math.min(1, Math.max(0, Number(stored.volume))) : DEFAULT_PREFERENCES.volume;
  return { theme, units, volume };
}

export function savePreferences(preferences) {
  const theme = preferences.theme === "light" || preferences.theme === "dark" ? preferences.theme : null;
  return writeJson(PREFERENCES_KEY, {
    theme,
    units: preferences.units === "f" ? "f" : "c",
    volume: Math.min(1, Math.max(0, Number(preferences.volume) || 0))
  });
}

export function loadFavorites() {
  const stored = readJson(FAVORITES_KEY, []);
  if (!Array.isArray(stored)) return [];
  return stored.filter((city) => city && typeof city.name === "string" && Number.isFinite(Number(city.latitude)) && Number.isFinite(Number(city.longitude))).slice(0, 12);
}

export function saveFavorites(favorites) {
  return writeJson(FAVORITES_KEY, favorites.slice(0, 12));
}

export function loadLastCity() {
  const city = readJson(LAST_CITY_KEY, null);
  if (!city || typeof city.name !== "string" || !Number.isFinite(Number(city.latitude)) || !Number.isFinite(Number(city.longitude))) return null;
  return city;
}

export function saveLastCity(city) {
  return writeJson(LAST_CITY_KEY, city);
}

export function cityKey(city) {
  return `${Number(city.latitude).toFixed(3)},${Number(city.longitude).toFixed(3)}`;
}
