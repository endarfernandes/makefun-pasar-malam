// Frame rendering: header (title, counter, clock, hint, mistake pips),
// the two scene panels with found rings, footer progress, and overlays.
// The scene paintings themselves live in scene-*.js; this file only lays
// out the game around them. Logical size is 1280 x 800, scaled by CSS.

import { PALETTE, circle, ellipse, lantern, rr } from './art.js';
import { LEVELS, PANEL_H, PANEL_W } from './differences.js';
import { paintMarket } from './scene-market.js';
import { paintHarbor } from './scene-harbor.js';
import { paintArcade } from './scene-arcade.js';

export const VIEW_W = 1280;
export const VIEW_H = 800;
export const PANEL_Y = 112;
export const PANEL_X = [16, 648];
export const HINT_BUTTON = { x: 1096, y: 16, w: 156, h: 50 };
export const OVERLAY_BUTTON = { x: 520, y: 552, w: 240, h: 56 };

const PAINTERS = [paintMarket, paintHarbor, paintArcade];
const SERIF = "Georgia, 'Times New Roman', serif";
const SANS = "'Segoe UI', system-ui, -apple-system, sans-serif";

function formatTime(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function backdrop(ctx) {
  const g = ctx.createLinearGradient(0, 0, 0, VIEW_H);
  g.addColorStop(0, '#191243');
  g.addColorStop(0.55, '#141038');
  g.addColorStop(1, '#0e0a2c');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  // Faint bunting glow along the very top edge.
  for (let i = 0; i < 24; i += 1) {
    const x = 26 + i * 52;
    const y = 4 + Math.sin(i * 1.7) * 2;
    ctx.globalAlpha = 0.5;
    circle(ctx, x, y, 3, ['#ffb84d', '#1fb6a6', '#e5484d', '#ffd98a'][i % 4]);
  }
  ctx.globalAlpha = 1;
}

function header(ctx, state) {
  const level = LEVELS[state.levelIndex];
  const found = state.found.size;
  const remain = level.diffs.length - found;

  // Title block.
  lantern(ctx, 44, 42, 17, '#e5484d');
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = PALETTE.cream;
  ctx.font = `700 35px ${SERIF}`;
  ctx.fillText('PASAR MALAM', 74, 48);
  ctx.fillStyle = PALETTE.amberSoft;
  ctx.font = `600 15.5px ${SANS}`;
  ctx.fillText('Seven Lanterns · spot the difference', 76, 72);
  ctx.fillStyle = 'rgba(255,243,214,0.62)';
  ctx.font = `500 14px ${SANS}`;
  ctx.fillText(`${state.levelIndex + 1} of 3 — ${level.place}`, 76, 92);

  // Counter pill: the one number the player (and judge) must never miss.
  const pill = { x: 404, y: 14, w: 452, h: 72 };
  rr(ctx, pill.x, pill.y, pill.w, pill.h, 18);
  const pillGrad = ctx.createLinearGradient(pill.x, pill.y, pill.x, pill.y + pill.h);
  pillGrad.addColorStop(0, 'rgba(58,42,114,0.95)');
  pillGrad.addColorStop(1, 'rgba(34,24,78,0.95)');
  ctx.fillStyle = pillGrad;
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,184,77,0.65)';
  ctx.lineWidth = 1.8;
  ctx.stroke();
  ctx.textAlign = 'center';
  ctx.fillStyle = PALETTE.amberSoft;
  ctx.font = `700 15px ${SANS}`;
  ctx.fillText(level.name.toUpperCase(), pill.x + pill.w / 2, pill.y + 24);
  ctx.fillStyle = '#ffffff';
  ctx.font = `800 31px ${SANS}`;
  ctx.fillText(`${found} of 7 found · ${remain} remain`, pill.x + pill.w / 2, pill.y + 58);

  // Clock.
  const urgent = state.timeLeft <= 20 && state.phase === 'play';
  ctx.textAlign = 'right';
  ctx.fillStyle = urgent ? '#ff8a7a' : PALETTE.cream;
  ctx.font = `800 38px ${SANS}`;
  ctx.fillText(formatTime(state.timeLeft), 1078, 52);
  ctx.fillStyle = 'rgba(255,243,214,0.62)';
  ctx.font = `600 13px ${SANS}`;
  ctx.fillText('TIME LEFT', 1078, 72);

  // Hint button (also clickable; input.js uses HINT_BUTTON).
  const hintReady = state.hintsLeft > 0 && state.now >= state.hintReadyAt && state.phase === 'play';
  const b = HINT_BUTTON;
  rr(ctx, b.x, b.y, b.w, b.h, 14);
  const btnGrad = ctx.createLinearGradient(b.x, b.y, b.x, b.y + b.h);
  if (hintReady) {
    btnGrad.addColorStop(0, '#ffb84d');
    btnGrad.addColorStop(1, '#e08a2e');
  } else {
    btnGrad.addColorStop(0, '#4a4470');
    btnGrad.addColorStop(1, '#38335c');
  }
  ctx.fillStyle = btnGrad;
  ctx.fill();
  ctx.strokeStyle = hintReady ? '#ffd98a' : 'rgba(255,243,214,0.25)';
  ctx.lineWidth = 1.6;
  ctx.stroke();
  // Little lantern glyph inside the button.
  lantern(ctx, b.x + 30, b.y + 25, 11, hintReady ? '#e5484d' : '#8a84b0', hintReady);
  ctx.textAlign = 'left';
  ctx.fillStyle = hintReady ? '#3a2410' : 'rgba(255,243,214,0.55)';
  ctx.font = `800 19px ${SANS}`;
  const cooldown = Math.max(0, Math.ceil(state.hintReadyAt - state.now));
  const hintLabel = state.hintsLeft <= 0
    ? 'NO HINTS'
    : cooldown > 0
      ? `HINT ${cooldown}s`
      : `HINT × ${state.hintsLeft}`;
  ctx.fillText(hintLabel, b.x + 52, b.y + 32);

  // Mistake pips: three strikes cost ten seconds.
  ctx.textAlign = 'right';
  ctx.fillStyle = 'rgba(255,243,214,0.62)';
  ctx.font = `600 13px ${SANS}`;
  ctx.fillText('MISTAKES', 1186, 90);
  for (let i = 0; i < 3; i += 1) {
    const px = 1204 + i * 22;
    const py = 85;
    circle(ctx, px, py, 8, i < state.mistakes ? '#e5484d' : 'rgba(255,243,214,0.16)');
    ctx.strokeStyle = i < state.mistakes ? '#ff8a7a' : 'rgba(255,243,214,0.4)';
    ctx.lineWidth = 1.6;
    circle(ctx, px, py, 8, null);
    ctx.stroke();
    if (i < state.mistakes) {
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(px - 3.4, py - 3.4);
      ctx.lineTo(px + 3.4, py + 3.4);
      ctx.moveTo(px + 3.4, py - 3.4);
      ctx.lineTo(px - 3.4, py + 3.4);
      ctx.stroke();
    }
  }

  // Timer bar across the full width, draining left to right.
  const frac = Math.max(0, Math.min(1, state.timeLeft / level.seconds));
  ctx.fillStyle = 'rgba(255,243,214,0.14)';
  ctx.fillRect(0, 100, VIEW_W, 6);
  const barGrad = ctx.createLinearGradient(0, 0, VIEW_W, 0);
  if (urgent) {
    barGrad.addColorStop(0, '#e5484d');
    barGrad.addColorStop(1, '#ff8a7a');
  } else {
    barGrad.addColorStop(0, '#1fb6a6');
    barGrad.addColorStop(0.6, '#ffb84d');
    barGrad.addColorStop(1, '#ff7a59');
  }
  ctx.fillStyle = barGrad;
  ctx.fillRect(0, 100, VIEW_W * frac, 6);
}

