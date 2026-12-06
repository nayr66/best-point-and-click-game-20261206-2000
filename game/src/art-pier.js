// art-pier.js — Chapter One: the fogged pier at dusk (and, at dawn, the crossing).
// Painted in layers: sky, far shore, lighthouse, water, ferry, boathouse, deck.

import { brush, deckPlanks, fogBands, glow, lantern, seeded, silhouette, texture, vGradient, water, woodWall } from './paint.js';
import { drawRanu } from './characters.js';

function skyAndShore(ctx, t, dawn) {
  vGradient(ctx, 0, 0, 1280, 430, dawn
    ? [[0, '#7fa8c9'], [0.45, '#e8b48a'], [0.78, '#ffd9a0'], [1, '#ffe9c4']]
    : [[0, '#1d1a3e'], [0.42, '#4a2c55'], [0.72, '#a04a4e'], [0.92, '#e88a4e'], [1, '#f7b267']]);
  // low sun, half drowned in fog
  const sunX = dawn ? 330 : 292, sunY = dawn ? 330 : 350;
  glow(ctx, sunX, sunY, dawn ? 300 : 240, dawn ? 'rgba(255,220,160,0.95)' : 'rgba(255,150,80,0.9)', 0.75);
  ctx.fillStyle = dawn ? '#fff0c8' : '#ffb37a';
  ctx.beginPath(); ctx.arc(sunX, sunY, dawn ? 44 : 38, 0, Math.PI * 2); ctx.fill();
  // cloud bands, lit from beneath
  const rnd = seeded(41);
  for (let i = 0; i < 26; i++) {
    const cy = 36 + rnd() * 250, cx = rnd() * 1280;
    const len = 90 + rnd() * 260;
    brush(ctx, cx, cy, len, 0, 5 + rnd() * 8, dawn ? '#eec39e' : '#3a2850', dawn ? 0.22 : 0.35);
    brush(ctx, cx + 8, cy + 7, len * 0.8, 0, 3.4, dawn ? '#ffe2b8' : '#c96a5e', dawn ? 0.18 : 0.30);
  }
  if (!dawn) {
    ctx.fillStyle = 'rgba(255,244,214,0.85)';
    for (let i = 0; i < 60; i++) {
      const sx = rnd() * 1280, sy = rnd() * 190;
      ctx.globalAlpha = 0.25 + rnd() * 0.6;
      ctx.fillRect(sx, sy, 2, 2);
    }
    ctx.globalAlpha = 1;
  }
  // far shore hills and the lighthouse, beam sweeping the fog
  silhouette(ctx, [[0, 398], [180, 330], [360, 386], [560, 322], [760, 388], [980, 338], [1280, 392], [1280, 430], [0, 430]],
    dawn ? '#5a6a8a' : '#2c2344');
  const lx = 824, ly = 398;
  ctx.fillStyle = dawn ? '#e8e0d0' : '#8a7a72';
  ctx.beginPath();
  ctx.moveTo(lx - 13, ly); ctx.lineTo(lx - 8, ly - 96); ctx.lineTo(lx + 8, ly - 96); ctx.lineTo(lx + 13, ly);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = dawn ? '#b04a4a' : '#6e3444';
  ctx.fillRect(lx - 11, ly - 66, 22, 15);
  ctx.fillRect(lx - 9, ly - 34, 19, 13);
  ctx.fillStyle = '#2a2038';
  ctx.fillRect(lx - 10, ly - 112, 20, 17);
  ctx.beginPath(); ctx.moveTo(lx - 14, ly - 112); ctx.lineTo(lx, ly - 128); ctx.lineTo(lx + 14, ly - 112); ctx.fill();
  if (!dawn) {
    const sweep = Math.sin(t * 0.35) * 0.5;
    ctx.save();
    ctx.globalAlpha = 0.20;
    ctx.fillStyle = '#ffe9b8';
    ctx.beginPath();
    ctx.moveTo(lx, ly - 104);
    ctx.lineTo(lx - 430, ly - 150 + sweep * 190);
    ctx.lineTo(lx - 430, ly - 40 + sweep * 190);
    ctx.closePath(); ctx.fill();
    ctx.restore();
    lantern(ctx, lx, ly - 104, t, 0.8);
  }
  // gulls, far off and unbothered
  ctx.strokeStyle = dawn ? 'rgba(60,60,90,0.8)' : 'rgba(20,16,36,0.85)';
  ctx.lineWidth = 2.6;
  ctx.lineCap = 'round';
  for (let i = 0; i < 6; i++) {
    const gx = ((i * 230 + t * (14 + i * 3)) % 1400) - 60;
    const gy = 120 + i * 26 + Math.sin(t * 1.4 + i * 2) * 7;
    const flap = Math.sin(t * 6 + i * 1.8) * 6;
    ctx.beginPath();
    ctx.moveTo(gx - 13, gy + flap);
    ctx.quadraticCurveTo(gx, gy - 6, gx, gy);
    ctx.quadraticCurveTo(gx, gy - 6, gx + 13, gy + flap);
    ctx.stroke();
  }
}

