// characters.js — Mira, Ranu and Nara, drawn by silhouette first so each reads at a glance.
// Mira: red scarf and satchel. Ranu: oilskin coat and flat cap. Nara: teal shawl, grey bun.

import { brush, glow } from './paint.js';

function shadow(ctx, x, y, w) {
  ctx.save();
  ctx.fillStyle = 'rgba(10,6,20,0.38)';
  ctx.beginPath();
  ctx.ellipse(x, y + 4, w, w * 0.16, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function limb(ctx, x, y, x2, y2, width, colour) {
  ctx.strokeStyle = colour;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

// Mira walks with a real stride: legs swing, coat hem and scarf follow, satchel bounces.
export function drawMira(ctx, x, groundY, facing = 1, walkPhase = 0, walking = false, t = 0) {
  const bob = walking ? Math.abs(Math.sin(walkPhase)) * 5 : Math.sin(t * 1.6) * 1.6;
  const hipY = groundY - 86 - bob;
  const shoulderY = hipY - 62;
  const swing = walking ? Math.sin(walkPhase) * 26 : 4;
  shadow(ctx, x, groundY, 44);
  ctx.save();
  ctx.translate(x, 0);
  ctx.scale(facing, 1);
  // legs and boots
  limb(ctx, 0, hipY, swing, groundY - 4 - Math.max(0, Math.sin(walkPhase)) * 8, 15, '#33304e');
  limb(ctx, 0, hipY, -swing, groundY - 4 - Math.max(0, -Math.sin(walkPhase)) * 8, 15, '#282540');
  ctx.fillStyle = '#1d1420';
  ctx.fillRect(swing - 4, groundY - 10 - Math.max(0, Math.sin(walkPhase)) * 8, 24, 9);
  ctx.fillRect(-swing - 4, groundY - 10 - Math.max(0, -Math.sin(walkPhase)) * 8, 24, 9);
  // coat: a bell of deep plum with a lit edge
  ctx.fillStyle = '#5b2a4a';
  ctx.beginPath();
  ctx.moveTo(-17, shoulderY);
  ctx.quadraticCurveTo(-30, hipY + 16, -34 + swing * 0.22, hipY + 44);
  ctx.lineTo(30 + swing * 0.22, hipY + 44);
  ctx.quadraticCurveTo(26, hipY + 10, 16, shoulderY);
  ctx.quadraticCurveTo(0, shoulderY - 9, -17, shoulderY);
  ctx.fill();
  brush(ctx, 14, shoulderY + 8, 58, Math.PI / 2.25, 4, '#ffb37a', 0.5);
  brush(ctx, -12, shoulderY + 16, 44, Math.PI / 2.1, 5, '#3d1b32', 0.55);
  // satchel on a strap
  limb(ctx, -13, shoulderY + 6, 16, hipY + 18, 5, '#2c1a12');
  ctx.fillStyle = '#8a5a33';
  ctx.fillRect(4, hipY + 14 + bob * 0.4, 30, 26);
  ctx.fillStyle = '#a06a3c';
  ctx.fillRect(4, hipY + 14 + bob * 0.4, 30, 9);
  ctx.fillStyle = '#e8c87a';
  ctx.fillRect(16, hipY + 21 + bob * 0.4, 6, 6);
  // arms swing against the stride
  const armSwing = walking ? -Math.sin(walkPhase) * 17 : Math.sin(t * 1.6) * 3;
  limb(ctx, 10, shoulderY + 10, 20 + armSwing, hipY + 16, 12, '#4c2340');
  limb(ctx, -11, shoulderY + 10, -19 - armSwing, hipY + 16, 12, '#3d1b32');
  ctx.fillStyle = '#e8b48c';
  ctx.beginPath(); ctx.arc(21 + armSwing, hipY + 19, 6, 0, Math.PI * 2); ctx.fill();
  // head, hair bun, face in three-quarter
  ctx.fillStyle = '#eebd96';
  ctx.beginPath(); ctx.arc(2, shoulderY - 24, 19, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#2e1a24';
  ctx.beginPath(); ctx.arc(-3, shoulderY - 32, 19, Math.PI * 0.85, Math.PI * 2.05); ctx.fill();
  ctx.beginPath(); ctx.arc(-19, shoulderY - 40, 9, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#241118';
  ctx.beginPath(); ctx.arc(12, shoulderY - 25, 2.4, 0, Math.PI * 2); ctx.fill();
  brush(ctx, 8, shoulderY - 14, 9, 0.25, 2.4, '#b06a4a', 0.9);
  // the red scarf, streaming behind her
  const flutter = Math.sin(t * 5.2) * 6 - (walking ? 12 : 0);
  ctx.fillStyle = '#c93b3b';
  ctx.beginPath();
  ctx.moveTo(-8, shoulderY - 8);
  ctx.quadraticCurveTo(-34, shoulderY + 2 + flutter * 0.4, -52, shoulderY + 20 + flutter);
  ctx.lineTo(-40, shoulderY + 30 + flutter);
  ctx.quadraticCurveTo(-22, shoulderY + 16, -2, shoulderY + 4);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#e0524d';
  ctx.fillRect(-13, shoulderY - 11, 30, 13);
  ctx.restore();
}

// Ranu the ferryman: broad oilskin, flat cap, lantern pole resting on his shoulder.
export function drawRanu(ctx, x, groundY, t = 0) {
  const breathe = Math.sin(t * 1.3) * 1.8;
  shadow(ctx, x, groundY, 50);
  ctx.save();
  ctx.translate(x, 0);
  limb(ctx, -8, groundY - 78, -16, groundY - 4, 19, '#2b2b38');
  limb(ctx, 10, groundY - 78, 20, groundY - 4, 19, '#23232f');
  ctx.fillStyle = '#17121c';
  ctx.fillRect(-30, groundY - 11, 30, 10);
  ctx.fillRect(8, groundY - 11, 30, 10);
  // oilskin coat, ochre and weather-shined
  ctx.fillStyle = '#9a6a24';
  ctx.beginPath();
  ctx.moveTo(-30, groundY - 168 + breathe);
  ctx.quadraticCurveTo(-40, groundY - 90, -34, groundY - 58);
  ctx.lineTo(36, groundY - 58);
  ctx.quadraticCurveTo(40, groundY - 96, 29, groundY - 168 + breathe);
  ctx.quadraticCurveTo(0, groundY - 182 + breathe, -30, groundY - 168 + breathe);
  ctx.fill();
  brush(ctx, 24, groundY - 158, 86, Math.PI / 2.15, 5, '#ffd9a0', 0.45);
  brush(ctx, -20, groundY - 150, 70, Math.PI / 2.05, 6, '#6e4a16', 0.5);
  ctx.fillStyle = '#5e3f12';
  ctx.fillRect(-35, groundY - 92, 72, 9);
  ctx.fillStyle = '#e8c87a';
  ctx.fillRect(-5, groundY - 93, 11, 11);
  // the boat-hook pole resting against his shoulder
  limb(ctx, 78, groundY - 302 + breathe, 40, groundY - 66, 7, '#4c3520');
  ctx.strokeStyle = '#9aa2ae';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(78, groundY - 302 + breathe);
  ctx.quadraticCurveTo(96, groundY - 316 + breathe, 104, groundY - 296 + breathe);
  ctx.stroke();
  // arms: one holds the pole, one hangs heavy
  limb(ctx, 26, groundY - 156 + breathe, 52, groundY - 196 + breathe, 15, '#8a5e20');
  limb(ctx, -27, groundY - 156 + breathe, -44, groundY - 92, 15, '#7c541c');
  ctx.fillStyle = '#d9a06e';
  ctx.beginPath(); ctx.arc(54, groundY - 198 + breathe, 7.5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(-45, groundY - 88, 7.5, 0, Math.PI * 2); ctx.fill();
  // head, beard, flat cap
  ctx.fillStyle = '#dda873';
  ctx.beginPath(); ctx.arc(0, groundY - 196 + breathe, 21, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#4a3423';
  ctx.beginPath();
  ctx.moveTo(-17, groundY - 190 + breathe);
  ctx.quadraticCurveTo(0, groundY - 158 + breathe, 17, groundY - 190 + breathe);
  ctx.quadraticCurveTo(0, groundY - 176 + breathe, -17, groundY - 190 + breathe);
  ctx.fill();
  ctx.fillStyle = '#241a20';
  ctx.beginPath(); ctx.arc(-8, groundY - 200 + breathe, 2.6, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(8, groundY - 200 + breathe, 2.6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#37404f';
  ctx.beginPath();
  ctx.ellipse(0, groundY - 216 + breathe, 27, 11, 0, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(-30, groundY - 218 + breathe, 62, 6);
  ctx.restore();
}

// Nara the boathouse keeper: teal shawl over a long skirt, grey bun, arms folded.
export function drawNara(ctx, x, groundY, t = 0) {
  const sway = Math.sin(t * 1.1) * 1.5;
  shadow(ctx, x, groundY, 42);
  ctx.save();
  ctx.translate(x, 0);
  ctx.fillStyle = '#26324e';
  ctx.beginPath();
  ctx.moveTo(-16, groundY - 128);
  ctx.quadraticCurveTo(-38, groundY - 40, -42, groundY - 2);
  ctx.lineTo(42, groundY - 2);
  ctx.quadraticCurveTo(36, groundY - 44, 16, groundY - 128);
  ctx.closePath();
  ctx.fill();
  brush(ctx, 26, groundY - 110, 96, Math.PI / 2.2, 4, '#8fb6d8', 0.35);
  // shawl
  ctx.fillStyle = '#1f6f6a';
  ctx.beginPath();
  ctx.moveTo(-30, groundY - 166 + sway);
  ctx.quadraticCurveTo(0, groundY - 186 + sway, 30, groundY - 166 + sway);
  ctx.quadraticCurveTo(24, groundY - 104, 6, groundY - 92);
  ctx.lineTo(-14, groundY - 96);
  ctx.quadraticCurveTo(-28, groundY - 116, -30, groundY - 166 + sway);
  ctx.fill();
  brush(ctx, -18, groundY - 158, 52, Math.PI / 2.4, 4, '#57b8ac', 0.55);
  // folded arms
  limb(ctx, -24, groundY - 150 + sway, 14, groundY - 122, 12, '#1a5c57');
  limb(ctx, 24, groundY - 150 + sway, -12, groundY - 116, 12, '#17504c');
  ctx.fillStyle = '#e0aa7e';
  ctx.beginPath(); ctx.arc(16, groundY - 121, 6, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(-14, groundY - 115, 6, 0, Math.PI * 2); ctx.fill();
  // head and grey bun, spectacles catching the lantern
  ctx.fillStyle = '#e8b48c';
  ctx.beginPath(); ctx.arc(0, groundY - 196 + sway, 20, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#c9c4bb';
  ctx.beginPath(); ctx.arc(0, groundY - 208 + sway, 20, Math.PI * 0.9, Math.PI * 2.1); ctx.fill();
  ctx.beginPath(); ctx.arc(-20, groundY - 214 + sway, 9.5, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#e8c87a';
  ctx.lineWidth = 2;
  for (const ex of [-8, 9]) { ctx.beginPath(); ctx.arc(ex, groundY - 197 + sway, 6.5, 0, Math.PI * 2); ctx.stroke(); }
  ctx.fillStyle = '#241a20';
  ctx.beginPath(); ctx.arc(-8, groundY - 197 + sway, 2.2, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(9, groundY - 197 + sway, 2.2, 0, Math.PI * 2); ctx.fill();
  brush(ctx, -5, groundY - 182 + sway, 10, 0.12, 2.4, '#a85f45', 0.9);
  ctx.restore();
}

// The boathouse cat, asleep on the workbench, tail tip twitching.
export function drawCat(ctx, x, y, t = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = '#23202e';
  ctx.beginPath(); ctx.ellipse(0, 0, 34, 15, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(30, -8, 13, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(21, -17); ctx.lineTo(24, -29); ctx.lineTo(30, -18);
  ctx.moveTo(33, -18); ctx.lineTo(39, -29); ctx.lineTo(42, -16);
  ctx.fill();
  const twitch = Math.sin(t * 2.4) * 5;
  ctx.strokeStyle = '#23202e';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-30, 2);
  ctx.quadraticCurveTo(-52, 6, -56, -8 + twitch);
  ctx.stroke();
  brush(ctx, 18, -14, 16, 0.2, 3, '#ffb37a', 0.5);
  ctx.restore();
}

// Dialogue portraits: same silhouettes, bust-sized, inside the dialogue panel.
export function drawPortrait(ctx, who, x, y, t = 0) {
  glow(ctx, x, y, 58, 'rgba(255,190,110,0.7)', 0.35);
  ctx.save();
  ctx.translate(x, y + 52);
  ctx.scale(0.46, 0.46);
  if (who === 'Mira') drawMira(ctx, 0, 0, 1, 0, false, t);
  else if (who === 'Ranu') drawRanu(ctx, 0, 0, t);
  else if (who === 'Nara') drawNara(ctx, 0, 0, t);
  ctx.restore();
  if (who !== 'Mira' && who !== 'Ranu' && who !== 'Nara') {
    ctx.fillStyle = '#c9a35c';
    ctx.font = '700 34px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('?', x, y + 12);
    ctx.textAlign = 'left';
  }
}
