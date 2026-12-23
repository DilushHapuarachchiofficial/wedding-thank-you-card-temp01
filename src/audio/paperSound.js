// Synthesizes both:
// 1. Tactile opening sound effects (silk ribbon untie, book cover turn, soft reveal sparkle)
// 2. Soft, warm, looping romantic wedding background music (felt-piano + airy pad)
// Uses Web Audio API so it works reliably on iOS/Android/desktop after user tap with zero external files.

let sharedCtx = null;
let musicBus = null;
let musicLoopTimer = null;
let musicRunning = false;

function getAudioContext() {
  if (typeof window === 'undefined') return null;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedCtx) {
    sharedCtx = new AudioCtx();
  }
  return sharedCtx;
}

function createNoiseBuffer(ctx, durationSeconds, warmth = 0.65) {
  const sampleRate = ctx.sampleRate;
  const length = Math.max(1, Math.floor(sampleRate * durationSeconds));
  const buffer = ctx.createBuffer(2, length, sampleRate);

  for (let ch = 0; ch < 2; ch++) {
    const data = buffer.getChannelData(ch);
    let lastOut = 0;
    let prev = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      lastOut = (lastOut + 0.055 * white) / 1.055;
      const smooth = white * 0.48 + prev * 0.52;
      prev = white;
      data[i] = lastOut * 3.1 * warmth + smooth * (1 - warmth) * 0.42;
    }
  }
  return buffer;
}

function scheduleNoiseLayer(ctx, opts) {
  const {
    startOffset,
    duration,
    buffer,
    filterType = 'bandpass',
    freqStart,
    freqMid,
    freqEnd,
    q = 1.2,
    gainPeak,
    attack = 0.14,
    hold = 0.18,
    panStart = 0,
    panEnd = 0,
  } = opts;

  const t0 = ctx.currentTime + startOffset;
  const src = ctx.createBufferSource();
  src.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = filterType;
  filter.Q.setValueAtTime(q, t0);
  filter.frequency.setValueAtTime(freqStart, t0);
  if (freqMid) {
    filter.frequency.exponentialRampToValueAtTime(freqMid, t0 + duration * 0.48);
  }
  filter.frequency.exponentialRampToValueAtTime(freqEnd, t0 + duration);

  const lpf = ctx.createBiquadFilter();
  lpf.type = 'lowpass';
  lpf.frequency.setValueAtTime(5200, t0);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.linearRampToValueAtTime(gainPeak, t0 + duration * attack);
  if (hold > 0) {
    gain.gain.setValueAtTime(gainPeak * 0.82, t0 + duration * (attack + hold));
  }
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);

  src.connect(filter);
  filter.connect(lpf);
  lpf.connect(gain);

  if (typeof ctx.createStereoPanner === 'function') {
    const panner = ctx.createStereoPanner();
    panner.pan.setValueAtTime(panStart, t0);
    if (panEnd !== panStart) {
      panner.pan.linearRampToValueAtTime(panEnd, t0 + duration);
    }
    gain.connect(panner);
    panner.connect(ctx.destination);
  } else {
    gain.connect(ctx.destination);
  }

  src.start(t0);
  src.stop(t0 + duration + 0.06);
}

function scheduleChimeNote(ctx, freq, startOffset, duration, gainPeak, pan = 0, destination = ctx.destination) {
  const t0 = ctx.currentTime + startOffset;

  const osc1 = ctx.createOscillator();
  osc1.type = 'sine';
  osc1.frequency.setValueAtTime(freq, t0);

  const osc2 = ctx.createOscillator();
  osc2.type = 'triangle';
  osc2.frequency.setValueAtTime(freq * 2, t0);

  const g1 = ctx.createGain();
  const g2 = ctx.createGain();

  g1.gain.setValueAtTime(0.0001, t0);
  g1.gain.linearRampToValueAtTime(gainPeak, t0 + 0.035);
  g1.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);

  g2.gain.setValueAtTime(0.0001, t0);
  g2.gain.linearRampToValueAtTime(gainPeak * 0.14, t0 + 0.025);
  g2.gain.exponentialRampToValueAtTime(0.0001, t0 + duration * 0.55);

  const lpf = ctx.createBiquadFilter();
  lpf.type = 'lowpass';
  lpf.frequency.setValueAtTime(3200, t0);

  osc1.connect(g1);
  osc2.connect(g2);
  g1.connect(lpf);
  g2.connect(lpf);

  if (typeof ctx.createStereoPanner === 'function') {
    const panner = ctx.createStereoPanner();
    panner.pan.setValueAtTime(pan, t0);
    lpf.connect(panner);
    panner.connect(destination);
  } else {
    lpf.connect(destination);
  }

  osc1.start(t0);
  osc2.start(t0);
  osc1.stop(t0 + duration + 0.08);
  osc2.stop(t0 + duration + 0.08);
}

