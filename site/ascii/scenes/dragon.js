import { cream, gold, green, rose } from "../grid.js";
import { stars } from "../effects.js";
import { band, clamp, noiseAt, smooth } from "../math.js";
import { createSparks, playable } from "../play.js";
import { ball, dab, eachIn, steady, stroke } from "../strokes.js";

// A long dragon flies after a glowing pearl. A hand can lead the pearl.
export const dragon = {
  seconds: 16,
  still: 3,
  create(grid, random) {
    const { columns, rows, height, aspect, pointer } = grid;
    const size = Math.min(columns * 0.62, height * 0.72);
    const [cx, cy] = [columns / 2, height * 0.5];
    const wide = Math.max(2.8, size * 0.07);
    const count = 84;
    const gap = (size * 2.05) / count;
    const start = random() * 6;
    const wander = (time) => [
      cx + Math.min(columns * 0.34, size * 0.8) * Math.sin(time * 0.62),
      cy + height * 0.22 * Math.sin(time * 1.24 + 0.4),
    ];
    const body = Array.from({ length: count }, (_, i) => {
      const [x, y] = wander(start - 0.4 - i * 0.05);
      return { x, y };
    });
    const pearl = { x: cx, y: cy, glow: 0 };
    const speed = { x: 0, y: 0 };
    let now = start;
    let away = 0;
    let roar = 0;
    const sparks = createSparks(grid, { fall: -6, life: 1.1 });

    const fly = steady((seconds) => {
      now += seconds;
      const led = pointer.over || pointer.held;
      away += ((led ? 1 : 0) - away) * (1 - Math.exp(-seconds * 5));
      const [homeX, homeY] = wander(now);
      const pull = 1 - Math.exp(-seconds * (led ? 14 : 3));
      pearl.x += ((led ? pointer.x : homeX) - pearl.x) * pull;
      pearl.y += ((led ? pointer.y : homeY) - pearl.y) * pull;
      roar *= Math.exp(-seconds * 1.8);
      const head = body[0];
      const [dx, dy] = [pearl.x - head.x, pearl.y - head.y];
      const far = Math.hypot(dx, dy) || 1;
      const quick = clamp(far * 1.9, size * 0.4, size * 1.7);
      // Near the pearl it circles around it instead of running it over.
      const around = smooth(size * 0.75, size * 0.4, far);
      const wish = [
        ((dx / far) * (1 - around * 1.15) - (dy / far) * around) * quick,
        ((dy / far) * (1 - around * 1.15) + (dx / far) * around) * quick,
      ];
      const turn = 1 - Math.exp(-seconds * 5);
      speed.x += (wish[0] - speed.x) * turn;
      speed.y += (wish[1] - speed.y) * turn;
      // It turns around before it leaves the picture.
      const edge = size * 0.16;
      if (head.x < edge) speed.x += size * 9 * seconds;
      if (head.x > columns - edge) speed.x -= size * 9 * seconds;
      if (head.y < edge) speed.y += size * 9 * seconds;
      if (head.y > height - edge) speed.y -= size * 9 * seconds;
      head.x += speed.x * seconds;
      head.y += speed.y * seconds;
      for (let i = 1; i < count; i++) {
        const [a, b] = [body[i - 1], body[i]];
        const [x, y] = [b.x - a.x, b.y - a.y];
        const length = Math.hypot(x, y) || 1;
        b.x = a.x + (x / length) * gap;
        b.y = a.y + (y / length) * gap;
      }
    });
    // It is on its way when the scene begins.
    for (let i = 0; i < 200; i++) fly(1 / 60);

    /** A place on the body, its direction, and how far it rolled over. */
    const at = (t) => {
      const i = clamp(t, 0, 0.999) * (count - 1);
      const k = Math.floor(i);
      const [a, b] = [body[k], body[Math.min(count - 1, k + 1)]];
      const part = i - k;
      const [ahead, behind] = [
        body[Math.max(0, k - 2)],
        body[Math.min(count - 1, k + 3)],
      ];
      const [dx, dy] = [ahead.x - behind.x, ahead.y - behind.y];
      const length = Math.hypot(dx, dy) || 1;
      const wave =
        Math.sin(t * 17 - now * 4.5) * wide * 0.5 * smooth(0, 0.2, t);
      const [ux, uy] = [dx / length, dy / length];
      return {
        x: a.x + (b.x - a.x) * part + uy * wave,
        y: a.y + (b.y - a.y) * part - ux * wave,
        ux,
        uy,
        roll: clamp(ux * 2.5, -1, 1),
      };
    };
    const thick = (t) =>
      wide *
        (0.7 + 0.42 * Math.sin(Math.min(1, t * 2.4) * 1.57)) *
        (1 - t ** 2.4) +
      0.5;

    const leg = (t, side) => {
      const { x, y, ux, uy, roll } = at(t);
      const down = roll < 0 ? -1 : 1;
      const step = Math.sin(now * 3 + t * 20 + side) * 0.35;
      // (along, away) from the back toward the belly.
      const place = (along, away) => [
        x + ux * along * wide - uy * away * wide * down,
        y + uy * along * wide + ux * away * wide * down,
      ];
      const knee = place(-0.9 + step, 1.9);
      const foot = place(0.5 + step * 1.6, 2.7);
      for (const nudge of [-0.35, 0, 0.35]) {
        const by = nudge * wide * 0.7;
        const from = place(0, 0.5);
        stroke(grid, [from[0] + by, from[1]], [knee[0] + by, knee[1]], 0.62, {
          code: 0,
          over: true,
        });
        stroke(grid, [knee[0] + by, knee[1]], [foot[0] + by, foot[1]], 0.5, {
          code: 0,
          over: true,
        });
      }
      for (const claw of [-0.5, 0, 0.55])
        stroke(
          grid,
          foot,
          [
            foot[0] + ux * wide * 0.8 + claw * wide * 0.7,
            foot[1] + uy * wide * 0.8 + wide * (0.5 - Math.abs(claw) * 0.4),
          ],
          0.95,
          { tone: gold, over: true },
        );
    };

    const drawBody = () => {
      const step = 0.5;
      const total = Math.ceil((count * gap) / step);
      for (let k = total; k > 0; k--) {
        const t = k / total;
        if (k === Math.round(total * 0.62)) leg(0.62, 1);
        if (k === Math.round(total * 0.24)) leg(0.24, 0);
        const { x, y, ux, uy, roll } = at(t);
        const w = thick(t);
        const along = k * step;
        // Spikes stand on its back.
        const spike = Math.abs(((along / (wide * 1.3)) % 1) - 0.5) * 2;
        const back = roll * w;
        const high = w * (0.25 + 0.75 * (1 - spike)) * Math.abs(roll);
        for (let a = 0; a < high; a += step)
          dab(
            grid,
            x + uy * (back + Math.sign(roll) * a),
            y - ux * (back + Math.sign(roll) * a),
            0.95 - (a / high) * 0.35,
            gold,
          );
        for (let a = -w - 1.1; a <= w + 1.1; a += step) {
          const [px, py] = [x + uy * a, y - ux * a];
          const q = a / w;
          if (Math.abs(q) > 1) {
            // A dark line keeps loops of the body apart.
            if (q * roll < 0) dab(grid, px, py, 0);
            continue;
          }
          const round = Math.sqrt(1 - q * q);
          const belly = q * roll < -0.42;
          const lit = 0.3 + 0.5 * round - 0.24 * (q * -ux);
          const scale =
            Math.sin(along * 1.25 + (Math.round(q * 3) % 2) * 3.14) *
            Math.cos(q * 9.4);
          const flash = band(t - ((now * 0.32) % 1.5) + 0.2, 0.05);
          dab(
            grid,
            px,
            py,
            belly
              ? 0.45 + 0.3 * round + (along % 2.6 < 0.8 ? -0.28 : 0)
              : lit * (0.86 + 0.24 * scale) + flash * 0.5 * round,
            belly ? cream : green,
          );
        }
      }
      // The brush at the end of its tail.
      const { x, y, ux, uy } = at(1);
      for (let i = -3; i <= 3; i++) {
        const bend = i * 0.26 + Math.sin(now * 5 + i) * 0.16;
        const [c, s] = [Math.cos(bend), Math.sin(bend)];
        const reach = wide * (2.4 - Math.abs(i) * 0.3);
        stroke(
          grid,
          [x, y],
          [x - (ux * c - uy * s) * reach, y - (uy * c + ux * s) * reach],
          (t) => 0.95 - t * 0.5,
          { tone: gold },
        );
      }
    };

    const mouth = { x: 0, y: 0, ux: 1, uy: 0 };
    const drawHead = () => {
      const [head, neck] = [body[0], body[5]];
      const length = Math.hypot(head.x - neck.x, head.y - neck.y) || 1;
      const [ux, uy] = [(head.x - neck.x) / length, (head.y - neck.y) / length];
      const up = ux < 0 ? -1 : 1;
      const h = wide * 2.5;
      const place = (a, b) => [
        head.x + (ux * a - uy * b * up) * h,
        head.y + (uy * a + ux * b * up) * h,
      ];
      // The mane streams behind it.
      for (let i = 0; i < 9; i++) {
        const b = -0.62 + i * 0.15;
        const reach = 0.7 + 0.35 * noiseAt(i + 5);
        const swing = Math.sin(now * 5 + i * 0.9) * 0.1;
        for (let k = 0; k < 14; k++) {
          const t = k / 13;
          const [x, y] = place(
            -0.2 - t * reach,
            b * (0.75 + 0.5 * t) + swing * t,
          );
          for (let w = -0.05; w <= 0.05; w += 0.05)
            dab(
              grid,
              x - uy * w * h,
              y + ux * w * h,
              0.9 - t * 0.5,
              i % 3 ? gold : rose,
            );
        }
      }
      const open = 0.1 + 0.3 * roar + 0.05 * Math.sin(now * 2);
      // Each part: middle, half axes, light.
      const parts = [
        [0.5, 0.3 + open, 0.5, 0.11, 0.75],
        [0, 0, 0.5, 0.44, 1],
        [0.62, 0.04, 0.58, 0.22, 1],
        [1.04, -0.07, 0.17, 0.19, 1.2],
        [0.2, -0.27, 0.27, 0.13, 1.25],
      ];
      for (const [a, b, ra, rb, light] of parts) {
        const [x, y] = place(a, b);
        const r = Math.max(ra, rb) * h + 2;
        eachIn(grid, x, y, r, r, (u, v, column, row) => {
          const [px, py] = [u * r, v * r];
          const along = (px * ux + py * uy) / h;
          const across = ((-px * uy + py * ux) * up) / h;
          const d = (along / ra) ** 2 + (across / rb) ** 2;
          if (d > 1) {
            // A dark line around each part keeps the face readable.
            const rim = 1.1 / h;
            if ((along / (ra + rim)) ** 2 + (across / (rb + rim)) ** 2 < 1)
              grid.put(column, row, 0);
            return;
          }
          grid.put(
            column,
            row,
            clamp(
              (0.3 + 0.42 * Math.sqrt(1 - d) - 0.24 * (across / rb)) * light,
            ),
          );
        });
      }
      // Teeth, horns, the eye, the nose and two whiskers.
      for (const a of [0.55, 0.75, 0.95])
        dab(grid, ...place(a, 0.25), 1, cream, 86);
      for (const [b, reach] of [
        [-0.4, 1],
        [-0.3, 0.75],
      ])
        for (let i = 0; i < 30; i++) {
          const t = i / 29;
          const [x, y] = place(
            -0.1 - t * reach,
            b - Math.sin(t * 1.8) * 0.5 * reach,
          );
          for (let w = 0; w < 2.4 * (1 - t); w += 0.8)
            dab(grid, x - uy * w, y + Math.abs(ux) * w, 0.95 - 0.25 * t, cream);
        }
      const [ex, ey] = place(0.26, -0.12);
      eachIn(
        grid,
        ex,
        ey,
        h * 0.16 + 0.6,
        h * 0.13 + 0.8,
        (u, v, column, row) =>
          grid.put(column, row, u * u + v * v < 0.18 ? 0.04 : 1, 0, gold),
      );
      dab(grid, ...place(1.08, -0.12), 0.04);
      for (const side of [-1, 1]) {
        let from = place(1.12, 0.05);
        for (let i = 1; i < 9; i++) {
          const t = i / 8;
          const to = place(
            1.12 + 0.42 * Math.sin(t * 2.6) - t * 0.75,
            side * (0.28 + t * 0.5) + Math.sin(now * 4 - i * 0.6) * 0.12 * t,
          );
          stroke(grid, from, to, 0.95 - t * 0.35, { tone: cream });
          from = to;
        }
      }
      [mouth.x, mouth.y] = place(1.05, 0.3);
      Object.assign(mouth, { ux, uy });
    };

    const clouds = Array.from({ length: 6 }, (_, i) => ({
      x: random(),
      y: 0.12 + (i / 6) * 0.8,
      r: size * (0.1 + 0.1 * random()),
      speed: 0.5 + random(),
    }));
    const drawClouds = (time) => {
      for (const { x, y, r, speed: own } of clouds) {
        const px =
          ((x * (columns + r * 8) + time * own * 2) % (columns + r * 8)) -
          r * 4;
        for (const [dx, dy, part] of [
          [-1.5, 0.25, 0.6],
          [-0.6, -0.1, 0.9],
          [0.5, 0, 1],
          [1.5, 0.3, 0.6],
        ])
          eachIn(
            grid,
            px + dx * r,
            y * height + dy * r,
            r * part * 1.25,
            r * part * 0.62,
            (u, v, column, row) => {
              // Curls, as in old drawings of clouds.
              const curl = Math.sin(
                Math.hypot(u, v * 0.9) * 11 + Math.atan2(v, u),
              );
              if (v < 0.75)
                grid.put(
                  column,
                  row,
                  0.1 + 0.13 * clamp(curl) + 0.05 * (1 - v),
                  0,
                );
            },
          );
      }
    };

    const draw = (time) => {
      const shown = smooth(0, 1.2, time);
      stars(grid, time, rows, cream, 0.988);
      drawClouds(time);
      const glow = size * (0.24 + 0.05 * Math.sin(time * 5) + 0.12 * away);
      eachIn(grid, pearl.x, pearl.y, glow, glow, (u, v, column, row) => {
        const value = 0.5 * (1 - Math.hypot(u, v)) ** 1.4 * shown;
        const i = row * columns + column;
        if (value > grid.light[i] && noiseAt(i + Math.floor(time * 9)) < 0.75)
          grid.put(column, row, value, 0, gold);
      });
      drawBody();
      drawHead();
      ball(grid, pearl.x, pearl.y, Math.max(2.2, size * 0.055), {
        tone: cream,
        base: 0.5,
      });
      sparks.draw();
    };
    return playable(
      grid,
      draw,
      (seconds, taps) => {
        fly(seconds);
        for (const [x, y] of taps) {
          roar = 1;
          sparks.burst(x, y, { many: 10, speed: size * 0.5 });
        }
        // It breathes fire after a tap.
        if (roar > 0.25)
          sparks.burst(
            mouth.x + mouth.ux * wide * 1.6,
            mouth.y + mouth.uy * wide * 1.6,
            { many: 4, speed: size * 0.35, wide: wide },
          );
        sparks.move(seconds);
      },
      {
        grabs: (x, y) =>
          Math.hypot(x - pearl.x, y - pearl.y) < Math.max(5, size * 0.1),
      },
    );
  },
};
