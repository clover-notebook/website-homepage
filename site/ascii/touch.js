import { clamp } from "./math.js";

// How a finger or the mouse reaches a scene. `grid.pointer` says where it is,
// in the units of the scene, and scenes react to it in their own way.

export const createPointer = () => ({
  x: 0,
  y: 0,
  // How fast it moves, in units for each second.
  vx: 0,
  vy: 0,
  // Over the picture, pressed on it, and the taps that no scene has used yet.
  over: false,
  held: false,
  taps: [],
  // When it last moved.
  moved: -Infinity,
});

/** Someone moved it a moment ago, or holds something. */
export const isPlaying = ({ held, moved }, now) => held || now - moved < 2500;

/** A hand that rests sends no events, so its speed fades here. */
export function rest(pointer, now) {
  if (now - pointer.moved < 50) return;
  pointer.vx *= 0.6;
  pointer.vy *= 0.6;
}

/** Seconds since the last moment, also after a pause or a jump in time. */
export function createClock() {
  let before;
  return (time) => {
    const passed = before === undefined ? 0 : clamp(time - before, 0, 0.05);
    before = time;
    return passed;
  };
}

/** Moves `state.at` like a spring toward `goal`. Below 1 it swings longer. */
export function spring(state, goal, seconds, stiff, damped = 1) {
  const force =
    (goal - state.at) * stiff - state.speed * 2 * damped * Math.sqrt(stiff);
  state.speed += force * seconds;
  state.at += state.speed * seconds;
  return state.at;
}

/**
 * Follows the pointer over a picture. Swiping up and down still scrolls the
 * page on a phone, except when `grabs(x, y)` says that the finger is on
 * something that can be carried.
 */
export function followPointer(element, canvas, current) {
  const place = (event) => {
    const { grid } = current();
    const box = canvas.getBoundingClientRect();
    return [
      ((event.clientX - box.left) / box.width) * grid.columns,
      ((event.clientY - box.top) / box.height) * grid.height,
    ];
  };
  const ready = () => current().grid && current().draw?.interactive;
  let last = 0;
  let pressed = [0, 0];
  const move = (event) => {
    if (!ready()) return;
    const { grid, draw } = current();
    const { pointer } = grid;
    const [x, y] = place(event);
    const passed = Math.max(0.008, (event.timeStamp - last) / 1000);
    if (pointer.over && passed < 0.2) {
      const part = 0.4;
      pointer.vx += ((x - pointer.x) / passed - pointer.vx) * part;
      pointer.vy += ((y - pointer.y) / passed - pointer.vy) * part;
    } else pointer.vx = pointer.vy = 0;
    last = event.timeStamp;
    Object.assign(pointer, { x, y, over: true, moved: event.timeStamp });
    element.style.cursor = pointer.held
      ? "grabbing"
      : draw.grabs?.(x, y)
        ? "grab"
        : "";
  };
  const leave = () => {
    const pointer = current().grid?.pointer;
    if (pointer) Object.assign(pointer, { over: false, held: false });
    element.style.cursor = "";
  };
  element.style.touchAction = "pan-y";
  element.addEventListener("pointermove", move);
  element.addEventListener("pointerdown", (event) => {
    if (!ready() || event.button) return;
    const { pointer } = current().grid;
    pressed = [event.clientX, event.clientY];
    pointer.over = false;
    move(event);
    pointer.held = true;
    // The mouse can leave the picture while it carries something.
    element.setPointerCapture(event.pointerId);
    move(event);
  });
  element.addEventListener("pointerup", (event) => {
    if (!ready()) return;
    const { pointer } = current().grid;
    if (event.timeStamp - last > 80) pointer.vx = pointer.vy = 0;
    pointer.held = false;
    if (event.pointerType === "mouse") move(event);
    else leave();
  });
  element.addEventListener("pointercancel", leave);
  element.addEventListener("pointerleave", leave);
  element.addEventListener("click", (event) => {
    // The mouse also clicks at the end of a swipe, which is no tap.
    const swiped = Math.hypot(
      event.clientX - pressed[0],
      event.clientY - pressed[1],
    );
    if (ready() && swiped < 12) current().grid.pointer.taps.push(place(event));
  });
  element.addEventListener(
    "touchstart",
    (event) => {
      if (!ready() || event.touches.length > 1) return;
      if (current().draw.grabs?.(...place(event.touches[0])))
        event.preventDefault();
    },
    { passive: false },
  );
}