// =========================================================================
// Warm Romantic Felt-Piano & Airy String-Pad Background Music Loop
// Progression (Fmaj9 -> Dm9 -> Bbmaj7 -> C9sus4, 16-second tender loop)
// =========================================================================
const CHORD_PROGRESSION = [
  {
    pad: [174.61, 220.0, 261.63, 329.63], // Fmaj7
    arp: [
      { f: 349.23, t: 0.0, d: 3.1, p: -0.18 }, // F4
      { f: 440.0, t: 0.72, d: 2.8, p: -0.05 }, // A4
      { f: 523.25, t: 1.44, d: 2.9, p: 0.12 }, // C5
      { f: 659.25, t: 2.16, d: 3.2, p: 0.2 }, // E5
      { f: 523.25, t: 3.1, d: 2.2, p: 0.05 }, // C5
    ],
  },
  {
    pad: [146.83, 220.0, 261.63, 329.63], // Dm9
    arp: [
      { f: 293.66, t: 0.0, d: 3.0, p: -0.2 }, // D4
      { f: 440.0, t: 0.72, d: 2.7, p: -0.04 }, // A4
      { f: 523.25, t: 1.44, d: 2.8, p: 0.1 }, // C5
      { f: 659.25, t: 2.16, d: 3.0, p: 0.18 }, // E5
      { f: 587.33, t: 3.1, d: 2.3, p: 0.02 }, // D5
    ],
  },
  {
    pad: [116.54, 233.08, 293.66, 349.23], // Bbmaj7
    arp: [
      { f: 233.08, t: 0.0, d: 3.2, p: -0.16 }, // Bb3
      { f: 349.23, t: 0.72, d: 2.9, p: -0.02 }, // F4
      { f: 440.0, t: 1.44, d: 2.8, p: 0.12 }, // A4
      { f: 587.33, t: 2.16, d: 3.1, p: 0.2 }, // D5
      { f: 523.25, t: 3.1, d: 2.3, p: 0.06 }, // C5
    ],
  },
  {
    pad: [130.81, 220.0, 293.66, 392.0], // C6/9 airy resolution
    arp: [
      { f: 261.63, t: 0.0, d: 3.2, p: -0.18 }, // C4
      { f: 392.0, t: 0.72, d: 2.8, p: -0.04 }, // G4
      { f: 440.0, t: 1.44, d: 2.8, p: 0.1 }, // A4
      { f: 587.33, t: 2.16, d: 3.2, p: 0.18 }, // D5
      { f: 523.25, t: 3.05, d: 2.6, p: 0.04 }, // C5
    ],
  },
];

function scheduleFeltPianoNote(ctx, freq, startTime, duration, velocity, pan, destination) {
  // Soft warm fundamental + faint 2nd & 3rd partials simulating felt piano hammers
  const partials = [
    { ratio: 1.0, type: 'sine', gain: velocity },
    { ratio: 2.0, type: 'triangle', gain: velocity * 0.22 },
    { ratio: 3.0, type: 'sine', gain: velocity * 0.055 },
  ];

  const lpf = ctx.createBiquadFilter();
  lpf.type = 'lowpass';
  lpf.frequency.setValueAtTime(1650, startTime);
  lpf.frequency.exponentialRampToValueAtTime(520, startTime + duration);

  let outNode = lpf;
  if (typeof ctx.createStereoPanner === 'function') {
    const panner = ctx.createStereoPanner();
    panner.pan.setValueAtTime(pan, startTime);
    lpf.connect(panner);
    outNode = panner;
  }
  outNode.connect(destination);

  partials.forEach((p) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = p.type;
    osc.frequency.setValueAtTime(freq * p.ratio, startTime);
    // Tiny organic detune on overtones
    if (p.ratio > 1) {
      osc.detune.setValueAtTime((Math.random() - 0.5) * 3.5, startTime);
    }

    g.gain.setValueAtTime(0.0001, startTime);
    g.gain.linearRampToValueAtTime(p.gain, startTime + 0.028);
    g.gain.exponentialRampToValueAtTime(Math.max(p.gain * 0.35, 0.0002), startTime + Math.min(0.6, duration * 0.3));
    g.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(g);
    g.connect(lpf);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.08);
  });
}

