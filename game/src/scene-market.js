// Scene 1 — Lantern Row: a pasar malam (night market) under string lights,
// with a ferris wheel turning behind the rooftops. `changed` is false for
// the left picture and true for the right; the seven differences from
// differences.js are the only places the two paintings diverge.

import {
  PALETTE, awning, barrel, bulbString, bunting, cat, circle, crate,
  crescentMoon, ellipse, fruitBasket, ground, lantern, person, rng, rr,
  shade, signBoard, sky, stars,
} from './art.js';
import { PANEL_H, PANEL_W } from './differences.js';

const BULBS = ['#ffb84d', '#ff7a59', '#1fb6a6', '#ffd98a', '#c94f9e'];

function ferrisWheel(ctx, changed) {
  const cx = 124;
  const cy = 208;
  const radius = 100;
  ctx.strokeStyle = 'rgba(16,12,44,0.9)';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(cx - 44, 330);
  ctx.lineTo(cx, cy);
  ctx.lineTo(cx + 44, 330);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(58,42,114,0.95)';
  ctx.lineWidth = 4;
  circle(ctx, cx, cy, radius, null);
  ctx.stroke();
  ctx.lineWidth = 2.4;
  circle(ctx, cx, cy, radius * 0.66, null);
  ctx.stroke();
  const cabinColours = ['#e5484d', '#ffb84d', '#1fb6a6', '#c94f9e', '#ffd98a', '#ff7a59', '#7ac74f', '#4d96ff'];
  for (let i = 0; i < 8; i += 1) {
    const angle = (i / 8) * Math.PI * 2 - Math.PI / 2;
    const px = cx + Math.cos(angle) * radius;
    const py = cy + Math.sin(angle) * radius;
    ctx.strokeStyle = 'rgba(58,42,114,0.9)';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(px, py);
    ctx.stroke();
    // Difference: the cabin at upper right (i = 1) turns teal.
    const colour = changed && i === 1 ? '#1fb6a6' : cabinColours[i];
    ctx.strokeStyle = 'rgba(16,12,44,0.85)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(px, py + 9);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(px - 14, py + 12);
    ctx.lineTo(px + 14, py + 12);
    ctx.lineTo(px + 10, py + 29);
    ctx.lineTo(px - 10, py + 29);
    ctx.closePath();
    ctx.fillStyle = colour;
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(px - 16, py + 12);
    ctx.lineTo(px, py + 4);
    ctx.lineTo(px + 16, py + 12);
    ctx.closePath();
    ctx.fillStyle = shade(colour, -42);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,243,214,0.92)';
    rr(ctx, px - 7, py + 16, 14, 8, 3);
    ctx.fill();
    circle(ctx, px, py, 3.4, '#ffd98a');
  }
  circle(ctx, cx, cy, 11, '#ffb84d');
  circle(ctx, cx, cy, 5.5, '#7a4a21');
  const rand = rng(41);
  for (let i = 0; i < 26; i += 1) {
    const angle = (i / 26) * Math.PI * 2;
    ctx.globalAlpha = 0.55 + rand() * 0.45;
    circle(ctx, cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius, 2.6, '#ffe9b0');
  }
  ctx.globalAlpha = 1;
}

function rooftops(ctx) {
  ctx.fillStyle = '#221a4e';
  const blocks = [
    [0, 286, 96, 60], [88, 268, 84, 78], [330, 278, 110, 68],
    [432, 262, 92, 84], [516, 284, 100, 62],
  ];
  for (const [x, y, w, h] of blocks) {
    ctx.fillRect(x, y, w, h);
    ctx.beginPath();
    ctx.moveTo(x - 5, y);
    ctx.lineTo(x + w / 2, y - 24);
    ctx.lineTo(x + w + 5, y);
    ctx.closePath();
    ctx.fillStyle = '#2c2160';
    ctx.fill();
    ctx.fillStyle = '#221a4e';
  }
  const rand = rng(97);
  for (let i = 0; i < 34; i += 1) {
    const x = 8 + rand() * (PANEL_W - 24);
    const y = 272 + rand() * 52;
    ctx.globalAlpha = rand() > 0.42 ? 0.95 : 0.25;
    ctx.fillStyle = rand() > 0.3 ? '#ffca7a' : '#9adfd4';
    ctx.fillRect(x, y, 7, 10);
  }
  ctx.globalAlpha = 1;
}

