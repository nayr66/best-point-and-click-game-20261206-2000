// input.js — mouse and keyboard, folded into plain callbacks the game logic answers.
// Mouse aims and clicks; TAB cycles hotspots, E uses, arrows walk, H hints, M mutes.

export function attachInput(canvas, handlers) {
  const mouse = { x: 640, y: 360, inside: true };

  function toGame(event) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / rect.width) * canvas.width,
      y: ((event.clientY - rect.top) / rect.height) * canvas.height,
    };
  }

  canvas.addEventListener('mousemove', (event) => {
    const p = toGame(event);
    mouse.x = p.x;
    mouse.y = p.y;
    mouse.inside = true;
  });
  canvas.addEventListener('mouseleave', () => { mouse.inside = false; });
  canvas.addEventListener('mousedown', (event) => {
    const p = toGame(event);
    mouse.x = p.x;
    mouse.y = p.y;
    handlers.onClick(p.x, p.y);
  });
  canvas.addEventListener('contextmenu', (event) => {
    event.preventDefault();
    const p = toGame(event);
    handlers.onRightClick(p.x, p.y);
  });

  const held = new Set();
  window.addEventListener('keydown', (event) => {
    const key = event.key.toLowerCase();
    if (['tab', ' ', 'arrowleft', 'arrowright', 'arrowup', 'arrowdown'].includes(key)) event.preventDefault();
    if (event.repeat) return;
    held.add(key);
    handlers.onKey(key);
  });
  window.addEventListener('keyup', (event) => held.delete(event.key.toLowerCase()));

  return { mouse, held };
}

export function walkDirection(held) {
  let dir = 0;
  if (held.has('arrowleft') || held.has('a')) dir -= 1;
  if (held.has('arrowright') || held.has('d')) dir += 1;
  return dir;
}
