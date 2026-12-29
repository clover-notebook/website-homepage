import { green, plain } from "../grid.js";
import { createForm, createSet, drawLeaf } from "../forms.js";
import { band, clamp, noiseAt, smooth, unfold } from "../math.js";
import { createSpin, playable } from "../play.js";

const orbit = "for(;;){ spin(donut); }  ";

// The famous spinning donut of C, now with icing and sprinkles.
export const donut = {
  seconds: 12,
  still: 3,
  create(grid, random) {
    const { columns, height } = grid;
    const size = Math.min(columns * 0.44, height * 0.44);
    const set = createSet(grid);
    const [far, thick] = [0.62, 0.31];
    const drip = (v) =>
      0.06 * Math.sin(v * 6.2832 * 7) + 0.035 * Math.sin(v * 6.2832 * 11 + 1);
    const ring = (extra) => (u, v) => {
      const [a, b] = [u * 6.2832, v * 6.2832];
      const r = far + (thick + extra(u, v)) * Math.cos(a);
      return [
        r * Math.cos(b),
        -(thick + extra(u, v)) * Math.sin(a),
        r * Math.sin(b),
      ];
    };
    const form = createForm(0.5 / size)
      .surface(
        ring(() => 0),
        {
          shade: (u, v) =>
            0.62 + 0.12 * noiseAt(Math.floor(u * 40) * 77 + Math.floor(v * 90)),
        },
      )
      // The icing covers the top half, with drops along both edges.
      .surface(
        (u, v) => {
          const from = -0.02 - drip(v);
          const to = 0.52 + drip(v + 0.31);
          return ring(() => 0.035 * Math.min(1, 9 * Math.min(u, 1 - u)))(
            from + (to - from) * u,
            v,
          );
        },
        { open: true, tone: plain, shade: 0.72 },
      );
    for (let i = 0; i < 46; i++) {
      const [u, v, turn] = [0.05 + 0.4 * random(), random(), random() * 6.2832];
      const [a, b] = [Math.cos(turn) * 0.018, Math.sin(turn) * 0.018];
      form.tube(
        (t) =>
          ring(() => 0.05)(u + (t - 0.5) * 2 * a, v + (t - 0.5) * 2 * b * 0.8),
        0.022,
        { shade: 1.25 },
      );
    }
    const points = form.done();
    const leaves = Array.from({ length: 10 }, () => ({
      x: random(),
      y: random(),
      radius: 0.05 + 0.06 * random(),
      turn: random() * 6,
      hearts: random() < 0.4 ? 4 : 3,
    }));
    const turner = createSpin(grid, { push: 12 });
    const draw = (time) => {
      const [cx, cy] = [columns / 2, height / 2];
      const shown = smooth(0, 1, time);
      for (const { x, y, radius, turn, hearts } of leaves)
        drawLeaf(grid, {
          x: cx + (x - 0.5) * size * 3.2 + Math.sin(time + turn) * 2,
          y: ((y + time * 0.04) % 1.1) * height,
          radius: radius * size * shown,
          turn: turn + time * 0.5,
          hearts,
          light: 0.4,
        });
      set.look({
        x: cx,
        y: cy,
        size: size * unfold(time / 1.1),
        time,
        pitch: 0.85 + 0.55 * Math.sin(time * 0.55) + turner.pitch,
        yaw: time * 0.7 + turner.yaw,
        roll: 0.4 * Math.sin(time * 0.43),
      });
      set.draw(points, undefined, { shine: 0.5 });
      // Its program goes around it, in front and behind.
      set.look({ x: cx, y: cy, size, time, pitch: 0.3, roll: -0.25 });
      const reach = Math.min(1.24, (columns * 0.47) / size);
      const count =
        Math.floor((reach * size * 6.2832) / 2 / orbit.length) * orbit.length ||
        orbit.length;
      for (let i = 0; i < count * smooth(0.6, 2, time); i++) {
        const angle =
          -(i / count) * 6.2832 + time * 0.4 + 1.6 - turner.yaw * 0.4;
        const z = Math.sin(angle);
        const letter = orbit.charCodeAt(i % orbit.length);
        const { column, row } = set.spot([
          Math.cos(angle) * reach,
          0,
          z * reach,
        ]);
        if (letter === 32 || column < 0 || column >= columns) continue;
        if (z < 0 && grid.light[row * columns + column] > 0.02) continue;
        grid.put(
          column,
          row,
          clamp(
            0.3 +
              0.22 * (z + 1) +
              0.4 * band(((i / count + time * 0.2) % 1) - 0.5, 0.04),
          ),
          letter,
          z > 0 ? plain : green,
        );
      }
    };
    return playable(grid, draw, (seconds, taps) => {
      turner.move(seconds, taps);
    });
  },
};
