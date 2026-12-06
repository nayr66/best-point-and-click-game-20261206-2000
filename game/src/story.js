// story.js — the tale itself: hotspots, objectives, hints, and what everyone says.
// Puzzles come from the story: a silent bell, a rotted rope, a seized winch, fog.

export const HOTSPOTS = [
  // Chapter One — the pier
  { id: 'board', scene: 'pier', x: 52, y: 252, w: 202, h: 196, walkX: 178, glint: [152, 300] },
  { id: 'ferry', scene: 'pier', x: 268, y: 300, w: 340, h: 222, walkX: 452, glint: [428, 372] },
  { id: 'ranu', scene: 'pier', x: 622, y: 330, w: 132, h: 240, walkX: 596, glint: [688, 372] },
  { id: 'crates', scene: 'pier', x: 682, y: 424, w: 156, h: 146, walkX: 726, glint: [798, 458] },
  { id: 'mat', scene: 'pier', x: 922, y: 552, w: 156, h: 44, walkX: 972, glint: [998, 574] },
  { id: 'boathouse-door', scene: 'pier', x: 946, y: 392, w: 104, h: 176, walkX: 998, glint: [998, 430] },
  { id: 'tower-door', scene: 'pier', x: 1158, y: 432, w: 82, h: 140, walkX: 1196, glint: [1198, 478] },
  // Chapter Two — the boathouse
  { id: 'pier-door', scene: 'boathouse', x: 10, y: 348, w: 84, h: 222, walkX: 138, glint: [50, 420] },
  { id: 'oil', scene: 'boathouse', x: 322, y: 198, w: 72, h: 92, walkX: 330, glint: [357, 240] },
  { id: 'bench', scene: 'boathouse', x: 118, y: 402, w: 322, h: 76, walkX: 268, glint: [348, 424] },
  { id: 'nara', scene: 'boathouse', x: 498, y: 338, w: 126, h: 232, walkX: 468, glint: [560, 378] },
  { id: 'hull', scene: 'boathouse', x: 492, y: 344, w: 500, h: 190, walkX: 742, glint: [742, 392] },
  { id: 'chart', scene: 'boathouse', x: 940, y: 128, w: 224, h: 184, walkX: 1040, glint: [1052, 196] },
  { id: 'rope', scene: 'boathouse', x: 1142, y: 372, w: 104, h: 168, walkX: 1140, glint: [1191, 420] },
  // Chapter Three — the bell chamber
  { id: 'stairs', scene: 'bell', x: 0, y: 378, w: 82, h: 218, walkX: 140, glint: [38, 452] },
  { id: 'tallies', scene: 'bell', x: 96, y: 306, w: 300, h: 92, walkX: 248, glint: [248, 344] },
  { id: 'bell', scene: 'bell', x: 476, y: 96, w: 328, h: 330, walkX: 640, glint: [640, 238] },
  { id: 'window', scene: 'bell', x: 462, y: 420, w: 356, h: 104, walkX: 640, glint: [640, 466] },
  { id: 'winch', scene: 'bell', x: 938, y: 360, w: 196, h: 212, walkX: 958, glint: [1029, 424] },
];

export function hotspotsIn(scene, state) {
  return HOTSPOTS.filter((h) => h.scene === scene)
    .filter((h) => !(h.id === 'oil' && state.flags.hasOil))
    .filter((h) => !(h.id === 'rope' && state.flags.hasRope));
}

// The cursor always says what will answer back, in plain verbs.
export function labelFor(hotspot, state, selectedItem) {
  const f = state.flags;
  const base = {
    board: 'Read the harbour notices',
    ferry: f.bellRung ? 'Board the ferry Serang' : 'Look at the ferry Serang',
    ranu: 'Talk to Ranu the ferryman',
    crates: 'Search the crates and barrels',
    mat: f.hasKey ? 'Look under the mat again' : 'Look under the boathouse mat',
    'boathouse-door': f.doorUnlocked ? 'Enter the boathouse' : 'Try the boathouse door',
    'tower-door': 'Climb to the bell chamber',
    'pier-door': 'Step out to the pier',
    oil: 'Take the lamp oil flask',
    bench: 'Look at the workbench (and the cat)',
    nara: 'Talk to Nara the keeper',
    hull: 'Look at the upturned hull',
    chart: 'Read the harbour chart',
    rope: 'Take the spare bell rope',
    stairs: 'Go down to the pier',
    tallies: 'Read the chalk tallies',
    bell: f.ropeAttached ? 'Pull the bell rope' : 'Look at the great bell',
    window: 'Look out over the harbour',
    winch: f.ropeAttached ? 'Turn the winch and ring' : 'Examine the seized winch',
  }[hotspot.id] || 'Look';
  if (!selectedItem) return base;
  const itemName = { token: 'ferry token', watch: 'pocket watch', key: 'boathouse key', rope: 'spare rope', oil: 'lamp oil' }[selectedItem];
  return `Use the ${itemName} here`;
}

