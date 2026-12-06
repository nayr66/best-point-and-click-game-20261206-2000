// art-bell.js — Chapter Three: the bell chamber above the fog.
// The great bell, its seized winch, and the rope that must be made whole again.

import { brush, fogBands, glow, lantern, seeded, stoneWall, texture, vGradient } from './paint.js';

function archedWindow(ctx, t, state) {
  // tall arch onto dusk, fog and the harbour far below
  const x = 470, y = 64, w = 340, h = 400;
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x, y + h);
  ctx.lineTo(x, y + 120);
  ctx.quadraticCurveTo(x + w / 2, y - 46, x + w, y + 120);
  ctx.lineTo(x + w, y + h);
  ctx.closePath();
  ctx.clip();
  vGradient(ctx, x, y - 40, w, h + 60, state.flags.bellRung
    ? [[0, '#8fb6d8'], [0.55, '#f2c9a4'], [1, '#ffe9c4']]
    : [[0, '#2c2450'], [0.5, '#7a3c54'], [0.82, '#e88a4e'], [1, '#f7b267']]);
  glow(ctx, x + 120, y + 320, 170, 'rgba(255,170,95,0.9)', 0.7);
  ctx.fillStyle = state.flags.bellRung ? '#fff0c8' : '#ffb37a';
  ctx.beginPath(); ctx.arc(x + 120, y + 320, 34, 0, Math.PI * 2); ctx.fill();
  // rooftops and masts below, small with height
  ctx.fillStyle = 'rgba(30,24,48,0.9)';
  const rnd = seeded(113);
  for (let i = 0; i < 9; i++) {
    const rx = x + 12 + i * 38, rh = 26 + rnd() * 34;
    ctx.fillRect(rx, y + h - rh, 34, rh);
    ctx.beginPath();
    ctx.moveTo(rx - 3, y + h - rh);
    ctx.lineTo(rx + 17, y + h - rh - 16);
    ctx.lineTo(rx + 37, y + h - rh);
    ctx.fill();
    if (rnd() > 0.4) {
      ctx.fillStyle = '#ffca7a';
      ctx.fillRect(rx + 8 + rnd() * 14, y + h - rh + 10, 5, 7);
      ctx.fillStyle = 'rgba(30,24,48,0.9)';
    }
  }
  fogBands(ctx, t, state.flags.bellRung ? 0.2 : 0.85);
  ctx.restore();
  // stone tracery
  ctx.strokeStyle = '#241f38';
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.moveTo(x, y + h);
  ctx.lineTo(x, y + 120);
  ctx.quadraticCurveTo(x + w / 2, y - 46, x + w, y + 120);
  ctx.lineTo(x + w, y + h);
  ctx.stroke();
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(x + w / 2, y + 26); ctx.lineTo(x + w / 2, y + h);
  ctx.moveTo(x + 6, y + 238); ctx.lineTo(x + w - 6, y + 238);
  ctx.stroke();
}

