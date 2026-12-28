import { plain } from "../grid.js";
import { leafLight } from "../leaf.js";
import { band, clamp, noiseAt, smooth } from "../math.js";
import {
  createAir,
  createHand,
  createRings,
  createVisitor,
  playable,
} from "../play.js";

// A pond at night: a moon, its reflection, clover on the shore and fireflies.
export const night = {
  seconds: 12,
  still: 5,
  create(grid, random) {
    const { columns, rows, aspect, height } = grid;
    const water = height * 0.62;
    const size = Math.min(columns * 0.17, height * 0.24);
    const mx = columns * (random() < 0.5 ? 0.42 : 0.58);
    const craters = Array.from({ length: 8 }, () => {
      const angle = random() * 6.28;
      const far = Math.sqrt(random()) * 0.8;
      return [
        Math.cos(angle) * far,
        Math.sin(angle) * far,
        0.08 + random() * 0.16,
      ];
    });
    const count = Math.round(columns / 9);
    const plants = Array.from({ length: count }, (_, i) => {
      const side = i / (count - 1);
      const edge = Math.abs(side - 0.5) * 2;
      const tall = height * (0.08 + 0.38 * edge ** 2 * (0.6 + random() * 0.5));
      return {
        x: side * columns,
        tall,
        radius: 3.5 + (columns / 34) * (0.4 + edge * 0.7),
        turn: random() * 6,
      };
    });
    const flies = Array.from({ length: 26 }, () => [
      random(),
      random(),
      random() * 6,
    ]);
    const shade = (x, y) => {
      const r = x * x + y * y;
      if (r > 1) return 0;
      let value = 0.62 + 0.3 * Math.sqrt(1 - r) - 0.12 * (x + y);
      for (const [cx, cy, radius] of craters) {
        const d = Math.hypot(x - cx, y - cy) / radius;
        if (d < 1) value -= 0.4 * (1 - d * d) - 0.1 * band(d - 0.9, 0.12);
      }
      return value;
    };
    const hand = createHand(grid);
    const air = createAir(grid, { stiff: 26, damped: 0.25 });
    const rings = createRings(grid, { speed: 0.4, wide: 0.035 });
    // Fireflies come to the hand, some faster than others.
    const guests = flies.map(([a, b]) => ({
      visitor: createVisitor(hand, {
        part: 0.7 + 0.2 * b,
        stiff: 2 + a * 5,
      }),
      home: [columns / 2, height / 2],
    }));
    const draw = (time) => {
      const rise = smooth(0, 2.2, time);
      const my = height * 0.33 + (1 - rise) * height * 0.4;
      for (let row = 0; row < rows; row++)
        for (let column = 0; column < columns; column++) {
          const y = (row + 0.5) * aspect;
          const i = row * columns + column;
          if (y < water) {
            const x = (column + 0.5 - mx) / size;
            const dy = (y - my) / size;
            const moon = shade(x, dy);
            const halo =
              Math.exp(-Math.max(0, Math.hypot(x, dy) - 1) * 2.6) * 0.32;
            if (moon) grid.put(column, row, clamp(moon), 0, plain);
            else if (halo > 0.05) grid.put(column, row, halo);
            else if (noiseAt(i) > 0.984)
              grid.put(
                column,
                row,
                0.25 + 0.25 * Math.sin(time * 2 + i),
                46,
                plain,
              );
          } else {
            const deep = (y - water) / (height - water);
            const ring = rings.at(column + 0.5, y);
            const ripple =
              Math.sin(y * 1.9 - time * 2.6) * (1 + deep * 7) +
              Math.sin(y * 0.8 + time * 1.7) * deep * 4 +
              ring * 7;
            const x = (column + 0.5 - mx + ripple) / (size * (1 + deep * 0.25));
            const mirrored = shade(x, (2 * water - y - my) / size);
            const sparkle = noiseAt(i + Math.floor(time * 4) * 977) > 0.55;
            if (mirrored && sparkle)
              grid.put(
                column,
                row,
                mirrored * 0.75,
                y % 2 > 1 ? 126 : 61,
                plain,
              );
            else {
              const wave =
                Math.sin(column * 0.22 + y * 1.4 + time * 1.3) *
                  Math.sin(y * 0.7 - time) +
                ring * 2;
              grid.put(
                column,
                row,
                0.05 + 0.2 * clamp(wave, 0, 2.4),
                wave > 0.3 ? 126 : 45,
              );
            }
          }
        }
      for (const { x, tall, radius, turn } of plants) {
        const top = height - tall * rise;
        const sway = Math.sin(time * 1.1 + x * 0.05) * 1.4 + air.at(x, top)[0];
        for (let y = height; y > top; y -= aspect * 0.9)
          grid.put(
            Math.round(x + sway * ((height - y) / tall)),
            Math.floor(y / aspect),
            0.34,
            124,
          );
        const [c, s] = [
          Math.cos(turn + sway * 0.06) / radius,
          Math.sin(turn + sway * 0.06) / radius,
        ];
        for (
          let row = Math.floor((top - radius) / aspect);
          row <= (top + radius) / aspect;
          row++
        )
          for (
            let column = Math.floor(x + sway - radius);
            column <= x + sway + radius;
            column++
          ) {
            const dx = column + 0.5 - x - sway;
            const dy = (row + 0.5) * aspect - top;
            const leaf = leafLight(
              dx * c + dy * s,
              dy * c - dx * s,
              3 + (Math.floor(turn) % 2),
              1.4 / radius,
            );
            if (leaf !== undefined)
              grid.put(column, row, leaf < 0 ? 0 : clamp(leaf * 0.72));
          }
      }
      flies.forEach(([a, b, phase], i) => {
        const { visitor, home } = guests[i];
        home[0] =
          (a +
            0.05 * Math.sin(time * 0.7 + phase) +
            0.02 * Math.sin(time * 1.9 + phase * 3)) *
          columns;
        home[1] =
          height * (0.45 + 0.45 * b) +
          Math.sin(time * 0.9 + phase * 2) * height * 0.05;
        const x = home[0] + visitor.x;
        const y = home[1] + visitor.y;
        const blink = Math.sin(time * 2.1 + phase * 4) * 1.4;
        const glow = clamp(blink + 0.8 * hand.on) * rise;
        if (glow < 0.1) return;
        const [column, row] = [Math.round(x), Math.floor(y / aspect)];
        grid.put(column, row, glow, 42);
        for (const [dx, dy] of [
          [1, 0],
          [-1, 0],
          [0, 1],
          [0, -1],
          [2, 0],
          [-2, 0],
        ])
          grid.put(
            column + dx,
            row + dy,
            glow * (Math.abs(dx) > 1 ? 0.25 : 0.5),
            46,
          );
      });
    };
    return playable(grid, draw, (seconds, taps) => {
      hand.move(seconds);
      air.move(seconds, taps);
      rings.move(seconds, taps);
      for (const guest of guests) guest.visitor.move(seconds, ...guest.home);
    });
  },
};
