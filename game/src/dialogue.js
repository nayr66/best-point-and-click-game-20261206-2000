// dialogue.js — the conversation panel: portrait, name, line, and choices Mira can pick.
// Click (or SPACE) to advance; choices answer to clicks and the 1 / 2 keys.

import { drawPortrait } from './characters.js';
import { panel, wrapText } from './paint.js';

export function makeDialogue() {
  return { lines: [], index: 0, onDone: null, choiceRects: [] };
}

export function startDialogue(dialogue, lines, onDone = null) {
  dialogue.lines = lines.slice();
  dialogue.index = 0;
  dialogue.onDone = onDone;
  dialogue.choiceRects = [];
}

export function dialogueActive(dialogue) {
  return dialogue.lines.length > 0 && dialogue.index < dialogue.lines.length;
}

export function currentLine(dialogue) {
  return dialogueActive(dialogue) ? dialogue.lines[dialogue.index] : null;
}

// Advance one line. Returns true when the conversation has finished.
export function advanceDialogue(dialogue) {
  const line = currentLine(dialogue);
  if (!line) return true;
  if (line.choices) return false; // a choice must be picked, not clicked past
  dialogue.index += 1;
  if (!dialogueActive(dialogue)) {
    const done = dialogue.onDone;
    dialogue.lines = [];
    dialogue.onDone = null;
    if (done) done();
    return true;
  }
  return false;
}

export function pickChoice(dialogue, choiceIndex) {
  const line = currentLine(dialogue);
  if (!line || !line.choices || !line.choices[choiceIndex]) return false;
  const reply = line.choices[choiceIndex].reply || [];
  dialogue.lines.splice(dialogue.index, 1, ...reply);
  return true;
}

export function drawDialogue(ctx, dialogue, t, mouse) {
  const line = currentLine(dialogue);
  dialogue.choiceRects = [];
  if (!line) return;
  const x = 54, y = 72, w = 1172, h = 124;
  panel(ctx, x, y, w, h);
  // portrait in a round frame
  ctx.save();
  ctx.beginPath();
  ctx.arc(x + 76, y + 62, 50, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = '#2c2144';
  ctx.fillRect(x + 22, y + 8, 108, 108);
  drawPortrait(ctx, line.who, x + 76, y + 62, t);
  ctx.restore();
  ctx.strokeStyle = '#c9a35c';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(x + 76, y + 62, 50, 0, Math.PI * 2);
  ctx.stroke();
  // speaker name on a brass plate
  ctx.fillStyle = '#c9a35c';
  ctx.font = '700 22px Georgia, serif';
  ctx.fillText(line.who.toUpperCase(), x + 152, y + 38);
  ctx.fillStyle = 'rgba(201,163,92,0.5)';
  ctx.fillRect(x + 152, y + 48, 120, 2);
  if (line.choices) {
    ctx.fillStyle = '#f2e8d5';
    ctx.font = 'italic 23px Georgia, serif';
    ctx.fillText('Mira says…', x + 152, y + 76);
    line.choices.forEach((choice, i) => {
      const cx = x + 152 + i * 452, cy = y + 82, cw = 436, ch = 36;
      const hovered = mouse.x >= cx && mouse.x <= cx + cw && mouse.y >= cy && mouse.y <= cy + ch;
      panel(ctx, cx, cy, cw, ch, hovered ? 'rgba(90,58,40,0.95)' : 'rgba(44,32,64,0.92)',
        hovered ? '#ffd9a0' : '#c9a35c');
      ctx.fillStyle = '#ffe9c4';
      ctx.font = '600 20px Georgia, serif';
      ctx.fillText(`${i + 1}.  ${choice.text}`, cx + 16, cy + 25);
      dialogue.choiceRects.push({ x: cx, y: cy, w: cw, h: ch, index: i });
    });
    return;
  }
  ctx.fillStyle = '#f7efdd';
  ctx.font = '25px Georgia, serif';
  const wrapped = wrapText(ctx, line.text, w - 220);
  wrapped.slice(0, 2).forEach((text, i) => ctx.fillText(text, x + 152, y + 80 + i * 31));
  // advance chevron, gently bobbing
  const bob = Math.sin(t * 4) * 3;
  ctx.fillStyle = '#ffd9a0';
  ctx.beginPath();
  ctx.moveTo(x + w - 44, y + h - 30 + bob);
  ctx.lineTo(x + w - 26, y + h - 30 + bob);
  ctx.lineTo(x + w - 35, y + h - 16 + bob);
  ctx.closePath();
  ctx.fill();
  ctx.font = 'italic 16px Georgia, serif';
  ctx.fillStyle = 'rgba(242,232,213,0.65)';
  ctx.fillText('click to continue', x + w - 176, y + h - 18);
}
