import { motion } from "./ascii/stage.js";
import { theme } from "./theme.js";

// The magic behind the preview of the skill tree, drawn with characters: the
// crown, the vines between the chapters, fireflies, runes and particles. The
// chapters themselves are in the page, and this script lights them up one after
// the other, as they would open for someone who learns.
// The canvas is a little higher than the window and moves with the page, so only
// what is near the screen is ever drawn.

const cellWidth = 9;
const cellHeight = 14;
// 25 pictures a second are enough for characters.
const frameTime = 38;
// In seconds: between two chapters, along a vine, and with the whole tree lit.
const pause = 0.75;
const travel = 0.7;
const rest = 8;

// From the darkest to the brightest on a dark page, and the other way on a light
// one, so that the last color always stands out the most.
const palettes = {
  dark: {
    lit: ["#2b3a4c", "#17594f", "#0f8f74", "#0ae2a2", "#c8ffee"],
    dim: ["#34415a", "#43516d", "#566686"],
    gold: ["#6f5a2a", "#b08a3a", "#f5c451"],
    head: "#ffffff",
  },
  light: {
    lit: ["#d5e2e0", "#a9d3c6", "#5fb298", "#00835d", "#004a35"],
    dim: ["#c9d2dd", "#b4bfcd", "#97a4b6"],
    gold: ["#ecd9a8", "#cfa94a", "#946400"],
    head: "#0e111a",
  },
};

const map = document.querySelector(".skill-map");
const section = map.closest(".skill-tree");
const canvas = document.getElementById("magic-tree");
const context = canvas.getContext("2d");
const skills = [...map.querySelectorAll(".skill")].map((element) => ({
  element,
  id: element.dataset.id,
  needs: element.dataset.needs.split(" ").filter(Boolean),
}));
const byId = Object.fromEntries(skills.map((skill) => [skill.id, skill]));

let colors = palettes[theme.name];
let width = 0;
let height = 0;
let mapLeft = 0;
let mapTop = 0;
let treeHeight = 0;
let screenTop = 0;
let ratio = 1;
let vines = [];
let crown = [];
let particles = [];
let pulses = [];
let time = 0;
let before = 0;
let visible = false;
let request = 0;
// How many chapters are lit, and when the next one is.
let learned = 0;
let due = 1;

/** The same number for the same place, so that nothing jumps between pictures. */
function chance(a, b = 0) {
  const n = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return n - Math.floor(n);
}
const between = (low, value, high) => Math.max(low, Math.min(high, value));

function put(character, x, y, color) {
  if (y < screenTop - cellHeight || y > screenTop + height) return;
  context.fillStyle = color;
  context.fillText(character, x, y - screenTop);
}

/** Points of a curve, close enough that no character is missing. */
const curve = (...[x1, y1, a, b, c, d, x2, y2]) =>
  Array.from({ length: 81 }, (_, i) => {
    const t = i / 80;
    const u = 1 - t;
    const mix = (p, q, r, s) =>
      u ** 3 * p + 3 * u * u * t * q + 3 * u * t * t * r + t ** 3 * s;
    return [mix(x1, a, c, x2), mix(y1, b, d, y2)];
  });

function pathBetween(from, to) {
  const { x: x1, y: y1 } = from;
  const { x: x2, y: y2 } = to;
  // This long way first goes to the side, past the chapters between.
  if (to.id === "bits")
    return [
      ...curve(x1, y1, x2, y1 + 10, x2, y1 + 30, x2, y1 + 150),
      ...curve(x2, y1 + 150, x2, y1 + 200, x2, y2 - 50, x2, y2),
    ];
  const bend = Math.min((y2 - y1) / 2, 90);
  return curve(x1, y1, x1, y1 + bend, x2, y2 - bend, x2, y2);
}

