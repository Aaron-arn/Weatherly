function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

export class Soundscape {
  constructor() {
    this.context = null;
    this.master = null;
    this.layers = {};
    this.buses = {};
    this.enabled = false;
    this.volume = 0.55;
    this.scene = null;
    this.timers = new Set();
    this.fadeTimer = null;
    this.whiteBuffer = null;
    this.brownBuffer = null;
    this.visibilityHandler = () => this.handleVisibility();
    document.addEventListener("visibilitychange", this.visibilityHandler);
  }

  get supported() {
    return Boolean(window.AudioContext || window.webkitAudioContext);
  }

  currentMasterLevel() {
    return Math.min(1.05, this.volume * 1.25);
  }

  resumeIfNeeded() {
    if (!this.enabled || !this.context || document.hidden) return;
    if (this.context.state !== "running") this.context.resume().catch(() => {});
  }

  setVolume(value) {
    this.volume = clamp(Number(value) || 0, 0, 1);
    if (this.master && this.context) {
      this.master.gain.setTargetAtTime(this.currentMasterLevel(), this.context.currentTime, 0.12);
    }
  }

  setScene(scene) {
    this.scene = scene;
    if (this.enabled && this.context && !document.hidden) this.applyScene(scene, false);
  }

  async enable(scene) {
    if (!this.supported) throw new Error("La Web Audio API n'est pas disponible dans ce navigateur.");
    if (scene) this.scene = scene;
    if (!this.context) this.ensureGraph();
    if (this.fadeTimer) {
      clearTimeout(this.fadeTimer);
      this.fadeTimer = null;
    }
    this.enabled = true;
    this.applyScene(this.scene, true);
    this.fadeMaster(this.currentMasterLevel(), 0.7);
    this.startSchedulers();
    if (this.context.state !== "running") {
      try {
        await this.context.resume();
      } catch (error) {}
    }
    if (this.context.state !== "running") {
      await new Promise((resolve) => setTimeout(resolve, 140));
      try {
        await this.context.resume();
      } catch (error) {}
    }
    if (this.context.state !== "running") {
      this.enabled = false;
      this.clearTimers();
      this.fadeMaster(0, 0.2);
      throw new Error("Le navigateur a bloqué le son. Touchez l'écran puis réessayez.");
    }
  }

  disable() {
    this.enabled = false;
    this.clearTimers();
    if (!this.context) return;
    this.fadeMaster(0, 0.55);
    if (this.fadeTimer) clearTimeout(this.fadeTimer);
    this.fadeTimer = setTimeout(() => {
      this.fadeTimer = null;
      if (!this.enabled && this.context && this.context.state === "running") {
        this.context.suspend().catch(() => {});
      }
    }, 1150);
  }

  handleVisibility() {
    if (!this.context) return;
    if (document.hidden) {
      this.clearTimers();
      if (this.context.state === "running") this.context.suspend().catch(() => {});
      return;
    }
    if (this.enabled) {
      this.context.resume().then(() => {
        if (!this.enabled || document.hidden) return;
        this.applyScene(this.scene, true);
        this.startSchedulers();
      }).catch(() => {});
    }
  }

  fadeMaster(level, duration) {
    if (!this.master || !this.context) return;
    const now = this.context.currentTime;
    const gain = this.master.gain;
    gain.cancelScheduledValues(now);
    gain.setTargetAtTime(level, now, Math.max(0.04, duration / 3));
  }

  ensureGraph() {
    const AudioConstructor = window.AudioContext || window.webkitAudioContext;
    this.context = new AudioConstructor({ latencyHint: "playback" });
    const context = this.context;
    this.master = context.createGain();
    this.master.gain.value = 0;
    const compressor = context.createDynamicsCompressor();
    compressor.threshold.value = -11;
    compressor.knee.value = 16;
    compressor.ratio.value = 3.2;
    compressor.attack.value = 0.012;
    compressor.release.value = 0.3;
    const limiter = context.createDynamicsCompressor();
    limiter.threshold.value = -4;
    limiter.knee.value = 2;
    limiter.ratio.value = 20;
    limiter.attack.value = 0.002;
    limiter.release.value = 0.12;
    this.master.connect(compressor);
    compressor.connect(limiter);
    limiter.connect(context.destination);
    this.whiteBuffer = this.createNoiseBuffer("white");
    this.brownBuffer = this.createNoiseBuffer("brown");
    this.buildLayers();
  }

