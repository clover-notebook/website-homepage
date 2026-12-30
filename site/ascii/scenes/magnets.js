import { cream, green, rose, sky } from "../grid.js";
import { band, clamp, noiseAt, smooth } from "../math.js";
import { createClock } from "../touch.js";
import { createHand, createRings } from "../play.js";
import { ball, eachIn, lay } from "../strokes.js";

const needles = [45, 92, 124, 47];

// Iron needles between magnets. They turn along the field, line by line.
export const magnets = {
  seconds: 12,
  still: 4,
  create(grid, random) {
    const { columns, rows, height, aspect, pointer } = grid;
    const size = Math.min(columns, height);
    const [cx, cy] = [columns / 2, height / 2];
    const radius = Math.max(2.6, size * 0.055);
    const start = random() * 6;
    const poles = [1, -1, 1, -1].map((charge, i) => ({
      charge,
      turn: (i / 4) * 6.2832 + start,
      x: 0,
      y: 0,
      // Where a hand left it, compared with its own way.
      dx: 0,
      dy: 0,
      vx: 0,
      vy: 0,
    }));
    // The angle of each needle and how fast it turns.
    const cells = columns * rows;
    const angle = new Float32Array(cells);
    const spin = new Float32Array(cells);
    const hand = createHand(grid);
    const rings = createRings(grid, { speed: 0.7, trail: false });
    let settled = false;
    let carried;
    let flip = 0;
    const under = (x, y) =>
      poles.find(
        (one) => Math.hypot(one.x - x, one.y - y) < Math.max(radius * 1.5, 4.5),
      );

    const place = (time) => {
      for (const one of poles) {
        const own = one.turn + time * 0.16;
        one.x =
          cx + Math.cos(own) * Math.min(columns * 0.3, height * 0.42) + one.dx;
        one.y = cy + Math.sin(own) * height * 0.26 + one.dy;
      }
    };
    const move = (seconds) => {
      if (!pointer.held) carried = undefined;
      else carried ??= under(pointer.x, pointer.y) ?? false;
      for (const one of poles) {
        if (one === carried) {
          const pull = 1 - Math.exp(-seconds * 18);
          one.vx = one.vy = 0;
          one.dx += (pointer.x - one.x) * pull;
          one.dy += (pointer.y - one.y) * pull;
          continue;
        }
        let [fx, fy] = [-one.dx * 1.1, -one.dy * 1.1];
        // The others feel the one that is carried.
        if (carried) {
          const [x, y] = [carried.x - one.x, carried.y - one.y];
          const far = Math.hypot(x, y) || 1;
          const force =
            (-carried.charge * one.charge * size * 26) /
            Math.max(far, radius * 3);
          fx += (x / far) * force;
          fy += (y / far) * force;
          if (far < radius * 2.4) {
            fx -= (x / far) * size * 5;
            fy -= (y / far) * size * 5;
          }
        }
        const drag = Math.exp(-seconds * 3);
        one.vx = (one.vx + fx * seconds) * drag;
        one.vy = (one.vy + fy * seconds) * drag;
        one.dx += one.vx * seconds;
        one.dy += one.vy * seconds;
      }
    };
    const clock = createClock();
    const draw = (time) => {
      const seconds = clock(time);
      place(time);
      if (seconds) {
        hand.move(seconds);
        const taps = pointer.taps.splice(0);
        rings.move(seconds, taps);
        if (taps.length) {
          // A tap turns every magnet around.
          for (const one of poles) one.charge *= -1;
          flip = 1;
        }
        flip *= Math.exp(-seconds * 1.5);
        move(seconds);
      }
      const shown = smooth(0, 1.2, time);
      const stiff = seconds * 60;
      const damp = Math.exp(-seconds * 5);
      for (let i = 0; i < cells; i++) {
        const x = (i % columns) + 0.5;
        const y = (Math.floor(i / columns) + 0.5) * aspect;
        let [fx, fy, stream, height_] = [0, 0, 0, 0];
        for (const { charge, x: px, y: py } of poles) {
          const [dx, dy] = [x - px, y - py];
          const far = dx * dx + dy * dy + 0.5;
          fx += (charge * dx) / far;
          fy += (charge * dy) / far;
          stream += charge * Math.atan2(dy, dx);
          height_ += charge * Math.log(far) * 0.5;
        }
        // A hand is a weak magnet too: needles near it point at it.
        const near = hand.near(x, y, size * 0.2);
        if (near > 0.02) {
          const far = Math.hypot(hand.x - x, hand.y - y) + 1;
          fx += ((hand.x - x) / far) * near * 0.35;
          fy += ((hand.y - y) / far) * near * 0.35;
        }
        const goal = Math.atan2(fy, fx);
        if (!settled) angle[i] = goal;
        else if (seconds) {
          const off = Math.atan2(
            Math.sin(goal - angle[i]),
            Math.cos(goal - angle[i]),
          );
          spin[i] = clamp((spin[i] + off * stiff) * damp, -25, 25);
          angle[i] += spin[i] * seconds;
        }
        const strong = Math.min(1, Math.hypot(fx, fy) * size * 0.16);
        // Lines of the field, with light that runs from pole to pole.
        const line = 0.5 + 0.5 * Math.cos(stream * 6);
        const run = 0.5 + 0.5 * Math.sin(height_ * 5 + time * 2.6);
        const turning = Math.min(1, Math.abs(spin[i]) * 0.12);
        const value =
          0.05 +
          0.85 * line ** 4 * (0.45 + 0.55 * strong) * (0.55 + 0.45 * run) +
          0.1 * strong +
          0.35 * near +
          0.22 * turning +
          0.6 * rings.at(x, y) +
          0.05 * noiseAt(i);
        const side = height_ + 0.0001;
        const quarter = ((Math.round(angle[i] / 0.7854) % 4) + 4) % 4;
        grid.light[i] = clamp(value * shown);
        grid.glyph[i] = needles[quarter];
        grid.tone[i] = side < -1.15 ? rose : side > 1.15 ? sky : green;
      }
      settled = true;
      for (const one of poles) {
        const tone = one.charge > 0 ? rose : sky;
        const grown = radius * (one === carried ? 1.25 : 1) * (1 + 0.2 * flip);
        eachIn(
          grid,
          one.x,
          one.y,
          grown * 1.5,
          grown * 1.5,
          (u, v, column, row) => {
            if (Math.hypot(u, v) < 0.86) grid.put(column, row, 0);
          },
        );
        ball(grid, one.x, one.y, grown, { tone, base: 0.3, light: shown });
        const sign = one.charge > 0 ? 43 : 45;
        for (const nudge of [-1, 0, 1]) {
          eachIn(grid, one.x + nudge, one.y, 0.9, 0.99, (u, v, column, row) =>
            grid.put(column, row, shown, sign, cream),
          );
        }
      }
      for (const one of poles)
        if (one === carried)
          for (let a = 0; a < 6.28; a += 0.2)
            lay(
              grid,
              one.x + Math.cos(a) * radius * 2,
              one.y + Math.sin(a) * radius * 2,
              0.6 + 0.3 * band(Math.sin(a * 3 + time * 5), 0.5),
              cream,
              46,
            );
    };
    return Object.assign(draw, { interactive: true, grabs: under });
  },
};
