import { cream, gold, green, rose, sky, violet } from "../grid.js";
import { mirror } from "../effects.js";
import { band, clamp, noiseAt, smooth } from "../math.js";
import { createHand, playable } from "../play.js";
import { ball, dab, eachIn, lay, slope } from "../strokes.js";

// A glass ball full of lightning, which jumps to wherever a hand touches it.
export const plasma = {
  seconds: 12,
  still: 3,
  create(grid, random) {
    const { columns, rows, height, aspect } = grid;
    const radius = Math.min(columns * 0.43, height * 0.37);
    const [cx, cy] = [columns / 2, height * 0.42];
    const table = Math.round((cy + radius * 1.4) / aspect);
    const core = Math.max(2.5, radius * 0.13);
    const hand = createHand(grid);
    const bolts = Array.from({ length: 11 }, (_, i) => ({
      angle: (i / 11) * 6.283 + random() * 0.4,
      depth: 0.72 + 0.28 * random(),
      speed: (random() - 0.5) * 0.5,
      seed: random() * 90,
      tone: [violet, sky, rose, violet, green][i % 5],
      drawn: random(),
    }));
    let strike = 0;
    let target = [cx, cy];

    /** Smooth noise along a line that changes with time. */
    const wobble = (t, seed, time) => {
      const a = t * 5 + seed;
      return (
        0.55 * Math.sin(a * 1.7 + time * 3.1) +
        0.3 * Math.sin(a * 4.1 - time * 5.3 + seed) +
        0.22 * Math.sin(a * 9.3 + time * 8.7)
      );
    };
    const bolt = (from, to, seed, time, tone, bright, wild) => {
      const [dx, dy] = [to[0] - from[0], to[1] - from[1]];
      const far = Math.hypot(dx, dy) || 1;
      const steps = Math.ceil(far * 1.3) + 1;
      let before = from;
      for (let i = 1; i <= steps; i++) {
        const t = i / steps;
        const off =
          wobble(t, seed, time) *
          wild *
          far *
          Math.sin(Math.PI * Math.min(1, t * 1.02)) ** 0.7;
        const x = from[0] + dx * t - (dy / far) * (off || 0);
        const y = from[1] + dy * t + (dx / far) * (off || 0);
        const spark = 0.75 + 0.25 * noiseAt(Math.floor(time * 24) * 91 + i);
        const value = bright * spark;
        lay(
          grid,
          x,
          y,
          value,
          i < steps * 0.12 ? cream : tone,
          slope(x - before[0], y - before[1]),
        );
        // Light around the thin line.
        for (const [ox, oy, part] of [
          [1, 0, 0.5],
          [-1, 0, 0.5],
          [0, aspect, 0.36],
          [0, -aspect, 0.36],
          [2, 0, 0.25],
          [-2, 0, 0.25],
        ])
          lay(grid, x + ox, y + oy, value * part, tone);
        before = [x, y];
      }
      return before;
    };

    const draw = (time) => {
      const shown = smooth(0, 1.4, time);
      const lit = 0.85 + 0.15 * Math.sin(time * 13) * Math.sin(time * 7.3);
      // Haze in the ball.
      eachIn(grid, cx, cy, radius, radius, (u, v, column, row) => {
        const far = Math.hypot(u, v);
        const cloud =
          Math.sin(u * 7 + time * 1.1 + Math.sin(v * 5 - time)) *
          Math.sin(v * 6 - time * 0.8);
        const value =
          (0.3 * Math.exp(-far * 3) +
            0.07 * clamp(cloud) +
            0.03 +
            0.24 * hand.near(column, (row + 0.5) * aspect, radius * 0.3)) *
          shown *
          lit;
        if (value > 0.03)
          grid.put(column, row, value, 0, cloud > 0.1 ? violet : sky);
      });
      const [hx, hy] = [hand.x - cx, hand.y - cy];
      const away = Math.hypot(hx, hy) || 1;
      const held = hand.on * smooth(radius * 1.7, radius * 1.1, away);
      const reach = Math.min(1, (radius * 0.97) / away);
      const touch = [cx + hx * reach, cy + hy * reach];
      for (const [
        i,
        { angle, depth, speed, seed, tone, drawn },
      ] of bolts.entries()) {
        const own = angle + time * speed + 0.35 * Math.sin(time * 0.9 + seed);
        const free = [
          cx + Math.cos(own) * radius * depth * 0.97,
          cy + Math.sin(own) * radius * depth * 0.97,
        ];
        // Some of them never leave their place, so the ball stays alive.
        const pulled = clamp(held * 1.5 - drawn * 0.55) * (i % 3 === 2 ? 0 : 1);
        const hit = strike > drawn * 0.35 && i % 3 !== 2 ? 1 : 0;
        const end = [0, 1].map((k) => {
          const near = free[k] + (touch[k] - free[k]) * pulled;
          return hit ? target[k] : near;
        });
        const bright = (0.82 + 0.18 * pulled + 0.3 * hit) * lit * shown;
        const mid = [
          cx + (end[0] - cx) * 0.55 + Math.sin(time * 2 + seed) * radius * 0.05,
          cy +
            (end[1] - cy) * 0.55 +
            Math.cos(time * 1.7 + seed) * radius * 0.05,
        ];
        bolt([cx, cy], end, seed, time, tone, bright, 0.11);
        if (i % 2 === 0) {
          const twig = own + (i % 4 ? 0.7 : -0.7);
          bolt(
            mid,
            [
              mid[0] + Math.cos(twig) * radius * 0.34,
              mid[1] + Math.sin(twig) * radius * 0.34,
            ],
            seed + 7,
            time,
            tone,
            bright * 0.55,
            0.14,
          );
        }
        // Where it meets the glass.
        const flare = radius * (0.05 + 0.05 * pulled + 0.09 * hit);
        eachIn(grid, end[0], end[1], flare, flare, (u, v, column, row) => {
          const i2 = row * columns + column;
          const value = (0.95 - 0.7 * Math.hypot(u, v)) * lit * shown;
          if (value > grid.light[i2])
            grid.put(column, row, value, 0, hit || pulled > 0.5 ? cream : tone);
        });
      }
      ball(grid, cx, cy, core * (1 + 0.05 * Math.sin(time * 9)), {
        tone: cream,
        base: 0.55,
        light: shown,
      });
      // The glass.
      for (let a = 0; a < 6.283; a += 0.5 / radius) {
        const [x, y] = [Math.cos(a), Math.sin(a)];
        const shine =
          0.3 +
          0.6 * band(((a + 6.283 - 3.9) % 6.283) - 0.1, 0.35) +
          0.3 * band(a - 0.7, 0.2) +
          0.5 * hand.near(cx + x * radius, cy + y * radius, radius * 0.4);
        lay(
          grid,
          cx + x * radius,
          cy + y * radius,
          shine * shown,
          green,
          slope(-y, x),
        );
      }
      for (let a = 3.6; a < 4.35; a += 0.4 / radius)
        lay(
          grid,
          cx + Math.cos(a) * radius * 0.86,
          cy + Math.sin(a) * radius * 0.86,
          0.75 * shown,
          cream,
        );
      // Its stand.
      for (let y = cy + radius * 0.93; y < table * aspect; y += aspect * 0.6) {
        const t =
          (y - cy - radius * 0.93) / (table * aspect - cy - radius * 0.93);
        const wide = radius * (0.34 + 0.24 * t * t - 0.05 * Math.sin(t * 3));
        for (let x = -wide; x <= wide; x++) {
          const q = x / wide;
          const ring = t < 0.14 || Math.abs(t - 0.72) < 0.06;
          dab(
            grid,
            cx + x,
            y,
            (0.14 +
              0.3 * Math.sqrt(1 - q * q) +
              0.5 * band(q + 0.45, 0.13) +
              (ring ? 0.28 : 0)) *
              shown,
            ring ? gold : green,
          );
        }
      }
      if (table < rows) mirror(grid, table, time * 0.25, 0.55);
    };
    return playable(grid, draw, (seconds, taps) => {
      hand.move(seconds);
      strike = Math.max(0, strike - seconds * 1.3);
      for (const [x, y] of taps) {
        const [dx, dy] = [x - cx, y - cy];
        const part = Math.min(1, (radius * 0.97) / (Math.hypot(dx, dy) || 1));
        target = [cx + dx * part, cy + dy * part];
        strike = 1;
      }
    });
  },
};