/** A vine as cells. A character follows its direction, and leaves grow at some. */
function growVine(from, to) {
  const points = pathBetween(from, to);
  const cells = [];
  const used = new Set();
  for (let i = 1; i < points.length; i++) {
    const [x, y] = points[i];
    const dx = x - points[i - 1][0];
    const dy = y - points[i - 1][1];
    const column = Math.round(x / cellWidth);
    const row = Math.round(y / cellHeight);
    const name = `${column},${row}`;
    if (used.has(name)) continue;
    used.add(name);
    const slope = Math.abs(dx) / (Math.abs(dy) + 0.01);
    let character = chance(column, row) < 0.2 ? "!" : "|";
    if (slope > 1.8) character = "~";
    else if (slope > 0.3) character = dx > 0 ? "\\" : "/";
    const order = cells.length;
    cells.push({
      x: column * cellWidth,
      y: row * cellHeight,
      character,
      order,
    });
    if (chance(row, column) >= 0.4) continue;
    const side = chance(column + 9, row) < 0.5 ? -1 : 1;
    cells.push({
      x: (column + side) * cellWidth,
      y: row * cellHeight,
      character: (side < 0 ? ",{(" : "`})")[Math.floor(chance(row) * 3)],
      order: order + 1,
      isLeaf: true,
    });
  }
  return { from, to, cells };
}

// Round shapes that make the crown: their middle and how far they reach.
const clouds = [
  [0, 0.42, 0.52, 0.42],
  [-0.52, 0.62, 0.44, 0.33],
  [0.52, 0.62, 0.44, 0.33],
  [-0.28, 0.32, 0.4, 0.3],
  [0.3, 0.3, 0.4, 0.3],
  [0, 0.75, 0.6, 0.24],
];

/** The crown above the first chapter, on its trunk. */
function growCrown({ x, y }) {
  const cells = [];
  const half = Math.min(map.clientWidth / 2 - 14, 250);
  const high = y - 92;
  const middle = Math.round(x / cellWidth);
  const reach = Math.floor(half / cellWidth);
  for (let row = 0; row * cellHeight < y - 24; row++)
    for (let column = -reach; column <= reach; column++) {
      const u = (column * cellWidth) / half;
      const v = (row * cellHeight) / high;
      const depth = Math.max(
        ...clouds.map(
          ([cx, cy, rx, ry]) => 1 - Math.hypot((u - cx) / rx, (v - cy) / ry),
        ),
      );
      const cell = {
        x: (middle + column) * cellWidth,
        y: row * cellHeight,
        order: row + column,
      };
      if (depth > 0.03 + chance(row, column) * 0.16) {
        // Light comes from above on the left.
        const light =
          depth * 0.9 + (1 - v) * 0.35 - u * 0.2 + chance(column, row) * 0.5;
        const character = ".,:;*oO%&8@"[
          between(0, Math.floor(light * 9) - 1, 10)
        ];
        // It fills with light as more chapters are lit.
        const wakes = chance(row + 3, column + 7);
        cells.push({ ...cell, character, light, wakes });
      } else if (v > 0.8) {
        const spread = 1.6 + Math.max(0, (row * cellHeight - y + 78) / 26);
        if (Math.abs(column) > spread) continue;
        const character = "/|:|\\"[between(-2, column, 2) + 2];
        cells.push({ ...cell, character, isWood: true });
      }
    }
  return cells;
}

function burst({ x, y, radius }) {
  for (let i = 0; i < 70; i++) {
    const isRing = i < 30;
    const angle = (isRing ? i / 30 : Math.random()) * Math.PI * 2;
    const speed = isRing ? 180 : 40 + Math.random() * 210;
    particles.push({
      x: x + Math.cos(angle) * radius,
      y: y + Math.sin(angle) * radius,
      dx: Math.cos(angle) * speed,
      dy: Math.sin(angle) * speed - (isRing ? 0 : 30),
      age: isRing ? 0 : -Math.random() * 0.15,
      life: 0.9 + (isRing ? 0 : Math.random() * 1.2),
      character: "@&%{}*#$"[i % 8],
    });
  }
}

