import { green, plain } from "./grid.js";
import { leafLight } from "./leaf.js";
import { band, clamp } from "./math.js";

// Round shapes for scenes, made of points, and a set that shows them.
// x goes to the right, y down and z toward the viewer.

// Each point is x, y, z, its normal, its color and how light its surface is.
const stride = 8;

/** Collects surfaces. `spacing` is the largest distance between two points. */
export function createForm(spacing) {
  const values = [];
  const cache = [0, 0, 0];
  let latest = 0;
  const read = (value, u, v) =>
    typeof value === "function" ? value(u, v) : value;
  const form = {
    /**
     * `at(u, v)` returns a point for u and v from 0 to 1. `tone` and `shade`
     * can be functions of u and v. An `open` surface has two visible sides.
     */
    surface(at, { tone = green, shade = 1, open = false } = {}) {
      const longest = (point, parts) => {
        let most = 0;
        let before = point(0);
        for (let i = 1; i <= parts; i++) {
          const next = point(i / parts);
          most = Math.max(
            most,
            Math.hypot(
              next[0] - before[0],
              next[1] - before[1],
              next[2] - before[2],
            ),
          );
          before = next;
        }
        return Math.max(1, Math.ceil((most * parts) / spacing));
      };
      let across = 1;
      for (let v = 0; v < 8; v++)
        across = Math.max(
          across,
          longest((u) => at(u, v / 8), 20),
        );
      const start = (latest = values.length);
      let volume = 0;
      const e = 1e-3;
      for (let i = 0; i < across; i++) {
        const u = (i + 0.5) / across;
        const around = longest((v) => at(u, v), 20);
        for (let j = 0; j < around; j++) {
          const v = (j + 0.5) / around;
          const p = at(u, v);
          const a = at(Math.min(1, u + e), v);
          const b = at(Math.max(0, u - e), v);
          const c = at(u, Math.min(1, v + e));
          const d = at(u, Math.max(0, v - e));
          const [ux, uy, uz] = [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
          const [vx, vy, vz] = [c[0] - d[0], c[1] - d[1], c[2] - d[2]];
          cache[0] = uy * vz - uz * vy;
          cache[1] = uz * vx - ux * vz;
          cache[2] = ux * vy - uy * vx;
          const length = Math.hypot(...cache) || 1;
          volume +=
            (p[0] * cache[0] + p[1] * cache[1] + p[2] * cache[2]) / around;
          const normal = cache.map((n) => n / length);
          const color = read(tone, u, v);
          const light = read(shade, u, v);
          values.push(...p, ...normal, color, light);
          if (open) values.push(...p, ...normal.map((n) => -n), color, light);
        }
      }
      // The volume is negative when the normals point into the shape.
      if (!open && volume < 0)
        for (let i = start; i < values.length; i += stride)
          for (let n = 3; n < 6; n++) values[i + n] *= -1;
      return form;
    },
    /** `u` goes from the top to the bottom, and `v` around. */
    ellipsoid([x, y, z], [rx, ry, rz], options) {
      return form.surface((u, v) => {
        const [down, turn] = [u * Math.PI, v * Math.PI * 2];
        return [
          x + rx * Math.sin(down) * Math.cos(turn),
          y - ry * Math.cos(down),
          z + rz * Math.sin(down) * Math.sin(turn),
        ];
      }, options);
    },
    /** Turns an outline around the y axis. `profile(u)` is a radius and a y. */
    revolve(profile, options) {
      return form.surface((u, v) => {
        const [r, y] = profile(u);
        return [
          r * Math.cos(v * Math.PI * 2),
          y,
          r * Math.sin(v * Math.PI * 2),
        ];
      }, options);
    },
    /** `path(t)` is a point and `radius(t)` how thick the tube is there. */
    tube(path, radius, options) {
      return form.surface((u, v) => {
        const p = path(u);
        const a = path(Math.max(0, u - 0.01));
        const b = path(Math.min(1, u + 0.01));
        const t = b.map((n, i) => n - a[i]);
        const length = Math.hypot(...t) || 1;
        const [tx, ty, tz] = t.map((n) => n / length);
        // Any direction that is not along the tube gives the other two.
        const [rx, ry, rz] = Math.abs(tz) < 0.9 ? [0, 0, 1] : [0, 1, 0];
        let [sx, sy, sz] = [
          ty * rz - tz * ry,
          tz * rx - tx * rz,
          tx * ry - ty * rx,
        ];
        const side = Math.hypot(sx, sy, sz) || 1;
        sx /= side;
        sy /= side;
        sz /= side;
        const [wx, wy, wz] = [
          ty * sz - tz * sy,
          tz * sx - tx * sz,
          tx * sy - ty * sx,
        ];
        const r = typeof radius === "function" ? radius(u) : radius;
        const c = Math.cos(v * Math.PI * 2) * r;
        const s = Math.sin(v * Math.PI * 2) * r;
        return [
          p[0] + sx * c + wx * s,
          p[1] + sy * c + wy * s,
          p[2] + sz * c + wz * s,
        ];
      }, options);
    },
    box([x, y, z], [w, h, d], options) {
      for (const side of [-1, 1]) {
        form.surface(
          (u, v) => [x + (u * 2 - 1) * w, y + side * h, z + (v * 2 - 1) * d],
          { ...options, open: true },
        );
        form.surface(
          (u, v) => [x + (u * 2 - 1) * w, y + (v * 2 - 1) * h, z + side * d],
          { ...options, open: true },
        );
        form.surface(
          (u, v) => [x + side * w, y + (u * 2 - 1) * h, z + (v * 2 - 1) * d],
          { ...options, open: true },
        );
      }
      return form;
    },
    /** Moves the surface that was added last to the side and back. */
    move(x, z) {
      for (let i = latest; i < values.length; i += stride) {
        values[i] += x;
        values[i + 2] += z;
      }
      return form;
    },
    done: () => new Float32Array(values),
  };
  return form;
}

/**
 * Where a shape is and how it is turned: first `roll` in the picture, then
 * `yaw` to the side, then `pitch`, which shows more of the top.
 */
export function pose({
  x = 0,
  y = 0,
  z = 0,
  pitch = 0,
  yaw = 0,
  roll = 0,
  scale = 1,
  sx = 1,
  sy = 1,
  sz = 1,
}) {
  const [cr, sr] = [Math.cos(roll), Math.sin(roll)];
  const [cy, siny] = [Math.cos(yaw), Math.sin(yaw)];
  const [cp, sp] = [Math.cos(pitch), Math.sin(pitch)];
  const [a, b, c] = [sx * scale, sy * scale, sz * scale];
  return [
    cr * cy * a,
    -sr * cy * b,
    siny * c,
    x,
    (sr * cp - cr * siny * sp) * a,
    (cr * cp + sr * siny * sp) * b,
    cy * sp * c,
    y,
    (-cr * siny * cp - sr * sp) * a,
    (sr * siny * cp - cr * sp) * b,
    cy * cp * c,
    z,
  ];
}

/** Puts something posed by `inner` into what `outer` poses. */
export function join(outer, inner) {
  const result = [];
  for (let row = 0; row < 12; row += 4)
    for (let column = 0; column < 4; column++)
      result.push(
        outer[row] * inner[column] +
          outer[row + 1] * inner[4 + column] +
          outer[row + 2] * inner[8 + column] +
          (column === 3 ? outer[row + 3] : 0),
      );
  return result;
}

/** Shows forms on a grid. Nearer ones cover what is behind them. */
export function createSet(grid) {
  const { columns, rows, aspect } = grid;
  const depths = new Float32Array(columns * rows);
  let camera, cx, cy, size, light, flash;
  const set = {
    /** `x` and `y` are the middle on the grid, and `size` is one unit there. */
    look({ x, y, size: unit, time, ...turn }) {
      depths.fill(-Infinity);
      [cx, cy, size] = [x, y, unit];
      camera = pose(turn);
      // The light moves, which makes the reflections travel.
      const l = [Math.sin(time * 0.8) * 0.6 - 0.25, -0.55, 0.8];
      const length = Math.hypot(...l);
      light = l.map((n) => n / length);
      flash = ((time * 0.7) % 3.6) - 1.8;
    },
    /** The cell of a point, and how near it is. */
    spot([x, y, z], own) {
      const m = own ? join(camera, own) : camera;
      const depth = m[8] * x + m[9] * y + m[10] * z + m[11];
      const near = (3.4 / Math.max(0.6, 3.4 - depth)) * size;
      return {
        column: Math.floor(cx + (m[0] * x + m[1] * y + m[2] * z + m[3]) * near),
        row: Math.floor(
          (cy + (m[4] * x + m[5] * y + m[6] * z + m[7]) * near) / aspect,
        ),
        depth,
      };
    },
    /** One character at a point, unless something is in front of it. */
    dot(point, value, code = 0, tone = green, own, ahead = 0.02) {
      const { column, row, depth } = set.spot(point, own);
      if (column < 0 || row < 0 || column >= columns || row >= rows) return;
      const cell = row * columns + column;
      if (depth + ahead < depths[cell]) return;
      depths[cell] = depth;
      grid.put(column, row, value, code, tone);
    },
    /** A line of text that starts at a point and stays straight. */
    write(point, text, value, tones, { first, last = columns } = {}) {
      const { column: own, row, depth } = set.spot(point);
      const column = first ?? own;
      if (row < 0 || row >= rows) return column;
      [...text].forEach((letter, i) => {
        const at = column + i;
        if (letter === " " || at < 0 || at >= last) return;
        if (depth + 0.2 < depths[row * columns + at]) return;
        depths[row * columns + at] = depth + 0.1;
        // Bright green turns white, so words in green are a little darker.
        grid.put(
          at,
          row,
          tones[i] ? value : value * 0.66,
          letter.charCodeAt(0),
          tones[i],
        );
      });
      return column + text.length;
    },
    /** `glow` adds light, and `glass` only shows edges and reflections. */
    draw(points, own, { glow = 0, dim = 1, shine = 0.4, glass = false } = {}) {
      const m = own ? join(camera, own) : camera;
      const [lx, ly, lz] = light;
      const half = Math.hypot(lx, ly, lz + 1);
      for (let i = 0; i < points.length; i += stride) {
        const [px, py, pz] = [points[i], points[i + 1], points[i + 2]];
        const [qx, qy, qz] = [points[i + 3], points[i + 4], points[i + 5]];
        let nz = m[8] * qx + m[9] * qy + m[10] * qz;
        if (nz < 0) continue;
        const z = m[8] * px + m[9] * py + m[10] * pz + m[11];
        const near = (3.4 / Math.max(0.6, 3.4 - z)) * size;
        const x = m[0] * px + m[1] * py + m[2] * pz + m[3];
        const y = m[4] * px + m[5] * py + m[6] * pz + m[7];
        const column = Math.floor(cx + x * near);
        const row = Math.floor((cy + y * near) / aspect);
        if (column < 0 || row < 0 || column >= columns || row >= rows) continue;
        const cell = row * columns + column;
        if (z <= depths[cell]) continue;
        let nx = m[0] * qx + m[1] * qy + m[2] * qz;
        let ny = m[4] * qx + m[5] * qy + m[6] * qz;
        const length = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1;
        nx /= length;
        ny /= length;
        nz /= length;
        const gleam = Math.max(0, (nx * lx + ny * ly + nz * (lz + 1)) / half);
        const sweep = shine * band(x + y - flash, 0.1);
        if (glass) {
          const edge = 0.75 * (1 - nz) ** 2.2 + 0.7 * gleam ** 40 + sweep * 0.5;
          if (edge > 0.14)
            grid.put(
              column,
              row,
              clamp(Math.max(edge, grid.light[cell])),
              0,
              points[i + 6],
            );
          continue;
        }
        depths[cell] = z;
        const lit = Math.max(0, nx * lx + ny * ly + nz * lz);
        grid.put(
          column,
          row,
          clamp(
            (0.17 + 0.55 * lit + sweep * lit) *
              points[i + 7] *
              dim *
              (points[i + 6] ? 1 : 0.84) +
              0.34 * gleam ** 40 * dim * Math.min(1, points[i + 7] + 0.2) +
              glow,
            0.05,
          ),
          0,
          points[i + 6],
        );
      }
    },
  };
  return set;
}

/** A flat clover leaf. A `flat` below 1 shows it from a lower angle. */
export function drawLeaf(
  grid,
  {
    x,
    y,
    radius,
    turn = 0,
    hearts = 3,
    light = 1,
    flat = 1,
    tone = green,
    gap = 0,
  },
) {
  const { aspect } = grid;
  if (radius < 0.8) return;
  const [c, s] = [Math.cos(turn) / radius, Math.sin(turn) / radius];
  for (
    let row = Math.floor((y - radius * flat) / aspect);
    row <= (y + radius * flat) / aspect;
    row++
  )
    for (let column = Math.floor(x - radius); column <= x + radius; column++) {
      const dx = column + 0.5 - x;
      const dy = ((row + 0.5) * aspect - y) / flat;
      const leaf = leafLight(
        dx * c + dy * s,
        dy * c - dx * s,
        hearts,
        gap / radius,
      );
      if (leaf !== undefined)
        grid.put(column, row, leaf < 0 ? 0 : clamp(leaf * light), 0, tone);
    }
}

/** A point of light with rays. */
export function drawGlow(grid, column, row, value, tone = green) {
  if (value < 0.06) return;
  grid.put(column, row, clamp(value), 42, tone);
  for (const [dx, dy, part] of [
    [1, 0, 0.55],
    [-1, 0, 0.55],
    [0, 1, 0.45],
    [0, -1, 0.45],
    [2, 0, 0.25],
    [-2, 0, 0.25],
  ]) {
    const cell = (row + dy) * grid.columns + column + dx;
    if (column + dx < 0 || column + dx >= grid.columns) continue;
    if ((grid.light[cell] ?? 1) < value * part)
      grid.put(column + dx, row + dy, value * part, 46, tone);
  }
}