  createNoiseBuffer(kind) {
    const context = this.context;
    const length = Math.floor(context.sampleRate * 4);
    const buffer = context.createBuffer(2, length, context.sampleRate);
    for (let channel = 0; channel < buffer.numberOfChannels; channel += 1) {
      const data = buffer.getChannelData(channel);
      if (kind === "brown") {
        let last = 0;
        for (let index = 0; index < length; index += 1) {
          const white = Math.random() * 2 - 1;
          last = (last + 0.02 * white) / 1.02;
          data[index] = clamp(last * 3.4, -1, 1);
        }
      } else {
        for (let index = 0; index < length; index += 1) {
          data[index] = (Math.random() * 2 - 1) * 0.7;
        }
      }
    }
    return buffer;
  }

  createLoopSource(buffer) {
    const source = this.context.createBufferSource();
    source.buffer = buffer;
    source.loop = true;
    return source;
  }

  addNoiseLayer(name, buffer, buildChain) {
    const context = this.context;
    const source = this.createLoopSource(buffer);
    const gain = context.createGain();
    gain.gain.value = 0;
    gain.connect(this.master);
    const modulation = context.createGain();
    modulation.gain.value = 1;
    modulation.connect(gain);
    const filter = buildChain(source, modulation);
    source.start();
    this.layers[name] = { gain, filter, target: 0 };
  }

  addModulation(targetParam, frequency, depth) {
    const context = this.context;
    const oscillator = context.createOscillator();
    oscillator.type = "sine";
    oscillator.frequency.value = frequency;
    const depthNode = context.createGain();
    depthNode.gain.value = depth;
    oscillator.connect(depthNode);
    depthNode.connect(targetParam);
    oscillator.start();
  }

  buildLayers() {
    const context = this.context;
    this.addNoiseLayer("wind", this.brownBuffer, (source, output) => {
      const filter = context.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value = 320;
      filter.Q.value = 0.55;
      source.connect(filter);
      filter.connect(output);
      this.addModulation(output.gain, 0.07, 0.13);
      return filter;
    });

    this.addNoiseLayer("traffic", this.brownBuffer, (source, output) => {
      const filter = context.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 230;
      filter.Q.value = 0.5;
      source.connect(filter);
      filter.connect(output);
      this.addModulation(output.gain, 0.06, 0.22);
      return filter;
    });

    this.addNoiseLayer("murmur", this.whiteBuffer, (source, output) => {
      const band = context.createBiquadFilter();
      band.type = "bandpass";
      band.frequency.value = 620;
      band.Q.value = 0.4;
      const low = context.createBiquadFilter();
      low.type = "lowpass";
      low.frequency.value = 1700;
      source.connect(band);
      band.connect(low);
      low.connect(output);
      this.addModulation(output.gain, 0.13, 0.24);
      return band;
    });

    this.addNoiseLayer("waves", this.whiteBuffer, (source, output) => {
      const band = context.createBiquadFilter();
      band.type = "bandpass";
      band.frequency.value = 430;
      band.Q.value = 0.45;
      const low = context.createBiquadFilter();
      low.type = "lowpass";
      low.frequency.value = 1500;
      source.connect(band);
      band.connect(low);
      low.connect(output);
      this.addModulation(output.gain, 0.11, 0.3);
      this.addModulation(output.gain, 0.23, 0.16);
      return band;
    });

    this.addNoiseLayer("breeze", this.whiteBuffer, (source, output) => {
      const band = context.createBiquadFilter();
      band.type = "bandpass";
      band.frequency.value = 1050;
      band.Q.value = 0.6;
      const high = context.createBiquadFilter();
      high.type = "highpass";
      high.frequency.value = 420;
      source.connect(band);
      band.connect(high);
      high.connect(output);
      this.addModulation(output.gain, 0.11, 0.04);
      return band;
    });

    this.addNoiseLayer("rain", this.whiteBuffer, (source, output) => {
      const high = context.createBiquadFilter();
      high.type = "highpass";
      high.frequency.value = 1050;
      const low = context.createBiquadFilter();
      low.type = "lowpass";
      low.frequency.value = 6200;
      source.connect(high);
      high.connect(low);
      low.connect(output);
      this.addModulation(output.gain, 0.16, 0.035);
      return high;
    });

    this.addNoiseLayer("rainHigh", this.whiteBuffer, (source, output) => {
      const band = context.createBiquadFilter();
      band.type = "bandpass";
      band.frequency.value = 2900;
      band.Q.value = 0.55;
      source.connect(band);
      band.connect(output);
      return band;
    });

    this.addNoiseLayer("rainLow", this.brownBuffer, (source, output) => {
      const filter = context.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 480;
      filter.Q.value = 0.4;
      source.connect(filter);
      filter.connect(output);
      return filter;
    });

    this.addNoiseLayer("leaves", this.whiteBuffer, (source, output) => {
      const high = context.createBiquadFilter();
      high.type = "highpass";
      high.frequency.value = 1900;
      const band = context.createBiquadFilter();
      band.type = "bandpass";
      band.frequency.value = 3400;
      band.Q.value = 0.5;
      source.connect(high);
      high.connect(band);
      band.connect(output);
      this.addModulation(output.gain, 0.19, 0.02);
      return band;
    });

    this.addNoiseLayer("cold", this.brownBuffer, (source, output) => {
      const filter = context.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 175;
      filter.Q.value = 0.5;
      source.connect(filter);
      filter.connect(output);
      this.addModulation(output.gain, 0.05, 0.03);
      return filter;
    });

    const cricketGain = context.createGain();
    cricketGain.gain.value = 0;
    cricketGain.connect(this.master);
    const cricketSpecs = [
      { frequency: 4150, lfoRate: 25, level: 0.5 },
      { frequency: 4580, lfoRate: 20, level: 0.34 }
    ];
    for (const spec of cricketSpecs) {
      const oscillator = context.createOscillator();
      oscillator.type = "triangle";
      oscillator.frequency.value = spec.frequency;
      const amplitude = context.createGain();
      amplitude.gain.value = 0.5;
      const pulse = context.createOscillator();
      pulse.type = "sawtooth";
      pulse.frequency.value = spec.lfoRate;
      const pulseDepth = context.createGain();
      pulseDepth.gain.value = 0.5;
      pulse.connect(pulseDepth);
      pulseDepth.connect(amplitude.gain);
      const tone = context.createBiquadFilter();
      tone.type = "bandpass";
      tone.frequency.value = spec.frequency;
      tone.Q.value = 1.4;
      const level = context.createGain();
      level.gain.value = spec.level;
      oscillator.connect(amplitude);
      amplitude.connect(tone);
      tone.connect(level);
      level.connect(cricketGain);
      oscillator.start();
      pulse.start();
    }
    this.layers.crickets = { gain: cricketGain, filter: null, target: 0 };

    for (const [name, level] of [["birds", 0], ["gulls", 0], ["drops", 0], ["thunder", 0]]) {
      const bus = context.createGain();
      bus.gain.value = level;
      bus.connect(this.master);
      this.buses[name] = bus;
    }
  }