function scheduleWarmPadChord(ctx, freqs, startTime, duration, destination) {
  const lpf = ctx.createBiquadFilter();
  lpf.type = 'lowpass';
  lpf.frequency.setValueAtTime(640, startTime);
  lpf.frequency.linearRampToValueAtTime(880, startTime + duration * 0.45);
  lpf.frequency.linearRampToValueAtTime(540, startTime + duration);

  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, startTime);
  g.gain.linearRampToValueAtTime(0.042, startTime + duration * 0.3);
  g.gain.setValueAtTime(0.036, startTime + duration * 0.72);
  g.gain.exponentialRampToValueAtTime(0.0001, startTime + duration + 0.4);

  lpf.connect(g);
  g.connect(destination);

  freqs.forEach((freq, i) => {
    const osc = ctx.createOscillator();
    osc.type = i % 2 === 0 ? 'sine' : 'triangle';
    osc.frequency.setValueAtTime(freq, startTime);
    osc.detune.setValueAtTime((i - 1.5) * 4.5, startTime);
    osc.connect(lpf);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.55);
  });
}

function scheduleMusicLoop(ctx, startAt) {
  if (!musicRunning || !musicBus) return;
  const barLen = 4.0;
  const totalLen = barLen * CHORD_PROGRESSION.length; // 16s loop

  CHORD_PROGRESSION.forEach((chord, idx) => {
    const barStart = startAt + idx * barLen;
    scheduleWarmPadChord(ctx, chord.pad, barStart, barLen, musicBus);
    chord.arp.forEach((note) => {
      scheduleFeltPianoNote(
        ctx,
        note.f,
        barStart + note.t,
        note.d,
        0.068,
        note.p,
        musicBus
      );
    });
  });

  // Schedule next seamless loop slightly ahead of time
  musicLoopTimer = window.setTimeout(() => {
    if (!musicRunning || !sharedCtx) return;
    scheduleMusicLoop(sharedCtx, Math.max(sharedCtx.currentTime + 0.05, startAt + totalLen));
  }, Math.max(500, (startAt + totalLen - ctx.currentTime - 1.2) * 1000));
}

export function startBackgroundMusic({ delaySeconds = 1.1 } = {}) {
  try {
    const ctx = getAudioContext();
    if (!ctx || musicRunning) return;

    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    musicBus = ctx.createGain();
    musicBus.gain.setValueAtTime(0.0001, ctx.currentTime);
    musicBus.gain.linearRampToValueAtTime(0.85, ctx.currentTime + delaySeconds + 2.4);
    musicBus.connect(ctx.destination);

    musicRunning = true;
    scheduleMusicLoop(ctx, ctx.currentTime + delaySeconds);
  } catch {
    // Ignore audio restrictions gracefully
  }
}

export function stopBackgroundMusic() {
  musicRunning = false;
  if (musicLoopTimer) {
    window.clearTimeout(musicLoopTimer);
    musicLoopTimer = null;
  }
  if (musicBus && sharedCtx) {
    try {
      const now = sharedCtx.currentTime;
      musicBus.gain.cancelScheduledValues(now);
      musicBus.gain.setValueAtTime(musicBus.gain.value || 0.001, now);
      musicBus.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);
    } catch {
      // Ignore cleanup issues
    }
  }
}

/**
 * Plays the ribbon untie + book-opening + gentle sparkle sound effect,
 * and seamlessly fades in the romantic wedding background music.
 */
