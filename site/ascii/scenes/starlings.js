import { gold, green, rose, violet } from "../grid.js";
import { leafLight } from "../leaf.js";
import { band, clamp, noiseAt, smooth } from "../math.js";
import { createHand, playable } from "../play.js";
import { dab, eachIn, lay, steady } from "../strokes.js";

// A flock at dusk that draws figures in the sky. A hand makes a hole in it and
// a tap sends a wave through it. Both only move the places that the birds fly
// to, never the birds themselves, so the flock always stays together.
export const starlings = {
  seconds: 17,
  still: 0.9,
  create(grid, random) {
    const { columns, rows, height, aspect } = grid;
    const size = Math.min(columns * 0.48, height * 0.4);
    const [cx, cy] = [columns / 2, height * 0.43];
    const count = Math.round(clamp(size * size * 0.95, 420, 1500));
    const x = new Float32Array(count);
    const y = new Float32Array(count);
    const vx = new Float32Array(count);
    const vy = new Float32Array(count);
    const goal = new Float32Array(count * 2);

    /** Whether a figure has something at a place from -1 to 1. */
    const figures = [
      (u, v) => (leafLight(u, v, 4) ?? -1) > 0,
      // The C of the logo, with cut corners.
      (u, v) => {
        const far = Math.max(
          Math.abs(u),
          Math.abs(v),
          (Math.abs(u) + Math.abs(v)) * 0.74,
        );
        return far < 0.86 && far > 0.52 && !(u > 0.2 && Math.abs(v) < 0.42);
      },
      (u, v) =>
        (leafLight(u, v, 3) ?? -1) > 0 ||
        (Math.abs(u + 0.15 * Math.sin(v * 3)) < 0.05 && v > 0.2 && v < 1.15),
      // Two waves: the flock just flies.
      undefined,
    ];
    let figure = 0;
    const settle = (which) => {
      figure = which;
      const inside = figures[which];
      if (!inside) return;
      for (let i = 0; i < count; i++) {
        let [u, v] = [0, 0];
        for (let k = 0; k < 400; k++) {
          u = random() * 2.4 - 1.2;
          v = random() * 2.4 - 1.2;
          if (inside(u, v)) break;
        }
        goal[i * 2] = u * size;
        goal[i * 2 + 1] = v * size;
      }
    };
    settle(0);
    for (let i = 0; i < count; i++) {
      x[i] = cx + goal[i * 2];
      y[i] = cy + goal[i * 2 + 1];
    }
    const hand = createHand(grid);
    let now = 0;
    let stays = 5.5;
    let waves = [];
    // How the birds in each part of the sky fly together.
    const part = Math.max(3, size * 0.16);
    const across = Math.ceil(columns / part) + 1;
    const parts = across * (Math.ceil(height / part) + 1);
    const flow = new Float32Array(parts * 3);
    const partAt = (px, py) =>
      Math.floor(clamp(py, 0, height) / part) * across +
      Math.floor(clamp(px, 0, columns) / part);
    const fly = steady((seconds) => {
      now += seconds;
      stays -= seconds;
      for (const wave of waves) wave.age += seconds;
      waves = waves.filter(({ age }) => age < 2);
      flow.fill(0);
      for (let i = 0; i < count; i++) {
        const at = partAt(x[i], y[i]) * 3;
        flow[at] += vx[i];
        flow[at + 1] += vy[i];
        flow[at + 2]++;
      }
      const together = 1 - Math.exp(-seconds * 3);
      if (stays < 0) {
        settle((figure + 1) % figures.length);
        stays = figures[figure] ? 6.5 : 4;
      }
      const free = !figures[figure];
      const [mx, my] = [
        cx + Math.sin(now * 0.9) * columns * 0.24,
        cy + Math.sin(now * 1.7) * height * 0.13,
      ];
      const slower = Math.exp(-seconds * 2.4);
      for (let i = 0; i < count; i++) {
        const n = i * 0.6180339 * 6.2832;
        let gx, gy;
        if (free) {
          // A cloud that folds into itself.
          const r = size * Math.sqrt(i / count);
          const turn = n + now * (0.9 + 0.5 * Math.sin(i * 0.01));
          gx =
            mx +
            Math.cos(turn) * r * 1.3 +
            Math.sin(turn * 0.5 + now) * r * 0.5;
          gy = my + Math.sin(turn + Math.sin(now * 0.8) * 1.2) * r * 0.5;
        } else {
          const breath = 1 + 0.03 * Math.sin(now * 1.6 + goal[i * 2] * 0.05);
          gx =
            cx + goal[i * 2] * breath + Math.sin(now * 2.2 + n) * size * 0.018;
          gy =
            cy +
            goal[i * 2 + 1] * breath +
            Math.cos(now * 1.9 + n * 1.3) * size * 0.018;
        }
        for (const wave of waves) {
          const [dx, dy] = [gx - wave.x, gy - wave.y];
          const gone = Math.hypot(dx, dy) || 1;
          const push =
            band(gone - wave.age * size * 1.5, size * 0.3) *
            (1 - wave.age / 2) *
            size *
            0.4;
          gx += (dx / gone) * push;
          gy += (dy / gone) * push;
        }
        if (hand.on) {
          // Whoever is close goes around the hand, and those behind make room.
          const [dx, dy] = [gx - hand.x, gy - hand.y];
          const gone = Math.hypot(dx, dy) || 1;
          const room = size * 0.5 * hand.on;
          const wider = Math.hypot(gone, room) / gone;
          gx = hand.x + dx * wider;
          gy = hand.y + dy * wider;
        }
        let ax = (gx - x[i]) * 7;
        let ay = (gy - y[i]) * 7;
        // They swirl on their way, so they come in as ribbons. With more of it
        // they would circle around their place and never arrive.
        const far = Math.hypot(ax, ay);
        const swirl = Math.min(0.4, far / (size * 9));
        [ax, ay] = [ax - ay * swirl, ay + ax * swirl];
        const at = partAt(x[i], y[i]) * 3;
        const near = flow[at + 2];
        vx[i] += (flow[at] / near - vx[i]) * together;
        vy[i] += (flow[at + 1] / near - vy[i]) * together;
        vx[i] = clamp((vx[i] + ax * seconds) * slower, -size * 2, size * 2);
        vy[i] = clamp((vy[i] + ay * seconds) * slower, -size * 2, size * 2);
        x[i] += vx[i] * seconds;
        y[i] += vy[i] * seconds;
      }
    });

    const crowd = new Uint8Array(columns * rows);
    const draw = (time) => {
      const shown = smooth(0, 1, time);
      // The last light of the day.
      const [sx, sy, sun] = [columns * 0.5, height * 1.0, size * 0.5];
      for (let row = 0; row < rows; row++)
        for (let column = 0; column < columns; column++) {
          const py = (row + 0.5) * aspect;
          const far = Math.hypot((column - sx) * 0.55, py - sy) / height;
          const cloud =
            Math.sin(column * 0.035 + row * 0.5 + time * 0.1) *
            Math.sin(row * 0.9 + column * 0.012);
          const value =
            0.24 * Math.exp(-far * 3.4) +
            0.05 * clamp(cloud) * smooth(1, 0.4, far);
          if (value > 0.04 && noiseAt(row * columns + column) < 0.5 + value * 2)
            grid.put(
              column,
              row,
              value * shown,
              value > 0.12 ? 45 : 46,
              far < 0.38 ? gold : far < 0.62 ? rose : violet,
            );
        }
      eachIn(grid, sx, sy, sun, sun * 0.8, (u, v, column, row) =>
        grid.put(
          column,
          row,
          (0.42 + 0.3 * -v) * shown,
          row % 2 ? 61 : 0,
          gold,
        ),
      );
      crowd.fill(0);
      for (let i = 0; i < count; i++) {
        const [column, row] = [Math.floor(x[i]), Math.floor(y[i] / aspect)];
        if (column < 0 || row < 0 || column >= columns || row >= rows) continue;
        const cell = row * columns + column;
        crowd[cell]++;
        const speed = Math.hypot(vx[i], vy[i]) / size;
        const flap = Math.sin(now * 13 + i) > 0;
        const wide = Math.abs(vx[i]) > Math.abs(vy[i]) * 1.2;
        const code =
          crowd[cell] > 1
            ? 87
            : speed < 0.12
              ? flap
                ? 118
                : 94
              : wide
                ? flap
                  ? 126
                  : 118
                : vx[i] * vy[i] > 0
                  ? 92
                  : 47;
        const wave = band(
          (goal[i * 2] + goal[i * 2 + 1]) / size - (((now * 0.9) % 5) - 2),
          0.18,
        );
        const value =
          0.42 +
          0.22 * noiseAt(i) +
          0.4 * wave +
          Math.min(0.35, speed * 0.16) +
          0.1 * crowd[cell];
        grid.put(
          column,
          row,
          clamp(value * shown),
          code,
          i % 31 === 0 ? gold : green,
        );
      }
      // Reeds in front.
      for (let column = 0; column < columns; column++) {
        const n = noiseAt(column * 5);
        const tall =
          height * (0.035 + 0.1 * n ** 3 + 0.02 * Math.sin(column * 0.09));
        const lean =
          Math.sin(time * 0.8 + column * 0.1) * 1.4 +
          hand.near(column, height, size * 0.6) * 3;
        for (let k = 0; k < tall; k += aspect * 0.8)
          lay(
            grid,
            column + (k / tall) * lean,
            height - k,
            0.42 - 0.2 * (k / tall),
            green,
            k > tall * 0.7 ? 39 : 124,
          );
        if (n > 0.93)
          for (let k = 0; k < 3; k++)
            dab(grid, column + lean, height - tall + k * aspect, 0.6, gold, 35);
      }
    };
    return playable(grid, draw, (seconds, taps) => {
      hand.move(seconds);
      for (const tap of taps) {
        waves.push({ x: tap[0], y: tap[1], age: 0 });
        if (waves.length > 4) waves.shift();
        // They come back as something else.
        settle((figure + 1) % figures.length);
        stays = 6.5;
      }
      fly(seconds);
    });
  },
};