  setLayerTarget(name, value, constant) {
    const layer = this.layers[name];
    if (!layer) return;
    const safeValue = Math.max(0, value);
    layer.target = safeValue;
    layer.gain.gain.setTargetAtTime(safeValue, this.context.currentTime, constant);
  }

  setBusTarget(name, value, constant) {
    const bus = this.buses[name];
    if (!bus) return;
    bus.gain.setTargetAtTime(Math.max(0, value), this.context.currentTime, constant);
  }

  shouldBirds() {
    const scene = this.scene;
    if (!scene) return false;
    const fair = scene.scene === "clear" || scene.scene === "partly" || scene.scene === "cloudy";
    const birdSeason = scene.season === "spring" || scene.season === "summer" || scene.season === "autumn";
    return fair && birdSeason && scene.nightFactor < 0.45 && scene.cloudCover < 88;
  }

  shouldGulls() {
    const scene = this.scene;
    if (!scene || !scene.city || !scene.city.water) return false;
    const fair = scene.scene === "clear" || scene.scene === "partly" || scene.scene === "cloudy";
    return fair && scene.nightFactor < 0.5 && (scene.cloudCover ?? 0) < 90;
  }

  isRainLike(sceneName = this.scene?.scene) {
    return sceneName === "drizzle" || sceneName === "rain" || sceneName === "storm" || sceneName === "sleet";
  }

  isStorm(sceneName = this.scene?.scene) {
    return sceneName === "storm";
  }

