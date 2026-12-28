import { leafLight } from "../leaf.js";
import { band, clamp, unfold } from "../math.js";
import { createAir, createHand, createRings, playable } from "../play.js";

const strokes = ["-", "\\", "|", "/"].map((character) =>
  character.charCodeAt(0),
);

// A tree that calls itself for every branch, with a clover at each end.
export const tree = {
  seconds: 12,
  still: 7,
  create(grid, random) {
    const { columns, rows, aspect, height } = grid;
    const scale = Math.min(height, columns * 0.95);
    const branches = [];
    const grow = (parent, angle, length, depth, start) => {
      const branch = {
        parent,
        angle,
        length,
        depth,
        start,
        takes: 0.55,
        phase: random() * 6,
      };
      branches.push(branch);
      if (!depth) return;
      const count = depth > 2 && random() < 0.35 ? 3 : 2;
      for (let i = 0; i < count; i++) {
        const side = count === 2 ? i * 2 - 1 : i - 1;
        grow(
          branch,
          side * (0.36 + random() * 0.24),
          length * (0.7 + random() * 0.12),
          depth - 1,
          start + 0.48,
        );
      }
    };
    const depth = 4;
    grow(null, 0, scale * 0.26, depth, 0);
    const drawLeaf = (x, y, radius, turn, shade) => {
      const [c, s] = [Math.cos(turn) / radius, Math.sin(turn) / radius];
      for (
        let row = Math.floor((y - radius) / aspect);
        row <= (y + radius) / aspect;
        row++
      )
        for (
          let column = Math.floor(x - radius);
          column <= x + radius;
          column++
        ) {
          const dx = column + 0.5 - x;
          const dy = (row + 0.5) * aspect - y;
          const value = leafLight(
            dx * c + dy * s,
            dy * c - dx * s,
            4,
            1.2 / radius,
          );
          if (value !== undefined)
            grid.put(column, row, value < 0 ? 0 : clamp(value * shade));
        }
    };
    const hand = createHand(grid);
    const air = createAir(grid, { stiff: 34, damped: 0.25 });
    const rings = createRings(grid);
    const draw = (time) => {
      const ends = [];
      for (const branch of branches) {
        const grown = clamp((time - branch.start) / branch.takes);
        const from = branch.parent?.end ?? {
          x: columns / 2,
          y: height - 1,
          angle: -Math.PI / 2,
        };
        const wind =
          Math.sin(time * 1.2 + from.x * 0.03) *
          0.035 *
          (depth - branch.depth + 0.4);
        const [dx, dy] = air.at(from.x, from.y);
        const pushed =
          (dy * Math.cos(from.angle) - dx * Math.sin(from.angle)) *
          0.024 *
          (depth - branch.depth + 0.4);
        const angle = from.angle + branch.angle + wind + pushed;
        const length = branch.length * grown;
        branch.end = {
          x: from.x + Math.cos(angle) * length,
          y: from.y + Math.sin(angle) * length,
          angle,
        };
        if (!grown) continue;
        const thick = Math.max(0, branch.depth - 1) * scale * 0.006;
        const stroke =
          strokes[((Math.round(angle / (Math.PI / 4)) % 4) + 4) % 4];
        for (let i = 0; i < length; i += 0.5) {
          const x = from.x + Math.cos(angle) * i;
          const row = Math.floor((from.y + Math.sin(angle) * i) / aspect);
          for (let side = -thick; side <= thick; side++) {
            const lit = 0.34 + (thick ? 0.16 * (-side / thick) : 0.08);
            const fresh = grown < 1 ? band(length - i, 4) : 0;
            const sap = band(
              (((time * 0.32) % 1.3) -
                (depth - branch.depth + i / branch.length) / (depth + 1)) *
                6,
              0.5,
            );
            grid.put(
              Math.round(x + side),
              row,
              clamp(lit + 0.6 * fresh + 0.45 * sap),
              thick > 1 ? 0 : stroke,
            );
          }
        }
        if (!branch.depth && grown === 1) ends.push(branch);
      }
      for (const { end, start, takes, phase } of ends) {
        const open = unfold(clamp((time - start - takes) / 0.7));
        const radius = scale * 0.088 * open;
        if (radius < 1) continue;
        const flash = band(
          ((end.x + end.y) / (columns + height)) * 1.4 - ((time * 0.4) % 1.7),
          0.08,
        );
        drawLeaf(
          end.x,
          end.y,
          radius,
          phase + Math.sin(time + phase) * 0.2,
          0.95 +
            flash +
            0.35 * hand.near(end.x, end.y, scale * 0.16) +
            rings.at(end.x, end.y),
        );
      }
      for (let column = 0; column < columns; column++)
        grid.put(column, rows - 1, 0.22, column % 3 ? 95 : 46);
    };
    return playable(grid, draw, (seconds, taps) => {
      hand.move(seconds);
      air.move(seconds, taps);
      rings.move(seconds, taps);
    });
  },
};
