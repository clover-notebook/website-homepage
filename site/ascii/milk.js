import { cream, plain } from "./grid.js";
import { band, clamp, smooth } from "./math.js";
import { motion } from "./stage.js";
import { spring } from "./touch.js";

// The small bottle of milk beside the pot of planter.js.

// The parts of the bottle from its top, 0, to its bottom, 1.
const lip = 0.06;
const neck = 0.27;
const shoulder = 0.5;
/** Where the milk ends when the bottle is full. */
const brim = 0.16;

/** Half of the width of the bottle at a height, where 1 is its body. */
function widthAt(t) {
  if (t < 0 || t > 1) return 0;
  if (t < lip) return 0.54;
  if (t < neck) return 0.4;
  return 0.4 + 0.6 * smooth(neck, shoulder, t);
}

/** `x` is its middle, `bottom` where it stands and `half` half of its width. */
export function createMilk({ columns, rows, aspect, put }, x, bottom, half) {
  const tall = half * 4.6;
  const top = bottom - tall;
  const level = { at: 0, speed: 0 };
  const lean = { at: 0, speed: 0 };
  return {
    holds: (px, py) => Math.abs(px - x) < widthAt((py - top) / tall) * half,
    push: (speed) => (lean.speed += speed),
    /** `left` is how much milk there should be, from 0 to 1. */
    move(seconds, left) {
      spring(level, left, seconds, 9, 1);
      spring(lean, 0, seconds, 60, 0.12);
      lean.at = clamp(lean.at, -0.5, 0.5);
    },
    draw(time, left, lit) {
      const full = motion.allowed ? clamp(level.at) : left;
      const surface = 0.98 - (0.98 - brim) * full;
      for (let row = 0; row < rows; row++) {
        const t = ((row + 0.5) * aspect - top) / tall;
        const wide = widthAt(t) * half;
        if (!wide) continue;
        const reach = Math.ceil(wide);
        for (let dx = -reach; dx <= reach; dx++) {
          const column = Math.floor(x) + dx;
          const across = (column + 0.5 - x) / wide;
          if (Math.abs(across) > 1 || column < 0 || column >= columns) continue;
          const shine = band(across + 0.5, 0.14);
          const sweep =
            0.3 * band(across + t * 0.7 - ((time * 0.4) % 3.4) + 1.4, 0.2);
          if (t < lip || wide * (1 - Math.abs(across)) < 1) {
            put(column, row, clamp(0.55 + sweep + 0.3 * lit), 0, plain);
            continue;
          }
          const wave =
            0.01 * Math.sin(across * 4 + time * 1.7) + lean.at * across * 0.12;
          if (t < surface + wave) {
            const value = shine * 0.35 + sweep * 0.7;
            if (value > 0.08) put(column, row, value, 0, plain);
            continue;
          }
          const depth = Math.sqrt(1 - across * across);
          const value = 0.5 + 0.24 * depth + 0.25 * shine + sweep + 0.16 * lit;
          put(column, row, clamp(value), 0, cream);
        }
      }
    },
  };
}
