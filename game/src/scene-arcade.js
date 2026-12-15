// Scene 3 — Old Town Arcade: three shophouses (coffee, books, batik) after
// rain, wet cobbles reflecting the lamps. `changed` applies the seven
// differences from differences.js; all decoration is seeded identically.

import {
  awning, bulbString, cat, circle, crate, crescentMoon, ellipse,
  ground, lantern, person, rng, rr, shade, signBoard, sky, stars,
} from './art.js';
import { PANEL_H, PANEL_W } from './differences.js';

const BULBS = ['#ffb84d', '#ff7a59', '#1fb6a6', '#ffd98a', '#c94f9e'];

function upperWindow(ctx, x, y, curtain, lit = true) {
  rr(ctx, x - 3, y - 3, 46, 62, 5);
  ctx.fillStyle = '#efe3cc';
  ctx.fill();
  rr(ctx, x, y, 40, 56, 4);
  ctx.fillStyle = lit ? '#ffca7a' : '#2c3560';
  ctx.fill();
  if (lit) {
    const g = ctx.createLinearGradient(x, y, x, y + 56);
    g.addColorStop(0, '#ffe2a8');
    g.addColorStop(1, '#f0a856');
    ctx.fillStyle = g;
    rr(ctx, x, y, 40, 56, 4);
    ctx.fill();
  }
  ctx.fillStyle = curtain;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + 13, y);
  ctx.quadraticCurveTo(x + 7, y + 28, x + 11, y + 56);
  ctx.lineTo(x, y + 56);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x + 40, y);
  ctx.lineTo(x + 27, y);
  ctx.quadraticCurveTo(x + 33, y + 28, x + 29, y + 56);
  ctx.lineTo(x + 40, y + 56);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(74,47,34,0.8)';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(x + 20, y);
  ctx.lineTo(x + 20, y + 56);
  ctx.moveTo(x, y + 28);
  ctx.lineTo(x + 40, y + 28);
  ctx.stroke();
  // Flower box under the sill.
  ctx.fillStyle = '#7c5136';
  ctx.fillRect(x - 4, y + 58, 48, 9);
  const rand = rng(x * 3 + y);
  for (let i = 0; i < 7; i += 1) {
    const fx = x + 2 + i * 6;
    circle(ctx, fx, y + 56 - rand() * 4, 4.4, '#3f7a3a');
    circle(ctx, fx + 2, y + 52 - rand() * 4, 3, ['#e5484d', '#ffb84d', '#c94f9e'][i % 3]);
  }
}

function shophouse(ctx, x, top, wall, trim, roof) {
  const w = 188;
  ctx.fillStyle = wall;
  ctx.fillRect(x, top, w, 528 - top);
  ctx.fillStyle = 'rgba(20,16,46,0.18)';
  ctx.fillRect(x + w - 16, top, 16, 528 - top);
  ctx.fillStyle = 'rgba(255,243,214,0.1)';
  ctx.fillRect(x, top, 10, 528 - top);
  // Tiled roof with ridge ornaments.
  ctx.beginPath();
  ctx.moveTo(x - 8, top + 4);
  ctx.lineTo(x + w / 2, top - 34);
  ctx.lineTo(x + w + 8, top + 4);
  ctx.closePath();
  ctx.fillStyle = roof;
  ctx.fill();
  ctx.strokeStyle = 'rgba(30,18,30,0.45)';
  ctx.lineWidth = 1.6;
  for (let i = 1; i < 4; i += 1) {
    const f = i / 4;
    ctx.beginPath();
    ctx.moveTo(x - 8 + (w / 2 + 8) * f, top + 4 - 38 * f);
    ctx.lineTo(x + w + 8 - (w / 2 + 8) * f, top + 4 - 38 * f);
    ctx.stroke();
  }
  circle(ctx, x + w / 2, top - 38, 6, trim);
  ctx.fillStyle = trim;
  ctx.fillRect(x - 4, top + 2, w + 8, 8);
  // Floor band and pilasters.
  ctx.fillStyle = trim;
  ctx.fillRect(x, 322, w, 7);
  ctx.fillRect(x + 2, top + 10, 9, 518 - top);
  ctx.fillRect(x + w - 11, top + 10, 9, 518 - top);
  const rand = rng(x + 5);
  for (let i = 0; i < 26; i += 1) {
    ctx.globalAlpha = 0.05 + rand() * 0.06;
    ctx.fillStyle = '#14102e';
    ctx.fillRect(x + rand() * w, top + rand() * (520 - top), 14 + rand() * 30, 5);
  }
  ctx.globalAlpha = 1;
}

