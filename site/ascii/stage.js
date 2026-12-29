import { createGrid } from "./grid.js";
import { plan } from "./later.js";
import { clamp, noiseAt, randomFrom } from "./math.js";
import { createPainter } from "./painter.js";
import { followPointer, isPlaying, rest } from "./touch.js";
import { theme } from "../theme.js";
import { scenes } from "./scenes.js";

// Plays scenes inside an element. Only the ones on screen move.

const frameTime = 1000 / 30;
const changing = 0.9;
// How many milliseconds of each picture of the browser go into preparing what
// comes later, and what someone waits for.
const background = 3;
const urgent = 10;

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
  let grid, painter, edge, draw, size, scale;
  let turn = 0;
  // The scene that is being prepared, and whether it should show once it is.
  let coming;
  let wanted = false;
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

  const id = (which = turn) => order[which % order.length];
  const scene = (which) => scenes[id(which)] ?? id(which);
  function prepare() {
    painter = createPainter(canvas, glow, grid, size, scale, theme.look);
  }
  function call(which) {
    const { result, advance } = plan(() =>
      scene(which).create(grid, randomFrom(seed + which)),
    );
    coming = { turn: which, draw: result, advance };
  }
  /** Shows the scene that was called, if it is ready before `end`. */
  function open(end) {
    if (!coming.advance(end)) return false;
    if (coming.turn !== turn) time = 0;
    ({ turn, draw } = coming);
    coming = undefined;
    wanted = false;
    longer = 0;
    grid.pointer.taps.length = 0;
    onScene?.(id());
    return true;
  }
  /** Works a little on what comes later. */
  function prepareMore() {
    const end = performance.now() + background;
    // The first moments of a scene move the most.
    if (time < 1.5) return;
    if (order.length > 1) {
      if (!coming) return call(turn + 1);
      if (!coming.advance(end)) return;
    }
    painter.prepare(end);
  }
  function frame() {
    if (!draw) return;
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
    painter.show(grid);
  }
  function step(now) {
    request = requestAnimationFrame(step);
    if (wanted) open(performance.now() + urgent);
    else prepareMore();
    if (now < due - 2) return;
    // After a pause, continue where it was. The first frame can carry a time
    // from just before the stage was ready.
    const passed = clamp((now - last) / 1000, 0, 0.1) * motion.speed;
    last = now;
    if (!draw) return;
    time += passed;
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
    if (!grid || wanted) return;
    if (!coming) call(turn + 1);
    wanted = true;
    // Without motion there is nothing to disturb.
    open(motion.allowed ? performance.now() + urgent : Infinity);
    if (!motion.allowed) frame();
  }
  function refresh() {
    cancelAnimationFrame(request);
    request = 0;
    if (!grid) return;
    if (motion.allowed && visible && !document.hidden) {
      last = performance.now();
      request = requestAnimationFrame(step);
    } else if (visible) {
      if (wanted) open(Infinity);
      frame();
    }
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
    draw = undefined;
    call(wanted ? turn + 1 : turn);
    wanted = true;
    open(motion.allowed ? performance.now() + urgent : Infinity);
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
