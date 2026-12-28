import { band, clamp, noiseAt } from "./math.js";

// Finishing touches for a whole picture.

/** A slanted band of light that runs over everything that is lit. */
export function sweep(
  grid,
  time,
  { every = 4.5, amount = 0.5, wide = 0.035 } = {},
) {
  const { columns, rows, aspect, height, light } = grid;
  const place = ((time % every) / every) * 1.8 - 0.4;
  const span = columns + height * 0.6;
  for (let row = 0, i = 0; row < rows; row++)
    for (let column = 0; column < columns; column++, i++) {
      if (light[i] < 0.14) continue;
      const flash = band((column + row * aspect * 0.6) / span - place, wide);
      if (flash > 0.03)
        light[i] = clamp(light[i] + flash * amount * (0.4 + light[i]));
    }
}

/** Water from `first` row on, which shows what is above it. */
export function mirror(grid, first, time, strength = 0.7) {
  const { columns, rows, light, tone } = grid;
  for (let row = first; row < rows; row++) {
    const deep = (row - first) / Math.max(1, rows - first);
    const from = first - 1 - Math.round((row - first) * 1.5);
    const shift =
      Math.sin(row * 1.9 - time * 2.4) * (0.6 + deep * 3.5) +
      Math.sin(row * 0.7 + time * 1.5) * deep * 2.5;
    for (let column = 0; column < columns; column++) {
      const x = Math.round(column + shift);
      const i = row * columns + column;
      const above =
        x >= 0 && x < columns && from >= 0 ? from * columns + x : -1;
      const value = above < 0 ? 0 : light[above] * strength * (1 - deep * 0.45);
      const broken = noiseAt(i + Math.floor(time * 3.5) * 977) < 0.22;
      const wave =
        Math.sin(column * 0.2 + row * 2.1 + time * 1.3) *
        Math.sin(row * 1.3 - time);
      if (value > 0.1 && !broken)
        grid.put(
          column,
          row,
          value,
          row % 2 ? 126 : value > 0.4 ? 61 : 45,
          tone[above],
        );
      else
        grid.put(
          column,
          row,
          0.05 + 0.17 * clamp(wave),
          wave > 0.35 ? 126 : 45,
        );
    }
  }
}

/** Stars that twinkle, where nothing is yet. */
export function stars(grid, time, rowsDown, tone, part = 0.985) {
  for (let i = 0; i < rowsDown * grid.columns; i++) {
    const n = noiseAt(i * 7 + 3);
    if (n < part || grid.light[i] > 0.12) continue;
    const value = 0.35 + 0.3 * Math.sin(time * 1.7 + i);
    grid.put(
      i % grid.columns,
      Math.floor(i / grid.columns),
      value,
      n > 0.996 ? 43 : 46,
      tone,
    );
  }
}
