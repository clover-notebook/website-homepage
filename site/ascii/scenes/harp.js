import { cream, gold, green, rose, sky, violet } from "../grid.js";
import { stars } from "../effects.js";
import { drawLeaf } from "../forms.js";
import { band, clamp, smooth } from "../math.js";
import { createHand, playable } from "../play.js";
import { ball, dab, lay, slope } from "../strokes.js";

const tones = [green, sky, violet, rose, gold];
// The order in which it plays when nobody touches it.
const tune = [0, 2, 4, 7, 9, 7, 4, 2, 1, 3, 5, 8, 10, 8, 5, 3];

// A harp made of light. A hand that brushes over the strings plays them.
export const harp = {
  seconds: 13,
  still: 3.2,
  create(grid) {
    const { columns, rows, height, aspect, pointer } = grid;
    const size = Math.min(columns * 0.42, height * 0.42);
    const [cx, cy] = [columns / 2, height * 0.51];
    const count = Math.round(clamp(size / 3, 9, 17));
    // The neck is a wave at the top, the body leans from the lower left.
    const neck = (t) => [
      cx - size * 0.72 + t * size * 1.5,
      cy - size * (0.66 + 0.2 * Math.sin(t * 5.2 + 0.5) + 0.12 * t),
    ];
    const body = (t) => [
      cx - size * 0.56 + t * size * 1.36,
      cy + size * (0.86 - 1.24 * t ** 1.25),
    ];
    const strings = Array.from({ length: count }, (_, i) => {
      const t = (i + 1) / (count + 1);
      const [top, bottom] = [neck(t * 0.86 + 0.06), body(t * 0.86 + 0.06)];
      // Strings hang straight, whatever the frame does.
      const x = (top[0] + bottom[0]) / 2;
      return {
        x,
        top: top[1],
        bottom: bottom[1],
        tone: tones[i % 5],
        loud: 0,
        since: 9,
        at: 0.5,
        quick: 17 + i * 1.6,
      };
    });
    const hand = createHand(grid);
    let notes = [];
    let last;
    let quiet = 0.4;
    let beat = 0;
    let wave = 0;
    const pluck = (string, at, loud) => {
      Object.assign(string, {
        loud: Math.max(string.loud, loud),
        since: 0,
        at: clamp(at, 0.12, 0.88),
      });
      notes.push({
        x: string.x,
        y: string.top + (string.bottom - string.top) * string.at,
        age: 0,
        tone: string.tone,
        seed: notes.length + string.x,
        code: loud > 0.7 ? 100 : 74,
      });
      if (notes.length > 40) notes.shift();
    };

    const draw = (time) => {
      const shown = smooth(0, 1.2, time);
      stars(grid, time, rows, cream, 0.988);
      // Sound rolls away as faint arcs.
      for (const { x, top, bottom, loud, since, tone } of strings) {
        if (loud < 0.12) continue;
        const middle = (top + bottom) / 2;
        for (let ring = 0; ring < 3; ring++) {
          const far = (since * 0.55 + ring * 0.16) * size;
          for (let a = -0.75; a < 0.75; a += 0.9 / Math.max(6, far))
            for (const side of [-1, 1])
              lay(
                grid,
                x + side * Math.cos(a) * far,
                middle + Math.sin(a) * far,
                0.34 * loud * (1 - far / size / 1.7),
                tone,
                side * a > 0 ? 41 : 40,
              );
        }
      }
      // Pillar, body and neck, lit from the left.
      const beam = (path, wide, light, { from = 0, to = 1 } = {}) => {
        const steps = Math.ceil(size * 4);
        for (let i = 0; i <= steps; i++) {
          const t = from + ((to - from) * i) / steps;
          const [x, y] = path(t);
          const [nx, ny] = path(t + 0.01);
          const far = Math.hypot(nx - x, ny - y) || 1;
          const [ux, uy] = [(ny - y) / far, -(nx - x) / far];
          const w = wide(t);
          for (let k = -w; k <= w; k += 0.6) {
            const q = k / w;
            const flash = band(t - ((time * 0.42) % 1.8) + 0.4, 0.05);
            dab(
              grid,
              x + ux * k,
              y + uy * k,
              (0.3 +
                0.42 * Math.sqrt(1 - q * q) +
                0.3 * band(q + 0.35, 0.25) +
                0.4 * flash) *
                light *
                shown,
              gold,
            );
          }
        }
      };
      beam(
        (t) => body(t * 1.04 - 0.02),
        (t) => size * (0.1 - 0.055 * t),
        0.8,
      );
      for (const { x, top, bottom, tone, loud, since, at, quick } of strings) {
        const long = bottom - top;
        const near = hand.near(x, hand.y, size * 0.09);
        const steps = Math.ceil((long / aspect) * 1.5);
        let before = x;
        for (let i = 0; i <= steps; i++) {
          const t = i / steps;
          const y = top + long * t;
          // Two overtones make the shape travel along the string.
          const swing =
            Math.sin(Math.PI * t) * Math.cos(since * quick) +
            0.5 *
              Math.sin(2 * Math.PI * t) *
              Math.cos(since * quick * 2 + at * 3) +
            0.25 * Math.sin(3 * Math.PI * t) * Math.cos(since * quick * 3);
          const wide = loud * size * 0.034;
          const px = x + swing * wide;
          const spark = loud * band(t - at, 0.1 + since * 0.5);
          lay(
            grid,
            px,
            y,
            (0.42 +
              0.12 * Math.sin(t * 9 - time * 2 + x) +
              0.5 * loud +
              0.3 * spark +
              0.3 * near) *
              shown,
            loud > 0.08 || near > 0.3 ? tone : green,
            slope(px - before + 0.001, long / steps + aspect * 0.4),
          );
          // The blur of a string that moves too fast to see.
          if (wide > 0.7)
            for (const side of [-1, 1])
              lay(
                grid,
                x + side * Math.sin(Math.PI * t) * wide * 1.3,
                y,
                0.3 * loud,
                tone,
                58,
              );
          before = px;
        }
        dab(grid, x, bottom, 0.95 * shown, cream, 111);
        dab(grid, x, top, 0.95 * shown, cream, 111);
      }
      const [nx, ny] = neck(0);
      const [bx, by] = body(0);
      // The straight pillar stands at the left, where the strings are longest.
      beam(
        (t) => [
          nx + (bx - size * 0.1 - nx) * t - Math.sin(t * 3.14) * size * 0.05,
          ny + (by + size * 0.06 - ny) * t,
        ],
        (t) => size * (0.045 + 0.012 * Math.cos(t * 6.28)),
        1,
      );
      beam(neck, (t) => size * (0.05 + 0.025 * Math.sin(t * 3.14)), 1);
      ball(grid, nx, ny - size * 0.03, size * 0.12, {
        tone: gold,
        base: 0.3,
        light: shown,
      });
      drawLeaf(grid, {
        x: nx,
        y: ny - size * 0.03,
        radius: size * 0.17 * shown,
        turn: 0.4 + 0.15 * Math.sin(time) + wave * 0.3,
        hearts: 4,
        gap: 1,
        light: 1.1,
      });
      ball(grid, ...neck(1), size * 0.075, {
        tone: gold,
        base: 0.3,
        light: shown,
      });
      for (let k = -size * 0.16; k < size * 0.3; k++)
        for (let j = 0; j < 2; j++)
          dab(
            grid,
            bx + k,
            by + size * 0.1 + j * aspect,
            (0.7 - 0.25 * j) * shown,
            gold,
            61,
          );
      for (const { x, y, age, tone, seed, code } of notes) {
        const left = 1 - age / 2.4;
        const px = x + Math.sin(age * 2.4 + seed) * size * 0.07 * (1 + age);
        lay(grid, px, y - age * size * 0.42, left, tone, code);
        lay(grid, px + 1, y - age * size * 0.42 - aspect, left * 0.6, tone, 96);
      }
    };
    return playable(grid, draw, (seconds, taps) => {
      hand.move(seconds);
      wave *= Math.exp(-seconds * 2);
      for (const string of strings) {
        string.since += seconds;
        string.loud *= Math.exp(-seconds * 1.35);
      }
      for (const note of notes) note.age += seconds;
      notes = notes.filter(({ age }) => age < 2.4);
      const { x, y, over, held } = pointer;
      if (over || held) {
        // Every string between the last place and this one was crossed.
        if (last !== undefined)
          for (const string of strings) {
            const inside = y > string.top - 3 && y < string.bottom + 3;
            if (inside && (last - string.x) * (x - string.x) < 0)
              pluck(
                string,
                (y - string.top) / (string.bottom - string.top),
                clamp(0.45 + Math.abs(pointer.vx) / size / 4),
              );
          }
        last = x;
        quiet = 1.4;
      } else last = undefined;
      for (const [tx] of taps) {
        // A tap plays a run away from the finger.
        wave = 1;
        for (const string of strings) {
          const far = Math.abs(string.x - tx);
          if (far < size * 0.5) pluck(string, 0.5, 1 - far / size);
        }
        quiet = 1.6;
      }
      quiet -= seconds;
      if (quiet <= 0) {
        pluck(
          strings[tune[beat % tune.length] % count],
          0.35 + 0.3 * (beat % 2),
          0.72,
        );
        beat++;
        quiet = beat % 8 === 0 ? 0.62 : 0.27;
      }
    });
  },
};
