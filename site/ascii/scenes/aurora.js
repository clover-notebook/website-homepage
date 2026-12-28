import { green, plain, violet, rose } from "../grid.js";
import { mirror, stars } from "../effects.js";
import { band, clamp, noiseAt, smooth } from "../math.js";
import { createClock } from "../touch.js";

// Northern lights over mountains and a lake.
export const aurora = {
  seconds: 12,
  still: 5,
  create(grid, random) {
    const { columns, rows, aspect, height } = grid;
    const offset = random() * 50;
    const shore = Math.round(rows * 0.76);
    const ground = shore * aspect;
    const unit = Math.max(columns, height * 1.6);
    const ridge = Float32Array.from({ length: columns + 2 }, (_, column) => {
      const x = (column / unit) * 15 + offset;
      const saw = (n) => Math.abs((((n % 1) + 1) % 1) * 2 - 1);
      return (
        ground -
        height *
          (0.03 +
            0.19 * saw(x * 0.19) ** 1.4 +
            0.1 * saw(x * 0.47 + 0.3) +
            0.02 * saw(x * 1.9))
      );
    });
    const curtains = [
      { y: 0.3, long: 0.3, speed: 0.21, phase: 4, power: 0.65 },
      { y: 0.44, long: 0.36, speed: -0.16, phase: 0, power: 0.9 },
      { y: 0.55, long: 0.4, speed: 0.12, phase: 9, power: 1 },
    ];
    const pines = Array.from({ length: Math.round(columns / 7) }, () => {
      const side = random();
      const edge = Math.abs(side - 0.5) * 2;
      return {
        x: side * columns,
        tall: height * (0.03 + 0.17 * edge ** 3 * (0.5 + random() * 0.6)),
      };
    });
    const { pointer } = grid;
    const clock = createClock();
    // The curtains hang like a string that a hand can pluck.
    const shift = new Float32Array(columns);
    const speed = new Float32Array(columns);
    const spark = new Float32Array(columns);
    const pluck = (seconds) => {
      const reach = Math.max(5, columns * 0.045);
      const tapped = pointer.taps.splice(0);
      for (let column = 0; column < columns; column++) {
        if (pointer.over) {
          const near = band(column - pointer.x, reach);
          speed[column] += clamp(pointer.vy, -90, 90) * near * seconds * 5;
          speed[column] +=
            Math.abs(clamp(pointer.vx, -90, 90)) * near * seconds * 1.4;
          spark[column] = Math.max(
            spark[column],
            near * (pointer.held ? 1 : 0.7),
          );
        }
        for (const [x] of tapped) {
          speed[column] += band(column - x, reach) * height * 2;
          spark[column] = Math.max(spark[column], band(column - x, reach * 2));
        }
      }
      // Small steps keep the waves stable at every width.
      const quick = columns * 0.7;
      const steps = Math.ceil(quick * seconds) || 1;
      const part = seconds / steps;
      for (let step = 0; step < steps; step++) {
        for (let i = 0; i < columns; i++) {
          const [before, after] = [
            shift[i - 1] ?? shift[i],
            shift[i + 1] ?? shift[i],
          ];
          speed[i] +=
            ((before + after - 2 * shift[i]) * quick * quick * 0.4 -
              shift[i] * 5 -
              speed[i] * 1.3) *
            part;
        }
        for (let i = 0; i < columns; i++)
          shift[i] = clamp(
            shift[i] + speed[i] * part,
            -height * 0.22,
            height * 0.16,
          );
      }
      for (let i = 0; i < columns; i++) spark[i] *= Math.exp(-1.3 * seconds);
    };
    const draw = (time) => {
      const seconds = clock(time);
      if (seconds) pluck(seconds);
      const risen = smooth(0, 2, time);
      for (const { y, long, speed, phase, power } of curtains)
        for (let column = 0; column < columns; column++) {
          const x = (column / unit) * 6.5;
          const fold =
            Math.sin(x * 1.3 + time * speed * 2 + phase) +
            0.5 * Math.sin(x * 3.1 - time * speed * 3 + phase * 2);
          const base =
            height * (y + 0.07 * fold) + shift[column] * (0.6 + power * 0.5);
          // Rays stand close where the curtain turns away from us.
          const wander = x * 9 + fold * 5;
          const ray =
            0.5 +
            0.28 * Math.sin(wander * 2.3 + time * 0.9) +
            0.22 * Math.sin(wander * 5.1 - time * 1.3);
          const strength =
            Math.max(
              0.75 * spark[column],
              clamp(
                0.62 +
                  0.55 * Math.sin(x * 0.9 - time * speed * 2.6 + phase * 3),
                0.06,
              ),
            ) *
            power *
            risen;
          const reach = height * long * (0.45 + 0.75 * ray);
          const flash =
            spark[column] * 1.1 +
            band(
              ((((x / 6.5 - time * 0.16 + phase * 0.13) % 1) + 1) % 1) - 0.5,
              0.05,
            );
          for (
            let row = Math.max(0, Math.floor((base - reach * 1.5) / aspect));
            row * aspect < base + aspect;
            row++
          ) {
            const up = (base - (row + 0.5) * aspect) / reach;
            const shape =
              up < 0
                ? clamp(1 + up * 9)
                : Math.exp(-up * 1.7) * smooth(1.5, 0.9, up);
            const value = clamp(
              shape * strength * (0.45 + 0.65 * ray + 0.6 * flash),
            );
            const i = row * columns + column;
            if (
              value < 0.07 ||
              row < 0 ||
              row >= shore ||
              value < grid.light[i]
            )
              continue;
            const dither = (noiseAt(i) - 0.5) * 0.3;
            grid.put(
              column,
              row,
              value,
              0,
              up + dither > 0.62
                ? violet
                : up < 0.03 && ray > 0.72
                  ? rose
                  : green,
            );
          }
        }
      stars(grid, time, shore, plain, 0.988);
      for (let column = 0; column < columns; column++) {
        const top = ridge[column];
        const slope = ridge[column + 1] - top;
        for (let row = Math.floor(top / aspect); row < shore; row++) {
          const deep = Math.max(0, (row + 0.5) * aspect - top) / height;
          const tall = (ground - top) / height;
          const lit = slope < 0 ? 1 : 0.3;
          // Snow lies on the peaks, in tongues that reach down.
          const tongue =
            0.35 + 0.3 * Math.sin(column * 0.9) + 0.25 * noiseAt(column);
          const snow = 1 - deep / ((tall - 0.1) * tongue);
          if (tall > 0.12 && snow > 0)
            grid.put(
              column,
              row,
              (0.12 + 0.5 * lit * (0.5 + 0.5 * snow)) * (0.5 + 0.5 * risen),
              0,
              plain,
            );
          else
            grid.put(
              column,
              row,
              (0.09 + 0.13 * lit * (1 - deep * 2)) *
                (0.7 + 0.5 * noiseAt(row * 57 + column)),
            );
        }
      }
      for (const { x, tall } of pines)
        for (let up = 0; up < tall; up += aspect) {
          const part = up / tall;
          const wide =
            (1 - part) *
            tall *
            0.26 *
            (0.7 + 0.5 * ((part * 4) % 1 < 0.5 ? 1 : 0));
          for (let dx = -wide; dx <= wide; dx++)
            grid.put(
              Math.round(x + dx),
              shore - 1 - Math.floor(up / aspect),
              0.24 + (dx > 0 ? 0.26 : 0) + 0.2 * part,
              0,
            );
        }
      mirror(grid, shore, time, 0.8);
    };
    return Object.assign(draw, { interactive: true });
  },
};
