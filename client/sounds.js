let ctx = null;
let muted = false;
let noiseBuffer = null;
let master = null;
let masterVolume = 1;
let musicBus = null;
let musicVolume = 1;

function output(ctxRef) {
  if (!master || master.context !== ctxRef) {
    master = ctxRef.createGain();
    master.gain.value = muted ? 0 : masterVolume;
    master.connect(ctxRef.destination);
  }
  return master;
}

function musicOutput(ctxRef) {
  const out = output(ctxRef);
  if (!musicBus || musicBus.context !== ctxRef) {
    musicBus = ctxRef.createGain();
    musicBus.gain.value = muted ? 0 : musicVolume;
    musicBus.connect(out);
  }
  return musicBus;
}

export function setMusicVolume(volume) {
  musicVolume = Math.min(1, Math.max(0, Number(volume)));
  if (Number.isNaN(musicVolume)) musicVolume = 1;
  if (musicBus) musicBus.gain.value = muted ? 0 : musicVolume;
  return musicVolume;
}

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

export function resumeAudio() {
  try {
    audio();
  } catch {}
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
  src.connect(filter).connect(gain).connect(output(ctxRef));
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
  osc.connect(gain).connect(output(ctxRef));
  osc.start(t0);
  osc.stop(t0 + duration + 0.02);
}

export function toggleMuted() {
  muted = !muted;
  if (!muted) audio();
  if (master && ctx) master.gain.value = muted ? 0 : masterVolume;
  return muted;
}

