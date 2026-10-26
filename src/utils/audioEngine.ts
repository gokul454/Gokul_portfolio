/**
 * High-fidelity Web Audio Synthesizer Engine
 * Generates relaxing ambient soundscapes and tactile UI micro-sounds
 * Zero external dependencies, 100% offline, zero network delay
 */

class AudioEngine {
  private ctx: AudioContext | null = null;
  private isPlaying: boolean = false;
  private masterGain: GainNode | null = null;
  private volume: number = 0.4;
  private soundEffectsEnabled: boolean = true;
  private preset: 'deep-ambient' | 'warm-lofi' | 'cosmic-chimes' = 'warm-lofi';

  // Ambient nodes
  private oscillators: OscillatorNode[] = [];
  private chimeTimer: number | null = null;
  private filterNode: BiquadFilterNode | null = null;

  private initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.volume, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }

  public getVolume(): number {
    return this.volume;
  }

  public setVolume(val: number) {
    this.volume = Math.max(0, Math.min(1, val));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.05);
    }
  }

  public setPreset(preset: 'deep-ambient' | 'warm-lofi' | 'cosmic-chimes') {
    this.preset = preset;
    if (this.isPlaying) {
      this.stopAmbient();
      this.startAmbient();
    }
  }

  public getPreset() {
    return this.preset;
  }

  public toggleSoundEffects(enabled: boolean) {
    this.soundEffectsEnabled = enabled;
  }

  public areSoundEffectsEnabled(): boolean {
    return this.soundEffectsEnabled;
  }

  /**
   * Start generating the ambient soundscape
   */
  public startAmbient(): boolean {
    try {
      this.initContext();
      if (!this.ctx || !this.masterGain) return false;

      // Stop previous if running
      this.stopAmbient();

      const now = this.ctx.currentTime;

      // Filter for warm, cozy analog tone
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(this.preset === 'deep-ambient' ? 320 : 680, now);
      filter.Q.setValueAtTime(2, now);
      filter.connect(this.masterGain);
      this.filterNode = filter;

      // Gentle LFO filter sweep for breathing atmosphere
      const lfo = this.ctx.createOscillator();
      const lfoGain = this.ctx.createGain();
      lfo.frequency.setValueAtTime(0.08, now); // very slow sweep
      lfoGain.gain.setValueAtTime(150, now);
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);
      lfo.start(now);
      this.oscillators.push(lfo);

      // Warm harmonic chord frequencies based on preset
      let frequencies: number[] = [];
      if (this.preset === 'deep-ambient') {
        // C minor / Eb / Ab deep drone (65.41Hz, 130.81Hz, 196.00Hz, 261.63Hz)
        frequencies = [65.41, 130.81, 196.00, 261.63];
      } else if (this.preset === 'warm-lofi') {
        // F maj9 / C maj7 warm lo-fi tape pad (87.31Hz, 130.81Hz, 174.61Hz, 220.00Hz, 261.63Hz)
        frequencies = [87.31, 130.81, 174.61, 220.00, 261.63];
      } else {
        // D major pentatonic shimmering (146.83Hz, 220.00Hz, 293.66Hz, 369.99Hz, 440.00Hz)
        frequencies = [146.83, 220.00, 293.66, 369.99];
      }

      // Create stereo drone oscillators with subtle detuning for natural warmth
      frequencies.forEach((freq, idx) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const oscGain = this.ctx.createGain();

        osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, now);
        
        // Slight detune for analog chorus thickness
        osc.detune.setValueAtTime((idx - 2) * 4.5, now);

        // Soft individual volume
        const targetGain = 0.08 / frequencies.length;
        oscGain.gain.setValueAtTime(0.001, now);
        oscGain.gain.linearRampToValueAtTime(targetGain, now + 2); // 2 second smooth fade-in

        osc.connect(oscGain);
        oscGain.connect(filter);
        osc.start(now);

        this.oscillators.push(osc);
      });

      // Periodic gentle celestial chimes
      this.startChimes();

      this.isPlaying = true;
      return true;
    } catch (e) {
      console.warn('AudioContext failed to start:', e);
      return false;
    }
  }

  /**
   * Generates periodic subtle pentatonic chimes
   */
  private startChimes() {
    const chimeScale = [392.00, 440.00, 523.25, 587.33, 659.25, 783.99, 880.00]; // G, A, C, D, E, G, A
    const scheduleNext = () => {
      if (!this.isPlaying || !this.ctx || !this.filterNode) return;

      const randomFreq = chimeScale[Math.floor(Math.random() * chimeScale.length)];
      const now = this.ctx.currentTime;

      const chimeOsc = this.ctx.createOscillator();
      const chimeGain = this.ctx.createGain();

      chimeOsc.type = 'sine';
      chimeOsc.frequency.setValueAtTime(randomFreq, now);

      // Bell-like fast attack, long mellow release
      chimeGain.gain.setValueAtTime(0.0001, now);
      chimeGain.gain.linearRampToValueAtTime(0.025, now + 0.05);
      chimeGain.gain.exponentialRampToValueAtTime(0.0001, now + 3.2);

      chimeOsc.connect(chimeGain);
      chimeGain.connect(this.filterNode);

      chimeOsc.start(now);
      chimeOsc.stop(now + 3.3);

      // Schedule next chime in 2.5 to 5.5 seconds
      const nextDelay = 2500 + Math.random() * 3000;
      this.chimeTimer = window.setTimeout(scheduleNext, nextDelay);
    };

    this.chimeTimer = window.setTimeout(scheduleNext, 1800);
  }

  /**
   * Stop the ambient soundscape smoothly
   */
  public stopAmbient() {
    if (this.chimeTimer) {
      clearTimeout(this.chimeTimer);
      this.chimeTimer = null;
    }

    if (this.oscillators.length > 0) {
      this.oscillators.forEach((osc) => {
        try {
          osc.stop();
          osc.disconnect();
        } catch {
          // ignore already stopped
        }
      });
      this.oscillators = [];
    }

    this.isPlaying = false;
  }

  /**
   * Toggle between playing and pausing ambient audio
   */
  public toggleAmbient(): boolean {
    if (this.isPlaying) {
      this.stopAmbient();
      return false;
    } else {
      return this.startAmbient();
    }
  }

  /**
   * Interactive UI micro-sound: Tactile hover pop
   */
  public playHoverSound() {
    if (!this.soundEffectsEnabled) return;
    try {
      this.initContext();
      if (!this.ctx || !this.masterGain) return;

      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(800, now);
      osc.frequency.exponentialRampToValueAtTime(450, now + 0.03);

      gain.gain.setValueAtTime(0.02, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.035);

      osc.connect(gain);
      gain.connect(this.masterGain);

      osc.start(now);
      osc.stop(now + 0.04);
    } catch {
      // AudioContext interaction blocked or not ready
    }
  }

  /**
   * Interactive UI micro-sound: Tactile button click
   */
  public playClickSound() {
    if (!this.soundEffectsEnabled) return;
    try {
      this.initContext();
      if (!this.ctx || !this.masterGain) return;

      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(480, now);
      osc.frequency.exponentialRampToValueAtTime(180, now + 0.05);

      gain.gain.setValueAtTime(0.04, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);

      osc.connect(gain);
      gain.connect(this.masterGain);

      osc.start(now);
      osc.stop(now + 0.06);
    } catch {
      // AudioContext interaction blocked or not ready
    }
  }
}

export const audioEngine = new AudioEngine();
