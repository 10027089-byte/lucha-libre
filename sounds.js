let ctx = null;
let muted = false;
let noiseBuffer = null;

function audio() {
  if (typeof window === 'undefined') return null;
  if (!ctx) {
    const Ctor = window.AudioContext ?? window.webkitAudioContext;
    if (!Ctor) return null;
    ctx = new Ctor();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function noise(ctxRef) {
  if (!noiseBuffer) {
    noiseBuffer = ctxRef.createBuffer(1, ctxRef.sampleRate * 0.6, ctxRef.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < data.length; i += 1) data[i] = Math.random() * 2 - 1;
  }
  return noiseBuffer;
}

function burst({ duration = 0.15, volume = 0.3, type = 'lowpass', freq = 1200, freqEnd = null, delay = 0, q = 1 } = {}) {
  const ctxRef = audio();
  if (!ctxRef || muted) return;
  const t0 = ctxRef.currentTime + delay;
  const src = ctxRef.createBufferSource();
  src.buffer = noise(ctxRef);
  src.loop = true;
  const filter = ctxRef.createBiquadFilter();
  filter.type = type;
  filter.Q.value = q;
  filter.frequency.setValueAtTime(freq, t0);
  if (freqEnd !== null) filter.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), t0 + duration);
  const gain = ctxRef.createGain();
  gain.gain.setValueAtTime(volume, t0);
  gain.gain.exponentialRampToValueAtTime(0.0008, t0 + duration);
  src.connect(filter).connect(gain).connect(ctxRef.destination);
  src.start(t0);
  src.stop(t0 + duration + 0.02);
}

function tone({ type = 'sine', freq = 440, freqEnd = null, duration = 0.12, volume = 0.2, delay = 0 } = {}) {
  const ctxRef = audio();
  if (!ctxRef || muted) return;
  const t0 = ctxRef.currentTime + delay;
  const osc = ctxRef.createOscillator();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (freqEnd !== null) osc.frequency.exponentialRampToValueAtTime(Math.max(30, freqEnd), t0 + duration);
  const gain = ctxRef.createGain();
  gain.gain.setValueAtTime(volume, t0);
  gain.gain.exponentialRampToValueAtTime(0.0008, t0 + duration);
  osc.connect(gain).connect(ctxRef.destination);
  osc.start(t0);
  osc.stop(t0 + duration + 0.02);
}

export function toggleMuted() {
  muted = !muted;
  if (!muted) audio();
  return muted;
}

export function playShot(weaponId) {
  switch (weaponId) {
    case 'pistol':
      burst({ duration: 0.12, volume: 0.4, freq: 2600, freqEnd: 500 });
      tone({ type: 'square', freq: 210, freqEnd: 70, duration: 0.1, volume: 0.22 });
      break;
    case 'revolver':
      burst({ duration: 0.2, volume: 0.5, freq: 1900, freqEnd: 320 });
      tone({ type: 'square', freq: 150, freqEnd: 55, duration: 0.16, volume: 0.3 });
      break;
    case 'duals':
      burst({ duration: 0.09, volume: 0.32, freq: 2900, freqEnd: 700 });
      tone({ type: 'square', freq: 240, freqEnd: 90, duration: 0.08, volume: 0.18 });
      break;
    case 'ak27':
      burst({ duration: 0.1, volume: 0.4, freq: 2200, freqEnd: 420 });
      tone({ type: 'sawtooth', freq: 180, freqEnd: 60, duration: 0.1, volume: 0.24 });
      break;
    case 'shotgun':
      burst({ duration: 0.32, volume: 0.55, freq: 1500, freqEnd: 160 });
      tone({ type: 'square', freq: 110, freqEnd: 40, duration: 0.26, volume: 0.36 });
      break;
    case 'sniper':
      burst({ duration: 0.4, volume: 0.5, freq: 3400, freqEnd: 220, q: 2 });
      tone({ type: 'sawtooth', freq: 130, freqEnd: 45, duration: 0.32, volume: 0.3 });
      break;
    case 'mg':
      burst({ duration: 0.07, volume: 0.34, freq: 2600, freqEnd: 600 });
      tone({ type: 'square', freq: 200, freqEnd: 80, duration: 0.06, volume: 0.16 });
      break;
    default:
      burst({ duration: 0.12, volume: 0.35, freq: 2400, freqEnd: 500 });
  }
}

export function playReload() {
  tone({ type: 'square', freq: 700, freqEnd: 420, duration: 0.07, volume: 0.14 });
  burst({ duration: 0.06, volume: 0.12, freq: 3400, delay: 0.42, q: 4 });
  tone({ type: 'square', freq: 520, freqEnd: 300, duration: 0.06, volume: 0.14, delay: 0.85 });
  burst({ duration: 0.08, volume: 0.16, freq: 4200, delay: 1.12, q: 5 });
  tone({ type: 'square', freq: 880, freqEnd: 620, duration: 0.05, volume: 0.18, delay: 1.2 });
}

export function playMelee(hit) {
  burst({ duration: 0.1, volume: 0.14, freq: 900, freqEnd: 2400, type: 'highpass' });
  if (hit) {
    burst({ duration: 0.12, volume: 0.3, freq: 700, freqEnd: 180 });
    tone({ type: 'triangle', freq: 160, freqEnd: 60, duration: 0.12, volume: 0.26 });
  }
}

export function playHurt() {
  tone({ type: 'triangle', freq: 190, freqEnd: 80, duration: 0.14, volume: 0.24 });
  burst({ duration: 0.09, volume: 0.16, freq: 900, freqEnd: 300 });
}

export function playHitConfirm() {
  tone({ type: 'square', freq: 1150, freqEnd: 900, duration: 0.05, volume: 0.1 });
}

export function playExplosion() {
  burst({ duration: 0.85, volume: 0.65, freq: 900, freqEnd: 60 });
  tone({ type: 'sine', freq: 120, freqEnd: 32, duration: 0.7, volume: 0.5 });
  burst({ duration: 0.3, volume: 0.3, freq: 4200, freqEnd: 900, delay: 0.02, q: 0.8 });
}

export function playBell() {
  for (const [freq, volume, delay] of [[1420, 0.32, 0], [2130, 0.18, 0], [3560, 0.09, 0]]) {
    tone({ type: 'sine', freq, duration: 1.6, volume, delay });
  }
  tone({ type: 'sine', freq: 1420, duration: 1.4, volume: 0.14, delay: 0.45 });
}

export function playPurchase() {
  tone({ type: 'square', freq: 640, duration: 0.08, volume: 0.14 });
  tone({ type: 'square', freq: 960, duration: 0.12, volume: 0.14, delay: 0.09 });
}

export function playError() {
  tone({ type: 'square', freq: 220, freqEnd: 140, duration: 0.18, volume: 0.14 });
}
