import { green, plain } from "../grid.js";
import { leafLight } from "../leaf.js";
import { clamp, noiseAt, smooth, unfold } from "../math.js";
import { drawSolid, stride } from "../solid.js";
import { createHand, createVisitor, playable } from "../play.js";

/** One wing as points, from the body outward along x. */
function wing(spacing) {
  const values = [];
  const inside = (x, y) => {
    // The upper and the lower part of the wing are two leaning drops.
    const part = (angle, long, wide) => {
      const [c, s] = [Math.cos(angle), Math.sin(angle)];
      const along = (x * c + y * s) / long;
      const across = (y * c - x * s) / wide;
      if (along <= 0 || along >= 1) return 0;
      const room = Math.sin(Math.PI * along ** 1.7) ** 0.7 || 0;
      return clamp(1 - Math.abs(across) / room);
    };
    return [part(-0.72, 1.08, 0.36), part(0.62, 0.8, 0.3)];
  };
  for (let x = 0; x < 1.1; x += spacing)
    for (let y = -1.1; y < 0.9; y += spacing) {
      const [upper, lower] = inside(x, y);
      const depth = Math.max(upper, lower);
      if (depth <= 0.02) continue;
      const angle = Math.atan2(y, x);
      const vein = Math.abs(Math.sin(angle * 9)) * Math.hypot(x, y) < 0.05;
      const spot =
        Math.hypot(x - 0.62, y + 0.54) < 0.1 ||
        Math.hypot(x - 0.45, y - 0.32) < 0.075;
      const pale = depth < 0.07 || spot;
      if (vein && !pale) continue;
      const bend = 0.16 * x * x;
      for (const face of [1, -1])
        values.push(
          x,
          y,
          bend,
          (-0.3 * x - 0.25 * vein) * face,
          0.12 * y * face,
          0.92 * face,
          pale ? plain : green,
        );
    }
  return values;
}

// A butterfly beats its wings above a drifting field of clover.
export const butterfly = {
  seconds: 11,
  still: 2.1,
  create(grid) {
    const { columns, rows, aspect, height } = grid;
    const size = Math.min(columns * 0.36, height * 0.4);
    const right = new Float32Array(wing(0.6 / size));
    const points = new Float32Array(right.length * 2);
    const depths = new Float32Array(columns * rows);
    const hand = createHand(grid);
    const visitor = createVisitor(hand, { stiff: 9 });
    // Its wings beat faster while it flies to the hand.
    let beats = 0;
    let home = [columns / 2, height * 0.44];
    const draw = (time) => {
      depths.fill(-Infinity);
      // The ground passes below, darker toward the back.
      for (let row = Math.ceil(rows * 0.66); row < rows; row++) {
        const near = (row / rows - 0.6) / 0.4;
        const z = 9 / near;
        for (let column = 0; column < columns; column++) {
          const x = ((column - columns / 2) / size) * z * 0.12 + time * 0.8;
          const y = z * 0.36 + time * 1.4;
          const cell = Math.floor(x) * 131 + Math.floor(y) * 17;
          const turn = noiseAt(cell) * 6;
          const dx = (x - Math.floor(x) - 0.5) * 2.1;
          const dy = (y - Math.floor(y) - 0.5) * 2.1;
          const leaf = leafLight(
            dx * Math.cos(turn) + dy * Math.sin(turn),
            dy * Math.cos(turn) - dx * Math.sin(turn),
            noiseAt(cell + 5) > 0.7 ? 4 : 3,
          );
          grid.put(
            column,
            row,
            (leaf > 0 ? leaf * 0.62 : 0.05) * near ** 0.8 * smooth(0, 1, time),
            leaf > 0 ? 0 : 46,
          );
        }
      }
      // Quick beats, then a glide.
      const beat =
        Math.sin(time * 5.2 + beats) * (0.6 + 0.4 * Math.sin(time * 0.9));
      const fold = 0.32 + 0.62 * beat;
      const [c, s] = [Math.cos(fold), Math.sin(fold)];
      for (let i = 0; i < right.length; i += stride)
        for (const side of [1, -1]) {
          const at = i + (side < 0 ? right.length : 0);
          const x = right[i] * c - right[i + 2] * s;
          const z = right[i] * s + right[i + 2] * c;
          const nx = right[i + 3] * c - right[i + 5] * s;
          const nz = right[i + 3] * s + right[i + 5] * c;
          points[at] = (x + 0.03) * side;
          points[at + 1] = right[i + 1];
          points[at + 2] = z;
          points[at + 3] = nx * side;
          points[at + 4] = right[i + 4];
          points[at + 5] = nz;
          points[at + 6] = right[i + 6];
        }
      home = [
        columns / 2 + Math.sin(time * 0.8) * columns * 0.05,
        height * 0.44 + (Math.sin(time * 1.3) - beat * 0.5) * height * 0.03,
      ];
      const x = home[0] + visitor.x;
      const y = home[1] + visitor.y;
      const roll =
        Math.sin(time * 0.7) * 0.22 +
        clamp((visitor.vx / size) * 0.25, -0.5, 0.5);
      const grown = size * unfold(time / 1.1);
      drawSolid(grid, depths, points, {
        x,
        y,
        size: grown,
        roll,
        tilt: 0.42,
        spin: Math.sin(time * 0.6) * 0.35,
        time,
      });
      for (let i = -0.42; i < 0.5; i += 0.4 / size) {
        const across =
          (0.05 * Math.sqrt(clamp(1 - (i / 0.5) ** 2)) +
            (i < -0.3 ? 0.02 : 0)) *
          grown;
        for (let j = -across; j <= across; j++)
          grid.put(
            Math.round(x + j - i * roll * grown),
            Math.floor((y + i * grown * 0.9) / aspect),
            0.72 - (j / across || 0) * 0.25,
            0,
            plain,
          );
      }
      for (const side of [1, -1])
        for (let i = 0; i < 0.4; i += 0.5 / size)
          grid.put(
            Math.round(
              x + side * (i * i * 1.6 + 0.02) * grown + 0.42 * roll * grown,
            ),
            Math.floor((y - (0.4 + i) * grown * 0.9) / aspect),
            0.7,
            i > 0.36 ? 111 : side > 0 ? 47 : 92,
            plain,
          );
    };
    return playable(grid, draw, (seconds, taps) => {
      hand.move(seconds);
      visitor.move(seconds, ...home);
      for (const [x, y] of taps) {
        const side = Math.sign(home[0] + visitor.x - x) || 1;
        visitor.push(
          side * columns * 0.6,
          (y < height / 2 ? 1 : -1) * height * 0.7,
        );
      }
      const speed = Math.hypot(visitor.vx, visitor.vy);
      beats += seconds * Math.min(16, (speed / size) * 8);
    });
  },
};
