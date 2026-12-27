import { buildSceneSnapshot, getLocalClock, SEASON_LABELS, windDirectionLabel, uvLevel } from "./weather.js";

function capitalize(text) {
  return text ? text.charAt(0).toUpperCase() + text.slice(1) : "";
}

function pad(value) {
  return String(value).padStart(2, "0");
}

function convertTemperature(celsius, units) {
  return units === "f" ? (celsius * 9) / 5 + 32 : celsius;
}

function formatTemp(celsius, units) {
  return `${Math.round(convertTemperature(celsius, units))}°`;
}

function phaseLabel(sky) {
  const weights = sky.weights;
  let best = "day";
  let value = weights.day;
  for (const key of ["night", "dawn", "dusk"]) {
    if (weights[key] > value) {
      best = key;
      value = weights[key];
    }
  }
  return { night: "Nuit", dawn: "Aube", day: "Journée", dusk: "Crépuscule" }[best];
}

export class ImmersiveController {
  constructor({ landscape, audio, onClose, onOpen, onVolumeChange }) {
    this.landscape = landscape;
    this.audio = audio;
    this.onClose = onClose;
    this.onOpen = onOpen;
    this.onVolumeChange = onVolumeChange;
    this.root = document.getElementById("immersive");
    this.ui = document.getElementById("immersive-ui");
    this.refs = {
      city: document.getElementById("immersive-city"),
      clock: document.getElementById("immersive-clock"),
      country: document.getElementById("immersive-country"),
      kicker: document.getElementById("immersive-season"),
      chipIcon: document.getElementById("immersive-chip-icon"),
      chipText: document.getElementById("immersive-chip-text"),
      temp: document.getElementById("immersive-temp"),
      degree: this.root.querySelector(".immersive-degree"),
      icon: document.getElementById("immersive-weather-icon"),
      condition: document.getElementById("immersive-condition"),
      feels: document.getElementById("immersive-feels"),
      stats: document.getElementById("immersive-stats"),
      soundToggle: document.getElementById("sound-toggle"),
      soundIcon: document.getElementById("sound-icon"),
      soundBars: document.getElementById("sound-bars"),
      volumeSlider: document.getElementById("volume-slider"),
      infoToggle: document.getElementById("info-toggle"),
      infoIcon: document.getElementById("info-icon"),
      infoLabel: document.getElementById("info-label"),
      fullscreenBtn: document.getElementById("fullscreen-btn"),
      fullscreenIcon: document.getElementById("fullscreen-icon"),
      fullscreenLabel: document.getElementById("fullscreen-label"),
      backBtn: document.getElementById("back-btn"),
      toast: document.getElementById("immersive-toast")
    };
    this.isOpen = false;
    this.infoHidden = false;
    this.soundOn = false;
    this.weather = null;
    this.city = null;
    this.audioScene = null;
    this.units = "c";
    this.clockTimer = null;
    this.closeTimer = null;
    this.toastTimer = null;
    this.clockTicks = 0;
    this.kickerTicks = 0;
    this.lastDayKey = null;
    this.formatters = null;
    this.handleFullscreenChange = () => this.updateFullscreenState();
    this.handleKeydown = (event) => {
      if (!this.isOpen || event.key !== "Escape") return;
      if (document.fullscreenElement || document.webkitFullscreenElement) return;
      this.close();
    };
    document.addEventListener("fullscreenchange", this.handleFullscreenChange);
    document.addEventListener("webkitfullscreenchange", this.handleFullscreenChange);
    document.addEventListener("keydown", this.handleKeydown);
    this.bindEvents();
  }

  bindEvents() {
    this.refs.backBtn.addEventListener("click", () => this.close());
    this.refs.infoToggle.addEventListener("click", () => this.setInfoHidden(!this.infoHidden));
    this.refs.fullscreenBtn.addEventListener("click", () => this.toggleFullscreen());
    this.refs.soundToggle.addEventListener("click", () => this.toggleSound());
    this.refs.volumeSlider.addEventListener("input", () => {
      const volume = Number(this.refs.volumeSlider.value) / 100;
      this.applyVolume(volume, true);
    });
    this.root.addEventListener("pointerdown", () => this.audio.resumeIfNeeded());
  }

  setUnits(units) {
    this.units = units === "f" ? "f" : "c";
    if (this.weather && this.city) this.renderContent();
  }

  setVolume(volume, notify = false) {
    this.applyVolume(volume, notify);
  }

  applyVolume(volume, notify) {
    const clamped = Math.min(1, Math.max(0, Number(volume) || 0));
    const percent = Math.round(clamped * 100);
    this.refs.volumeSlider.value = String(percent);
    this.refs.volumeSlider.style.setProperty("--fill", `${percent}%`);
    this.audio.setVolume(clamped);
    if (notify && typeof this.onVolumeChange === "function") this.onVolumeChange(clamped);
  }

