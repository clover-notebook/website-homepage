import { gold, green, plain, rose } from "../grid.js";
import { mirror, stars } from "../effects.js";
import { createForm, createSet, pose } from "../forms.js";
import { leafLight } from "../leaf.js";
import { band, clamp, noiseAt, smooth } from "../math.js";

// Paper lanterns rise over a lake at night. One of them carries a clover.
export const lanterns = {
  seconds: 14,
  still: 6,
  create(grid, random) {
    const { columns, rows, aspect, height } = grid;
    const shore = Math.round(rows * 0.8);
    const ground = shore * aspect;
    const size = Math.min(height * 0.23, columns * 0.22);
    const set = createSet(grid);
    const outline = (u) => [
      0.33 + 0.17 * Math.sin((1 - u) * 1.9),
      -0.6 + 1.2 * u,
    ];
    const paper = (tone, marked) => {
      const mark = (u, v) => {
        const side = ((v * 2 + 0.5) % 1) - 0.5;
        const [r, y] = outline(u);
        return leafLight(
          (Math.sin(side * Math.PI) * r) / 0.4,
          y / 0.4,
          4,
          0.12,
        );
      };
      return createForm(0.7 / size)
        .revolve(outline, {
          open: true,
          tone: (u, v) => (marked && mark(u, v) > 0 ? plain : tone),
          // The flame is at the bottom, and thin ribs hold the paper.
          shade: (u, v) => {
            const leaf = marked && mark(u, v);
            if (leaf) return leaf > 0 ? 1.5 : 0.25;
            return (
              (0.7 + 0.8 * u) *
              (Math.abs(Math.sin(v * Math.PI * 7)) < 0.16 ? 0.55 : 1) *
              (u > 0.94 ? 1.4 : 1)
            );
          },
        })
        .surface(
          (u, v) => [
            0.483 * u * Math.cos(v * 6.2832),
            -0.6 - 0.07 * (1 - u * u),
            0.483 * u * Math.sin(v * 6.2832),
          ],
          { open: true, tone, shade: 0.6 },
        )
        .done();
    };
    const papers = [paper(gold), paper(green, true), paper(rose)];
    const count = Math.round(
      clamp((columns * height) / size ** 2 / 2.6, 6, 22),
    );
    const all = Array.from({ length: count }, (_, i) => ({
      x: ((i * 0.618 + 0.18) % 1) * 1.04 - 0.02,
      start: (i / count + random() * 0.05) % 1,
      scale: i < 2 ? 1 : 0.28 + 0.62 * random() ** 1.4,
      kind: i === 1 ? 1 : i % 6 === 4 ? 2 : 0,
      phase: random() * 6,
    })).sort((a, b) => a.scale - b.scale);
    const hill = (column) =>
      ground -
      height *
        (0.05 +
          0.035 * Math.sin(column * 0.05 + 1) +
          0.02 * Math.sin(column * 0.13));
    return (time) => {
      const shown = smooth(0, 1.2, time);
      set.look({ x: columns / 2, y: ground / 2, size, time });
      stars(grid, time, shore, plain, 0.986);
      for (const { x, start, scale, kind, phase } of all) {
        const span = ground + size * 2.4;
        const high = (start + time * 0.02 * (0.5 + scale)) % 1;
        const px = x * columns + Math.sin(time * 0.5 + phase) * size * 0.16;
        const py = ground + size * 1.1 - high * span;
        const flicker =
          0.8 +
          0.13 * Math.sin(time * 9 + phase) +
          0.07 * Math.sin(time * 23 + phase);
        const tone = [gold, green, rose][kind];
        // Light around it, which the dark sky takes up.
        const reach = size * scale * 1.35;
        for (
          let row = Math.max(0, Math.floor((py - reach) / aspect));
          row <= Math.min(shore - 1, (py + reach) / aspect);
          row++
        )
          for (
            let column = Math.max(0, Math.floor(px - reach));
            column <= Math.min(columns - 1, px + reach);
            column++
          ) {
            const far =
              Math.hypot(column - px, ((row + 0.5) * aspect - py) * 0.85) /
              reach;
            const value =
              0.27 *
              smooth(1, 0.35, far) *
              flicker *
              (0.5 + 0.5 * scale) *
              shown;
            const i = row * columns + column;
            if (
              value > 0.05 &&
              grid.light[i] < 0.1 &&
              noiseAt(i) < 0.4 + value * 1.5
            )
              grid.put(column, row, value, 46, tone);
          }
        // Its own place for the perspective, so that all look from the side.
        set.look({ x: px, y: py, size, time: time + phase });
        set.draw(
          papers[kind],
          pose({
            yaw: time * 0.35 + phase,
            roll: Math.sin(time * 0.7 + phase) * 0.09,
            pitch: -0.14 + 0.1 * Math.sin(time * 0.4 + phase),
            scale,
          }),
          {
            glow: 0.14 * flicker,
            dim: (0.85 + 0.25 * scale) * shown,
            shine: 0.5,
          },
        );
        const flame = Math.floor((py + 0.62 * size * scale) / aspect);
        for (let k = -1; k <= 1; k++)
          if (flame < shore)
            grid.put(
              Math.round(px + k),
              flame,
              (k ? 0.6 : 1) * flicker * shown,
              k ? 42 : 87,
              tone === gold ? plain : gold,
            );
      }
      for (let column = 0; column < columns; column++)
        for (let row = Math.floor(hill(column) / aspect); row < shore; row++) {
          const top = band(row - Math.floor(hill(column) / aspect), 0.7);
          grid.put(
            column,
            row,
            0.13 + 0.25 * top + 0.08 * noiseAt(row * 77 + column),
          );
        }
      mirror(grid, shore, time, 0.9);
    };
  },
};
