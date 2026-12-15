// Pasar Malam — Seven Lanterns. A spot-the-difference hunt across three
// hand-painted Indonesian night scenes. This file owns the game state and
// rules; rendering lives in render.js + scene-*.js, difference data in
// differences.js, input in input.js, sound in audio.js, and screenshot
// staging in shots.js.

import { LEVELS, PANEL_H, PANEL_W, diffAt, quadrantOf } from './differences.js';
import { drawFrame } from './render.js';
import { attachInput } from './input.js';
import { buzz, chime, fanfare, hintSound, penalty, tick, unlockAudio } from './audio.js';
import { SHOT_TIME, shotName, stageShot } from './shots.js';

const HINTS_PER_LEVEL = 3;
const HINT_COOLDOWN = 12;
const HINT_PULSE = 2.6;
const MISTAKE_LIMIT = 3;
const MISTAKE_PENALTY = 10;

const state = {
  levelIndex: 0,
  phase: 'play', // play | complete | win | timeup
  found: new Set(),
  foundAt: new Map(),
  mistakes: 0, // current pips (0..2; the third triggers the penalty)
  totalMistakes: 0,
  hintsLeft: HINTS_PER_LEVEL,
  hintReadyAt: 0,
  hintQuadrant: null,
  hintUntil: 0,
  timeLeft: LEVELS[0].seconds,
  shakePanel: -1,
  shakeUntil: 0,
  crosshair: { x: PANEL_W / 2, y: PANEL_H / 2, on: false },
  stars: [0, 0, 0],
  message: '',
  messageUntil: 0,
  now: 0,
  frozen: false,
  lastTickSecond: -1,
};

const level = () => LEVELS[state.levelIndex];

function say(text, seconds = 2.6) {
  state.message = text;
  state.messageUntil = state.now + seconds;
}

function startLevel(index) {
  state.levelIndex = Math.max(0, Math.min(LEVELS.length - 1, index));
  state.phase = 'play';
  state.found = new Set();
  state.foundAt = new Map();
  state.mistakes = 0;
  state.totalMistakes = 0;
  state.hintsLeft = HINTS_PER_LEVEL;
  state.hintReadyAt = 0;
  state.hintQuadrant = null;
  state.hintUntil = 0;
  state.timeLeft = level().seconds;
  state.shakePanel = -1;
  state.crosshair = { x: PANEL_W / 2, y: PANEL_H / 2, on: false };
  state.message = '';
  state.lastTickSecond = -1;
}

function starsFor() {
  const frac = state.timeLeft / level().seconds;
  let stars = 1;
  if (frac > 0.22 && state.totalMistakes <= 4) stars = 2;
  if (frac > 0.45 && state.totalMistakes <= 1 && state.hintsLeft >= 2) stars = 3;
  return stars;
}

function finishLevel(silent = false) {
  state.stars[state.levelIndex] = Math.max(state.stars[state.levelIndex], starsFor());
  state.phase = state.levelIndex === LEVELS.length - 1 ? 'win' : 'complete';
  if (!silent) fanfare();
}

function checkPoint(side, x, y) {
  if (state.phase !== 'play') return;
  const diff = diffAt(level(), state.found, x, y);
  if (diff) {
    state.found.add(diff.id);
    state.foundAt.set(diff.id, state.now);
    chime(state.found.size - 1);
    if (state.found.size === level().diffs.length) {
      finishLevel();
    } else {
      say(`✓ ${diff.label} — ${level().diffs.length - state.found.size} to go`);
    }
    return;
  }
  // A miss: shake the clicked picture and fill a mistake pip.
  state.mistakes += 1;
  state.totalMistakes += 1;
  state.shakePanel = side;
  state.shakeUntil = state.now + 0.42;
  if (state.mistakes >= MISTAKE_LIMIT) {
    state.mistakes = 0;
    state.timeLeft = Math.max(0, state.timeLeft - MISTAKE_PENALTY);
    penalty();
    say(`Three mistakes — ${MISTAKE_PENALTY} seconds lost!`, 3);
    if (state.timeLeft <= 0) state.phase = 'timeup';
  } else {
    buzz();
    say('Not there — look again', 1.4);
  }
}

function useHint() {
  if (state.phase !== 'play') return;
  if (state.hintsLeft <= 0) {
    say('No hints left in this scene', 1.8);
    return;
  }
  if (state.now < state.hintReadyAt) {
    say(`Hint lantern is recharging… ${Math.ceil(state.hintReadyAt - state.now)}s`, 1.4);
    return;
  }
  const unfound = level().diffs.filter((d) => !state.found.has(d.id));
  if (unfound.length === 0) return;
  // Point at the quadrant of the sneakiest (last-listed) unfound difference.
  const target = unfound[unfound.length - 1];
  state.hintQuadrant = quadrantOf(target);
  state.hintUntil = state.now + HINT_PULSE;
  state.hintReadyAt = state.now + HINT_COOLDOWN;
  state.hintsLeft -= 1;
  hintSound();
  const names = ['top-left', 'top-right', 'bottom-left', 'bottom-right'];
  say(`A lantern glows over the ${names[state.hintQuadrant]} quarter…`, 2.6);
}

function overlayAction() {
  if (state.phase === 'complete') startLevel(state.levelIndex + 1);
  else if (state.phase === 'win') {
    state.stars = [0, 0, 0];
    startLevel(0);
  } else if (state.phase === 'timeup') startLevel(state.levelIndex);
}

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

attachInput(canvas, {
  anyGesture: unlockAudio,
  phase: () => state.phase,
  hint: useHint,
  restart: () => startLevel(state.levelIndex),
  selectLevel: (index) => startLevel(index),
  overlayAction,
  enter: () => {
    if (state.phase !== 'play') overlayAction();
    else if (state.crosshair.on) checkPoint(0, state.crosshair.x, state.crosshair.y);
  },
  panelClick: (side, x, y) => {
    state.crosshair.on = false;
    checkPoint(side, x, y);
  },
  moveCrosshair: (dx, dy) => {
    if (state.phase !== 'play') return;
    state.crosshair.on = true;
    state.crosshair.x = Math.max(8, Math.min(PANEL_W - 8, state.crosshair.x + dx));
    state.crosshair.y = Math.max(8, Math.min(PANEL_H - 8, state.crosshair.y + dy));
  },
});

startLevel(0);
const shot = shotName();
if (shot) {
  state.now = SHOT_TIME;
  stageShot(shot, state, { startLevel, level, finishLevel });
  state.now = SHOT_TIME;
}

let lastTimestamp = performance.now();
function frame(timestamp) {
  const dt = Math.min(0.05, (timestamp - lastTimestamp) / 1000);
  lastTimestamp = timestamp;
  if (!state.frozen) {
    state.now += dt;
    if (state.phase === 'play') {
      state.timeLeft = Math.max(0, state.timeLeft - dt);
      const whole = Math.ceil(state.timeLeft);
      if (whole <= 10 && whole > 0 && whole !== state.lastTickSecond) {
        state.lastTickSecond = whole;
        tick();
      }
      if (state.timeLeft <= 0) {
        state.phase = 'timeup';
        penalty();
      }
    }
  }
  drawFrame(ctx, state);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
