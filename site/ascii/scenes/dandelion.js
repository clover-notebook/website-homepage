import { plain } from "../grid.js";
import { clamp, smooth } from "../math.js";
import { createHand, playable } from "../play.js";

const seeds = 64;
const golden = Math.PI * (3 - Math.sqrt(5));
// The directions of the hairs of a seed, and the character that draws each.
const hairs = [
  [1, 0, 45],
  [-1, 0, 45],
  [0.5, 0.87, 92],
  [-0.5, -0.87, 92],
  [0.5, -0.87, 47],
  [-0.5, 0.87, 47],
  [0, -1, 124],
];

// The wind takes the seeds of a dandelion, one after another.
export const dandelion = {
  seconds: 13,
  still: 6.5,
  create(grid, random) {
    const { columns, aspect, height } = grid;
    const size = Math.min(columns * 0.27, height * 0.31);
    const all = Array.from({ length: seeds }, (_, i) => {
      const y = 1 - (2 * (i + 0.5)) / seeds;
      const r = Math.sqrt(1 - y * y);
      const [x, z] = [Math.cos(i * golden) * r, Math.sin(i * golden) * r];
      // The side the wind comes from loses its seeds first.
      const leaves = 3 + (1 - x) * 1.6 + random() * 5.5;
      return { x, y, z, leaves, rises: random(), phase: random() * 6 };
    });
    const line = (x1, y1, x2, y2, value, tone, character = 46) => {
      const steps = Math.ceil(Math.hypot(x2 - x1, y2 - y1) * 1.2);
      for (let i = 0; i <= steps; i++)
        grid.put(
          Math.round(x1 + ((x2 - x1) * i) / steps),
          Math.floor((y1 + ((y2 - y1) * i) / steps) / aspect),
          value,
          character,
          tone,
        );
    };
    const hand = createHand(grid);
    // Where the hand has blown each seed, and when a new head has grown.
    for (const seed of all) Object.assign(seed, { px: 0, py: 0, vx: 0, vy: 0 });
    let born = 0;
    const draw = (time) => {
      const gust = Math.sin(time * 0.8) * 0.5 + Math.sin(time * 1.7) * 0.2;
      const cx = columns * 0.44 + gust * size * 0.09;
      const cy = height * 0.4;
      const grown = smooth(0, 1.6, time);
      for (let y = height; y > cy; y -= 0.8) {
        const down = (y - cy) / (height - cy);
        const x = cx - gust * size * 0.09 * down + size * 0.14 * down * down;
        for (const side of [-0.6, 0.6])
          grid.put(
            Math.round(x + side),
            Math.floor(y / aspect),
            (0.36 + side * 0.16) * grown,
          );
      }
      const spin = time * 0.12;
      const [c, s] = [Math.cos(spin), Math.sin(spin)];
      const drawn = all
        .map((seed) => ({
          ...seed,
          seed,
          z: seed.z * c - seed.x * s,
          x: seed.x * c + seed.z * s,
        }))
        .sort((a, b) => a.z - b.z);
      for (const { x, y, z, leaves, rises, phase, px, py, seed } of drawn) {
        const grown = smooth(born, born + 1.6, time);
        const away = Math.max(0, time - leaves);
        const near = 0.55 + 0.45 * z;
        // A seed that lets go speeds up and rises on the wind.
        const drift = away * away * 0.16 + away * 0.12;
        const float = Math.sin(away * 1.8 + phase) * Math.min(1, away) * 0.09;
        const tipX = cx + (x * grown + drift) * size + px;
        const tipY =
          cy + (y * grown - away * (0.06 + 0.2 * rises) + float) * size + py;
        seed.at = [tipX, tipY];
        const lean = away ? Math.min(1, away) : 0;
        const rootX =
          cx + (x * 0.1 + (x * 0.55 - 0.2) * lean + drift) * size + px;
        const rootY =
          tipY +
          (cy + y * 0.1 * size - (cy + y * grown * size)) * (1 - lean) +
          0.42 * size * lean;
        line(
          rootX + (tipX - rootX) * (lean ? 0 : 0.35),
          rootY + (tipY - rootY) * (lean ? 0 : 0.35),
          tipX,
          tipY,
          0.08 + 0.3 * near ** 2,
          plain,
        );
        if (lean)
          grid.put(Math.round(rootX), Math.floor(rootY / aspect), 0.8, 111);
        const tuft = size * 0.15 * grown;
        for (const [dx, dy, character] of hairs)
          line(
            tipX,
            tipY,
            tipX + dx * tuft,
            tipY + dy * tuft,
            clamp(near < 0.62 ? 0.12 : near ** 2) * grown,
            plain,
            character,
          );
        grid.put(
          Math.round(tipX),
          Math.floor(tipY / aspect),
          clamp(0.2 + 0.8 * near) * grown,
          42,
        );
      }
      // The small heart that holds the seeds.
      const heart = size * 0.12;
      for (let y = -heart; y <= heart; y += aspect / 2)
        for (let x = -heart; x <= heart; x++)
          if (Math.hypot(x, y) <= heart)
            grid.put(
              Math.round(cx + x),
              Math.floor((cy + y) / aspect),
              clamp(0.6 - (x + y) / heart / 4) * grown,
            );
    };
    return playable(grid, draw, (seconds, taps, time) => {
      hand.move(seconds);
      const { pointer } = grid;
      const quick = pointer.over && Math.hypot(pointer.vx, pointer.vy) > size;
      for (const seed of all) {
        const { at = [-99, -99] } = seed;
        const near = quick ? hand.near(...at, size * 0.35) : 0;
        let [vx, vy] = [pointer.vx * near * 0.4, pointer.vy * near * 0.4];
        for (const [x, y] of taps) {
          const [dx, dy] = [at[0] - x, at[1] - y];
          const far = Math.hypot(dx, dy) || 1;
          const force = Math.exp(-((far / size / 0.8) ** 2)) * size * 1.3;
          vx += (dx / far) * force;
          vy += (dy / far) * force;
        }
        const blown = Math.hypot(vx, vy) > size * 0.15 && time > born + 1.6;
        if (blown && time < seed.leaves) seed.leaves = time;
        if (time < seed.leaves) continue;
        const slower = Math.exp(-seconds * 1.5);
        if (blown) {
          const part = quick ? 1 - Math.exp(-seconds * 14) : 1;
          seed.vx += vx * part;
          seed.vy += vy * part;
        }
        seed.vx *= slower;
        seed.vy *= slower;
        seed.px += seed.vx * seconds;
        seed.py += seed.vy * seconds;
      }
      // All are gone, so a new head grows for whoever still plays.
      if (all.every(({ leaves }) => time > leaves + 2.5)) {
        born = time;
        for (const seed of all)
          Object.assign(seed, {
            leaves: time + 6 + seed.rises * 9,
            px: 0,
            py: 0,
            vx: 0,
            vy: 0,
          });
      }
    });
  },
};
