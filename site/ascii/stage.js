import { createGrid } from "./grid.js";
import { clamp, noiseAt, randomFrom } from "./math.js";
import { createPainter } from "./painter.js";
import { followPointer, isPlaying, rest } from "./touch.js";
import { theme } from "../theme.js";
import { scenes } from "./scenes.js";

// Plays scenes inside an element. Only the ones on screen move.

const frameTime = 1000 / 30;
const changing = 0.9;

export const motion = {
  allowed: !matchMedia("(prefers-reduced-motion: reduce)").matches,
  // 1 is the normal speed, and 0.5 takes twice as long.
  speed: 1,
  stages: new Set(),
  set(allowed) {
    motion.allowed = allowed;
    for (const stage of motion.stages) stage.refresh();
  },
};

/** How much of a scene shows at each cell, so that text beside it stays clear. */
function edges({ columns, rows }, fade) {
  return Float32Array.from({ length: columns * rows }, (_, i) => {
    const x = ((i % columns) + 0.5) / columns;
    const y = (Math.floor(i / columns) + 0.5) / rows;
    let shown = 1;
    if (fade.includes("left")) shown = Math.min(shown, x / 0.3);
    if (fade.includes("right")) shown = Math.min(shown, (1 - x) / 0.3);
    if (fade.includes("top")) shown = Math.min(shown, y / 0.16);
    if (fade.includes("bottom")) shown = Math.min(shown, (1 - y) / 0.22);
    return clamp(shown);
  });
}

/** The cells that `settle` never dissolves. */
function wholePart({ columns, rows }, edge) {
  const kept = (column, row) => edge[row * columns + column] * 1.25 >= 1;
  const middle = [Math.floor(columns * 0.6), Math.floor(rows / 2)];
  let [left, right] = [middle[0], middle[0]];
  let [top, bottom] = [middle[1], middle[1]];
  while (left > 0 && kept(left - 1, middle[1])) left--;
  while (right < columns - 1 && kept(right + 1, middle[1])) right++;
  while (top > 0 && kept(middle[0], top - 1)) top--;
  while (bottom < rows - 1 && kept(middle[0], bottom + 1)) bottom++;
  return { left, top, columns: right - left + 1, rows: bottom - top + 1 };
}

/** Dissolves the scene toward its edges, and while it changes. */
function settle({ light }, edge, shown) {
  for (let i = 0; i < light.length; i++) {
    if (!light[i]) continue;
    const ahead = clamp(Math.min(shown, edge[i]) * 1.25) - noiseAt(i);
    if (ahead <= 0) light[i] = 0;
    else {
      light[i] *= 0.35 + 0.65 * edge[i];
      // Cells flare up as they come and go.
      if (ahead < 0.12 && shown < 1) light[i] = clamp(light[i] + 0.35);
    }
  }
}

/**
 * `order` lists the scenes to play in a loop, each as its id or itself. `cell`
 * is the width of a character in CSS pixels for a width of the element.
 * `onScene` gets the id of each scene it shows.
 */
export function createStage(element, { order, cell, fade = "", onScene }) {
  const canvas = document.createElement("canvas");
  const glow = document.createElement("canvas");
  canvas.ariaHidden = glow.ariaHidden = "true";
  glow.className = "glow";
  element.append(canvas, glow);
  const seed = (Math.random() * 2 ** 32) >>> 0;
  let grid, paint, edge, draw, size, scale;
  let turn = 0;
  let time = 0;
  // How long a scene stays after its end, because someone plays with it.
  let longer = 0;
  let visible = false;
  let request = 0;
  let last = 0;
  let due = 0;

  followPointer(element, canvas, () => ({
    grid,
    draw: motion.allowed ? draw : undefined,
  }));

  const id = () => order[turn % order.length];
  const scene = () => scenes[id()] ?? id();
  function prepare() {
    paint = createPainter(canvas, glow, grid, size, scale, theme.look);
  }
  function open() {
    longer = 0;
    grid.pointer.taps.length = 0;
    draw = scene().create(grid, randomFrom(seed + turn));
    onScene?.(id());
  }
  function frame() {
    if (!grid) return;
    grid.clear();
    const { still, seconds } = scene();
    draw(motion.allowed ? time : still);
    const left = seconds + longer - time;
    settle(
      grid,
      edge,
      order.length > 1 && motion.allowed
        ? Math.min(time, left) / changing
        : motion.allowed
          ? time / changing
          : 9,
    );
    paint(grid);
  }
  function step(now) {
    request = requestAnimationFrame(step);
    if (now < due - 2) return;
    // After a pause, continue where it was. The first frame can carry a time
    // from just before the stage was ready.
    const passed = clamp((now - last) / 1000, 0, 0.1) * motion.speed;
    time += passed;
    last = now;
    rest(grid.pointer, now);
    if (time >= scene().seconds + longer - changing && order.length > 1) {
      // Nobody loses the picture that they play with.
      if (draw.interactive && isPlaying(grid.pointer, now)) longer += passed;
    }
    if (time >= scene().seconds + longer && order.length > 1) next();
    const start = performance.now();
    frame();
    // Leave time for scrolling on a slow computer.
    due = now + Math.max(frameTime, (performance.now() - start) * 2.5);
  }
  function next() {
    turn++;
    time = 0;
    open();
    if (!motion.allowed) frame();
  }
  function refresh() {
    cancelAnimationFrame(request);
    request = 0;
    if (!grid) return;
    if (motion.allowed && visible && !document.hidden) {
      last = performance.now();
      request = requestAnimationFrame(step);
    } else if (visible) frame();
  }
  new ResizeObserver(([entry]) => {
    const { width, height } = entry.contentRect;
    if (width < 40 || height < 40) return;
    scale = Math.min(devicePixelRatio || 1, 2);
    const across = Math.round(cell(width) * scale) / scale;
    const down = Math.round(across * 1.9 * scale) / scale;
    const columns = Math.ceil(width / across);
    const rows = Math.ceil(height / down);
    // A phone changes the height while its address bar slides away.
    if (grid?.columns === columns && Math.abs(grid.rows - rows) < 4) return;
    grid = createGrid(columns, rows, down / across);
    edge = edges(grid, fade);
    grid.whole = wholePart(grid, edge);
    size = { width: across, height: down };
    prepare();
    open();
    if (!request) refresh();
    else frame();
  }).observe(element);
  new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
      refresh();
    },
    { rootMargin: "80px" },
  ).observe(element);
  document.addEventListener("visibilitychange", refresh);
  theme.onChange(() => {
    if (!grid) return;
    prepare();
    frame();
  });
  const stage = { next, refresh };
  motion.stages.add(stage);
  return stage;
}