  applyScene(scene, immediate) {
    if (!this.context || !scene) return;
    const constant = immediate ? 0.45 : 1.7;
    const sceneName = scene.scene;
    const night = scene.nightFactor;
    const daytime = 1 - night;
    const season = scene.season;
    const intensity = scene.intensity || 0;
    const windNorm = clamp((scene.windSpeed || 0) / 55, 0, 1.4);
    const rainLike = this.isRainLike(sceneName);
    const storm = this.isStorm(sceneName);
    const snowLike = sceneName === "snow" || sceneName === "sleet";
    const fogLike = sceneName === "fog";
    const fair = sceneName === "clear" || sceneName === "partly" || sceneName === "cloudy";

    const city = scene.city || null;
    const trafficLevel = city ? (night > 0.6 ? 0.19 : 0.29) * (storm ? 0.8 : 1) : 0;
    const murmurLevel = city ? (night > 0.6 ? 0.11 : 0.2) * (rainLike ? 0.7 : 1) : 0;
    const wavesLevel = city && city.water ? (0.15 + 0.15 * windNorm) * (night > 0.6 ? 0.85 : 1) : 0;

    let windLevel = 0.19 + 0.36 * windNorm + (storm ? 0.1 : 0) + (snowLike ? 0.04 : 0);
    if (night > 0.6) windLevel *= 0.86;
    let breezeLevel = fair ? 0.085 + 0.13 * windNorm + ((season === "spring" || season === "summer") ? 0.04 * daytime : 0) : 0.045 + 0.075 * windNorm;
    const seasonFoliage = season === "summer" ? 0.16 : season === "autumn" ? 0.15 : season === "spring" ? 0.13 : 0.06;
    let leavesLevel = (fair || fogLike) ? seasonFoliage * (0.45 + windNorm) * (fogLike ? 0.5 : 1) : 0.03;
    if (windNorm > 0.6) leavesLevel += 0.065;
    if (season === "winter" && !snowLike) leavesLevel *= 0.62;
    let coldLevel = 0.05 + (snowLike ? 0.17 : 0) + (season === "winter" ? 0.09 * daytime : 0) + (fogLike ? 0.11 : 0) + (storm ? 0.07 : 0);
    if (night > 0.6) coldLevel += 0.02;
    if (!city) {
      windLevel *= 1.35;
      breezeLevel *= 1.35;
      coldLevel *= 1.15;
    }

    const rainLevel = sceneName === "drizzle" ? 0.28 : sceneName === "rain" ? 0.3 + 0.48 * intensity : storm ? 0.62 : 0;
    const rainHighLevel = rainLike ? (storm ? 0.16 : sceneName === "drizzle" ? 0.055 : 0.06 + 0.12 * intensity) : 0;
    const rainLowLevel = storm ? 0.4 : (sceneName === "rain" && intensity > 0.7 ? 0.2 : 0);
    const cricketPossible = night > 0.56 && !rainLike && !snowLike && !storm && !fogLike;
    const cricketSeason = season === "summer" ? 1 : season === "spring" ? 0.72 : season === "autumn" ? 0.55 : 0.16;
    const cricketLevel = cricketPossible ? 0.17 * cricketSeason * clamp(((scene.temperature ?? 15) + 2) / 16, 0.25, 1) : 0;

    this.setLayerTarget("wind", windLevel, constant);
    this.setLayerTarget("breeze", breezeLevel, constant);
    this.setLayerTarget("traffic", trafficLevel, constant);
    this.setLayerTarget("murmur", murmurLevel, constant);
    this.setLayerTarget("waves", wavesLevel, constant);
    this.setLayerTarget("rain", rainLevel, constant);
    this.setLayerTarget("rainHigh", rainHighLevel, constant);
    this.setLayerTarget("rainLow", rainLowLevel, constant);
    this.setLayerTarget("leaves", leavesLevel, constant);
    this.setLayerTarget("cold", coldLevel, constant);
    this.setLayerTarget("crickets", cricketLevel, constant);

    const windLayer = this.layers.wind;
    if (windLayer?.filter) {
      windLayer.filter.frequency.setTargetAtTime(250 + windNorm * 360 + (storm ? 160 : 0), this.context.currentTime, constant);
    }
    const trafficLayer = this.layers.traffic;
    if (trafficLayer?.filter) {
      trafficLayer.filter.frequency.setTargetAtTime(night > 0.6 ? 190 : 250, this.context.currentTime, constant);
    }

    this.setBusTarget("birds", this.shouldBirds() ? 0.9 : 0, constant);
    this.setBusTarget("gulls", this.shouldGulls() ? 0.9 : 0, constant);
    const dropsBusLevel = rainLike && !document.hidden ? (sceneName === "drizzle" ? 0.44 : sceneName === "sleet" ? 0.38 : 0.62 + 0.35 * intensity) : 0;
    this.setBusTarget("drops", dropsBusLevel, constant);
    this.setBusTarget("thunder", storm ? 1 : 0, constant);
  }