export function setMasterVolume(volume) {
  const value = Number(volume);
  masterVolume = Number.isFinite(value) ? Math.min(1, Math.max(0, value)) : 1;
  if (master && ctx) master.gain.value = muted ? 0 : masterVolume;
  return masterVolume;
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

export function playReloadClick(kind = 'mag') {
  const presets = {
    mag: { freq: 760, end: 440, burst: 3600, volume: 0.16 },
    holster: { freq: 520, end: 340, burst: 2400, volume: 0.1 },
    draw: { freq: 640, end: 420, burst: 3000, volume: 0.13 },
  };
  const preset = presets[kind] ?? presets.mag;
  tone({ type: 'square', freq: preset.freq, freqEnd: preset.end, duration: 0.06, volume: preset.volume });
  burst({ duration: 0.05, volume: preset.volume * 0.7, freq: preset.burst, q: 4 });
}

export function playBoltSlam() {
  burst({ duration: 0.05, volume: 0.18, freq: 4400, q: 6 });
  tone({ type: 'square', freq: 1000, freqEnd: 600, duration: 0.05, volume: 0.18, delay: 0.06 });
  burst({ duration: 0.1, volume: 0.28, freq: 3000, freqEnd: 800, delay: 0.12, q: 3 });
  tone({ type: 'triangle', freq: 230, freqEnd: 110, duration: 0.09, volume: 0.24, delay: 0.13 });
}

let wind = null;

export function startWind() {
  const ctxRef = audio();
  if (!ctxRef || muted || wind) return;
  const src = ctxRef.createBufferSource();
  src.buffer = noise(ctxRef);
  src.loop = true;
  const filter = ctxRef.createBiquadFilter();
  filter.type = 'bandpass';
  filter.Q.value = 2.2;
  filter.frequency.setValueAtTime(640, ctxRef.currentTime);
  filter.frequency.linearRampToValueAtTime(980, ctxRef.currentTime + 2.4);
  const gain = ctxRef.createGain();
  gain.gain.setValueAtTime(0.0001, ctxRef.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.22, ctxRef.currentTime + 0.6);
  src.connect(filter).connect(gain).connect(musicOutput(ctxRef));
  src.start();
  wind = { src, gain };
}

export function stopWind() {
  if (!wind) return;
  const { src, gain } = wind;
  wind = null;
  const ctxRef = audio();
  if (!ctxRef) {
    try { src.stop(); } catch {}
    return;
  }
  try {
    gain.gain.cancelScheduledValues(ctxRef.currentTime);
    gain.gain.setValueAtTime(Math.max(0.0001, gain.gain.value), ctxRef.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0008, ctxRef.currentTime + 0.5);
    src.stop(ctxRef.currentTime + 0.55);
  } catch {
    try { src.stop(); } catch {}
  }
}

export function playParachuteOpen() {
  burst({ duration: 0.5, volume: 0.42, freq: 1400, freqEnd: 260, q: 1.4 });
  tone({ type: 'sine', freq: 160, freqEnd: 70, duration: 0.35, volume: 0.3 });
  burst({ duration: 0.12, volume: 0.2, freq: 3800, freqEnd: 1200, delay: 0.05, q: 2 });
}

export function playDeepExplosion() {
  burst({ duration: 1.2, volume: 0.7, freq: 700, freqEnd: 45 });
  tone({ type: 'sine', freq: 95, freqEnd: 26, duration: 1.1, volume: 0.55 });
  burst({ duration: 0.5, volume: 0.34, freq: 4800, freqEnd: 700, delay: 0.02, q: 0.7 });
  burst({ duration: 0.7, volume: 0.2, freq: 420, freqEnd: 60, delay: 0.38 });
  burst({ duration: 0.9, volume: 0.12, freq: 320, freqEnd: 50, delay: 0.8 });
}

export function playSlide() {
  burst({ duration: 0.45, volume: 0.3, freq: 950, freqEnd: 280, q: 1.2 });
  tone({ type: 'triangle', freq: 140, freqEnd: 70, duration: 0.3, volume: 0.14 });
}

export function playDash() {
  burst({ duration: 0.18, volume: 0.24, freq: 700, freqEnd: 2600, type: 'highpass' });
  tone({ type: 'sine', freq: 320, freqEnd: 720, duration: 0.14, volume: 0.12 });
}

export function playBeep(final = false) {
  tone({ type: 'sine', freq: final ? 990 : 640, duration: 0.12, volume: 0.12 });
}

export function playZoneAlarm() {
  tone({ type: 'square', freq: 660, duration: 0.16, volume: 0.12 });
  tone({ type: 'square', freq: 495, duration: 0.22, volume: 0.12, delay: 0.2 });
  tone({ type: 'square', freq: 660, duration: 0.16, volume: 0.1, delay: 0.46 });
}

export function playEpicChord() {
  for (const [freq, volume] of [[261.63, 0.16], [329.63, 0.13], [392, 0.13], [523.25, 0.11], [659.25, 0.07]]) {
    tone({ type: 'sine', freq, duration: 2.8, volume });
    tone({ type: 'triangle', freq: freq * 2.002, duration: 2.4, volume: volume * 0.35, delay: 0.03 });
  }
  tone({ type: 'sine', freq: 130.81, duration: 3, volume: 0.2 });
  burst({ duration: 1.4, volume: 0.08, freq: 2600, freqEnd: 600, q: 0.6 });
}

let rotor = null;

export function startRotor() {
  const ctxRef = audio();
  if (!ctxRef || muted || rotor) return;
  const thump = ctxRef.createOscillator();
  thump.type = 'sawtooth';
  thump.frequency.value = 31;
  const sub = ctxRef.createOscillator();
  sub.type = 'triangle';
  sub.frequency.value = 62;
  const thumpGain = ctxRef.createGain();
  thumpGain.gain.value = 0.5;
  const chop = ctxRef.createOscillator();
  chop.type = 'sine';
  chop.frequency.value = 11.5;
  const chopGain = ctxRef.createGain();
  chopGain.gain.value = 0.42;
  chop.connect(chopGain).connect(thumpGain.gain);
  const airSrc = ctxRef.createBufferSource();
  airSrc.buffer = noise(ctxRef);
  airSrc.loop = true;
  const airFilter = ctxRef.createBiquadFilter();
  airFilter.type = 'lowpass';
  airFilter.frequency.value = 420;
  const airGain = ctxRef.createGain();
  airGain.gain.value = 0.12;
  const master = ctxRef.createGain();
  master.gain.setValueAtTime(0.0001, ctxRef.currentTime);
  master.gain.exponentialRampToValueAtTime(0.15, ctxRef.currentTime + 1.2);
  thump.connect(thumpGain).connect(master);
  sub.connect(thumpGain);
  airSrc.connect(airFilter).connect(airGain).connect(master);
  master.connect(musicOutput(ctxRef));
  thump.start();
  sub.start();
  chop.start();
  airSrc.start();
  rotor = { thump, sub, chop, airSrc, master };
}

export function stopRotor() {
  if (!rotor) return;
  const { thump, sub, chop, airSrc, master } = rotor;
  rotor = null;
  const ctxRef = audio();
  if (!ctxRef) {
    try { thump.stop(); sub.stop(); chop.stop(); airSrc.stop(); } catch {}
    return;
  }
  try {
    master.gain.cancelScheduledValues(ctxRef.currentTime);
    master.gain.setValueAtTime(Math.max(0.0001, master.gain.value), ctxRef.currentTime);
    master.gain.exponentialRampToValueAtTime(0.0008, ctxRef.currentTime + 0.6);
    thump.stop(ctxRef.currentTime + 0.65);
    sub.stop(ctxRef.currentTime + 0.65);
    chop.stop(ctxRef.currentTime + 0.65);
    airSrc.stop(ctxRef.currentTime + 0.65);
  } catch {
    try { thump.stop(); sub.stop(); chop.stop(); airSrc.stop(); } catch {}
  }
}

export function playHeartbeat() {
  tone({ type: 'sine', freq: 64, freqEnd: 38, duration: 0.16, volume: 0.5 });
  tone({ type: 'sine', freq: 56, freqEnd: 34, duration: 0.2, volume: 0.42, delay: 0.28 });
  tone({ type: 'sine', freq: 60, freqEnd: 36, duration: 0.16, volume: 0.38, delay: 0.85 });
  tone({ type: 'sine', freq: 52, freqEnd: 32, duration: 0.2, volume: 0.3, delay: 1.12 });
}
export function playDeploy() {
  tone({ type: 'sine', freq: 175, freqEnd: 65, duration: 0.3, volume: 0.32 });
  burst({ duration: 0.07, volume: 0.16, freq: 950, freqEnd: 280 });
}

export function playSpot() {
  tone({ type: 'sine', freq: 1250, freqEnd: 1750, duration: 0.09, volume: 0.15 });
  tone({ type: 'sine', freq: 1750, freqEnd: 1250, duration: 0.09, volume: 0.11, delay: 0.1 });
}
