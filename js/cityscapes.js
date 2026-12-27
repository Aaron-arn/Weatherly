import { normalizeLabel } from "./cityscape-kit.js";
import { FRANCE_SCENES } from "./city-france.js";
import { EUROPE_SCENES } from "./city-europe.js";
import { AMERICAS_SCENES } from "./city-americas.js";
import { AFRICA_SCENES } from "./city-africa.js";
import { ASIA_SCENES } from "./city-asia.js";
import { OCEANIA_SCENES } from "./city-oceania.js";

export const CITY_SCENES = [
  ...FRANCE_SCENES,
  ...EUROPE_SCENES,
  ...AMERICAS_SCENES,
  ...AFRICA_SCENES,
  ...ASIA_SCENES,
  ...OCEANIA_SCENES
];

export const BIOMES = {
  mild: {
    winter: {
      foliage1: "#5f8263",
      foliage2: "#7a9a6f",
      foliage3: "#47684f",
      foliageLight: "#a9c193",
      trunk: "#5d4a3e",
      trunkDark: "#3f322b",
      grass1: "#7f986b",
      grass2: "#5d7756",
      blossom: "#e9c9c3",
      blossom2: "#cf9d94",
      flower1: "#e8dcc0",
      flower2: "#d7a98f",
      flower3: "#c9c3dd",
      autumn1: "#b98a55",
      autumn2: "#cfa86a",
      autumn3: "#96684a",
      water1: "#7fb9d4",
      water2: "#4d8cae",
      path: "#cfc6b4"
    }
  },
  tropical: {
    base: {
      foliage1: "#2f8f52",
      foliage2: "#46a35c",
      foliage3: "#1f6e48",
      foliageLight: "#8ed07f",
      trunk: "#6b5238",
      trunkDark: "#44321f",
      grass1: "#4fa552",
      grass2: "#2f7d49",
      blossom: "#ffd3e2",
      blossom2: "#ff8fb8",
      flower1: "#ffe27a",
      flower2: "#ff9f68",
      flower3: "#fff6da",
      autumn1: "#d7a247",
      autumn2: "#e7c15b",
      autumn3: "#bd7a3d",
      water1: "#4fb6c4",
      water2: "#2a86a6",
      path: "#d8c9a5"
    }
  },
  subtropical: {
    base: {
      foliage1: "#3d8f55",
      foliage2: "#5da562",
      foliage3: "#2a6f4b",
      foliageLight: "#9fd18b",
      trunk: "#65503c",
      trunkDark: "#423225",
      grass1: "#5aa557",
      grass2: "#377f4c",
      blossom: "#ffd0de",
      blossom2: "#f591b6",
      flower1: "#ffe27a",
      flower2: "#ff9f68",
      flower3: "#fff6da",
      autumn1: "#d09a52",
      autumn2: "#ddb566",
      autumn3: "#b07a49",
      water1: "#52b3c1",
      water2: "#2c82a1",
      path: "#d4c5a3"
    }
  },
  mediterranean: {
    base: {
      foliage1: "#6e8c4c",
      foliage2: "#8ba45d",
      foliage3: "#4c6a42",
      foliageLight: "#bccf8e",
      trunk: "#6a513c",
      trunkDark: "#453325",
      grass1: "#a3a25e",
      grass2: "#7c814c",
      blossom: "#f3c7d2",
      blossom2: "#e59cb0",
      flower1: "#f3d97c",
      flower2: "#e79a6a",
      flower3: "#f4ead0",
      autumn1: "#c98f44",
      autumn2: "#d8ae5c",
      autumn3: "#a7663c",
      water1: "#4fa8c4",
      water2: "#2c7fa3",
      path: "#d9c7a2"
    }
  },
  desert: {
    base: {
      foliage1: "#4f8a52",
      foliage2: "#6ca55f",
      foliage3: "#356a48",
      foliageLight: "#a3c98a",
      trunk: "#7a5a3a",
      trunkDark: "#4d3723",
      grass1: "#b3a35e",
      grass2: "#8a7a45",
      blossom: "#f2c4b6",
      blossom2: "#e29a84",
      flower1: "#f2d27a",
      flower2: "#e7965f",
      flower3: "#f5ead2",
      autumn1: "#c9924a",
      autumn2: "#dab262",
      autumn3: "#a96a3f",
      water1: "#4aa6b8",
      water2: "#2b7d97",
      path: "#dcc088"
    }
  }
};

function distanceKm(lat1, lon1, lat2, lon2) {
  const toRad = (deg) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function findCityScene(city) {
  if (!city) return null;
  const label = normalizeLabel(city.name);
  const code = String(city.countryCode || "").toUpperCase();
  for (const scene of CITY_SCENES) {
    if (!scene.names.includes(label)) continue;
    if (code && scene.country && scene.country !== code) continue;
    return scene;
  }
  if (!code) {
    const latitude = Number(city.latitude);
    const longitude = Number(city.longitude);
    if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) return null;
    let best = null;
    let bestDistance = Infinity;
    for (const scene of CITY_SCENES) {
      const distance = distanceKm(latitude, longitude, scene.lat, scene.lon);
      if (distance <= (scene.radius || 12) && distance < bestDistance) {
        best = scene;
        bestDistance = distance;
      }
    }
    return best;
  }
  return null;
}