  startSchedulers() {
    this.stopSchedulers();
    if (!this.enabled || document.hidden || !this.context) return;
    this.later(() => this.scheduleBirds(), 1500 + Math.random() * 2200);
    this.later(() => this.scheduleGulls(), 2200 + Math.random() * 3200);
    this.later(() => this.scheduleDrops(), 180);
    this.later(() => this.scheduleThunder(), 1800 + Math.random() * 3200);
  }

  stopSchedulers() {
    this.clearTimers();
  }

  clearTimers() {
    for (const id of this.timers) clearTimeout(id);
    this.timers.clear();
  }

  later(callback, delay) {
    const id = setTimeout(() => {
      this.timers.delete(id);
      if (!this.enabled || document.hidden) return;
      callback();
    }, delay);
    this.timers.add(id);
    return id;
  }

  scheduleBirds() {
    if (!this.enabled) return;
    if (this.shouldBirds()) {
      this.chirp();
      this.later(() => this.scheduleBirds(), 1700 + Math.random() * 3600);
    } else {
      this.later(() => this.scheduleBirds(), 2400);
    }
  }

  scheduleGulls() {
    if (!this.enabled) return;
    if (this.shouldGulls()) {
      this.gull();
      this.later(() => this.scheduleGulls(), 4200 + Math.random() * 5600);
    } else {
      this.later(() => this.scheduleGulls(), 2600);
    }
  }

  scheduleDrops() {
    if (!this.enabled) return;
    if (this.isRainLike()) {
      this.drop();
      const scene = this.scene;
      const intensity = scene?.intensity || 0.3;
      let delay;
      if (scene?.scene === "sleet") delay = 380 + Math.random() * 380;
      else if (scene?.scene === "drizzle") delay = 190 + Math.random() * 230;
      else delay = Math.max(58, 255 - 190 * intensity) + Math.random() * 90;
      this.later(() => this.scheduleDrops(), delay);
    } else {
      this.later(() => this.scheduleDrops(), 850);
    }
  }

  scheduleThunder() {
    if (!this.enabled) return;
    if (this.isStorm()) {
      this.later(() => {
        if (this.isStorm()) this.thunder();
        const next = 6500 + Math.random() * 7500;
        this.later(() => this.scheduleThunder(), next);
      }, 2200 + Math.random() * 3800);
    } else {
      this.later(() => this.scheduleThunder(), 2400);
    }
  }

  connectPanned(source, destination, panValue) {
    const context = this.context;
    if (typeof context.createStereoPanner === "function") {
      const panner = context.createStereoPanner();
      panner.pan.value = panValue;
      source.connect(panner);
      panner.connect(destination);
      return panner;
    }
    source.connect(destination);
    return null;
  }

