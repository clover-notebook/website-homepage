import { cream, gold, green, rose } from "../grid.js";
import { stars } from "../effects.js";
import { drawLeaf } from "../forms.js";
import { band, clamp, noiseAt, smooth } from "../math.js";
import { createAir, createHand, playable } from "../play.js";
import { dab, eachIn, stroke } from "../strokes.js";
import { spring } from "../touch.js";

// An owl on a branch in front of the moon. It never loses sight of a hand.
export const owl = {
  seconds: 12,
  still: 4,
  create(grid, random) {
    const { columns, rows, height, aspect } = grid;
    const size = Math.min(columns * 0.42, height * 0.42);
    const [cx, cy] = [columns / 2, height * 0.5];
    const hand = createHand(grid);
    const air = createAir(grid, { most: 5 });
    const yaw = { at: 0, speed: 0 };
    const nod = { at: 0, speed: 0 };
    const puff = { at: 0, speed: 0 };
    let blink = 0;
    let spread = 0;
    const perch = cy + size * 0.86;
    const leaves = Array.from({ length: 9 }, (_, i) => {
      const u = -1 + (i / 8) * 2 + (random() - 0.5) * 0.12;
      return {
        x: cx + u * size * 1.45,
        up: i % 2 ? 1 : -1,
        r: size * (0.1 + 0.06 * random()),
        turn: random() * 6,
      };
    }).filter(({ x }) => Math.abs(x - cx) > size * 0.42);

    const draw = (time) => {
      const shown = smooth(0, 1.2, time);
      stars(grid, time, rows, cream, 0.985);
      const moon = size * 1.05;
      const moonY = cy - size * 0.1;
      eachIn(grid, cx, moonY, moon * 1.25, moon * 1.25, (u, v, column, row) => {
        const far = Math.hypot(u, v) * 1.25;
        const i = row * columns + column;
        if (far > 1) {
          if (noiseAt(i) < 0.55)
            grid.put(column, row, 0.2 * (1.25 - far) * 4 * shown, 46, cream);
          return;
        }
        const crater = [
          [-0.5, -0.4, 0.2],
          [0.62, 0.1, 0.16],
          [-0.72, 0.25, 0.13],
          [0.3, -0.72, 0.14],
          [0.55, 0.62, 0.2],
        ].reduce(
          (sum, [x, y, r]) =>
            sum + smooth(r, r * 0.6, Math.hypot(u * 1.25 - x, v * 1.25 - y)),
          0,
        );
        grid.put(
          column,
          row,
          (0.17 +
            0.07 * Math.sqrt(1 - far * far) -
            0.08 * crater +
            0.05 * noiseAt(i) +
            hand.near(column, (row + 0.5) * aspect, size * 0.3) * 0.25) *
            shown,
          0,
          cream,
        );
      });

      // The branch.
      for (let u = -1.7; u <= 1.7; u += 0.5 / size) {
        const x = cx + u * size;
        const y = perch + Math.sin(u * 1.7 + 0.5) * size * 0.05;
        const wide = size * (0.075 - 0.014 * u);
        for (let k = -wide; k <= wide; k += aspect * 0.6) {
          const q = k / wide;
          dab(
            grid,
            x,
            y + k,
            0.5 - 0.3 * q + 0.12 * Math.sin(x * 0.6 + q * 4),
            green,
          );
        }
      }
      for (const { x, up, r, turn } of leaves) {
        const y = perch + up * size * 0.17;
        const [dx, dy] = air.at(x, y);
        stroke(grid, [x - r * 0.4, perch], [x + dx * 0.6, y + dy * 0.6], 0.5);
        drawLeaf(grid, {
          x: x + dx,
          y: y + dy,
          radius: r * shown,
          turn: turn + dx * 0.12 + Math.sin(time + turn) * 0.12,
          gap: 1,
        });
      }

      const breath = 1 + 0.018 * Math.sin(time * 2.2) + puff.at * 0.12;
      const by = cy + size * 0.22;
      const [bw, bh] = [size * 0.52 * breath, size * 0.66];
      // Its wings, folded or spread.
      for (const side of [-1, 1]) {
        const open = spread;
        for (let feather = 0; feather < 9; feather++) {
          const t = feather / 8;
          const angle = 1.52 - open * (0.45 + 1.35 * (1 - t));
          const long = size * (0.72 + open * (0.35 - 0.3 * t));
          const [sx, sy] = [
            cx + side * bw * (0.8 - 0.1 * t),
            by - bh * (0.45 - 0.5 * t * (1 - open)),
          ];
          for (let d = 0; d < long * (1 - 0.35 * t); d += 0.7)
            for (let w = -1; w <= 1; w += 0.34) {
              const wide =
                size * 0.075 * Math.sin(Math.min(1, d / long + 0.25) * 2.6);
              const x =
                sx + side * Math.cos(angle) * d - Math.sin(angle) * w * wide;
              const y = sy + Math.sin(angle) * d + Math.cos(angle) * w * wide;
              dab(
                grid,
                x,
                y,
                0.62 -
                  0.28 * Math.abs(w) -
                  0.18 * (d / long) +
                  0.1 * Math.sin(d * 0.8),
                green,
              );
            }
        }
      }
      eachIn(grid, cx, by, bw + 1.6, bh + 2, (u, v, column, row) =>
        grid.put(column, row, 0),
      );
      eachIn(grid, cx, by, bw, bh, (u, v, column, row) => {
        const z = Math.sqrt(1 - u * u - v * v);
        const chest = u * u * 2.1 + (v - 0.1) ** 2 * 1.1 < 0.62;
        const line = v * 7.5;
        const scale = Math.cos(
          (u * 8.5 + (Math.floor(line) % 2) * 0.5) * 6.283 * 0.5,
        );
        const row2 = line - Math.floor(line);
        const mark = chest && row2 < 0.42 && scale > 0.45;
        grid.put(
          column,
          row,
          clamp(
            (0.24 + 0.52 * z - 0.18 * u) *
              (chest ? 1.05 : 0.72 + 0.4 * Math.abs(scale) * row2) -
              (mark ? 0.3 : 0),
            0.05,
          ),
          mark ? 118 : 0,
          chest && !mark ? cream : green,
        );
      });

      // The head turns: what is on it moves more the nearer it is.
      const hy = cy - size * 0.42 + nod.at * size * 0.05;
      const [hw, hh] = [size * 0.56 * (1 + puff.at * 0.06), size * 0.42];
      const turn = clamp(yaw.at, -0.85, 0.85);
      const tip = clamp(nod.at, -0.7, 0.7);
      for (const side of [-1, 1]) {
        const base = side * 0.62 - turn * -0.2;
        for (let k = 0; k <= 1; k += 0.6 / size)
          for (let w = -1; w <= 1; w += 0.12)
            dab(
              grid,
              cx + hw * (base + side * k * 0.22 + w * 0.17 * (1 - k)),
              hy - hh * (0.62 + k * (0.72 + 0.12 * puff.at)),
              0.74 - 0.3 * Math.abs(w) - 0.15 * k,
              green,
            );
      }
      const shut = Math.max(
        smooth(0.09, 0, Math.abs(((time + 1.2) % 4.3) - 0.1)),
        blink,
      );
      eachIn(grid, cx, hy, hw + 1.6, hh + 2, (u, v, column, row) => {
        if (v > -0.55) grid.put(column, row, 0);
      });
      eachIn(grid, cx, hy, hw, hh, (u, v, column, row) => {
        const z = Math.sqrt(1 - u * u - v * v);
        // Where this point is on the face.
        const fx = Math.sin(Math.asin(clamp(u, -0.999, 0.999)) - turn);
        const fz = Math.cos(Math.asin(clamp(u, -0.999, 0.999)) - turn);
        const fy = v - tip * 0.28 * z;
        const side = fx < 0 ? -1 : 1;
        const [ex, ey] = [(fx - side * 0.4) / 0.36, (fy + 0.02) / 0.5];
        const disc = Math.hypot(ex, ey);
        let value = 0.24 + 0.46 * z - 0.16 * u - 0.12 * v;
        let tone = green;
        let code = 0;
        if (fz > 0 && disc < 1) {
          // Rays of fine feathers around the eyes.
          const ray = Math.sin(Math.atan2(ey, ex) * 15);
          value = 0.5 + 0.2 * disc + 0.14 * ray;
          tone = cream;
          if (disc > 0.86) value = 0.2;
          if (disc < 0.64) {
            value = 0.03;
            tone = gold;
            const lid = -0.62 + shut * 1.24;
            if (disc < 0.56) {
              const [px, py] = [
                ex / 0.56 - clamp(yaw.at * 0.5, -0.42, 0.42),
                ey / 0.56 - clamp(nod.at * 0.55, -0.36, 0.36),
              ];
              const pupil = Math.hypot(px, py);
              const wide = 0.5 + 0.12 * hand.on;
              value = pupil < wide ? 0.03 : 0.72 + 0.28 * disc;
              if (Math.hypot(px + 0.2, py + 0.24) < 0.2) {
                value = 1;
                tone = cream;
              }
            }
            if (ey < lid) {
              value = 0.44 + 0.1 * Math.sin(ey * 22);
              tone = green;
            }
          }
        } else if (fz > 0) {
          value += 0.16 * Math.sin(u * 24) * Math.sin(v * 17);
          // A light V over the eyes.
          if (Math.abs(Math.abs(fx) * 0.85 + fy + 0.27) < 0.1 && fy < -0.1)
            value = 0.92;
        }
        const beak = Math.abs(fx) / 0.12 + Math.abs(fy - 0.2) / 0.3;
        if (fz > 0 && beak < 1) {
          value = 1 - 0.5 * beak;
          tone = gold;
        }
        grid.put(column, row, clamp(value, 0.02), code, tone);
      });
      for (const side of [-1, 1])
        for (const toe of [-1, 0, 1])
          for (let k = 0; k < 3; k++)
            dab(
              grid,
              cx + side * size * 0.17 + toe * size * 0.055,
              perch - size * 0.1 + k * aspect,
              0.95 - k * 0.15,
              gold,
              k === 2 ? 86 : 0,
            );
      if (puff.at > 0.25) {
        const word = "hoo";
        const [x, y] = [cx + size * 0.78, hy - size * 0.42];
        for (let i = 0; i < 3; i++)
          dab(
            grid,
            x + i * 3 + (time % 1),
            y - i * aspect,
            1,
            rose,
            word.charCodeAt(i),
          );
      }
    };
    return playable(grid, draw, (seconds, taps, time) => {
      hand.move(seconds);
      air.move(seconds, taps);
      // Alone it looks around now and then.
      const glance =
        Math.sin(time * 0.7) > 0.3 ? 0.55 * Math.sin(time * 0.35 + 1) : 0;
      const wish = clamp((hand.x - cx) / size / 0.75, -1.1, 1.1);
      const wishY = clamp((hand.y - cy + size * 0.42) / size / 0.9, -1, 1);
      spring(yaw, wish * hand.on + glance * (1 - hand.on), seconds, 46, 0.8);
      spring(nod, wishY * hand.on, seconds, 46, 0.8);
      spring(puff, 0, seconds, 26, 0.35);
      if (taps.length) {
        puff.speed = clamp(puff.speed + 7, 0, 9);
        blink = 1;
        spread = Math.min(1.1, spread + 0.9);
      }
      blink *= Math.exp(-seconds * 7);
      spread *= Math.exp(-seconds * 1.5);
    });
  },
};
