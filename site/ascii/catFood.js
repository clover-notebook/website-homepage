import { plain, sky } from "./grid.js";
import { band, clamp } from "./math.js";
import { motion } from "./stage.js";

// The small box of cat food between the pot of planter.js and its milk.

/** How long the cat on the box is happy after a tap, in seconds. */
const joy = 2.2;

/** What is printed on the box. Its cat blinks, and purrs after a tap. */
export function printOn(time, happy) {
  const blinks = motion.allowed && time % 4.6 > 4.4;
  const eyes = happy ? "^.^" : blinks ? "-.-" : "o.o";
  return [
    "CAT FOOD",
    "",
    "/\\_/\\",
    `( ${eyes} )`,
    "> ^ <",
    "",
    happy ? "PURR" : "MEOW",
  ];
}

/** `x` is its middle, `bottom` where it stands and `half` half of its width. */
export function createCatFood({ aspect, put }, x, bottom, half) {
  const wide = Math.max(12, Math.round(half * 2));
  const left = Math.round(x - wide / 2);
  // Its right side is in the shade, and the rest is the front.
  const front = wide - 2;
  const floor = Math.round(bottom / aspect);
  const lines = Math.max(9, Math.round((half * 2.6) / aspect));
  const top = floor - lines;
  let happy = 0;
  return {
    holds: (px, py) =>
      px >= left && px < left + wide && py >= top * aspect && py < bottom,
    pet: () => (happy = joy),
    move: (seconds) => (happy = Math.max(0, happy - seconds)),
    draw(time, lit) {
      const print = printOn(time, happy > 0);
      const first = top + Math.floor((lines - print.length) / 2);
      for (let row = top; row < floor; row++) {
        const text = print[row - first] ?? "";
        const start = left + Math.floor((front - text.length) / 2);
        for (let column = left; column < left + wide; column++) {
          const dx = column - left;
          const sweep =
            0.3 *
            band(
              (dx / wide) * 2 +
                ((row - top) / lines) * 0.7 -
                ((time * 0.4) % 3.4) +
                0.4,
              0.2,
            );
          if (dx >= front) {
            // The side begins one line lower, which gives the box its depth.
            if (row > top)
              put(column, row, 0.26 + sweep * 0.5 + 0.14 * lit, 0, sky);
            continue;
          }
          const edge =
            row === top || row === floor - 1 || !dx || dx === front - 1;
          const letter = text.charCodeAt(column - start);
          if (edge) put(column, row, clamp(0.6 + sweep + 0.25 * lit), 0, sky);
          else if (letter > 32)
            put(column, row, clamp(0.85 + sweep + 0.15 * lit), letter, plain);
        }
      }
    },
  };
}
