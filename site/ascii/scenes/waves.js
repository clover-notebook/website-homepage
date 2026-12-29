import { plain } from "../grid.js";
import { band, clamp, smooth } from "../math.js";
import { createHand, createRings, playable } from "../play.js";

// The lines of the Clover wallpaper, as a surface that flows.
export const waves = {
  seconds: 10,
  still: 3,
  create(grid, random) {
    const { columns, rows, aspect, height } = grid;
    const seed = random() * 50;
    const lines = Math.max(14, Math.round(rows * 0.7));
    const hand = createHand(grid);
    const rings = createRings(grid, { speed: 0.5, wide: 0.05 });
    const draw = (time) => {
      const shown = smooth(0, 1.4, time);
      const floor = new Float32Array(columns).fill(Infinity);
      // From near to far, so that a crest hides what is behind it.
      for (let line = lines; line >= 0; line--) {
        const near = line / lines;
        const base = height * (0.2 + 0.85 * near ** 1.25);
        for (let column = 0; column < columns; column++) {
          const x = column / columns;
          const swell =
            Math.sin(x * 5.2 + near * 3.4 + time * 0.7 + seed) +
            0.55 * Math.sin(x * 11 - near * 5 - time * 0.9 + seed * 2) +
            0.3 * Math.sin(x * 21 + near * 9 + time * 1.3);
          const envelope = 0.35 + 0.65 * Math.sin(Math.PI * x) ** 2;
          // The surface rises to the hand, and rings run over it.
          const raised =
            2.8 * hand.near(column, base, height * 0.2) +
            1.6 * rings.at(column, base);
          const y =
            base -
            (swell * envelope + raised) * height * 0.075 * (0.4 + near) * shown;
          if (y >= floor[column]) continue;
          floor[column] = y - 0.5;
          const slope = Math.cos(x * 5.2 + near * 3.4 + time * 0.7 + seed);
          const crest = clamp((swell + raised - 0.2) / 1.5);
          const glint = band(
            x + near * 0.4 - ((time * 0.28) % 1.8) + 0.2,
            0.05,
          );
          const row = Math.floor(y / aspect);
          // Where in its cell the line runs picks a high or a low character.
          const part = y / aspect - row;
          const character =
            part < 0.3 ? 39 : part < 0.65 ? 45 : slope > 0.6 ? 95 : 46;
          grid.put(
            column,
            row,
            clamp(
              (0.22 + 0.85 * crest ** 1.3) * (0.35 + 0.75 * near) + 0.6 * glint,
            ) * shown,
            character,
            line % 6 ? 0 : plain,
          );
        }
      }
    };
    return playable(grid, draw, (seconds, taps) => {
      hand.move(seconds);
      rings.move(seconds, taps);
    });
  },
};
