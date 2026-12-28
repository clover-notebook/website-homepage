import { gold, green, plain, rose } from "../grid.js";
import { mirror, stars } from "../effects.js";
import { createForm, createSet, pose } from "../forms.js";
import { leafLight } from "../leaf.js";
import { band, clamp, noiseAt, smooth } from "../math.js";
import { createClock } from "../touch.js";

// Paper lanterns rise over a lake at night. One of them carries a clover.
export const lanterns = {
  seconds: 14,
  still: 6,
  create(grid, random) {
    const { columns, rows, aspect, height } = grid;
    const shore = Math.round(rows * 0.8);
    const ground = shore * aspect;
    const size = Math.min(height * 0.23, columns * 0.22);
    const set = createSet(grid);
    const outline = (u) => [
      0.33 + 0.17 * Math.sin((1 - u) * 1.9),
      -0.6 + 1.2 * u,
    ];
    const paper = (tone, marked) => {
      const mark = (u, v) => {
        const side = ((v * 2 + 0.5) % 1) - 0.5;
        const [r, y] = outline(u);
        return leafLight(
          (Math.sin(side * Math.PI) * r) / 0.4,
          y / 0.4,
          4,
          0.12,
        );
      };
      return createForm(0.7 / size)
        .revolve(outline, {
          open: true,
          tone: (u, v) => (marked && mark(u, v) > 0 ? plain : tone),
          // The flame is at the bottom, and thin ribs hold the paper.
          shade: (u, v) => {
            const leaf = marked && mark(u, v);
            if (leaf) return leaf > 0 ? 1.5 : 0.25;
            return (
              (0.7 + 0.8 * u) *
              (Math.abs(Math.sin(v * Math.PI * 7)) < 0.16 ? 0.55 : 1) *
              (u > 0.94 ? 1.4 : 1)
            );
          },
        })
        .surface(
          (u, v) => [
            0.483 * u * Math.cos(v * 6.2832),
            -0.6 - 0.07 * (1 - u * u),
            0.483 * u * Math.sin(v * 6.2832),
          ],
          { open: true, tone, shade: 0.6 },
        )
        .done();
    };
    const papers = [paper(gold), paper(green, true), paper(rose)];
    const count = Math.round(
      clamp((columns * height) / size ** 2 / 2.6, 6, 22),
    );
    const all = Array.from({ length: count }, (_, i) => ({
      side: ((i * 0.618 + 0.18) % 1) * 1.04 - 0.02,
      start: (i / count + random() * 0.05) % 1,
      scale: i < 2 ? 1 : 0.28 + 0.62 * random() ** 1.4,
      kind: i === 1 ? 1 : i % 6 === 4 ? 2 : 0,
      phase: random() * 6,
      // Where hands and other lanterns pushed it, and how fast it moves.
      dx: 0,
      dy: 0,
      vx: 0,
      vy: 0,
      lean: 0,
      warm: 0,
    })).sort((a, b) => a.scale - b.scale);
    const hill = (column) =>
      ground -
      height *
        (0.05 +
          0.035 * Math.sin(column * 0.05 + 1) +
          0.02 * Math.sin(column * 0.13));
    const { pointer } = grid;
    const clock = createClock();
    let carried;
    const spots = (time) => {
      const span = ground + size * 2.4;
      for (const one of all) {
        const high = (one.start + time * 0.02 * (0.5 + one.scale)) % 1;
        // A lantern that starts again below the picture has forgotten all.
        if (high < one.high) Object.assign(one, { dx: 0, dy: 0, vx: 0, vy: 0 });
        one.high = high;
        one.x =
          one.side * columns +
          Math.sin(time * 0.5 + one.phase) * size * 0.16 +
          one.dx;
        one.y = ground + size * 1.1 - high * span + one.dy;
      }
    };
    /** The nearest lantern under a point. Fingers need some room around it. */
    const under = (x, y) =>
      all.findLast(
        (one) =>
          Math.hypot((x - one.x) / 0.85, y - one.y) <
          Math.max(size * one.scale * 0.62, 5),
      );
    const move = (seconds) => {
      if (!pointer.held) carried = undefined;
      else if (carried === undefined)
        carried = under(pointer.x, pointer.y) ?? false;
      const drag = Math.exp(-1.1 * seconds);
      // A tap on the sky is a puff of wind.
      for (const [x, y] of pointer.taps.splice(0)) {
        if (under(x, y)) continue;
        for (const one of all) {
          const far = Math.hypot(one.x - x, one.y - y) || 1;
          const puff = size * 3 * Math.exp(-((far / (size * 3.2)) ** 2));
          one.vx += ((one.x - x) / far) * puff;
          one.vy += ((one.y - y) / far) * puff;
        }
      }
      for (const one of all) {
        const held = one === carried;
        one.warm += ((held ? 1 : 0) - one.warm) * Math.min(1, seconds * 7);
        if (held) {
          const pull = Math.min(1, seconds * 14);
          const [vx, vy] = [pointer.x - one.x, pointer.y - one.y];
          one.dx += vx * pull;
          one.dy += vy * pull;
          one.vx = (vx * pull) / Math.max(seconds, 0.01);
          one.vy = (vy * pull) / Math.max(seconds, 0.01);
        } else {
          // The wind of a hand that passes by.
          if (pointer.over) {
            const near = Math.exp(
              -(
                ((pointer.x - one.x) ** 2 + (pointer.y - one.y) ** 2) /
                (size * 0.9) ** 2
              ),
            );
            one.vx += pointer.vx * near * seconds * 1.6;
            one.vy += pointer.vy * near * seconds * 1.6;
          }
          // Slowly back to its own way.
          one.vx = (one.vx - one.dx * 0.6 * seconds) * drag;
          one.vy = (one.vy - one.dy * 0.6 * seconds) * drag;
          // Nobody can throw them out of the picture.
          const fast = Math.hypot(one.vx, one.vy) / (size * 3);
          if (fast > 1) {
            one.vx /= fast;
            one.vy /= fast;
          }
          const inside = size * one.scale * 0.5;
          if (one.x < inside && one.dx < 0) one.vx += size * 9 * seconds;
          if (one.x > columns - inside && one.dx > 0)
            one.vx -= size * 9 * seconds;
          if (one.y < inside && one.dy < 0) one.vy += size * 9 * seconds;
          if (one.y > ground - inside && one.dy > 0)
            one.vy -= size * 9 * seconds;
          one.dx += one.vx * seconds;
          one.dy += one.vy * seconds;
        }
        one.lean +=
          (clamp(one.vx / size / 5, -0.6, 0.6) - one.lean) *
          Math.min(1, seconds * 6);
      }
      // The one that is carried takes the others along like a slow wave, and
      // all of them bump into each other softly.
      for (const a of all)
        for (const b of all) {
          if (a === b || b === carried) continue;
          const [x, y] = [b.x - a.x, b.y - a.y];
          const far = Math.hypot(x, y) || 1;
          const room = size * (a.scale + b.scale) * 0.56;
          if (
            far < room &&
            (a === carried || Math.abs(a.scale - b.scale) < 0.45)
          ) {
            const push =
              ((room - far) / far) * seconds * (a === carried ? 26 : 5);
            b.vx += x * push;
            b.vy += y * push;
          }
          if (a !== carried) continue;
          const pulled =
            Math.exp(-((far / (size * 3)) ** 2)) * seconds * 1.5 * b.scale;
          b.vx += a.vx * pulled;
          b.vy += a.vy * pulled;
        }
    };
    const draw = (time) => {
      const seconds = clock(time);
      spots(time);
      if (seconds) move(seconds);
      const shown = smooth(0, 1.2, time);
      set.look({ x: columns / 2, y: ground / 2, size, time });
      stars(grid, time, shore, plain, 0.986);
      for (const { x: px, y: py, scale, kind, phase, lean, warm } of all) {
        const flicker =
          0.8 +
          0.13 * Math.sin(time * 9 + phase) +
          0.07 * Math.sin(time * 23 + phase);
        const tone = [gold, green, rose][kind];
        // Light around it, which the dark sky takes up.
        const reach = size * scale * (1.35 + 0.5 * warm);
        for (
          let row = Math.max(0, Math.floor((py - reach) / aspect));
          row <= Math.min(shore - 1, (py + reach) / aspect);
          row++
        )
          for (
            let column = Math.max(0, Math.floor(px - reach));
            column <= Math.min(columns - 1, px + reach);
            column++
          ) {
            const far =
              Math.hypot(column - px, ((row + 0.5) * aspect - py) * 0.85) /
              reach;
            const value =
              (0.27 + 0.13 * warm) *
              smooth(1, 0.35, far) *
              flicker *
              (0.5 + 0.5 * scale) *
              shown;
            const i = row * columns + column;
            if (
              value > 0.05 &&
              grid.light[i] < 0.1 &&
              noiseAt(i) < 0.4 + value * 1.5
            )
              grid.put(column, row, value, 46, tone);
          }
        // Its own place for the perspective, so that all look from the side.
        set.look({ x: px, y: py, size, time: time + phase });
        set.draw(
          papers[kind],
          pose({
            yaw: time * 0.35 + phase,
            roll: Math.sin(time * 0.7 + phase) * 0.09 + lean,
            pitch: -0.14 + 0.1 * Math.sin(time * 0.4 + phase),
            scale,
          }),
          {
            glow: 0.14 * flicker + 0.12 * warm,
            dim: (0.85 + 0.25 * scale) * shown,
            shine: 0.5,
          },
        );
        const flame = Math.floor((py + 0.62 * size * scale) / aspect);
        for (let k = -1; k <= 1; k++)
          if (flame < shore)
            grid.put(
              Math.round(px + k),
              flame,
              (k ? 0.6 : 1) * flicker * shown,
              k ? 42 : 87,
              tone === gold ? plain : gold,
            );
      }
      for (let column = 0; column < columns; column++)
        for (let row = Math.floor(hill(column) / aspect); row < shore; row++) {
          const top = band(row - Math.floor(hill(column) / aspect), 0.7);
          grid.put(
            column,
            row,
            0.13 + 0.25 * top + 0.08 * noiseAt(row * 77 + column),
          );
        }
      mirror(grid, shore, time, 0.9);
    };
    return Object.assign(draw, { interactive: true, grabs: under });
  },
};
