import { green } from "./grid.js";
import { clamp } from "./math.js";

// Lines, balls and hanging things for scenes that draw flat. Places are in the
// units of a scene, where one character is 1 wide and `aspect` tall.

// - \ | /
const slopes = [45, 92, 124, 47];

/** The character that runs in a direction. */
export const slope = (dx, dy) =>
  slopes[((Math.round(Math.atan2(dy, dx) / (Math.PI / 4)) % 4) + 4) % 4];

/** Covers the cell at a place. */
export function dab(grid, x, y, value, tone = green, code = 0) {
  grid.put(
    Math.floor(x),
    Math.floor(y / grid.aspect),
    clamp(value),
    code,
    tone,
  );
}

/** Covers the cell at a place, unless it is brighter already. */
export function lay(grid, x, y, value, tone = green, code = 0) {
  const column = Math.floor(x);
  const row = Math.floor(y / grid.aspect);
  if (column < 0 || row < 0 || column >= grid.columns || row >= grid.rows)
    return;
  if (grid.light[row * grid.columns + column] >= value) return;
  grid.put(column, row, clamp(value), code, tone);
}

/** A thin line whose characters follow it. `value` can change along it. */
export function stroke(
  grid,
  [x0, y0],
  [x1, y1],
  value,
  { tone = green, code = slope(x1 - x0, y1 - y0), over = false } = {},
) {
  const [dx, dy] = [x1 - x0, y1 - y0];
  const steps = clamp(
    Math.ceil(Math.max(Math.abs(dx), Math.abs(dy) / grid.aspect) * 1.4),
    1,
    900,
  );
  const mark = over ? dab : lay;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const light = typeof value === "function" ? value(t) : value;
    mark(grid, x0 + dx * t, y0 + dy * t, light, tone, code);
  }
}

/** Calls `visit(u, v, column, row)` for each cell of an ellipse. */
export function eachIn(grid, x, y, rx, ry, visit) {
  const { columns, rows, aspect } = grid;
  const top = Math.max(0, Math.floor((y - ry) / aspect));
  const bottom = Math.min(rows - 1, Math.floor((y + ry) / aspect));
  const left = Math.max(0, Math.floor(x - rx));
  const right = Math.min(columns - 1, Math.floor(x + rx));
  for (let row = top; row <= bottom; row++) {
    const v = ((row + 0.5) * aspect - y) / ry;
    for (let column = left; column <= right; column++) {
      const u = (column + 0.5 - x) / rx;
      if (u * u + v * v <= 1) visit(u, v, column, row);
    }
  }
}

/** A shiny ball. `lamp` is the direction that its light comes from. */
export function ball(
  grid,
  x,
  y,
  radius,
  {
    tone = green,
    light = 1,
    base = 0.12,
    gloss = 0.6,
    lamp = [-0.42, -0.58, 0.7],
  } = {},
) {
  eachIn(grid, x, y, radius, radius, (u, v, column, row) => {
    const z = Math.sqrt(Math.max(0, 1 - u * u - v * v));
    const lit = Math.max(0, u * lamp[0] + v * lamp[1] + z * lamp[2]);
    grid.put(
      column,
      row,
      clamp((base + 0.6 * lit + gloss * lit ** 22) * light, 0.03),
      0,
      tone,
    );
  });
}

/** Runs `step` at a fixed pace, so that springs stay calm on slow computers. */
export function steady(step, rate = 60) {
  let left = 0;
  return (seconds) => {
    for (left += seconds; left >= 1 / rate; left -= 1 / rate) step(1 / rate);
  };
}

/**
 * A rope that hangs from a place. `move(push)` is one step, and `push(x, y, i)`
 * returns the force on a knot, where gravity alone is [0, 1].
 */
export function createRope(x, y, knots, gap, weight = 1) {
  const xs = Float32Array.from({ length: knots }, () => x);
  const ys = Float32Array.from({ length: knots }, (_, i) => y + i * gap);
  const [oldX, oldY] = [xs.slice(), ys.slice()];
  return {
    xs,
    ys,
    move(push, slower = 0.985) {
      for (let i = 1; i < knots; i++) {
        const [fx, fy] = push(xs[i], ys[i], i);
        const [px, py] = [xs[i], ys[i]];
        xs[i] += (px - oldX[i]) * slower + fx * weight;
        ys[i] += (py - oldY[i]) * slower + fy * weight;
        oldX[i] = px;
        oldY[i] = py;
      }
      for (let round = 0; round < 3; round++)
        for (let i = 1; i < knots; i++) {
          const [dx, dy] = [xs[i] - xs[i - 1], ys[i] - ys[i - 1]];
          const far = Math.hypot(dx, dy) || 1;
          const part = (far - gap) / far / (i === 1 ? 1 : 2);
          xs[i] -= dx * part;
          ys[i] -= dy * part;
          if (i > 1) {
            xs[i - 1] += dx * part;
            ys[i - 1] += dy * part;
          }
        }
    },
  };
}
