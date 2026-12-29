import { green, plain } from "./grid.js";
import { later } from "./later.js";
import { band, clamp } from "./math.js";

// Solid shapes made of points: x, y, z, nx, ny, nz and a color each. A shape
// fits in a circle with radius 1.
export const stride = 7;

/** Reads which cells of a drawing are filled. `draw` paints in 0..1 units. */
export function rasterize(width, height, draw) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  draw(context);
  const { data } = context.getImageData(0, 0, width, height);
  return (x, y) =>
    x >= 0 &&
    y >= 0 &&
    x < width &&
    y < height &&
    data[(y * width + x) * 4 + 3] > 127;
}

/**
 * Gives a flat drawing depth. `parts` are pairs of a filled test and a color.
 * The points are only calculated later, see later.js.
 */
export function extrude(parts, width, height, thickness) {
  return later(function* () {
    const values = [];
    const unit = 2 / Math.hypot(width, height);
    for (const [filled, tone, depth = thickness] of parts)
      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          if (!filled(x, y)) continue;
          const px = (x + 0.5 - width / 2) * unit;
          const py = (y + 0.5 - height / 2) * unit;
          // How far the edge is, for a rounded rim.
          let nx = 0;
          let ny = 0;
          for (const reach of [1, 2]) {
            nx += filled(x - reach, y) - filled(x + reach, y);
            ny += filled(x, y - reach) - filled(x, y + reach);
          }
          const rim = Math.hypot(nx, ny);
          const tilt = rim ? 0.55 / rim : 0;
          const flat = Math.sqrt(1 - (tilt * rim) ** 2);
          for (const face of [1, -1])
            values.push(
              px,
              py,
              depth * face,
              -nx * tilt,
              -ny * tilt,
              flat * face,
              tone,
            );
          if (rim < 1) continue;
          for (let z = -depth; z < depth; z += unit)
            values.push(px, py, z, -nx / rim, -ny / rim, 0, tone);
        }
        yield;
      }
    return new Float32Array(values);
  });
}

/** Draws a turned shape. It covers what is behind it, also other shapes. */
export function drawSolid(grid, depths, points, view) {
  const { columns, rows, aspect } = grid;
  const {
    x: cx,
    y: cy,
    size,
    spin = 0,
    tilt = 0,
    roll = 0,
    time,
    shine = 1,
  } = view;
  const [cr, sr] = [Math.cos(roll), Math.sin(roll)];
  const [cs, ss] = [Math.cos(spin), Math.sin(spin)];
  const [ct, st] = [Math.cos(tilt), Math.sin(tilt)];
  const turn = (x, y, z) => {
    const x1 = x * cr - y * sr;
    const y1 = x * sr + y * cr;
    const x2 = x1 * cs + z * ss;
    const z2 = z * cs - x1 * ss;
    return [x2, y1 * ct - z2 * st, y1 * st + z2 * ct];
  };
  // The light moves, which makes the reflections travel.
  const l = [Math.sin(time * 0.8) * 0.6 - 0.25, -0.55, 0.75];
  const length = Math.hypot(...l);
  const [lx, ly, lz] = l.map((n) => n / length);
  const half = Math.hypot(lx, ly, lz + 1);
  const flash = ((time * 0.6) % 2.8) - 1.4;
  for (let i = 0; i < points.length; i += stride) {
    const [nx, ny, nz] = turn(points[i + 3], points[i + 4], points[i + 5]);
    if (nz < -0.05) continue;
    const [x, y, z] = turn(points[i], points[i + 1], points[i + 2]);
    const near = (3.4 / (3.4 - z)) * size;
    const column = Math.floor(cx + x * near);
    const row = Math.floor((cy + y * near) / aspect);
    if (column < 0 || row < 0 || column >= columns || row >= rows) continue;
    const cell = row * columns + column;
    if (z <= depths[cell]) continue;
    depths[cell] = z;
    const lit = Math.max(0, nx * lx + ny * ly + nz * lz);
    const gleam = Math.max(0, (nx * lx + ny * ly + nz * (lz + 1)) / half);
    grid.put(
      column,
      row,
      clamp(
        0.1 +
          0.5 * lit +
          0.5 * gleam ** 26 +
          0.45 * shine * band(points[i] + points[i + 1] - flash, 0.12),
        0.08,
      ),
      0,
      points[i + 6],
    );
  }
}