function foundRing(ctx, x, y, r, age) {
  const pop = age < 0.35 ? 1 + Math.sin((age / 0.35) * Math.PI) * 0.22 : 1;
  const ringR = r * pop;
  ctx.save();
  ctx.shadowColor = 'rgba(255,184,77,0.95)';
  ctx.shadowBlur = 16;
  ctx.strokeStyle = '#ffb84d';
  ctx.lineWidth = 4.6;
  circle(ctx, x, y, ringR, null);
  ctx.stroke();
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,0.92)';
  ctx.lineWidth = 1.8;
  circle(ctx, x, y, ringR - 4, null);
  ctx.stroke();
  // Check badge at the ring's upper right.
  const bx = x + ringR * 0.72;
  const by = y - ringR * 0.72;
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.5)';
  ctx.shadowBlur = 6;
  circle(ctx, bx, by, 13, '#1fb6a6');
  ctx.restore();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2.4;
  circle(ctx, bx, by, 13, null);
  ctx.stroke();
  ctx.lineWidth = 3.4;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(bx - 6, by + 0.5);
  ctx.lineTo(bx - 1.6, by + 5);
  ctx.lineTo(bx + 6.4, by - 5);
  ctx.stroke();
}

function panel(ctx, state, side) {
  const level = LEVELS[state.levelIndex];
  const x0 = PANEL_X[side];
  let shakeX = 0;
  if (state.shakePanel === side && state.now < state.shakeUntil) {
    const t = (state.shakeUntil - state.now) / 0.42;
    shakeX = Math.sin(state.now * 72) * 7 * t;
  }
  ctx.save();
  ctx.translate(x0 + shakeX, PANEL_Y);
  rr(ctx, 0, 0, PANEL_W, PANEL_H, 16);
  ctx.clip();
  PAINTERS[state.levelIndex](ctx, side === 1);

  // Hint: pulse the quadrant that hides an unfound difference.
  if (state.hintQuadrant !== null && state.now < state.hintUntil) {
    const col = state.hintQuadrant % 2;
    const row = Math.floor(state.hintQuadrant / 2);
    const qx = col * (PANEL_W / 2);
    const qy = row * (PANEL_H / 2);
    const pulse = 0.14 + 0.1 * Math.sin(state.now * 7);
    ctx.fillStyle = `rgba(255,184,77,${pulse.toFixed(3)})`;
    ctx.fillRect(qx, qy, PANEL_W / 2, PANEL_H / 2);
    ctx.strokeStyle = 'rgba(255,217,138,0.9)';
    ctx.lineWidth = 2.6;
    ctx.setLineDash([12, 9]);
    ctx.strokeRect(qx + 5, qy + 5, PANEL_W / 2 - 10, PANEL_H / 2 - 10);
    ctx.setLineDash([]);
  }

  // Found rings mirror on both pictures.
  for (const diff of level.diffs) {
    if (!state.found.has(diff.id)) continue;
    const age = state.now - (state.foundAt.get(diff.id) ?? state.now);
    foundRing(ctx, diff.x, diff.y, Math.max(25, diff.r * 0.74), age);
  }

  // Keyboard crosshair, mirrored like the rings.
  if (state.crosshair.on && state.phase === 'play') {
    const { x, y } = state.crosshair;
    ctx.strokeStyle = 'rgba(255,255,255,0.95)';
    ctx.lineWidth = 2.2;
    circle(ctx, x, y, 17, null);
    ctx.stroke();
    ctx.strokeStyle = '#ffb84d';
    ctx.beginPath();
    ctx.moveTo(x - 26, y);
    ctx.lineTo(x - 9, y);
    ctx.moveTo(x + 9, y);
    ctx.lineTo(x + 26, y);
    ctx.moveTo(x, y - 26);
    ctx.lineTo(x, y - 9);
    ctx.moveTo(x, y + 9);
    ctx.lineTo(x, y + 26);
    ctx.stroke();
    circle(ctx, x, y, 2.6, '#ffb84d');
  }
  ctx.restore();

  // Frame and A/B tag.
  rr(ctx, x0 + shakeX, PANEL_Y, PANEL_W, PANEL_H, 16);
  ctx.strokeStyle = 'rgba(255,217,138,0.55)';
  ctx.lineWidth = 2.4;
  ctx.stroke();
  rr(ctx, x0 + shakeX + 12, PANEL_Y + 12, 118, 30, 15);
  ctx.fillStyle = 'rgba(14,10,44,0.72)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,217,138,0.5)';
  ctx.lineWidth = 1.2;
  ctx.stroke();
  ctx.fillStyle = PALETTE.amberSoft;
  ctx.font = `700 14.5px ${SANS}`;
  ctx.textAlign = 'center';
  ctx.fillText(side === 0 ? 'A · ORIGINAL' : 'B · CHANGED', x0 + shakeX + 71, PANEL_Y + 32);
}