function coffeeShop(ctx) {
  // Interior: shelves of cups, hanging lamps, a counter.
  rr(ctx, 34, 398, 148, 130, 6);
  ctx.fillStyle = '#2e2148';
  ctx.fill();
  const warm = ctx.createRadialGradient(108, 450, 10, 108, 450, 130);
  warm.addColorStop(0, 'rgba(255,176,84,0.4)');
  warm.addColorStop(1, 'rgba(255,176,84,0)');
  ctx.fillStyle = warm;
  ctx.fillRect(34, 398, 148, 130);
  for (const sy of [432, 462]) {
    ctx.fillStyle = '#7c5136';
    ctx.fillRect(44, sy, 128, 5);
    for (let i = 0; i < 6; i += 1) {
      const cx = 56 + i * 21;
      ctx.fillStyle = ['#fff3d6', '#1fb6a6', '#e5484d', '#ffb84d'][i % 4];
      rr(ctx, cx - 6, sy - 13, 12, 12, 3);
      ctx.fill();
      ctx.strokeStyle = ctx.fillStyle;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx + 8, sy - 7, 4, -1.1, 1.1);
      ctx.stroke();
    }
  }
  for (const lx of [66, 108, 150]) {
    ctx.strokeStyle = 'rgba(20,16,46,0.8)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(lx, 398);
    ctx.lineTo(lx, 414);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(lx - 11, 428);
    ctx.lineTo(lx, 412);
    ctx.lineTo(lx + 11, 428);
    ctx.closePath();
    ctx.fillStyle = '#0e7c74';
    ctx.fill();
    circle(ctx, lx, 430, 4.4, '#ffe9b0');
  }
  ctx.fillStyle = '#5f3d29';
  ctx.fillRect(40, 492, 136, 36);
  ctx.fillStyle = '#7c5136';
  ctx.fillRect(40, 492, 136, 7);
  // Espresso machine silhouette and steam.
  rr(ctx, 128, 462, 38, 30, 4);
  ctx.fillStyle = '#9fb8be';
  ctx.fill();
  ctx.fillStyle = '#5a6a72';
  ctx.fillRect(128, 462, 38, 8);
  circle(ctx, 138, 480, 4, '#e5484d');
  circle(ctx, 152, 480, 4, '#1fb6a6');
  ctx.strokeStyle = 'rgba(240,240,250,0.55)';
  ctx.lineWidth = 2.4;
  ctx.lineCap = 'round';
  for (const sx of [58, 84]) {
    ctx.beginPath();
    ctx.moveTo(sx, 490);
    ctx.bezierCurveTo(sx - 5, 480, sx + 6, 474, sx, 464);
    ctx.stroke();
    ctx.fillStyle = '#fff3d6';
    rr(ctx, sx - 8, 490, 16, 9, 3);
    ctx.fill();
  }
  ctx.strokeStyle = 'rgba(74,47,34,0.85)';
  ctx.lineWidth = 4;
  rr(ctx, 34, 398, 148, 130, 6);
  ctx.stroke();
}