function ferryBoat(ctx, t, dawn, departed) {
  const bob = Math.sin(t * 1.15) * 4;
  const x = departed ? 470 : 300, y = 432 + bob;
  ctx.save();
  ctx.translate(x, y);
  // hull, teal over tar-black, with a painted bell on the bow
  ctx.fillStyle = '#17303a';
  ctx.beginPath();
  ctx.moveTo(-30, 6); ctx.lineTo(300, 6);
  ctx.quadraticCurveTo(282, 58, 210, 70);
  ctx.lineTo(40, 70);
  ctx.quadraticCurveTo(-14, 54, -30, 6);
  ctx.fill();
  ctx.fillStyle = '#1f6f6a';
  ctx.fillRect(-30, 6, 330, 17);
  brush(ctx, -16, 30, 290, 0, 4, '#57b8ac', 0.5);
  ctx.fillStyle = '#e8c87a';
  ctx.beginPath(); ctx.arc(262, 40, 11, Math.PI, Math.PI * 2); ctx.fill();
  ctx.fillRect(250, 40, 24, 5);
  ctx.beginPath(); ctx.arc(262, 50, 3.6, 0, Math.PI * 2); ctx.fill();
  // cabin with a lit window and the ferry name
  ctx.fillStyle = '#4a3049';
  ctx.fillRect(52, -86, 150, 92);
  ctx.fillStyle = '#33203a';
  ctx.beginPath();
  ctx.moveTo(40, -86); ctx.lineTo(127, -118); ctx.lineTo(214, -86); ctx.closePath(); ctx.fill();
  ctx.fillStyle = dawn ? '#cfe4ee' : '#ffca7a';
  ctx.fillRect(74, -66, 42, 40);
  ctx.fillRect(136, -66, 42, 40);
  ctx.strokeStyle = '#2a1a2e';
  ctx.lineWidth = 4;
  ctx.strokeRect(74, -66, 42, 40);
  ctx.strokeRect(136, -66, 42, 40);
  ctx.fillStyle = '#f2e2c4';
  ctx.font = '700 21px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('S E R A N G', 127, -14);
  ctx.textAlign = 'left';
  // mast, furled sail, lantern at the stern
  ctx.fillStyle = '#3a281c';
  ctx.fillRect(226, -150, 7, 156);
  ctx.fillStyle = '#e6d7bc';
  ctx.beginPath();
  ctx.moveTo(233, -146);
  ctx.quadraticCurveTo(272, -96, 238, -30);
  ctx.lineTo(233, -30);
  ctx.closePath(); ctx.fill();
  brush(ctx, 240, -120, 60, Math.PI / 2.3, 4, '#b8a888', 0.6);
  lantern(ctx, -6, -34, t, 1.05);
  // wake when she is finally crossing
  if (departed) {
    for (let i = 0; i < 12; i++) {
      brush(ctx, -60 - i * 26, 62 + Math.sin(t * 3 + i) * 4, 44, 0, 3.4, '#ffe9c4', 0.35 - i * 0.02);
    }
  }
  ctx.restore();
}

