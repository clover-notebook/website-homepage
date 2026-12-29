import { createPointer } from "./touch.js";

// The characters a scene draws on. Scenes only say how bright a cell is, and
// optionally which character it shows. src/loading/painter.ts gives it color.

// From the lightest to the densest character.
const ramp = " .,:;-~=+*oxX#%@";

/** The colors of the theme a cell can have. */
export const green = 0;
export const plain = 1;
// Touches of other colors. painter.js has them for light and dark themes.
export const gold = 2;
export const rose = 3;
export const sky = 4;
export const violet = 5;
// White that stays white: it glows in its own color and is pale on light pages.
export const cream = 6;

/** `aspect` is how much taller than wide one character is. */
export function createGrid(columns, rows, aspect) {
  const size = columns * rows;
  // Brightness from 0 to 1, character code (0 follows the brightness), color.
  const light = new Float32Array(size);
  const glyph = new Uint8Array(size);
  const tone = new Uint8Array(size);
  return {
    columns,
    rows,
    aspect,
    // The height in the unit scenes measure in: the width of one character.
    height: rows * aspect,
    // The part that stays whole when the stage dissolves its edges. Scenes
    // with text keep to it, so that no letter is missing.
    whole: { left: 0, top: 0, columns, rows },
    pointer: createPointer(),
    light,
    glyph,
    tone,
    clear() {
      light.fill(0);
      glyph.fill(0);
      tone.fill(green);
    },
    /** Covers a cell. What was there before is gone. */
    put(column, row, value, code = 0, color = green) {
      if (column < 0 || row < 0 || column >= columns || row >= rows) return;
      const i = row * columns + column;
      light[i] = value;
      glyph[i] = code;
      tone[i] = color;
    },
    /** Adds light to what a cell already shows. */
    shine(i, amount) {
      if (light[i] > 0) light[i] = Math.min(1, light[i] + amount);
    },
  };
}

/** The character code a cell shows. */
export function characterAt({ light, glyph }, i) {
  if (light[i] <= 0.02) return 32;
  if (glyph[i]) return glyph[i];
  const step = Math.min(ramp.length - 1, (1 + light[i] * ramp.length) | 0);
  return ramp.charCodeAt(step);
}
