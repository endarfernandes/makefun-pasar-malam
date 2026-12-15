// The three scenes and their seven differences each.
// Coordinates live in panel space (616 x 600): the same point is tested on
// whichever of the two pictures the player clicks. The painters in
// scene-*.js draw the left picture as the original and, for the right
// picture, apply exactly these seven changes — nothing else moves, because
// every decorative element is seeded identically for both panels.

export const PANEL_W = 616;
export const PANEL_H = 600;

export const LEVELS = [
  {
    id: 'lantern-row',
    name: 'Lantern Row',
    place: 'Pasar Malam · the night market',
    seconds: 180,
    diffs: [
      { id: 'red-lantern', x: 92, y: 66, r: 38, type: 'missing', label: 'The big red lantern has vanished' },
      { id: 'awning-colour', x: 308, y: 348, r: 46, type: 'count', label: 'The middle awning lost a stripe.' },
      { id: 'sate-sign', x: 308, y: 408, r: 42, type: 'sign', label: 'SATE became SOTO' },
      { id: 'fruit-pile', x: 62, y: 438, r: 38, type: 'count', label: 'The orange pile lost its top layer' },
      { id: 'market-cat', x: 539, y: 571, r: 44, type: 'moved', label: 'The cat moved off its crate' },
      { id: 'sky-balloon', x: 452, y: 118, r: 36, type: 'extra', label: 'A striped balloon appeared' },
      { id: 'wheel-cabin', x: 195, y: 137, r: 32, type: 'recolor', label: 'One ferris-wheel cabin changed colour' },
    ],
  },
  {
    id: 'harbor-dusk',
    name: 'Harbor Dusk',
    place: 'Pelabuhan · fishing boats at dusk',
    seconds: 165,
    diffs: [
      { id: 'gull', x: 428, y: 96, r: 32, type: 'missing', label: 'One gull flew away' },
      { id: 'hull-colour', x: 276, y: 456, r: 44, type: 'count', label: 'The big boat lost a porthole.' },
      { id: 'ikan-sign', x: 69, y: 452, r: 38, type: 'sign', label: 'IKAN became UDANG' },
      { id: 'crate-stack', x: 181, y: 451, r: 36, type: 'count', label: 'The crate stack lost its top crate' },
      { id: 'buoy', x: 358, y: 512, r: 38, type: 'moved', label: 'The buoy drifted right' },
      { id: 'dock-lantern', x: 470, y: 552, r: 34, type: 'extra', label: 'A lantern appeared on the dock post' },
      { id: 'lighthouse-stripe', x: 528, y: 272, r: 36, type: 'recolor', label: 'A lighthouse stripe changed colour' },
    ],
  },
  {
    id: 'old-town-arcade',
    name: 'Old Town Arcade',
    place: 'Kota Tua · shophouses after rain',
    seconds: 150,
    diffs: [
      { id: 'hanging-plant', x: 52, y: 398, r: 34, type: 'missing', label: 'The hanging plant is gone' },
      { id: 'door-colour', x: 308, y: 480, r: 42, type: 'count', label: 'The bookshop door lost a pane.' },
      { id: 'buku-sign', x: 308, y: 300, r: 42, type: 'sign', label: 'BUKU became BAJU' },
      { id: 'step-cats', x: 500, y: 500, r: 38, type: 'count', label: 'One of the three cats left' },
      { id: 'clock-hands', x: 308, y: 128, r: 32, type: 'moved', label: 'The clock hands moved' },
      { id: 'star-sign', x: 408, y: 392, r: 34, type: 'extra', label: 'A round star sign appeared' },
      { id: 'curtain-colour', x: 508, y: 168, r: 34, type: 'recolor', label: 'The upstairs curtains changed colour' },
    ],
  },
];

/**
 * Which unfound difference (if any) sits under a panel-space point.
 * Nearest centre wins when radii overlap; already-found rings are inert.
 */
export function diffAt(level, found, x, y) {
  let best = null;
  let bestDist = Infinity;
  for (const diff of level.diffs) {
    if (found.has(diff.id)) continue;
    const dist = Math.hypot(x - diff.x, y - diff.y);
    if (dist <= diff.r && dist < bestDist) {
      best = diff;
      bestDist = dist;
    }
  }
  return best;
}

/** Quadrant (0 top-left … 3 bottom-right) a difference hides in, for hints. */
export function quadrantOf(diff) {
  const col = diff.x < PANEL_W / 2 ? 0 : 1;
  const row = diff.y < PANEL_H / 2 ? 0 : 1;
  return row * 2 + col;
}