const isDone = (skill) => skills.indexOf(skill) < learned;

function showSkills() {
  for (const skill of skills) {
    const done = isDone(skill);
    const open = !done && skill.needs.every((id) => isDone(byId[id]));
    // Not a class: page.js gives every `.open` the light of a button.
    skill.element.dataset.state = done ? "done" : open ? "open" : "locked";
  }
}

/** Lights the next chapter, or starts again after the last one. */
function learn() {
  if (learned === skills.length) {
    learned = 0;
    due = time + 1.5;
  } else {
    const skill = skills[learned++];
    burst(skill);
    for (const vine of vines)
      if (vine.from === skill) pulses.push({ vine, start: time });
    due = time + (learned === skills.length ? rest : pause);
  }
  showSkills();
}

function drawFireflies() {
  const { lit, gold } = colors;
  const count = Math.round((width * treeHeight) / 16000);
  for (let i = 0; i < count; i++) {
    const risen = chance(i, 1) * treeHeight + time * (5 + chance(i, 2) * 12);
    const y = treeHeight - (risen % treeHeight);
    const x = chance(i, 4) * width - mapLeft + Math.sin(time * 0.4 + i) * 16;
    const glow = Math.sin(time * (0.6 + chance(i, 3)) + i);
    const step = glow > 0.8 ? 2 : glow > 0.2 ? 1 : 0;
    put(".+*"[step], x, y, i % 7 ? lit[step + 1] : gold[step]);
  }
}

function drawCrown() {
  const progress = learned / skills.length;
  for (const { x, y, character, order, light, wakes, isWood } of crown) {
    const wave =
      Math.sin(order * 0.33 - time * 1.3) + Math.sin(x * 0.031 + time * 0.7);
    let step = wave > 1.1 ? 3 : 2;
    if (!isWood)
      step = Math.floor(
        (wakes < 0.22 + progress * 0.7 ? 1.4 : 0.5) +
          light * 1.2 +
          (wave > 1.35 ? 1.4 : wave * 0.25),
      );
    const sway = isWood ? 0 : Math.sin(time * 0.9 + y * 0.03) * 1.6;
    put(character, x + sway, y, colors.lit[between(1, step, 4)]);
  }
}

function drawVines() {
  for (const { from, cells } of vines) {
    const isLit = isDone(from);
    for (const { x, y, character, order, isLeaf } of cells) {
      const wave = Math.sin(order * 0.2 - time * (isLit ? 3 : 1));
      const sway = isLeaf ? Math.sin(time * 1.4 + y) : 0;
      const step = wave > 0.93 ? 2 : wave > 0 ? 1 : 0;
      put(
        character,
        x + sway,
        y,
        isLit ? colors.lit[step + 2] : colors.dim[step],
      );
    }
  }
  // Light runs along a vine from a chapter that was just lit.
  pulses = pulses.filter(({ vine, start }) => {
    const head = ((time - start) / travel) * vine.cells.length;
    for (const { x, y, order } of vine.cells) {
      const behind = head - order;
      if (behind <= 0 || behind >= 14) continue;
      const color = behind < 5 ? colors.head : colors.lit[3];
      put("@O*+:."[Math.floor(behind / 2.4)], x, y, color);
    }
    return head < vine.cells.length + 14;
  });
}

/** Runes turn around the chapters that are lit or open. */
function drawRunes() {
  skills.forEach(({ element, x, y, radius }, index) => {
    const { state } = element.dataset;
    if (state === "locked") return;
    const isOpen = state === "open";
    const count = isOpen ? 14 : 7;
    const turn = time * (isOpen ? 0.5 : -0.15) + index;
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + turn;
      const glow = Math.sin(time * 2 + i * 1.7);
      put(
        "*.+:"[i % 4],
        x + Math.cos(angle) * (radius + 12),
        y + Math.sin(angle) * (radius + 12),
        colors.lit[glow > 0.6 ? 4 : glow > -0.3 ? 3 : 2],
      );
    }
  });
}

