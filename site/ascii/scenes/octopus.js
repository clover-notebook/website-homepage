import { cream, gold, green, rose, sky, violet } from "../grid.js";
import { band, clamp, noiseAt, smooth } from "../math.js";
import { createHand, createVisitor, playable } from "../play.js";
import { dab, eachIn, lay, steady } from "../strokes.js";

const skins = [green, violet, rose, gold, sky];

// An octopus that reaches for a hand and changes its color when touched.
export const octopus = {
  seconds: 14,
  still: 4,
  create(grid, random) {
    const { columns, rows, height, aspect } = grid;
    const size = Math.min(columns * 0.44, height * 0.42);
    const [cx, homeY] = [columns / 2, height * 0.36];
    const hand = createHand(grid);
    const visitor = createVisitor(hand, { part: 0.22, stiff: 5, damped: 0.9 });
    const parts = 26;
    const arms = Array.from({ length: 8 }, (_, i) => {
      const u = (i / 7) * 2 - 1;
      return {
        u,
        // The outer ones are at the back.
        base: 1.571 - u * 1.15,
        long: size * (1.22 + 0.16 * random()),
        phase: random() * 6,
        wish: 0,
        xs: new Float32Array(parts + 1),
        ys: new Float32Array(parts + 1),
      };
    });
    const order = [0, 7, 1, 6, 2, 5, 3, 4].map((i) => arms[i]);
    let skin = 0;
    let before = 0;
    let change = 9;
    let from = [cx, homeY];
    let now = 0;
    let startle = 0;
    const eyes = { x: 0, y: 0 };
    const place = () => [
      cx + visitor.x + Math.sin(now * 0.5) * size * 0.05,
      homeY +
        visitor.y +
        Math.sin(now * 0.9) * size * 0.05 -
        startle * size * 0.12,
    ];

    const shape = () => {
      const [bx, by] = place();
      for (const arm of arms) {
        const { u, base, long, phase, xs, ys, wish } = arm;
        xs[0] = bx + u * size * 0.3;
        ys[0] = by + size * (0.3 - 0.06 * u * u);
        const step = long / parts;
        let angle = base;
        for (let i = 1; i <= parts; i++) {
          const t = i / parts;
          // Alone, waves run down the arm and its end curls up.
          const curl = Math.sin(now * 1.1 + phase) * 0.5 + 0.9;
          const free =
            base +
            Math.sin(now * 1.5 + phase - t * 4.6) * 0.75 * t -
            Math.sign(u) * curl * t ** 2.4 * 2.5 +
            startle * 0.5 * Math.sin(t * 9 + now * 14);
          // Reaching: each part aims at the hand, the tip most of all.
          const aim = Math.atan2(hand.y - ys[i - 1], hand.x - xs[i - 1]);
          const near =
            Math.hypot(hand.y - ys[i - 1], hand.x - xs[i - 1]) / size;
          const goal =
            near < 0.12
              ? angle + 0.75
              : aim + Math.sin(now * 2.4 + phase - t * 5) * 0.28;
          const off = Math.atan2(Math.sin(goal - free), Math.cos(goal - free));
          const next = free + off * wish * smooth(0.02, 0.4, t);
          const bend = Math.atan2(
            Math.sin(next - angle),
            Math.cos(next - angle),
          );
          angle += clamp(bend, -0.6, 0.6);
          xs[i] = xs[i - 1] + Math.cos(angle) * step;
          ys[i] = ys[i - 1] + Math.sin(angle) * step;
        }
      }
    };
    const live = steady((seconds) => {
      now += seconds;
      for (const arm of arms) {
        // The arms on the side of the hand go first.
        const side = clamp((hand.x - cx) / size, -1.2, 1.2);
        const goal = hand.on * smooth(1.35, 0.3, Math.abs(arm.u - side));
        arm.wish += (goal - arm.wish) * (1 - Math.exp(-seconds * 4));
      }
    });
    const color = (x, y) =>
      Math.hypot(x - from[0], y - from[1]) < change * size * 1.5
        ? skins[skin]
        : skins[before];
    const front = (x, y) =>
      band(Math.hypot(x - from[0], y - from[1]) / size - change * 1.5, 0.09) *
      (change < 2 ? 1 : 0);

    const weeds = Array.from({ length: Math.round(columns / 7) }, (_, i) => ({
      x: (i + random()) * 7,
      tall: height * (0.06 + 0.2 * random() ** 2),
      phase: random() * 6,
    }));
    const air = Array.from({ length: 16 }, () => [
      random(),
      random(),
      random(),
    ]);
    const draw = (time) => {
      const shown = smooth(0, 1.2, time);
      shape();
      // Light falls through the water.
      for (let row = 0; row < rows; row++)
        for (let column = 0; column < columns; column++) {
          const deep = row / rows;
          const x = column + row * aspect * 0.35;
          const ray =
            Math.sin(x * 0.085 + time * 0.22) *
            Math.sin(x * 0.037 - time * 0.16);
          const value =
            0.2 * clamp(ray) * (1 - deep) ** 1.3 +
            0.025 * noiseAt(row * columns + column);
          if (value > 0.035)
            grid.put(column, row, value * shown, value > 0.1 ? 47 : 46, sky);
        }
      for (const { x, tall, phase } of weeds)
        for (let k = 0; k < tall; k += aspect * 0.7) {
          const t = k / tall;
          const lean = Math.sin(time * 0.9 + phase + t * 3) * 3.5 * t;
          lay(
            grid,
            x + lean,
            height - k,
            (0.45 - 0.18 * t) * shown,
            green,
            Math.floor(k / aspect) % 2 ? 40 : 41,
          );
          lay(grid, x + lean + 1, height - k, 0.25 * shown, green, 39);
        }
      for (let column = 0; column < columns; column++) {
        const y = height - aspect * (1.2 + 0.9 * Math.sin(column * 0.07));
        for (let k = y; k < height + aspect; k += aspect)
          lay(
            grid,
            column,
            k,
            (0.22 + 0.2 * noiseAt(column + Math.floor(k) * 9)) * shown,
            gold,
            noiseAt(column * 3 + Math.floor(k)) > 0.8 ? 111 : 46,
          );
      }
      for (const [x, y, speed] of air) {
        const up = (y + time * (0.05 + 0.07 * speed)) % 1;
        lay(
          grid,
          x * columns + Math.sin(time * 2 + x * 30) * 1.5,
          height * (1 - up),
          0.5 * shown,
          sky,
          speed > 0.5 ? 111 : 46,
        );
      }

      const [bx, by] = place();
      const thick = size * 0.092;
      const total = parts * 5;
      for (const { xs, ys, u, wish } of order) {
        const back = 0.72 + 0.28 * (1 - Math.abs(u));
        for (let k = total; k >= 0; k--) {
          const t = k / total;
          const i = Math.min(parts - 1, Math.floor(t * parts));
          const s = t * parts - i;
          const x = xs[i] + (xs[i + 1] - xs[i]) * s;
          const y = ys[i] + (ys[i + 1] - ys[i]) * s;
          const far = Math.hypot(xs[i + 1] - xs[i], ys[i + 1] - ys[i]) || 1;
          const [nx, ny] = [
            -(ys[i + 1] - ys[i]) / far,
            (xs[i + 1] - xs[i]) / far,
          ];
          const w = thick * (1 - t) ** 0.8 + 0.55;
          for (let a = -w - 1; a <= w + 1; a += 0.55) {
            const q = a / w;
            const [px, py] = [x + nx * a, y + ny * a];
            if (Math.abs(q) > 1) {
              if (t < 0.7) dab(grid, px, py, 0);
              continue;
            }
            const round = Math.sqrt(1 - q * q);
            // Suckers sit on the inner side.
            const inner = q * (u < 0 ? -1 : 1);
            const sucker = inner > 0.3 && t > 0.1 && k % 5 < 2 && w > 1.2;
            dab(
              grid,
              px,
              py,
              ((sucker ? 0.92 : 0.24 + 0.5 * round - 0.2 * (q * nx + q * ny)) *
                back +
                0.6 * front(px, py) +
                0.2 * wish * t) *
                shown,
              sucker ? cream : color(px, py),
              sucker ? 111 : 0,
            );
          }
        }
      }
      // The head: a soft bag that breathes.
      const breath = 1 + 0.035 * Math.sin(now * 1.9) + 0.12 * startle;
      const [rw, rh] = [size * 0.42 * breath, (size * 0.52) / breath];
      const lean = clamp(visitor.vx / size, -0.6, 0.6) * 0.5;
      const top = by - size * 0.12;
      const skinAt = (u, v, column, row, squash) => {
        const z = Math.sqrt(Math.max(0, 1 - u * u - v * v));
        const spot =
          noiseAt(Math.round(u * 5 + 40) * 57 + Math.round(v * 5 + 40)) > 0.72
            ? 0.14
            : 0;
        const lit = Math.max(0, -0.42 * u - 0.58 * v + 0.7 * z);
        const [x, y] = [column + 0.5, (row + 0.5) * aspect];
        grid.put(
          column,
          row,
          clamp(
            (0.25 +
              0.48 * lit +
              0.6 * lit ** 20 -
              spot * squash +
              0.6 * front(x, y)) *
              shown,
            0.03,
          ),
          0,
          color(x, y),
        );
      };
      eachIn(
        grid,
        bx,
        top + rh * 0.72,
        rw * 1.02 + 1.3,
        rh * 0.5 + 1.6,
        (u, v, column, row) => grid.put(column, row, 0),
      );
      eachIn(
        grid,
        bx,
        top + rh * 0.72,
        rw * 1.02,
        rh * 0.5,
        (u, v, column, row) => skinAt(u, v, column, row, 0),
      );
      for (
        let row = Math.floor((top - rh) / aspect);
        row <= (top + rh * 0.75) / aspect;
        row++
      ) {
        const v = ((row + 0.5) * aspect - top) / rh;
        if (Math.abs(v) >= 1) continue;
        const wide = rw * (1.1 - 0.16 * v);
        for (
          let column = Math.floor(bx - wide * 1.4);
          column <= bx + wide * 1.4;
          column++
        ) {
          const u = (column + 0.5 - bx - lean * v * -rw) / wide;
          if (
            u * u + v * v < 1 &&
            row >= 0 &&
            row < rows &&
            column >= 0 &&
            column < columns
          )
            skinAt(u, v, column, row, 1);
        }
      }
      // Eyes with a flat pupil look at the hand.
      const blink = smooth(0.08, 0, Math.abs(((time + 1) % 3.9) - 0.1));
      for (const side of [-1, 1]) {
        const [ex, ey] = [
          bx + side * rw * 0.52 + eyes.x * rw * 0.1,
          top + rh * 0.62 + eyes.y * rh * 0.06,
        ];
        const r = size * (0.115 + 0.02 * startle);
        eachIn(grid, ex, ey, r + 1.1, r + 1.5, (u, v, column, row) =>
          grid.put(column, row, 0.03),
        );
        eachIn(grid, ex, ey, r, r, (u, v, column, row) => {
          if (v < -1 + blink * 2) return;
          const [px, py] = [u - eyes.x * 0.42, v - eyes.y * 0.36];
          const pupil =
            (px / (0.62 - 0.2 * startle)) ** 2 +
              (py / (0.3 + 0.3 * startle)) ** 2 <
            1;
          const shine = Math.hypot(u + 0.35, v + 0.4) < 0.26;
          grid.put(
            column,
            row,
            (shine ? 1 : pupil ? 0.02 : 0.88) * shown,
            0,
            shine ? cream : skins[skin] === gold ? cream : gold,
          );
        });
      }
      for (const [k, code] of [
        [-1, 92],
        [0, 95],
        [1, 47],
      ])
        dab(grid, bx + k * 1.2 + eyes.x * 2, top + rh * 0.95, 0.1, green, code);
    };
    return playable(grid, draw, (seconds, taps) => {
      hand.move(seconds);
      visitor.move(seconds, cx, homeY);
      startle *= Math.exp(-seconds * 1.8);
      change += seconds;
      const [bx, by] = place();
      const look = 1 - Math.exp(-seconds * 9);
      const far = Math.hypot(hand.x - bx, hand.y - by, size * 0.4);
      eyes.x +=
        (((hand.x - bx) / far) * hand.on +
          0.5 * Math.sin(now * 0.6) * (1 - hand.on) -
          eyes.x) *
        look;
      eyes.y += (((hand.y - by) / far) * hand.on - eyes.y) * look;
      for (const tap of taps) {
        before = skin;
        skin = (skin + 1) % skins.length;
        change = 0;
        from = tap;
        startle = 1;
        visitor.push(0, -size * 0.5);
      }
      live(seconds);
    });
  },
};