  chirp() {
    const context = this.context;
    if (!context || !this.buses.birds) return;
    const now = context.currentTime;
    const base = 2050 + Math.random() * 1700;
    const syllables = 1 + Math.floor(Math.random() * 3);
    const pan = Math.random() * 1.2 - 0.6;
    const birdBus = this.buses.birds;
    for (let index = 0; index < syllables; index += 1) {
      const start = now + index * (0.1 + Math.random() * 0.035);
      const oscillator = context.createOscillator();
      oscillator.type = "sine";
      const gain = context.createGain();
      const peak = 0.18 + Math.random() * 0.08;
      const frequency = base * (0.92 + Math.random() * 0.18);
      oscillator.frequency.setValueAtTime(frequency, start);
      oscillator.frequency.exponentialRampToValueAtTime(frequency * (1.2 + Math.random() * 0.24), start + 0.055);
      oscillator.frequency.exponentialRampToValueAtTime(frequency * 0.9, start + 0.115);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(peak, start + 0.018);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.14);
      oscillator.connect(gain);
      const panner = this.connectPanned(gain, birdBus, pan);
      oscillator.start(start);
      oscillator.stop(start + 0.17);
      oscillator.onended = () => {
        oscillator.disconnect();
        gain.disconnect();
        if (panner) panner.disconnect();
      };
    }
  }

  gull() {
    const context = this.context;
    if (!context || !this.buses.gulls) return;
    const now = context.currentTime;
    const pan = Math.random() * 1.3 - 0.65;
    const calls = 1 + Math.floor(Math.random() * 3);
    const base = 1320 + Math.random() * 320;
    for (let index = 0; index < calls; index += 1) {
      const start = now + index * (0.36 + Math.random() * 0.1);
      const oscillator = context.createOscillator();
      oscillator.type = "sawtooth";
      const band = context.createBiquadFilter();
      band.type = "bandpass";
      band.frequency.value = 1480;
      band.Q.value = 1.6;
      const gain = context.createGain();
      const peak = 0.14 + Math.random() * 0.06;
      const top = base * (0.94 + Math.random() * 0.14);
      oscillator.frequency.setValueAtTime(top * 0.82, start);
      oscillator.frequency.linearRampToValueAtTime(top * 1.12, start + 0.07);
      oscillator.frequency.exponentialRampToValueAtTime(top * 0.62, start + 0.3);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(peak, start + 0.045);
      gain.gain.exponentialRampToValueAtTime(peak * 0.55, start + 0.17);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.34);
      oscillator.connect(band);
      band.connect(gain);
      const panner = this.connectPanned(gain, this.buses.gulls, clamp(pan + (index % 2 ? 0.14 : -0.14), -1, 1));
      oscillator.start(start);
      oscillator.stop(start + 0.37);
      oscillator.onended = () => {
        oscillator.disconnect();
        band.disconnect();
        gain.disconnect();
        if (panner) panner.disconnect();
      };
    }
  }

  drop() {
    const context = this.context;
    if (!context || !this.buses.drops) return;
    const now = context.currentTime;
    const oscillator = context.createOscillator();
    oscillator.type = "sine";
    const gain = context.createGain();
    const frequency = 950 + Math.random() * 1900;
    const duration = 0.07 + Math.random() * 0.075;
    oscillator.frequency.setValueAtTime(frequency, now);
    oscillator.frequency.exponentialRampToValueAtTime(frequency * 0.52, now + duration);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.1 + Math.random() * 0.1, now + 0.007);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    oscillator.connect(gain);
    const panner = this.connectPanned(gain, this.buses.drops, Math.random() * 1.5 - 0.75);
    oscillator.start(now);
    oscillator.stop(now + duration + 0.04);
    oscillator.onended = () => {
      oscillator.disconnect();
      gain.disconnect();
      if (panner) panner.disconnect();
    };
  }

  thunder() {
    const context = this.context;
    if (!context || !this.buses.thunder || !this.brownBuffer) return;
    const now = context.currentTime;
    const duration = 3.6 + Math.random() * 2.2;
    const pan = Math.random() * 1.0 - 0.5;

    const noise = this.createLoopSource(this.brownBuffer);
    noise.loop = false;
    const filter = context.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(170 + Math.random() * 70, now);
    filter.frequency.exponentialRampToValueAtTime(62, now + duration * 0.8);
    filter.Q.value = 0.45;
    const noiseGain = context.createGain();
    const peak = 0.6 + Math.random() * 0.18;
    noiseGain.gain.setValueAtTime(0.0001, now);
    noiseGain.gain.linearRampToValueAtTime(peak, now + 0.18);
    noiseGain.gain.exponentialRampToValueAtTime(peak * 0.42, now + 0.85);
    noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    noise.connect(filter);
    filter.connect(noiseGain);
    const noisePanner = this.connectPanned(noiseGain, this.buses.thunder, pan);
    noise.start(now, Math.random() * 1.6);
    noise.stop(now + duration + 0.1);
    noise.onended = () => {
      noise.disconnect();
      filter.disconnect();
      noiseGain.disconnect();
      if (noisePanner) noisePanner.disconnect();
    };

    const sub = context.createOscillator();
    sub.type = "sine";
    sub.frequency.setValueAtTime(48 + Math.random() * 10, now);
    sub.frequency.exponentialRampToValueAtTime(34, now + duration * 0.7);
    const subGain = context.createGain();
    subGain.gain.setValueAtTime(0.0001, now);
    subGain.gain.linearRampToValueAtTime(0.22, now + 0.25);
    subGain.gain.exponentialRampToValueAtTime(0.0001, now + duration * 0.75);
    sub.connect(subGain);
    const subPanner = this.connectPanned(subGain, this.buses.thunder, pan);
    sub.start(now);
    sub.stop(now + duration);
    sub.onended = () => {
      sub.disconnect();
      subGain.disconnect();
      if (subPanner) subPanner.disconnect();
    };
  }
}