export function objectiveFor(state) {
  const f = state.flags;
  if (f.bellRung) return 'Objective: board the ferry Serang';
  if (f.ropeAttached) return 'Objective: pull the rope — ring her home';
  if (f.hasRope && f.winchOiled) return 'Objective: make the new rope fast to the bell';
  if (f.hasRope && f.hasOil) return 'Objective: oil the winch, then fit the rope';
  if (f.hasRope) return 'Objective: find oil for the seized winch';
  if (f.hasOil) return 'Objective: fetch the spare bell rope';
  if (f.doorUnlocked && f.metNara) return 'Objective: take the rope and the oil';
  if (f.doorUnlocked) return 'Objective: ask Nara for rope and oil';
  if (f.hasKey) return 'Objective: unlock the boathouse';
  if (f.readBoard) return 'Objective: the spare key sleeps under the mat';
  if (f.metRanu) return 'Objective: find a way to mend the bell';
  return 'Objective: catch the last ferry home';
}

export function hintFor(state) {
  const f = state.flags;
  if (f.bellRung) return 'The bell has spoken. The ferry is waiting — click her and go home.';
  if (f.ropeAttached) return 'Everything is made fast. Pull the rope, Mira. Ring her home.';
  if (f.hasRope && f.winchOiled) return 'The winch turns sweetly now. Use the spare rope on the bell or the winch.';
  if (f.hasRope && f.hasOil) return 'Nara\u2019s chart said it plainly: oil first. Use the flask on the winch.';
  if (f.hasRope) return 'A rope alone will not move a rusted winch. The boathouse shelves held a flask of oil.';
  if (f.hasOil) return 'Oil in hand. Now the spare rope — it hangs by the chart in the boathouse.';
  if (f.doorUnlocked) return 'Ask Nara before taking her stores. Keepers remember manners, and everything else.';
  if (f.hasKey) return 'The key fits the boathouse door, there on the pier. Use it, or simply click the door.';
  if (f.readBoard) return 'The notice was not subtle: spare key, under the mat, put it back after.';
  if (f.metRanu) return 'Ranu needs the bell mended. Harbour notices know where everything is kept.';
  return 'Talk to Ranu by the ferry. Ferrymen know why ferries do not sail.';
}

// --- Dialogue scripts. NPCs remember: lines branch on what Mira has already done. ---

export function ranuFirstTalk(state) {
  return [
    { who: 'Mira', text: 'Ranu! One crossing, please. I have the token, I have exact change, I have a mother expecting me.' },
    { who: 'Ranu', text: 'And I have a fog thick as porridge and a bell that will not ring, Mira. No bell, no crossing. That is the harbour law, and mine.' },
    {
      who: 'Mira', text: '', choices: [
        { text: '\u201CWhat silenced the bell?\u201D', reply: [
          { who: 'Ranu', text: 'Its rope rotted through in the spring damp and snapped clean. The winch up there has seized rusty besides.' },
          { who: 'Ranu', text: 'Spare rope and lamp oil live in the boathouse. Nara keeps them, and Nara keeps count of everything.' },
        ] },
        { text: '\u201CCould we not just row slowly?\u201D', reply: [
          { who: 'Ranu', text: 'Slowly into a rock, aye. The bell calls boats home through fog — without it we are guessing at the channel.' },
          { who: 'Ranu', text: 'Mend the bell and I will row you home myself, token or no token. Rope and oil are in the boathouse, with Nara.' },
        ] },
      ],
    },
    { who: 'Mira', text: 'Then I shall mend your bell, ferryman. Hold my crossing.' },
    { who: 'Ranu', text: 'Held. Mind the third rung of the tower stair — it sings before it breaks.' },
  ];
}

export function ranuRemembersProgress(state) {
  const f = state.flags;
  if (f.bellRung) return [
    { who: 'Ranu', text: 'There she goes! Hear that, Mira? That is the sound of a harbour remembering itself.' },
    { who: 'Ranu', text: 'Step aboard. Your mother, your supper, and one very relieved ferryman await.' },
  ];
  if (f.ropeAttached) return [{ who: 'Ranu', text: 'Rope\u2019s on, from the look of the tower. One good pull, Mira. One good pull.' }];
  if (f.hasRope && f.hasOil) return [{ who: 'Ranu', text: 'Rope and oil both? Nara must like you. Up the tower with you — oil the winch before you fit that rope.' }];
  if (f.hasRope || f.hasOil) return [{ who: 'Ranu', text: 'Half a mending is a story half told. Nara keeps the other half in that boathouse.' }];
  if (f.doorUnlocked) return [{ who: 'Ranu', text: 'You got in, then. Ask Nara nicely. She once refused the harbourmaster for asking with his hat on.' }];
  if (f.hasKey) return [{ who: 'Ranu', text: 'That key had better go back under the mat after, or Nara will know. Nara always knows.' }];
  if (f.readBoard) return [{ who: 'Ranu', text: 'Read the notices, did you? Everything in this harbour is written down somewhere.' }];
  return [{ who: 'Ranu', text: 'Still fog, still no bell, still no crossing. The notices by the crates know where things are kept.' }];
}

