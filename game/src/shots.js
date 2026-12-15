// Screenshot staging behind ?shot=cover|harbor|arcade|complete.
// Each shot is a real game state reached through the same state the player
// produces — level chosen, some differences already found, a believable
// clock — with animation time frozen so the frame is identical every load.

import { quadrantOf } from './differences.js';

const SHOTS = {
  // Found rings spread across the scene (lantern, sign, cat), not stacked.
  cover: {
    level: 0,
    foundIds: ['red-lantern', 'sate-sign', 'market-cat'],
    mistakes: 1,
    hintsLeft: 2,
    timeLeft: 121,
  },
  // A hint has just been spent: quadrant pulse active, count decremented.
  harbor: { level: 1, found: 2, mistakes: 0, hintsLeft: 2, timeLeft: 104, hint: true },
  arcade: { level: 2, found: 4, mistakes: 2, hintsLeft: 1, timeLeft: 83 },
  complete: { level: 0, found: 7, mistakes: 1, hintsLeft: 2, timeLeft: 74 },
};

/** Frozen animation clock (seconds) used while staging a screenshot. */
export const SHOT_TIME = 12.4;

export function shotName() {
  const params = new URLSearchParams(window.location.search);
  const name = params.get('shot');
  return name && SHOTS[name] ? name : null;
}

/** Apply the named shot to a fresh state via the game's own helpers. */
export function stageShot(name, state, helpers) {
  const shot = SHOTS[name];
  if (!shot) return false;
  helpers.startLevel(shot.level);
  const diffs = helpers.level().diffs;
  const foundIds = shot.foundIds ?? diffs.slice(0, shot.found).map((d) => d.id);
  foundIds.forEach((id, i) => {
    state.found.add(id);
    state.foundAt.set(id, SHOT_TIME - 2 - i);
  });
  state.mistakes = shot.mistakes;
  state.totalMistakes = shot.mistakes;
  state.hintsLeft = shot.hintsLeft;
  state.timeLeft = shot.timeLeft;
  state.frozen = true;
  if (name === 'complete') {
    helpers.finishLevel(true);
    state.message = '';
  } else if (shot.hint) {
    // Mirror useHint(): pulse the quadrant of the last unfound difference,
    // with the pulse live and the recharge cooldown running.
    const unfound = diffs.filter((d) => !state.found.has(d.id));
    state.hintQuadrant = quadrantOf(unfound[unfound.length - 1]);
    state.hintUntil = SHOT_TIME + 2.6;
    state.hintReadyAt = SHOT_TIME + 12;
    const names = ['top-left', 'top-right', 'bottom-left', 'bottom-right'];
    state.message = `A lantern glows over the ${names[state.hintQuadrant]} quarter…`;
    state.messageUntil = SHOT_TIME + 60;
  } else {
    const last = diffs.find((d) => d.id === foundIds[foundIds.length - 1]);
    state.message = last ? last.label : '';
    state.messageUntil = SHOT_TIME + 60;
  }
  return true;
}