function stallShell(ctx, x, awningA, awningB, stripes) {
  const w = 180;
  ctx.fillStyle = 'rgba(24,17,54,0.88)';
  ctx.fillRect(x + 6, 372, w - 12, 96);
  const warm = ctx.createRadialGradient(x + w / 2, 420, 8, x + w / 2, 420, 120);
  warm.addColorStop(0, 'rgba(255,176,84,0.34)');
  warm.addColorStop(1, 'rgba(255,176,84,0)');
  ctx.fillStyle = warm;
  ctx.fillRect(x, 366, w, 108);
  for (const px of [x + 5, x + w - 11]) {
    ctx.fillStyle = PALETTE.woodDark;
    ctx.fillRect(px, 356, 7, 188);
    circle(ctx, px + 3.5, 354, 5, PALETTE.wood);
  }
  awning(ctx, x - 4, 316, w + 8, 62, awningA, awningB, stripes);
  // Counter with planked front and a hanging cloth.
  ctx.fillStyle = '#7c5136';
  ctx.fillRect(x, 462, w, 12);
  ctx.fillStyle = 'rgba(255,220,170,0.22)';
  ctx.fillRect(x, 462, w, 3);
  for (let i = 0; i < 6; i += 1) {
    ctx.fillStyle = i % 2 === 0 ? '#5f3d29' : '#6b4632';
    ctx.fillRect(x + 3 + i * ((w - 6) / 6), 474, (w - 6) / 6 - 2, 68);
  }
  ctx.fillStyle = shade(awningA, -8);
  ctx.beginPath();
  ctx.moveTo(x + 18, 474);
  ctx.lineTo(x + w - 18, 474);
  ctx.lineTo(x + w - 30, 516);
  ctx.quadraticCurveTo(x + w / 2, 528, x + 30, 516);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,243,214,0.5)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(x + 26, 486);
  ctx.quadraticCurveTo(x + w / 2, 500, x + w - 26, 486);
  ctx.stroke();
}

function jarsAndGrill(ctx, x) {
  const jarColours = ['#e5484d', '#ffb84d', '#7ac74f', '#1fb6a6', '#c94f9e', '#ff7a59'];
  for (let i = 0; i < 6; i += 1) {
    const jx = x + 20 + i * 24;
    rr(ctx, jx, 430, 17, 30, 4);
    ctx.fillStyle = jarColours[i];
    ctx.globalAlpha = 0.88;
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.fillStyle = 'rgba(255,255,255,0.4)';
    ctx.fillRect(jx + 3, 434, 4, 22);
    ctx.fillStyle = '#4a2f22';
    ctx.fillRect(jx + 2, 425, 13, 6);
  }
  // Skewer grill with smoke curls in front of the jars.
  ctx.fillStyle = '#33304a';
  rr(ctx, x + 44, 448, 92, 14, 4);
  ctx.fill();
  ctx.fillStyle = '#ff7a3c';
  for (let i = 0; i < 7; i += 1) circle(ctx, x + 54 + i * 12, 452, 3.2, i % 2 ? '#ffb84d' : '#ff7a3c');
  for (let i = 0; i < 5; i += 1) {
    const sx = x + 58 + i * 17;
    ctx.strokeStyle = '#d9c08a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(sx - 8, 462);
    ctx.lineTo(sx + 7, 436);
    ctx.stroke();
    for (let j = 0; j < 3; j += 1) {
      circle(ctx, sx + 3 - j * 4.4, 442 + j * 6.4, 4.6, j % 2 ? '#a55a33' : '#c47a45');
    }
  }
  ctx.strokeStyle = 'rgba(230,230,245,0.4)';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  for (const sx of [x + 66, x + 92, x + 116]) {
    ctx.beginPath();
    ctx.moveTo(sx, 434);
    ctx.bezierCurveTo(sx - 7, 420, sx + 8, 410, sx - 2, 396);
    ctx.stroke();
  }
}

