// paint.js — the painter's toolbox: seeded brushwork, skies, water, wood, stone, panels.
// Every scene is drawn with these so the three rooms share one art voice.

export function seeded(seed) {
  let s = seed >>> 0 || 1;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}

export function lerp(a, b, t) { return a + (b - a) * t; }
export function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

export function vGradient(ctx, x, y, w, h, stops) {
  const g = ctx.createLinearGradient(x, y, x, y + h);
  for (const [at, colour] of stops) g.addColorStop(at, colour);
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
}

// A short, slightly tapered brush stroke — the grain of the whole painting.
export function brush(ctx, x, y, len, angle, width, colour, alpha = 1) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = colour;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + Math.cos(angle) * len, y + Math.sin(angle) * len);
  ctx.stroke();
  ctx.restore();
}

// Scatter deterministic strokes inside a box so flat colour reads as paint.
export function texture(ctx, x, y, w, h, seed, colours, count, len = 46) {
  const rnd = seeded(seed);
  for (let i = 0; i < count; i++) {
    const px = x + rnd() * w, py = y + rnd() * h;
    brush(ctx, px, py, len * (0.4 + rnd()), (rnd() - 0.5) * 0.35, 3 + rnd() * 7,
      colours[(rnd() * colours.length) | 0], 0.10 + rnd() * 0.16);
  }
}

export function glow(ctx, x, y, r, colour, alpha = 0.55) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, colour);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = g;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
  ctx.restore();
}

export function silhouette(ctx, points, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fill();
}

export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function panel(ctx, x, y, w, h, fill = 'rgba(24,17,40,0.88)', edge = '#c9a35c') {
  roundRect(ctx, x, y, w, h, 14);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.strokeStyle = edge;
  ctx.lineWidth = 2;
  ctx.stroke();
  roundRect(ctx, x + 5, y + 5, w - 10, h - 10, 10);
  ctx.strokeStyle = 'rgba(201,163,92,0.35)';
  ctx.lineWidth = 1;
  ctx.stroke();
}

export function wrapText(ctx, text, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const trial = line ? line + ' ' + word : word;
    if (ctx.measureText(trial).width > maxWidth && line) { lines.push(line); line = word; }
    else line = trial;
  }
  if (line) lines.push(line);
  return lines;
}

export function drawWrapped(ctx, text, x, y, maxWidth, lineHeight) {
  const lines = wrapText(ctx, text, maxWidth);
  lines.forEach((line, i) => ctx.fillText(line, x, y + i * lineHeight));
  return lines.length;
}

// Horizontal planks with gaps, grain and nail heads.
export function woodWall(ctx, x, y, w, h, base, dark, seed, plankH = 34) {
  ctx.fillStyle = base;
  ctx.fillRect(x, y, w, h);
  const rnd = seeded(seed);
  for (let py = y; py < y + h; py += plankH) {
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    ctx.fillRect(x, py + plankH - 3, w, 3);
    ctx.fillStyle = 'rgba(255,230,190,0.07)';
    ctx.fillRect(x, py, w, 3);
    for (let i = 0; i < 4; i++) {
      brush(ctx, x + rnd() * w, py + 5 + rnd() * (plankH - 10), 46 + rnd() * 84, 0,
        2, dark, 0.08 + rnd() * 0.08);
    }
    ctx.fillStyle = 'rgba(20,12,8,0.7)';
    for (const nx of [x + 14, x + w - 14]) {
      ctx.beginPath(); ctx.arc(nx, py + plankH / 2, 2.6, 0, Math.PI * 2); ctx.fill();
    }
  }
}

// Perspective deck planks running away from the viewer.
export function deckPlanks(ctx, yTop, yBottom, seed) {
  const rnd = seeded(seed);
  let y = yTop, step = 13;
  while (y < yBottom) {
    const shade = 0.82 + rnd() * 0.3;
    ctx.fillStyle = `rgb(${Math.round(96 * shade)},${Math.round(66 * shade)},${Math.round(44 * shade)})`;
    ctx.fillRect(0, y, 1280, step);
    ctx.fillStyle = 'rgba(24,14,8,0.55)';
    ctx.fillRect(0, y + step - 2, 1280, 2);
    for (let i = 0; i < 9; i++) {
      brush(ctx, rnd() * 1280, y + 2 + rnd() * (step - 4), 50 + rnd() * 120, 0, 2,
        'rgba(46,28,16,1)', 0.18);
    }
    // butt joints, staggered per row
    const jx = (rnd() * 1280) | 0;
    ctx.fillRect(jx, y, 3, step);
    ctx.fillRect((jx + 640) % 1280, y, 3, step);
    y += step;
    step = Math.min(30, step * 1.16);
  }
}

