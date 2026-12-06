// art-boathouse.js — Chapter Two: inside the boathouse, lamplit and smelling of tar.
// Nara keeps the spare rope, the lamp oil, and a long memory.

import { brush, deckPlanks, glow, lantern, seeded, texture, woodWall } from './paint.js';
import { drawCat, drawNara } from './characters.js';

function shelvesAndStores(ctx, t, state) {
  // back shelves: jars, tins, folded sailcloth
  for (const sy of [196, 282]) {
    ctx.fillStyle = '#3a2818';
    ctx.fillRect(96, sy, 330, 12);
    ctx.fillRect(110, sy + 12, 10, 26);
    ctx.fillRect(402, sy + 12, 10, 26);
  }
  const rnd = seeded(71);
  const jarColours = ['#7a9a8a', '#b08a4a', '#8a5a6a', '#5a7a9a', '#c9b48a'];
  for (let i = 0; i < 7; i++) {
    const jx = 116 + i * 44, jh = 34 + rnd() * 26;
    ctx.fillStyle = jarColours[i % jarColours.length];
    ctx.fillRect(jx, 196 - jh, 30, jh);
    ctx.fillStyle = 'rgba(255,240,210,0.35)';
    ctx.fillRect(jx + 4, 196 - jh + 4, 6, jh - 10);
    ctx.fillStyle = '#2e2018';
    ctx.fillRect(jx + 3, 196 - jh - 7, 24, 8);
  }
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = i % 2 ? '#e6d7bc' : '#d9c8a8';
    ctx.fillRect(116 + i * 8, 282 - 30 - i * 13, 118 - i * 14, 14);
    brush(ctx, 122 + i * 8, 282 - 24 - i * 13, 96 - i * 14, 0, 2.4, '#a8895a', 0.5);
  }
  // the lamp-oil flask, glinting on the lower shelf until taken
  if (!state.flags.hasOil) {
    glow(ctx, 356, 250, 44, 'rgba(255,205,120,0.9)', 0.55);
    ctx.fillStyle = '#c9862e';
    ctx.beginPath();
    ctx.moveTo(344, 282); ctx.lineTo(344, 252);
    ctx.quadraticCurveTo(344, 238, 352, 232);
    ctx.lineTo(352, 220); ctx.lineTo(362, 220); ctx.lineTo(362, 232);
    ctx.quadraticCurveTo(370, 238, 370, 252);
    ctx.lineTo(370, 282); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#ffe2a8';
    ctx.fillRect(349, 240, 6, 36);
    ctx.fillStyle = '#5e3f12';
    ctx.fillRect(350, 212, 14, 9);
    ctx.fillStyle = '#f2e2c4';
    ctx.font = '700 13px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('OIL', 357, 266);
    ctx.textAlign = 'left';
  }
  // oars and a boathook leaning by the shelves
  for (let i = 0; i < 3; i++) {
    const ox = 452 + i * 26;
    ctx.strokeStyle = '#8a6238';
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(ox, 150); ctx.lineTo(ox - 26, 470); ctx.stroke();
    ctx.fillStyle = '#a87a48';
    ctx.beginPath(); ctx.ellipse(ox + 2, 138, 9, 30, 0.12, 0, Math.PI * 2); ctx.fill();
  }
}

