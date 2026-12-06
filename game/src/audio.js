// audio.js — small sounds made on the fly: harbour water, gulls, footsteps, the bell.
// Nothing loads; WebAudio synthesises every note after the first click.

let ctx = null;
let master = null;
let muted = false;

export function startAudio() {
  if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = muted ? 0 : 0.5;
  master.connect(ctx.destination);
  harbourWater();
}

export function toggleMute() {
  muted = !muted;
  if (master) master.gain.value = muted ? 0 : 0.5;
  return muted;
}

function tone(freq, at, dur, type = 'sine', gain = 0.16, slideTo = null) {
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, at);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, at + dur);
  g.gain.setValueAtTime(0, at);
  g.gain.linearRampToValueAtTime(gain, at + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  osc.connect(g).connect(master);
  osc.start(at);
  osc.stop(at + dur + 0.05);
}

// Filtered noise, swelling slowly — water against the pier piles.
function harbourWater() {
  const len = ctx.sampleRate * 3;
  const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let last = 0;
  for (let i = 0; i < len; i++) {
    const white = Math.random() * 2 - 1;
    last = last * 0.96 + white * 0.04;
    data[i] = last * 3.2;
  }
  const src = ctx.createBufferSource();
  src.buffer = buffer;
  src.loop = true;
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 420;
  const g = ctx.createGain();
  g.gain.value = 0.10;
  const lfo = ctx.createOscillator();
  lfo.frequency.value = 0.09;
  const lfoGain = ctx.createGain();
  lfoGain.gain.value = 0.045;
  lfo.connect(lfoGain).connect(g.gain);
  src.connect(filter).connect(g).connect(master);
  src.start();
  lfo.start();
}

export function playClick() {
  if (!ctx) return;
  tone(880, ctx.currentTime, 0.07, 'triangle', 0.08);
}

export function playStep() {
  if (!ctx) return;
  tone(120 + Math.random() * 30, ctx.currentTime, 0.09, 'sine', 0.05, 70);
}

export function playPickup() {
  if (!ctx) return;
  const now = ctx.currentTime;
  tone(660, now, 0.12, 'triangle', 0.10);
  tone(990, now + 0.09, 0.16, 'triangle', 0.10);
}

export function playUnlock() {
  if (!ctx) return;
  const now = ctx.currentTime;
  tone(240, now, 0.08, 'square', 0.05);
  tone(180, now + 0.09, 0.10, 'square', 0.05);
  tone(520, now + 0.20, 0.14, 'triangle', 0.09);
}

export function playGull() {
  if (!ctx) return;
  const now = ctx.currentTime;
  tone(1450, now, 0.22, 'sawtooth', 0.018, 980);
  tone(1380, now + 0.28, 0.18, 'sawtooth', 0.014, 940);
}

// The great bell: a low fundamental with inharmonic partials, tolling three times.
export function playBell() {
  if (!ctx) return;
  const base = 174;
  for (let toll = 0; toll < 3; toll++) {
    const at = ctx.currentTime + toll * 1.35;
    for (const [ratio, gain, dur] of [[1, 0.30, 2.6], [2.02, 0.16, 1.9], [2.74, 0.10, 1.4], [3.76, 0.06, 0.9], [5.4, 0.03, 0.5]]) {
      tone(base * ratio, at, dur, 'sine', gain);
    }
    tone(2400, at, 0.06, 'triangle', 0.05);
  }
  const now = ctx.currentTime;
  [523, 659, 784].forEach((f, i) => tone(f, now + 4.2 + i * 0.22, 0.7, 'triangle', 0.07));
}
