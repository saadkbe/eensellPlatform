"use client";

export type SoundscapeId = "rain" | "lofi" | "brown" | "cafe";

/**
 * Procedural Web Audio API Soundscape & Tactile SFX Engine.
 * Zero external audio assets required — instant playback, silky fades,
 * and real-time AnalyserNode metering for live equalizer bars.
 */
class StudioAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private analyser: AnalyserNode | null = null;
  private activeNodes: AudioNode[] = [];
  private activeIntervals: number[] = [];
  private activeSound: SoundscapeId | null = null;
  private volume = 0.45;
  private isPlaying = false;

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0;

      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 64;
      this.analyser.smoothingTimeConstant = 0.82;

      this.masterGain.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public setVolume(v: number) {
    this.volume = Math.max(0, Math.min(1, v));
    if (this.ctx && this.masterGain && this.isPlaying) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(this.volume * 0.55, now, 0.08);
    }
  }

  public getVolume(): number {
    return this.volume;
  }

  public stopSoundscape(immediate = false) {
    this.isPlaying = false;
    this.activeSound = null;

    this.activeIntervals.forEach((id) => window.clearInterval(id));
    this.activeIntervals = [];

    if (!this.ctx || !this.masterGain) {
      this.activeNodes = [];
      return;
    }

    const now = this.ctx.currentTime;
    const nodesToClean = [...this.activeNodes];
    this.activeNodes = [];

    if (immediate) {
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(0, now);
      this.disconnectNodes(nodesToClean);
      return;
    }

    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
    this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.35);

    window.setTimeout(() => {
      this.disconnectNodes(nodesToClean);
    }, 400);
  }

  private disconnectNodes(nodes: AudioNode[]) {
    for (const node of nodes) {
      try {
        if ("stop" in node && typeof (node as AudioScheduledSourceNode).stop === "function") {
          (node as AudioScheduledSourceNode).stop();
        }
      } catch {
        // already stopped
      }
      try {
        node.disconnect();
      } catch {
        // ignore
      }
    }
  }

  public startSoundscape(id: SoundscapeId) {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    // Tear down any existing soundscape immediately before switching
    if (this.activeNodes.length > 0 || this.activeIntervals.length > 0) {
      this.activeIntervals.forEach((timer) => window.clearInterval(timer));
      this.activeIntervals = [];
      const prev = [...this.activeNodes];
      this.activeNodes = [];
      this.disconnectNodes(prev);
    }

    this.activeSound = id;
    this.isPlaying = true;

    const bus = ctx.createGain();
    bus.gain.value = 1;
    bus.connect(this.masterGain);
    this.activeNodes.push(bus);

    if (id === "rain") {
      this.buildMidnightRain(ctx, bus);
    } else if (id === "lofi") {
      this.buildLofiLounge(ctx, bus);
    } else if (id === "brown") {
      this.buildDeepBrownFocus(ctx, bus);
    } else if (id === "cafe") {
      this.buildWarmCafe(ctx, bus);
    }

    const now = ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
    this.masterGain.gain.linearRampToValueAtTime(this.volume * 0.55, now + 0.85);
  }

  /** Helper: generates a looping noise buffer */
  private createNoiseBuffer(
    ctx: AudioContext,
    type: "white" | "pink" | "brown",
    seconds = 4
  ): AudioBuffer {
    const bufferSize = ctx.sampleRate * seconds;
    const buffer = ctx.createBuffer(2, bufferSize, ctx.sampleRate);

    for (let ch = 0; ch < 2; ch++) {
      const data = buffer.getChannelData(ch);
      if (type === "white") {
        for (let i = 0; i < bufferSize; i++) {
          data[i] = Math.random() * 2 - 1;
        }
      } else if (type === "pink") {
        let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          b0 = 0.99886 * b0 + white * 0.0555179;
          b1 = 0.99332 * b1 + white * 0.0750759;
          b2 = 0.96900 * b2 + white * 0.1538520;
          b3 = 0.86650 * b3 + white * 0.3104856;
          b4 = 0.55000 * b4 + white * 0.5329522;
          b5 = -0.7616 * b5 - white * 0.0168980;
          data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.045;
          b6 = white * 0.115926;
        }
      } else {
        let lastOut = 0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          data[i] = (lastOut + 0.02 * white) / 1.02;
          lastOut = data[i];
          data[i] *= 2.4;
        }
      }
    }
    return buffer;
  }

  /** 1. Midnight Rain: filtered pink rain bed + warm room rumble + delicate droplets */
  private buildMidnightRain(ctx: AudioContext, dest: GainNode) {
    const pinkSource = ctx.createBufferSource();
    pinkSource.buffer = this.createNoiseBuffer(ctx, "pink", 5);
    pinkSource.loop = true;

    const rainFilter = ctx.createBiquadFilter();
    rainFilter.type = "bandpass";
    rainFilter.frequency.value = 1150;
    rainFilter.Q.value = 0.55;

    const rainGain = ctx.createGain();
    rainGain.gain.value = 0.72;

    // Gentle LFO breathing on the rain intensity
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.11;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 240;
    lfo.connect(lfoGain);
    lfoGain.connect(rainFilter.frequency);
    lfo.start();

    pinkSource.connect(rainFilter);
    rainFilter.connect(rainGain);
    rainGain.connect(dest);
    pinkSource.start();

    // Soft low ambient room bed
    const brownSource = ctx.createBufferSource();
    brownSource.buffer = this.createNoiseBuffer(ctx, "brown", 5);
    brownSource.loop = true;

    const lowFilter = ctx.createBiquadFilter();
    lowFilter.type = "lowpass";
    lowFilter.frequency.value = 220;

    const lowGain = ctx.createGain();
    lowGain.gain.value = 0.42;

    brownSource.connect(lowFilter);
    lowFilter.connect(lowGain);
    lowGain.connect(dest);
    brownSource.start();

    this.activeNodes.push(
      pinkSource, rainFilter, rainGain, lfo, lfoGain,
      brownSource, lowFilter, lowGain
    );

    // Subtle stochastic raindrop plinks on window glass
    const dropInterval = window.setInterval(() => {
      if (!this.isPlaying || this.activeSound !== "rain" || !this.ctx) return;
      if (Math.random() > 0.55) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sine";
      const baseFreq = 900 + Math.random() * 1400;
      osc.frequency.setValueAtTime(baseFreq, now);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.45, now + 0.045);

      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.018 + Math.random() * 0.015, now + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);

      osc.connect(g);
      g.connect(dest);
      osc.start(now);
      osc.stop(now + 0.1);
    }, 380);
    this.activeIntervals.push(dropInterval);
  }

  /** 2. Lo-Fi Lounge: warm Rhodes chords + mellow vinyl dust */
  private buildLofiLounge(ctx: AudioContext, dest: GainNode) {
    // Subtle vinyl floor warmth
    const vinylSource = ctx.createBufferSource();
    vinylSource.buffer = this.createNoiseBuffer(ctx, "pink", 4);
    vinylSource.loop = true;

    const vinylFilter = ctx.createBiquadFilter();
    vinylFilter.type = "highpass";
    vinylFilter.frequency.value = 2600;

    const vinylGain = ctx.createGain();
    vinylGain.gain.value = 0.045;

    vinylSource.connect(vinylFilter);
    vinylFilter.connect(vinylGain);
    vinylGain.connect(dest);
    vinylSource.start();

    // Warm tape low-pass bus for chords
    const chordFilter = ctx.createBiquadFilter();
    chordFilter.type = "lowpass";
    chordFilter.frequency.value = 920;
    chordFilter.Q.value = 0.7;

    const chordBus = ctx.createGain();
    chordBus.gain.value = 0.45;
    chordFilter.connect(chordBus);
    chordBus.connect(dest);

    this.activeNodes.push(vinylSource, vinylFilter, vinylGain, chordFilter, chordBus);

    // Lush jazzy lo-fi chord progression (Cmaj9 -> Am9 -> Fmaj9 -> G13)
    const chords = [
      [130.81, 196.0, 246.94, 293.66, 329.63], // Cmaj9
      [110.0, 164.81, 220.0, 246.94, 329.63],  // Am9
      [87.31, 164.81, 220.0, 261.63, 329.63],  // Fmaj9
      [98.0, 174.61, 220.0, 246.94, 329.63],   // G13
    ];

    let step = 0;
    const playChord = () => {
      if (!this.isPlaying || this.activeSound !== "lofi" || !this.ctx) return;
      const notes = chords[step % chords.length];
      step++;
      const now = ctx.currentTime;
      const duration = 3.6;

      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        // Slight warm detune like vintage Rhodes / tape wobble
        osc.type = idx === 0 ? "sine" : "triangle";
        osc.frequency.setValueAtTime(freq + (Math.random() - 0.5) * 0.6, now);

        const stagger = idx * 0.035;
        const peak = idx === 0 ? 0.16 : 0.085;
        g.gain.setValueAtTime(0.0001, now + stagger);
        g.gain.linearRampToValueAtTime(peak, now + stagger + 0.18);
        g.gain.exponentialRampToValueAtTime(peak * 0.45, now + 1.8);
        g.gain.exponentialRampToValueAtTime(0.0001, now + duration);

        osc.connect(g);
        g.connect(chordFilter);
        osc.start(now + stagger);
        osc.stop(now + duration + 0.08);
      });
    };

    playChord();
    const chordTimer = window.setInterval(playChord, 3500);
    this.activeIntervals.push(chordTimer);
  }

  /** 3. Deep Brown Focus: velvet acoustic cocoon + subtle 10Hz alpha warmth */
  private buildDeepBrownFocus(ctx: AudioContext, dest: GainNode) {
    const brownSource = ctx.createBufferSource();
    brownSource.buffer = this.createNoiseBuffer(ctx, "brown", 5);
    brownSource.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 380;
    filter.Q.value = 0.6;

    const gain = ctx.createGain();
    gain.gain.value = 0.85;

    brownSource.connect(filter);
    filter.connect(gain);
    gain.connect(dest);
    brownSource.start();

    // Very subtle warm drone pair (174Hz + 184Hz gentle alpha shimmer)
    const oscL = ctx.createOscillator();
    const oscR = ctx.createOscillator();
    oscL.type = "sine";
    oscR.type = "sine";
    oscL.frequency.value = 174;
    oscR.frequency.value = 184;

    const droneGain = ctx.createGain();
    droneGain.gain.value = 0.035;

    oscL.connect(droneGain);
    oscR.connect(droneGain);
    droneGain.connect(dest);
    oscL.start();
    oscR.start();

    this.activeNodes.push(brownSource, filter, gain, oscL, oscR, droneGain);
  }

  /** 4. Warm Café Studio: cozy room ambiance + occasional soft acoustic notes */
  private buildWarmCafe(ctx: AudioContext, dest: GainNode) {
    // Warm room murmur (bandpassed pink noise with slow modulation)
    const murmur = ctx.createBufferSource();
    murmur.buffer = this.createNoiseBuffer(ctx, "pink", 5);
    murmur.loop = true;

    const bp1 = ctx.createBiquadFilter();
    bp1.type = "bandpass";
    bp1.frequency.value = 520;
    bp1.Q.value = 1.1;

    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.23;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 140;
    lfo.connect(lfoGain);
    lfoGain.connect(bp1.frequency);
    lfo.start();

    const murmurGain = ctx.createGain();
    murmurGain.gain.value = 0.55;

    murmur.connect(bp1);
    bp1.connect(murmurGain);
    murmurGain.connect(dest);
    murmur.start();

    // Cozy warmth bed
    const bed = ctx.createBufferSource();
    bed.buffer = this.createNoiseBuffer(ctx, "brown", 4);
    bed.loop = true;
    const bedFilter = ctx.createBiquadFilter();
    bedFilter.type = "lowpass";
    bedFilter.frequency.value = 260;
    const bedGain = ctx.createGain();
    bedGain.gain.value = 0.35;

    bed.connect(bedFilter);
    bedFilter.connect(bedGain);
    bedGain.connect(dest);
    bed.start();

    this.activeNodes.push(murmur, bp1, lfo, lfoGain, murmurGain, bed, bedFilter, bedGain);

    // Distant warm acoustic pentatonic plucks
    const pentatonic = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25];
    const chimeTimer = window.setInterval(() => {
      if (!this.isPlaying || this.activeSound !== "cafe" || !this.ctx) return;
      if (Math.random() > 0.45) return;
      const freq = pentatonic[Math.floor(Math.random() * pentatonic.length)];
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const filt = ctx.createBiquadFilter();
      const g = ctx.createGain();

      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, now);
      filt.type = "lowpass";
      filt.frequency.value = 1100;

      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.032, now + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 1.4);

      osc.connect(filt);
      filt.connect(g);
      g.connect(dest);
      osc.start(now);
      osc.stop(now + 1.45);
    }, 1800);
    this.activeIntervals.push(chimeTimer);
  }

  /** Real-time normalized bar levels [0..1] for visualizer */
  public getVisualizerLevels(barCount = 4): number[] {
    if (!this.isPlaying || !this.analyser) {
      return Array(barCount).fill(0.15);
    }
    const data = new Uint8Array(this.analyser.frequencyBinCount);
    this.analyser.getByteFrequencyData(data);
    const levels: number[] = [];
    const stride = Math.max(1, Math.floor(data.length / (barCount + 2)));
    for (let i = 0; i < barCount; i++) {
      const val = data[i * stride + 1] ?? 0;
      const normalized = Math.min(1, Math.max(0.2, (val / 180) * 1.15));
      levels.push(normalized);
    }
    return levels;
  }

  // ── Tactile Micro-Sounds (Independent of ambient volume) ──

  public playLessonCompleteChime(enabled = true) {
    if (!enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const notes = [523.25, 659.25, 783.99, 987.77, 1174.66]; // Cmaj9 sparkle
    const now = ctx.currentTime;
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sine";
      const t = now + i * 0.075;
      osc.frequency.setValueAtTime(freq, t);

      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.09, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.65);

      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.7);
    });
  }

  public playRankUpFanfare(enabled = true) {
    if (!enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const notes = [392.0, 523.25, 659.25, 783.99, 1046.5];
    const now = ctx.currentTime;
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "triangle";
      osc2.type = "sine";
      const t = now + i * 0.09;
      osc.frequency.setValueAtTime(freq, t);
      osc2.frequency.setValueAtTime(freq * 1.5, t);

      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.08, t + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 1.1);

      osc.connect(g);
      osc2.connect(g);
      g.connect(ctx.destination);
      osc.start(t);
      osc2.start(t);
      osc.stop(t + 1.15);
      osc2.stop(t + 1.15);
    });
  }

  public playTimerCompleteChime(enabled = true) {
    if (!enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    // Resonant Tibetan singing-bowl fifth
    const now = ctx.currentTime;
    [432, 648, 864].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + i * 0.12);

      g.gain.setValueAtTime(0.0001, now + i * 0.12);
      g.gain.linearRampToValueAtTime(0.09 / (i + 1), now + i * 0.12 + 0.05);
      g.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.12 + 2.2);

      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now + i * 0.12);
      osc.stop(now + i * 0.12 + 2.25);
    });
  }

  public playCheerPop(enabled = true) {
    if (!enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(580, now);
    osc.frequency.exponentialRampToValueAtTime(920, now + 0.08);

    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.085, now + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);

    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.16);
  }

  public playSoftClick(enabled = true) {
    if (!enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(760, now);
    osc.frequency.exponentialRampToValueAtTime(420, now + 0.03);

    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.04, now + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);

    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.05);
  }
}

export const studioAudio = new StudioAudioEngine();
