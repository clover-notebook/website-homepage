import { cream, gold, green, rose, sky, violet } from "../grid.js";
import { drawLeaf } from "../forms.js";
import { band, clamp, noiseAt, smooth } from "../math.js";
import { createHand, createSparks, playable } from "../play.js";
import { eachIn, lay, slope } from "../strokes.js";

const film = [green, sky, violet, rose, gold, green];

// Soap bubbles. A hand pushes them along, blows new ones and pops them.
export const bubbles = {
  seconds: 13,
  still: 4,
  create(grid, random) {
    const { columns, height, aspect, pointer, rows } = grid;
    const size = Math.min(columns, height);
    const hand = createHand(grid);
    const sparks = createSparks(grid, {
      fall: 18,
      life: 0.8,
      codes: [111, 42, 46],
    });
    const make = (x, y, radius) => ({
      x,
      y,
      radius,
      vx: 0,
      vy: 0,
      phase: random() * 6,
      // Some carry a leaf.
      leaf: random() < 0.4,
      wobble: 0,
      age: 9,
    });
    const most = Math.round(
      clamp((columns * height) / size ** 2 / 0.1, 11, 24),
    );
    let all = Array.from({ length: most }, (_, i) =>
      make(
        ((i * 0.618 + 0.1) % 1) * columns,
        ((i * 0.37 + random() * 0.2) % 1) * height,
        size * (i % 4 === 0 ? 0.15 + 0.05 * random() : 0.045 + 0.08 * random()),
      ),
    );
    // Nothing overlaps when the scene begins.
    for (let round = 0; round < 60; round++)
      for (const a of all)
        for (const b of all) {
          const [x, y] = [b.x - a.x, b.y - a.y];
          const far = Math.hypot(x, y) || 1;
          const room = a.radius + b.radius + 2;
          if (a === b || far >= room) continue;
          b.x = clamp(
            b.x + (x / far) * (room - far) * 0.5,
            b.radius,
            columns - b.radius,
          );
          b.y = clamp(
            b.y + (y / far) * (room - far) * 0.5,
            b.radius,
            height - b.radius,
          );
        }
    let growing;
    const under = (x, y) =>
      all.findLast((one) => Math.hypot(one.x - x, one.y - y) < one.radius + 1);
    const pop = (one) => {
      const many = Math.round(clamp(one.radius * 2.2, 8, 40));
      for (let i = 0; i < many; i++) {
        const angle = (i / many) * 6.2832;
        sparks.burst(
          one.x + Math.cos(angle) * one.radius,
          one.y + Math.sin(angle) * one.radius,
          { many: 1, speed: one.radius * 1.4, wide: 1 },
        );
      }
      all = all.filter((other) => other !== one);
    };

    const move = (seconds, taps, time) => {
      hand.move(seconds);
      sparks.move(seconds);
      for (const [x, y] of taps) {
        const one = under(x, y);
        if (one && one.age > 0.6) pop(one);
        else if (!one)
          for (let i = 0; i < 3; i++)
            all.push({
              ...make(
                x + (random() - 0.5) * 8,
                y + (random() - 0.5) * 8,
                size * (0.03 + 0.05 * random()),
              ),
              age: 0,
              vy: -size * 0.2,
            });
      }
      // Holding still in free air blows one that grows.
      const slow = Math.hypot(pointer.vx, pointer.vy) < size * 0.12;
      if (pointer.held && !growing && slow && !under(pointer.x, pointer.y)) {
        growing = { ...make(pointer.x, pointer.y, 1), age: 0 };
        all.push(growing);
      }
      if (growing) {
        growing.radius = Math.min(
          size * 0.22,
          growing.radius + seconds * size * 0.09,
        );
        growing.x += (pointer.x - growing.x) * 0.3;
        growing.y += (pointer.y - growing.radius * 0.6 - growing.y) * 0.3;
        if (!pointer.held) {
          growing.vx = clamp(pointer.vx, -size, size) * 0.5;
          growing.vy = -size * 0.12;
          growing = undefined;
        }
      }
      for (const one of all) {
        one.age += seconds;
        one.wobble *= Math.exp(-seconds * 2.2);
        if (one === growing) continue;
        const up = -size * (0.026 + 0.016 / (0.05 + one.radius / size) / 8);
        const drift = Math.sin(time * 0.5 + one.phase) * size * 0.035;
        const calm = 1 - Math.exp(-seconds * 1.3);
        one.vx += (drift - one.vx) * calm;
        one.vy += (up - one.vy) * calm;
        // Air that the hand pushes ahead.
        const near = hand.near(one.x, one.y, one.radius + size * 0.12);
        if (near > 0.01) {
          const [x, y] = [one.x - hand.x, one.y - hand.y];
          const far = Math.hypot(x, y) || 1;
          const inside = Math.max(0, one.radius + 3 - far);
          one.vx +=
            near *
            (clamp(pointer.vx, -size * 2, size * 2) * 3 +
              (x / far) * inside * 12) *
            seconds;
          one.vy +=
            near *
            (clamp(pointer.vy, -size * 2, size * 2) * 3 +
              (y / far) * inside * 12) *
            seconds;
          one.wobble = Math.min(
            1,
            one.wobble +
              near * Math.hypot(pointer.vx, pointer.vy) * seconds * 0.05,
          );
        }
        for (const other of all) {
          if (other === one) continue;
          const [x, y] = [one.x - other.x, one.y - other.y];
          const far = Math.hypot(x, y) || 1;
          const room = one.radius + other.radius;
          if (far >= room) continue;
          const push = ((room - far) / far) * 14 * seconds;
          one.vx += x * push;
          one.vy += y * push;
          one.wobble = Math.min(1, one.wobble + seconds * 2);
        }
        one.x += one.vx * seconds;
        one.y += one.vy * seconds;
        const { radius } = one;
        if (one.x < radius) one.vx += size * 3 * seconds;
        if (one.x > columns - radius) one.vx -= size * 3 * seconds;
      }
      // One that left above comes back from below, unless there are enough.
      const gone = all.filter(
        (one) => one.y < -one.radius * 1.2 && one !== growing,
      );
      for (const one of gone) all = all.filter((other) => other !== one);
      while (all.length < most) {
        const radius = size * (0.045 + 0.13 * random() ** 1.6);
        all.push({
          ...make(
            random() * columns,
            height + radius * 1.2 + height * 0.25 * random(),
            radius,
          ),
          age: 9,
        });
      }
      if (all.length > most + 14) pop(all.find((one) => one !== growing));
    };

    const draw = (time) => {
      const shown = smooth(0, 1.2, time);
      for (let i = 0; i < columns * rows; i++) {
        const n = noiseAt(i);
        if (n > 0.988)
          grid.put(
            i % columns,
            Math.floor(i / columns),
            0.16 + 0.12 * Math.sin(time * 1.5 + i),
            46,
            sky,
          );
      }
      for (const { x, y, radius: full, phase, leaf, wobble, age } of all) {
        const radius = full * smooth(0, 0.35, age + 0.05);
        if (radius < 1) continue;
        const swing = 0.025 + 0.1 * wobble;
        const edge = (angle) =>
          1 +
          swing * Math.sin(angle * 2 + time * 7 + phase) +
          swing * 0.6 * Math.sin(angle * 3 - time * 9);
        if (leaf && radius > 6)
          drawLeaf(grid, {
            x,
            y: y + radius * 0.06,
            radius: radius * 0.46,
            turn: Math.sin(time * 0.6 + phase) * 0.6,
            hearts: phase > 3 ? 4 : 3,
            light: 0.75 * shown,
          });
        eachIn(
          grid,
          x,
          y,
          radius * 1.15,
          radius * 1.15,
          (u, v, column, row) => {
            const angle = Math.atan2(v, u);
            const far = (Math.hypot(u, v) * 1.15) / edge(angle);
            if (far > 1) return;
            const rim = far ** 7;
            // Colors of thin soap run down along the inside.
            const flow =
              v * 2.2 +
              Math.sin(u * 3.4 + time * 0.9 + phase) * 0.7 +
              time * 0.35 +
              phase +
              far * 1.6;
            const color = film[Math.floor(((((flow * 0.5) % 1) + 1) % 1) * 5)];
            const window = band(Math.hypot(u + 0.45, (v + 0.5) * 0.9), 0.17);
            const low = 0.45 * band(Math.hypot(u - 0.48, v - 0.55), 0.15);
            const value =
              (0.05 +
                0.72 *
                  rim *
                  (0.75 + 0.25 * Math.sin(angle * 3 + time + phase)) +
                0.13 * far ** 2 * (0.5 + 0.5 * Math.sin(flow * 6)) +
                0.95 * window +
                low) *
              shown;
            const thin = radius < 3.2;
            const i = row * columns + column;
            if (value < grid.light[i] && window + low < 0.3) return;
            if (value > 0.07)
              grid.put(
                column,
                row,
                clamp(value),
                thin ? 111 : 0,
                window > 0.35 || low > 0.25 ? cream : color,
              );
          },
        );
        const steps = Math.ceil(radius * 9);
        for (let i = 0; i < steps; i++) {
          const angle = (i / steps) * 6.2832;
          const r = radius * edge(angle);
          const flow = angle * 0.8 + time * 0.5 + phase;
          const color = film[Math.floor(((((flow * 0.5) % 1) + 1) % 1) * 5)];
          const value = 0.62 + 0.38 * Math.sin(angle * 2 + 2.2 + phase * 0.2);
          if (radius > 3.2)
            lay(
              grid,
              x + Math.cos(angle) * r,
              y + Math.sin(angle) * r,
              clamp(value, 0.3) * shown,
              color,
              slope(-Math.sin(angle), Math.cos(angle)),
            );
        }
      }
      sparks.draw();
    };
    return playable(grid, draw, move, {
      grabs: (x, y) => Boolean(under(x, y)),
    });
  },
};
