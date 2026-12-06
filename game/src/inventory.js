// inventory.js — the strip along the bottom: what Mira carries, drawn as painted objects.
// Click an object to hold it, then click a place to use them together. Click again to look.

import { ITEMS, STRIP_Y, VERB_HINTS, W } from './config.js';
import { glow, panel, roundRect, woodWall } from './paint.js';

export const SLOT = 104;
export const SLOT_X = 372;
export const SLOT_Y = STRIP_Y + 12;

export function slotRect(index) {
  return { x: SLOT_X + index * (SLOT + 14), y: SLOT_Y, w: SLOT, h: 100 };
}

export function itemAtPoint(state, px, py) {
  for (let i = 0; i < state.inventory.length; i++) {
    const r = slotRect(i);
    if (px >= r.x && px <= r.x + r.w && py >= r.y && py <= r.y + r.h) return state.inventory[i];
  }
  return null;
}

function drawToken(ctx, x, y) {
  glow(ctx, x, y, 42, 'rgba(255,205,120,0.8)', 0.4);
  ctx.fillStyle = '#c9862e';
  ctx.beginPath(); ctx.arc(x, y, 27, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e8b45a';
  ctx.beginPath(); ctx.arc(x, y, 22, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#8a5e1c';
  ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.arc(x, y, 22, 0, Math.PI * 2); ctx.stroke();
  // stamped bell
  ctx.fillStyle = '#8a5e1c';
  ctx.beginPath();
  ctx.moveTo(x - 9, y + 8);
  ctx.quadraticCurveTo(x - 7, y - 10, x, y - 13);
  ctx.quadraticCurveTo(x + 7, y - 10, x + 9, y + 8);
  ctx.closePath(); ctx.fill();
  ctx.fillRect(x - 11, y + 8, 22, 3.4);
  ctx.beginPath(); ctx.arc(x, y + 15, 3.2, 0, Math.PI * 2); ctx.fill();
}

function drawWatch(ctx, x, y) {
  ctx.strokeStyle = '#c9a35c';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(x, y - 30, 8, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = '#8a6a34';
  ctx.beginPath(); ctx.arc(x, y + 2, 27, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#f4ead0';
  ctx.beginPath(); ctx.arc(x, y + 2, 22, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#4a3a2a';
  ctx.lineWidth = 2;
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(x + Math.cos(a) * 17, y + 2 + Math.sin(a) * 17);
    ctx.lineTo(x + Math.cos(a) * 20, y + 2 + Math.sin(a) * 20);
    ctx.stroke();
  }
  ctx.lineWidth = 3.4;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x, y + 2); ctx.lineTo(x + 4, y - 9); ctx.stroke();   // hour near six
  ctx.beginPath(); ctx.moveTo(x, y + 2); ctx.lineTo(x + 13, y + 6); ctx.stroke();  // minutes
  ctx.strokeStyle = '#b03a3a';
  ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.moveTo(x, y + 2); ctx.lineTo(x - 14, y - 8); ctx.stroke();
}

function drawKey(ctx, x, y) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(-0.5);
  ctx.strokeStyle = '#9aa2ae';
  ctx.lineWidth = 8;
  ctx.beginPath(); ctx.arc(-20, 0, 15, 0, Math.PI * 2); ctx.stroke();
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-6, 0); ctx.lineTo(34, 0); ctx.stroke();
  ctx.lineWidth = 7;
  ctx.beginPath(); ctx.moveTo(24, 0); ctx.lineTo(24, 15); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(34, 0); ctx.lineTo(34, 19); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,240,210,0.65)';
  ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.moveTo(-4, -3); ctx.lineTo(32, -3); ctx.stroke();
  ctx.restore();
}

function drawRope(ctx, x, y) {
  ctx.strokeStyle = '#b08d55';
  ctx.lineWidth = 8;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.ellipse(x, y - 12 + i * 14, 30 - i * 4, 13, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.strokeStyle = '#8a6a3e';
  ctx.lineWidth = 4.4;
  ctx.beginPath();
  ctx.moveTo(x + 24, y + 14);
  ctx.quadraticCurveTo(x + 38, y + 28, x + 30, y + 40);
  ctx.stroke();
}

function drawOil(ctx, x, y) {
  glow(ctx, x, y, 40, 'rgba(255,205,120,0.8)', 0.35);
  ctx.fillStyle = '#c9862e';
  ctx.beginPath();
  ctx.moveTo(x - 17, y + 30); ctx.lineTo(x - 17, y - 2);
  ctx.quadraticCurveTo(x - 17, y - 16, x - 7, y - 22);
  ctx.lineTo(x - 7, y - 34); ctx.lineTo(x + 7, y - 34); ctx.lineTo(x + 7, y - 22);
  ctx.quadraticCurveTo(x + 17, y - 16, x + 17, y - 2);
  ctx.lineTo(x + 17, y + 30); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#ffe2a8';
  ctx.fillRect(x - 11, y - 10, 7, 36);
  ctx.fillStyle = '#5e3f12';
  ctx.fillRect(x - 8, y - 42, 16, 9);
  ctx.fillStyle = '#f2e2c4';
  ctx.font = '700 14px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('OIL', x, y + 16);
  ctx.textAlign = 'left';
}

const ICONS = { token: drawToken, watch: drawWatch, key: drawKey, rope: drawRope, oil: drawOil };

export function drawInventoryStrip(ctx, state, t, hoverItem) {
  woodWall(ctx, 0, STRIP_Y, W, 124, '#33241c', '#1d130c', 149, 40);
  ctx.fillStyle = '#c9a35c';
  ctx.fillRect(0, STRIP_Y, W, 3);
  // satchel label and controls reminder, left
  ctx.fillStyle = '#ffd9a0';
  ctx.font = '700 21px Georgia, serif';
  ctx.fillText('MIRA\u2019S SATCHEL', 26, STRIP_Y + 38);
  ctx.fillStyle = 'rgba(242,232,213,0.78)';
  ctx.font = '16px Georgia, serif';
  VERB_HINTS.forEach((hint, i) => ctx.fillText(hint, 26, STRIP_Y + 66 + i * 21));
  // item slots
  state.inventory.forEach((item, i) => {
    const r = slotRect(i);
    const held = state.selectedItem === item;
    const hovered = hoverItem === item;
    panel(ctx, r.x, r.y, r.w, r.h,
      held ? 'rgba(96,62,34,0.96)' : hovered ? 'rgba(58,44,74,0.94)' : 'rgba(30,22,48,0.92)',
      held ? '#ffd9a0' : '#8a6f42');
    ICONS[item](ctx, r.x + r.w / 2, r.y + 42);
    ctx.fillStyle = held ? '#ffe9c4' : '#e8dcc2';
    ctx.font = '600 16px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(ITEMS[item].name, r.x + r.w / 2, r.y + 90);
    ctx.textAlign = 'left';
    if (held) {
      ctx.fillStyle = '#ffd9a0';
      ctx.font = 'italic 14px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('in hand — click a place', r.x + r.w / 2, r.y - 6);
      ctx.textAlign = 'left';
    }
  });
  // empty slots, faint, so the strip reads as a satchel with room
  for (let i = state.inventory.length; i < 5; i++) {
    const r = slotRect(i);
    roundRect(ctx, r.x, r.y, r.w, r.h, 12);
    ctx.strokeStyle = 'rgba(201,163,92,0.22)';
    ctx.lineWidth = 2;
    ctx.stroke();
  }
}
