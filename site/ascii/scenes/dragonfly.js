import { plain } from "../grid.js";
import { createForm, createSet, drawLeaf, join, pose } from "../forms.js";
import { band, clamp, smooth, unfold } from "../math.js";

/** One wing from the body outward. `long` is how far, `wide` how broad. */
function wing(spacing, long, wide) {
  return createForm(spacing)
    .surface(
      (u, v) => {
        const room =
          wide * Math.sin(Math.PI * clamp(0.06 + u * 0.93) ** 0.8) ** 0.55;
        return [
          u * long,
          (v - 0.32) * room + 0.05 * u * u,
          0.04 * Math.sin(u * 3),
        ];
      },
      {
        open: true,
        tone: plain,
        shade: (u, v) => {
          if (u > 0.8 && u < 0.88 && v < 0.22) return 1.5;
          const cell = Math.max(
            band(((u * 13) % 1) - 0.5, 0.16),
            band(((v * 4 + u * 1.5) % 1) - 0.5, 0.16),
          );
          return v < 0.12 || v > 0.93 || u > 0.97 ? 0.85 : 0.12 + 0.42 * cell;
        },
      },
    )
    .done();
}

// A dragonfly hovers, darts to another place and hovers again.
export const dragonfly = {
  seconds: 11,
  still: 2,
  create(grid, random) {
    const { columns, height } = grid;
    const size = Math.min(columns * 0.33, height * 0.43);
    const spacing = 0.5 / size;
    const set = createSet(grid);
    const front = wing(spacing, 1.12, 0.3);
    const rear = wing(spacing, 1.02, 0.38);
    const body = createForm(spacing)
      .ellipsoid([0, -0.2, 0], [0.17, 0.27, 0.17], {
        shade: (u, v) => 1.1 + 0.3 * Math.sin(u * 20 + Math.sin(v * 12)),
      })
      .ellipsoid([0, -0.47, 0], [0.09, 0.07, 0.08])
      .ellipsoid([-0.085, -0.5, 0.03], [0.1, 0.105, 0.09], {
        tone: plain,
        shade: 1.4,
      })
      .ellipsoid([0.085, -0.5, 0.03], [0.1, 0.105, 0.09], {
        tone: plain,
        shade: 1.4,
      })
      .done();
    const tail = createForm(spacing)
      .tube(
        (t) => [0, t * 1.08, 0],
        (t) => 0.085 - 0.025 * Math.sin(t * 3) + (t > 0.86 ? 0.015 : 0),
        {
          tone: (t) => (t > 0.7 && t < 0.82 ? plain : 0),
          shade: (t) => ((t * 9) % 1 < 0.14 ? 0.3 : 1.4),
        },
      )
      .done();
    const leaves = Array.from({ length: 9 }, () => ({
      x: random(),
      y: random(),
      radius: size * (0.05 + random() * 0.07),
      turn: random() * 6,
      hearts: random() < 0.3 ? 4 : 3,
    }));
    const places = [
      [0, 0],
      [0.13, -0.09],
      [-0.12, 0.05],
      [0.04, 0.08],
    ];
    return (time) => {
      for (const { x, y, radius, turn, hearts } of leaves)
        drawLeaf(grid, {
          x:
            columns / 2 +
            (x * 2 - 1) * size * 1.3 +
            Math.sin(time * 0.6 + turn) * 3,
          y: height / 2 + (((y + time * 0.05) % 1.1) * 2 - 1.1) * size,
          radius: radius * smooth(0, 1, time),
          turn: turn + time * 0.4,
          hearts,
          light: 0.42,
        });
      const part = Math.max(0, time) / 2.6;
      const leg = Math.floor(part);
      const move = smooth(0.78, 1, part - leg);
      const [from, to] = [places[leg % 4], places[(leg + 1) % 4]];
      const at = (i) => from[i] + (to[i] - from[i]) * move;
      const lean = (to[0] - from[0]) * Math.sin(Math.PI * move);
      set.look({
        x: columns / 2 + at(0) * size * 2 + Math.sin(time * 2.1) * size * 0.02,
        y: height * 0.44 + at(1) * size + Math.sin(time * 1.7) * size * 0.03,
        size: size * unfold(time / 0.9),
        pitch: -0.45 + 0.1 * Math.sin(time * 0.7),
        yaw: 0.35 * Math.sin(time * 0.5),
        roll: 0.5 + lean * 1.6,
        time,
      });
      set.draw(body);
      set.draw(
        tail,
        pose({
          y: 0,
          roll: 0.09 * Math.sin(time * 1.3),
          pitch: 0.12 * Math.sin(time * 1.9),
        }),
      );
      for (const side of [1, -1])
        for (const [points, y, sweep, phase] of [
          [front, -0.26, -0.2, 0],
          [rear, -0.1, 0.14, 1.9],
        ]) {
          const beat = 0.36 * Math.sin(time * 15 + phase);
          set.draw(
            points,
            join(
              pose({ sx: side }),
              pose({ x: 0.08, y, z: 0.05, yaw: beat - 0.1, roll: sweep }),
            ),
            { shine: 0.4 },
          );
        }
    };
  },
};