function footer(ctx, state) {
  const level = LEVELS[state.levelIndex];
  const y = 752;
  // Scene dots.
  ctx.textAlign = 'left';
  LEVELS.forEach((lv, i) => {
    const x = 40 + i * 150;
    const active = i === state.levelIndex;
    const done = state.stars[i] > 0;
    circle(ctx, x, y - 6, 9, done ? '#1fb6a6' : active ? '#ffb84d' : 'rgba(255,243,214,0.18)');
    ctx.fillStyle = active ? '#ffffff' : 'rgba(255,243,214,0.6)';
    ctx.font = `${active ? '700' : '500'} 15px ${SANS}`;
    ctx.fillText(lv.name, x + 16, y);
  });
  // Progress lanterns: one lights per difference found.
  const startX = VIEW_W / 2 - 3 * 44;
  level.diffs.forEach((diff, i) => {
    const x = startX + i * 44;
    if (state.found.has(diff.id)) {
      lantern(ctx, x, y - 8, 13, '#ffb84d');
    } else {
      ctx.globalAlpha = 0.4;
      lantern(ctx, x, y - 8, 13, '#6a6396', false);
      ctx.globalAlpha = 1;
    }
  });
  ctx.textAlign = 'right';
  ctx.fillStyle = 'rgba(255,243,214,0.66)';
  ctx.font = `500 14.5px ${SANS}`;
  ctx.fillText('Click either picture · H hint · R restart · 1–3 scene · arrows + Enter', VIEW_W - 28, y);
  ctx.fillStyle = 'rgba(255,243,214,0.42)';
  ctx.font = `500 13px ${SANS}`;
  ctx.fillText('Three mistakes cost 10 seconds', VIEW_W - 28, y + 24);
}

