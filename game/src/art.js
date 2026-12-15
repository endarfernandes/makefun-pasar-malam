// Shared drawing primitives for the three hand-painted scenes.
// Everything is drawn with plain canvas paths: no images, no fonts to load,
// no network. A seeded generator keeps both panels pixel-identical except
// for the seven deliberate differences, and keeps screenshots stable.

export const PALETTE = {
  ink: '#14102e',
  indigo: '#1d1850',
  indigoDeep: '#120e38',
  violet: '#3a2a72',
  amber: '#ffb84d',
  amberSoft: '#ffd98a',
  cream: '#fff3d6',
  teal: '#1fb6a6',
  tealDeep: '#0e7c74',
  crimson: '#e5484d',
  magenta: '#c94f9e',
  wood: '#6b4632',
  woodDark: '#4a2f22',
};

/** Deterministic pseudo-random generator (mulberry32). */
export function rng(seed) {
  let a = seed >>> 0;
  return function next() {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function rr(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

export function circle(ctx, x, y, r, fill) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
}

export function ellipse(ctx, x, y, rx, ry, fill, rot = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
}

/** Vertical gradient sky with a warm glow pooled near the horizon. */
export function sky(ctx, w, h, top, mid, horizon, horizonY) {
  const g = ctx.createLinearGradient(0, 0, 0, horizonY);
  g.addColorStop(0, top);
  g.addColorStop(0.62, mid);
  g.addColorStop(1, horizon);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  const glow = ctx.createRadialGradient(w * 0.5, horizonY, 10, w * 0.5, horizonY, w * 0.72);
  glow.addColorStop(0, 'rgba(255,166,77,0.34)');
  glow.addColorStop(1, 'rgba(255,166,77,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, horizonY + 4);
}

export function stars(ctx, w, maxY, count, seed, alpha = 0.9) {
  const rand = rng(seed);
  for (let i = 0; i < count; i += 1) {
    const x = rand() * w;
    const y = rand() * maxY;
    const r = 0.7 + rand() * 1.5;
    ctx.globalAlpha = (0.35 + rand() * 0.65) * alpha;
    circle(ctx, x, y, r, '#ffeec4');
    if (rand() > 0.86) {
      ctx.strokeStyle = 'rgba(255,238,196,0.55)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x - r * 3, y);
      ctx.lineTo(x + r * 3, y);
      ctx.moveTo(x, y - r * 3);
      ctx.lineTo(x, y + r * 3);
      ctx.stroke();
    }
  }
  ctx.globalAlpha = 1;
}

export function crescentMoon(ctx, x, y, r) {
  const halo = ctx.createRadialGradient(x, y, r * 0.4, x, y, r * 2.6);
  halo.addColorStop(0, 'rgba(255,226,160,0.35)');
  halo.addColorStop(1, 'rgba(255,226,160,0)');
  ctx.fillStyle = halo;
  ctx.fillRect(x - r * 2.6, y - r * 2.6, r * 5.2, r * 5.2);
  circle(ctx, x, y, r, '#ffe9b0');
  circle(ctx, x + r * 0.42, y - r * 0.22, r * 0.86, 'rgba(29,24,80,0.92)');
  circle(ctx, x - r * 0.34, y + r * 0.3, r * 0.14, 'rgba(214,178,110,0.5)');
}

/** A paper lantern: ribbed oval body, caps, tassel and a soft halo. */
export function lantern(ctx, x, y, r, color, glow = true) {
  if (glow) {
    const halo = ctx.createRadialGradient(x, y, r * 0.3, x, y, r * 2.7);
    halo.addColorStop(0, 'rgba(255,190,90,0.4)');
    halo.addColorStop(1, 'rgba(255,190,90,0)');
    ctx.fillStyle = halo;
    ctx.fillRect(x - r * 2.7, y - r * 2.7, r * 5.4, r * 5.4);
  }
  ctx.strokeStyle = 'rgba(20,16,46,0.65)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(x, y - r * 1.55);
  ctx.lineTo(x, y - r * 1.02);
  ctx.stroke();
  const body = ctx.createRadialGradient(x - r * 0.3, y - r * 0.35, r * 0.2, x, y, r * 1.25);
  body.addColorStop(0, '#fff6da');
  body.addColorStop(0.45, color);
  body.addColorStop(1, shade(color, -46));
  ellipse(ctx, x, y, r * 0.92, r, null);
  ctx.fillStyle = body;
  ctx.fill();
  ctx.strokeStyle = 'rgba(90,40,20,0.35)';
  ctx.lineWidth = 1;
  for (const f of [-0.62, -0.32, 0, 0.32, 0.62]) {
    ctx.beginPath();
    ctx.ellipse(x, y, Math.max(1.5, r * 0.92 * Math.cos(f * 1.15)), r * 0.99, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.fillStyle = '#7a4a21';
  rr(ctx, x - r * 0.34, y - r * 1.14, r * 0.68, r * 0.2, 2);
  ctx.fill();
  rr(ctx, x - r * 0.34, y + r * 0.94, r * 0.68, r * 0.2, 2);
  ctx.fill();
  ctx.strokeStyle = '#e5484d';
  ctx.lineWidth = Math.max(1.2, r * 0.09);
  ctx.beginPath();
  ctx.moveTo(x, y + r * 1.14);
  ctx.lineTo(x, y + r * 1.52);
  ctx.stroke();
  circle(ctx, x, y + r * 1.58, r * 0.13, '#ffb84d');
}

/** Sagging string of small glowing bulbs between two points. */
export function bulbString(ctx, x1, y1, x2, y2, sag, count, colors, seed = 7) {
  const rand = rng(seed);
  const point = (t) => ({
    x: x1 + (x2 - x1) * t,
    y: y1 + (y2 - y1) * t + Math.sin(t * Math.PI) * sag,
  });
  ctx.strokeStyle = 'rgba(12,10,34,0.8)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  for (let i = 0; i <= 32; i += 1) {
    const p = point(i / 32);
    if (i === 0) ctx.moveTo(p.x, p.y);
    else ctx.lineTo(p.x, p.y);
  }
  ctx.stroke();
  for (let i = 0; i < count; i += 1) {
    const t = (i + 0.5) / count;
    const p = point(t);
    const color = colors[i % colors.length];
    const r = 4.6 + rand() * 1.6;
    const halo = ctx.createRadialGradient(p.x, p.y + 7, 1, p.x, p.y + 7, 17);
    halo.addColorStop(0, 'rgba(255,196,96,0.5)');
    halo.addColorStop(1, 'rgba(255,196,96,0)');
    ctx.fillStyle = halo;
    ctx.fillRect(p.x - 17, p.y - 10, 34, 34);
    ctx.strokeStyle = 'rgba(12,10,34,0.8)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
    ctx.lineTo(p.x, p.y + 5);
    ctx.stroke();
    circle(ctx, p.x, p.y + 5 + r, r, color);
    circle(ctx, p.x - r * 0.32, p.y + 5 + r * 0.62, r * 0.34, 'rgba(255,255,255,0.75)');
  }
}

/** Triangular bunting flags along a sagging line. */
export function bunting(ctx, x1, y1, x2, y2, sag, count, colors) {
  const point = (t) => ({
    x: x1 + (x2 - x1) * t,
    y: y1 + (y2 - y1) * t + Math.sin(t * Math.PI) * sag,
  });
  ctx.strokeStyle = 'rgba(12,10,34,0.75)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  for (let i = 0; i <= 28; i += 1) {
    const p = point(i / 28);
    if (i === 0) ctx.moveTo(p.x, p.y);
    else ctx.lineTo(p.x, p.y);
  }
  ctx.stroke();
  for (let i = 0; i < count; i += 1) {
    const a = point(i / count);
    const b = point((i + 1) / count);
    const midX = (a.x + b.x) / 2;
    const midY = (a.y + b.y) / 2 + 17;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.lineTo(midX, midY);
    ctx.closePath();
    ctx.fillStyle = colors[i % colors.length];
    ctx.fill();
    ctx.strokeStyle = 'rgba(20,16,46,0.25)';
    ctx.lineWidth = 0.8;
    ctx.stroke();
  }
}

/** Striped awning with a scalloped valance. */
export function awning(ctx, x, y, w, h, colorA, colorB, stripes = 9) {
  const sw = w / stripes;
  for (let i = 0; i < stripes; i += 1) {
    ctx.fillStyle = i % 2 === 0 ? colorA : colorB;
    ctx.beginPath();
    ctx.moveTo(x + i * sw, y + h * 0.34);
    ctx.lineTo(x + i * sw + w * 0.045, y);
    ctx.lineTo(x + (i + 1) * sw + w * 0.045, y);
    ctx.lineTo(x + (i + 1) * sw, y + h * 0.34);
    ctx.closePath();
    ctx.fill();
  }
  for (let i = 0; i < stripes; i += 1) {
    ctx.fillStyle = i % 2 === 0 ? shade(colorA, -18) : shade(colorB, -14);
    ctx.beginPath();
    ctx.moveTo(x + i * sw, y + h * 0.34);
    ctx.lineTo(x + (i + 1) * sw, y + h * 0.34);
    ctx.lineTo(x + (i + 1) * sw, y + h * 0.78);
    ctx.arc(x + (i + 0.5) * sw, y + h * 0.78, sw / 2, 0, Math.PI, false);
    ctx.lineTo(x + i * sw, y + h * 0.78);
    ctx.closePath();
    ctx.fill();
  }
  ctx.strokeStyle = 'rgba(20,16,46,0.35)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(x, y + h * 0.34);
  ctx.lineTo(x + w * 0.045, y);
  ctx.lineTo(x + w + w * 0.045, y);
  ctx.lineTo(x + w, y + h * 0.34);
  ctx.stroke();
}

/** Wooden sign board with painted lettering. */
export function signBoard(ctx, cx, cy, w, h, text, board = '#5a3a26', ink = '#ffe9b0', size = 21) {
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.45)';
  ctx.shadowBlur = 6;
  ctx.shadowOffsetY = 3;
  rr(ctx, cx - w / 2, cy - h / 2, w, h, 6);
  ctx.fillStyle = board;
  ctx.fill();
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,217,138,0.75)';
  ctx.lineWidth = 1.6;
  rr(ctx, cx - w / 2 + 3.5, cy - h / 2 + 3.5, w - 7, h - 7, 4);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(0,0,0,0.22)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(cx - w / 2 + 5, cy);
  ctx.lineTo(cx + w / 2 - 5, cy);
  ctx.stroke();
  circle(ctx, cx - w / 2 + 9, cy, 2.2, '#d9c08a');
  circle(ctx, cx + w / 2 - 9, cy, 2.2, '#d9c08a');
  ctx.fillStyle = ink;
  ctx.font = `700 ${size}px Georgia, 'Times New Roman', serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, cx, cy + 1);
}

/** Slatted wooden crate. */
export function crate(ctx, x, y, w, h, tone = '#8a5f3d') {
  ctx.fillStyle = tone;
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = 'rgba(52,32,18,0.65)';
  ctx.lineWidth = 1.6;
  ctx.strokeRect(x + 1, y + 1, w - 2, h - 2);
  ctx.beginPath();
  ctx.moveTo(x, y + h / 3);
  ctx.lineTo(x + w, y + h / 3);
  ctx.moveTo(x, y + (2 * h) / 3);
  ctx.lineTo(x + w, y + (2 * h) / 3);
  ctx.moveTo(x + 3, y + 3);
  ctx.lineTo(x + w - 3, y + h - 3);
  ctx.moveTo(x + w - 3, y + 3);
  ctx.lineTo(x + 3, y + h - 3);
  ctx.stroke();
  ctx.fillStyle = 'rgba(255,220,170,0.14)';
  ctx.fillRect(x, y, w, 4);
}

/** Barrel with hoops. */
export function barrel(ctx, x, y, w, h, tone = '#7c5136') {
  ctx.beginPath();
  ctx.moveTo(x + w * 0.12, y);
  ctx.quadraticCurveTo(x - w * 0.06, y + h / 2, x + w * 0.12, y + h);
  ctx.lineTo(x + w * 0.88, y + h);
  ctx.quadraticCurveTo(x + w * 1.06, y + h / 2, x + w * 0.88, y);
  ctx.closePath();
  ctx.fillStyle = tone;
  ctx.fill();
  ctx.strokeStyle = 'rgba(52,32,18,0.55)';
  ctx.lineWidth = 1.3;
  for (const f of [0.3, 0.5, 0.7]) {
    ctx.beginPath();
    ctx.moveTo(x + w * f, y + 2);
    ctx.quadraticCurveTo(x + w * (f + (f - 0.5) * 0.22), y + h / 2, x + w * f, y + h - 2);
    ctx.stroke();
  }
  ctx.strokeStyle = '#3d3a4a';
  ctx.lineWidth = 3.4;
  for (const f of [0.16, 0.52, 0.86]) {
    ctx.beginPath();
    ctx.moveTo(x + w * 0.02, y + h * f);
    ctx.quadraticCurveTo(x + w / 2, y + h * f + 4, x + w * 0.98, y + h * f);
    ctx.stroke();
  }
  ellipse(ctx, x + w / 2, y + 2, w * 0.38, 5, shade(tone, 26));
}

/** Sitting cat silhouette with ears, tail curl and closed happy eyes. */
export function cat(ctx, x, y, s, tone = '#241d3f', collar = '#e5484d') {
  ctx.fillStyle = tone;
  ellipse(ctx, x, y - s * 0.34, s * 0.42, s * 0.38, tone);
  circle(ctx, x, y - s * 0.86, s * 0.3, tone);
  for (const dir of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(x + dir * s * 0.26, y - s * 1.04);
    ctx.lineTo(x + dir * s * 0.3, y - s * 1.34);
    ctx.lineTo(x + dir * s * 0.05, y - s * 1.12);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#f2a7b8';
    ctx.beginPath();
    ctx.moveTo(x + dir * s * 0.22, y - s * 1.08);
    ctx.lineTo(x + dir * s * 0.25, y - s * 1.24);
    ctx.lineTo(x + dir * s * 0.11, y - s * 1.12);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = tone;
  }
  ctx.strokeStyle = tone;
  ctx.lineWidth = s * 0.15;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x + s * 0.36, y - s * 0.1);
  ctx.quadraticCurveTo(x + s * 0.78, y - s * 0.06, x + s * 0.72, y - s * 0.52);
  ctx.stroke();
  ctx.lineWidth = s * 0.11;
  ctx.beginPath();
  ctx.moveTo(x - s * 0.18, y - s * 0.34);
  ctx.lineTo(x - s * 0.18, y - s * 0.02);
  ctx.moveTo(x + s * 0.14, y - s * 0.34);
  ctx.lineTo(x + s * 0.14, y - s * 0.02);
  ctx.stroke();
  ctx.strokeStyle = collar;
  ctx.lineWidth = s * 0.09;
  ctx.beginPath();
  ctx.arc(x, y - s * 0.68, s * 0.24, 0.25, Math.PI - 0.25);
  ctx.stroke();
  circle(ctx, x, y - s * 0.44, s * 0.07, '#ffd98a');
  ctx.strokeStyle = 'rgba(255,243,214,0.85)';
  ctx.lineWidth = Math.max(1, s * 0.035);
  for (const dir of [-1, 1]) {
    ctx.beginPath();
    ctx.arc(x + dir * s * 0.13, y - s * 0.88, s * 0.07, Math.PI * 0.12, Math.PI * 0.88);
    ctx.stroke();
  }
}

/** Simple market-goer silhouette: head, shoulders, long dress or shirt. */
export function person(ctx, x, y, s, tone, accent) {
  circle(ctx, x, y - s * 0.92, s * 0.17, '#e8b48c');
  ctx.fillStyle = tone;
  ctx.beginPath();
  ctx.moveTo(x - s * 0.2, y);
  ctx.quadraticCurveTo(x - s * 0.24, y - s * 0.55, x - s * 0.13, y - s * 0.74);
  ctx.lineTo(x + s * 0.13, y - s * 0.74);
  ctx.quadraticCurveTo(x + s * 0.24, y - s * 0.55, x + s * 0.2, y);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = accent;
  ctx.fillRect(x - s * 0.16, y - s * 0.52, s * 0.32, s * 0.09);
  ctx.fillStyle = '#2b2145';
  ctx.beginPath();
  ctx.arc(x, y - s * 0.97, s * 0.175, Math.PI, Math.PI * 2);
  ctx.fill();
  circle(ctx, x + s * 0.14, y - s * 1.06, s * 0.08, '#2b2145');
}

/** Pile of round fruit in a shallow basket. */
export function fruitBasket(ctx, x, y, w, colorA, colorB, rows = 3, seed = 3) {
  const rand = rng(seed);
  const r = w / 7.4;
  for (let row = 0; row < rows; row += 1) {
    const n = 5 - row;
    for (let i = 0; i < n; i += 1) {
      const fx = x + w / 2 + (i - (n - 1) / 2) * r * 1.72 + (rand() - 0.5) * 2;
      const fy = y - row * r * 1.42;
      circle(ctx, fx, fy, r, (i + row) % 2 === 0 ? colorA : colorB);
      circle(ctx, fx - r * 0.34, fy - r * 0.36, r * 0.3, 'rgba(255,255,255,0.4)');
      ctx.strokeStyle = '#3f7a3a';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(fx, fy - r * 0.9);
      ctx.quadraticCurveTo(fx + 3, fy - r * 1.3, fx + 7, fy - r * 1.24);
      ctx.stroke();
    }
  }
  ctx.beginPath();
  ctx.moveTo(x, y + r * 0.4);
  ctx.lineTo(x + w, y + r * 0.4);
  ctx.lineTo(x + w * 0.88, y + r * 1.7);
  ctx.lineTo(x + w * 0.12, y + r * 1.7);
  ctx.closePath();
  ctx.fillStyle = '#8a5f3d';
  ctx.fill();
  ctx.strokeStyle = 'rgba(52,32,18,0.6)';
  ctx.lineWidth = 1.3;
  for (const f of [0.25, 0.5, 0.75]) {
    ctx.beginPath();
    ctx.moveTo(x + w * f, y + r * 0.42);
    ctx.lineTo(x + w * (0.12 + f * 0.76), y + r * 1.68);
    ctx.stroke();
  }
}

/** Cobblestone / plank ground band with warm light pooling. */
export function ground(ctx, w, y, h, base, seed = 11) {
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, shade(base, 16));
  g.addColorStop(1, shade(base, -22));
  ctx.fillStyle = g;
  ctx.fillRect(0, y, w, h);
  const rand = rng(seed);
  for (let row = 0; row < 4; row += 1) {
    const gy = y + 12 + row * ((h - 16) / 4);
    const offset = row % 2 === 0 ? 0 : 26;
    for (let x = -20 + offset; x < w + 20; x += 52) {
      ellipse(ctx, x + rand() * 8, gy + rand() * 5, 23, 7.5, 'rgba(255,220,170,0.07)');
      ctx.strokeStyle = 'rgba(10,8,30,0.35)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(x, gy, 23, 7.5, 0, 0.15, Math.PI - 0.15);
      ctx.stroke();
    }
  }
  for (let i = 0; i < 7; i += 1) {
    const px = 40 + rand() * (w - 80);
    const py = y + 14 + rand() * (h - 26);
    ellipse(ctx, px, py, 26 + rand() * 30, 4.5, 'rgba(255,184,77,0.13)');
  }
}

/** Lighten (positive) or darken (negative) a #rrggbb colour. */
export function shade(hex, amount) {
  const n = parseInt(hex.slice(1), 16);
  const clamp = (v) => Math.max(0, Math.min(255, v));
  const r = clamp((n >> 16) + amount);
  const g = clamp(((n >> 8) & 0xff) + amount);
  const b = clamp((n & 0xff) + amount);
  return `rgb(${r},${g},${b})`;
}
