import { createCatFood } from "./catFood.js";
import { drawLeaf } from "./forms.js";
import { gold, green, plain, rose, sky, violet } from "./grid.js";
import { band, clamp, noiseAt, smooth, unfold } from "./math.js";
import { createMilk } from "./milk.js";
import { createHand, createSparks, playable } from "./play.js";
import { motion } from "./stage.js";
import { spring } from "./touch.js";

// A glass pot filled with what Clover Notebook costs, and the clover that grows
// from it. A box of cat food and a bottle of milk stand beside it, as an extra.
// Like sponsor.js, it is not one of the animations at the top of the pages,
// because the page around it decides what is in it.

const tones = { gold, green, rose, sky, violet };
// The parts of the pot from its top, 0, to its bottom, 1.
const lip = 0.09;
/** Where the layers end. */
const brim = 0.13;

const modulo = (a, b) => ((a % b) + b) % b;

/** Half of the width of the pot at a height, where 1 is its lip. */
export function widthAt(t) {
  if (t < 0 || t > 1) return 0;
  if (t < lip) return 1;
  return 0.92 - 0.2 * t - 0.06 * smooth(0.93, 1, t);
}

// Where each clover stands, how high and how large it is, and how it leans.
// The first ones are there from the start, the others come with every tap.
const first = 4;
const clovers = [
  { x: 0.02, high: 0.74, size: 1, hearts: 4 },
  { x: -0.44, high: 0.42, size: 0.74, hearts: 3 },
  { x: 0.5, high: 0.46, size: 0.78, hearts: 3 },
  { x: -0.12, high: 0.2, size: 0.55, hearts: 3 },
  { x: 0.24, high: 0.24, size: 0.5, hearts: 3 },
  { x: -0.72, high: 0.2, size: 0.5, hearts: 3 },
  { x: 0.8, high: 0.22, size: 0.52, hearts: 3 },
  { x: -0.4, high: 0.86, size: 0.5, hearts: 3 },
  { x: 0.46, high: 0.88, size: 0.48, hearts: 3 },
];

/**
 * `layers` lie on each other from the bottom, each with its `id`, its `tone`,
 * the `words` that run around it and its `share` of the pot. All shares are 1
 * together. `onTap` gets the id of the layer that someone taps, or "time" for
 * the clover, which lights up like a layer and grows with every tap,
 * or "milk" or "cat". Choosing "milk" lights up both of these.
 */
