// main.js — boot, the loop, Mira's walking, and every puzzle answer.
// Click a glinting place and Mira walks there and uses it; hold an object from
// the satchel and click a place to use them together. The story does the rest.

import { ITEMS, SCENE_H, WALK_SPEED } from './config.js';
import { attachInput, walkDirection } from './input.js';
import { render } from './render.js';
import { advanceDialogue, dialogueActive, makeDialogue, pickChoice, startDialogue } from './dialogue.js';
import { itemAtPoint } from './inventory.js';
import { EXAMINE, hintFor, hotspotsIn, naraFirstTalk, naraRemembers, ranuFirstTalk, ranuRemembersProgress } from './story.js';
import { playBell, playClick, playGull, playPickup, playStep, playUnlock, startAudio, toggleMute } from './audio.js';
import { applyShot } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

function freshState() {
  return {
    mode: 'title',
    scene: 'pier',
    mira: { x: 452, targetX: null, facing: 1, walking: false, walkPhase: 0 },
    inventory: ['token', 'watch'],
    selectedItem: null,
    flags: {
      metRanu: false, readBoard: false, hasKey: false, doorUnlocked: false,
      metNara: false, naraPermission: false, hasRope: false, hasOil: false,
      readChart: false, winchOiled: false, ropeAttached: false, bellRung: false,
    },
    pendingAction: null,
    fade: 0,
    fadeTarget: null,
    elapsed: 0,
    interactions: 0,
    hints: 0,
    tabIndex: -1,
    mouseHint: null,
    frozenTime: null,
    stepTimer: 0,
    gullTimer: 9,
  };
}

let state = freshState();
const dialogue = makeDialogue();
const params = new URLSearchParams(location.search);
const isShot = applyShot(state, dialogue, params.get('shot'));

function say(lines, onDone = null) {
  startDialogue(dialogue, Array.isArray(lines) ? lines : [{ who: 'Mira', text: lines }], onDone);
}

function give(item) {
  if (!state.inventory.includes(item)) state.inventory.push(item);
  playPickup();
}

function changeScene(scene, miraX) {
  state.fadeTarget = { scene, miraX };
}

function hotspotAt(px, py) {
  const spots = hotspotsIn(state.scene, state);
  // smallest hotspot wins, so the mat beats the door behind it
  const hits = spots.filter((h) => px >= h.x && px <= h.x + h.w && py >= h.y && py <= h.y + h.h);
  hits.sort((a, b) => a.w * a.h - b.w * b.h);
  return hits[0] || null;
}

function walkTo(x, action = null) {
  state.mira.targetX = Math.max(84, Math.min(1210, x));
  state.pendingAction = action;
}

// --- Puzzle answers: every combination says something true to the story. ---

function useItemOn(item, hotspotId) {
  const f = state.flags;
  state.selectedItem = null;
  if (item === 'key' && hotspotId === 'boathouse-door') return unlockBoathouse();
  if (item === 'oil' && (hotspotId === 'winch' || hotspotId === 'bell')) {
    if (f.winchOiled) return say('The winch already turns sweetly. More oil would only make the deck a skating rink.');
    f.winchOiled = true;
    playUnlock();
    return say([
      { who: 'Mira', text: 'Oil into the axle, oil into the teeth of the wheel… there. It turns like it remembers how.' },
      { who: 'Mira', text: f.hasRope ? 'Now the new rope, made fast from bell to winch.' : 'Now I need the spare rope from the boathouse.' },
    ]);
  }
  if (item === 'rope' && (hotspotId === 'bell' || hotspotId === 'winch')) {
    if (f.ropeAttached) return say('The rope is already made fast. All that is left is the pull.');
    if (!f.winchOiled) {
      return say('I will not tear new hemp on a rusted winch. Nara\u2019s chart said it plainly: oil first.');
    }
    f.ropeAttached = true;
    playPickup();
    return say([
      { who: 'Mira', text: 'Over the wheel, down to the winch, three turns and a keeper\u2019s knot. The bell has her rope again.' },
      { who: 'Mira', text: 'One good pull, Mira. Ring her home.' },
    ]);
  }
  if (item === 'token' && hotspotId === 'ranu') {
    return say([
      { who: 'Ranu', text: 'Keep your token until there is a crossing to pay for. Mend the bell, and it buys you the first seat.' },
    ]);
  }
  if (item === 'token' && hotspotId === 'nara') {
    return say([{ who: 'Nara', text: 'Paid in advance, I see. Then take what the bell needs — rope by the chart, oil on the shelf.' }]);
  }
  if (item === 'watch' && hotspotId === 'ranu') {
    return say([{ who: 'Ranu', text: 'Aye, I know the hour. The fog does not care, and neither does the harbour law.' }]);
  }
  if (item === 'oil' && hotspotId === 'bell') {
    return say('Oil on bronze would only make her slippery and sad. The winch is what needs it.');
  }
  const itemName = ITEMS[item].name.toLowerCase();
  return say(`The ${itemName} has no work to do there. The story will tell me where it belongs.`);
}

