// Generated WebAudio sounds — no audio files. The context is created on the
// first user gesture so browsers never block it, and every cue is a few
// oscillators with a soft envelope: a rising chime for a find (pitch climbs
// with each difference), a low buzz for a mistake, a small fanfare to finish.

let ctx = null;
let master = null;

export function unlockAudio() {
  if (ctx) {
    if (ctx.state === 'suspended') ctx.resume();
    return;
  }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = 0.5;
  master.connect(ctx.destination);
}

function tone(freq, start, dur, type = 'sine', gain = 0.22) {
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const env = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  env.gain.setValueAtTime(0, start);
  env.gain.linearRampToValueAtTime(gain, start + 0.015);
  env.gain.exponentialRampToValueAtTime(0.0001, start + dur);
  osc.connect(env);
  env.connect(master);
  osc.start(start);
  osc.stop(start + dur + 0.05);
}

/** Two-note chime; `step` (0–6) raises the pitch as the hunt progresses. */
export function chime(step = 0) {
  if (!ctx) return;
  const base = 659.25 * Math.pow(2, step / 12); // E5 climbing by semitones
  const t = ctx.currentTime;
  tone(base, t, 0.34, 'sine', 0.24);
  tone(base * 1.5, t + 0.09, 0.42, 'sine', 0.2);
  tone(base * 2, t + 0.09, 0.3, 'triangle', 0.08);
}

export function buzz() {
  if (!ctx) return;
  const t = ctx.currentTime;
  tone(146.83, t, 0.26, 'sawtooth', 0.1);
  tone(138.59, t + 0.02, 0.26, 'square', 0.05);
}

export function penalty() {
  if (!ctx) return;
  const t = ctx.currentTime;
  tone(392, t, 0.16, 'triangle', 0.18);
  tone(311.13, t + 0.14, 0.16, 'triangle', 0.18);
  tone(233.08, t + 0.28, 0.34, 'triangle', 0.2);
}

export function hintSound() {
  if (!ctx) return;
  const t = ctx.currentTime;
  tone(880, t, 0.2, 'sine', 0.14);
  tone(1174.66, t + 0.12, 0.3, 'sine', 0.14);
}

export function fanfare() {
  if (!ctx) return;
  const t = ctx.currentTime;
  const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
  notes.forEach((freq, i) => {
    tone(freq, t + i * 0.13, 0.44, 'triangle', 0.2);
    tone(freq / 2, t + i * 0.13, 0.44, 'sine', 0.1);
  });
}

export function tick() {
  if (!ctx) return;
  tone(1046.5, ctx.currentTime, 0.07, 'square', 0.045);
}