  setSoundState(enabled) {
    this.soundOn = enabled;
    this.refs.soundToggle.setAttribute("aria-pressed", String(enabled));
    this.refs.soundToggle.setAttribute("aria-label", enabled ? "Couper l'ambiance sonore" : "Activer l'ambiance sonore");
    this.refs.soundToggle.title = enabled ? "Couper l'ambiance sonore" : "Activer l'ambiance sonore";
    this.refs.soundIcon.setAttribute("href", enabled ? "#i-volume-on" : "#i-volume-off");
    this.refs.soundBars.classList.toggle("is-active", enabled);
  }

  async toggleSound() {
    if (this.soundOn) {
      this.audio.disable();
      this.setSoundState(false);
      return;
    }
    try {
      this.updateAudioScene();
      await this.audio.enable(this.audioScene);
      this.setSoundState(true);
    } catch (error) {
      this.setSoundState(false);
      this.showToast(error.message || "L'ambiance sonore n'a pas pu démarrer.");
    }
  }

  showToast(message) {
    this.refs.toast.textContent = message;
    this.refs.toast.hidden = false;
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => {
      this.refs.toast.hidden = true;
      this.toastTimer = null;
    }, 3200);
  }

  updateAudioScene() {
    if (!this.weather) return;
    const snapshot = buildSceneSnapshot(this.weather, new Date());
    const scene = this.landscape.cityScene;
    if (scene) {
      snapshot.city = { water: Boolean(scene.reflectionX) };
    }
    this.audioScene = snapshot;
    this.audio.setScene(snapshot);
  }

  open(weather, city, originElement) {
    if (this.closeTimer) {
      clearTimeout(this.closeTimer);
      this.closeTimer = null;
    }
    const rect = originElement && originElement.getBoundingClientRect ? originElement.getBoundingClientRect() : null;
    const originX = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
    const originY = rect ? rect.top + rect.height / 2 : window.innerHeight / 2;
    this.root.style.setProperty("--origin-x", `${originX.toFixed(0)}px`);
    this.root.style.setProperty("--origin-y", `${originY.toFixed(0)}px`);
    this.weather = weather;
    this.city = city;
    this.setInfoHidden(false);
    this.renderContent();
    this.root.classList.remove("is-open");
    this.root.setAttribute("aria-hidden", "false");
    document.body.classList.add("is-immersive-open");
    void this.root.offsetWidth;
    this.root.classList.add("is-open");
    this.isOpen = true;
    this.landscape.update(weather, city);
    this.landscape.start();
    this.updateAudioScene();
    this.startClock();
    if (typeof this.onOpen === "function") this.onOpen();
    window.setTimeout(() => {
      if (this.isOpen) this.root.focus({ preventScroll: true });
    }, 420);
  }

  close() {
    if (!this.isOpen) return;
    this.isOpen = false;
    if (this.soundOn) {
      this.audio.disable();
      this.setSoundState(false);
    }
    if (document.fullscreenElement || document.webkitFullscreenElement) {
      this.exitFullscreen();
    }
    this.root.classList.remove("is-open");
    this.root.setAttribute("aria-hidden", "true");
    document.body.classList.remove("is-immersive-open");
    this.stopClock();
    this.refs.toast.hidden = true;
    if (this.closeTimer) clearTimeout(this.closeTimer);
    this.closeTimer = setTimeout(() => {
      this.closeTimer = null;
      if (!this.isOpen) this.landscape.stop();
    }, 860);
    if (typeof this.onClose === "function") this.onClose();
  }

  setInfoHidden(hidden) {
    this.infoHidden = hidden;
    this.ui.classList.toggle("is-info-hidden", hidden);
    this.refs.infoToggle.setAttribute("aria-pressed", String(hidden));
    this.refs.infoToggle.setAttribute("aria-label", hidden ? "Afficher les informations" : "Masquer les informations");
    this.refs.infoLabel.textContent = hidden ? "Afficher les infos" : "Masquer les infos";
    this.refs.infoIcon.setAttribute("href", hidden ? "#i-eye" : "#i-eye-off");
  }

  async toggleFullscreen() {
    const target = this.root;
    const activeElement = document.fullscreenElement || document.webkitFullscreenElement;
    try {
      if (activeElement) {
        await this.exitFullscreen();
        return;
      }
      const request = target.requestFullscreen || target.webkitRequestFullscreen;
      if (!request) {
        this.showToast("Le plein écran n'est pas disponible dans ce navigateur.");
        return;
      }
      await request.call(target);
    } catch (error) {
      this.showToast("Impossible de passer en plein écran.");
    }
  }

  exitFullscreen() {
    const exit = document.exitFullscreen || document.webkitExitFullscreen;
    if (!exit) return Promise.resolve();
    try {
      const result = exit.call(document);
      return result && typeof result.catch === "function" ? result.catch(() => {}) : Promise.resolve();
    } catch (error) {
      return Promise.resolve();
    }
  }

  updateFullscreenState() {
    const active = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
    this.refs.fullscreenLabel.textContent = active ? "Quitter le plein écran" : "Plein écran";
    this.refs.fullscreenIcon.setAttribute("href", active ? "#i-compress" : "#i-expand");
    this.refs.fullscreenBtn.setAttribute("aria-label", active ? "Quitter le plein écran" : "Passer en plein écran");
  }

  updateContent(weather, city) {
    this.weather = weather;
    this.city = city;
    this.renderContent();
    if (this.isOpen) {
      this.landscape.update(weather, city);
      this.updateAudioScene();
    }
  }

  renderContent() {
    if (!this.weather || !this.city) return;
    const current = this.weather.current;
    const snapshot = buildSceneSnapshot(this.weather, new Date());
    const location = [this.city.admin1, this.city.country].filter(Boolean).join(", ");
    this.refs.city.textContent = this.city.name;
    this.refs.country.textContent = location || "Heure locale";
    this.refs.kicker.textContent = `${SEASON_LABELS[snapshot.season]} · ${phaseLabel(snapshot.sky)}`;
    this.refs.chipIcon.setAttribute("href", `#w-${current.icon}`);
    this.refs.chipText.textContent = current.info.label;
    this.refs.icon.setAttribute("href", `#w-${current.icon}`);
    this.refs.temp.textContent = String(Math.round(convertTemperature(current.temperature, this.units)));
    this.refs.degree.textContent = this.units === "f" ? "°F" : "°C";
    this.refs.condition.textContent = current.info.label;
    this.refs.feels.textContent = `Ressenti ${formatTemp(current.apparent, this.units)} · ${windDirectionLabel(current.windDirection)} ${Math.round(current.windSpeed)} km/h`;
    const uv = uvLevel(current.uv);
    const stats = [
      ["Vent", `${Math.round(current.windSpeed)} km/h · ${windDirectionLabel(current.windDirection)}`],
      ["Humidité", `${Math.round(current.humidity)} %`],
      ["Indice UV", `${current.uv.toFixed(1)} · ${uv.label}`],
      ["Pression", `${Math.round(current.pressure)} hPa`]
    ];
    this.refs.stats.innerHTML = stats.map(([label, value]) => `<div class="immersive-stat"><dt>${label}</dt><dd>${value}</dd></div>`).join("");
  }

  startClock() {
    this.stopClock();
    this.clockTicks = 0;
    this.kickerTicks = 20;
    this.lastDayKey = null;
    this.tickClock();
    this.clockTimer = setInterval(() => this.tickClock(), 1000);
  }

  stopClock() {
    if (this.clockTimer) clearInterval(this.clockTimer);
    this.clockTimer = null;
  }

  tickClock() {
    if (!this.weather) return;
    const now = new Date();
    const clock = getLocalClock(this.weather.timezone, this.weather.utcOffsetSeconds, now);
    const zone = this.weather.timezone || "UTC";
    let weekday = "";
    let month = "";
    try {
      if (!this.formatters || this.formatters.zone !== zone) {
        this.formatters = {
          zone,
          weekday: new Intl.DateTimeFormat("fr-FR", { timeZone: zone, weekday: "long" }),
          month: new Intl.DateTimeFormat("fr-FR", { timeZone: zone, month: "long" })
        };
      }
      weekday = this.formatters.weekday.format(now);
      month = this.formatters.month.format(now);
    } catch (error) {
      weekday = "";
      month = "";
    }
    const datePart = [capitalize(weekday), clock.day, month].filter(Boolean).join(" ");
    this.refs.clock.textContent = `${datePart} · ${pad(clock.hour)}:${pad(clock.minute)}`;
    this.kickerTicks += 1;
    if (this.lastDayKey !== clock.dateKey || this.kickerTicks >= 20) {
      this.lastDayKey = clock.dateKey;
      this.kickerTicks = 0;
      const snapshot = buildSceneSnapshot(this.weather, now);
      const kicker = `${SEASON_LABELS[snapshot.season]} · ${phaseLabel(snapshot.sky)}`;
      if (this.refs.kicker.textContent !== kicker) this.refs.kicker.textContent = kicker;
    }
    this.clockTicks += 1;
    if (this.clockTicks % 30 === 0 && this.soundOn) this.updateAudioScene();
  }
}
