// The clips show the whole window of the app, and the page comes closer to what
// matters in them. The browser moves the picture itself, which is smoother than
// a movement inside a file with 25 pictures a second, and the file stays small.
import { cameras } from "./cameras.js";

/** How long a clip takes to fade before it starts again, in milliseconds. */
const fade = 350;

/** The movement of a clip that lasts `length` at a speed, as keyframes. */
export function movement(path, length, speed) {
  const views = path.map(([at, zoom, x, y]) => ({
    offset: Math.min(1, at / speed / length),
    // The picture grows from its upper left corner, and the middle of the view
    // comes to the middle of the frame.
    transform: `translate(${percent(0.5 - x * zoom)}, ${percent(0.5 - y * zoom)}) scale(${zoom})`,
    easing: "cubic-bezier(0.5, 0, 0.25, 1)",
  }));
  return [...views, { ...views.at(-1), offset: 1 }];
}
// No "-0%", and no digits that nobody sees.
const percent = (part) => `${Math.round(part * 1e4) / 100 + 0}%`;

/**
 * Moves the picture of a clip that has just started. One that plays again and
 * again fades in between, so that nothing jumps.
 */
export function startCamera(image, name, { length, speed, repeats }) {
  stopCamera(image);
  const path = cameras[name];
  if (!path) return;
  image.style.transformOrigin = "0 0";
  image.animate(movement(path, length, speed), {
    duration: length,
    iterations: Infinity,
  });
  if (!repeats) return;
  const part = fade / length;
  image.animate(
    [
      { opacity: 0 },
      { opacity: 1, offset: part },
      { opacity: 1, offset: 1 - part },
      { opacity: 0 },
    ],
    // The first time, there is nothing to fade in from.
    {
      duration: length,
      iterations: Infinity,
      delay: fade,
      iterationStart: part,
    },
  );
}

export function stopCamera(image) {
  for (const animation of image.getAnimations()) animation.cancel();
}
