import { cream, gold, green, rose, sky, violet } from "../grid.js";
import { mirror, stars } from "../effects.js";
import { drawLeaf } from "../forms.js";
import { band, clamp, noiseAt, smooth } from "../math.js";
import { createHand, createSparks, playable } from "../play.js";
import { dab, eachIn, lay, stroke } from "../strokes.js";
import { spring } from "../touch.js";

const tones = [gold, rose, sky, green, violet];

// A Ferris wheel at night, beside the sea. A hand turns it.
export const ferrisWheel = {
  seconds: 14,
  still: 4,
  create(grid) {
    const { columns, rows, height, aspect, pointer } = grid;
    const shore = Math.round(rows * 0.85);
    const ground = shore * aspect;
    const radius = Math.min(columns * 0.42, height * 0.355);
    const [cx, cy] = [columns / 2, ground - radius * 1.22];
    const count = 10;
    const cabins = Array.from({ length: count }, (_, i) => ({
      turn: (i / count) * 6.2832,
      swing: { at: 0, speed: 0 },
      tone: tones[i % 5],
    }));
    const hand = createHand(grid);
    const sparks = createSparks(grid, { fall: 25, life: 1.2 });
    let angle = 0.2;
    let speed = 0.16;
    let party = 0;

    const draw = (time) => {
      const shown = smooth(0, 1.4, time);
      stars(grid, time, shore, cream, 0.985);
      // A town on the other side of the bay.
      for (let column = 0; column < columns; column++) {
        const house = Math.floor(column / 5);
        const tall = height * (0.03 + 0.1 * noiseAt(house * 17));
        for (let y = ground - tall; y < ground; y += aspect) {
          const row = Math.floor(y / aspect);
          const window = noiseAt(row * 311 + column) > 0.9;
          const on = noiseAt(row * 71 + column + Math.floor(time * 0.3)) > 0.2;
          grid.put(
            column,
            row,
            window && on ? 0.5 : 0.1 + 0.05 * noiseAt(house),
            0,
            window && on ? gold : green,
          );
        }
      }
      // Legs behind and in front of the wheel.
      for (const [foot, light] of [
        [0.55, 0.6],
        [0.4, 0.36],
      ])
        for (const side of [-1, 1])
          for (const nudge of [0, 1])
            stroke(
              grid,
              [cx + nudge, cy],
              [cx + side * radius * foot + nudge, ground - 1],
              light * shown,
            );
      for (let i = 0; i < count; i++) {
        const own = angle + (i / count) * 6.2832;
        const [c, s] = [Math.cos(own), Math.sin(own)];
        stroke(grid, [cx, cy], [cx + c * radius, cy + s * radius], (t) => {
          const run = band(
            ((t * 1.2 - time * 0.7 - i * 0.2) % 1.2) + 0.6,
            0.09,
          );
          return (0.3 + 0.12 * t + (0.35 + 0.4 * party) * run) * shown;
        });
        const next = own + 6.2832 / count;
        stroke(
          grid,
          [cx + c * radius * 0.86, cy + s * radius * 0.86],
          [cx + Math.cos(next) * radius, cy + Math.sin(next) * radius],
          0.28 * shown,
        );
      }
      // Lamps chase each other around two rings.
      for (const [part, way] of [
        [1, 1],
        [0.86, -1],
      ]) {
        const lamps = Math.round(radius * part * 2.4);
        for (let i = 0; i < lamps; i++) {
          const own = angle + (i / lamps) * 6.2832;
          const wave =
            0.5 +
            0.5 *
              Math.sin(
                (i / lamps) * 6.2832 * 5 - time * (2.4 + 9 * party) * way,
              );
          const color = tones[Math.floor((i / lamps) * 10) % 5];
          lay(
            grid,
            cx + Math.cos(own) * radius * part,
            cy + Math.sin(own) * radius * part,
            (0.45 + 0.55 * wave ** 3) * shown,
            wave > 0.5 ? (party > 0.15 ? color : gold) : green,
            wave > 0.85 ? 42 : 111,
          );
        }
      }
      drawLeaf(grid, {
        x: cx,
        y: cy,
        radius: radius * 0.27 * shown,
        turn: angle * 1.0,
        hearts: 4,
        gap: 1.5,
        light: 1.1,
      });
      // Cabins stay upright and swing.
      const [w, h] = [
        Math.max(2.4, radius * 0.115),
        Math.max(3, radius * 0.13),
      ];
      for (const { turn, swing, tone } of cabins) {
        const own = angle + turn;
        const [x, y] = [
          cx + Math.cos(own) * radius,
          cy + Math.sin(own) * radius,
        ];
        const [c, s] = [Math.cos(swing.at), Math.sin(swing.at)];
        const place = (a, b) => [x + a * c - b * s, y + a * s + b * c];
        for (let b = 0; b <= h * 2; b += aspect * 0.5)
          for (let a = -w; a <= w; a += 0.5) {
            const [p, q] = [a / w, b / h];
            // A round roof, a window and a round bottom.
            const roof = q < 0.75;
            if (roof && Math.abs(p) > smooth(-0.1, 0.75, q)) continue;
            if (q > 1.6 && Math.abs(p) > 1 - (q - 1.6) * 1.1) continue;
            const window = q > 0.8 && q < 1.3 && Math.abs(p) < 0.78;
            dab(
              grid,
              ...place(a, b),
              (window
                ? 0.92 - 0.2 * Math.abs(p)
                : 0.72 - 0.3 * p - (roof ? 0 : 0.12)) * shown,
              window ? cream : tone,
            );
          }
      }
      sparks.draw();
      for (let column = 0; column < columns; column++)
        lay(grid, column, ground - 1, 0.42, green, column % 4 ? 61 : 43);
      mirror(grid, shore, time, 0.9);
    };
    return playable(
      grid,
      draw,
      (seconds, taps) => {
        hand.move(seconds);
        const [x, y] = [pointer.x - cx, pointer.y - cy];
        const far = Math.max(radius * 0.35, Math.hypot(x, y));
        if (pointer.over || pointer.held) {
          const push = (x * pointer.vy - y * pointer.vx) / far ** 2;
          const part = 1 - Math.exp(-seconds * (pointer.held ? 20 : 1.6));
          speed +=
            (clamp(push, -5, 5) - speed) *
            part *
            (pointer.held || Math.abs(push) > 0.3 ? 1 : 0);
        }
        for (const [tx, ty] of taps) {
          speed += (speed < 0 ? -1 : 1) * 2.2;
          party = 1;
          sparks.burst(tx, ty, { many: 16, speed: radius * 0.8 });
        }
        speed = clamp(speed, -5, 5);
        // Slowly back to its own pace.
        if (!pointer.held)
          speed +=
            ((speed < -0.3 ? -0.16 : 0.16) - speed) *
            (1 - Math.exp(-seconds * 0.6));
        party *= Math.exp(-seconds * 0.6);
        angle += speed * seconds;
        for (const { turn, swing } of cabins) {
          // Turning throws them outward.
          const outward = clamp(speed * Math.abs(speed) * 0.09, -0.9, 0.9);
          const lean =
            -Math.cos(angle + turn) * Math.abs(outward) +
            Math.sin(angle + turn) * speed * 0.12;
          spring(swing, clamp(lean, -1, 1), seconds, 30, 0.22);
        }
        sparks.move(seconds);
      },
      {
        grabs: (x, y) =>
          Math.abs(Math.hypot(x - cx, y - cy) - radius) <
          Math.max(4, radius * 0.16),
      },
    );
  },
};