function unlockBoathouse() {
  const f = state.flags;
  if (f.doorUnlocked) return changeScene('boathouse', 210);
  if (!f.hasKey) return say(EXAMINE['boathouse-door']);
  f.doorUnlocked = true;
  playUnlock();
  say('The key turns with a clunk like a harbour clearing its throat.', () => changeScene('boathouse', 210));
}

function ringTheBell() {
  const f = state.flags;
  if (!f.ropeAttached) {
    return say(f.hasRope
      ? 'The stub is too short to haul. The new rope must be made fast first — and the winch oiled before that.'
      : EXAMINE.bell);
  }
  f.bellRung = true;
  playBell();
  say([
    { who: 'Mira', text: 'One… two… THREE —' },
    { who: 'Mira', text: 'Oh, listen to her. Every boat in the fog just turned toward home.' },
  ], () => changeScene('pier', 452));
}

function takeStores(kind) {
  const f = state.flags;
  if (!f.naraPermission) {
    return say([
      { who: 'Nara', text: 'Hands where I can see them. Ask first — keepers keep count of everything.' },
    ]);
  }
  if (kind === 'rope') {
    f.hasRope = true;
    give('rope');
    say('The spare bell rope, tarred at the ends and heavier than it looks. Good hemp. Honest rope.');
  } else {
    f.hasOil = true;
    give('oil');
    say('Lamp oil, pale gold in the flask. Enough to sweeten one very rusty winch.');
  }
}

function activateHotspot(hotspot) {
  const f = state.flags;
  state.interactions += 1;
  const item = state.selectedItem;
  if (item) return useItemOn(item, hotspot.id);
  switch (hotspot.id) {
    case 'board':
      f.readBoard = true;
      return say(EXAMINE.board);
    case 'ferry':
      if (f.bellRung) {
        return say([
          { who: 'Ranu', text: 'Step aboard, bell-mender. First seat, as promised.' },
        ], () => changeScene('end', 640));
      }
      return say(EXAMINE.ferry);
    case 'ranu':
      if (!f.metRanu) {
        f.metRanu = true;
        return say(ranuFirstTalk(state));
      }
      return say(ranuRemembersProgress(state));
    case 'crates':
      return say(EXAMINE.crates);
    case 'mat':
      if (f.hasKey) return say(EXAMINE.mat);
      if (!f.readBoard) return say('A sailcloth mat before the boathouse door. Something small and hard might sleep under it — but whose? The notices may say.');
      f.hasKey = true;
      give('key');
      return say('Under the mat: a heavy iron key, cold as harbour water. I will put it back, Nara. I promise in writing, mentally.');
    case 'boathouse-door':
      return unlockBoathouse();
    case 'tower-door':
      return changeScene('bell', 210);
    case 'pier-door':
      return changeScene('pier', 1006);
    case 'stairs':
      return changeScene('pier', 1160);
    case 'nara':
      if (!f.metNara) {
        f.metNara = true;
        f.naraPermission = true;
        return say(naraFirstTalk(state));
      }
      f.naraPermission = true;
      return say(naraRemembers(state));
    case 'oil':
      return takeStores('oil');
    case 'rope':
      return takeStores('rope');
    case 'chart':
      f.readChart = true;
      return say(EXAMINE.chart);
    case 'bell':
    case 'winch':
      if (f.ropeAttached && !f.bellRung) return ringTheBell();
      if (hotspot.id === 'winch' && f.winchOiled && !f.ropeAttached) {
        return say('The winch turns sweetly now. It wants the new rope made fast to it.');
      }
      return say(EXAMINE[hotspot.id]);
    default:
      return say(EXAMINE[hotspot.id] || 'Nothing to do there but admire it.');
  }
}

// --- Input answers ---

function onClick(px, py) {
  startAudio();
  if (state.mode === 'title') {
    state.mode = 'play';
    playClick();
    say([
      { who: 'Mira', text: 'Six-oh-five, fog like porridge, and the last ferry home. Ranu had better be in a rowing mood.' },
    ]);
    return;
  }
  if (state.scene === 'end') {
    if (dialogueActive(dialogue)) { advanceDialogue(dialogue); return; }
    state = freshState();
    state.mode = 'play';
    return;
  }
  if (dialogueActive(dialogue)) {
    const choice = dialogue.choiceRects.find((r) => px >= r.x && px <= r.x + r.w && py >= r.y && py <= r.y + r.h);
    if (choice) { playClick(); pickChoice(dialogue, choice.index); return; }
    advanceDialogue(dialogue);
    return;
  }
  const item = itemAtPoint(state, px, py);
  if (item) {
    playClick();
    if (state.selectedItem === item) {
      state.selectedItem = null;
      say(ITEMS[item].look);
    } else {
      state.selectedItem = item;
    }
    return;
  }
  if (py > SCENE_H) return;
  const hotspot = hotspotAt(px, py);
  playClick();
  if (hotspot) {
    walkTo(hotspot.walkX, () => activateHotspot(hotspot));
  } else {
    state.selectedItem = null;
    walkTo(px);
  }
}

