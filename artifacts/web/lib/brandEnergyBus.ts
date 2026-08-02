/**
 * A same-page signal between the hero logo and the leadership cards further
 * down the homepage. Hovering the hero logo for ~2s "sends" two glowing
 * checkmarks; this is how the leadership cards know to play their arrival
 * glow, without threading state through the server-rendered sections
 * between them. No payload — every listener reacts the same way.
 */
type Listener = () => void;
const listeners = new Set<Listener>();

export function emitBrandEnergy() {
  listeners.forEach((fn) => fn());
}

export function onBrandEnergy(fn: Listener) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