export function playCardOpenSound({ reducedMotion = false } = {}) {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    if (reducedMotion) {
      const buf = createNoiseBuffer(ctx, 0.55, 0.72);
      scheduleNoiseLayer(ctx, {
        startOffset: 0.01,
        duration: 0.48,
        buffer: buf,
        freqStart: 950,
        freqEnd: 460,
        q: 0.9,
        gainPeak: 0.12,
        attack: 0.18,
        hold: 0.14,
      });
      scheduleChimeNote(ctx, 523.25, 0.08, 1.4, 0.025, 0);
      scheduleChimeNote(ctx, 659.25, 0.22, 1.5, 0.022, 0.1);
      startBackgroundMusic({ delaySeconds: 0.45 });
      return;
    }

    // 1. Delicate satin ribbon untie & slip whisper (0.14s – 0.92s)
    const ribbonBuf = createNoiseBuffer(ctx, 0.9, 0.34);
    scheduleNoiseLayer(ctx, {
      startOffset: 0.14,
      duration: 0.74,
      buffer: ribbonBuf,
      filterType: 'bandpass',
      freqStart: 1550,
      freqMid: 2850,
      freqEnd: 1150,
      q: 1.55,
      gainPeak: 0.095,
      attack: 0.16,
      hold: 0.22,
      panStart: 0.05,
      panEnd: -0.18,
    });

    const silkTailBuf = createNoiseBuffer(ctx, 0.65, 0.45);
    scheduleNoiseLayer(ctx, {
      startOffset: 0.32,
      duration: 0.56,
      buffer: silkTailBuf,
      filterType: 'bandpass',
      freqStart: 1150,
      freqMid: 1900,
      freqEnd: 780,
      q: 1.15,
      gainPeak: 0.075,
      attack: 0.18,
      hold: 0.12,
      panStart: -0.06,
      panEnd: 0.24,
    });

    // 2. Heavyweight cotton card / book cover swing open (0.86s – 2.08s)
    const bookBuf = createNoiseBuffer(ctx, 1.28, 0.72);
    scheduleNoiseLayer(ctx, {
      startOffset: 0.86,
      duration: 1.16,
      buffer: bookBuf,
      filterType: 'bandpass',
      freqStart: 480,
      freqMid: 1260,
      freqEnd: 380,
      q: 0.95,
      gainPeak: 0.19,
      attack: 0.22,
      hold: 0.24,
      panStart: 0.26,
      panEnd: -0.34,
    });

    // Crisp page-edge air flutter
    const edgeBuf = createNoiseBuffer(ctx, 0.85, 0.46);
    scheduleNoiseLayer(ctx, {
      startOffset: 0.98,
      duration: 0.76,
      buffer: edgeBuf,
      filterType: 'bandpass',
      freqStart: 1680,
      freqMid: 2350,
      freqEnd: 960,
      q: 1.7,
      gainPeak: 0.052,
      attack: 0.16,
      hold: 0.12,
      panStart: 0.2,
      panEnd: -0.22,
    });

    // 3. Soft dreamy wedding sparkle chime (warm Fmaj9 bloom as card appears)
    scheduleChimeNote(ctx, 523.25, 1.1, 2.0, 0.028, -0.18);
    scheduleChimeNote(ctx, 659.25, 1.24, 2.1, 0.026, 0.02);
    scheduleChimeNote(ctx, 783.99, 1.38, 2.2, 0.024, 0.18);
    scheduleChimeNote(ctx, 987.77, 1.54, 2.4, 0.02, -0.08);
    scheduleChimeNote(ctx, 1174.66, 1.72, 2.6, 0.017, 0.12);

    // 4. Gentle cushioned settle as the card comes to rest
    const settleBuf = createNoiseBuffer(ctx, 0.65, 0.86);
    scheduleNoiseLayer(ctx, {
      startOffset: 2.08,
      duration: 0.56,
      buffer: settleBuf,
      filterType: 'lowpass',
      freqStart: 920,
      freqEnd: 290,
      q: 0.7,
      gainPeak: 0.075,
      attack: 0.2,
      hold: 0.1,
      panStart: 0,
      panEnd: 0,
    });

    // 5. Fade in soft, warm looping wedding background music as the card opens
    startBackgroundMusic({ delaySeconds: 1.35 });
  } catch {
    // Ignore audio restrictions gracefully
  }
}