function greatBell(ctx, t, state) {
  const swing = state.flags.bellRung ? Math.sin(t * 2.6) * 0.10 : Math.sin(t * 0.7) * 0.008;
  ctx.save();
  ctx.translate(640, 118);
  ctx.rotate(swing);
  // headstock beam and iron straps
  ctx.fillStyle = '#3a2818';
  ctx.fillRect(-190, -34, 380, 34);
  ctx.fillStyle = '#241a10';
  for (const sx of [-150, -52, 52, 150]) ctx.fillRect(sx - 7, -34, 14, 34);
  ctx.fillStyle = '#1d1d26';
  ctx.fillRect(-16, 0, 32, 40);
  // the bell itself: bronze, verdigris at the shoulder, bright at the lip
  const g = ctx.createLinearGradient(-150, 0, 150, 0);
  g.addColorStop(0, '#5e4a22');
  g.addColorStop(0.32, '#c9a35c');
  g.addColorStop(0.52, '#e8c87a');
  g.addColorStop(0.78, '#9a7a3c');
  g.addColorStop(1, '#4c3a1a');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(-34, 36);
  ctx.quadraticCurveTo(-96, 66, -108, 150);
  ctx.quadraticCurveTo(-116, 216, -152, 262);
  ctx.lineTo(152, 262);
  ctx.quadraticCurveTo(116, 216, 108, 150);
  ctx.quadraticCurveTo(96, 66, 34, 36);
  ctx.quadraticCurveTo(0, 24, -34, 36);
  ctx.fill();
  // cast bands and an inscription ring
  ctx.strokeStyle = 'rgba(70,52,20,0.75)';
  ctx.lineWidth = 5;
  for (const [by, bw] of [[120, 104], [196, 122], [248, 146]]) {
    ctx.beginPath();
    ctx.moveTo(-bw, by);
    ctx.quadraticCurveTo(0, by + 14, bw, by);
    ctx.stroke();
  }
  ctx.fillStyle = 'rgba(60,44,16,0.9)';
  ctx.font = '700 19px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('· I CALL THE BOATS HOME ·', 0, 168);
  ctx.textAlign = 'left';
  texture(ctx, -140, 50, 280, 200, 127, ['#57b8ac', '#3f8a80', '#e8c87a'], 46, 30);
  brush(ctx, -58, 60, 170, Math.PI / 2.2, 9, '#fff0c8', 0.4);
  // clapper
  ctx.strokeStyle = '#2a2018';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, 210);
  ctx.lineTo(Math.sin(t * 2.6) * (state.flags.bellRung ? 34 : 3), 282);
  ctx.stroke();
  ctx.fillStyle = '#33261a';
  ctx.beginPath();
  ctx.arc(Math.sin(t * 2.6) * (state.flags.bellRung ? 34 : 3), 288, 15, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  // sound rings once she rings true
  if (state.flags.bellRung) {
    for (let i = 0; i < 3; i++) {
      const r = 190 + ((t * 90 + i * 70) % 210);
      ctx.strokeStyle = `rgba(255,217,160,${0.4 - (r - 190) / 560})`;
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(640, 300, r, 0, Math.PI * 2); ctx.stroke();
    }
  }
}

function winchAndRope(ctx, t, state) {
  const f = state.flags;
  // rope: a frayed stub, or the new rope made fast from bell to winch
  ctx.lineCap = 'round';
  if (f.ropeAttached) {
    ctx.strokeStyle = '#b08d55';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(724, 330);
    ctx.quadraticCurveTo(880, 420, 1006, 428);
    ctx.stroke();
    ctx.strokeStyle = '#8a6a3e';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(724, 336);
    ctx.quadraticCurveTo(880, 426, 1006, 434);
    ctx.stroke();
    glow(ctx, 1010, 430, 52, 'rgba(255,205,120,0.85)', 0.4);
  } else {
    ctx.strokeStyle = '#8a6a3e';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(724, 330);
    ctx.quadraticCurveTo(770, 392, 758, 438);
    ctx.stroke();
    ctx.lineWidth = 3;
    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.moveTo(758, 438);
      ctx.lineTo(742 + i * 9, 462 + (i % 2) * 8);
      ctx.stroke();
    }
  }
  // the winch: iron wheel, wooden frame, rust until oiled
  ctx.fillStyle = '#3a2818';
  ctx.fillRect(962, 470, 20, 96);
  ctx.fillRect(1076, 470, 20, 96);
  ctx.fillRect(948, 556, 162, 14);
  const cx = 1029, cy = 438;
  ctx.strokeStyle = f.winchOiled ? '#6a707c' : '#7a4a34';
  ctx.lineWidth = 13;
  ctx.beginPath(); ctx.arc(cx, cy, 66, 0, Math.PI * 2); ctx.stroke();
  ctx.lineWidth = 9;
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + (f.bellRung ? t * 0.9 : 0.4);
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(a) * 62, cy + Math.sin(a) * 62);
    ctx.stroke();
  }
  ctx.fillStyle = f.winchOiled ? '#9aa2ae' : '#8a5a3c';
  ctx.beginPath(); ctx.arc(cx, cy, 17, 0, Math.PI * 2); ctx.fill();
  if (f.winchOiled) {
    brush(ctx, cx - 44, cy - 52, 62, 0.7, 5, '#ffe9b8', 0.65);
    glow(ctx, cx, cy, 84, 'rgba(255,217,160,0.8)', 0.28);
  } else {
    texture(ctx, cx - 70, cy - 70, 140, 140, 131, ['#9a5a34', '#6e3c22'], 34, 22);
  }
  // crank handle
  ctx.strokeStyle = '#2e2018';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(cx + 58, cy + 30);
  ctx.lineTo(cx + 92, cy + 30);
  ctx.lineTo(cx + 92, cy + 58);
  ctx.stroke();
}