function bookShop(ctx, changed) {
  // Bookshelves either side of the door.
  for (const shelfX of [232, 352]) {
    rr(ctx, shelfX, 398, 56, 130, 5);
    ctx.fillStyle = '#2e2148';
    ctx.fill();
    const rand = rng(shelfX);
    for (let row = 0; row < 4; row += 1) {
      const baseY = 428 + row * 27;
      let bx = shelfX + 5;
      while (bx < shelfX + 44) {
        const bw = 5 + rand() * 5;
        const bh = 17 + rand() * 7;
        ctx.fillStyle = ['#e5484d', '#ffb84d', '#1fb6a6', '#c94f9e', '#4d96ff', '#7ac74f', '#fff3d6'][Math.floor(rand() * 7)];
        ctx.save();
        ctx.translate(bx + bw / 2, baseY);
        if (rand() > 0.86) ctx.rotate(0.13);
        ctx.fillRect(-bw / 2, -bh, bw, bh);
        ctx.fillStyle = 'rgba(255,243,214,0.55)';
        ctx.fillRect(-bw / 2 + 1, -bh + 3, bw - 2, 2);
        ctx.restore();
        bx += bw + 1.6;
      }
      ctx.fillStyle = '#7c5136';
      ctx.fillRect(shelfX + 3, baseY, 50, 4);
    }
    ctx.strokeStyle = 'rgba(74,47,34,0.85)';
    ctx.lineWidth = 3.4;
    rr(ctx, shelfX, 398, 56, 130, 5);
    ctx.stroke();
  }
  // Difference: the door keeps its colour but its window loses a pane —
  // the vertical mullion stops at the crossbar, merging the lower two
  // panes into one (four panes become three).
  const door = '#0e7c74';
  rr(ctx, 296, 424, 52, 104, 8);
  ctx.fillStyle = door;
  ctx.fill();
  ctx.strokeStyle = 'rgba(20,16,46,0.55)';
  ctx.lineWidth = 2.4;
  rr(ctx, 296, 424, 52, 104, 8);
  ctx.stroke();
  rr(ctx, 305, 436, 34, 42, 6);
  ctx.fillStyle = '#ffca7a';
  ctx.fill();
  ctx.strokeStyle = shade(door, -36);
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(322, 436);
  ctx.lineTo(322, changed ? 457 : 478);
  ctx.moveTo(305, 457);
  ctx.lineTo(339, 457);
  ctx.stroke();
  rr(ctx, 305, 488, 34, 30, 4);
  ctx.stroke();
  circle(ctx, 340, 484, 3.6, '#ffd98a');
  ctx.fillStyle = '#ffd98a';
  ctx.fillRect(308, 496, 28, 5);
}

function batikShop(ctx) {
  rr(ctx, 432, 398, 152, 130, 6);
  ctx.fillStyle = '#2e2148';
  ctx.fill();
  const warm = ctx.createRadialGradient(508, 452, 10, 508, 452, 130);
  warm.addColorStop(0, 'rgba(255,176,84,0.36)');
  warm.addColorStop(1, 'rgba(255,176,84,0)');
  ctx.fillStyle = warm;
  ctx.fillRect(432, 398, 152, 130);
  // Hanging batik cloths with wax-resist motifs.
  const cloths = [
    [442, '#7a3a8a', '#ffd98a'], [478, '#0e7c74', '#fff3d6'],
    [514, '#b23a3e', '#ffd98a'], [548, '#2e4a72', '#ffb84d'],
  ];
  for (const [cx, base, motif] of cloths) {
    ctx.fillStyle = base;
    ctx.beginPath();
    ctx.moveTo(cx, 406);
    ctx.lineTo(cx + 30, 406);
    ctx.lineTo(cx + 28, 486);
    ctx.quadraticCurveTo(cx + 15, 494, cx + 2, 486);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = motif;
    ctx.lineWidth = 1.5;
    const rand = rng(cx);
    for (let i = 0; i < 6; i += 1) {
      const mx = cx + 6 + rand() * 18;
      const my = 416 + rand() * 62;
      ctx.beginPath();
      ctx.arc(mx, my, 4.6, 0, Math.PI * 2);
      ctx.stroke();
      circle(ctx, mx, my, 1.6, motif);
    }
    ctx.strokeStyle = 'rgba(255,243,214,0.5)';
    ctx.beginPath();
    ctx.moveTo(cx + 2, 474);
    ctx.quadraticCurveTo(cx + 15, 482, cx + 28, 474);
    ctx.stroke();
  }
  ctx.strokeStyle = '#d9c08a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(438, 404);
  ctx.lineTo(580, 404);
  ctx.stroke();
  // Folded cloth stack on the counter.
  for (let i = 0; i < 4; i += 1) {
    rr(ctx, 470, 506 - i * 9, 76, 9, 3);
    ctx.fillStyle = ['#c94f9e', '#ffb84d', '#1fb6a6', '#e5484d'][i];
    ctx.fill();
  }
  ctx.strokeStyle = 'rgba(74,47,34,0.85)';
  ctx.lineWidth = 4;
  rr(ctx, 432, 398, 152, 130, 6);
  ctx.stroke();
}