export function naraFirstTalk(state) {
  const f = state.flags;
  const opening = f.readBoard
    ? { who: 'Nara', text: 'You read my notice and used my key, so you can read and follow instructions. That puts you ahead of the harbourmaster.' }
    : { who: 'Nara', text: 'Mind the hull, mind the cat, and state your business. In that order.' };
  return [
    opening,
    { who: 'Mira', text: 'I need the spare bell rope and a flask of lamp oil. The ferry cannot cross until the bell rings.' },
    { who: 'Nara', text: 'For Ranu\u2019s crossing? Hm. He still owes me a winter of firewood. But the bell is the bell.' },
    {
      who: 'Mira', text: '', choices: [
        { text: 'Show her the ferry token', reply: [
          { who: 'Nara', text: 'A token, paid in advance. Someone raised you properly. Take the rope by the chart and the oil on the shelf.' },
        ] },
        { text: '\u201CI will put everything back.\u201D', reply: [
          { who: 'Nara', text: 'You will put the key back under the mat, is what you will do. Take the rope by the chart and the oil on the shelf.' },
        ] },
      ],
    },
    { who: 'Nara', text: 'And Mira — oil the winch before you fit the rope, or you will tear the new hemp on rust. It is written on my chart for a reason.' },
  ];
}

export function naraRemembers(state) {
  const f = state.flags;
  if (f.bellRung) return [{ who: 'Nara', text: 'I heard her ring from here. Key back under the mat, mind — then go home, child.' }];
  if (f.ropeAttached) return [{ who: 'Nara', text: 'Rope fitted, winch oiled — I can smell the oil from here. Now pull, before the fog changes its mind.' }];
  if (f.hasRope && f.hasOil) return [{ who: 'Nara', text: 'Rope and oil, both accounted for. Tower door is past my boathouse, on the pier. Oil first.' }];
  if (f.hasRope) return [{ who: 'Nara', text: 'That is the rope. The oil is on the lower shelf, flask marked OIL, in case the label was too subtle.' }];
  if (f.hasOil) return [{ who: 'Nara', text: 'That is the oil. The rope hangs by my chart, where it has hung since spring.' }];
  return [{ who: 'Nara', text: 'Rope by the chart, oil on the shelf. Take both, and mind the cat — he supervises.' }];
}

export const EXAMINE = {
  board: 'HARBOUR NOTICES. \u201CFerry crossings by bell only in fog. Spare bell rope and lamp oil kept in the boathouse. Spare key under the boathouse mat — PUT IT BACK, RANU.\u201D',
  ferry: 'The ferry Serang, lantern lit, sail furled, going nowhere until the bell rings. She looks patient. Boats can afford to.',
  crates: 'Crates of salt fish, barrels of tar, and a coil of rope too short for anything but tying parcels. Nothing for a bell.',
  mat: 'A mat woven from old sailcloth. Under it: dust, a beetle with opinions, and nothing else. The key is already in my pocket.',
  'boathouse-door': 'Locked. The keyhole is bright from use, though — somebody comes and goes here often.',
  hull: 'The little boat Kecil, upturned for caulking. Someone has chalked a fish on her keel for luck.',
  bench: 'Tools laid out like cutlery, a mug gone cold, and a cat asleep on a folded sail. The cat opens one eye, judges me, and approves of nothing.',
  chart: 'Nara\u2019s harbour chart. The bell tower is circled in red, and underneath, in firm handwriting: \u201Cmind the winch — oil first.\u201D',
  tallies: 'Chalk tallies, gate after gate of them: every crossing the bell has called home. There is room for one more gate.',
  bell: 'The great bell, bronze and verdigris, with I CALL THE BOATS HOME cast around her waist. Her rope has snapped — only a frayed stub hangs from the wheel.',
  window: 'The whole harbour below, drowned in fog, lanterns floating in it like slow stars. Somewhere out there is home.',
  winch: 'The winch that hauls the bell rope. Rust has welded it stiff — it will not turn until it is oiled.',
  stairs: 'Stone steps down to the pier, worn hollow by generations of ringers.',
};
