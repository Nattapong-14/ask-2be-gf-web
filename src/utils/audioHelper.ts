/**
 * Generates an in-memory romantic music-box / warm piano waltz WAV Blob URL
 * so the HTML5 <audio> player works reliably out-of-the-box with Play/Pause,
 * seeking, time progress, volume, and natural `onended` transition even before
 * a personal MP3 file is provided.
 */
export function createGentleWaltzWavUrl(): string {
  const sampleRate = 22050;
  const durationSeconds = 20;
  const numSamples = sampleRate * durationSeconds;
  const buffer = new ArrayBuffer(44 + numSamples * 2);
  const view = new DataView(buffer);

  const writeString = (offset: number, str: string) => {
    for (let i = 0; i < str.length; i++) {
      view.setUint8(offset + i, str.charCodeAt(i));
    }
  };

  writeString(0, 'RIFF');
  view.setUint32(4, 36 + numSamples * 2, true);
  writeString(8, 'WAVE');
  writeString(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true); // PCM
  view.setUint16(22, 1, true); // Mono
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeString(36, 'data');
  view.setUint32(40, numSamples * 2, true);

  // Gentle Fmaj7 -> Dm7 -> Bbmaj7 -> C6 waltz arpeggio melody (frequencies in Hz)
  const notes: Array<{start: number; dur: number; freq: number; amp: number}> = [
    // Bar 1 (Fmaj7)
    {start: 0.0, dur: 1.8, freq: 174.61, amp: 0.14},
    {start: 0.0, dur: 1.4, freq: 349.23, amp: 0.18},
    {start: 0.6, dur: 1.2, freq: 440.0, amp: 0.16},
    {start: 1.2, dur: 1.4, freq: 523.25, amp: 0.19},
    {start: 1.8, dur: 1.6, freq: 659.25, amp: 0.21},
    // Bar 2 (Dm7)
    {start: 2.5, dur: 1.8, freq: 146.83, amp: 0.14},
    {start: 2.5, dur: 1.4, freq: 587.33, amp: 0.2},
    {start: 3.1, dur: 1.2, freq: 523.25, amp: 0.16},
    {start: 3.7, dur: 1.5, freq: 440.0, amp: 0.18},
    {start: 4.3, dur: 1.4, freq: 349.23, amp: 0.16},
    // Bar 3 (Bbmaj7)
    {start: 5.0, dur: 1.8, freq: 233.08, amp: 0.14},
    {start: 5.0, dur: 1.4, freq: 466.16, amp: 0.18},
    {start: 5.6, dur: 1.2, freq: 587.33, amp: 0.17},
    {start: 6.2, dur: 1.6, freq: 698.46, amp: 0.21},
    {start: 6.8, dur: 1.5, freq: 659.25, amp: 0.18},
    // Bar 4 (C6 -> C7)
    {start: 7.5, dur: 2.0, freq: 130.81, amp: 0.14},
    {start: 7.5, dur: 1.8, freq: 523.25, amp: 0.2},
    {start: 8.2, dur: 1.5, freq: 440.0, amp: 0.16},
    {start: 8.9, dur: 1.6, freq: 392.0, amp: 0.18},
    // Repeat with higher tender phrasing (Bars 5-8)
    {start: 10.0, dur: 1.8, freq: 174.61, amp: 0.14},
    {start: 10.0, dur: 1.4, freq: 440.0, amp: 0.18},
    {start: 10.6, dur: 1.2, freq: 523.25, amp: 0.17},
    {start: 11.2, dur: 1.5, freq: 659.25, amp: 0.2},
    {start: 11.8, dur: 1.8, freq: 783.99, amp: 0.21},

    {start: 12.6, dur: 1.8, freq: 146.83, amp: 0.14},
    {start: 12.6, dur: 1.5, freq: 698.46, amp: 0.2},
    {start: 13.3, dur: 1.3, freq: 659.25, amp: 0.17},
    {start: 14.0, dur: 1.5, freq: 587.33, amp: 0.18},

    {start: 15.0, dur: 1.8, freq: 233.08, amp: 0.14},
    {start: 15.0, dur: 1.4, freq: 523.25, amp: 0.18},
    {start: 15.7, dur: 1.4, freq: 587.33, amp: 0.18},
    {start: 16.4, dur: 1.8, freq: 659.25, amp: 0.2},

    // Warm resolving Fmaj7 chord
    {start: 17.3, dur: 2.6, freq: 174.61, amp: 0.15},
    {start: 17.3, dur: 2.6, freq: 349.23, amp: 0.14},
    {start: 17.4, dur: 2.5, freq: 440.0, amp: 0.14},
    {start: 17.5, dur: 2.4, freq: 523.25, amp: 0.16},
    {start: 17.6, dur: 2.3, freq: 659.25, amp: 0.15},
  ];

  const samples = new Float32Array(numSamples);

  for (const note of notes) {
    const startIdx = Math.floor(note.start * sampleRate);
    const endIdx = Math.min(numSamples, Math.floor((note.start + note.dur) * sampleRate));
    for (let i = startIdx; i < endIdx; i++) {
      const t = (i - startIdx) / sampleRate;
      const attack = Math.min(1, t / 0.035);
      const decay = Math.exp(-t * 2.1);
      // Fundamental + soft 2nd harmonic for warm felt-piano chime timbre
      const wave =
        Math.sin(2 * Math.PI * note.freq * t) * 0.78 +
        Math.sin(2 * Math.PI * note.freq * 2 * t) * 0.18 +
        Math.sin(2 * Math.PI * note.freq * 3 * t) * 0.04;
      samples[i] += wave * attack * decay * note.amp;
    }
  }

  for (let i = 0; i < numSamples; i++) {
    // Gentle fade-out over the last 1.2s
    const fadeTail =
      i > numSamples - sampleRate * 1.2
        ? (numSamples - i) / (sampleRate * 1.2)
        : 1;
    const clamped = Math.max(-0.92, Math.min(0.92, samples[i] * fadeTail));
    view.setInt16(44 + i * 2, Math.round(clamped * 32767), true);
  }

  const blob = new Blob([buffer], {type: 'audio/wav'});
  return URL.createObjectURL(blob);
}

