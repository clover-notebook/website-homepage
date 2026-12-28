import { leafLight } from "../leaf.js";
import { band, clamp, smooth, unfold } from "../math.js";
import {
  createAir,
  createHand,
  createRings,
  playable,
  shineOn,
} from "../play.js";

const growing = 3.2;

// Clover plants grow from the bottom along both sides, open their leaves, and
// then light runs over them.
function growStem({ columns, height }, side, place, random, others) {
  // Everything is planned for the left side and mirrored for the right one.
  const room = columns * 0.36;
  const small = columns < 100;
  // Outer plants are the tallest, so the middle stays free.
  const length = height * (1.02 - 0.62 * place) * (0.8 + random() * 0.3);
  let x = room * (0.02 + place * 0.84) + (random() - 0.5) * 4;
  let y = height + 1;
  let angle = -Math.PI / 2 + (random() - 0.35) * 0.3;
  const wave = 0.016 + random() * 0.014;
  const phase = random() * 6;
  const points = [];
  for (let i = 0; i < length; i++) {
    // Curves back and forth, and away from the middle and from the edge.
    const push = clamp((x - room * 0.85) / 12) - clamp((3 - x) / 8);
    angle +=
      Math.sin(i * 0.07 + phase) * wave * 1.5 -
      push * 0.07 -
      (angle + Math.PI / 2) * 0.02;
    x += Math.cos(angle);
    y += Math.sin(angle);
    points.push({
      x: side > 0 ? x : columns - 1 - x,
      y,
      angle: side > 0 ? angle : Math.PI - angle,
    });
  }
  const leaves = [];
  // Leaves that cover each other would become an unreadable thicket.
  const free = (x, y, radius) =>
    [...others, ...leaves].every(
      (leaf) =>
        Math.hypot(leaf.x - x, leaf.y - y) > (leaf.radius + radius) * 0.86,
    );
  let hand = random() < 0.5 ? 1 : -1;
  const largest = small ? 9 : 17;
  for (let i = 8; i < points.length - largest * 0.7; i += 2) {
    const from = points[i];
    const at = i / points.length;
    const radius = largest * (0.6 + random() * 0.4) * (1 - at * 0.3);
    const lean = from.angle + hand * (0.7 + random() * 0.5);
    const reach = radius * (0.95 + random() * 0.5);
    const x = from.x + Math.cos(lean) * reach;
    const y = from.y + Math.sin(lean) * reach;
    if (!free(x, y, radius)) continue;
    leaves.push({
      from,
      at,
      x,
      y,
      radius,
      turn: random() * 6,
      // Lucky ones are more common here than outside.
      hearts: random() < 0.4 ? 4 : 3,
      phase: random() * 6,
      shade: 0.75 + random() * 0.4,
    });
    hand = -hand;
  }
  const tip = points.at(-1);
  const crown = [0.8, 0.55, 0.35]
    .map((part) => part * largest)
    .find((radius) => free(tip.x, tip.y, radius));
  if (crown)
    leaves.push({
      from: tip,
      at: 1,
      x: tip.x,
      y: tip.y,
      radius: crown,
      turn: random() * 6,
      hearts: 4,
      phase: random() * 6,
      shade: 1.1,
    });
  return {
    points,
    leaves,
    start: random() * 0.7,
    time: growing * (0.75 + random() * 0.25),
  };
}

const code = (character) => character.charCodeAt(0);
const strokes = ["-", "\\", "|", "/"].map(code);
/** The line character that fits a direction. */
const strokeFor = (angle) =>
  strokes[((Math.round(angle / (Math.PI / 4)) % 4) + 4) % 4];

