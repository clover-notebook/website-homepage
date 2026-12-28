import { gold, green, plain, rose } from "../grid.js";
import { drawGlow } from "../forms.js";
import { band, clamp, noiseAt, smooth } from "../math.js";

const inner = 2.7;
const outer = 9;

// Glowing gas falls into a black hole. The paths of light are really worked
// out: they bend, so the ring behind the hole shows above and below it.
export const blackHole = {
  seconds: 12,
  still: 5,
  create(grid, random) {
    const { columns, rows, aspect, height } = grid;
    const unit = Math.min(columns * 0.068, height * 0.088);
    const tilt = 0.17;
    const lean = -0.16;
    const away = 24;
    const [ct, st] = [Math.cos(tilt), Math.sin(tilt)];
    const [cl, sl] = [Math.cos(lean), Math.sin(lean)];
    // For each cell the places where its light crosses the disk.
    const cells = [];
    const dark = new Uint8Array(columns * rows);
    for (let row = 0, i = 0; row < rows; row++)
      for (let column = 0; column < columns; column++, i++) {
        const sx = (column + 0.5 - columns / 2) / unit;
        const sy = ((row + 0.5) * aspect - height * 0.5) / unit;
        const x0 = sx * cl + sy * sl;
        const y0 = sy * cl - sx * sl;
        if (Math.hypot(x0, y0) > 11.5) continue;
        // The hole has radius 1. The camera looks along z, slightly from above.
        let [x, y, z] = [x0, away * st - y0 * ct, -away * ct - y0 * st];
        let [vx, vy, vz] = [0, -st, ct];
        const h =
          (y * vz - z * vy) ** 2 +
          (z * vx - x * vz) ** 2 +
          (x * vy - y * vx) ** 2;
        const hits = [];
        for (let step = 0; step < 420 && hits.length < 6; step++) {
          const r2 = x * x + y * y + z * z;
          const r = Math.sqrt(r2);
          if (r < 1) {
            dark[i] = 1;
            break;
          }
          if (r > away + 6) break;
          const d = Math.min(0.9, 0.09 * r);
          const pull = (-1.5 * h) / (r2 * r2 * r);
          vx += x * pull * d;
          vy += y * pull * d;
          vz += z * pull * d;
          const before = y;
          const [bx, bz] = [x, z];
          x += vx * d;
          y += vy * d;
          z += vz * d;
          if (before * y >= 0) continue;
          const part = before / (before - y);
          const [hx, hz] = [bx + (x - bx) * part, bz + (z - bz) * part];
          const far = Math.hypot(hx, hz);
          if (far > inner && far < outer)
            hits.push(far, Math.atan2(hz, hx), hits.length ? 1 : 0);
        }
        if (hits.length) cells.push({ i, column, row, hits });
      }
    // Light that nearly circled the hole leaves a few cells inside it, which
    // look like dirt. Only groups with many cells stay.
    const left = new Set(cells.map(({ i }) => i));
    const kept = new Set();
    for (const start of left) {
      const group = [start];
      left.delete(start);
      for (const i of group)
        for (const next of [i - 1, i + 1, i - columns, i + columns])
          if (left.delete(next)) group.push(next);
      if (group.length > cells.length / 10) group.forEach((i) => kept.add(i));
    }
    const clean = cells.filter(({ i }) => kept.has(i));
    const seed = random() * 900;
    const rings = 34;
    return (time) => {
      const shown = smooth(0, 1.8, time);
      for (let i = 0; i < dark.length; i++) {
        if (dark[i] || noiseAt(i * 3 + 11) < 0.986) continue;
        const value = 0.36 + 0.3 * Math.sin(time * 1.6 + i);
        grid.put(
          i % columns,
          Math.floor(i / columns),
          value,
          noiseAt(i) > 0.8 ? 43 : 46,
          plain,
        );
      }
      for (const { column, row, hits, i } of clean) {
        let value = 0;
        let radius = 0;
        for (let k = 0; k < hits.length; k += 3) {
          const [far, angle] = [hits[k], hits[k + 1]];
          const place = ((far - inner) / (outer - inner)) * rings;
          const ring = Math.floor(place);
          // Inner gas is faster. Each ring turns as one, so it never winds up.
          const turned =
            angle -
            time * (5.2 / (inner + (ring / rings) * (outer - inner)) ** 1.1);
          const phase = noiseAt(ring + seed) * 6.28;
          const streak =
            0.5 +
            0.3 * Math.sin(turned * 2 + phase) +
            0.2 * Math.sin(turned * 5 + phase * 3);
          const hot =
            Math.exp(-(far - inner) * 0.3) * smooth(outer, outer - 3.4, far);
          // The side that comes toward us is brighter.
          const toward = 1 + 0.5 * Math.cos(angle);
          const light =
            hot * (0.45 + 0.85 * streak) * toward +
            0.5 * band(far - inner - 0.15, 0.22);
          if (light > value) {
            value = light;
            radius = far;
          }
        }
        value = clamp(value * shown);
        if (value < 0.05) continue;
        const mixed = radius + (noiseAt(i) - 0.5) * 0.9;
        grid.put(
          column,
          row,
          value,
          0,
          mixed < 4.6 ? gold : mixed < 5.1 ? rose : green,
        );
      }
      // Sparks spiral inward along the front of the disk.
      for (let k = 0; k < 14; k++) {
        const age = (time * (0.09 + 0.05 * noiseAt(k)) + noiseAt(k * 7)) % 1;
        const far = 12 - 9 * age;
        const angle = k * 2.4 + 14 / far + time * 0.2;
        const [x, z] = [Math.cos(angle) * far, Math.sin(angle) * far];
        if (z > -1) continue;
        const y = -z * st;
        const px = (x * cl - y * sl) * unit + columns / 2;
        const py = (x * sl + y * cl) * unit + height * 0.5;
        drawGlow(
          grid,
          Math.round(px),
          Math.floor(py / aspect),
          Math.sin(age * Math.PI) * 0.9 * shown,
          k % 3 ? green : gold,
        );
      }
    };
  },
};
