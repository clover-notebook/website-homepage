import { green, plain } from "../grid.js";
import { createForm, createSet, join, pose } from "../forms.js";
import { band, clamp, noiseAt, smooth, unfold } from "../math.js";

// The plates of the shell: five along the middle, and four on each side.
const plates = [
  [-0.62, 0],
  [-0.3, 0],
  [0, 0],
  [0.3, 0],
  [0.58, 0],
];
for (const side of [1, -1])
  for (const x of [-0.46, -0.16, 0.15, 0.44]) plates.push([x, side * 0.36]);

/** 0 on the line between two plates, up to 1 inside of one. */
function plate(x, z) {
  let [first, second] = [9, 9];
  for (const [px, pz] of plates) {
    const far = Math.hypot(x - px, z - pz);
    if (far < first) [first, second] = [far, first];
    else if (far < second) second = far;
  }
  return clamp((second - first) / 0.13);
}

// A sea turtle glides through the water with slow beats.
export const turtle = {
  seconds: 12,
  still: 2.4,
  create(grid) {
    const { columns, rows, height } = grid;
    const size = Math.min(columns * 0.36, height * 0.46);
    const spacing = 0.5 / size;
    const set = createSet(grid);
    const shell = createForm(spacing)
      .surface(
        (u, v) => {
          const [down, turn] = [(u * Math.PI) / 2, v * Math.PI * 2];
          const r = Math.sin(down);
          const narrow = 1 - 0.13 * Math.cos(turn + Math.PI);
          return [
            0.74 * r * Math.cos(turn),
            -0.32 * Math.cos(down),
            0.58 * r * Math.sin(turn) * narrow,
          ];
        },
        {
          open: true,
          tone: (u) => (u > 0.86 ? plain : green),
          shade: (u, v) => {
            if (u > 0.86) return 0.5 + 0.4 * (Math.sin(v * 130) > -0.6);
            const r = Math.sin((u * Math.PI) / 2);
            const inside = plate(
              0.74 * r * Math.cos(v * 6.2832),
              0.58 * r * Math.sin(v * 6.2832),
            );
            return 0.12 + 1.1 * inside ** 0.7;
          },
        },
      )
      .ellipsoid([0, 0, 0], [0.7, 0.14, 0.54], { tone: plain, shade: 0.7 })
      .done();
    const spots = (u, v) =>
      0.55 +
      0.6 * smooth(0.1, 0.5, Math.abs(Math.sin(u * 19) * Math.sin(v * 19)));
    const head = createForm(spacing)
      .tube((t) => [t * 0.3, -0.03 * t, 0], 0.12, { tone: plain, shade: 0.75 })
      .ellipsoid([0.4, -0.05, 0], [0.21, 0.13, 0.145], { shade: spots })
      .ellipsoid([0.47, -0.08, 0.12], [0.04, 0.045, 0.03], {
        tone: plain,
        shade: 1.6,
      })
      .ellipsoid([0.47, -0.08, -0.12], [0.04, 0.045, 0.03], {
        tone: plain,
        shade: 1.6,
      })
      .done();
    const flipper = (long, wide) =>
      createForm(spacing)
        .surface(
          (u, v) => {
            const room =
              wide * Math.sin(Math.PI * clamp(0.12 + 0.88 * u) ** 0.8) ** 0.7;
            return [
              -0.8 * long * u ** 1.8 + (0.5 - v) * room,
              0.03 * Math.sin(v * Math.PI) * -1,
              u * long,
            ];
          },
          {
            open: true,
            shade: (u, v) =>
              v < 0.09 || v > 0.9 || u > 0.95
                ? 1.4
                : spots(u * long * 1.3, v * 0.9),
            tone: (u, v) => (v < 0.09 || v > 0.9 || u > 0.95 ? plain : green),
          },
        )
        .done();
    const [arm, foot] = [flipper(0.92, 0.36), flipper(0.4, 0.26)];
    return (time) => {
      const shown = smooth(0, 1.2, time);
      // Light from the surface falls in slanted bands, and motes drift by.
      for (let i = 0; i < 60; i++) {
        const x =
          (((noiseAt(i * 4) - time * (0.02 + 0.03 * noiseAt(i * 4 + 1))) % 1) +
            1) %
          1;
        grid.put(
          Math.floor(x * columns),
          Math.floor(noiseAt(i * 4 + 2) * rows),
          0.1 + 0.2 * noiseAt(i * 4 + 3),
          i % 5 ? 46 : 111,
        );
      }
      for (let row = 0; row < rows * 0.62; row++)
        for (let column = 0; column < columns; column++) {
          const across = (column + row * 0.9) / columns;
          const ray =
            Math.sin(across * 17 + time * 0.3) +
            Math.sin(across * 29 - time * 0.47);
          const value =
            0.15 * clamp(ray - 0.9) * (1 - row / rows / 0.62) * shown;
          if (value > 0.03 && noiseAt(row * columns + column) > 0.35)
            grid.put(column, row, value, 47);
        }
      const beat = Math.sin(time * 1.7);
      const glide = Math.sin(time * 1.7 - 0.8);
      set.look({
        x: columns / 2 + Math.sin(time * 0.4) * size * 0.1 - size * 0.05,
        y: height * 0.5 - glide * size * 0.05,
        size: size * unfold(time / 1.1),
        pitch: 0.72 + 0.12 * Math.sin(time * 0.5),
        yaw: 0.32 + 0.22 * Math.sin(time * 0.35),
        roll: -0.16 + 0.06 * glide,
        time,
      });
      set.draw(shell);
      set.draw(
        head,
        pose({
          x: 0.62,
          y: -0.02,
          scale: 1.2,
          yaw: 0.18 * Math.sin(time * 0.7),
          roll: -0.08 * glide,
        }),
      );
      for (const side of [1, -1]) {
        const mirror = pose({ sz: side });
        // The front limbs twist, so that they push on the way down.
        set.draw(
          arm,
          join(
            mirror,
            pose({
              x: 0.42,
              y: 0.02,
              z: 0.42,
              pitch: 0.12 + 0.5 * beat,
              yaw: 0.1 - 0.22 * glide,
              roll: 0.35 * glide,
            }),
          ),
        );
        set.draw(
          foot,
          join(
            mirror,
            pose({
              x: -0.5,
              y: 0.03,
              z: 0.34,
              pitch: 0.2 * Math.sin(time * 1.7 + 1.5),
              yaw: -0.55,
            }),
          ),
        );
      }
      for (let i = 0; i < 7; i++) {
        const age = (time * 0.4 + i / 7) % 1;
        const from = set.spot([1.1, -0.15, 0]);
        const column =
          from.column -
          Math.round(age * size * 0.5 + Math.sin(age * 9 + i) * 2);
        grid.put(
          column,
          from.row - Math.round(age * rows * 0.36),
          0.7 * (1 - age) * shown,
          age < 0.4 ? 46 : 111,
          plain,
        );
      }
      // The brightest plate glints as the light passes.
      const { column, row } = set.spot([0.1, -0.31, 0]);
      const glint = band((time % 4.1) - 2, 0.12);
      if (glint > 0.3) grid.put(column, row, glint, 42, plain);
    };
  },
};
