import { green, plain } from "../grid.js";
import { createForm, createSet } from "../forms.js";
import { leafLight } from "../leaf.js";
import { band, clamp, noiseAt, smooth, unfold } from "../math.js";
import { createAir, createHand, createVisitor, playable } from "../play.js";

// A hot-air balloon with a clover on it drifts between the clouds.
export const balloon = {
  seconds: 12,
  still: 3,
  create(grid, random) {
    const { columns, rows, aspect, height } = grid;
    const size = Math.min(columns * 0.44, height * 0.44);
    const set = createSet(grid);
    const outline = (u) => {
      const a = u * Math.PI * 0.86;
      return [
        0.66 * Math.sin(a) ** 0.95 * (1 - 0.1 * smooth(0.6, 1, u)),
        -0.42 - 0.62 * Math.cos(a) + 0.22 * smooth(0.55, 1, u),
      ];
    };
    const make = (spacing) =>
      createForm(spacing)
        .surface(
          (u, v) => {
            const [r, y] = outline(u);
            const puff = 1 + 0.025 * Math.abs(Math.sin(v * Math.PI * 12));
            return [
              r * puff * Math.sin(v * 6.2832),
              y,
              r * puff * Math.cos(v * 6.2832),
            ];
          },
          {
            open: true,
            tone: (u, v) => {
              const turn = ((v * 2 + 0.5) % 1) - 0.5;
              const [r, y] = outline(u);
              const leaf = leafLight(
                (Math.sin(turn * 3.1416) * r) / 0.42,
                (y + 0.46) / 0.42,
                4,
                0.1,
              );
              if (leaf !== undefined) return leaf > 0 ? plain : green;
              return u > 0.84 || u < 0.1 ? plain : green;
            },
            shade: (u, v) => {
              const turn = ((v * 2 + 0.5) % 1) - 0.5;
              const [r, y] = outline(u);
              const leaf = leafLight(
                (Math.sin(turn * 3.1416) * r) / 0.42,
                (y + 0.46) / 0.42,
                4,
                0.1,
              );
              if (leaf !== undefined) return leaf > 0 ? 0.7 + 0.7 * leaf : 0.2;
              const seam =
                Math.abs(Math.sin(v * Math.PI * 12)) < 0.12 ? 0.5 : 1;
              return seam * (Math.floor(v * 12) % 2 ? 1.05 : 0.6);
            },
          },
        )
        .done();
    const envelope = make(0.5 / size);
    const basket = createForm(0.5 / size)
      .surface(
        (u, v) => [
          (0.13 - 0.02 * u) * Math.cos(v * 6.2832),
          0.6 + 0.2 * u,
          (0.13 - 0.02 * u) * Math.sin(v * 6.2832),
        ],
        {
          open: true,
          shade: (u, v) =>
            0.7 + 0.4 * Math.sign(Math.sin(u * 22) * Math.sin(v * 60)),
        },
      )
      .surface(
        (u, v) => [
          (0.13 + 0.02 * Math.cos(u * 6.2832)) * Math.cos(v * 6.2832),
          0.6 + 0.02 * Math.sin(u * 6.2832),
          (0.13 + 0.02 * Math.cos(u * 6.2832)) * Math.sin(v * 6.2832),
        ],
        { tone: plain },
      )
      .done();
    const clouds = Array.from({ length: 7 }, (_, i) => ({
      x: random(),
      y: 0.08 + (i / 7) * 0.84,
      wide: 0.45 + random() * 0.5,
      speed: 0.012 + 0.02 * random(),
      front: i % 3 === 2,
      puffs: Array.from({ length: 6 }, (_, k) => [
        (k - 2.5) / 3 + random() * 0.1,
        -random() * 0.13,
        0.12 + 0.13 * random() * (1 - Math.abs(k - 2.5) / 4),
      ]),
    }));
    const hand = createHand(grid);
    const visitor = createVisitor(hand, { part: 0.75, stiff: 5, damped: 0.7 });
    const air = createAir(grid, { stiff: 3, damped: 0.9, most: 16 });
    let home = [columns / 2, height * 0.53];
    const draw = (time) => {
      const shown = smooth(0, 1.4, time);
      const cloud = ({ x, y, wide, speed, puffs, front }) => {
        const span = columns + size * 2;
        const free =
          ((((x - time * speed * (front ? 2 : 1)) % 1) + 1) % 1) * span - size;
        const level = y * height + (front ? height * 0.08 : 0);
        const [dx, dy] = air.at(free, level);
        const [cx, cy] = [free + dx, level + dy];
        const unit = size * wide;
        for (
          let row = Math.floor((cy - unit * 0.4) / aspect);
          row < (cy + unit * 0.14) / aspect;
          row++
        )
          for (
            let column = Math.floor(cx - unit * 1.2);
            column < cx + unit * 1.2;
            column++
          ) {
            const px = (column - cx) / unit;
            const py = ((row + 0.5) * aspect - cy) / unit;
            let depth = 0;
            for (const [a, b, r] of puffs)
              depth = Math.max(
                depth,
                1 - ((px - a) ** 2 + (py - b) ** 2 * 1.4) / r ** 2,
              );
            if (depth <= 0 || py > 0.09) continue;
            const value =
              (0.1 + 0.4 * Math.sqrt(depth) * clamp(0.65 - py * 2.2, 0.2)) *
              shown *
              (front ? 0.95 : 0.55);
            if (
              depth < 0.35 &&
              noiseAt(row * 331 + Math.floor(px * unit)) > depth * 3
            )
              continue;
            grid.put(column, row, value, 0, plain);
          }
      };
      clouds.filter(({ front }) => !front).forEach(cloud);
      // Far balloons, only a few characters large.
      for (const [x, y, r, phase] of [
        [0.14, 0.3, 0.09, 1],
        [0.86, 0.58, 0.12, 2.4],
        [0.8, 0.16, 0.06, 4],
      ]) {
        const px = columns * x + Math.sin(time * 0.3 + phase) * 2;
        const py = height * (y - 0.012 * time) + Math.sin(time * 0.8 + phase);
        for (let i = -r; i <= r; i += 0.5 / size)
          for (let j = -r; j <= r * 1.35; j += 0.5 / size) {
            const narrow = j > 0 ? 1 - 0.55 * (j / r / 1.35) ** 2 : 1;
            if ((i / narrow) ** 2 + (j > 0 ? j / 1.35 : j) ** 2 > r * r)
              continue;
            grid.put(
              Math.round(px + i * size),
              Math.floor((py + j * size) / aspect),
              (0.42 - (i / r) * 0.16) * shown,
              Math.floor((i / r + 1) * 3) % 2 ? 0 : 58,
            );
          }
        grid.put(
          Math.round(px),
          Math.floor((py + r * 1.75 * size) / aspect),
          0.5 * shown,
          35,
        );
      }
      const drift = Math.sin(time * 0.5);
      // It needs its flame to rise to the hand.
      const flame =
        clamp(
          Math.sin(time * 0.9) * 3 -
            1.2 +
            Math.max(0, (-visitor.vy / size) * 3),
        ) *
        (0.75 + 0.25 * Math.sin(time * 31));
      home = [
        columns / 2 + drift * size * 0.13,
        height * 0.53 +
          (Math.sin(time * 0.75) * 0.05 + 0.5 * (1 - smooth(0, 2, time))) *
            size,
      ];
      set.look({
        x: home[0] + visitor.x,
        y: home[1] + visitor.y,
        size: size * unfold(time / 1.1),
        pitch: 0.05,
        yaw: 0.45 * Math.sin(time * 0.38),
        roll:
          0.045 * Math.cos(time * 0.5) +
          clamp((-visitor.vx / size) * 0.18, -0.35, 0.35),
        time,
      });
      set.draw(envelope, undefined, { glow: 0.1 * flame });
      set.draw(basket);
      const [mouth, low] = outline(1);
      for (let i = 0; i < 6; i++)
        for (let t = 0; t < 1; t += 0.8 / (size * 0.4)) {
          const angle = (i / 6) * 6.2832;
          const r = mouth + (0.13 - mouth) * t;
          set.dot(
            [Math.cos(angle) * r, low + (0.59 - low) * t, Math.sin(angle) * r],
            0.5,
            i % 3 === 1 ? 124 : 58,
            plain,
          );
        }
      for (let t = 0; t < flame; t += 0.05)
        for (let across = -1; across <= 1; across++)
          set.dot(
            [across * 0.022 * (1 - t), 0.56 - t * 0.2, 0.14],
            1 - t * 0.4,
            across ? 58 : 94,
            plain,
          );
      clouds.filter(({ front }) => front).forEach(cloud);
    };
    return playable(grid, draw, (seconds, taps) => {
      hand.move(seconds);
      visitor.move(seconds, ...home);
      air.move(seconds, taps);
      for (const [x, y] of taps)
        visitor.push(
          Math.sign(home[0] + visitor.x - x) * size * 0.7,
          Math.sign(home[1] + visitor.y - y) * size * 0.7,
        );
    });
  },
};