function bicycle(ctx, x, y) {
  ctx.strokeStyle = '#26223c';
  ctx.lineWidth = 4.4;
  for (const wx of [x, x + 86]) {
    circle(ctx, wx, y, 27, null);
    ctx.stroke();
    ctx.lineWidth = 1.2;
    ctx.strokeStyle = 'rgba(200,210,225,0.75)';
    for (let i = 0; i < 6; i += 1) {
      const a = (i / 6) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(wx, y);
      ctx.lineTo(wx + Math.cos(a) * 25, y + Math.sin(a) * 25);
      ctx.stroke();
    }
    ctx.strokeStyle = '#26223c';
    ctx.lineWidth = 4.4;
  }
  ctx.strokeStyle = '#b23a3e';
  ctx.lineWidth = 4.6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + 36, y - 34);
  ctx.lineTo(x + 76, y - 38);
  ctx.lineTo(x + 86, y);
  ctx.moveTo(x + 36, y - 34);
  ctx.lineTo(x + 44, y - 2);
  ctx.lineTo(x + 86, y);
  ctx.moveTo(x + 44, y - 2);
  ctx.lineTo(x, y);
  ctx.stroke();
  ctx.strokeStyle = '#26223c';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x + 36, y - 34);
  ctx.lineTo(x + 33, y - 46);
  ctx.moveTo(x + 76, y - 38);
  ctx.lineTo(x + 80, y - 52);
  ctx.stroke();
  ellipse(ctx, x + 32, y - 48, 12, 4.4, '#4a2f22');
  ctx.beginPath();
  ctx.arc(x + 84, y - 54, 10, Math.PI * 0.9, Math.PI * 2.05);
  ctx.stroke();
  // Basket with baguettes and flowers.
  ctx.fillStyle = '#a8744c';
  ctx.beginPath();
  ctx.moveTo(x + 66, y - 48);
  ctx.lineTo(x + 100, y - 48);
  ctx.lineTo(x + 94, y - 24);
  ctx.lineTo(x + 72, y - 24);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(74,47,34,0.6)';
  ctx.lineWidth = 1.4;
  for (const f of [0.3, 0.55, 0.8]) {
    ctx.beginPath();
    ctx.moveTo(x + 66 + 34 * f, y - 48);
    ctx.lineTo(x + 72 + 22 * f, y - 24);
    ctx.stroke();
  }
  for (const [fx, fy, c] of [[76, -56, '#e5484d'], [86, -60, '#ffb84d'], [94, -54, '#c94f9e']]) {
    circle(ctx, x + fx, y + fy, 5.4, c);
    circle(ctx, x + fx, y + fy, 2, '#fff3d6');
  }
}

function streetLamp(ctx, x, baseY) {
  const glow = ctx.createRadialGradient(x, baseY - 196, 6, x, baseY - 196, 92);
  glow.addColorStop(0, 'rgba(255,205,110,0.5)');
  glow.addColorStop(1, 'rgba(255,205,110,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(x - 92, baseY - 288, 184, 184);
  ctx.fillStyle = '#26223c';
  ctx.fillRect(x - 4, baseY - 178, 8, 178);
  ctx.fillRect(x - 11, baseY - 14, 22, 14);
  ctx.beginPath();
  ctx.moveTo(x - 17, baseY - 182);
  ctx.lineTo(x + 17, baseY - 182);
  ctx.lineTo(x + 11, baseY - 216);
  ctx.lineTo(x - 11, baseY - 216);
  ctx.closePath();
  ctx.fillStyle = '#ffe9b0';
  ctx.fill();
  ctx.strokeStyle = '#26223c';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x - 21, baseY - 216);
  ctx.lineTo(x, baseY - 234);
  ctx.lineTo(x + 21, baseY - 216);
  ctx.closePath();
  ctx.fillStyle = '#26223c';
  ctx.fill();
  circle(ctx, x, baseY - 199, 7, '#fff6da');
}

