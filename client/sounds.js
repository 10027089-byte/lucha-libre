let ctx = null;
let master = null;
let musicGain = null;
let muted = false;
let adMuted = false;
let masterVolume = 0.8;
let musicVolume = 0.5;
let rotorNodes = null;
let windNodes = null;

function ac() {
  if (typeof window === 'undefined') return null;
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = muted ? 0 : masterVolume;
    master.connect(ctx.destination);
    musicGain = ctx.createGain();
    musicGain.gain.value = musicVolume;
    musicGain.connect(master);
  }
  if (ctx.state === 'suspended') ctx.resume().catch(() => {});
  return ctx;
}

function env(gainNode, t0, peak, attack, decay) {
  const g = gainNode.gain;
  g.setValueAtTime(0.0001, t0);
  g.linearRampToValueAtTime(peak, t0 + attack);
  g.exponentialRampToValueAtTime(0.0001, t0 + attack + decay);
}

function tone({ freq = 440, freqEnd = null, type = 'square', peak = 0.2, attack = 0.005, decay = 0.15, delay = 0, dest = null }) {
  const c = ac();
  if (!c) return;
  const t0 = c.currentTime + delay;
  const osc = c.createOscillator();
  const g = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (freqEnd != null) osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), t0 + attack + decay);
  env(g, t0, peak, attack, decay);
  osc.connect(g).connect(dest || master);
  osc.start(t0);
  osc.stop(t0 + attack + decay + 0.05);
}

