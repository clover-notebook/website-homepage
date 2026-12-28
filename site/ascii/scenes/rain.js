import { plain } from "../grid.js";
import { leafLight } from "../leaf.js";
import { clamp, noiseAt, smooth } from "../math.js";
import { flat } from "../snippet.js";
import { createHand, createRings, playable } from "../play.js";

// C code rains down. Where it hits the clover, the clover lights up.
export const rain = {
  seconds: 11,
  still: 5,
  create(grid, random) {
    const { columns, rows, aspect, height, light } = grid;
    const radius = Math.min(columns, height) * 0.43;
    const turn = Math.PI / 4;
    const heat = new Float32Array(columns * rows);
    const drops = Array.from({ length: columns }, () => ({
      row: -random() * rows * 1.5,
      speed: 12 + random() * 22,
      long: 6 + random() * rows * 0.5,
      from: Math.floor(random() * flat.length),
    }));
    let before = 0;
    const hand = createHand(grid);
    const rings = createRings(grid, { wide: 0.06, trail: false });
    const draw = (time) => {
      const passed = clamp(time - before, 0, 0.1);
      // The still picture has no past, so the rain has fallen everywhere.
      const jumped = time - before > 0.5;
      before = time;
      for (let i = 0; i < light.length; i++) {
        heat[i] = jumped ? 0.65 : heat[i] * Math.exp(-passed * 0.5);
      }
      const breath = radius * (1 + 0.03 * Math.sin(time * 1.5));
      const angle = turn + Math.sin(time * 0.5) * 0.12;
      const [cos, sin] = [Math.cos(angle) / breath, Math.sin(angle) / breath];
      drops.forEach((drop, column) => {
        const old = drop.row;
        drop.row += drop.speed * passed;
        for (
          let row = Math.max(0, Math.ceil(old));
          row <= drop.row && row < rows;
          row++
        )
          heat[row * columns + column] = 1;
        if (drop.row - drop.long > rows) drop.row = -random() * rows * 0.4;
      });
      for (let i = 0; i < light.length; i++) {
        const column = i % columns;
        const row = Math.floor(i / columns);
        const drop = drops[column];
        const x = column + 0.5 - columns / 2;
        const y = (row + 0.5) * aspect - height / 2;
        const leaf = leafLight(x * cos + y * sin, y * cos - x * sin, 4);
        const behind = (drop.row - row) / drop.long;
        const trail = behind >= 0 && behind < 1 ? 1 - behind : 0;
        const code = flat.charCodeAt((drop.from + row) % flat.length);
        // The hand warms the letters, and those on the clover stay warm.
        const place = [column + 0.5, (row + 0.5) * aspect];
        const warm = Math.min(
          1,
          hand.near(...place, radius * 0.3) + rings.at(...place),
        );
        heat[i] = Math.max(heat[i], warm);
        if (leaf !== undefined && leaf > 0) {
          const value = clamp(leaf * (0.25 + 1.1 * heat[i]) + trail ** 6 * 0.6);
          grid.put(
            column,
            row,
            value * smooth(0, 1, time + 0.3),
            noiseAt(i) > 0.45 ? 0 : code > 32 ? code : 43,
          );
        } else if ((trail || warm > 0.08) && code > 32)
          grid.put(
            column,
            row,
            Math.max(trail && behind < 0.04 ? 0.8 : trail * 0.33, warm * 0.75),
            code,
            trail && behind < 0.04 ? plain : 0,
          );
      }
    };
    return playable(grid, draw, (seconds, taps) => {
      hand.move(seconds);
      rings.move(seconds, taps);
    });
  },
};