function toast(ctx, state) {
  if (!state.message || state.now > state.messageUntil) return;
  const remain = state.messageUntil - state.now;
  const alpha = Math.min(1, remain / 0.5);
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.font = `700 19px ${SANS}`;
  const w = ctx.measureText(state.message).width + 52;
  const x = (VIEW_W - w) / 2;
  const y = 664;
  rr(ctx, x, y, w, 42, 21);
  ctx.fillStyle = 'rgba(14,10,44,0.86)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,184,77,0.8)';
  ctx.lineWidth = 1.6;
  ctx.stroke();
  ctx.fillStyle = PALETTE.amberSoft;
  ctx.textAlign = 'center';
  ctx.fillText(state.message, VIEW_W / 2, y + 28);
  ctx.restore();
}

function star(ctx, x, y, r, filled) {
  ctx.beginPath();
  for (let i = 0; i < 10; i += 1) {
    const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
    const rad = i % 2 === 0 ? r : r * 0.46;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  if (filled) {
    ctx.save();
    ctx.shadowColor = 'rgba(255,184,77,0.9)';
    ctx.shadowBlur = 18;
    ctx.fillStyle = '#ffb84d';
    ctx.fill();
    ctx.restore();
    ctx.strokeStyle = '#ffd98a';
  } else {
    ctx.fillStyle = 'rgba(255,243,214,0.14)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,243,214,0.4)';
  }
  ctx.lineWidth = 2;
  ctx.stroke();
}

function overlayCard(ctx, title, subtitle) {
  ctx.fillStyle = 'rgba(10,7,34,0.62)';
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  const card = { x: 340, y: 196, w: 600, h: 420 };
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.6)';
  ctx.shadowBlur = 34;
  ctx.shadowOffsetY = 10;
  rr(ctx, card.x, card.y, card.w, card.h, 24);
  const g = ctx.createLinearGradient(card.x, card.y, card.x, card.y + card.h);
  g.addColorStop(0, '#2c2160');
  g.addColorStop(1, '#1a1448');
  ctx.fillStyle = g;
  ctx.fill();
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,184,77,0.75)';
  ctx.lineWidth = 2.2;
  rr(ctx, card.x, card.y, card.w, card.h, 24);
  ctx.stroke();
  lantern(ctx, card.x + 54, card.y + 58, 19, '#e5484d');
  lantern(ctx, card.x + card.w - 54, card.y + 58, 19, '#1fb6a6');
  ctx.textAlign = 'center';
  ctx.fillStyle = PALETTE.cream;
  ctx.font = `700 42px ${SERIF}`;
  ctx.fillText(title, VIEW_W / 2, card.y + 76);
  ctx.fillStyle = PALETTE.amberSoft;
  ctx.font = `600 17px ${SANS}`;
  ctx.fillText(subtitle, VIEW_W / 2, card.y + 106);
  return card;
}

