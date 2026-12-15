// Scene 2 — Harbor Dusk: fishing boats, a lighthouse and a fish hut as the
// sun drops. `changed` applies the seven differences from differences.js;
// everything else is seeded identically for both panels.

import {
  barrel, bunting, cat, circle, crate, ellipse, lantern, person, rng, rr,
  shade, signBoard, sky, stars,
} from './art.js';
import { PANEL_H, PANEL_W } from './differences.js';

function gull(ctx, x, y, s, tone = 'rgba(240,238,250,0.92)') {
  ctx.strokeStyle = tone;
  ctx.lineWidth = 2.4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - s, y);
  ctx.quadraticCurveTo(x - s * 0.45, y - s * 0.62, x, y - s * 0.08);
  ctx.quadraticCurveTo(x + s * 0.45, y - s * 0.62, x + s, y);
  ctx.stroke();
}

function lighthouse(ctx, changed) {
  const cx = 528;
  // Beam sweeping over the water.
  const beam = ctx.createLinearGradient(cx, 156, 120, 300);
  beam.addColorStop(0, 'rgba(255,233,176,0.34)');
  beam.addColorStop(1, 'rgba(255,233,176,0)');
  ctx.fillStyle = beam;
  ctx.beginPath();
  ctx.moveTo(cx - 8, 146);
  ctx.lineTo(96, 268);
  ctx.lineTo(128, 348);
  ctx.lineTo(cx - 8, 168);
  ctx.closePath();
  ctx.fill();
  // Rocks.
  ctx.fillStyle = '#2b2450';
  ctx.beginPath();
  ctx.moveTo(462, 470);
  ctx.lineTo(492, 424);
  ctx.lineTo(528, 442);
  ctx.lineTo(566, 420);
  ctx.lineTo(606, 470);
  ctx.lineTo(616, 512);
  ctx.lineTo(452, 512);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(255,220,170,0.14)';
  ctx.beginPath();
  ctx.moveTo(492, 424);
  ctx.lineTo(528, 442);
  ctx.lineTo(512, 470);
  ctx.lineTo(478, 458);
  ctx.closePath();
  ctx.fill();
  // Tapered striped tower. Difference: the middle stripe turns teal.
  const bands = ['#e5484d', '#fff3d6', changed ? '#1fb6a6' : '#e5484d', '#fff3d6', '#e5484d'];
  const topY = 176;
  const bandH = 54;
  for (let i = 0; i < bands.length; i += 1) {
    const y = topY + i * bandH;
    const wTop = 52 + i * 5;
    const wBot = 52 + (i + 1) * 5;
    ctx.beginPath();
    ctx.moveTo(cx - wTop / 2, y);
    ctx.lineTo(cx + wTop / 2, y);
    ctx.lineTo(cx + wBot / 2, y + bandH);
    ctx.lineTo(cx - wBot / 2, y + bandH);
    ctx.closePath();
    ctx.fillStyle = bands[i];
    ctx.fill();
    ctx.fillStyle = 'rgba(20,16,46,0.16)';
    ctx.fillRect(cx + wTop / 2 - 9, y, 9, bandH);
  }
  // Windows down the tower and a door.
  for (const wy of [206, 314, 368]) {
    rr(ctx, cx - 7, wy, 14, 19, 6);
    ctx.fillStyle = '#ffd98a';
    ctx.fill();
    ctx.strokeStyle = '#4a2f22';
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  rr(ctx, cx - 11, 408, 22, 38, 9);
  ctx.fillStyle = '#4a2f22';
  ctx.fill();
  circle(ctx, cx + 6, 428, 2.4, '#ffd98a');
  // Gallery, lamp room and roof.
  ctx.fillStyle = '#33304a';
  ctx.fillRect(cx - 36, 164, 72, 9);
  for (let i = 0; i < 7; i += 1) ctx.fillRect(cx - 34 + i * 11, 148, 3, 17);
  ctx.fillRect(cx - 36, 145, 72, 4);
  const lampGlow = ctx.createRadialGradient(cx, 128, 4, cx, 128, 58);
  lampGlow.addColorStop(0, 'rgba(255,233,176,0.75)');
  lampGlow.addColorStop(1, 'rgba(255,233,176,0)');
  ctx.fillStyle = lampGlow;
  ctx.fillRect(cx - 58, 70, 116, 116);
  rr(ctx, cx - 17, 108, 34, 38, 4);
  ctx.fillStyle = '#ffe9b0';
  ctx.fill();
  ctx.strokeStyle = '#33304a';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(cx, 108);
  ctx.lineTo(cx, 146);
  ctx.stroke();
  circle(ctx, cx, 127, 8, '#fff6da');
  ctx.beginPath();
  ctx.moveTo(cx - 26, 108);
  ctx.lineTo(cx, 80);
  ctx.lineTo(cx + 26, 108);
  ctx.closePath();
  ctx.fillStyle = '#b23a3e';
  ctx.fill();
  circle(ctx, cx, 76, 4.5, '#ffd98a');
}

function bigBoat(ctx, changed) {
  // Mast, rigging and a furled sail.
  ctx.strokeStyle = '#3a2a1e';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(276, 430);
  ctx.lineTo(276, 238);
  ctx.stroke();
  ctx.lineWidth = 1.6;
  ctx.strokeStyle = 'rgba(240,230,210,0.55)';
  for (const [tx, ty] of [[158, 424], [394, 424], [196, 432], [356, 432]]) {
    ctx.beginPath();
    ctx.moveTo(276, 242);
    ctx.lineTo(tx, ty);
    ctx.stroke();
  }
  ctx.fillStyle = '#e8dcc0';
  ctx.beginPath();
  ctx.moveTo(282, 258);
  ctx.quadraticCurveTo(330, 330, 344, 414);
  ctx.lineTo(282, 414);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(120,96,64,0.5)';
  ctx.lineWidth = 1.4;
  for (const f of [0.3, 0.55, 0.8]) {
    ctx.beginPath();
    ctx.moveTo(282, 258 + f * 156);
    ctx.quadraticCurveTo(282 + 52 * f, 258 + f * 156 + 8, 282 + 62 * f, 414);
    ctx.stroke();
  }
  ctx.fillStyle = '#d9c8a4';
  ctx.beginPath();
  ctx.moveTo(270, 272);
  ctx.quadraticCurveTo(238, 340, 228, 414);
  ctx.lineTo(270, 414);
  ctx.closePath();
  ctx.fill();
  // Pennant and bunting to bow and stern.
  ctx.beginPath();
  ctx.moveTo(276, 238);
  ctx.lineTo(312, 248);
  ctx.lineTo(276, 260);
  ctx.closePath();
  ctx.fillStyle = '#e5484d';
  ctx.fill();
  bunting(ctx, 276, 252, 398, 418, 16, 8, ['#e5484d', '#ffb84d', '#1fb6a6', '#fff3d6']);
  bunting(ctx, 276, 252, 156, 418, 16, 8, ['#1fb6a6', '#fff3d6', '#ffb84d', '#c94f9e']);
  // Cabin with lit windows.
  rr(ctx, 196, 384, 74, 46, 5);
  ctx.fillStyle = '#7c5136';
  ctx.fill();
  ctx.fillStyle = '#5f3d29';
  ctx.fillRect(190, 376, 86, 11);
  for (let i = 0; i < 3; i += 1) {
    rr(ctx, 206 + i * 23, 396, 15, 17, 3);
    ctx.fillStyle = '#ffd98a';
    ctx.fill();
    ctx.strokeStyle = '#4a2f22';
    ctx.lineWidth = 1.6;
    ctx.stroke();
  }
  // Hull. Difference: the hull stays teal but loses its middle porthole
  // (three portholes become two).
  const hull = '#0e7c74';
  ctx.beginPath();
  ctx.moveTo(146, 424);
  ctx.lineTo(406, 424);
  ctx.quadraticCurveTo(392, 470, 348, 482);
  ctx.lineTo(204, 482);
  ctx.quadraticCurveTo(160, 470, 146, 424);
  ctx.closePath();
  ctx.fillStyle = hull;
  ctx.fill();
  ctx.fillStyle = 'rgba(255,243,214,0.92)';
  ctx.fillRect(150, 424, 252, 9);
  ctx.fillStyle = shade(hull, -34);
  ctx.beginPath();
  ctx.moveTo(168, 458);
  ctx.quadraticCurveTo(276, 474, 384, 458);
  ctx.lineTo(372, 474);
  ctx.quadraticCurveTo(276, 488, 180, 474);
  ctx.closePath();
  ctx.fill();
  for (const px of changed ? [224, 328] : [224, 276, 328]) {
    circle(ctx, px, 446, 8, '#ffe9b0');
    circle(ctx, px, 446, 3.8, '#4a2f22');
  }
  ctx.fillStyle = '#fff3d6';
  ctx.font = "700 17px Georgia, serif";
  ctx.textAlign = 'center';
  ctx.fillText('SENJA', 276, 472);
  // Stern lantern and hanging tyres as fenders.
  lantern(ctx, 158, 398, 11, '#ffb84d');
  for (const tx of [176, 376]) {
    circle(ctx, tx, 452, 10, '#26223c');
    circle(ctx, tx, 452, 4.6, 'rgba(160,200,210,0.5)');
  }
  ellipse(ctx, 276, 492, 128, 8, 'rgba(10,20,50,0.4)');
}

function smallBoat(ctx) {
  ctx.beginPath();
  ctx.moveTo(414, 484);
  ctx.lineTo(542, 484);
  ctx.quadraticCurveTo(530, 516, 496, 524);
  ctx.lineTo(452, 524);
  ctx.quadraticCurveTo(424, 514, 414, 484);
  ctx.closePath();
  ctx.fillStyle = '#e08a2e';
  ctx.fill();
  ctx.fillStyle = '#fff3d6';
  ctx.fillRect(418, 484, 120, 7);
  ctx.fillStyle = 'rgba(90,50,20,0.35)';
  ctx.fillRect(430, 506, 96, 6);
  person(ctx, 470, 486, 58, '#e5484d', '#ffd98a');
  ctx.strokeStyle = '#3a2a1e';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(486, 452);
  ctx.lineTo(528, 500);
  ctx.stroke();
  ellipse(ctx, 532, 504, 9, 5, '#7c5136', 0.7);
  crate(ctx, 424, 458, 30, 26, '#9a6c44');
  for (let i = 0; i < 4; i += 1) {
    ellipse(ctx, 432 + i * 6, 458, 7, 3.2, '#c8d8dc', -0.3);
    ctx.beginPath();
    ctx.moveTo(438 + i * 6, 458);
    ctx.lineTo(444 + i * 6, 453);
    ctx.lineTo(444 + i * 6, 463);
    ctx.closePath();
    ctx.fillStyle = '#9fb8be';
    ctx.fill();
  }
  lantern(ctx, 534, 462, 9.5, '#ff7a59');
  ellipse(ctx, 478, 532, 66, 6, 'rgba(10,20,50,0.4)');
}

function fishHut(ctx, changed) {
  ctx.fillStyle = '#4a3a63';
  ctx.fillRect(14, 428, 110, 110);
  for (let i = 0; i < 5; i += 1) {
    ctx.fillStyle = i % 2 ? '#52406e' : '#46365e';
    ctx.fillRect(14 + i * 22, 428, 20, 110);
  }
  ctx.beginPath();
  ctx.moveTo(4, 432);
  ctx.lineTo(69, 392);
  ctx.lineTo(134, 432);
  ctx.closePath();
  ctx.fillStyle = '#8a4a3a';
  ctx.fill();
  ctx.strokeStyle = 'rgba(60,30,20,0.55)';
  ctx.lineWidth = 1.6;
  for (let i = 0; i < 5; i += 1) {
    ctx.beginPath();
    ctx.moveTo(16 + i * 6, 428 - i * 0);
    ctx.lineTo(69, 392 + i * 2);
    ctx.lineTo(122 - i * 6, 428);
    ctx.stroke();
  }
  // Difference: the hut sign changes its word.
  signBoard(ctx, 69, 452, 98, 32, changed ? 'UDANG' : 'IKAN', '#5a3a26', '#ffe9b0', 20);
  rr(ctx, 30, 478, 34, 60, 4);
  ctx.fillStyle = '#33304a';
  ctx.fill();
  rr(ctx, 36, 486, 22, 24, 3);
  ctx.fillStyle = '#ffd98a';
  ctx.fill();
  circle(ctx, 58, 516, 2.6, '#ffd98a');
  // Drying fish rack beside the door.
  ctx.strokeStyle = '#3a2a1e';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(80, 538);
  ctx.lineTo(80, 482);
  ctx.moveTo(116, 538);
  ctx.lineTo(116, 482);
  ctx.moveTo(76, 486);
  ctx.lineTo(120, 486);
  ctx.stroke();
  for (let i = 0; i < 4; i += 1) {
    const fx = 86 + i * 9;
    ellipse(ctx, fx, 502, 4.4, 11, '#c8d8dc');
    ctx.beginPath();
    ctx.moveTo(fx - 4, 492);
    ctx.lineTo(fx + 4, 492);
    ctx.lineTo(fx, 484);
    ctx.closePath();
    ctx.fillStyle = '#9fb8be';
    ctx.fill();
    circle(ctx, fx, 510, 1.6, '#26223c');
  }
  lantern(ctx, 122, 470, 9, '#ffb84d');
}

export function paintHarbor(ctx, changed) {
  sky(ctx, PANEL_W, PANEL_H, '#1a1448', '#5a3068', '#e07a4a', 336);
  stars(ctx, PANEL_W, 150, 70, 777, 0.75);
  // Low sun and cloud bands.
  const sunGlow = ctx.createRadialGradient(150, 330, 6, 150, 330, 150);
  sunGlow.addColorStop(0, 'rgba(255,190,110,0.8)');
  sunGlow.addColorStop(1, 'rgba(255,190,110,0)');
  ctx.fillStyle = sunGlow;
  ctx.fillRect(0, 180, 300, 170);
  circle(ctx, 150, 334, 34, '#ffb84d');
  circle(ctx, 150, 334, 27, '#ffd98a');
  const rand = rng(88);
  for (let i = 0; i < 8; i += 1) {
    const cy = 52 + i * 34 + rand() * 14;
    const cx = 30 + rand() * (PANEL_W - 60);
    const w = 80 + rand() * 130;
    const tone = i % 2 ? 'rgba(66,48,122,0.42)' : 'rgba(134,72,104,0.4)';
    for (let puff = 0; puff < 6; puff += 1) {
      const px = cx - w / 2 + (puff / 5) * w;
      const pr = (10 + rand() * 13) * (1 - Math.abs(puff - 2.5) / 6);
      ellipse(ctx, px, cy + (rand() - 0.5) * 7, pr * 1.7, pr * 0.62, tone);
    }
    ellipse(ctx, cx, cy + 10, w / 2.6, 3.2, 'rgba(255,176,120,0.26)');
  }
  // Distant headland and tiny boats.
  ctx.fillStyle = '#2c2160';
  ctx.beginPath();
  ctx.moveTo(0, 336);
  ctx.quadraticCurveTo(120, 292, 250, 326);
  ctx.quadraticCurveTo(340, 346, 440, 336);
  ctx.lineTo(440, 348);
  ctx.lineTo(0, 348);
  ctx.closePath();
  ctx.fill();
  for (const [bx, by, s] of [[96, 330, 1], [330, 338, 0.7], [420, 332, 0.55]]) {
    ctx.fillStyle = '#1d1850';
    ctx.beginPath();
    ctx.moveTo(bx - 20 * s, by);
    ctx.lineTo(bx + 20 * s, by);
    ctx.lineTo(bx + 12 * s, by + 8 * s);
    ctx.lineTo(bx - 12 * s, by + 8 * s);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.lineTo(bx, by - 26 * s);
    ctx.lineTo(bx + 15 * s, by - 2 * s);
    ctx.closePath();
    ctx.fillStyle = 'rgba(240,230,210,0.75)';
    ctx.fill();
  }

  // Gulls. Difference: the marked gull is absent on the right.
  gull(ctx, 92, 84, 17);
  gull(ctx, 150, 118, 13);
  gull(ctx, 238, 70, 15);
  gull(ctx, 318, 128, 11);
  if (!changed) gull(ctx, 428, 96, 16);
  gull(ctx, 470, 150, 12);
  gull(ctx, 372, 60, 10);

  // Sea with sun path and wave flecks.
  const sea = ctx.createLinearGradient(0, 336, 0, 548);
  sea.addColorStop(0, '#7a4a6e');
  sea.addColorStop(0.24, '#2e4a72');
  sea.addColorStop(1, '#14264e');
  ctx.fillStyle = sea;
  ctx.fillRect(0, 336, PANEL_W, PANEL_H - 336);
  const flecks = rng(99);
  for (let i = 0; i < 130; i += 1) {
    const fx = flecks() * PANEL_W;
    const fy = 344 + flecks() * 190;
    const nearSun = Math.max(0, 1 - Math.abs(fx - 150) / 150);
    ctx.globalAlpha = 0.16 + flecks() * 0.4 + nearSun * 0.35;
    ctx.fillStyle = nearSun > 0.45 && flecks() > 0.4 ? '#ffca7a' : '#a8d8dc';
    const len = 7 + flecks() * 20;
    rr(ctx, fx, fy, len, 2.2, 1);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  lighthouse(ctx, changed);
  fishHut(ctx, changed);
  bigBoat(ctx, changed);
  smallBoat(ctx);

  // Difference: the buoy drifts right.
  const buoyX = changed ? 386 : 330;
  const buoyY = changed ? 516 : 508;
  ellipse(ctx, buoyX, buoyY + 14, 20, 4.5, 'rgba(10,20,50,0.45)');
  ctx.beginPath();
  ctx.moveTo(buoyX - 13, buoyY + 12);
  ctx.lineTo(buoyX + 13, buoyY + 12);
  ctx.lineTo(buoyX + 7, buoyY - 8);
  ctx.lineTo(buoyX - 7, buoyY - 8);
  ctx.closePath();
  ctx.fillStyle = '#e5484d';
  ctx.fill();
  ctx.fillStyle = '#fff3d6';
  ctx.fillRect(buoyX - 10, buoyY, 20, 6);
  circle(ctx, buoyX, buoyY - 13, 5, '#ffb84d');
  ctx.strokeStyle = '#4a2f22';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(buoyX, buoyY - 8);
  ctx.lineTo(buoyX, buoyY - 13);
  ctx.stroke();

  // Dock planks across the foreground.
  const dock = ctx.createLinearGradient(0, 536, 0, PANEL_H);
  dock.addColorStop(0, '#6b4632');
  dock.addColorStop(1, '#453023');
  ctx.fillStyle = dock;
  ctx.fillRect(0, 536, PANEL_W, PANEL_H - 536);
  ctx.strokeStyle = 'rgba(30,18,10,0.65)';
  ctx.lineWidth = 2;
  for (let x = 0; x <= PANEL_W; x += 62) {
    ctx.beginPath();
    ctx.moveTo(x, 536);
    ctx.lineTo(x - 14, PANEL_H);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(0, 566);
  ctx.lineTo(PANEL_W, 566);
  ctx.stroke();
  ctx.fillStyle = 'rgba(255,220,170,0.16)';
  ctx.fillRect(0, 536, PANEL_W, 4);
  for (const px of [36, 236, 470, 586]) {
    ctx.fillStyle = '#4a2f22';
    ctx.fillRect(px - 6, 522, 12, 78);
    ellipse(ctx, px, 522, 8, 4, '#7c5136');
  }
  // Coiled rope and a draped net.
  for (let i = 0; i < 3; i += 1) {
    ctx.strokeStyle = i % 2 ? '#b89a6a' : '#a08456';
    ctx.lineWidth = 4.4;
    ctx.beginPath();
    ctx.ellipse(286, 578 - i * 5, 30 - i * 6, 9 - i * 1.6, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(200,216,220,0.5)';
  ctx.lineWidth = 1.1;
  for (let i = 0; i < 6; i += 1) {
    ctx.beginPath();
    ctx.moveTo(330 + i * 13, 544);
    ctx.quadraticCurveTo(336 + i * 13, 572, 330 + i * 13, 596);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(328, 550 + i * 8);
    ctx.quadraticCurveTo(362, 556 + i * 8, 398, 550 + i * 8);
    ctx.stroke();
  }
  barrel(ctx, 96, 546, 36, 50);
  barrel(ctx, 132, 552, 32, 44, '#8a5f3d');
  cat(ctx, 566, 596, 34, '#241d3f', '#1fb6a6');

  // Difference: crate stack loses its top crate.
  crate(ctx, 146, 502, 36, 36);
  crate(ctx, 184, 502, 36, 36, '#9a6c44');
  crate(ctx, 164, 466, 36, 36, '#8a5f3d');
  if (!changed) crate(ctx, 164, 432, 34, 34, '#a8744c');

  // Difference: a lantern appears on the dock post.
  if (changed) lantern(ctx, 470, 552, 15, '#ffb84d');
  lantern(ctx, 36, 556, 12, '#ff7a59');
}
