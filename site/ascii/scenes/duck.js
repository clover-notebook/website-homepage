import { green, plain } from "../grid.js";
import { createForm, createSet, pose } from "../forms.js";
import { band, clamp, noiseAt, smooth, unfold } from "../math.js";

const code = "{};*()&#<>=";

// The rubber duck that listens to every bug, among bubbles of code.
export const duck = {
  seconds: 12,
  still: 2.5,
  create(grid) {
    const { columns, rows, aspect, height } = grid;
    const size = Math.min(columns * 0.42, height * 0.5);
    const set = createSet(grid);
    const rubber = createForm(0.5 / size)
      .surface(
        (u, v) => {
          const [a, b] = [u * Math.PI, v * Math.PI * 2];
          const x = -Math.cos(a);
          // The tail end is slimmer and points up.
          const tail = smooth(-0.35, -1, x);
          const r = Math.sin(a) ** 0.85 * (1 - 0.3 * tail);
          return [
            0.78 * x,
            0.32 -
              0.44 * r * Math.cos(b) * (Math.cos(b) > 0 ? 0.88 : 1) -
              0.4 * tail ** 1.6,
            0.5 * r * Math.sin(b),
          ];
        },
        { shade: 1.05 },
      )
      .ellipsoid([0.34, -0.36, 0], [0.39, 0.37, 0.36], { shade: 1.05 })
      .ellipsoid([0.28, -0.75, 0], [0.09, 0.05, 0.035])
      .ellipsoid([0.75, -0.34, 0], [0.19, 0.04, 0.17], {
        tone: plain,
        shade: 1.25,
      })
      .ellipsoid([0.72, -0.255, 0], [0.15, 0.035, 0.13], {
        tone: plain,
        shade: 0.75,
      })
      .done();
    const side = createForm(0.5 / size)
      .surface(
        (u, v) => {
          const [a, b] = [u * Math.PI, v * Math.PI * 2];
          const x = -Math.cos(a);
          return [
            0.4 * x,
            0.2 * Math.sin(a) * Math.sin(b) - 0.17 * smooth(0.1, -1, x),
            0.09 * Math.sin(a) * Math.cos(b),
          ];
        },
        {
          shade: (u, v) =>
            u < 0.55 && Math.abs((Math.sin(v * 6.2832) * 3) % 1) < 0.2
              ? 0.45
              : 1.1,
        },
      )
      .done();
    const eye = createForm(0.5 / size)
      .ellipsoid([0, 0, 0], [0.085, 0.105, 0.04], { shade: 0 })
      .done();
    return (time) => {
      const cx = columns / 2;
      const rock = Math.sin(time * 1.6);
      const water = height * 0.7;
      const lift = Math.sin(time * 1.6 + 0.9) * size * 0.03;
      set.look({
        x: cx,
        y: water - size * 0.35 + lift,
        size: size * unfold(time / 1),
        pitch: 0.14,
        yaw: 0.55 * Math.sin(time * 0.45) - 0.25,
        roll: 0.055 * rock,
        time,
      });
      set.draw(rubber, undefined, { shine: 0.6 });
      for (const z of [1, -1]) {
        set.draw(
          side,
          pose({
            x: -0.08,
            y: 0.22,
            z: z * 0.44,
            sz: z,
            roll:
              -0.1 + 0.07 * Math.max(0, Math.sin(time * 5)) * (time % 4 < 1.2),
          }),
        );
        const blink = clamp(Math.abs(((time + 1) % 3.1) - 0.1) * 9, 0.12);
        const at = pose({
          x: 0.52,
          y: -0.45,
          z: z * 0.29,
          yaw: z > 0 ? 0.5 : 2.64,
          sy: blink,
        });
        set.draw(eye, at, { shine: 0 });
        if (blink > 0.7)
          for (const i of [0, 1 / size])
            set.dot([i, -0.035, 0.05], 1, 64, plain, at, 0.05);
      }
      // The water covers the lower part and mirrors the light above it.
      const shown = smooth(0, 0.8, time);
      for (let row = Math.floor((water - 6) / aspect); row < rows; row++)
        for (let column = 0; column < columns; column++) {
          const x = (column + 0.5 - cx) / size;
          const y = (row + 0.5) * aspect;
          const line =
            water +
            Math.sin(x * 5 + time * 1.7) * size * 0.022 +
            Math.sin(x * 9 - time * 1.2) * size * 0.012;
          if (y < line) continue;
          const deep = (y - line) / size;
          const edge = smooth(1.55, 0.8, Math.abs(x)) * smooth(0.75, 0.2, deep);
          const wave = Math.sin(
            x * (15 - deep * 9) +
              time * 1.4 +
              Math.sin(deep * 22 - time * 2.2) * 2,
          );
          const mirror =
            band(x + 0.05 * Math.sin(deep * 40 + time * 3), 0.62) *
            band(deep - 0.1, 0.24);
          const top = band(deep, 0.02);
          const value =
            (0.07 +
              0.16 * clamp(wave) +
              0.28 * mirror * (0.6 + 0.4 * wave) +
              0.5 * top) *
            edge *
            shown;
          grid.put(
            column,
            row,
            value < 0.03 ? 0 : value,
            wave > 0.1 ? 126 : 45,
            top > 0.5 ? plain : green,
          );
        }
      // Bubbles rise, each with a piece of code, and burst.
      for (let i = 0; i < 9; i++) {
        const age = (time * 0.13 + noiseAt(i * 9) + i / 9) % 1;
        const far = (i % 2 ? 1 : -1) * (0.95 + 0.45 * noiseAt(i * 9 + 1));
        const x = Math.round(cx + size * (far + 0.06 * Math.sin(age * 12 + i)));
        const row = Math.floor((water - size * age * 1.35) / aspect);
        const value = shown * smooth(0, 0.08, age) * 0.85;
        const mark = code.charCodeAt(i % code.length);
        if (age > 0.94) {
          for (const [dx, dy] of [
            [-3, 0],
            [3, 0],
            [-2, -1],
            [2, -1],
            [-2, 1],
            [2, 1],
            [0, -2],
          ])
            grid.put(x + dx, row + dy, value * 0.6, dy ? 39 : 45, plain);
          continue;
        }
        grid.put(x, row, value, mark, plain);
        for (const [dx, dy, c] of [
          [-2, 0, 40],
          [2, 0, 41],
          [-1, -1, 46],
          [0, -1, 45],
          [1, -1, 46],
          [-1, 1, 39],
          [0, 1, 45],
          [1, 1, 39],
        ])
          grid.put(x + dx, row + dy, value * 0.6, c);
      }
    };
  },
};