function noticeBoard(ctx, t) {
  ctx.fillStyle = '#3a281c';
  ctx.fillRect(96, 372, 12, 194);
  ctx.fillRect(196, 372, 12, 194);
  woodWall(ctx, 62, 286, 180, 128, '#5e4028', '#3a2818', 12, 26);
  ctx.fillStyle = '#33203a';
  ctx.beginPath();
  ctx.moveTo(50, 288); ctx.lineTo(152, 252); ctx.lineTo(254, 288); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#f2e2c4';
  ctx.font = '700 19px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('HARBOUR NOTICES', 152, 314);
  ctx.textAlign = 'left';
  const notes = [
    [78, 328, 62, 44, '#efe3c2', -0.04],
    [150, 326, 74, 52, '#e8d9ae', 0.03],
    [96, 378, 84, 30, '#f4ead0', 0.02],
  ];
  for (const [nx, ny, nw, nh, colour, tilt] of notes) {
    ctx.save();
    ctx.translate(nx + nw / 2, ny + nh / 2);
    ctx.rotate(tilt);
    ctx.fillStyle = colour;
    ctx.fillRect(-nw / 2, -nh / 2, nw, nh);
    ctx.fillStyle = 'rgba(70,50,40,0.75)';
    for (let i = 0; i < 3; i++) ctx.fillRect(-nw / 2 + 7, -nh / 2 + 8 + i * 11, nw - 14 - i * 9, 3);
    ctx.fillStyle = '#b04a4a';
    ctx.beginPath(); ctx.arc(0, -nh / 2 + 4, 3.4, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  lantern(ctx, 152, 268, t, 0.85);
}

function boathouse(ctx, t, dawn) {
  // bell tower rising behind, its door at the far right
  ctx.fillStyle = dawn ? '#6a6486' : '#38324f';
  ctx.fillRect(1146, 96, 104, 470);
  texture(ctx, 1146, 96, 104, 470, 23, ['#2c2942', '#4c4668'], 60, 34);
  ctx.fillStyle = '#241f38';
  ctx.beginPath();
  ctx.moveTo(1132, 100); ctx.lineTo(1198, 34); ctx.lineTo(1264, 100); ctx.closePath(); ctx.fill();
  // arched belfry window with the silent bell inside
  ctx.fillStyle = '#17132a';
  ctx.beginPath();
  ctx.moveTo(1172, 216); ctx.lineTo(1172, 150);
  ctx.quadraticCurveTo(1198, 122, 1224, 150);
  ctx.lineTo(1224, 216); ctx.closePath(); ctx.fill();
  ctx.fillStyle = dawn ? '#c9a35c' : '#7a6438';
  ctx.beginPath();
  ctx.moveTo(1182, 196);
  ctx.quadraticCurveTo(1186, 158, 1198, 152);
  ctx.quadraticCurveTo(1210, 158, 1214, 196);
  ctx.lineTo(1218, 204); ctx.lineTo(1178, 204);
  ctx.closePath(); ctx.fill();
  // tower door
  ctx.fillStyle = '#2e2018';
  ctx.beginPath();
  ctx.moveTo(1166, 566); ctx.lineTo(1166, 466);
  ctx.quadraticCurveTo(1198, 438, 1230, 466);
  ctx.lineTo(1230, 566); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#17100c';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = '#c9a35c';
  ctx.beginPath(); ctx.arc(1218, 518, 5, 0, Math.PI * 2); ctx.fill();
  lantern(ctx, 1152, 448, t, 0.9);

  // the boathouse itself
  woodWall(ctx, 842, 300, 312, 266, dawn ? '#6e4a30' : '#54382a', '#33200f', 31, 32);
  ctx.fillStyle = '#2e2238';
  ctx.beginPath();
  ctx.moveTo(818, 304); ctx.lineTo(998, 208); ctx.lineTo(1178, 304); ctx.closePath(); ctx.fill();
  texture(ctx, 850, 230, 300, 66, 37, ['#241a2e', '#453354'], 40, 40);
  ctx.fillStyle = '#f2e2c4';
  ctx.font = '700 24px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('BOATHOUSE', 998, 348);
  ctx.textAlign = 'left';
  // round window, warm inside
  glow(ctx, 896, 404, 62, 'rgba(255,176,84,0.8)', dawn ? 0.18 : 0.5);
  ctx.fillStyle = dawn ? '#cfe4ee' : '#ffca7a';
  ctx.beginPath(); ctx.arc(896, 404, 27, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#2e2018';
  ctx.lineWidth = 6;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(896, 377); ctx.lineTo(896, 431);
  ctx.moveTo(869, 404); ctx.lineTo(923, 404);
  ctx.lineWidth = 4;
  ctx.stroke();
  // door with iron bands, and the mat in front of it
  ctx.fillStyle = '#3d2a1a';
  ctx.fillRect(952, 398, 92, 168);
  woodWall(ctx, 952, 398, 92, 168, '#4c3520', '#2a1a0c', 43, 30);
  ctx.fillStyle = '#1d1d26';
  ctx.fillRect(952, 428, 92, 10);
  ctx.fillRect(952, 512, 92, 10);
  ctx.fillStyle = '#c9a35c';
  ctx.beginPath(); ctx.arc(1028, 486, 6.5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#7a4a3a';
  ctx.beginPath();
  ctx.moveTo(940, 566); ctx.lineTo(1058, 566); ctx.lineTo(1074, 588); ctx.lineTo(926, 588);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(242,226,196,0.5)';
  ctx.lineWidth = 2;
  ctx.strokeRect(952, 570, 94, 12);
  lantern(ctx, 1078, 392, t, 1.0);
  // crates, barrels and a coiled rope on the deck
  woodWall(ctx, 762, 492, 74, 74, '#6e4a2c', '#422a14', 51, 24);
  woodWall(ctx, 778, 430, 58, 62, '#7a5432', '#4c3016', 53, 22);
  ctx.fillStyle = '#5e4028';
  ctx.beginPath(); ctx.ellipse(716, 522, 27, 44, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#2e2018';
  ctx.lineWidth = 4;
  for (const by of [492, 522, 552]) {
    ctx.beginPath(); ctx.ellipse(716, by, 27, 8, 0, 0, Math.PI); ctx.stroke();
  }
  ctx.strokeStyle = '#a8895a';
  ctx.lineWidth = 6;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath(); ctx.ellipse(660, 574 - i * 5, 34 - i * 6, 10 - i * 2, 0, 0, Math.PI * 2); ctx.stroke();
  }
}

export function drawPier(ctx, t, state, dawn = false) {
  skyAndShore(ctx, t, dawn);
  water(ctx, 404, 118, t, dawn ? '#3a6a8a' : '#232a4e', dawn ? '#8fb6c9' : '#4a3a5e', dawn ? 430 : 400);
  ferryBoat(ctx, t, dawn, dawn);
  if (!dawn) fogBands(ctx, t, state.flags.bellRung ? 0.25 : 1);
  // pier deck over the water
  deckPlanks(ctx, 500, 596, 61);
  ctx.fillStyle = 'rgba(20,12,24,0.35)';
  ctx.fillRect(0, 500, 1280, 5);
  // mooring posts with rope swags and string lights to the boathouse
  for (const px of [258, 648]) {
    ctx.fillStyle = '#33241a';
    ctx.fillRect(px, 452, 17, 118);
    ctx.fillStyle = '#453022';
    ctx.fillRect(px - 3, 446, 23, 12);
    lantern(ctx, px + 8, 428, t, 0.95);
  }
  ctx.strokeStyle = 'rgba(30,20,16,0.8)';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(266, 440);
  ctx.quadraticCurveTo(460, 500, 656, 440);
  ctx.stroke();
  for (let i = 1; i < 9; i++) {
    const u = i / 9;
    const bx = (1 - u) * (1 - u) * 266 + 2 * (1 - u) * u * 460 + u * u * 656;
    const by = (1 - u) * (1 - u) * 440 + 2 * (1 - u) * u * 500 + u * u * 440;
    glow(ctx, bx, by + 8, 20, 'rgba(255,190,110,0.9)', dawn ? 0.15 : 0.55);
    ctx.fillStyle = dawn ? '#e8d9ae' : '#ffd9a0';
    ctx.beginPath(); ctx.arc(bx, by + 8, 4.2, 0, Math.PI * 2); ctx.fill();
  }
  noticeBoard(ctx, t);
  boathouse(ctx, t, dawn);
  if (!dawn) drawRanu(ctx, 688, 566, t);
}
