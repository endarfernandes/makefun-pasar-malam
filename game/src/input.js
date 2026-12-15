// Mouse and keyboard input. Clicks are translated from CSS pixels into the
// game's 1280 x 800 logical space, then routed: hint button, overlay button,
// or a point inside one of the two panels (reported in panel coordinates,
// so either picture can be clicked). Arrows move a mirrored crosshair and
// Enter checks it, for keyboard-only play.

import { HINT_BUTTON, OVERLAY_BUTTON, PANEL_X, PANEL_Y, VIEW_H, VIEW_W } from './render.js';
import { PANEL_H, PANEL_W } from './differences.js';

function inside(point, rect) {
  return point.x >= rect.x && point.x <= rect.x + rect.w
    && point.y >= rect.y && point.y <= rect.y + rect.h;
}

export function attachInput(canvas, handlers) {
  function toLogical(event) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / rect.width) * VIEW_W,
      y: ((event.clientY - rect.top) / rect.height) * VIEW_H,
    };
  }

  canvas.addEventListener('pointerdown', (event) => {
    const point = toLogical(event);
    handlers.anyGesture();
    if (handlers.phase() !== 'play') {
      if (inside(point, OVERLAY_BUTTON)) handlers.overlayAction();
      return;
    }
    if (inside(point, HINT_BUTTON)) {
      handlers.hint();
      return;
    }
    for (let side = 0; side < 2; side += 1) {
      const localX = point.x - PANEL_X[side];
      const localY = point.y - PANEL_Y;
      if (localX >= 0 && localX <= PANEL_W && localY >= 0 && localY <= PANEL_H) {
        handlers.panelClick(side, localX, localY);
        return;
      }
    }
  });

  window.addEventListener('keydown', (event) => {
    const key = event.key.toLowerCase();
    handlers.anyGesture();
    if (key === 'h') handlers.hint();
    else if (key === 'r') handlers.restart();
    else if (key === '1' || key === '2' || key === '3') handlers.selectLevel(Number(key) - 1);
    else if (key === 'enter') handlers.enter();
    else if (key.startsWith('arrow')) {
      event.preventDefault();
      const step = event.shiftKey ? 42 : 16;
      const dx = key === 'arrowleft' ? -step : key === 'arrowright' ? step : 0;
      const dy = key === 'arrowup' ? -step : key === 'arrowdown' ? step : 0;
      handlers.moveCrosshair(dx, dy);
    }
  });
}
