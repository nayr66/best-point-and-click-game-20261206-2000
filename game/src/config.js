// config.js — every fixed number and name the game is tuned by.

export const W = 1280;
export const H = 720;
export const SCENE_H = 596;          // painted scene above the inventory strip
export const STRIP_Y = 596;          // inventory strip top edge
export const GROUND_Y = 566;         // where feet rest in every scene
export const WALK_SPEED = 330;       // pixels per second, brisk on purpose
export const TITLE = 'Mira and the Drowned Bell';
export const SUBTITLE = 'a point and click tale in three rooms';

export const ITEMS = {
  token: { name: 'Ferry token', short: 'token', look: 'A brass ferry token, stamped with a bell. One crossing, paid in advance.' },
  watch: { name: 'Pocket watch', short: 'watch', look: 'Six-oh-five, and the fog is eating the harbour. The second hand ticks like it means it.' },
  key:   { name: 'Boathouse key', short: 'key', look: 'A heavy iron key, cold from under the mat. It smells of tar and rain.' },
  rope:  { name: 'Spare bell rope', short: 'rope', look: 'New hemp rope, tarred at the ends. Long enough to reach from bell to winch.' },
  oil:   { name: 'Lamp oil flask', short: 'oil', look: 'A flask of pale lamp oil. Slippery stuff — keep it off the deck.' },
};

export const SCENE_NAMES = {
  pier: 'Chapter One — The Fogged Pier',
  boathouse: 'Chapter Two — The Boathouse',
  bell: 'Chapter Three — The Bell Chamber',
  end: 'The Crossing',
};

export const VERB_HINTS = [
  'Click a glowing place to use it',
  'Hold an object, then click a place',
  'TAB hotspots · E use · H hint · M mute',
];
