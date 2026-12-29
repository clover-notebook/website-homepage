import { characterAt } from "./grid.js";

import { clamp } from "./math.js";

// Shows a grid on a canvas. Every character is drawn once in every color it
// can have, and then only copied. A frame copies only the cells that changed.
// A tiny second canvas, stretched over the first, makes bright areas glow.

const levels = 14;
// Gold, rose, sky and violet, in the order of grid.js.
const touches = {
  dark: ["#ffc64a", "#ff7f9f", "#5bb8ff", "#b18cff"],
  light: ["#9a6200", "#c02a56", "#1267b8", "#6d45c9"],
};
const font = 'ui-monospace, "SF Mono", Menlo, Consolas, monospace';
// One cell of the glow covers this many characters.
const glowColumns = 4;
const glowRows = 2;

const rgb = (color) =>
  [1, 3, 5].map((at) => parseInt(color.slice(at, at + 2), 16));
const blend = (from, to, amount) =>
  from.map((n, i) => Math.round(n + (to[i] - n) * amount));
const css = (color) => `rgb(${color.join(" ")})`;
const sum = (color) => color.reduce((a, b) => a + b);

/** `look` holds the colors `bg`, `fg` and `accent`, each as #rrggbb. */
export function createPainter(
  canvas,
  glow,
  { columns, rows },
  size,
  scale,
  look,
) {
  // Whole pixels keep the copies sharp.
  const width = Math.max(1, Math.round(size.width * scale));
  const height = Math.max(1, Math.round(size.height * scale));
  canvas.width = columns * width;
  canvas.height = rows * height;
  canvas.style.width = canvas.width / scale + "px";
  canvas.style.height = canvas.height / scale + "px";
  const context = canvas.getContext("2d", { alpha: false });

  const bg = rgb(look.bg);
  const accent = rgb(look.accent);
  const fg = rgb(look.fg);
  const dark = sum(bg) < sum(fg);
  // The brightest cells turn toward white, or toward the text on light themes.
  const shiny = (color) => {
    const peak = blend(color, dark ? [255, 255, 255] : fg, dark ? 0.8 : 0.55);
    return (t) =>
      t < 0.62
        ? blend(bg, color, 0.08 + (t / 0.62) * 0.8)
        : blend(color, peak, (t - 0.62) / 0.38);
  };
  const plain = (t) => blend(bg, fg, 0.1 + 0.9 * t);
  const others = touches[dark ? "dark" : "light"].map(rgb);
  // White areas glow in green, like before.
  const hazes = [accent, accent, ...others];
  const colors = [shiny(accent), plain, ...others.map(shiny)].flatMap((ramp) =>
    Array.from({ length: levels }, (_, i) => css(ramp(i / (levels - 1)))),
  );

  const atlas = document.createElement("canvas");
  atlas.width = 95 * width;
  atlas.height = colors.length * height;
  const letters = atlas.getContext("2d", { alpha: false });
  letters.fillStyle = css(bg);
  letters.fillRect(0, 0, atlas.width, atlas.height);
  letters.font = `600 ${width / 0.6}px ${font}`;
  letters.textAlign = "center";
  letters.textBaseline = "middle";
  // Most scenes use few colors, so each is only drawn once it is needed.
  const ready = new Uint8Array(colors.length);
  const drawLetters = (line) => {
    ready[line] = 1;
    letters.fillStyle = colors[line];
    for (let i = 1; i < 95; i++) {
      letters.save();
      letters.beginPath();
      letters.rect(i * width, line * height, width, height);
      letters.clip();
      letters.fillText(
        String.fromCharCode(32 + i),
        (i + 0.5) * width,
        (line + 0.5) * height,
      );
      letters.restore();
    }
  };
  context.fillStyle = css(bg);
  context.fillRect(0, 0, canvas.width, canvas.height);

  glow.width = Math.ceil(columns / glowColumns);
  glow.height = Math.ceil(rows / glowRows);
  glow.style.width = canvas.style.width;
  glow.style.height = canvas.style.height;
  const glowContext = glow.getContext("2d");
  const haze = glowContext.createImageData(glow.width, glow.height);
  // Red, green, blue and how much light there is.
  const sums = new Float32Array(glow.width * glow.height * 4);
  const strength = dark ? 105 : 45;
  glow.style.mixBlendMode = dark ? "screen" : "multiply";

  const shown = new Int32Array(columns * rows);
  return (grid) => {
    sums.fill(0);
    for (let i = 0, row = 0; row < rows; row++) {
      const glowRow = Math.floor(row / glowRows) * glow.width;
      for (let column = 0; column < columns; column++, i++) {
        const light = grid.light[i];
        const at = (glowRow + ((column / glowColumns) | 0)) * 4;
        const haze = hazes[grid.tone[i]];
        const bright = light * light;
        sums[at] += haze[0] * bright;
        sums[at + 1] += haze[1] * bright;
        sums[at + 2] += haze[2] * bright;
        sums[at + 3] += bright;
        const character = characterAt(grid, i) - 32;
        const line = character
          ? grid.tone[i] * levels + Math.round(clamp(light) * (levels - 1))
          : 0;
        const cell = line * 95 + character;
        if (cell === shown[i]) continue;
        shown[i] = cell;
        if (!ready[line]) drawLetters(line);
        context.drawImage(
          atlas,
          character * width,
          line * height,
          width,
          height,
          column * width,
          row * height,
          width,
          height,
        );
      }
    }
    for (let i = 0; i < sums.length; i += 4) {
      const bright = sums[i + 3];
      for (let c = 0; c < 3; c++)
        haze.data[i + c] = bright ? sums[i + c] / bright : 0;
      haze.data[i + 3] = (bright / (glowColumns * glowRows)) * strength;
    }
    glowContext.putImageData(haze, 0, 0);
  };
}
