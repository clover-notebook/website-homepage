import { green, plain } from "../grid.js";
import { createForm, createSet, drawLeaf, pose } from "../forms.js";
import { band, clamp, noiseAt, smooth, unfold } from "../math.js";

// A snail travels along a stem, past one clover after another.
export const snail = {
  seconds: 12,
  still: 3,
  create(grid) {
    const { columns, aspect, height } = grid;
    const size = Math.min(columns * 0.4, height * 0.5);
    const spacing = 0.5 / size;
    const set = createSet(grid);
    const turns = Math.PI * 5.5;
    const shell = createForm(spacing)
      .surface(
        (u, v) => {
          // Each round is a fixed share smaller, as in real shells.
          const angle = u * turns;
          const far = 0.36 * Math.exp(-0.165 * angle);
          const thick = 0.53 * far;
          const around = v * Math.PI * 2;
          const r = far + thick * Math.cos(around);
          return [
            Math.cos(angle + 0.9) * r,
            Math.sin(angle + 0.9) * r,
            thick * 1.25 * Math.sin(around) + 0.02 * angle,
          ];
        },
        {
          tone: (u, v) =>
            Math.abs(((v + 0.75) % 1) - 0.5) < 0.09 ? plain : green,
          shade: (u, v) =>
            (1.1 + 0.22 * Math.sin(u * turns * 9)) *
            (0.3 + 0.8 * Math.sin(v * Math.PI * 2) ** 2),
        },
      )
      .done();
    const smoothPath = (points) => (t) => {
      const at = t * (points.length - 1);
      const i = Math.min(points.length - 2, Math.floor(at));
      const f = at - i;
      const p = (n) => points[clamp(n, 0, points.length - 1)];
      return [0, 1, 2].map((k) => {
        const [a, b, c, d] = [p(i - 1)[k], p(i)[k], p(i + 1)[k], p(i + 2)[k]];
        return (
          b +
          0.5 *
            f *
            (c -
              a +
              f * (2 * a - 5 * b + 4 * c - d + f * (3 * (b - c) + d - a)))
        );
      });
    };
    const body = createForm(spacing)
      .tube(
        smoothPath([
          [-1.02, 0.5, 0],
          [-0.6, 0.46, 0],
          [0, 0.42, 0],
          [0.45, 0.4, 0],
          [0.72, 0.2, 0],
          [0.86, 0.02, 0],
          [0.98, -0.02, 0],
        ]),
        (t) => 0.02 + 0.125 * Math.sin(Math.PI * clamp(0.04 + t * 0.9)) ** 0.6,
        { shade: (t, v) => 1.05 + 0.2 * Math.sin(t * 60) * Math.sin(v * 40) },
      )
      .ellipsoid([0.92, -0.01, 0], [0.13, 0.11, 0.1], { shade: 1.2 })
      .done();
    const stalk = createForm(spacing)
      .tube((t) => [0.07 * t * t, -0.36 * t, 0], 0.022, { shade: 0.9 })
      .ellipsoid([0.07, -0.38, 0], [0.05, 0.05, 0.05], {
        tone: plain,
        shade: 1.3,
      })
      .done();
    const feeler = createForm(spacing)
      .tube((t) => [0.13 * t, 0.05 * t, 0], 0.018)
      .done();
    return (time) => {
      const shown = smooth(0, 1, time);
      const ground = height * 0.72;
      const travelled = time * size * 0.13;
      const bow = (x) =>
        ground + ((x - columns / 2) / columns) ** 2 * size * 0.16;
      // Clovers behind the snail move slower than the ones before it.
      const clovers = (speed, every, tall, light, from) => {
        const shift = travelled * speed;
        for (
          let i = Math.floor(shift / every) - 1;
          i * every - shift < columns + every;
          i++
        ) {
          const x = (i + 0.3 + noiseAt(i * 7 + from) * 0.5) * every - shift;
          const high = tall * (0.6 + 0.6 * noiseAt(i * 7 + from + 1)) * shown;
          const sway = Math.sin(time * 1.1 + i) * 1.5;
          const base = bow(x);
          for (let y = 0; y < high; y += aspect * 0.8)
            grid.put(
              Math.round(x + sway * (y / high) ** 2),
              Math.floor((base - y) / aspect),
              0.4 * light,
              124,
            );
          drawLeaf(grid, {
            x: x + sway,
            y: base - high,
            radius:
              size * 0.17 * (0.7 + 0.5 * noiseAt(i * 7 + from + 2)) * shown,
            turn: i * 2 + sway * 0.05,
            hearts: noiseAt(i * 7 + from + 3) > 0.75 ? 4 : 3,
            light,
            gap: 1.5,
          });
        }
      };
      clovers(0.55, size * 0.8, size * 0.85, 0.36, 3);
      for (let column = 0; column < columns; column++)
        for (let layer = 0; layer < 5; layer++) {
          const place = column + Math.floor(travelled);
          const bright = [0.62, 0.42, 0.26, 0.15, 0.08][layer];
          grid.put(
            column,
            Math.floor(bow(column) / aspect) + layer,
            bright * (0.7 + 0.5 * noiseAt(place * 5 + layer)) * shown,
          );
        }
      const stretch = Math.sin(time * 2.4);
      set.look({
        x: columns / 2 - size * 0.05,
        y: bow(columns / 2) - size * 0.55,
        size: size * unfold(time / 1),
        pitch: 0.12,
        yaw: -0.2 + 0.12 * Math.sin(time * 0.5),
        time,
      });
      set.draw(body, pose({ sx: 1 + 0.035 * stretch }));
      set.draw(
        shell,
        pose({
          x: -0.12 - 0.02 * stretch,
          y: -0.1 + 0.012 * stretch,
          roll: 0.05 * stretch,
          scale: 1.36,
        }),
      );
      for (const side of [1, -1]) {
        set.draw(
          stalk,
          pose({
            x: 0.93,
            y: -0.07,
            z: side * 0.06,
            roll: 0.1 + 0.16 * Math.sin(time * 1.3 + side) + side * 0.12,
            sy: 0.9 + 0.12 * Math.sin(time * 0.9 + side),
          }),
        );
        set.draw(
          feeler,
          pose({
            x: 1.0,
            y: 0.04,
            z: side * 0.05,
            roll: 0.25 * Math.sin(time * 2 + side),
          }),
        );
      }
      clovers(1.35, size * 1.15, size * 0.12, 0.85, 90);
    };
  },
};
