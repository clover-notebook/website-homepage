import { green, plain } from "../grid.js";
import { createForm, createSet, drawGlow, drawLeaf, pose } from "../forms.js";
import { band, clamp, noiseAt, smooth, unfold } from "../math.js";
import { createAir, createHand, createSparks, playable } from "../play.js";
import { spring } from "../touch.js";

// Mushrooms grow out of the clover and let their glowing spores go.
export const mushrooms = {
  seconds: 12,
  still: 6,
  create(grid, random) {
    const { columns, aspect, height } = grid;
    const size = Math.min(columns * 0.42, height * 0.47);
    const spacing = 0.5 / size;
    const set = createSet(grid);
    const spots = [[0.12, 0.3]];
    for (let i = 0; i < 7; i++) spots.push([0.42 + 0.06 * (i % 2), i / 7]);
    for (let i = 0; i < 11; i++)
      spots.push([0.72 + 0.05 * (i % 2), (i + 0.5) / 11]);
    const spotted = (u, v) =>
      spots.some(([su, sv]) => {
        const turn = Math.abs(((v - sv + 1.5) % 1) - 0.5) * 6.2832;
        const far = Math.hypot(
          (u - su) * 0.8,
          turn * 0.52 * Math.sin((su * Math.PI) / 2),
        );
        return far < 0.07 + 0.02 * Math.sin(sv * 40);
      });
    // The top of the cap is at 0, 0, so that it can tilt and swell.
    const cap = createForm(spacing)
      .surface(
        (u, v) => {
          const a = (u * Math.PI) / 2;
          const r = 0.52 * Math.sin(a) ** 0.9;
          return [
            r * Math.cos(v * 6.2832),
            -0.44 * Math.cos(a) + 0.05 * u ** 6,
            r * Math.sin(v * 6.2832),
          ];
        },
        {
          open: true,
          tone: (u, v) => (spotted(u, v) ? plain : green),
          shade: (u, v) =>
            (spotted(u, v) ? 1.3 : 0.75) - 0.25 * smooth(0.85, 1, u),
        },
      )
      .surface(
        (u, v) => {
          const r = 0.52 - 0.44 * u;
          return [
            r * Math.cos(v * 6.2832),
            0.05 - 0.1 * u,
            r * Math.sin(v * 6.2832),
          ];
        },
        {
          open: true,
          tone: plain,
          shade: (u, v) => 0.25 + 0.5 * Math.abs(Math.sin(v * 6.2832 * 14)),
        },
      )
      .done();
    const stem = createForm(spacing)
      .revolve((u) => [0.1 + 0.055 * u ** 3 + 0.02 * (1 - u), -1 + u], {
        tone: plain,
        shade: (u, v) => 0.95 + 0.15 * Math.sin(v * 60),
      })
      .revolve((u) => [0.12 + 0.12 * u, -0.72 + 0.12 * u], {
        tone: plain,
        shade: (u, v) => 0.8 + 0.25 * Math.sin(v * 90),
      })
      .done();
    const family = [
      { x: 0, z: 0, tall: 1.12, wide: 1.05, start: 0.2, lean: -0.05 },
      { x: 0.68, z: 0.12, tall: 0.66, wide: 0.66, start: 1.1, lean: 0.14 },
      { x: -0.64, z: 0.15, tall: 0.5, wide: 0.55, start: 1.7, lean: -0.17 },
      { x: 0.36, z: 0.4, tall: 0.26, wide: 0.32, start: 2.3, lean: 0.1 },
    ];
    const plants = Array.from({ length: 22 }, (_, i) => ({
      x: (i + 0.5) / 11 - 1 + random() * 0.05,
      tall: 0.05 + 0.2 * random(),
      radius: 0.06 + 0.06 * random(),
      turn: random() * 6,
      hearts: random() < 0.2 ? 4 : 3,
    }));
    const spores = Array.from({ length: 46 }, () => [
      random(),
      random(),
      random(),
      random() * 6,
    ]);
    const hand = createHand(grid);
    const air = createAir(grid, { stiff: 30, damped: 0.25 });
    // A tap squashes the caps near it, and they puff out spores.
    const sparks = createSparks(grid, { fall: -14, life: 2.4 });
    const squashed = family.map(() => ({ at: 0, speed: 0 }));
    const caps = family.map(() => [0, 0]);
    const draw = (time) => {
      const [cx, floor] = [columns / 2, height * 0.88];
      const leaf = ({ x, tall, radius, turn, hearts }, light) => {
        const grown = smooth(0, 1.2, time - Math.abs(x) * 0.4);
        const high = tall * size * grown;
        const at = cx + x * size * 1.25;
        const sway =
          Math.sin(time * 1.1 + turn) * 1.1 + 0.8 * air.at(at, floor - high)[0];
        for (let y = 0; y < high; y += aspect * 0.8)
          grid.put(
            Math.round(at + (sway * y) / high),
            Math.floor((floor - y) / aspect),
            0.3 * light,
            124,
          );
        drawLeaf(grid, {
          x: at + sway,
          y: floor - high,
          radius: radius * size * grown,
          turn: turn + sway * 0.06,
          hearts,
          light,
          gap: 1.2,
        });
      };
      plants.forEach(
        (plant, i) => i % 2 && leaf({ ...plant, tall: plant.tall * 1.7 }, 0.45),
      );
      set.look({
        x: cx,
        y: floor,
        size,
        pitch: 0.2 + 0.05 * Math.sin(time * 0.4),
        yaw: 0.25 * Math.sin(time * 0.35),
        time,
      });
      for (const [i, own] of family.entries()) {
        const { x, z, tall, wide, start, lean } = own;
        const grown = unfold((time - start) / 1.8);
        if (grown < 0.03) continue;
        const top = tall * grown * (1 - 0.35 * squashed[i].at);
        caps[i] = [cx + (x + Math.sin(lean) * top) * size, floor - top * size];
        const roll =
          lean +
          0.025 * Math.sin(time * 1.2 + x * 4) +
          0.022 * air.at(...caps[i])[0];
        set.draw(
          stem,
          pose({ x, z, roll, sy: top, sx: wide * grown, sz: wide * grown }),
        );
        // The cap opens after the stem has risen.
        const open = 0.55 + 0.45 * smooth(start + 0.6, start + 2.6, time);
        const breath = 1 + 0.02 * Math.sin(time * 1.6 + x * 3);
        set.draw(
          cap,
          pose({
            x: x + Math.sin(roll) * top,
            y: -Math.cos(roll) * top + 0.05,
            z,
            roll: roll * 1.6,
            scale: wide * grown * breath,
            sx: open * (1 + 0.5 * squashed[i].at),
            sz: open * (1 + 0.5 * squashed[i].at),
            sy: (1.5 - 0.5 * open) * (1 - 0.8 * squashed[i].at),
          }),
          { shine: 0.55 },
        );
      }
      plants.forEach(
        (plant, i) => i % 2 || leaf({ ...plant, tall: plant.tall * 0.45 }, 0.8),
      );
      for (const [a, b, c, phase] of spores) {
        const { x, tall, wide, start } = family[Math.floor(c * 3)];
        const age = (time * (0.09 + 0.07 * b) + a) % 1;
        const begun = smooth(start + 2.4, start + 3.6, time);
        const px =
          cx +
          size *
            (x +
              (b - 0.5) * wide * 1.1 +
              0.16 * Math.sin(age * 7 + phase) * age);
        const py = floor - size * (tall - 0.05 + age * 1.0 * (0.5 + b * 0.6));
        const glow =
          begun *
          Math.sin(Math.PI * age) *
          (0.65 + 0.35 * Math.sin(time * 3 + phase));
        const [column, row] = [Math.round(px), Math.floor(py / aspect)];
        if (c > 0.45 && glow > 0.5) drawGlow(grid, column, row, clamp(glow));
        else if (glow > 0.1) grid.put(column, row, glow * 0.8, 46, plain);
      }
      sparks.draw();
      for (let x = -1.35; x < 1.35; x += 1 / size) {
        const edge = 1 - band(x, 0.9);
        const cell = Math.round(cx + x * size);
        if (noiseAt(cell * 3) > edge * 0.9)
          grid.put(
            cell,
            Math.floor(floor / aspect),
            0.35 + 0.25 * noiseAt(cell),
            noiseAt(cell * 7) > 0.5 ? 34 : 44,
          );
      }
    };
    return playable(grid, draw, (seconds, taps) => {
      hand.move(seconds);
      air.move(seconds, taps);
      sparks.move(seconds);
      squashed.forEach((squash, i) => {
        const [x, y] = caps[i];
        for (const tap of taps) {
          const near = band(Math.hypot(x - tap[0], y - tap[1]), size * 0.45);
          squash.speed += 7 * near;
          const many = Math.round(near * 26);
          if (many > 3)
            sparks.burst(x, y, { many, speed: size * 0.7, wide: size * 0.4 });
        }
        const touched = 0.13 * hand.near(x, y, size * 0.3);
        spring(squash, touched, seconds, 90, 0.2);
        squash.at = clamp(squash.at, -0.35, 0.45);
      });
    });
  },
};