function drawParticles(passed) {
  const slower = 1 - 1.7 * passed;
  particles = particles.filter((particle) => {
    particle.age += passed;
    const left = 1 - particle.age / particle.life;
    if (left <= 0) return false;
    if (particle.age < 0) return true;
    particle.x += particle.dx * passed;
    particle.y += particle.dy * passed;
    particle.dx *= slower;
    particle.dy = particle.dy * slower + 26 * passed;
    const { x, y } = particle;
    const character =
      left > 0.75
        ? particle.character
        : left > 0.45
          ? "*"
          : left > 0.2
            ? "+"
            : ".";
    put(character, x, y, colors.lit[left > 0.75 ? 4 : left > 0.35 ? 3 : 2]);
    return true;
  });
}

function draw(passed = 0) {
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  context.clearRect(0, 0, width, height);
  context.font = '700 12px "JetBrains Mono", Consolas, monospace';
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.translate(mapLeft, 0);
  drawFireflies();
  drawCrown();
  drawVines();
  drawRunes();
  drawParticles(passed);
}

/** Moves the canvas to what is on the screen. */
function place() {
  const top = -section.getBoundingClientRect().top;
  const most = mapTop + treeHeight - height;
  const wanted = Math.max(0, Math.min(top - innerHeight * 0.3, most));
  if (Math.abs(wanted - mapTop - screenTop) < innerHeight * 0.2) return false;
  canvas.style.top = `${wanted}px`;
  screenTop = wanted - mapTop;
  return true;
}

function step(now) {
  request = requestAnimationFrame(step);
  const moved = place();
  if (!moved && now - before < frameTime - 2) return;
  const passed = between(0, (now - before) / 1000, 0.1) * motion.speed;
  before = now;
  time += passed;
  if (time >= due) learn();
  draw(passed);
}

function refresh() {
  cancelAnimationFrame(request);
  request = 0;
  if (!width || !visible) return;
  if (motion.allowed) {
    if (document.hidden) return;
    before = performance.now();
    request = requestAnimationFrame(step);
    return;
  }
  // Without motion the whole tree is lit.
  learned = skills.length;
  due = time + rest;
  particles = [];
  pulses = [];
  showSkills();
  place();
  draw();
}

function measure() {
  const outer = section.getBoundingClientRect();
  const inner = map.getBoundingClientRect();
  width = section.clientWidth;
  // The bar of a phone changes the height of its window, so the canvas is as
  // high as it can get.
  height = Math.min(Math.round(innerHeight * 1.6), section.clientHeight);
  mapLeft = inner.left - outer.left;
  mapTop = inner.top - outer.top;
  treeHeight = map.clientHeight;
  ratio = Math.min(devicePixelRatio || 1, 2);
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  for (const skill of skills) {
    const mark = skill.element.firstElementChild.getBoundingClientRect();
    skill.radius = mark.width / 2;
    skill.x = mark.left + skill.radius - inner.left;
    skill.y = mark.top + skill.radius - inner.top;
  }
  vines = skills.flatMap((skill) =>
    skill.needs.map((id) => growVine(byId[id], skill)),
  );
  crown = growCrown(skills[0]);
  particles = [];
  pulses = [];
  screenTop = -Infinity;
  place();
  draw();
  refresh();
}

showSkills();
new ResizeObserver(measure).observe(section);
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  refresh();
}).observe(section);
document.addEventListener("visibilitychange", refresh);
// Without motion nothing else moves the canvas.
addEventListener(
  "scroll",
  () => {
    if (visible && !motion.allowed && place()) draw();
  },
  { passive: true },
);
theme.onChange(() => {
  colors = palettes[theme.name];
  if (width) draw();
});
motion.stages.add({ refresh });
