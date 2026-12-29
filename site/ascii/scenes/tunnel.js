import { plain } from "../grid.js";
import { leafLight } from "../leaf.js";
import { band, clamp, smooth } from "../math.js";
import { flat } from "../snippet.js";
import { createHand, createVisitor, playable } from "../play.js";

// It fills the whole picture, so it moves more calmly than the others.
const pace = 0.35;

// A flight through a tunnel whose walls are C code, toward a clover.
export const tunnel = {
  seconds: 14,
  still: 8.5,
  create(grid, random) {
    const { columns, rows, aspect, height } = grid;
    const size = Math.min(columns, height * 1.2) * 0.5;
    const way = random() < 0.5 ? 1 : -1;
    const around = 150;
    const hand = createHand(grid);
    const visitor = createVisitor(hand, { part: 0.75, stiff: 9, damped: 0.9 });
    // It flies faster while it is held, and for a moment after a tap.
    let boost = 0;
    let flown = 0;
    const draw = (seconds) => {
      const shown = smooth(0, 1.2, seconds);
      const time = seconds * pace;
      const cx =
        columns / 2 + Math.sin(time * 0.7) * columns * 0.06 + visitor.x;
      const cy = height / 2 + Math.cos(time * 0.9) * height * 0.05 + visitor.y;
      const pulse = 1 + 0.05 * Math.sin(time * 3);
      for (let row = 0; row < rows; row++)
        for (let column = 0; column < columns; column++) {
          const x = (column + 0.5 - cx) / size;
          const y = ((row + 0.5) * aspect - cy) / size;
          const r = Math.hypot(x, y);
          const leaf = leafLight(
            (x * Math.cos(time * 0.6) + y * Math.sin(time * 0.6)) /
              (0.27 * pulse),
            (y * Math.cos(time * 0.6) - x * Math.sin(time * 0.6)) /
              (0.27 * pulse),
            4,
            0.12,
          );
          if (leaf !== undefined) {
            grid.put(column, row, leaf < 0 ? 0 : clamp(leaf * 1.25) * shown);
            continue;
          }
          const depth = 1 / (r + 0.04);
          const travelled = depth * 9 + (time + flown) * 9;
          const angle =
            Math.atan2(y, x) / (Math.PI * 2) +
            0.5 +
            way * (time * 0.03 + depth * 0.02);
          const ring = Math.floor(travelled);
          const place = Math.floor(((angle % 1) + 1) * around) % around;
          const character = flat.charCodeAt((ring * 37 + place) % flat.length);
          if (character === 32) continue;
          const fog = clamp((r - 0.1) * 1.15);
          const flash = band(
            ((travelled - (time + flown) * 18) / 14) % 1,
            0.12,
          );
          const rib = ring % 6 === 0;
          grid.put(
            column,
            row,
            clamp(0.05 + fog * (rib ? 0.75 : 0.36) + 0.4 * flash * fog) * shown,
            character,
            rib ? plain : 0,
          );
        }
    };
    return playable(grid, draw, (seconds, taps) => {
      hand.move(seconds);
      visitor.move(seconds, columns / 2, height / 2);
      if (taps.length) boost = 2.4;
      boost +=
        ((grid.pointer.held ? 2 : 0) - boost) * (1 - Math.exp(-seconds * 1.8));
      flown += seconds * boost * pace;
    });
  },
};
