import { characterAt } from "./grid.js";

import { clamp } from "./math.js";

// Shows a grid on a canvas. Every character is drawn once in every color it
// can have, and then only copied. A frame copies only the cells that changed.
// Drawing all characters at once would stop the page for a moment, so a frame
// draws the few that it lacks, and `prepare` the others while there is time.
// A tiny second canvas, stretched over the first, makes bright areas glow.

const levels = 14;
// Those from the space to the tilde.
const characters = 95;
// Gold, rose, sky, violet and cream, in the order of grid.js.
const touches = {
  dark: ["#ffc64a", "#ff7f9f", "#5bb8ff", "#b18cff", "#f1f4f8"],
  light: ["#9a6200", "#c02a56", "#1267b8", "#6d45c9", "#b9c3d0"],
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

/**
 * `look` holds the colors `bg`, `fg` and `accent`, each as #rrggbb.
 * `show(grid)` shows a grid. `prepare(end)` draws characters ahead until the
 * clock shows `end`.
 */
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

  // Each tone has a canvas for its characters, one line for each brightness.
  // Most scenes use few tones, and browsers copy a whole canvas when it changes
  // between two frames that use it.
  const atlases = [];
  const createAtlas = () => {
    const atlas = document.createElement("canvas");
    atlas.width = characters * width;
    atlas.height = levels * height;
    const letters = atlas.getContext("2d", { alpha: false });
    letters.fillStyle = css(bg);
    letters.fillRect(0, 0, atlas.width, atlas.height);
    letters.font = `600 ${width / 0.6}px ${font}`;
    letters.textAlign = "center";
    letters.textBaseline = "middle";
    return { atlas, letters };
  };
  const perTone = characters * levels;
  const ready = new Uint8Array(colors.length * characters);
  /** `code` counts through all characters of all colors. */
  const drawLetter = (code) => {
    ready[code] = 1;
    const { letters } = (atlases[(code / perTone) | 0] ??= createAtlas());
    const character = code % characters;
    if (!character) return;
    const line = (code / characters) | 0;
    const [x, y] = [character * width, (line % levels) * height];
    letters.fillStyle = colors[line];
    letters.save();
    letters.beginPath();
    letters.rect(x, y, width, height);
    letters.clip();
    letters.fillText(
      String.fromCharCode(32 + character),
      x + width / 2,
      y + height / 2,
    );
    letters.restore();
  };
  let prepared = 0;
  const prepare = (end) => {
    while (prepared < ready.length && performance.now() < end) {
      if (!ready[prepared]) drawLetter(prepared);
      prepared++;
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
  const changed = new Int32Array(columns * rows);
  const show = (grid) => {
    let changes = 0;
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
        const code = line * characters + character;
        if (code === shown[i]) continue;
        shown[i] = code;
        changed[changes++] = i;
        if (!ready[code]) drawLetter(code);
      }
    }
    // Only now, because switching between drawing and copying is slow.
    for (let k = 0; k < changes; k++) {
      const i = changed[k];
      const code = shown[i];
      const line = (code / characters) | 0;
      context.drawImage(
        atlases[(code / perTone) | 0].atlas,
        (code % characters) * width,
        (line % levels) * height,
        width,
        height,
        (i % columns) * width,
        ((i / columns) | 0) * height,
        width,
        height,
      );
    }
    for (let i = 0; i < sums.length; i += 4) {
      const bright = sums[i + 3];
      for (let c = 0; c < 3; c++)
        haze.data[i + c] = bright ? sums[i + c] / bright : 0;
      haze.data[i + 3] = (bright / (glowColumns * glowRows)) * strength;
    }
    glowContext.putImageData(haze, 0, 0);
  };
  return { show, prepare };
}
