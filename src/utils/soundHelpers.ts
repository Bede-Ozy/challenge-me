// Custom synth sound helper using Web Audio API to avoid external asset dependencies.
class SoundSynth {
  private ctx: AudioContext | null = null;

  private initCtx() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  // Play a simple navigation / button click blip
  playClick() {
    try {
      this.initCtx();
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.type = 'sine';
      osc.frequency.setValueAtTime(600, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(300, this.ctx.currentTime + 0.1);

      gain.gain.setValueAtTime(0.08, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.1);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.1);
    } catch (e) {
      console.warn("AudioContext block", e);
    }
  }

  // Play a rattling dice roll effect
  playDiceRoll() {
    try {
      this.initCtx();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      
      // Schedule a series of quick clicks with decreasing frequency to simulate a rolling dice
      for (let i = 0; i < 8; i++) {
        const time = now + i * 0.08;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.type = 'triangle';
        const pitch = 250 + Math.random() * 150;
        osc.frequency.setValueAtTime(pitch, time);

        gain.gain.setValueAtTime(0.06, time);
        gain.gain.exponentialRampToValueAtTime(0.01, time + 0.06);

        osc.start(time);
        osc.stop(time + 0.06);
      }
    } catch (e) {
      console.warn("AudioContext block", e);
    }
  }

  // Play a celebratory chime for completing a challenge
  playComplete() {
    try {
      this.initCtx();
      const context = this.ctx;
      if (!context) return;
      const now = context.currentTime;
      
      // Play a lovely major triad arpeggio (C4 -> E4 -> G4 -> C5)
      const notes = [261.63, 329.63, 392.00, 523.25];
      notes.forEach((freq, idx) => {
        const time = now + idx * 0.12;
        const osc = context.createOscillator();
        const gain = context.createGain();

        osc.connect(gain);
        gain.connect(context.destination);

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, time);

        gain.gain.setValueAtTime(0.1, time);
        gain.gain.exponentialRampToValueAtTime(0.01, time + 0.4);

        osc.start(time);
        osc.stop(time + 0.45);
      });
    } catch (e) {
      console.warn("AudioContext block", e);
    }
  }

  // Play a triumphant melody for unlocking achievements
  playAchievement() {
    try {
      this.initCtx();
      const context = this.ctx;
      if (!context) return;
      const now = context.currentTime;
      
      // Play an uplifting, triumphant synth melody
      const notes = [349.23, 440.00, 523.25, 587.33, 659.25, 880.00]; // F4 A4 C5 D5 E5 A5
      const durations = [0.1, 0.1, 0.1, 0.1, 0.15, 0.5];
      let accumulatedTime = now;

      notes.forEach((freq, idx) => {
        const osc = context.createOscillator();
        const gain = context.createGain();

        osc.connect(gain);
        gain.connect(context.destination);

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, accumulatedTime);

        gain.gain.setValueAtTime(0.08, accumulatedTime);
        gain.gain.exponentialRampToValueAtTime(0.01, accumulatedTime + durations[idx]);

        osc.start(accumulatedTime);
        osc.stop(accumulatedTime + durations[idx]);
        
        accumulatedTime += durations[idx] * 0.8;
      });
    } catch (e) {
      console.warn("AudioContext block", e);
    }
  }
}

export const soundEffects = new SoundSynth();
export const cn = (...inputs: any[]) => inputs.filter(Boolean).join(' ');
