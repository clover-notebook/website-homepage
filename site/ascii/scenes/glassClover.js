import { gold, green, plain, rose, sky, violet } from "../grid.js";
import { drawGlow } from "../forms.js";
import { leafLight } from "../leaf.js";
import { band, clamp, noiseAt, smooth, unfold } from "../math.js";
import { drawSolid, extrude } from "../solid.js";
import { createClock, spring } from "../touch.js";

const rainbow = [rose, gold, green, sky, violet];

// White light enters a clover made of glass and leaves it as a rainbow.
export const glassClover = {
  seconds: 12,
  still: 5,
  create(grid, random) {
    const { columns, rows, aspect, height } = grid;
    const size = Math.min(columns * 0.34, height * 0.46);
    const cells = Math.round(size * 2.6);
    const inside = (scale) => (x, y) => {
      const [u, v] = [((x + 0.5) / cells) * 2 - 1, ((y + 0.5) / cells) * 2 - 1];
      const [a, b] = [(u + v) * 0.7071, (v - u) * 0.7071];
      return (leafLight(a / scale, b / scale, 4) ?? 0) > 0;
    };
    const leaf = extrude([[inside(0.98), 0]], cells, cells, 0.13);
    const phase = random() * 6;
    const depths = new Float32Array(columns * rows);
    const [cx, cy] = [columns * 0.46, height * 0.5];
    const { pointer } = grid;
    const clock = createClock();
    // The beam comes from the hand, and a push turns the clover.
    const slope = { at: 0.22, speed: 0 };
    const turned = { at: 0, speed: 0 };
    const tipped = { at: 0, speed: 0 };
    let flash = 0;
    const touch = (time, seconds) => {
      if (pointer.taps.splice(0).length) {
        flash = 1;
        turned.speed += 9;
      }
      flash *= Math.exp(-1.8 * seconds);
      let goal = 0.22;
      if (pointer.over) {
        const x = pointer.x - cx;
        const y = pointer.y - cy;
        // To the right of the clover, the hand leads the rainbow instead.
        goal = clamp(
          y /
            (x < 0 ? Math.min(x, -size * 0.4) : Math.max(x, size * 0.4) * 0.73),
          -0.75,
          0.75,
        );
        if (Math.hypot(x, y) < size * 1.1 || pointer.held) {
          turned.speed += clamp(pointer.vx / size, -8, 8) * seconds * 12;
          tipped.speed += clamp(pointer.vy / size, -8, 8) * seconds * 6;
        }
      }
      spring(slope, goal, seconds, 40);
      // It comes to rest with its face to us, also after whole turns.
      const rest = Math.round(turned.at / Math.PI) * Math.PI;
      spring(turned, rest, seconds, 5, 0.4);
      spring(tipped, 0, seconds, 9, 0.4);
      tipped.at = clamp(tipped.at, -0.9, 0.9);
    };
    const draw = (time) => {
      const seconds = clock(time);
      if (seconds) touch(time, seconds);
      const arrives = smooth(0.4, 1.3, time);
      const leaves = smooth(1.3, 2.6, time);
      // The beam comes in from the upper left.
      for (let column = 0; column < cx * arrives; column++) {
        const y = cy - (cx - column) * slope.at;
        const row = Math.floor(y / aspect);
        const pulse = band(
          ((((column * 0.03 - time * 1.5) % 1) + 1) % 1) - 0.5,
          0.16,
        );
        grid.put(
          column,
          row,
          0.72 + 0.28 * pulse,
          pulse > 0.4 ? 35 : 61,
          plain,
        );
        for (const side of [-1, 1])
          grid.put(
            column,
            row + side,
            0.16 + 0.4 * pulse,
            pulse > 0.4 ? 45 : 46,
            plain,
          );
      }
      for (let row = 0; row < rows; row++)
        for (let column = Math.floor(cx); column < columns; column++) {
          const x = column + 0.5 - cx;
          if (x > (columns - cx) * leaves * 1.2) continue;
          const y = (row + 0.5) * aspect - cy;
          const inFan =
            (y / x - slope.at * 0.73) / 0.62 +
            0.5 +
            Math.sin(time * 0.5) * 0.05;
          if (inFan < 0 || inFan >= 1) continue;
          const part = inFan * rainbow.length;
          const lane = Math.floor(part);
          const across = Math.abs(part - lane - 0.5) * 2;
          const flow = Math.sin(x * 0.16 - time * 5 + lane * 1.7) * 0.5 + 0.5;
          const spark =
            noiseAt(row * 401 + ((x - time * 22) | 0)) > 0.94 ? 0.35 : 0;
          grid.put(
            column,
            row,
            clamp(
              (0.34 + 0.36 * flow ** 2 + spark + 0.4 * flash) *
                (1 - 0.35 * across ** 2),
            ) * smooth(1.25, 0.6, x / (columns - cx)),
            0,
            rainbow[lane],
          );
        }
      depths.fill(-Infinity);
      const view = {
        x: cx,
        y: cy,
        size: size * unfold(time / 1),
        spin: Math.sin(time * 0.6) * 0.5 + turned.at,
        tilt: Math.sin(time * 0.43) * 0.28 + tipped.at,
        roll: Math.sin(time * 0.3) * 0.12,
        time,
      };
      drawSolid(grid, depths, leaf.value, view);
      // Thin bands of color drift through the glass, brightest at its rim.
      for (let i = 0; i < depths.length; i++) {
        if (depths[i] === -Infinity) continue;
        const x = (i % columns) + 0.5 - cx;
        const y = (Math.floor(i / columns) + 0.5) * aspect - cy;
        const wave =
          ((((x * 0.8 + y * 1.1) / size +
            Math.sin((y / size) * 3 + time * 0.6) * 0.2 -
            time * 0.22 +
            phase) %
            1.6) +
            1.6) %
          1.6;
        const lane = Math.floor((wave / 0.42) * rainbow.length);
        const free = (n) => depths[n] === -Infinity;
        const rim =
          free(i - 1) || free(i + 1) || free(i - columns) || free(i + columns);
        const inner = leafEdge(depths, i, columns);
        if (lane < rainbow.length && wave < 0.42) grid.tone[i] = rainbow[lane];
        if (rim) grid.light[i] = clamp(grid.light[i] * 0.45 + 0.42);
        // The middle is clear glass, and only reflections are bright there.
        else
          grid.light[i] = clamp(
            0.17 +
              grid.light[i] ** 2 * 0.5 +
              inner * 0.24 +
              (lane < rainbow.length && wave < 0.42 ? 0.2 : 0),
          );
      }
      const spot = Math.sin(time * 1.9) * 0.5 + 0.5;
      drawGlow(
        grid,
        Math.round(cx - size * 0.3),
        Math.floor((cy - size * 0.42) / aspect),
        smooth(1, 2, time) * spot,
        plain,
      );
      drawGlow(
        grid,
        Math.round(cx + size * 0.45),
        Math.floor((cy + size * 0.2) / aspect),
        smooth(1, 2, time) * (1 - spot),
        plain,
      );
    };
    return Object.assign(draw, { interactive: true });
  },
};

/** 1 close to the edge of the glass, where it looks thicker. */
function leafEdge(depths, i, columns) {
  for (const n of [i - 3, i + 3, i - 2 * columns, i + 2 * columns])
    if (depths[n] === -Infinity) return 1;
  return 0;
}