export const vines = {
  seconds: 12,
  still: 7,
  create(grid, random) {
    const each = Math.max(2, Math.min(5, Math.round(grid.columns / 50)));
    const placed = [];
    const stems = [1, -1].flatMap((side) =>
      Array.from({ length: each }, (_, i) => {
        const stem = growStem(
          grid,
          side,
          (i + random() * 0.6) / each,
          random,
          placed,
        );
        placed.push(...stem.leaves);
        return stem;
      }),
    );
    const { columns, rows, aspect, height } = grid;
    const blades = Array.from({ length: columns }, () => 1 + random() * 5);
    const sweep = columns + height;

    const hand = createHand(grid);
    const air = createAir(grid, { stiff: 24, damped: 0.25, most: 14 });
    const rings = createRings(grid);
    // How far wind moves something at this height.
    const wind = (x, y, time, phase = 0) =>
      (Math.sin(time * 1.1 + y * 0.05 + phase * 0.15) * 1.3 + air.at(x, y)[0]) *
      clamp(1 - y / height);

    function drawLeaf(leaf, open, time) {
      const radius = leaf.radius * open;
      if (radius < 0.6) return;
      const sway = wind(leaf.x, leaf.y, time, leaf.phase);
      const x = leaf.x + sway;
      const y = leaf.y + Math.sin(time * 0.9 + leaf.phase) * 0.4;
      const turn =
        leaf.turn + (1 - open) * 1.6 + Math.sin(time * 0.8 + leaf.phase) * 0.07;
      const cos = Math.cos(turn) / radius;
      const sin = Math.sin(turn) / radius;
      const top = Math.max(0, Math.floor((y - radius) / aspect) - 1);
      const bottom = Math.min(rows - 1, Math.ceil((y + radius) / aspect) + 1);
      const left = Math.max(0, Math.floor(x - radius) - 2);
      const right = Math.min(columns - 1, Math.ceil(x + radius) + 2);
      for (let row = top; row <= bottom; row++) {
        const dy = (row + 0.5) * aspect - y;
        for (let column = left; column <= right; column++) {
          const dx = column + 0.5 - x;
          const light = leafLight(
            dx * cos + dy * sin,
            dy * cos - dx * sin,
            leaf.hearts,
            1.6 / radius,
          );
          if (light !== undefined)
            grid.put(column, row, Math.max(0, light) * leaf.shade);
        }
      }
    }

    const draw = (time) => {
      const ground = smooth(0, 1.2, time);
      for (let column = 0; column < columns; column++) {
        // Grass is low in the middle, where the text is.
        const edge = Math.abs(column / columns - 0.5) * 2;
        const tall = blades[column] * ground * (0.25 + edge * edge);
        for (let up = 0; up < tall; up++)
          grid.put(
            column,
            rows - 1 - up,
            0.2 + 0.16 * (1 - up / tall),
            strokeFor(-Math.PI / 2 + Math.sin(time + column * 0.3) * 0.5),
          );
      }
      for (const { points, leaves, start, time: takes } of stems) {
        const grown = 1 - (1 - clamp((time - start) / takes)) ** 1.7;
        const last = Math.floor(grown * points.length);
        for (let i = 0; i < last; i++) {
          const { x, y, angle } = points[i];
          const fresh = band(last - i, 7) * (1 - smooth(0.96, 1, grown));
          grid.put(
            Math.round(x + wind(x, y, time)),
            Math.floor(y / aspect),
            0.5 + 0.5 * fresh,
            strokeFor(angle),
          );
        }
        for (const leaf of leaves) {
          // The stem reaches the leaf first. Then the leaf opens.
          const since =
            (grown - leaf.at) * takes + Math.max(0, time - start - takes);
          if (since <= 0) continue;
          const open = unfold(since / 0.9);
          const reach = clamp(since / 0.4);
          const steps = Math.hypot(leaf.x - leaf.from.x, leaf.y - leaf.from.y);
          const angle = Math.atan2(leaf.y - leaf.from.y, leaf.x - leaf.from.x);
          for (let i = 1; i < steps * reach; i++) {
            const x = leaf.from.x + Math.cos(angle) * i;
            const y = leaf.from.y + Math.sin(angle) * i;
            grid.put(
              Math.round(x + wind(x, y, time)),
              Math.floor(y / aspect),
              0.44,
              strokeFor(angle),
            );
          }
          drawLeaf(leaf, open, time);
        }
      }
      shineOn(grid, hand, rings, { strong: 0.3 });
      // Light crosses the grown plants from the lower left.
      if (time < growing) return;
      const travel = ((time - growing) * 0.42) % 1.35;
      for (let row = 0; row < rows; row++)
        for (let column = 0; column < columns; column++) {
          const along = (column + (height - row * aspect)) / sweep;
          const light = band(along - travel + 0.12, 0.055);
          if (light > 0.02) grid.shine(row * columns + column, light * 0.45);
        }
    };
    return playable(grid, draw, (seconds, taps) => {
      hand.move(seconds);
      air.move(seconds, taps);
      rings.move(seconds, taps);
    });
  },
};
