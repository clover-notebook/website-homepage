import { green, plain } from "../grid.js";
import { drawGlow, drawLeaf } from "../forms.js";
import { band, clamp, noiseAt, smooth, unfold } from "../math.js";
import {
  createAir,
  createHand,
  createRings,
  playable,
  shineOn,
} from "../play.js";

const inserted = [50, 25, 75, 12, 37, 62, 87, 6, 18, 31, 43, 56, 68, 81, 93];
const wanted = [43, 81, 18];
const plants = 0.38;
const seeks = 2.1;

/** Builds the tree as a program would, one number after another. */
function build() {
  const nodes = [];
  for (const value of inserted) {
    let [parent, depth, x, step] = [undefined, 0, 0.5, 0.25];
    let next = nodes[0];
    while (next) {
      parent = next;
      const side = value < next.value ? "left" : "right";
      x += side === "left" ? -step : step;
      step /= 2;
      depth++;
      next = parent[side];
      if (!next) parent[side] = nodes.length;
      else next = nodes[next];
    }
    nodes.push({ value, depth, x, parent });
  }
  return nodes;
}

// A binary search tree grows from the root down, then finds its numbers.
export const search = {
  seconds: 1.2 + inserted.length * plants + wanted.length * seeks,
  still: 8.7,
  create(grid) {
    const { rows, aspect, whole } = grid;
    // Its text stays in the part whose edges don't dissolve.
    const middle = whole.left + whole.columns / 2;
    const top = whole.top * aspect;
    const height = whole.rows * aspect;
    const nodes = build();
    const wide = Math.min(whole.columns * 0.94, height * 1.9);
    const tall = Math.min(height * 0.57, wide * 0.7);
    const hand = createHand(grid);
    const air = createAir(grid, { stiff: 40, damped: 0.25, most: 9 });
    const rings = createRings(grid);
    const place = ({ x, depth }) => {
      const home = [
        middle + (x - 0.5) * wide,
        top + height * 0.13 + (depth / 3) * tall,
      ];
      const moved = air.at(...home);
      return home.map((n, axis) => n + moved[axis]);
    };
    const born = (i) => 0.4 + i * plants;
    const ready = 0.9 + inserted.length * plants;
    // The number that someone tapped, and when. The tree looks for it.
    let chosen;
    const draw = (time) => {
      const round = Math.floor((time - ready) / seeks);
      const begun = ready + round * seeks;
      const asked = chosen && time - chosen.from < seeks;
      const own = time - (asked ? chosen.from : begun);
      let goal;
      if (asked) goal = chosen.node;
      // The next search waits until the one that was asked for is over.
      else if (time > ready && !(chosen?.from + seeks > begun))
        goal = nodes.find(({ value }) => value === wanted[round % 3]);
      const path = [];
      for (let node = goal; node; node = node.parent) path.unshift(node);
      const wind = Math.sin(time * 1.1);
      // Branches first, and the boxes on top of them.
      nodes.forEach((node, i) => {
        const grown = smooth(born(i) - 0.25, born(i) + 0.05, time);
        if (!node.parent || !grown) return;
        const [x0, y0] = place(node.parent);
        const [x1, y1] = place(node);
        const step = path.indexOf(node);
        const steps = Math.ceil(
          Math.max(Math.abs(x1 - x0), (y1 - y0) / aspect) * 1.4,
        );
        for (let k = 0; k <= steps * grown; k++) {
          const t = k / steps;
          const bend = t * t * (3 - 2 * t);
          const lit =
            step > 0
              ? smooth(t - 0.2, t, (own - step * 0.38 + 0.2) / 0.3) *
                smooth(seeks, seeks - 0.3, own)
              : 0;
          const spark = band(t - ((time * 0.7 + node.x * 3) % 1.6), 0.07) * 0.4;
          const slope =
            Math.abs(bend - 0.5) < 0.42 && x1 !== x0
              ? x1 < x0
                ? 47
                : 92
              : 124;
          grid.put(
            Math.round(x0 + (x1 - x0) * bend),
            Math.floor((y0 + (y1 - y0) * t) / aspect),
            clamp(0.3 + spark + 0.7 * lit),
            slope,
          );
        }
      });
      nodes.forEach((node, i) => {
        const age = time - born(i);
        if (age < 0) return;
        const [x, y] = place(node);
        const step = path.indexOf(node);
        const visited =
          step >= 0
            ? smooth(step * 0.38, step * 0.38 + 0.12, own) *
              smooth(seeks, seeks - 0.3, own)
            : 0;
        const found = node === goal ? visited : 0;
        const label = String(node.value).padStart(2, "0");
        const [column, row] = [Math.round(x), Math.floor(y / aspect)];
        const half = node.depth < 3 && wide > 60 ? 3 : 2;
        const pop = 0.6 * smooth(0.7, 0, age);
        for (let dy = -1; dy <= 1; dy++)
          for (let dx = -half; dx <= half; dx++) {
            const edge = Math.abs(dx) === half || dy;
            const corner = Math.abs(dx) === half && dy;
            grid.put(
              column + dx,
              row + dy,
              edge ? clamp(0.5 + pop + 0.5 * visited) : 0,
              corner ? 43 : dy ? 45 : 124,
              found > 0.5 ? plain : green,
            );
          }
        for (let k = 0; k < 2; k++)
          grid.put(
            column - 1 + k + (half > 2 ? 0 : 0),
            row,
            clamp(0.8 + pop + visited),
            label.charCodeAt(k),
            visited > 0.5 && !found ? green : plain,
          );
        // Leaves of the tree carry real ones.
        if (node.depth === 3) {
          const open = unfold((time - born(i) - 0.5) / 0.8);
          const hang = tall * 0.2 * smooth(born(i) + 0.2, born(i) + 0.7, time);
          for (let d = 2 * aspect; d < hang; d += aspect)
            grid.put(column, Math.floor((y + d) / aspect), 0.35, 124);
          drawLeaf(grid, {
            x: x + 0.5 + wind * 0.6,
            y: y + hang + wide * 0.03,
            radius: wide * (0.047 + 0.02 * found) * open,
            turn: Math.PI / 2 + i + wind * 0.08 + found * own * 1.5,
            hearts: found ? 4 : 3,
            light: 0.7 + 0.45 * found,
            gap: 1,
          });
        }
        if (found > 0.5)
          for (let k = 0; k < 10; k++) {
            const out = (own - step * 0.38) * 9 + 3;
            const angle = k * 0.628 + noiseAt(k) * 0.3;
            const fade = clamp(1 - (out - 3) / 10);
            if (fade > 0.1)
              drawGlow(
                grid,
                Math.round(x + Math.cos(angle) * out * 1.3),
                Math.min(
                  rows - 1,
                  Math.max(0, Math.floor((y + Math.sin(angle) * out) / aspect)),
                ),
                fade * 0.8,
                plain,
              );
          }
      });
      shineOn(grid, hand, rings, { strong: 0.3 });
    };
    return playable(grid, draw, (seconds, taps, time) => {
      hand.move(seconds);
      air.move(seconds, taps);
      rings.move(seconds, taps);
      for (const [x, y] of taps) {
        if (time < ready) continue;
        const far = (node) => {
          const [nx, ny] = place(node);
          return Math.hypot(nx - x, ny - y);
        };
        const nearest = nodes.reduce((a, b) => (far(b) < far(a) ? b : a));
        if (far(nearest) < wide * 0.09) chosen = { node: nearest, from: time };
      }
    });
  },
};