export function stoneWall(ctx, x, y, w, h, seed) {
  ctx.fillStyle = '#3d3a52';
  ctx.fillRect(x, y, w, h);
  const rnd = seeded(seed);
  const rowH = 46;
  for (let row = 0, py = y; py < y + h; row++, py += rowH) {
    let px = x - (row % 2) * 70;
    while (px < x + w) {
      const bw = 118 + rnd() * 60;
      const shade = 0.85 + rnd() * 0.35;
      ctx.fillStyle = `rgb(${Math.round(74 * shade)},${Math.round(70 * shade)},${Math.round(96 * shade)})`;
      roundRect(ctx, px + 3, py + 3, bw - 6, rowH - 6, 7);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,240,210,0.06)';
      ctx.fillRect(px + 6, py + 5, bw - 12, 4);
      px += bw;
    }
  }
  texture(ctx, x, y, w, h, seed + 7, ['#2c2942', '#565173', '#6b648c'], 130, 40);
}

// Animated harbour water with a broken sun-path.
export function water(ctx, y, h, t, deep, light, sunX) {
  vGradient(ctx, 0, y, 1280, h, [[0, light], [0.25, deep], [1, deep]]);
  const rnd = seeded(99);
  for (let i = 0; i < 90; i++) {
    const wy = y + 6 + rnd() * (h - 12);
    const nearSun = Math.max(0, 1 - Math.abs(rnd() * 1280 - sunX) / 420);
    const wx = (rnd() * 1280 + Math.sin(t * 0.7 + i) * 14 + 1280) % 1280;
    const len = 18 + rnd() * 64 * (0.5 + nearSun);
    brush(ctx, wx, wy, len, 0, 2.4,
      nearSun > 0.45 ? '#ffd9a0' : '#9fb6d8', 0.10 + nearSun * 0.34);
  }
}

export function fogBands(ctx, t, strength = 1) {
  for (let i = 0; i < 5; i++) {
    const y = 210 + i * 74;
    const drift = Math.sin(t * 0.11 + i * 1.7) * 90;
    const g = ctx.createLinearGradient(0, y - 34, 0, y + 34);
    g.addColorStop(0, 'rgba(214,220,238,0)');
    g.addColorStop(0.5, `rgba(214,220,238,${0.20 * strength})`);
    g.addColorStop(1, 'rgba(214,220,238,0)');
    ctx.fillStyle = g;
    ctx.fillRect(-120 + drift, y - 34, 1520, 68);
  }
}

export function vignette(ctx) {
  const g = ctx.createRadialGradient(640, 330, 420, 640, 360, 860);
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(1, 'rgba(8,5,18,0.42)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1280, 720);
}

export function lantern(ctx, x, y, t, scale = 1) {
  const flicker = 0.9 + Math.sin(t * 9 + x) * 0.06 + Math.sin(t * 23 + y) * 0.04;
  glow(ctx, x, y, 86 * scale * flicker, 'rgba(255,176,84,0.85)', 0.5);
  ctx.fillStyle = '#2a1c12';
  ctx.fillRect(x - 9 * scale, y - 16 * scale, 18 * scale, 5 * scale);
  ctx.fillRect(x - 9 * scale, y + 12 * scale, 18 * scale, 5 * scale);
  ctx.fillStyle = '#ffca7a';
  roundRect(ctx, x - 7 * scale, y - 11 * scale, 14 * scale, 23 * scale, 4 * scale);
  ctx.fill();
  ctx.fillStyle = '#fff3d0';
  ctx.beginPath();
  ctx.ellipse(x, y + 1, 3.4 * scale, 6.5 * scale * flicker, 0, 0, Math.PI * 2);
  ctx.fill();
}
