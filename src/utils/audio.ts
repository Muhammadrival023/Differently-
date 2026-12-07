// Web Audio API Ambient Sound Synthesizer
class SoundSynthesizer {
  private ctx: AudioContext | null = null;
  private gainNode: GainNode | null = null;
  private noiseNode: AudioNode | null = null;
  private activeSound: string | null = null;

  private init() {
    if (!this.ctx) {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      this.ctx = new AudioContextClass();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public playSound(type: string, volume: number = 0.5) {
    this.stop();
    this.init();
    if (!this.ctx) return;

    this.activeSound = type;
    this.gainNode = this.ctx.createGain();
    this.gainNode.gain.value = volume;
    this.gainNode.connect(this.ctx.destination);

    if (type === 'brown' || type === 'chill' || type === 'cafe') {
      // Brown noise generator
      const bufferSize = this.ctx.sampleRate * 2;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      let lastOut = 0.0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        data[i] = (lastOut + 0.02 * white) / 1.02;
        lastOut = data[i];
        data[i] *= 3.5; // boost gain
      }
      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;
      noise.loop = true;

      // Filter for warm tone
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = type === 'brown' ? 300 : 800;

      noise.connect(filter);
      filter.connect(this.gainNode);
      noise.start();
      this.noiseNode = noise;
    } else if (type === 'rain' || type === 'nature' || type === 'sungai') {
      // Pink noise + modulated filter for rain/nature
      const bufferSize = this.ctx.sampleRate * 2;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        data[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
        data[i] *= 0.11;
        b6 = white * 0.115926;
      }
      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;
      noise.loop = true;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = type === 'rain' ? 1000 : 600;
      filter.Q.value = 1.0;

      noise.connect(filter);
      filter.connect(this.gainNode);
      noise.start();
      this.noiseNode = noise;
    } else {
      // Default pleasant sine chord (belajar, kelas, kafe lo-fi, etc.)
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = 174; // Solfeggio frequency for calm & focus
      
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 400;

      osc.connect(filter);
      filter.connect(this.gainNode);
      osc.start();
      this.noiseNode = osc;
    }
  }

  public setVolume(volume: number) {
    if (this.gainNode && this.ctx) {
      this.gainNode.gain.setValueAtTime(volume, this.ctx.currentTime);
    }
  }

  public stop() {
    if (this.noiseNode) {
      try {
        (this.noiseNode as any).stop();
      } catch (e) {}
      this.noiseNode = null;
    }
    this.activeSound = null;
  }

  public getActiveSound() {
    return this.activeSound;
  }
}

export const soundSynth = new SoundSynthesizer();