function noise({ peak = 0.25, attack = 0.002, decay = 0.12, delay = 0, filterFreq = 1800, type = 'lowpass', q = 0.8, dest = null }) {
  const c = ac();
  if (!c) return;
  const t0 = c.currentTime + delay;
  const dur = attack + decay + 0.05;
  const buffer = c.createBuffer(1, Math.ceil(c.sampleRate * dur), c.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  const src = c.createBufferSource();
  src.buffer = buffer;
  const filter = c.createBiquadFilter();
  filter.type = type;
  filter.frequency.value = filterFreq;
  filter.Q.value = q;
  const g = c.createGain();
  env(g, t0, peak, attack, decay);
  src.connect(filter).connect(g).connect(dest || master);
  src.start(t0);
}

function applyGain() {
  if (master) master.gain.value = (muted || adMuted) ? 0 : masterVolume;
}

export function setAdMuted(on) {
  adMuted = Boolean(on);
  applyGain();
}

export function setMasterVolume(volume) {
  masterVolume = Math.max(0, Math.min(1, Number(volume) || 0));
  applyGain();
}

export function setMusicVolume(volume) {
  musicVolume = Math.max(0, Math.min(1, Number(volume) || 0));
  if (musicGain) musicGain.gain.value = musicVolume;
}

export function toggleMuted() {
  muted = !muted;
  applyGain();
  return muted;
}

export function resumeAudio() {
  ac();
}

export function playShot(weaponId = 'pistol') {
  switch (weaponId) {
    case 'ak27':
      noise({ peak: 0.3, decay: 0.09, filterFreq: 2200 });
      tone({ freq: 160, freqEnd: 70, type: 'sawtooth', peak: 0.22, decay: 0.09 });
      break;
    case 'shotgun':
      noise({ peak: 0.4, decay: 0.22, filterFreq: 1200 });
      tone({ freq: 110, freqEnd: 45, type: 'sawtooth', peak: 0.3, decay: 0.2 });
      break;
    case 'sniper':
      noise({ peak: 0.42, decay: 0.3, filterFreq: 3200, type: 'highpass' });
      tone({ freq: 220, freqEnd: 50, type: 'sawtooth', peak: 0.3, decay: 0.28 });
      break;
    case 'mg':
      noise({ peak: 0.26, decay: 0.06, filterFreq: 2600 });
      tone({ freq: 180, freqEnd: 80, type: 'square', peak: 0.18, decay: 0.06 });
      break;
    case 'revolver':
      noise({ peak: 0.34, decay: 0.16, filterFreq: 1800 });
      tone({ freq: 140, freqEnd: 60, type: 'sawtooth', peak: 0.24, decay: 0.15 });
      break;
    default:
      noise({ peak: 0.28, decay: 0.1, filterFreq: 2400 });
      tone({ freq: 190, freqEnd: 80, type: 'square', peak: 0.2, decay: 0.09 });
  }
}

export function playReload() {
  playReloadClick('mag');
  tone({ freq: 320, type: 'square', peak: 0.12, decay: 0.06, delay: 0.12 });
  playBoltSlam();
}

export function playReloadClick(kind = 'mag') {
  if (kind === 'bolt') {
    noise({ peak: 0.16, decay: 0.07, filterFreq: 3000, type: 'highpass' });
    tone({ freq: 520, type: 'square', peak: 0.1, decay: 0.05 });
  } else {
    noise({ peak: 0.14, decay: 0.06, filterFreq: 2400, type: 'highpass' });
    tone({ freq: 420, type: 'square', peak: 0.09, decay: 0.05 });
  }
}

export function playBoltSlam() {
  noise({ peak: 0.2, decay: 0.08, filterFreq: 2800, type: 'highpass' });
  tone({ freq: 300, freqEnd: 140, type: 'square', peak: 0.14, decay: 0.08 });
}

export function playMelee(hit = false) {
  noise({ peak: 0.2, decay: 0.08, filterFreq: 1400 });
  if (hit) tone({ freq: 240, freqEnd: 90, type: 'sawtooth', peak: 0.24, decay: 0.12 });
}

export function playHurt() {
  tone({ freq: 220, freqEnd: 90, type: 'sawtooth', peak: 0.22, decay: 0.2 });
  noise({ peak: 0.14, decay: 0.15, filterFreq: 900 });
}

export function playHitConfirm() {
  tone({ freq: 880, type: 'square', peak: 0.1, decay: 0.06 });
  tone({ freq: 1320, type: 'square', peak: 0.08, decay: 0.08, delay: 0.05 });
}

export function playExplosion() {
  noise({ peak: 0.5, decay: 0.5, filterFreq: 700 });
  tone({ freq: 90, freqEnd: 30, type: 'sawtooth', peak: 0.4, decay: 0.5 });
}

export function playDeepExplosion() {
  noise({ peak: 0.5, decay: 0.9, filterFreq: 400 });
  tone({ freq: 70, freqEnd: 24, type: 'sine', peak: 0.5, decay: 0.9 });
}

export function playBell() {
  tone({ freq: 1180, type: 'sine', peak: 0.24, decay: 0.9 });
  tone({ freq: 1570, type: 'sine', peak: 0.16, decay: 1.1, delay: 0.02 });
}

export function playPurchase() {
  tone({ freq: 660, type: 'square', peak: 0.14, decay: 0.08 });
  tone({ freq: 990, type: 'square', peak: 0.14, decay: 0.12, delay: 0.08 });
}

export function playError() {
  tone({ freq: 200, type: 'sawtooth', peak: 0.16, decay: 0.18 });
  tone({ freq: 150, type: 'sawtooth', peak: 0.16, decay: 0.22, delay: 0.1 });
}

export function playSlide() {
  noise({ peak: 0.16, decay: 0.3, filterFreq: 800 });
}

export function playDash() {
  noise({ peak: 0.18, decay: 0.16, filterFreq: 1600, type: 'highpass' });
}

export function playBeep(final = false) {
  tone({ freq: final ? 1050 : 740, type: 'square', peak: 0.12, decay: final ? 0.2 : 0.09 });
}

export function playZoneAlarm() {
  for (let i = 0; i < 3; i++) tone({ freq: 620, type: 'square', peak: 0.12, decay: 0.12, delay: i * 0.18 });
}

export function playEpicChord() {
  [261.6, 329.6, 392, 523.2].forEach((freq, i) => tone({ freq, type: 'triangle', peak: 0.14, attack: 0.04, decay: 1.4, delay: i * 0.06 }));
}

export function playParachuteOpen() {
  noise({ peak: 0.3, attack: 0.01, decay: 0.5, filterFreq: 1000 });
}

export function playHeartbeat() {
  tone({ freq: 60, type: 'sine', peak: 0.3, decay: 0.18 });
  tone({ freq: 55, type: 'sine', peak: 0.26, decay: 0.16, delay: 0.24 });
}

export function playDeploy() {
  tone({ freq: 520, type: 'square', peak: 0.14, decay: 0.1 });
  tone({ freq: 780, type: 'square', peak: 0.14, decay: 0.16, delay: 0.1 });
}

export function playSpot() {
  tone({ freq: 1400, type: 'sine', peak: 0.08, decay: 0.08 });
}

export function startWind() {
  const c = ac();
  if (!c || windNodes) return;
  const buffer = c.createBuffer(1, c.sampleRate * 2, c.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  const src = c.createBufferSource();
  src.buffer = buffer;
  src.loop = true;
  const filter = c.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = 600;
  const g = c.createGain();
  g.gain.value = 0.12;
  src.connect(filter).connect(g).connect(master);
  src.start();
  windNodes = { src, g };
}

export function stopWind() {
  if (!windNodes) return;
  try {
    windNodes.g.gain.setTargetAtTime(0.0001, ac().currentTime, 0.2);
    windNodes.src.stop(ac().currentTime + 0.6);
  } catch {}
  windNodes = null;
}

export function startRotor() {
  const c = ac();
  if (!c || rotorNodes) return;
  const osc = c.createOscillator();
  osc.type = 'sawtooth';
  osc.frequency.value = 22;
  const lfo = c.createOscillator();
  lfo.type = 'sine';
  lfo.frequency.value = 11;
  const lfoGain = c.createGain();
  lfoGain.gain.value = 8;
  lfo.connect(lfoGain).connect(osc.frequency);
  const filter = c.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 240;
  const g = c.createGain();
  g.gain.value = 0.07;
  osc.connect(filter).connect(g).connect(master);
  osc.start();
  lfo.start();
  rotorNodes = { osc, lfo, g };
}

export function stopRotor() {
  if (!rotorNodes) return;
  try {
    rotorNodes.g.gain.setTargetAtTime(0.0001, ac().currentTime, 0.3);
    rotorNodes.osc.stop(ac().currentTime + 1);
    rotorNodes.lfo.stop(ac().currentTime + 1);
  } catch {}
  rotorNodes = null;
}
