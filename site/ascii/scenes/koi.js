import { green, plain } from "../grid.js";
import { drawLeaf } from "../forms.js";
import { band, clamp, noiseAt, smooth } from "../math.js";
import {
  createAir,
  createHand,
  createRings,
  createVisitor,
  playable,
} from "../play.js";

// Two koi circle each other in a pond with floating clover.
export const koi = {
  seconds: 12,
  still: 4,
  create(grid, random) {
    const { columns, rows, aspect, height } = grid;
    const size = Math.min(columns * 0.46, height * 0.47);
    const [cx, cy] = [columns / 2, height / 2];
    const way = random() < 0.5 ? 1 : -1;
    const ring = size * 0.5;
    const long = size * 1.12;
    const put = (x, y, value, tone, code = 0) =>
      grid.put(
        Math.floor(x),
        Math.floor(y / aspect),
        clamp(value, 0.05),
        code,
        tone,
      );
    const leaves = Array.from({ length: 7 }, (_, i) => {
      const angle = (i / 7) * 6.28 + random() * 0.5;
      return {
        angle,
        far: size * (0.86 + random() * 0.12),
        radius: size * (0.1 + random() * 0.09),
        turn: random() * 6,
        hearts: random() < 0.25 ? 4 : 3,
      };
    });
    const drops = Array.from({ length: 4 }, (_, i) => ({
      angle: random() * 6.28,
      far: random() * size * 0.7,
      start: i * 0.9,
    }));

    function fish(turn, seed, time) {
      const spine = (t) => {
        const angle = turn - (way * t * long) / ring;
        const wave = Math.sin(time * 4.2 - t * 5 + seed) * t * t * 0.09 * long;
        const r = ring + wave;
        return [
          cx + visitor.x + Math.cos(angle) * r,
          cy + visitor.y + Math.sin(angle) * r,
          angle,
        ];
      };
      const step = 0.45;
      const stamp = (t, across, value, tone) => {
        const [x, y, angle] = spine(t);
        put(
          x + Math.cos(angle) * across,
          y + Math.sin(angle) * across,
          value,
          tone,
        );
      };
      // Fins first, so that the body covers where they start.
      const paddle = 0.16 * Math.sin(time * 2.3 + seed);
      for (const [at, length, spread] of [
        [0.24, 0.24, 0.8 + paddle],
        [0.52, 0.13, 0.9 - paddle],
      ])
        for (const side of [1, -1])
          for (let u = 0; u < 1; u += step / (length * long))
            for (let v = -1; v < 1; v += step / (0.2 * long)) {
              const fan = spread + v * 0.42;
              stamp(
                at + (u * length * Math.cos(fan) * long) / long,
                side * (0.05 + u * length * Math.sin(fan)) * long,
                (0.42 - 0.22 * u) * (0.55 + 0.45 * Math.abs(Math.cos(v * 9))),
                plain,
              );
            }
      for (let u = 0; u < 1; u += step / (0.26 * long))
        for (let v = -1; v <= 1; v += step / (0.2 * long)) {
          const fork = 1 - 0.45 * (1 - Math.abs(v));
          stamp(
            0.86 + u * 0.27 * fork,
            v * u * 0.15 * long,
            (0.6 - 0.3 * u) * (0.5 + 0.5 * Math.abs(Math.cos(v * 8))),
            plain,
          );
        }
      for (let t = 0; t < 0.92; t += step / long) {
        const wide =
          0.125 *
            long *
            (Math.sin(Math.PI * Math.min(1, t * 1.04 + 0.05) ** 0.62) ** 0.75 ||
              0) +
          0.02 * long;
        for (let across = -wide; across <= wide; across += step) {
          const a = across / wide;
          const [, , angle] = spine(t);
          const round = Math.sqrt(1 - a * a);
          // Light from the upper left, on a round back.
          const lit =
            0.36 +
            0.45 * round -
            0.28 * a * (Math.cos(angle) + Math.sin(angle));
          const patch =
            Math.sin(t * 13 + seed * 2) +
            Math.sin(a * 2.4 + t * 6 + seed) * 0.8;
          const scale = 0.86 + 0.14 * Math.sin(t * 95) * Math.sin(a * 11);
          const ridge = 0.25 * band(a, 0.12) * smooth(0.25, 0.4, t);
          const color = patch > 0.35 || t < 0.07 ? green : plain;
          const flash =
            0.45 * band(t - ((time * 0.35 + seed) % 1.8) + 0.3, 0.07);
          stamp(
            t,
            across,
            (lit + ridge) * scale * (color ? 1 : 0.72) + flash * round,
            color,
          );
        }
      }
      for (const side of [1, -1])
        for (const nudge of [0, 0.8])
          stamp(0.085 + nudge / long, side * 0.062 * long, 0.05, plain);
    }

    const hand = createHand(grid);
    // Both fish come to the hand, as if it had food.
    const visitor = createVisitor(hand, { part: 0.55, stiff: 4, damped: 1 });
    const air = createAir(grid, { stiff: 5, damped: 0.8, most: 9 });
    const rings = createRings(grid, { speed: 0.4, wide: 0.022 });
    let swum = 0;
    let hurry = 0;
    const draw = (time) => {
      const shown = smooth(0, 1.2, time);
      for (let row = 0; row < rows; row++)
        for (let column = 0; column < columns; column++) {
          const x = column + 0.5 - cx;
          const y = (row + 0.5) * aspect - cy;
          const r = Math.hypot(x, y) / size;
          if (r > 1.06) continue;
          let wave = 0;
          for (const drop of drops) {
            const age = (time * 0.45 + drop.start) % 2.4;
            const d =
              Math.hypot(
                x - Math.cos(drop.angle) * drop.far,
                y - Math.sin(drop.angle) * drop.far,
              ) / size;
            wave += band(d - age * 0.5, 0.025) * clamp(1.2 - age * 0.6);
          }
          wave += rings.at(column + 0.5, (row + 0.5) * aspect);
          const edge = smooth(1.06, 0.85, r);
          const calm =
            Math.sin(x * 0.16 + time) *
            Math.sin(y * 0.3 - time * 0.8 + x * 0.05);
          const value =
            clamp(0.05 + 0.1 * clamp(calm) + 0.42 * wave) * edge * shown;
          if (value > 0.035)
            grid.put(
              column,
              row,
              value,
              wave > 0.3
                ? 126
                : calm > 0.45
                  ? 126
                  : 46 - (noiseAt(row * columns + column) > 0.6),
            );
        }
      const turn = way * (time * 0.55 + swum);
      fish(turn, 0.6, time + swum);
      fish(turn + Math.PI, 3.1, time * 1.03 + swum);
      for (const { angle, far, radius, turn: own, hearts } of leaves) {
        const drift = angle + time * 0.04 * way;
        const [x, y] = [cx + Math.cos(drift) * far, cy + Math.sin(drift) * far];
        const [dx, dy] = air.at(x, y);
        drawLeaf(grid, {
          x: x + dx,
          y: y + dy + Math.sin(time + own) * 0.6,
          radius: radius * shown,
          turn: own + time * 0.1,
          hearts,
          light: 0.9,
          gap: 1.6,
        });
      }
    };
    return playable(grid, draw, (seconds, taps) => {
      hand.move(seconds);
      visitor.move(seconds, cx, cy);
      air.move(seconds, taps);
      rings.move(seconds, taps);
      if (taps.length) hurry = 2.6;
      hurry *= Math.exp(-seconds * 1.4);
      swum += seconds * (hurry + 0.7 * hand.on);
    });
  },
};