function boatOnStands(ctx, t) {
  // an upturned hull being re-caulked, ribs showing
  ctx.save();
  ctx.translate(742, 470);
  ctx.fillStyle = '#274b52';
  ctx.beginPath();
  ctx.moveTo(-238, 30);
  ctx.quadraticCurveTo(-120, -104, 40, -112);
  ctx.quadraticCurveTo(190, -104, 246, 30);
  ctx.quadraticCurveTo(0, 66, -238, 30);
  ctx.fill();
  for (let i = 0; i < 7; i++) {
    const u = i / 6;
    const rx = -210 + u * 420;
    ctx.strokeStyle = 'rgba(16,34,40,0.65)';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(rx, 34);
    ctx.quadraticCurveTo(rx + (u - 0.5) * 60, -60, rx + (u - 0.5) * 120, -104 + Math.abs(u - 0.5) * 70);
    ctx.stroke();
  }
  brush(ctx, -190, -52, 340, -0.06, 6, '#57b8ac', 0.35);
  ctx.fillStyle = '#e8c87a';
  ctx.font = '700 20px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('K E C I L', 6, -34);
  ctx.textAlign = 'left';
  // trestles
  ctx.fillStyle = '#3a2818';
  for (const tx of [-170, 150]) {
    ctx.beginPath();
    ctx.moveTo(tx - 34, 96); ctx.lineTo(tx, 34); ctx.lineTo(tx + 34, 96);
    ctx.lineTo(tx + 18, 96); ctx.lineTo(tx, 58); ctx.lineTo(tx - 18, 96);
    ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}

function chartAndRope(ctx, t, state) {
  // harbour chart pinned crooked, the bell tower marked in red
  ctx.save();
  ctx.translate(1052, 218);
  ctx.rotate(-0.025);
  ctx.fillStyle = '#e9dcbc';
  ctx.fillRect(-104, -82, 208, 164);
  ctx.strokeStyle = '#8a6a44';
  ctx.lineWidth = 3;
  ctx.strokeRect(-104, -82, 208, 164);
  ctx.fillStyle = '#b8cdd4';
  ctx.beginPath();
  ctx.moveTo(-104, 30);
  ctx.quadraticCurveTo(-30, -6, 44, 22);
  ctx.quadraticCurveTo(80, 34, 104, 20);
  ctx.lineTo(104, 82); ctx.lineTo(-104, 82);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(90,110,130,0.7)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(-96, 44 + i * 11);
    ctx.quadraticCurveTo(-20, 30 + i * 11, 92, 46 + i * 9);
    ctx.stroke();
  }
  ctx.fillStyle = '#6a7a5a';
  ctx.beginPath(); ctx.ellipse(-52, -38, 44, 26, 0.3, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(48, -48, 36, 20, -0.2, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#3a3244';
  ctx.fillRect(66, -30, 12, 44);
  ctx.beginPath(); ctx.moveTo(60, -30); ctx.lineTo(72, -48); ctx.lineTo(84, -30); ctx.fill();
  ctx.strokeStyle = '#b03a3a';
  ctx.lineWidth = 3.4;
  ctx.beginPath(); ctx.arc(72, -22, 17, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = '#4a3a2a';
  ctx.font = '700 15px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('TANJUNG LAYAR', 0, -62);
  ctx.font = 'italic 13px Georgia, serif';
  ctx.fillText('mind the winch — oil first', 0, 72);
  ctx.textAlign = 'left';
  ctx.restore();

  // the spare bell rope on its hook, until Mira takes it
  ctx.fillStyle = '#2e2018';
  ctx.fillRect(1186, 330, 10, 34);
  if (!state.flags.hasRope) {
    glow(ctx, 1191, 424, 58, 'rgba(255,205,120,0.85)', 0.4);
    ctx.strokeStyle = '#b08d55';
    ctx.lineWidth = 9;
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.ellipse(1191, 404 + i * 17, 34 - i * 3, 15, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.strokeStyle = '#8a6a3e';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(1218, 452);
    ctx.quadraticCurveTo(1232, 500, 1218, 534);
    ctx.stroke();
  }
}

export function drawBoathouse(ctx, t, state) {
  woodWall(ctx, 0, 0, 1280, 500, '#4c3524', '#2c1c0e', 83, 38);
  texture(ctx, 0, 0, 1280, 500, 89, ['#3a2818', '#5e4230', '#6e4f36'], 150, 60);
  // roof beams
  ctx.fillStyle = '#2c1c10';
  for (const bx of [120, 420, 720, 1020]) ctx.fillRect(bx, 0, 26, 118);
  ctx.fillRect(0, 104, 1280, 20);
  // round window onto the fog
  glow(ctx, 640, 196, 120, 'rgba(190,205,235,0.8)', 0.4);
  ctx.fillStyle = '#aebfd6';
  ctx.beginPath(); ctx.arc(640, 196, 66, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(240,244,252,0.75)';
  ctx.beginPath(); ctx.ellipse(618, 178, 52, 26, -0.2, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#2c1c10';
  ctx.lineWidth = 10;
  ctx.beginPath(); ctx.arc(640, 196, 66, 0, Math.PI * 2); ctx.stroke();
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(640, 130); ctx.lineTo(640, 262);
  ctx.moveTo(574, 196); ctx.lineTo(706, 196);
  ctx.stroke();
  deckPlanks(ctx, 500, 596, 97);
  shelvesAndStores(ctx, t, state);
  boatOnStands(ctx, t);
  chartAndRope(ctx, t, state);
  // workbench with tools, a mug, and the cat
  woodWall(ctx, 128, 446, 300, 22, '#6e4a2c', '#422a14', 101, 20);
  ctx.fillStyle = '#3a2818';
  ctx.fillRect(142, 468, 16, 98);
  ctx.fillRect(398, 468, 16, 98);
  ctx.fillStyle = '#8a8f9a';
  ctx.fillRect(168, 430, 52, 7);
  ctx.fillRect(214, 422, 10, 16);
  ctx.fillStyle = '#b04a4a';
  ctx.fillRect(246, 418, 24, 28);
  ctx.strokeStyle = '#b04a4a';
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(274, 432, 9, -1.2, 1.2); ctx.stroke();
  drawCat(ctx, 348, 434, t);
  // hanging lanterns, warm against the fog-light
  for (const [lx, ly] of [[300, 168], [940, 152]]) {
    ctx.strokeStyle = '#1d140c';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(lx, 118); ctx.lineTo(lx, ly - 18); ctx.stroke();
    lantern(ctx, lx, ly, t, 1.15);
  }
  drawNara(ctx, 560, 566, t);
  // door back to the pier, left edge
  ctx.fillStyle = '#33200f';
  ctx.fillRect(18, 356, 66, 210);
  woodWall(ctx, 18, 356, 66, 210, '#422c18', '#241608', 103, 28);
  ctx.fillStyle = '#c9a35c';
  ctx.beginPath(); ctx.arc(72, 466, 5.5, 0, Math.PI * 2); ctx.fill();
}
