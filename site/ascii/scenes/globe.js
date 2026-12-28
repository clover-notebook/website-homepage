import { plain } from "../grid.js";
import { leafLight } from "../leaf.js";
import { band, clamp, noiseAt, smooth, unfold } from "../math.js";
import { createSpin, playable } from "../play.js";

const greetings = 'printf("Hello, world!\\n");  ';

// Hello, world: a planet wrapped in the first program of everyone. Clovers
// grow on it, and one circles around.
export const globe = {
  seconds: 12,
  still: 3,
  create(grid, random) {
    const { columns, rows, aspect, height } = grid;
    const size = Math.min(columns * 0.36, height * 0.4);
    // Clovers on the ground: their direction from the center of the planet.
    const plants = Array.from({ length: 9 }, (_, i) => {
      const y = 0.75 - (i / 8) * 1.5;
      const angle = i * 2.4 + random() * 0.5;
      const flat = Math.sqrt(1 - y * y);
      return {
        x: Math.cos(angle) * flat,
        y,
        z: Math.sin(angle) * flat,
        turn: random() * 6,
      };
    });
    const turner = createSpin(grid);
    const draw = (time) => {
      const radius = size * unfold(time / 1.1);
      const spin = time * 0.45 + turner.yaw;
      const [cs, ss] = [Math.cos(spin), Math.sin(spin)];
      const light = [-0.55, -0.45, 0.7];
      const orbit = time * 0.9 - turner.yaw * 0.5;
      const moon = {
        x: columns / 2 + Math.cos(orbit) * size * 1.45,
        y:
          height / 2 +
          Math.sin(orbit) * size * 0.3 -
          Math.cos(orbit) * size * 0.35,
        front: Math.sin(orbit) > 0,
        size: size * (0.2 + 0.05 * Math.sin(orbit)),
      };
      for (let row = 0; row < rows; row++)
        for (let column = 0; column < columns; column++) {
          const x = (column + 0.5 - columns / 2) / radius;
          const y = ((row + 0.5) * aspect - height / 2) / radius;
          const r = x * x + y * y;
          const i = row * columns + column;
          const mx = (column + 0.5 - moon.x) / moon.size;
          const my = ((row + 0.5) * aspect - moon.y) / moon.size;
          if ((moon.front || r > 1) && mx * mx + my * my < 1.2) {
            const [c, s] = [Math.cos(time), Math.sin(time)];
            const leaf = leafLight(mx * c + my * s, my * c - mx * s, 4, 0.1);
            if (leaf !== undefined) {
              grid.put(column, row, leaf < 0 ? 0 : clamp(leaf * 1.3));
              continue;
            }
          }
          if (r > 1) {
            const halo = Math.exp(-(Math.sqrt(r) - 1) * 9) * 0.34;
            if (halo > 0.05)
              grid.put(column, row, halo * smooth(0.3, 1.2, time), 46);
            else if (noiseAt(i) > 0.986)
              grid.put(
                column,
                row,
                0.3 + 0.25 * Math.sin(time * 2 + i),
                noiseAt(i + 3) > 0.7 ? 43 : 46,
                plain,
              );
            continue;
          }
          const z = Math.sqrt(1 - r);
          const lit = Math.max(0, x * light[0] + y * light[1] + z * light[2]);
          const rim = (1 - z) ** 3;
          // Turn the point back to where it is on the planet.
          const px = x * cs - z * ss;
          const pz = z * cs + x * ss;
          let value = 0.07 + 0.42 * lit + 0.42 * rim;
          let plant;
          for (const p of plants) {
            const near = px * p.x + y * p.y + pz * p.z;
            if (near < 0.9) continue;
            const flat = Math.hypot(p.x, p.z);
            const east = (-px * p.z + pz * p.x) / flat;
            const south = y - p.y * near;
            const [c, s] = [Math.cos(p.turn), Math.sin(p.turn)];
            plant = leafLight(
              (east * c + south * s) / 0.4,
              (south * c - east * s) / 0.4,
              4,
              0.08,
            );
            if (plant !== undefined) break;
          }
          if (plant !== undefined) {
            grid.put(
              column,
              row,
              plant < 0
                ? 0.02
                : clamp(plant * (0.35 + 1.1 * lit) + 0.7 * lit ** 14),
            );
            continue;
          }
          const line = Math.floor(((y + 1) * radius) / aspect);
          // The text slides as fast as the middle of the planet turns.
          const place = column - Math.floor(spin * radius) + line * 11;
          const all = greetings.length;
          const character = greetings.charCodeAt(((place % all) + all) % all);
          value += 0.5 * band(px + y - ((time * 0.7) % 4) + 2, 0.12) * lit;
          if (character > 32)
            grid.put(column, row, clamp(value), character, plain);
        }
    };
    return playable(grid, draw, (seconds, taps) => {
      turner.move(seconds, taps);
    });
  },
};
