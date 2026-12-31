import { cream, gold, green, rose } from "../grid.js";
import { band, clamp, noiseAt, smooth } from "../math.js";
import { createHand, playable } from "../play.js";
import { ball, dab, eachIn, lay, slope, steady } from "../strokes.js";

// A garden of sand. A hand draws in it like a rake, and a tap adds a stone.
export const sandGarden = {
  seconds: 16,
  still: 9,
  create(grid, random) {
    const { columns, rows, height, aspect, pointer } = grid;
    const size = Math.min(columns, height);
    const cells = columns * rows;
    const [cx, cy] = [columns / 2, height / 2];
    // How far a cell is across the furrows, their character, when a rake last
    // came by, and whether that was the hand.
    const across = new Float32Array(cells);
    const marks = new Uint8Array(cells);
    const fresh = new Float32Array(cells);
    const own = new Uint8Array(cells);
    const teeth = 3.6;
    const wide = Math.max(teeth * 1.5, size * 0.075);

    const stones = [
      { x: -0.3, y: 0.22, r: 0.1 },
      { x: 0.34, y: -0.27, r: 0.075 },
      { x: 0.44, y: -0.19, r: 0.045 },
    ].map(({ x, y, r }) => ({
      x: cx + x * Math.min(columns, height * 1.7),
      y: cy + y * height,
      r: r * size,
      age: 9,
      from: random() * 99,
    }));
    const fixed = stones.length;

    /** Straight furrows, and rings around each stone. */
    const plain = (i) => {
      const x = (i % columns) + 0.5;
      const y = (Math.floor(i / columns) + 0.5) * aspect;
      across[i] = y / 1.25;
      marks[i] = 45;
      fresh[i] = own[i] = 0;
      for (const stone of stones) {
        const [dx, dy] = [x - stone.x, y - stone.y];
        const far = Math.hypot(dx, dy) - stone.r;
        if (far < teeth * 4) {
          across[i] = far;
          marks[i] = slope(-dy, dx);
        }
      }
    };
    for (let i = 0; i < cells; i++) plain(i);

    const rake = (x0, y0, x1, y1, byHand) => {
      const [dx, dy] = [x1 - x0, y1 - y0];
      const long = Math.hypot(dx, dy);
      if (long < 0.05) return;
      const mark = slope(dx, dy);
      const [ux, uy] = [dx / long, dy / long];
      const left = Math.max(0, Math.floor(Math.min(x0, x1) - wide));
      const right = Math.min(columns - 1, Math.max(x0, x1) + wide);
      const top = Math.max(0, Math.floor((Math.min(y0, y1) - wide) / aspect));
      const bottom = Math.min(rows - 1, (Math.max(y0, y1) + wide) / aspect);
      for (let row = top; row <= bottom; row++)
        for (let column = left; column <= right; column++) {
          const [px, py] = [column + 0.5 - x0, (row + 0.5) * aspect - y0];
          const along = px * ux + py * uy;
          const side = px * -uy + py * ux;
          if (along < -1 || along > long + 1 || Math.abs(side) > wide) continue;
          const i = row * columns + column;
          across[i] = side;
          marks[i] = mark;
          fresh[i] = 1;
          own[i] = byHand ? 1 : 0;
        }
    };

    // Alone, a rake draws a clover with four leaves, again and again.
    const reach = Math.min(columns * 0.36, height * 0.4);
    const lap = 9;
    const path = (time) => {
      const t = (time / lap) * 6.2832;
      const r = reach * (0.42 + 0.58 * Math.abs(Math.sin(2 * t)) ** 0.7);
      return [
        cx + Math.cos(t - 0.785) * r,
        cy + Math.sin(t - 0.785) * r * 0.95,
      ];
    };
    let raked = 0;
    let spot = path(0);
    let waits = 0;
    let before;
    const rakeUntil = (time) => {
      while (raked < time) {
        raked += 1 / 30;
        const next = path(raked);
        rake(...spot, ...next, false);
        spot = next;
      }
    };

    const wind = steady(() => {
      for (let i = 0; i < cells; i++) {
        if (!fresh[i]) continue;
        fresh[i] -= 1 / (10 * (own[i] ? 26 : lap * 1.05));
        if (fresh[i] <= 0 || (fresh[i] < 0.12 && random() < 0.05)) plain(i);
      }
    }, 10);

    const petals = Array.from({ length: 9 }, () => [
      random(),
      random(),
      random() * 6,
    ]);
    const hand = createHand(grid);
    const tool = (x, y, dx, dy, light) => {
      // A wooden rake lies across its way.
      const far = Math.hypot(dx, dy) || 1;
      const [nx, ny] = [-dy / far, dx / far];
      for (let k = -wide; k <= wide; k += 0.5) {
        const tooth = Math.abs(((k + 90) % teeth) - teeth / 2) < 0.7;
        dab(grid, x + nx * k, y + ny * k, light * (tooth ? 1 : 0.72), gold);
      }
      for (let k = 0; k < wide * 2.6; k += 0.6)
        dab(
          grid,
          x + (dx / far) * k + k * 0.25,
          y + (dy / far) * k - k * 0.7,
          light * (0.9 - k / wide / 6),
          gold,
        );
    };
    let toward = [1, 0];
    const draw = (time) => {
      // Someone who avoids motion sees the finished drawing.
      if (!raked && time > 2) rakeUntil(time);
      const shown = smooth(0, 1.2, time);
      for (let i = 0; i < cells; i++) {
        const furrow = 0.5 + 0.5 * Math.cos((across[i] / teeth) * 6.2832);
        const grain = noiseAt(i) * 0.09;
        const lit =
          0.1 +
          grain +
          (0.2 + 0.36 * Math.min(1, fresh[i] * 2.5)) * furrow ** 1.6;
        const x = i % columns;
        const y = (Math.floor(i / columns) + 0.5) * aspect;
        const sweep =
          0.16 *
          band((x + y * 0.6) / size - ((time * 0.3) % 3.4) + 0.6, 0.12) *
          furrow;
        grid.light[i] = clamp((lit + sweep) * shown);
        grid.glyph[i] = furrow > 0.45 ? marks[i] : furrow > 0.2 ? 46 : 0;
        grid.tone[i] = fresh[i] > 0.02 ? green : cream;
        if (grid.tone[i] === cream) grid.light[i] *= 0.7;
      }
      for (const { x, y, r, age, from } of stones) {
        const drop = age < 0.35 ? (1 - age / 0.35) * size * 0.3 : 0;
        const grown = r * smooth(0, 0.3, age);
        // Its shadow, moss around it, then the stone.
        eachIn(
          grid,
          x + r * 0.35,
          y + r * 0.4,
          grown * 1.25,
          grown * 0.95,
          (u, v, column, row) => grid.put(column, row, 0.04),
        );
        for (let a = 0; a < 6.28; a += 0.7 / r) {
          const n = noiseAt(Math.round(a * 20 + from));
          dab(
            grid,
            x + Math.cos(a) * r * (1.02 + 0.16 * n),
            y + r * 0.12 + Math.sin(a) * r * (0.98 + 0.12 * n),
            0.35 + 0.5 * n,
            green,
            n > 0.5 ? 34 : 42,
          );
        }
        ball(grid, x, y - drop, grown, {
          tone: cream,
          base: 0.16,
          gloss: 0.12,
          light: 0.86,
        });
        eachIn(grid, x, y - drop, grown, grown, (u, v, column, row) => {
          const crack = band(
            u * 0.8 + v * 0.5 + 0.2 * Math.sin(v * 7 + from),
            0.05,
          );
          grid.light[row * columns + column] *= 1 - 0.45 * crack;
        });
      }
      for (const [x, y, phase] of petals) {
        const px =
          ((x + time * 0.012) % 1) * columns + Math.sin(time * 0.8 + phase) * 3;
        const py = ((y + time * 0.009) % 1) * height;
        dab(grid, px, py, 0.95 * shown, rose, 42);
        dab(grid, px + 1, py, 0.6 * shown, rose, 44);
      }
      const led = hand.on > 0.4;
      if (!led && waits <= 0 && time > 0.5) {
        const [ax, ay] = path(raked - 0.06);
        tool(...spot, spot[0] - ax, spot[1] - ay, shown);
      } else if (led) tool(pointer.x, pointer.y, ...toward, 1);
      for (const { x, y, age } of stones)
        if (age < 1.2)
          for (let a = 0; a < 6.28; a += 0.12) {
            const far = size * (0.08 + age * 0.22);
            lay(
              grid,
              x + Math.cos(a) * far,
              y + Math.sin(a) * far,
              0.9 - age * 0.7,
              gold,
              42,
            );
          }
    };
    return playable(grid, draw, (seconds, taps, time) => {
      hand.move(seconds);
      wind(seconds);
      for (const stone of stones) stone.age += seconds;
      const { x, y, over, held } = pointer;
      if (over || held) {
        waits = 3;
        if (before) {
          rake(...before, x, y, true);
          const [dx, dy] = [x - before[0], y - before[1]];
          if (Math.hypot(dx, dy) > 0.6)
            toward = [toward[0] * 0.5 + dx, toward[1] * 0.5 + dy];
        }
        before = [x, y];
      } else before = undefined;
      waits -= seconds;
      // The rake of the garden waits while someone else draws.
      if (waits <= 0) rakeUntil(raked + seconds);
      for (const [tx, ty] of taps) {
        const r = size * (0.045 + 0.04 * random());
        stones.push({
          x: clamp(tx, r, columns - r),
          y: clamp(ty, r, height - r),
          r,
          age: 0,
          from: random() * 99,
        });
        if (stones.length > fixed + 5) stones.splice(fixed, 1);
        for (let i = 0; i < cells; i++) {
          const dx = (i % columns) + 0.5 - tx;
          const dy = (Math.floor(i / columns) + 0.5) * aspect - ty;
          const far = Math.hypot(dx, dy) - r;
          if (far > teeth * 4) continue;
          across[i] = far;
          marks[i] = slope(-dy, dx);
          fresh[i] = own[i] = 1;
        }
      }
    });
  },
};
