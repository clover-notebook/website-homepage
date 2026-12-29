import { green, plain } from "../grid.js";
import { createForm, createSet, drawLeaf, pose } from "../forms.js";
import { band, clamp, noiseAt, smooth, unfold } from "../math.js";
import {
  createHand,
  createRings,
  createSpin,
  playable,
  shineOn,
} from "../play.js";

const layers = [4, 6, 6, 3];
const names = ["2 leaves", "3 leaves", "4 leaves"];
const every = 3.4;

// Signals run through a neural network that counts the leaves of a clover.
export const network = {
  seconds: every * 3 + 0.8,
  still: 3.4,
  create(grid) {
    const { height, whole } = grid;
    // Its text stays in the part whose edges don't dissolve.
    const middle = whole.left + whole.columns / 2;
    const size = Math.min(whole.columns * 0.4, height * 0.5);
    const set = createSet(grid);
    const ball = createForm(0.45 / size)
      .ellipsoid([0, 0, 0], [0.07, 0.07, 0.07], { shade: 0.9 })
      .done();
    const nodes = layers.map((count, layer) =>
      Array.from({ length: count }, (_, i) => ({
        at: [
          -0.62 + layer * 0.44,
          (i - (count - 1) / 2) * (count === 3 ? 0.42 : 0.31),
          0.3 * Math.sin(i * 2.1 + layer * 1.7),
        ],
        id: layer * 10 + i,
      })),
    );
    const hand = createHand(grid);
    const rings = createRings(grid);
    const turner = createSpin(grid, { faces: true, push: 0 });
    // A tap starts the next run.
    let skipped = 0;
    const draw = (time) => {
      const passed = time + skipped - 0.8;
      const run = Math.floor(Math.max(0, passed) / every);
      const own = passed < 0 ? -1 : passed % every;
      const answer = [2, 1, 2][run % 3];
      const strength = (id) =>
        0.15 + 0.85 * noiseAt(id * 31 + run * 577) ** 1.3;
      const active = ({ id }, layer) => {
        const power =
          layer === 3 ? (id - 30 === answer ? 1 : 0.12) : strength(id);
        return (
          power *
          smooth(0, 0.15, own - 0.25 - layer * 0.62) *
          smooth(every, every - 0.5, own)
        );
      };
      const cx = middle - size * 0.02;
      const cy = height * 0.5;
      set.look({
        x: cx,
        y: cy,
        size,
        pitch: 0.12 * Math.sin(time * 0.5) + turner.pitch,
        yaw: 0.36 * Math.sin(time * 0.42) + turner.yaw,
        time,
      });
      nodes.forEach((layer, l) =>
        layer.forEach((node, i) => {
          const grown = unfold((time - l * 0.12 - i * 0.03) / 0.6);
          const on = active(node, l);
          set.draw(
            ball,
            pose({
              x: node.at[0],
              y: node.at[1],
              z: node.at[2],
              scale: Math.max(0.01, grown) * (1 + 0.3 * on),
            }),
            { glow: 0.62 * on, shine: 0.2 },
          );
        }),
      );
      for (let l = 0; l < 3; l++)
        for (const from of nodes[l])
          for (const to of nodes[l + 1]) {
            const weight = noiseAt(from.id * 97 + to.id);
            if (weight < 0.22) continue;
            const signal = strength(from.id) * weight;
            const head = (own - 0.35 - l * 0.62) / 0.5;
            const shown = smooth(0.3 + l * 0.2, 0.8 + l * 0.2, time);
            const steps = size * 0.5;
            for (let k = 1; k < steps; k++) {
              const t = k / steps;
              if (t > shown) break;
              const pulse =
                head > 0 && head < 1.5 ? band(t - head, 0.1) * signal : 0;
              const trail =
                0.2 *
                signal *
                smooth(t, t + 0.2, head) *
                smooth(every, every - 0.6, own);
              set.dot(
                from.at.map((n, axis) => n + (to.at[axis] - n) * t),
                clamp(0.16 + 0.14 * weight + trail + 1.2 * pulse),
                pulse > 0.3 ? 42 : pulse > 0.12 ? 43 : 46,
                pulse > 0.3 ? plain : green,
                undefined,
                -0.03,
              );
            }
          }
      // What it looks at, on the left, and its answer on the right.
      const { column, row } = set.spot([-1.02, 0, 0]);
      const seen = smooth(0, 0.3, own) * smooth(every, every - 0.3, own);
      drawLeaf(grid, {
        x: column,
        y: row * grid.aspect,
        radius: size * 0.2 * seen,
        turn: 0.8 + time * 0.3,
        hearts: answer + 2,
        light: 1,
      });
      nodes[3].forEach((node, i) => {
        const on = active(node, 3);
        const spot = set.spot([node.at[0] + 0.13, node.at[1], node.at[2]]);
        [...names[i]].forEach((letter, k) => {
          if (time > 1.2 + k * 0.04 && letter !== " ")
            grid.put(
              spot.column + 1 + k,
              spot.row,
              0.35 + 0.65 * on,
              letter.charCodeAt(0),
              on > 0.5 ? green : plain,
            );
        });
      });
      shineOn(grid, hand, rings);
    };
    return playable(grid, draw, (seconds, taps, time) => {
      hand.move(seconds);
      rings.move(seconds, taps);
      turner.move(seconds, taps);
      const own = (time + skipped - 0.8) % every;
      if (taps.length && time > 1.6 && own < every - 0.5)
        skipped += every - 0.5 - own;
    });
  },
};
