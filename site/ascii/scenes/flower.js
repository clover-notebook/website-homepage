import { plain } from "../grid.js";
import { band, clamp, smooth, unfold } from "../math.js";
import {
  createHand,
  createPulse,
  createSpin,
  createVisitor,
  playable,
} from "../play.js";

// Rings of petals, from the center outward: how many, how long, how wide.
const rings = [
  { petals: 9, long: 0.62, wide: 0.13, opens: 1.8 },
  { petals: 9, long: 1, wide: 0.2, opens: 0.8 },
];
const middle = 0.2;

/** How deep a point is inside a petal, from 0 at the edge to 1. */
function petalDepth(along, across, wide) {
  if (along <= 0 || along >= 1) return -1;
  const room = wide * Math.sin(Math.PI * along ** 1.35) ** 0.65;
  return 1 - Math.abs(across) / room;
}

// A flower opens on its stem and sways in the wind.
export const flower = {
  seconds: 11,
  still: 6,
  create(grid, random) {
    const { columns, rows, aspect, height } = grid;
    const size = Math.min(columns * 0.36, height * 0.38);
    const lean = random() < 0.5 ? 1 : -1;
    const hand = createHand(grid);
    const visitor = createVisitor(hand, { part: 0.32, stiff: 18, damped: 0.4 });
    const turner = createSpin(grid, { push: 0 });
    // A tap closes it for a moment.
    const closing = createPulse(0.25, 0.1, 1.5);
    const draw = (time) => {
      const sway = Math.sin(time * 0.9) * 0.06;
      const top = height * 0.42 + visitor.y;
      const cx = columns / 2 + sway * height * 0.6 + visitor.x;
      const stemAt = (down) =>
        cx -
        visitor.x * down * (2 - down) +
        (lean * 0.1 * down * down - sway * down) * height * 0.6;
      const risen = smooth(0, 1, time);

      // The stem, with a leaf on each side.
      for (let y = height; y > height - (height - top) * risen; y--) {
        const down = (y - top) / (height - top);
        for (let side = -1.5; side <= 1.5; side++)
          grid.put(
            Math.round(stemAt(down) + side),
            Math.floor(y / aspect),
            0.42 - side * 0.12,
          );
      }
      for (const [side, down] of [
        [1, 0.62],
        [-1, 0.78],
      ]) {
        const long = size * 0.62 * unfold((time - 0.7) / 0.9);
        for (let along = 0; along < 1; along += 0.6 / size)
          for (let across = -0.2; across < 0.2; across += 0.6 / size) {
            const depth = petalDepth(along, across, 0.17);
            if (depth <= 0) continue;
            const y = top + down * (height - top);
            const rise = along * 0.55 - along * along * 0.3 + across * 0.9;
            grid.put(
              Math.round(stemAt(down) + side * along * long),
              Math.floor((y - rise * long) / aspect),
              Math.abs(across) < 0.02 ? 0.2 : 0.35 + 0.3 * depth,
            );
          }
      }

      const turn = time * 0.08 * lean - turner.yaw * 0.5;
      const flash = ((time * 0.45) % 2.6) - 1.3;
      for (let row = 0; row < rows; row++)
        for (let column = 0; column < columns; column++) {
          const x = (column + 0.5 - cx) / size;
          const y = ((row + 0.5) * aspect - top) / size / 0.94;
          const r = Math.hypot(x, y);
          if (r > 1.1) continue;
          const seed = middle * smooth(0.6, 1.6, time);
          if (r < seed) {
            // Seeds sit in two families of spirals, like in a daisy.
            const angle = Math.atan2(y, x) + turn;
            const spiral =
              Math.cos(angle * 8 + r * 60) * Math.cos(angle * 5 - r * 42);
            grid.put(
              column,
              row,
              clamp(0.5 + 0.3 * spiral - 0.35 * (y / seed) * 0.6, 0.15),
            );
            continue;
          }
          for (const [i, ring] of rings.entries()) {
            const long =
              ring.long *
              unfold((time - ring.opens) / 1.3) *
              (1 - 0.55 * closing.at);
            if (long < 0.05) continue;
            const share = (Math.PI * 2) / ring.petals;
            const angle = Math.atan2(y, x) + turn + (i * share) / 2;
            const own = angle - Math.round(angle / share) * share;
            const along = (r * Math.cos(own)) / long;
            const across = (r * Math.sin(own)) / long;
            const depth = petalDepth(along, across, ring.wide / ring.long);
            if (depth <= 0) continue;
            // The dark rim separates a petal from the ones behind it.
            const line = Math.abs(across) < 0.018 ? 0.22 : 0;
            const light =
              0.3 + 0.5 * along - 0.12 * y - line - 0.3 * i * (1 - along);
            grid.put(
              column,
              row,
              depth < 0.2
                ? 0
                : clamp(light + 0.3 * band(x + y - flash, 0.12), 0.08),
              0,
              plain,
            );
            break;
          }
        }
    };
    return playable(grid, draw, (seconds, taps) => {
      hand.move(seconds);
      visitor.move(seconds, columns / 2, height * 0.42);
      turner.move(seconds, taps);
      closing.move(seconds);
      if (taps.length) closing.start();
    });
  },
};
