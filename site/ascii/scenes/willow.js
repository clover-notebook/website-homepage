import { cream, gold, green, sky } from "../grid.js";
import { mirror, stars } from "../effects.js";
import { band, clamp, noiseAt, smooth } from "../math.js";
import { createHand, playable } from "../play.js";
import { createRope, dab, eachIn, lay, slope, steady } from "../strokes.js";

// A willow beside water. A hand parts its branches like a curtain.
export const willow = {
  seconds: 14,
  still: 5,
  create(grid, random) {
    const { columns, rows, height, aspect, pointer } = grid;
    const shore = Math.round(rows * 0.84);
    const ground = shore * aspect;
    const size = Math.min(columns * 0.5, height * 0.62);
    const cx = columns / 2;
    // The crown is an arch from which the branches hang.
    const arch = (u) => [
      cx + u * size * 1.02,
      ground - size * (1.32 - 0.62 * Math.abs(u) ** 2.1),
    ];
    const count = Math.round(clamp(size * 0.95, 26, 74));
    const knots = 13;
    const strands = Array.from({ length: count }, (_, i) => {
      const u = ((i * 0.618) % 1) * 2 - 1;
      const front = i / count;
      const [x, y] = arch(u * 0.97);
      const top = y + size * (0.02 + 0.3 * (1 - front) * (1 - Math.abs(u)));
      const reach =
        (ground - top) * (0.62 + 0.33 * random()) * (1 - 0.14 * Math.abs(u));
      return {
        rope: createRope(x, top, knots, reach / knots, 0.05),
        front,
        phase: u * 3 + random(),
        seed: i * 131,
        bloom: random() < 0.16,
      };
    });
    const hand = createHand(grid);
    let now = 0;
    let gust = 0;
    let from = [0, 0];
    const reach = size * 0.24;
    const blow = steady((seconds) => {
      now += seconds;
      gust *= Math.exp(-seconds * 1.5);
      for (const { rope, phase, front } of strands)
        rope.move((x, y, i) => {
          const deep = i / knots;
          let fx =
            (Math.sin(now * 0.9 + phase * 0.8) +
              0.6 * Math.sin(now * 2.1 + phase * 2)) *
            0.26 *
            deep;
          let fy = 1;
          if (hand.on) {
            const [dx, dy] = [x - hand.x, y - hand.y];
            const near = band(Math.hypot(dx, dy), reach) * hand.on;
            // Branches slide to the side of the hand that they are on.
            fx +=
              near *
              (Math.sign(dx || 1) * 5.5 + clamp(pointer.vx, -90, 90) * 0.12) *
              (0.6 + 0.4 * front);
            fy += near * clamp(pointer.vy, -60, 60) * 0.03;
          }
          if (gust > 0.02) {
            const [dx, dy] = [x - from[0], y - from[1]];
            const far = Math.hypot(dx, dy) || 1;
            const push = gust * 11 * Math.exp(-far / size) * deep;
            fx += (dx / far) * push;
            fy += (dy / far) * push * 0.4;
          }
          return [fx, fy];
        });
    });
    for (let i = 0; i < 150; i++) blow(1 / 60);

    const flies = Array.from({ length: 7 }, () => [random(), random() * 9]);
    const petals = Array.from({ length: 12 }, () => [
      random(),
      random(),
      random(),
    ]);

    const trunk = () => {
      for (let y = ground - size * 1.2; y <= ground; y += 0.8) {
        const t = (ground - y) / (size * 1.2);
        const middle = cx + Math.sin(t * 2.6) * size * 0.07 - size * 0.02;
        const wide =
          size * (0.055 + 0.03 * (1 - t) + 0.09 * smooth(0.14, 0, t));
        for (let x = -wide; x <= wide; x += 0.8) {
          const q = x / wide;
          const bark = 0.12 * Math.sin(q * 9 + t * 14 + Math.sin(t * 31) * 2);
          dab(grid, middle + x, y, 0.2 + 0.2 * (1 - q * q) - 0.12 * q + bark);
        }
      }
      for (const [side, high, long] of [
        [-1, 0.72, 0.62],
        [1, 0.8, 0.66],
        [-1, 0.95, 0.4],
        [1, 1.02, 0.36],
      ])
        for (let i = 0; i < 90; i++) {
          const t = i / 89;
          const x = cx + side * t * long * size;
          const y = ground - size * (high + Math.sin(t * 1.9) * 0.24);
          for (let k = 0; k < 1 + 3 * (1 - t); k++)
            dab(grid, x, y + k * 1.1, 0.34 - 0.06 * k);
        }
    };
    const drawStrand = (
      { rope: { xs, ys }, front, seed, bloom },
      time,
      shown,
    ) => {
      const bright = 0.34 + 0.5 * front;
      for (let i = 1; i < knots; i++) {
        const [ax, ay, bx, by] = [xs[i - 1], ys[i - 1], xs[i], ys[i]];
        const steps = Math.max(2, Math.ceil(Math.abs(by - ay) / aspect));
        const line = slope(bx - ax, by - ay);
        for (let k = 0; k < steps; k++) {
          const t = k / steps;
          const whole = (i - 1 + t) / knots;
          if (whole > shown * 1.05) return;
          const [x, y] = [ax + (bx - ax) * t, ay + (by - ay) * t];
          const leaf = noiseAt(seed + i * 9 + k);
          const flash = band(
            (x + y * 0.4) / size - ((time * 0.55) % 5) + 1,
            0.09,
          );
          const value =
            bright * (0.62 + 0.38 * Math.sin(whole * 3)) +
            flash * 0.45 +
            hand.near(x, y, reach * 1.2) * 0.3;
          const tip = whole > 0.86;
          dab(
            grid,
            x,
            y,
            value,
            bloom && leaf > 0.72 ? gold : green,
            tip ? 39 : line,
          );
          if (y >= ground - 1) return;
          // Narrow leaves on both sides.
          if (whole > 0.08 && leaf > 0.34)
            lay(grid, x + 1, y, value * 0.72, green, leaf > 0.7 ? 92 : 44);
          if (whole > 0.08 && leaf < 0.6)
            lay(grid, x - 1, y, value * 0.62, green, leaf < 0.3 ? 47 : 46);
        }
      }
    };
    const draw = (time) => {
      const shown = smooth(0, 1.6, time);
      stars(grid, time, Math.round(rows * 0.5), cream, 0.988);
      const [mx, my, moon] = [cx + size * 0.93, height * 0.17, size * 0.13];
      eachIn(grid, mx, my, moon * 2.3, moon * 2.3, (u, v, column, row) => {
        const far = Math.hypot(u, v) * 2.3;
        const spot = noiseAt(Math.round(u * 6) * 31 + Math.round(v * 5)) * 0.2;
        if (far < 1)
          grid.put(column, row, clamp(0.88 - spot - 0.22 * far), 0, cream);
        else if (far < 2.3 && noiseAt(row * columns + column) < 0.6)
          grid.put(column, row, 0.2 * (1 - (far - 1) / 1.3), 46, cream);
      });
      const back = strands.filter(({ front }) => front < 0.4);
      for (const strand of back) drawStrand(strand, time, shown);
      trunk();
      for (const strand of strands)
        if (strand.front >= 0.4) drawStrand(strand, time, shown);
      for (let u = -1; u <= 1; u += 0.6 / size) {
        const [x, y] = arch(u * 0.98);
        for (let k = 0; k < 4; k++) {
          const n = noiseAt(Math.floor(x) * 7 + k);
          lay(
            grid,
            x,
            y + (k - 1.4) * aspect * 0.8,
            (0.35 + 0.5 * n) * shown,
            green,
            n > 0.5 ? 0 : 44,
          );
        }
      }
      for (const [x, y, speed] of petals) {
        const fall = (y + time * (0.03 + 0.03 * speed)) % 1;
        const top = ground - size * 1.1;
        const px = cx + (x * 2 - 1) * size + Math.sin(time * 1.3 + x * 20) * 4;
        lay(
          grid,
          px + hand.near(px, top, 0) * 3,
          top + fall * (ground - top),
          0.6,
          gold,
          44,
        );
      }
      for (let column = 0; column < columns; column++) {
        const n = noiseAt(column * 3);
        const lean =
          hand.near(column, ground - 3, reach) * Math.sign(column - hand.x);
        lay(grid, column, ground - 1, 0.4 + 0.3 * n, green, n > 0.5 ? 34 : 44);
        if (n > 0.45)
          lay(
            grid,
            column,
            ground - 1 - aspect,
            0.3 + 0.3 * n,
            green,
            lean > 0.3 ? 47 : lean < -0.3 ? 92 : 39,
          );
      }
      for (const [x, phase] of flies) {
        const px = cx + size * 1.2 * Math.sin(time * 0.23 + x * 40 + phase);
        const py =
          ground -
          size * (0.15 + 0.35 * (0.5 + 0.5 * Math.sin(time * 0.6 + phase * 2)));
        lay(grid, px, py, 0.5 + 0.5 * Math.sin(time * 3 + phase), gold, 42);
      }
      mirror(grid, shore, time, 0.8);
      for (let i = shore * columns; i < rows * columns; i++)
        if (grid.light[i] < 0.12) grid.tone[i] = sky;
    };
    return playable(grid, draw, (seconds, taps) => {
      hand.move(seconds);
      for (const tap of taps) {
        gust = 1;
        from = tap;
      }
      blow(seconds);
    });
  },
};