/**
 * Lightweight ambient background tone controller for Chapter 2 (Our Story)
 * so the user can toggle soft atmospheric music with zero external file failures.
 */
export class StoryAmbientPlayer {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private timerId: number | null = null;
  private active = false;

  start() {
    if (this.active) return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as {webkitAudioContext: typeof AudioContext}).webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(0.001, this.ctx.currentTime);
    this.masterGain.gain.exponentialRampToValueAtTime(0.12, this.ctx.currentTime + 1.2);
    this.masterGain.connect(this.ctx.destination);
    this.active = true;

    const chords = [
      [261.63, 329.63, 392.0, 493.88], // Cmaj7
      [220.0, 261.63, 329.63, 392.0], // Am7
      [174.61, 220.0, 261.63, 329.63], // Fmaj7
      [196.0, 246.94, 293.66, 349.23], // G6
    ];
    let step = 0;

    const playChord = () => {
      if (!this.ctx || !this.masterGain || !this.active) return;
      const now = this.ctx.currentTime;
      const chord = chords[step % chords.length];
      step++;

      chord.forEach((freq, idx) => {
        if (!this.ctx || !this.masterGain) return;
        const osc = this.ctx.createOscillator();
        const noteGain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.14);

        noteGain.gain.setValueAtTime(0.0001, now + idx * 0.14);
        noteGain.gain.linearRampToValueAtTime(0.22, now + idx * 0.14 + 0.45);
        noteGain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.14 + 3.6);

        osc.connect(noteGain);
        noteGain.connect(this.masterGain);
        osc.start(now + idx * 0.14);
        osc.stop(now + idx * 0.14 + 3.7);
      });
    };

    playChord();
    this.timerId = window.setInterval(playChord, 3400);
  }

  stop() {
    if (!this.active) return;
    this.active = false;
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
    if (this.ctx && this.masterGain) {
      const ctx = this.ctx;
      const gain = this.masterGain;
      try {
        gain.gain.setValueAtTime(Math.max(0.001, gain.gain.value), ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.35);
        window.setTimeout(() => {
          ctx.close().catch(() => {});
        }, 400);
      } catch {
        ctx.close().catch(() => {});
      }
    }
    this.ctx = null;
    this.masterGain = null;
  }
}

export function formatAudioTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}