function toyStall(ctx, x) {
  const rand = rng(53);
  for (let i = 0; i < 5; i += 1) {
    lantern(ctx, x + 26 + i * 33, 404 + (i % 2) * 9, 12.5, ['#e5484d', '#ffb84d', '#1fb6a6', '#c94f9e', '#ffd98a'][i], false);
  }
  // Pinwheels in a bucket.
  ctx.fillStyle = '#0e7c74';
  ctx.beginPath();
  ctx.moveTo(x + 24, 462);
  ctx.lineTo(x + 58, 462);
  ctx.lineTo(x + 52, 428);
  ctx.lineTo(x + 30, 428);
  ctx.closePath();
  ctx.fill();
  for (let i = 0; i < 4; i += 1) {
    const px = x + 32 + i * 7;
    const py = 408 - (i % 2) * 10;
    ctx.strokeStyle = '#d9c08a';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(px, 434);
    ctx.lineTo(px, py);
    ctx.stroke();
    for (let blade = 0; blade < 4; blade += 1) {
      const a = (blade / 4) * Math.PI * 2 + i * 0.7;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px + Math.cos(a) * 11, py + Math.sin(a) * 11);
      ctx.lineTo(px + Math.cos(a + 0.9) * 7, py + Math.sin(a + 0.9) * 7);
      ctx.closePath();
      ctx.fillStyle = ['#e5484d', '#ffb84d', '#1fb6a6', '#c94f9e'][(blade + i) % 4];
      ctx.fill();
    }
    circle(ctx, px, py, 2.4, '#fff3d6');
  }
  // Stacked toy drums and a kite leaning on the counter.
  for (let i = 0; i < 3; i += 1) {
    const dx = x + 96 + (i % 2) * 30;
    const dy = 446 - Math.floor(i / 2) * 26;
    ellipse(ctx, dx, dy, 15, 6, '#e8dcc0');
    ctx.fillStyle = ['#e5484d', '#1fb6a6', '#ffb84d'][i];
    ctx.fillRect(dx - 15, dy, 30, 15);
    ellipse(ctx, dx, dy + 15, 15, 6, shade(['#e5484d', '#1fb6a6', '#ffb84d'][i], -30));
    ctx.strokeStyle = 'rgba(255,243,214,0.65)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(dx - 15, dy + 2);
    ctx.lineTo(dx + 15, dy + 13);
    ctx.moveTo(dx + 15, dy + 2);
    ctx.lineTo(dx - 15, dy + 13);
    ctx.stroke();
  }
  ctx.save();
  ctx.translate(x + 156, 434);
  ctx.rotate(0.32);
  ctx.beginPath();
  ctx.moveTo(0, -30);
  ctx.lineTo(19, 0);
  ctx.lineTo(0, 34);
  ctx.lineTo(-19, 0);
  ctx.closePath();
  ctx.fillStyle = '#c94f9e';
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(0, -30);
  ctx.lineTo(19, 0);
  ctx.lineTo(0, 0);
  ctx.closePath();
  ctx.fillStyle = '#ffb84d';
  ctx.fill();
  ctx.restore();
  for (let i = 0; i < 6; i += 1) {
    circle(ctx, x + 70 + rand() * 96, 456, 3 + rand() * 2.4, BULBS[i % BULBS.length]);
  }
}