function onRightClick(px, py) {
  // Right-click looks, without walking into trouble.
  if (state.mode !== 'play' || dialogueActive(dialogue)) return;
  const hotspot = hotspotAt(px, py);
  if (hotspot && EXAMINE[hotspot.id]) say(EXAMINE[hotspot.id]);
  const item = itemAtPoint(state, px, py);
  if (item) say(ITEMS[item].look);
}

function onKey(key) {
  startAudio();
  if (key === 'm') { toggleMute(); return; }
  if (state.mode === 'title') { onClick(640, 360); return; }
  if (dialogueActive(dialogue)) {
    if (key === '1' || key === '2') pickChoice(dialogue, Number(key) - 1);
    else if (key === ' ' || key === 'enter' || key === 'e') advanceDialogue(dialogue);
    return;
  }
  if (key === 'h') {
    state.hints += 1;
    say([{ who: 'Mira', text: hintFor(state) }]);
    return;
  }
  if (key === 'tab') {
    const spots = hotspotsIn(state.scene, state);
    if (!spots.length) return;
    state.tabIndex = (state.tabIndex + 1) % spots.length;
    const spot = spots[state.tabIndex];
    input.mouse.x = spot.glint[0];
    input.mouse.y = spot.glint[1];
    return;
  }
  if (key === 'e' || key === 'enter') {
    const spots = hotspotsIn(state.scene, state);
    const near = spots
      .map((h) => ({ h, d: Math.abs(h.walkX - state.mira.x) }))
      .sort((a, b) => a.d - b.d)[0];
    if (near && near.d < 190) activateHotspot(near.h);
    else if (near) walkTo(near.h.walkX, () => activateHotspot(near.h));
  }
  if (key === 'escape') state.selectedItem = null;
}

const input = attachInput(canvas, { onClick, onRightClick, onKey });
if (state.mouseHint) {
  input.mouse.x = state.mouseHint.x;
  input.mouse.y = state.mouseHint.y;
}

// --- The loop: walking answers at once, fades are short, nothing waits. ---

let last = performance.now();
let clock = 0;

function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  clock += dt;
  const t = state.frozenTime !== null ? state.frozenTime : clock;
  if (state.mode === 'play' && state.scene !== 'end' && !isShot) state.elapsed += dt;

  // scene fade out, swap, fade in
  if (state.fadeTarget) {
    state.fade = Math.min(1, state.fade + dt * 3.2);
    if (state.fade >= 1) {
      state.scene = state.fadeTarget.scene;
      state.mira.x = state.fadeTarget.miraX;
      state.mira.targetX = null;
      state.pendingAction = null;
      state.fadeTarget = null;
      state.tabIndex = -1;
    }
  } else if (state.fade > 0) {
    state.fade = Math.max(0, state.fade - dt * 3.2);
  }

  const mira = state.mira;
  const dir = dialogueActive(dialogue) || state.mode !== 'play' ? 0 : walkDirection(input.held);
  if (dir !== 0) {
    mira.targetX = null;
    state.pendingAction = null;
    mira.x = Math.max(84, Math.min(1210, mira.x + dir * WALK_SPEED * dt));
    mira.facing = dir;
    mira.walking = true;
    mira.walkPhase += dt * 11;
  } else if (mira.targetX !== null) {
    const dx = mira.targetX - mira.x;
    if (Math.abs(dx) < 6) {
      mira.x = mira.targetX;
      mira.targetX = null;
      mira.walking = false;
      const action = state.pendingAction;
      state.pendingAction = null;
      if (action) action();
    } else {
      mira.facing = dx > 0 ? 1 : -1;
      mira.x += Math.sign(dx) * Math.min(Math.abs(dx), WALK_SPEED * dt);
      mira.walking = true;
      mira.walkPhase += dt * 11;
    }
  } else {
    mira.walking = false;
  }
  if (mira.walking && !isShot) {
    state.stepTimer -= dt;
    if (state.stepTimer <= 0) { playStep(); state.stepTimer = 0.34; }
  }
  state.gullTimer -= dt;
  if (state.gullTimer <= 0 && state.scene === 'pier') {
    playGull();
    state.gullTimer = 11 + Math.random() * 9;
  }

  const hoverItem = state.mode === 'play' ? itemAtPoint(state, input.mouse.x, input.mouse.y) : null;
  const hoverHotspot = state.mode === 'play'
    ? hotspotAt(input.mouse.x, input.mouse.y) : null;
  render(ctx, state, dialogue, input.mouse, hoverHotspot, hoverItem, t);
  requestAnimationFrame(frame);
}

requestAnimationFrame(frame);
