// shots.js — deterministic screenshot scenes (?shot=cover and friends).
// Each stages a real moment of play: painted scene, character, glinting hotspots,
// a dialogue line, and the satchel strip with its objects in it.

import { startDialogue } from './dialogue.js';

export function applyShot(state, dialogue, shot) {
  if (!shot) return false;
  state.mode = 'play';
  state.frozenTime = 12.5;
  if (shot === 'cover') {
    state.scene = 'pier';
    state.mira.x = 592;
    state.mira.facing = 1;
    state.flags.metRanu = true;
    state.mouseHint = { x: 656, y: 402 };
    startDialogue(dialogue, [
      { who: 'Ranu', text: 'No bell, no crossing, Mira. Mend her, and I will row you home myself.' },
    ]);
  } else if (shot === 'boathouse') {
    state.scene = 'boathouse';
    state.mira.x = 408;
    state.mira.facing = 1;
    Object.assign(state.flags, { metRanu: true, readBoard: true, hasKey: true, doorUnlocked: true, metNara: true });
    state.inventory = ['token', 'watch', 'key'];
    state.mouseHint = { x: 1191, y: 424 };
    startDialogue(dialogue, [
      { who: 'Nara', text: 'Rope by the chart, oil on the shelf. And oil the winch before you fit the rope, child.' },
    ]);
  } else if (shot === 'bell') {
    state.scene = 'bell';
    state.mira.x = 842;
    state.mira.facing = 1;
    Object.assign(state.flags, {
      metRanu: true, readBoard: true, hasKey: true, doorUnlocked: true, metNara: true,
      hasRope: true, hasOil: true, readChart: true, winchOiled: true, ropeAttached: true,
    });
    state.inventory = ['token', 'watch', 'key', 'rope', 'oil'];
    state.mouseHint = { x: 1029, y: 438 };
    startDialogue(dialogue, [
      { who: 'Mira', text: 'Winch oiled, rope made fast. One good pull, and the whole harbour hears it.' },
    ]);
  } else if (shot === 'end') {
    state.scene = 'end';
    Object.assign(state.flags, { bellRung: true, ropeAttached: true, winchOiled: true });
    state.inventory = ['token', 'watch', 'key', 'rope', 'oil'];
    state.elapsed = 754;
    state.interactions = 17;
    state.hints = 1;
    state.mouseHint = { x: 980, y: 470 };
  } else {
    return false;
  }
  return true;
}