export function drawBellChamber(ctx, t, state) {
  stoneWall(ctx, 0, 0, 1280, 596, 137);
  archedWindow(ctx, t, state);
  // floorboards over stone, worn pale where ringers stand
  ctx.fillStyle = '#4c3826';
  ctx.fillRect(0, 520, 1280, 76);
  texture(ctx, 0, 520, 1280, 76, 139, ['#3a2818', '#5e4630', '#7a5c3c'], 90, 70);
  ctx.fillStyle = 'rgba(242,226,196,0.13)';
  ctx.beginPath(); ctx.ellipse(640, 562, 240, 26, 0, 0, Math.PI * 2); ctx.fill();
  greatBell(ctx, t, state);
  winchAndRope(ctx, t, state);
  // pigeons on the beam, scandalised by visitors
  for (const [px, py, flip] of [[318, 96, 1], [368, 100, -1], [922, 94, -1]]) {
    ctx.save();
    ctx.translate(px, py + Math.sin(t * 3 + px) * 1.6);
    ctx.scale(flip, 1);
    ctx.fillStyle = '#7a8296';
    ctx.beginPath(); ctx.ellipse(0, 0, 19, 12, -0.25, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(16, -10, 8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#4c5a72';
    ctx.beginPath();
    ctx.moveTo(-16, -2); ctx.lineTo(-34, 6); ctx.lineTo(-14, 8);
    ctx.fill();
    ctx.fillStyle = '#e8a34a';
    ctx.beginPath();
    ctx.moveTo(23, -10); ctx.lineTo(31, -7); ctx.lineTo(23, -5);
    ctx.fill();
    ctx.restore();
  }
  // a ringer's bench, a mug, chalk tallies of crossings called home
  ctx.fillStyle = '#3a2818';
  ctx.fillRect(120, 500, 210, 16);
  ctx.fillRect(136, 516, 15, 50);
  ctx.fillRect(300, 516, 15, 50);
  ctx.fillStyle = '#1f6f6a';
  ctx.fillRect(268, 474, 24, 27);
  ctx.fillStyle = 'rgba(242,238,228,0.8)';
  ctx.font = '700 17px Georgia, serif';
  ctx.fillText('CROSSINGS CALLED HOME', 108, 330);
  ctx.strokeStyle = 'rgba(242,238,228,0.75)';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  for (let g = 0; g < 6; g++) {
    const gx = 116 + g * 44;
    for (let i = 0; i < 4; i++) {
      ctx.beginPath(); ctx.moveTo(gx + i * 8, 348); ctx.lineTo(gx + i * 8, 378); ctx.stroke();
    }
    ctx.beginPath(); ctx.moveTo(gx - 4, 376); ctx.lineTo(gx + 30, 350); ctx.stroke();
  }
  lantern(ctx, 180, 250, t, 1.1);
  lantern(ctx, 1130, 262, t, 1.0);
  // stairs down, left edge
  ctx.fillStyle = '#241f38';
  ctx.beginPath();
  ctx.moveTo(0, 596); ctx.lineTo(0, 420); ctx.lineTo(74, 420);
  ctx.quadraticCurveTo(74, 384, 38, 384);
  ctx.lineTo(0, 384);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#c9a35c';
  ctx.font = '700 15px Georgia, serif';
  ctx.fillText('DOWN', 12, 452);
}
