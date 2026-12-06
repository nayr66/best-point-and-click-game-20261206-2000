// render.js — composing the frame: painted scene, Mira, hotspot glints, the verb
// label that follows the cursor, objective banner, dialogue, satchel, title and end.

import { GROUND_Y, H, SCENE_NAMES, SUBTITLE, TITLE, W } from './config.js';
import { drawPier } from './art-pier.js';
import { drawBoathouse } from './art-boathouse.js';
import { drawBellChamber } from './art-bell.js';
import { drawMira, drawRanu } from './characters.js';
import { drawDialogue } from './dialogue.js';
import { drawInventoryStrip } from './inventory.js';
import { hotspotsIn, labelFor, objectiveFor } from './story.js';
import { glow, panel, vignette } from './paint.js';

function drawScene(ctx, state, t) {
  if (state.scene === 'pier') drawPier(ctx, t, state, false);
  else if (state.scene === 'boathouse') drawBoathouse(ctx, t, state);
  else if (state.scene === 'bell') drawBellChamber(ctx, t, state);
  else if (state.scene === 'end') {
    drawPier(ctx, t, state, true);
    // Mira and Ranu aboard, small against the sunrise
    drawRanu(ctx, 706, 474, t);
    drawMira(ctx, 784, 474, 1, 0, false, t);
  }
}

