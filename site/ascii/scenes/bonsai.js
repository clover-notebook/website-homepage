import { green, plain } from "../grid.js";
import { createForm, createSet, pose } from "../forms.js";
import { band, clamp, noiseAt, smooth, unfold } from "../math.js";
import {
  createAir,
  createHand,
  createSparks,
  createSpin,
  playable,
} from "../play.js";

// Where each cushion of leaves is, how large, and when it opens.
const cushions = [
  [0.06, -1.0, 0, 0.42, 0.22, 2.4],
  [-0.6, -0.56, 0.08, 0.36, 0.16, 1.5],
  [0.64, -0.68, -0.05, 0.38, 0.17, 1.9],
  [-0.28, -0.82, -0.14, 0.33, 0.17, 2.1],
  [0.36, -0.92, 0.12, 0.3, 0.16, 2.3],
  [0.55, -0.3, 0.14, 0.25, 0.11, 1.3],
];

// A bonsai opens its blossoms, and the wind takes some of them.
export const bonsai = {
  seconds: 12,
  still: 6,
  create(grid, random) {
    const { columns, aspect, height } = grid;
    const size = Math.min(columns * 0.42, height * 0.45);
    const spacing = 0.5 / size;
    const set = createSet(grid);
    const trunk = (t) => [
      0.2 * Math.sin(t * 4.6 + 0.3) * (1 - t * 0.35) - 0.04,
      0.42 - 1.3 * t,
      0.05 * Math.sin(t * 5),
    ];
    const wood = createForm(spacing).tube(
      trunk,
      (t) => 0.14 * (1 - t) ** 0.8 + 0.035 + 0.1 * (1 - smooth(0, 0.14, t)),
      {
        tone: plain,
        shade: (t, v) =>
          0.65 + 0.28 * Math.sin(v * 38 + Math.sin(t * 25) * 1.5),
      },
    );
    for (const [x, y, z, rx, ,] of cushions) {
      const start = clamp((0.42 - y) / 1.3 - 0.22 - 0.1 * Math.abs(x));
      const from = trunk(start);
      wood.tube(
        (t) => [
          from[0] + (x - from[0]) * t,
          from[1] + (y + 0.05 - from[1]) * t ** 1.4 + 0.05 * Math.sin(t * 6),
          from[2] + (z - from[2]) * t,
        ],
        (t) => 0.055 - 0.035 * t,
        { tone: plain, shade: 0.6 + rx * 0.1 },
      );
    }
    const bark = wood.done();
    const pot = createForm(spacing)
      .surface(
        (u, v) => {
          const wide =
            u < 0.16 ? 0.62 : 0.57 - 0.13 * ((u - 0.16) / 0.84) ** 1.5;
          const [c, s] = [Math.cos(v * 6.2832), Math.sin(v * 6.2832)];
          // Between a circle and a box.
          const square = (Math.abs(c) ** 5 + Math.abs(s) ** 5) ** (-1 / 5);
          return [wide * square * c, 0.44 + 0.28 * u, wide * 0.58 * square * s];
        },
        { shade: (u) => (u > 0.16 && u < 0.24 ? 0.3 : 1), open: true },
      )
      .surface(
        (u, v) => {
          const [c, s] = [Math.cos(v * 6.2832), Math.sin(v * 6.2832)];
          const square = (Math.abs(c) ** 5 + Math.abs(s) ** 5) ** (-1 / 5);
          return [
            0.58 * u * square * c,
            0.45 - 0.04 * (1 - u),
            0.34 * u * square * s,
          ];
        },
        {
          open: true,
          shade: (u, v) =>
            0.3 + 0.3 * noiseAt(Math.floor(u * 40) * 97 + Math.floor(v * 90)),
        },
      )
      .done();
    const crowns = cushions.map(([, , , rx, ry], i) =>
      createForm(spacing)
        .surface(
          (u, v) => {
            const [a, b] = [u * Math.PI, v * Math.PI * 2];
            const bump =
              1 +
              0.1 * Math.sin(b * 5 + i) * Math.sin(a * 4) +
              0.06 * Math.sin(b * 11 + a * 9 + i);
            return [
              rx * bump * Math.sin(a) * Math.cos(b),
              -ry * bump * Math.cos(a) * (u > 0.5 ? 0.55 : 1),
              rx * 0.8 * bump * Math.sin(a) * Math.sin(b),
            ];
          },
          {
            tone: (u, v) =>
              noiseAt(
                Math.floor(u * 15) * 131 + Math.floor(v * 26) * 7 + i * 911,
              ) > 0.7
                ? plain
                : green,
            shade: (u, v) =>
              0.8 +
              0.6 *
                noiseAt(
                  Math.floor(u * 15) * 131 + Math.floor(v * 26) * 7 + i * 911,
                ),
          },
        )
        .done(),
    );
    const petals = Array.from({ length: 24 }, () => [
      random(),
      random(),
      random(),
      random() * 6,
    ]);
    const hand = createHand(grid);
    const air = createAir(grid, { stiff: 30, damped: 0.25 });
    const turner = createSpin(grid, { push: 0 });
    const fallen = createSparks(grid, {
      fall: 16,
      life: 3,
      codes: [42, 39, 45],
    });
    const crownsAt = cushions.map(() => [0, 0]);
    let since = 0;
    const draw = (time) => {
      const cx = columns / 2;
      const middle = height * 0.62;
      const wind = Math.sin(time * 0.8) + 0.4 * Math.sin(time * 1.9);
      set.look({
        x: cx,
        y: middle,
        size: size * unfold(time / 1),
        pitch: 0.16,
        yaw: 0.45 * Math.sin(time * 0.32) - 0.1 + turner.yaw,
        time,
      });
      set.draw(pot);
      set.draw(bark);
      cushions.forEach(([x, y, z, , , start], i) => {
        const open = unfold((time - start + 0.6) / 1.3);
        const spot = set.spot([x, y, z]);
        crownsAt[i] = [spot.column, spot.row * aspect];
        const [dx, dy] = air.at(...crownsAt[i]).map((n) => (0.6 * n) / size);
        if (open > 0.03)
          set.draw(
            crowns[i],
            pose({
              x: x + 0.012 * wind + dx * Math.cos(turner.yaw),
              y: y + 0.01 * Math.sin(time * 1.4 + i) + dy,
              z,
              roll: 0.03 * wind + dx,
              scale: open,
            }),
            { shine: 0.55 },
          );
      });
      for (const [a, b, c, phase] of petals) {
        const age = (time * (0.1 + 0.05 * b) + a) % 1;
        const [x, y] = cushions[Math.floor(c * 6)];
        const px =
          cx +
          size *
            (x +
              (b - 0.5) * 0.4 +
              age * (0.35 + 0.3 * b) +
              0.07 * Math.sin(age * 14 + phase));
        const py = middle + size * (y + 0.08 + age * (0.74 - y - 0.05));
        const value = smooth(3, 4, time) * Math.min(1, (1 - age) * 5, age * 8);
        const face = Math.abs(Math.cos(age * 16 + phase));
        if (value > 0.1)
          grid.put(
            Math.round(px),
            Math.floor(py / aspect),
            value * (0.4 + 0.5 * face),
            face > 0.7 ? 42 : face > 0.35 ? 39 : 45,
            b > 0.4 ? plain : green,
          );
      }
      fallen.draw();
      // The shadow of the pot on a table.
      const floor = Math.floor((middle + size * 0.79) / aspect);
      for (let x = -1.1; x < 1.1; x += 1 / size)
        for (let line = 0; line < 2; line++)
          grid.put(
            Math.round(cx + x * size),
            floor + line,
            (0.5 - line * 0.25) * band(x, 0.75) * smooth(0, 1, time),
            61 - line * 16,
          );
    };
    return playable(grid, draw, (seconds, taps, time) => {
      hand.move(seconds);
      air.move(seconds, taps);
      turner.move(seconds, taps);
      fallen.move(seconds);
      since += seconds;
      const { vx, vy, over } = grid.pointer;
      const shakes = over && Math.hypot(vx, vy) > size && since > 0.12;
      if (shakes) since = 0;
      crownsAt.forEach(([x, y], i) => {
        if (time < cushions[i][5] + 0.5) return;
        const wide = size * cushions[i][3];
        let many = shakes && hand.near(x, y, wide) > 0.4 ? 3 : 0;
        for (const tap of taps)
          many += 16 * band(Math.hypot(x - tap[0], y - tap[1]), wide * 1.3);
        if (many > 1)
          fallen.burst(x, y, {
            many: Math.round(many),
            speed: size * 0.5,
            wide: wide * 1.4,
          });
      });
    });
  },
};
