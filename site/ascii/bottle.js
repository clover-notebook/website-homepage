import { cream, gold, green, plain, rose, sky, violet } from "./grid.js";
import { band, clamp, noiseAt, smooth } from "./math.js";
import { createHand, createSparks, createSpin, playable } from "./play.js";
import { motion } from "./stage.js";
import { spring } from "./touch.js";

// A milk bottle filled with what Clover Notebook costs. Like sponsor.js, it is
// not one of the animations at the top of the pages, because the page around it
// decides what is in it.

const tones = { gold, green, rose, sky, violet };
// The parts of the bottle from its top, 0, to its bottom, 1.
const lip = 0.05;
const neck = 0.2;
const shoulder = 0.42;
/** Where the milk ends when the bottle is full. */
const brim = 0.13;

const modulo = (a, b) => ((a % b) + b) % b;

/** Half of the width of the bottle at a height, where 1 is its body. */
export function widthAt(t) {
  if (t < 0 || t > 1) return 0;
  if (t < lip) return 0.56;
  if (t < neck) return 0.47;
  if (t < shoulder) return 0.47 + 0.53 * smooth(neck, shoulder, t);
  return t > 0.95 ? 1 - 0.12 * smooth(0.95, 1, t) : 1;
}

/**
 * `layers` lie on each other from the bottom, each with its `id`, its `tone`,
 * the `words` that run around it and its `share` of the bottle. The milk takes
 * the rest. `onTap` gets the id of the layer that someone taps, or "milk".
 * The glass itself is "time", and lights up like a layer.
 */