// A soft sparkle on everything usable, so hotspots look usable before they are hovered.
function drawHotspotGlints(ctx, state, t) {
  if (state.scene === 'end') return;
  for (const h of hotspotsIn(state.scene, state)) {
    const [gx, gy] = h.glint;
    const pulse = 0.55 + Math.sin(t * 2.6 + gx * 0.05) * 0.3;
    glow(ctx, gx, gy, 26, 'rgba(255,217,160,0.9)', 0.35 * pulse);
    ctx.save();
    ctx.translate(gx, gy);
    ctx.rotate(t * 0.9 + gx);
    ctx.fillStyle = `rgba(255,233,196,${0.85 * pulse})`;
    const r = 8 + pulse * 3;
    ctx.beginPath();
    ctx.moveTo(0, -r); ctx.lineTo(r * 0.28, -r * 0.28); ctx.lineTo(r, 0);
    ctx.lineTo(r * 0.28, r * 0.28); ctx.lineTo(0, r); ctx.lineTo(-r * 0.28, r * 0.28);
    ctx.lineTo(-r, 0); ctx.lineTo(-r * 0.28, -r * 0.28);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
}

function drawObjective(ctx, state) {
  if (state.scene === 'end') return;
  const text = objectiveFor(state);
  ctx.font = '600 20px Georgia, serif';
  const w = ctx.measureText(text).width + 44;
  panel(ctx, 22, 18, w, 44, 'rgba(24,17,40,0.82)');
  ctx.fillStyle = '#ffe9c4';
  ctx.fillText(text, 44, 47);
  // chapter name, top right
  ctx.font = 'italic 19px Georgia, serif';
  const chapter = SCENE_NAMES[state.scene];
  const cw = ctx.measureText(chapter).width + 40;
  panel(ctx, W - cw - 22, 18, cw, 44, 'rgba(24,17,40,0.72)');
  ctx.fillStyle = 'rgba(242,232,213,0.92)';
  ctx.fillText(chapter, W - cw - 2, 47);
}

// The verb label rides with the cursor and names exactly what a click will do.
function drawCursor(ctx, state, mouse, hoverHotspot, hoverItem) {
  const { x, y } = mouse;
  let label = null;
  if (hoverHotspot) label = labelFor(hoverHotspot, state, state.selectedItem);
  else if (hoverItem) {
    label = state.selectedItem === hoverItem
      ? `Look at the ${hoverItem === 'oil' ? 'lamp oil' : hoverItem}`
      : `Hold the ${hoverItem === 'oil' ? 'lamp oil flask' : hoverItem}`;
  } else if (state.selectedItem) label = 'Walk here (put the object away first with a click on it)';
  if (label) {
    ctx.font = '600 20px Georgia, serif';
    const w = ctx.measureText(label).width + 34;
    const lx = Math.min(x + 22, W - w - 10);
    const ly = Math.max(12, y - 56);
    panel(ctx, lx, ly, w, 40, 'rgba(24,17,40,0.92)', '#ffd9a0');
    ctx.fillStyle = '#ffe9c4';
    ctx.fillText(label, lx + 17, ly + 27);
  }
  // brass ring cursor with a centre dot; it opens over anything usable
  const open = hoverHotspot || hoverItem;
  ctx.strokeStyle = open ? '#ffd9a0' : 'rgba(255,233,196,0.85)';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.arc(x, y, open ? 15 : 10, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = '#ffe9c4';
  ctx.beginPath();
  ctx.arc(x, y, 2.6, 0, Math.PI * 2);
  ctx.fill();
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    ctx.beginPath();
    ctx.moveTo(x + Math.cos(a) * (open ? 18 : 13), y + Math.sin(a) * (open ? 18 : 13));
    ctx.lineTo(x + Math.cos(a) * (open ? 24 : 18), y + Math.sin(a) * (open ? 24 : 18));
    ctx.stroke();
  }
}

function drawTitle(ctx, state, t) {
  ctx.fillStyle = 'rgba(14,10,28,0.45)';
  ctx.fillRect(0, 0, W, H);
  panel(ctx, 290, 128, 700, 300, 'rgba(24,17,40,0.90)');
  ctx.textAlign = 'center';
  ctx.fillStyle = '#c9a35c';
  ctx.font = '700 21px Georgia, serif';
  ctx.fillText('T A N J U N G   L A Y A R   P R E S E N T S', 640, 182);
  ctx.fillStyle = '#ffe9c4';
  ctx.font = '700 54px Georgia, serif';
  ctx.fillText('Mira and the', 640, 248);
  ctx.fillText('Drowned Bell', 640, 310);
  ctx.fillStyle = 'rgba(242,232,213,0.9)';
  ctx.font = 'italic 23px Georgia, serif';
  ctx.fillText(SUBTITLE, 640, 352);
  const pulse = 0.7 + Math.sin(t * 3) * 0.3;
  ctx.fillStyle = `rgba(255,217,160,${pulse})`;
  ctx.font = '700 25px Georgia, serif';
  ctx.fillText('Click anywhere to begin', 640, 402);
  ctx.textAlign = 'left';
}

function drawEndPanel(ctx, state, t) {
  panel(ctx, 56, 76, 592, 244, 'rgba(24,17,40,0.88)');
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffe9c4';
  ctx.font = '700 44px Georgia, serif';
  ctx.fillText('The Crossing', 352, 138);
  ctx.font = 'italic 22px Georgia, serif';
  ctx.fillStyle = 'rgba(242,232,213,0.94)';
  ctx.fillText('The bell rang, the fog lifted, and the Serang', 352, 178);
  ctx.fillText('carried Mira home across bright water.', 352, 206);
  const mins = Math.floor(state.elapsed / 60);
  const secs = Math.floor(state.elapsed % 60);
  ctx.font = '600 21px Georgia, serif';
  ctx.fillStyle = '#ffd9a0';
  ctx.fillText(`Time ${mins}:${String(secs).padStart(2, '0')}  ·  Places explored ${state.interactions}  ·  Hints ${state.hints}`, 352, 244);
  const rank = state.hints === 0 ? 'Keeper of the Bell — no hints needed'
    : state.hints <= 2 ? 'Friend of the Harbour'
    : 'Home Before Supper, eventually';
  ctx.font = 'italic 21px Georgia, serif';
  ctx.fillText(rank, 352, 274);
  ctx.fillStyle = `rgba(255,217,160,${0.7 + Math.sin(t * 3) * 0.3})`;
  ctx.font = '700 22px Georgia, serif';
  ctx.fillText('Click to play again', 352, 304);
  ctx.textAlign = 'left';
}

export function render(ctx, state, dialogue, mouse, hoverHotspot, hoverItem, t) {
  drawScene(ctx, state, t);
  if (state.scene !== 'end') {
    drawMira(ctx, state.mira.x, GROUND_Y, state.mira.facing, state.mira.walkPhase, state.mira.walking, t);
    drawHotspotGlints(ctx, state, t);
  }
  drawObjective(ctx, state);
  drawInventoryStrip(ctx, state, t, hoverItem);
  drawDialogue(ctx, dialogue, t, mouse);
  if (state.mode === 'title') drawTitle(ctx, state, t);
  if (state.scene === 'end') drawEndPanel(ctx, state, t);
  vignette(ctx);
  if (state.fade > 0) {
    ctx.fillStyle = `rgba(10,7,20,${state.fade})`;
    ctx.fillRect(0, 0, W, H);
  }
  if (state.mode !== 'title') drawCursor(ctx, state, mouse, hoverHotspot, hoverItem);
  else drawCursor(ctx, state, mouse, null, null);
}