export function paintArcade(ctx, changed) {
  sky(ctx, PANEL_W, PANEL_H, '#141038', '#2c2160', '#5a3068', 300);
  stars(ctx, PANEL_W, 120, 80, 4242, 0.8);
  crescentMoon(ctx, 52, 48, 20);

  shophouse(ctx, 14, 118, '#6e4a72', '#efe3cc', '#4a2f4f');
  shophouse(ctx, 214, 96, '#3f5a72', '#efe3cc', '#2c3a5e');
  shophouse(ctx, 414, 128, '#74584a', '#efe3cc', '#54383a');

  // Upstairs windows. Difference: right-hand curtains turn teal.
  upperWindow(ctx, 44, 150, '#b23a3e');
  upperWindow(ctx, 126, 150, '#0e7c74');
  upperWindow(ctx, 44, 236, '#e08a2e', false);
  upperWindow(ctx, 126, 236, '#7a3a8a');
  upperWindow(ctx, 244, 196, '#b23a3e');
  upperWindow(ctx, 336, 196, '#e08a2e', false);
  upperWindow(ctx, 444, 168, '#7a3a8a');
  upperWindow(ctx, 488, 140, changed ? '#1fb6a6' : '#e08a2e');
  upperWindow(ctx, 444, 250, '#0e7c74', false);
  upperWindow(ctx, 526, 250, '#b23a3e');

  // Clock on the middle shophouse. Difference: its hands move.
  circle(ctx, 308, 128, 30, '#efe3cc');
  ctx.strokeStyle = '#4a2f22';
  ctx.lineWidth = 4;
  circle(ctx, 308, 128, 30, null);
  ctx.stroke();
  for (let i = 0; i < 12; i += 1) {
    const a = (i / 12) * Math.PI * 2;
    ctx.strokeStyle = '#4a2f22';
    ctx.lineWidth = i % 3 === 0 ? 3 : 1.6;
    ctx.beginPath();
    ctx.moveTo(308 + Math.cos(a) * 24, 128 + Math.sin(a) * 24);
    ctx.lineTo(308 + Math.cos(a) * 28, 128 + Math.sin(a) * 28);
    ctx.stroke();
  }
  const hourAngle = changed ? (4.15 / 12) * Math.PI * 2 - Math.PI / 2 : (8.1 / 12) * Math.PI * 2 - Math.PI / 2;
  const minAngle = (0.18) * Math.PI * 2 - Math.PI / 2;
  ctx.strokeStyle = '#26223c';
  ctx.lineCap = 'round';
  ctx.lineWidth = 4.6;
  ctx.beginPath();
  ctx.moveTo(308, 128);
  ctx.lineTo(308 + Math.cos(hourAngle) * 15, 128 + Math.sin(hourAngle) * 15);
  ctx.stroke();
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.moveTo(308, 128);
  ctx.lineTo(308 + Math.cos(minAngle) * 22, 128 + Math.sin(minAngle) * 22);
  ctx.stroke();
  circle(ctx, 308, 128, 3.6, '#b23a3e');

  // Signs and awnings. Difference: the middle sign changes its word.
  signBoard(ctx, 108, 300, 104, 34, 'KOPI', '#4a2f4f', '#ffd98a', 22);
  signBoard(ctx, 308, 300, 104, 34, changed ? 'BAJU' : 'BUKU', '#2c3a5e', '#ffd98a', 22);
  signBoard(ctx, 508, 300, 112, 34, 'BATIK', '#54383a', '#ffd98a', 21);
  awning(ctx, 24, 330, 168, 56, '#0e7c74', '#fff3d6');
  awning(ctx, 224, 330, 168, 56, '#b23a3e', '#fff3d6');
  awning(ctx, 424, 330, 168, 56, '#e08a2e', '#fff3d6');

  coffeeShop(ctx);
  bookShop(ctx, changed);
  batikShop(ctx);

  // Difference: a round star sign appears between the shops.
  if (changed) {
    ctx.strokeStyle = '#26223c';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(408, 356);
    ctx.lineTo(408, 372);
    ctx.stroke();
    circle(ctx, 408, 392, 21, '#ffb84d');
    ctx.strokeStyle = '#7a4a21';
    ctx.lineWidth = 3;
    circle(ctx, 408, 392, 21, null);
    ctx.stroke();
    ctx.beginPath();
    for (let i = 0; i < 10; i += 1) {
      const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
      const r = i % 2 === 0 ? 13 : 5.6;
      const px = 408 + Math.cos(a) * r;
      const py = 392 + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fillStyle = '#b23a3e';
    ctx.fill();
  }

  // Difference: the hanging plant by the coffee shop vanishes.
  if (!changed) {
    ctx.strokeStyle = 'rgba(20,16,46,0.85)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(52, 372);
    ctx.lineTo(52, 392);
    ctx.moveTo(40, 404);
    ctx.lineTo(52, 392);
    ctx.lineTo(64, 404);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(38, 404);
    ctx.lineTo(66, 404);
    ctx.lineTo(60, 424);
    ctx.lineTo(44, 424);
    ctx.closePath();
    ctx.fillStyle = '#b2593a';
    ctx.fill();
    const rand = rng(17);
    for (let i = 0; i < 12; i += 1) {
      const lx = 40 + rand() * 24;
      const ly = 398 - rand() * 12;
      ellipse(ctx, lx, ly, 7, 4, i % 2 ? '#3f7a3a' : '#4e9a51', rand() - 0.5);
    }
    for (const vx of [42, 52, 62]) {
      ctx.strokeStyle = '#3f7a3a';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(vx, 406);
      ctx.quadraticCurveTo(vx - 4, 428, vx + 2, 446);
      ctx.stroke();
      circle(ctx, vx + 2, 448, 4, '#4e9a51');
      circle(ctx, vx - 3, 430, 3.4, '#3f7a3a');
    }
  }
  lantern(ctx, 176, 404, 11, '#e5484d');
  lantern(ctx, 240, 404, 11, '#ffb84d');
  lantern(ctx, 584, 404, 11, '#1fb6a6');

  // Wet street, reflections and props.
  ground(ctx, PANEL_W, 528, PANEL_H - 528, '#332a5e', 71);
  for (const [rx, rw, tone] of [[108, 150, 'rgba(31,182,166,0.16)'], [308, 150, 'rgba(229,72,77,0.15)'], [508, 150, 'rgba(255,184,77,0.17)']]) {
    ellipse(ctx, rx, 556, rw / 2, 10, tone);
    ellipse(ctx, rx, 580, rw / 2.6, 7, tone);
  }
  bicycle(ctx, 64, 566);
  streetLamp(ctx, 208, 592);
  person(ctx, 392, 588, 76, '#e08a2e', '#2c3a5e');
  ctx.fillStyle = '#1fb6a6';
  rr(ctx, 406, 552, 16, 20, 3);
  ctx.fill();
  crate(ctx, 244, 556, 38, 38);
  crate(ctx, 254, 524, 30, 30, '#9a6c44');
  for (const px of [430, 592]) {
    ctx.beginPath();
    ctx.moveTo(px - 13, 556);
    ctx.lineTo(px + 13, 556);
    ctx.lineTo(px + 9, 584);
    ctx.lineTo(px - 9, 584);
    ctx.closePath();
    ctx.fillStyle = '#b2593a';
    ctx.fill();
    const rand = rng(px);
    for (let i = 0; i < 9; i += 1) {
      ellipse(ctx, px - 10 + rand() * 20, 546 - rand() * 14, 8, 4.4, i % 2 ? '#3f7a3a' : '#4e9a51', rand() - 0.5);
    }
  }

  // Difference: one of the three step cats has left.
  cat(ctx, 452, 528, 36, '#241d3f');
  if (!changed) cat(ctx, 500, 528, 36, '#4a3560', '#ffb84d');
  cat(ctx, 548, 528, 36, '#1d2a4a', '#1fb6a6');

  bulbString(ctx, -6, 66, 316, 44, 34, 9, BULBS, 31);
  bulbString(ctx, 306, 42, PANEL_W + 6, 70, 36, 9, BULBS, 32);
}