export function createBottle(layers, onTap) {
  let chosen;
  let milk = 1;
  let pours = 0;
  // A real bottle holds less in its neck, so shares are of what fits in it.
  const slices = 1000;
  const volume = [0];
  for (let i = 1; i <= slices; i++)
    volume[i] = volume[i - 1] + widthAt(1 - (i / slices) * (1 - brim)) ** 2;
  const heightOf = (share) => {
    const i = volume.findIndex((held) => held >= share * volume[slices]);
    return 1 - (i / slices) * (1 - brim);
  };
  // From the bottom upwards, each with the places where it starts and ends.
  let ground = 1;
  let filled = 0;
  const parts = layers.map((layer) => {
    const bottom = ground;
    filled += layer.share;
    ground = heightOf(filled);
    return { ...layer, tone: tones[layer.tone], bottom, top: ground };
  });
  const floor = ground;
  /** What is at a height of the bottle. */
  const idAt = (t) =>
    t < floor ? "milk" : parts.find(({ top }) => t >= top)?.id;

  return {
    choose: (id) => (chosen = id),
    get milk() {
      return milk;
    },
    /** How much milk is left, from 0 to 1. More than before is poured in. */
    setMilk(next) {
      if (next > milk) pours++;
      milk = clamp(next);
    },
    scene: {
      name: "Bottle",
      seconds: 10,
      still: 4,
      create(grid) {
        const { columns, rows, aspect, height: high } = grid;
        const tall = Math.min(high * 0.86, columns * 1.25);
        const wide = tall * 0.255;
        const [cx, top] = [columns / 2, (high - tall) * 0.58];
        const place = (y) => (y - top) / tall;
        const level = { at: motion.allowed ? 0 : milk, speed: 0 };
        // How the milk leans after a push.
        const lean = { at: 0, speed: 0 };
        const glow = new Map();
        const hand = createHand(grid);
        const spin = createSpin(grid, { push: 3 });
        const sparks = createSparks(grid, { fall: 60, life: 0.9 });
        let poured = pours;
        let pouring = motion.allowed ? 1.6 : 0;

        const draw = (time) => {
          if (!motion.allowed) level.at = milk;
          const surface = floor - (floor - brim) * level.at;
          const under = hand.on > 0.4 && inside(hand.x, hand.y);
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
              const i = row * columns + column;
              const edge = half * (1 - Math.abs(across)) < 1.25;
              // The front of every layer hangs a little lower than its sides.
              const wave =
                0.006 * Math.sin(across * 4 + time * 1.7) +
                lean.at * across * 0.1;
              const at = t - 0.022 * (depth - 0.5) * (half / wide);
              const shine =
                0.5 * band(across + 0.52, 0.1) +
                0.22 * band(across - 0.66, 0.06);
              const sweep =
                0.3 * band(across + t * 0.7 - ((time * 0.4) % 3.4) + 1.4, 0.13);
              if (edge || t < lip || t > 0.985) {
                const rim = t < lip ? 0.75 : 0.5;
                const lit = glow.get("time") ?? 0;
                grid.put(
                  column,
                  row,
                  clamp(rim + sweep + shine * 0.4 + 0.4 * lit),
                  0,
                  lit > 0.3 ? green : plain,
                );
                continue;
              }
              if (at < surface + wave) {
                // Empty glass only shows its reflections.
                const value = shine * 0.6 + sweep * 0.7;
                if (value > 0.08) grid.put(column, row, value, 0, plain);
                continue;
              }
              if (at < floor) {
                const top = band((at - surface - wave) * tall, 1.6);
                const value = 0.52 + 0.24 * depth + 0.3 * top + shine + sweep;
                const lit = (glow.get("milk") ?? 0) * 0.16;
                grid.put(column, row, clamp(value + lit), 0, cream);
                continue;
              }
              const part =
                parts.find(({ top }) => at >= top) ?? parts[parts.length - 1];
              const lit = glow.get(part.id) ?? 0;
              const seam = (at - part.top) * tall < aspect;
              // The words run around the bottle, on every other line.
              const line = Math.floor(((at - part.top) * tall) / aspect);
              const { words } = part;
              const turned = Math.floor(time * 3 + spin.yaw * wide * 0.5);
              const step = dx + turned + line * 7;
              const code =
                line % 2 ? words.charCodeAt(modulo(step, words.length)) : 0;
              const letter = code > 32;
              const value =
                (letter ? 0.62 : 0.2 + 0.05 * noiseAt(i)) *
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
          if (pouring > 0) {
            // A stream from above until the bottle is full again.
            const end = top + surface * tall;
            for (let row = 0; row * aspect < end; row++)
              for (let dx = -2; dx <= 1; dx++)
                grid.put(
                  Math.floor(cx) + dx,
                  row,
                  0.65 +
                    0.3 * noiseAt(row * 5 + dx - Math.floor(time * 24) * 5),
                  0,
                  cream,
                );
          }
          sparks.draw();
          // The table that it stands on.
          const table = Math.floor((top + tall) / aspect);
          for (let column = 0; column < columns; column++) {
            const far = Math.abs(column - cx) / columns;
            grid.put(column, table, 0.42 * smooth(0.5, 0.15, far), 45);
            const mirrored = Math.abs(column - cx) < wide * 0.9;
            if (mirrored && noiseAt(column + 7) > 0.35)
              grid.put(column, table + 1, 0.2, 58, parts[0].tone);
          }
          draw.over = under ? idAt(place(hand.y)) : undefined;
        };
        const inside = (x, y) =>
          Math.abs(x - cx) < Math.max(widthAt(place(y)) * wide, 0);

        return playable(grid, draw, (seconds, taps, time) => {
          hand.move(seconds);
          spin.move(seconds, []);
          sparks.move(seconds);
          for (const [x, y] of taps) {
            lean.speed += (x < cx ? 1 : -1) * 2.4;
            if (inside(x, y)) onTap?.(idAt(place(y)));
          }
          if (grid.pointer.over)
            lean.speed += clamp(grid.pointer.vx / wide, -9, 9) * seconds * 0.5;
          spring(lean, 0, seconds, 60, 0.12);
          lean.at = clamp(lean.at, -0.5, 0.5);
          if (poured !== pours) {
            poured = pours;
            pouring = 1.6;
          }
          pouring = Math.max(0, pouring - seconds);
          if (pouring > 0.2 && Math.floor(time * 14) % 2)
            sparks.burst(cx, top + (floor - (floor - brim) * level.at) * tall, {
              many: 2,
              speed: 14,
            });
          spring(level, milk, seconds, 7, 1);
          level.at = clamp(level.at);
          for (const id of [...parts.map(({ id }) => id), "milk", "time"]) {
            const goal = id === chosen ? 1 : id === draw.over ? 0.6 : 0;
            const now = glow.get(id) ?? 0;
            glow.set(id, now + (goal - now) * Math.min(1, seconds * 8));
          }
        });
      },
    },
  };
}