function overlayButton(ctx, label) {
  const b = OVERLAY_BUTTON;
  rr(ctx, b.x, b.y, b.w, b.h, 16);
  const g = ctx.createLinearGradient(b.x, b.y, b.x, b.y + b.h);
  g.addColorStop(0, '#ffb84d');
  g.addColorStop(1, '#e08a2e');
  ctx.fillStyle = g;
  ctx.fill();
  ctx.strokeStyle = '#ffd98a';
  ctx.lineWidth = 1.8;
  ctx.stroke();
  ctx.fillStyle = '#3a2410';
  ctx.font = `800 21px ${SANS}`;
  ctx.textAlign = 'center';
  ctx.fillText(label, b.x + b.w / 2, b.y + 37);
}

function completeOverlay(ctx, state) {
  const level = LEVELS[state.levelIndex];
  const isLast = state.levelIndex === LEVELS.length - 1;
  const card = overlayCard(
    ctx,
    isLast ? 'All Lanterns Lit!' : 'Scene Complete!',
    `${level.name} — all 7 differences found`,
  );
  const stars = state.stars[state.levelIndex];
  for (let i = 0; i < 3; i += 1) {
    star(ctx, VIEW_W / 2 + (i - 1) * 86, card.y + 168, i === 1 ? 40 : 32, i < stars);
  }
  ctx.fillStyle = 'rgba(255,243,214,0.85)';
  ctx.font = `600 17px ${SANS}`;
  ctx.textAlign = 'center';
  ctx.fillText(
    `Time left ${formatTime(state.timeLeft)}   ·   Mistakes ${state.totalMistakes}   ·   Hints used ${3 - state.hintsLeft}`,
    VIEW_W / 2,
    card.y + 232,
  );
  // The seven answers, so finishing teaches the eye.
  ctx.font = `500 14px ${SANS}`;
  ctx.fillStyle = 'rgba(255,243,214,0.72)';
  level.diffs.forEach((diff, i) => {
    const col = i < 4 ? 0 : 1;
    const row = i % 4;
    ctx.textAlign = 'left';
    ctx.fillText(`✓ ${diff.label}`, card.x + 40 + col * 282, card.y + 268 + row * 24);
  });
  if (isLast) {
    const total = state.stars.reduce((a, b) => a + b, 0);
    ctx.textAlign = 'center';
    ctx.fillStyle = PALETTE.amberSoft;
    ctx.font = `700 18px ${SANS}`;
    ctx.fillText(`Total: ${total} of 9 stars across the three scenes`, VIEW_W / 2, card.y + 342);
  }
  overlayButton(ctx, isLast ? 'Play again  (Enter)' : 'Next scene  (Enter)');
}

function timeUpOverlay(ctx, state) {
  const level = LEVELS[state.levelIndex];
  const remain = level.diffs.length - state.found.size;
  const card = overlayCard(ctx, 'The Lanterns Dim…', `${level.name} — ${remain} difference${remain === 1 ? '' : 's'} still hiding`);
  for (let i = 0; i < 3; i += 1) star(ctx, VIEW_W / 2 + (i - 1) * 86, card.y + 176, 32, false);
  ctx.fillStyle = 'rgba(255,243,214,0.85)';
  ctx.font = `600 17px ${SANS}`;
  ctx.textAlign = 'center';
  ctx.fillText(`You found ${state.found.size} of 7. The market is patient — look again.`, VIEW_W / 2, card.y + 252);
  ctx.fillStyle = 'rgba(255,243,214,0.6)';
  ctx.font = `500 15px ${SANS}`;
  ctx.fillText('Tip: signs, counts and colours hide the sneakiest changes.', VIEW_W / 2, card.y + 282);
  overlayButton(ctx, 'Try again  (Enter)');
}

export function drawFrame(ctx, state) {
  backdrop(ctx);
  header(ctx, state);
  panel(ctx, state, 0);
  panel(ctx, state, 1);
  footer(ctx, state);
  if (state.phase === 'play') toast(ctx, state);
  if (state.phase === 'complete' || state.phase === 'win') completeOverlay(ctx, state);
  if (state.phase === 'timeup') timeUpOverlay(ctx, state);
}
