import { green, plain } from "../grid.js";
import { noiseAt, unfold } from "../math.js";
import { drawSolid } from "../solid.js";

/** Fills a folded piece of paper with points that share one normal. */
function sheet(values, a, b, c, spacing, tone) {
  const u = b.map((n, i) => n - a[i]);
  const v = c.map((n, i) => n - a[i]);
  const normal = [
    u[1] * v[2] - u[2] * v[1],
    u[2] * v[0] - u[0] * v[2],
    u[0] * v[1] - u[1] * v[0],
  ];
  const length = Math.hypot(...normal) || 1;
  const [nx, ny, nz] = normal.map((n) => n / length);
  const across = Math.ceil(Math.hypot(...u) / spacing);
  const down = Math.ceil(Math.hypot(...v) / spacing);
  for (let i = 0; i <= across; i++)
    for (let j = 0; j <= down * (1 - i / across); j++) {
      const [s, t] = [i / across, j / down];
      const point = a.map((n, axis) => n + u[axis] * s + v[axis] * t);
      // Paper has two sides, and light falls on both.
      values.push(...point, nx, ny, nz, tone);
      values.push(...point, -nx, -ny, -nz, tone);
    }
}

// A folded paper bird flies with slow beats of its wings.
export const bird = {
  name: "Paper bird",
  seconds: 11,
  still: 2.6,
  create(grid) {
    const { columns, rows, aspect, height } = grid;
    const size = Math.min(columns * 0.4, height * 0.45);
    const spacing = 0.6 / size;
    const depths = new Float32Array(columns * rows);
    const body = [];
    for (const side of [1, -1]) {
      const back = [-0.02, -0.1, side * 0.1];
      const belly = [0, 0.3, 0];
      sheet(body, back, belly, [0.44, -0.06, 0], spacing, green);
      sheet(body, back, belly, [-0.42, -0.04, 0], spacing, green);
      // The neck with its head, and the tail.
      sheet(
        body,
        [0.18, 0.16, side * 0.03],
        [0.46, 0, 0],
        [0.86, -0.56, 0],
        spacing,
        green,
      );
      sheet(
        body,
        [0.86, -0.56, 0],
        [0.74, -0.44, side * 0.03],
        [1.06, -0.4, 0],
        spacing,
        plain,
      );
      sheet(
        body,
        [-0.2, 0.14, side * 0.03],
        [-0.44, -0.02, 0],
        [-1, -0.5, 0],
        spacing,
        green,
      );
    }
    return (time) => {
      depths.fill(-Infinity);
      // Streaks of wind pass behind it.
      for (let i = 0; i < 16; i++) {
        const row = Math.floor((0.08 + 0.84 * noiseAt(i * 7)) * rows);
        const speed = 0.1 + 0.12 * noiseAt(i * 7 + 1);
        const start = 1.2 - ((noiseAt(i * 7 + 2) + time * speed) % 1) * 1.5;
        const long = 5 + 14 * noiseAt(i * 7 + 3);
        for (let j = 0; j < long; j++)
          grid.put(
            Math.floor(start * columns + j),
            row,
            0.3 * Math.sin((Math.PI * (j + 0.5)) / Math.ceil(long)),
            45,
          );
      }
      const beat = Math.sin(time * 2.6);
      const values = [];
      const lift = 0.12 + 0.6 * beat;
      // The outer half of a wing follows a little later.
      const bend = 0.12 + 0.6 * Math.sin(time * 2.6 - 0.7);
      for (const side of [1, -1]) {
        const front = [0.4, -0.06, 0];
        const rear = [-0.36, -0.05, 0];
        const elbow = (x) => [
          x,
          -0.06 - Math.sin(lift) * 0.56,
          side * Math.cos(lift) * 0.56,
        ];
        const [a, b] = [elbow(0.3), elbow(-0.2)];
        const tip = [
          -0.14,
          a[1] - Math.sin(bend) * 0.62,
          a[2] + side * Math.cos(bend) * 0.62,
        ];
        sheet(values, front, rear, a, spacing, green);
        sheet(values, b, a, rear, spacing, green);
        sheet(values, a, b, tip, spacing, plain);
      }
      const view = {
        x: columns / 2 + Math.sin(time * 0.5) * columns * 0.04,
        y: height * (0.54 + 0.03 * Math.sin(time * 0.9) - 0.02 * beat),
        size: size * unfold(time / 1.1),
        spin: -0.55 + 0.25 * Math.sin(time * 0.4),
        tilt: 0.95 + 0.1 * Math.sin(time * 0.6),
        roll: -0.08 + 0.06 * Math.sin(time * 0.7),
        time,
      };
      drawSolid(grid, depths, body, view);
      drawSolid(grid, depths, values, view);
    };
  },
};