export function createPlanter(layers, onTap) {
  let chosen;
  let grown = first;
  let milkLeft = 1;
  // The pot is narrower at its bottom, so shares are of what fits in it.
  const slices = 1000;
  const held = [0];
  for (let i = 1; i <= slices; i++)
    held[i] = held[i - 1] + widthAt(1 - (i / slices) * (1 - brim));
  const heightOf = (share) => {
    const i = held.findIndex((part) => part >= share * held[slices] - 1e-9);
    return 1 - (i / slices) * (1 - brim);
  };
  // From the bottom upwards, each with the place where it ends.
  let filled = 0;
  const parts = layers.map((layer) => {
    filled += layer.share;
    return {
      ...layer,
      tone: tones[layer.tone],
      top: heightOf(Math.min(1, filled)),
    };
  });
  /** What is at a height of the pot. */
  const partAt = (t) => parts.find(({ top }) => t >= top) ?? parts.at(-1);

  return {
    choose: (id) => (chosen = id),
    /** How much milk is left, from 0 to 1. */
    setMilk: (left) => (milkLeft = left),
    scene: {
      name: "Planter",
      seconds: 10,
      still: 5,
      create(grid) {
        const { columns, rows, aspect, height: high } = grid;
        const tall = high * 0.44;
        const wide = Math.min(columns * 0.35, tall * 0.9);
        // The pot and the bottle are in the middle together.
        const [cx, top] = [columns / 2 - wide * 0.34, high * 0.5];
        // Where both stand.
        const table = Math.floor((top + tall) / aspect);
        const milk = createMilk(
          grid,
          cx + wide * 1.5,
          table * aspect,
          wide * 0.24,
        );
        // The pot is narrower at its bottom, which leaves room for the box.
        const cat = createCatFood(
          grid,
          cx + wide * 1.01,
          table * aspect,
          wide * 0.2,
        );
        const place = (y) => (y - top) / tall;
        const soil = top + brim * tall;
        const biggest = Math.min(high * 0.15, wide * 0.42);
        const plants = clovers.map((clover, i) => ({
          ...clover,
          radius: clover.size * biggest,
          // When it began to grow. Those that wait for a tap have none yet.
          start: i < first ? 0.3 + i * 0.35 : undefined,
          bend: { at: 0, speed: 0 },
        }));
        const glow = new Map();
        const hand = createHand(grid);
        const sparks = createSparks(grid);

        const drawPlants = (time) => {
          const lit = glow.get("time") ?? 0;
          // The highest ones stand behind the others.
          for (const [i, plant] of [...plants.entries()].sort(
            ([, a], [, b]) => b.high - a.high,
          )) {
            if (i >= grown) continue;
            const { x, high: up, radius, hearts, bend } = plant;
            const age = motion.allowed ? time - (plant.start ??= time) : 9;
            // Scenes begin again from time to time, which must not hide it.
            const open = age < 0 && i >= first ? 1 : unfold(age / 1.1);
            if (open <= 0) continue;
            const rise = smooth(0, 1, age < 0 ? 1 : age / 1.1);
            const sway =
              Math.sin(time * 1.1 + i * 1.9) * radius * 0.1 + bend.at;
            const foot = cx + x * wide * 0.55;
            const px = cx + x * wide * 0.98 + sway;
            const py = soil - (soil - high * 0.1) * up * rise - radius * 0.35;
            const steps = Math.ceil((soil - py) / aspect);
            for (let step = 0; step <= steps; step++) {
              const t = step / Math.max(1, steps);
              grid.put(
                Math.round(foot + (px - foot) * t ** 1.7),
                Math.floor((soil - (soil - py) * t) / aspect),
                0.4 + 0.25 * t + 0.2 * lit,
                124,
                green,
              );
            }
            drawLeaf(grid, {
              x: px,
              y: py,
              radius: radius * Math.max(0.05, open),
              turn: (hearts === 4 ? 0.78 : i * 1.3) + (sway / radius) * 0.25,
              hearts,
              light:
                (hearts === 4 ? 1.05 : 0.88) *
                (1 + 0.3 * lit + 0.12 * Math.sin(time * 0.9 - x * 3)),
              flat: 0.92,
              tone: green,
              gap: 1.3,
            });
          }
        };

        const drawPot = (time) => {
          for (let row = 0; row < rows; row++) {
            const y = (row + 0.5) * aspect;
            const t = place(y);
            const half = widthAt(t) * wide;
            if (!half) continue;
            const reach = Math.ceil(half);
            for (let dx = -reach; dx <= reach; dx++) {
              const column = Math.floor(cx) + dx;
              const across = (column + 0.5 - cx) / half;
              if (Math.abs(across) > 1) continue;
              const depth = Math.sqrt(1 - across * across);
              const edge = half * (1 - Math.abs(across)) < 1.25;
              const shine =
                0.5 * band(across + 0.6, 0.08) +
                0.22 * band(across - 0.7, 0.05);
              const sweep =
                0.3 * band(across + t * 0.7 - ((time * 0.4) % 3.4) + 1.4, 0.13);
              if (edge || t < lip || t > 0.985) {
                const value = (t < lip ? 0.7 : 0.5) + sweep + shine * 0.4;
                grid.put(column, row, clamp(value), 0, plain);
                continue;
              }
              if (t < brim) continue;
              const part = partAt(t);
              const lit = glow.get(part.id) ?? 0;
              const seam = (t - part.top) * tall < aspect;
              // The words run around the pot, on every other line.
              const line = Math.floor(((t - part.top) * tall) / aspect);
              const { words } = part;
              const step = dx + Math.floor(time * 3) + line * 7;
              const code =
                line % 2 ? words.charCodeAt(modulo(step, words.length)) : 0;
              const letter = code > 32;
              const value =
                (letter ? 0.66 : 0.2 + 0.05 * noiseAt(row * columns + column)) *
                  (0.45 + 0.55 * depth) *
                  (1 + 0.45 * lit) +
                (seam ? 0.3 : 0) +
                lit * 0.12 +
                shine * 0.4 +
                sweep;
              grid.put(
                column,
                row,
                clamp(value),
                letter && !seam ? code : 0,
                part.tone,
              );
            }
          }
          // The table that it stands on.
          for (let column = 0; column < columns; column++) {
            const far = Math.abs(column - cx) / columns;
            grid.put(column, table, 0.42 * smooth(0.5, 0.15, far), 45);
            if (
              Math.abs(column - cx) < wide * 0.7 &&
              noiseAt(column + 7) > 0.35
            )
              grid.put(column, table + 1, 0.2, 58, parts[0].tone);
          }
        };

        const draw = (time) => {
          drawPlants(time);
          drawPot(time);
          milk.draw(time, milkLeft, glow.get("milk") ?? 0);
          cat.draw(time, glow.get("cat") ?? 0);
          sparks.draw();
        };
        /** What is at a place: a layer, the clover, the milk, the box or nothing. */
        const idAt = (x, y) => {
          if (milk.holds(x, y)) return "milk";
          if (cat.holds(x, y)) return "cat";
          const t = place(y);
          if (t < brim)
            return Math.abs(x - cx) < wide * 1.3 ? "time" : undefined;
          return Math.abs(x - cx) < widthAt(t) * wide
            ? partAt(t).id
            : undefined;
        };

        return playable(grid, draw, (seconds, taps) => {
          hand.move(seconds);
          sparks.move(seconds);
          milk.move(seconds, milkLeft);
          cat.move(seconds);
          for (const [x, y] of taps) {
            const id = idAt(x, y);
            if (!id) continue;
            if (id === "time") {
              grown = Math.min(clovers.length, grown + 1);
              sparks.burst(x, y);
              for (const { bend, x: at } of plants)
                bend.speed += Math.sign(cx + at * wide - x) * biggest * 3;
            }
            if (id === "milk") milk.push(2.4);
            if (id === "cat") {
              cat.pet();
              sparks.burst(x, y);
            }
            onTap?.(id);
          }
          for (const { bend, x, high: up, radius } of plants) {
            const near = hand.near(cx + x * wide, soil * (1 - up), biggest * 2);
            const push = clamp(grid.pointer.vx, -150, 150) * near;
            bend.speed += push * seconds * 4;
            spring(bend, 0, seconds, 40, 0.25);
            bend.at = clamp(bend.at, -radius, radius);
          }
          const over = hand.on > 0.4 ? idAt(hand.x, hand.y) : undefined;
          const extras = ["milk", "cat"];
          for (const id of [...parts.map(({ id }) => id), "time", ...extras]) {
            const isChosen =
              id === chosen || (id === "cat" && chosen === "milk");
            const goal = isChosen ? 1 : id === over ? 0.6 : 0;
            const now = glow.get(id) ?? 0;
            glow.set(id, now + (goal - now) * Math.min(1, seconds * 8));
          }
        });
      },
    },
  };
}