export function paintMarket(ctx, changed) {
  sky(ctx, PANEL_W, PANEL_H, '#171243', '#34256e', '#8a4a63', 348);
  stars(ctx, PANEL_W, 240, 110, 1234);
  crescentMoon(ctx, 548, 62, 25);
  ferrisWheel(ctx, changed);
  rooftops(ctx);

  // Overhead strings; the big red lantern (difference) hangs from the first.
  bulbString(ctx, -6, 26, 300, 14, 40, 9, BULBS, 21);
  bulbString(ctx, 292, 12, PANEL_W + 6, 30, 44, 10, BULBS, 22);
  bulbString(ctx, -6, 104, 310, 88, 38, 9, BULBS, 23);
  bulbString(ctx, 300, 86, PANEL_W + 6, 108, 40, 9, BULBS, 24);
  if (!changed) lantern(ctx, 92, 66, 21, '#e5484d');
  lantern(ctx, 214, 52, 16, '#ffb84d');
  lantern(ctx, 332, 76, 18, '#1fb6a6');
  lantern(ctx, 446, 54, 15, '#c94f9e');
  lantern(ctx, 552, 96, 17, '#ffb84d');
  lantern(ctx, 160, 140, 13, '#ffd98a');
  lantern(ctx, 404, 146, 14, '#e5484d');
  bunting(ctx, 196, 168, 470, 156, 30, 11, ['#e5484d', '#ffb84d', '#1fb6a6', '#fff3d6', '#c94f9e']);

  // Difference: a striped balloon drifts in only on the right picture.
  if (changed) {
    ctx.strokeStyle = 'rgba(255,243,214,0.8)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(452, 140);
    ctx.quadraticCurveTo(444, 164, 454, 186);
    ctx.stroke();
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(452, 118, 21, 24, 0, 0, Math.PI * 2);
    ctx.clip();
    for (let i = 0; i < 6; i += 1) {
      ctx.fillStyle = i % 2 === 0 ? '#e5484d' : '#fff3d6';
      ctx.fillRect(431 + i * 7, 94, 7, 48);
    }
    ctx.restore();
    ctx.strokeStyle = 'rgba(90,40,20,0.4)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.ellipse(452, 118, 21, 24, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(446, 140);
    ctx.lineTo(458, 140);
    ctx.lineTo(452, 148);
    ctx.closePath();
    ctx.fillStyle = '#7a4a21';
    ctx.fill();
    ellipse(ctx, 444, 106, 6, 10, 'rgba(255,255,255,0.45)', -0.5);
  }

  ground(ctx, PANEL_W, 542, PANEL_H - 542, '#3a2c5e', 31);

  // Three stalls. Difference: the middle awning keeps its green and white
  // but loses a stripe (seven stripes become six, each one wider).
  stallShell(ctx, 18, '#e5484d', '#fff3d6');
  stallShell(ctx, 218, '#0e7c74', '#fff3d6', changed ? 6 : 7);
  stallShell(ctx, 418, '#e08a2e', '#fff3d6');

  // Fruit stall: difference is the top layer of the orange pile.
  fruitBasket(ctx, 30, 448, 64, '#ff9a3c', '#ffb84d', changed ? 2 : 3, 61);
  fruitBasket(ctx, 106, 448, 64, '#c94f6e', '#e5484d', 3, 62);
  for (let i = 0; i < 4; i += 1) {
    ellipse(ctx, 48 + i * 34, 470 - 8, 13, 9, i % 2 ? '#7ac74f' : '#4e9a51');
    ctx.strokeStyle = 'rgba(20,60,30,0.5)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(38 + i * 34, 462);
    ctx.quadraticCurveTo(48 + i * 34, 456, 58 + i * 34, 462);
    ctx.stroke();
  }
  jarsAndGrill(ctx, 218);
  toyStall(ctx, 418);

  // Signs hang in front of the goods so the lettering stays legible.
  // Difference: the middle sign text changes.
  signBoard(ctx, 108, 404, 92, 32, 'BUAH', '#5a3a26', '#ffe9b0', 20);
  signBoard(ctx, 308, 408, 104, 34, changed ? 'SOTO' : 'SATE', '#4a2f4f', '#ffd98a', 22);
  signBoard(ctx, 508, 404, 118, 32, 'MAINAN', '#5a3a26', '#ffe9b0', 19);

  // Market-goers between the stalls, bags in hand.
  person(ctx, 206, 584, 74, '#1fb6a6', '#ffb84d');
  person(ctx, 406, 588, 80, '#c94f9e', '#ffd98a');
  person(ctx, 118, 592, 62, '#4d96ff', '#fff3d6');
  ctx.fillStyle = '#ffb84d';
  rr(ctx, 188, 548, 17, 21, 3);
  ctx.fill();
  ctx.fillStyle = '#e5484d';
  rr(ctx, 420, 554, 18, 22, 3);
  ctx.fill();

  // Foreground props: crates, a barrel, sacks.
  crate(ctx, 14, 552, 42, 42);
  crate(ctx, 24, 516, 34, 34, '#9a6c44');
  barrel(ctx, 330, 548, 38, 50);
  ellipse(ctx, 300, 586, 24, 13, '#8a6a4a');
  ellipse(ctx, 302, 576, 18, 11, '#9a7a56');
  ctx.strokeStyle = 'rgba(52,32,18,0.6)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(288, 570);
  ctx.quadraticCurveTo(302, 562, 316, 570);
  ctx.stroke();

  // Difference: the cat hops down from its crate.
  crate(ctx, 540, 550, 52, 44, '#9a6c44');
  if (changed) cat(ctx, 512, 594, 40, '#241d3f');
  else cat(ctx, 566, 550, 40, '#241d3f');

  // Warm light pooling under each stall.
  for (const cx of [108, 308, 508]) {
    ellipse(ctx, cx, 566, 104, 15, 'rgba(255,176,84,0.12)');
  }
}
