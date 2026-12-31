import { cream, gold, green } from "../grid.js";
import { stars } from "../effects.js";
import { leafLight } from "../leaf.js";
import { band, clamp, noiseAt, smooth } from "../math.js";
import { createHand, playable } from "../play.js";
import { ball, dab, eachIn, steady } from "../strokes.js";

// A flag of soft cloth in the wind. A hand can take it and pull it.
export const banner = {
  seconds: 12,
  still: 3,
  create(grid) {
    const { columns, rows, height, aspect, pointer } = grid;
    const wide = Math.min(columns * 0.72, height * 0.98);
    const tall = wide * 0.62;
    const [left, top] = [columns / 2 - wide * 0.5, height * 0.47 - tall * 0.5];
    const [across, down] = [25, 16];
    const [gapX, gapY] = [wide / (across - 1), tall / (down - 1)];
    const total = across * down;
    const at = new Float32Array(total * 3);
    for (let i = 0; i < total; i++) {
      const [column, row] = [i % across, Math.floor(i / across)];
      at[i * 3] = left + column * gapX;
      at[i * 3 + 1] = top + row * gapY;
      at[i * 3 + 2] = Math.sin(column * 0.6) * wide * 0.03;
    }
    const old = at.slice();
    // Threads to the right, down and slantwise, with their lengths.
    const threads = [];
    for (let i = 0; i < total; i++) {
      const [column, row] = [i % across, Math.floor(i / across)];
      if (column < across - 1) threads.push([i, i + 1, gapX]);
      if (row < down - 1) threads.push([i, i + across, gapY]);
      if (column < across - 1 && row < down - 1) {
        threads.push([i, i + across + 1, Math.hypot(gapX, gapY)]);
        threads.push([i + 1, i + across, Math.hypot(gapX, gapY)]);
      }
    }
    const pinned = (i) => i % across === 0;
    const hand = createHand(grid);
    let now = 0;
    let gust = 0;
    let carried;
    const nearest = (x, y) => {
      let best = -1;
      let least = Math.max(gapX * 1.6, 5);
      for (let i = 0; i < total; i++) {
        const far = Math.hypot(at[i * 3] - x, at[i * 3 + 1] - y);
        if (pinned(i) || far >= least) continue;
        least = far;
        best = i;
      }
      return best;
    };
    const force = wide * 0.00042;
    const blow = steady((seconds) => {
      now += seconds;
      gust *= Math.exp(-seconds * 0.9);
      const wind = 1 + 0.35 * Math.sin(now * 0.7) + gust * 1.6;
      for (let i = 0; i < total; i++) {
        if (pinned(i)) continue;
        const [column, row] = [i % across, Math.floor(i / across)];
        const [x, y, z] = [i * 3, i * 3 + 1, i * 3 + 2];
        const wave = Math.sin(column * 0.52 - now * 5.2 + row * 0.13);
        let fx = force * 4.6 * wind;
        let fy = force * (0.35 + 0.6 * Math.sin(column * 0.4 - now * 4.1));
        let fz = force * 3.6 * wind * wave;
        if (hand.on && !(carried >= 0)) {
          const near = hand.near(at[x], at[y], wide * 0.13);
          fz -= near * force * 26;
          fx += near * force * clamp(pointer.vx, -120, 120) * 0.12;
          fy += near * force * clamp(pointer.vy, -120, 120) * 0.12;
        }
        for (const [k, push] of [
          [x, fx],
          [y, fy],
          [z, fz],
        ]) {
          const before = at[k];
          at[k] += (at[k] - old[k]) * 0.982 + push;
          old[k] = before;
        }
      }
      for (let round = 0; round < 6; round++) {
        if (carried >= 0) {
          const k = carried * 3;
          const reach = wide * 1.12;
          const row = Math.floor(carried / across) * gapY + top;
          const [dx, dy] = [pointer.x - left, pointer.y - row];
          const part = Math.min(1, reach / (Math.hypot(dx, dy) || 1));
          at[k] += (left + dx * part - at[k]) * 0.3;
          at[k + 1] += (row + dy * part - at[k + 1]) * 0.3;
          at[k + 2] += (wide * 0.1 - at[k + 2]) * 0.1;
        }
        for (const [a, b, length] of threads) {
          const [i, j] = [a * 3, b * 3];
          const dx = at[j] - at[i];
          const dy = at[j + 1] - at[i + 1];
          const dz = at[j + 2] - at[i + 2];
          const far = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1;
          const [fixedA, fixedB] = [pinned(a), pinned(b)];
          if (fixedA && fixedB) continue;
          const part = ((far - length) / far) * (fixedA || fixedB ? 1 : 0.5);
          if (!fixedA) {
            at[i] += dx * part;
            at[i + 1] += dy * part;
            at[i + 2] += dz * part;
          }
          if (!fixedB) {
            at[j] -= dx * part;
            at[j + 1] -= dy * part;
            at[j + 2] -= dz * part;
          }
        }
      }
    });
    for (let i = 0; i < 160; i++) blow(1 / 60);

    const depths = new Float32Array(columns * rows);
    const light = [-0.45, -0.5, 0.74];
    const drawCloth = (time, shown) => {
      depths.fill(-Infinity);
      const parts = Math.max(3, Math.ceil(Math.max(gapX, gapY) / 0.55));
      for (let row = 0; row < down - 1; row++)
        for (let column = 0; column < across - 1; column++) {
          const a = (row * across + column) * 3;
          const [b, c, d] = [a + 3, a + across * 3, a + across * 3 + 3];
          const right = [0, 1, 2].map(
            (k) => at[b + k] - at[a + k] + at[d + k] - at[c + k],
          );
          const low = [0, 1, 2].map(
            (k) => at[c + k] - at[a + k] + at[d + k] - at[b + k],
          );
          let nx = right[1] * low[2] - right[2] * low[1];
          let ny = right[2] * low[0] - right[0] * low[2];
          let nz = right[0] * low[1] - right[1] * low[0];
          const length = Math.hypot(nx, ny, nz) || 1;
          const back = nz < 0 ? -1 : 1;
          nx *= back / length;
          ny *= back / length;
          nz *= back / length;
          const lit = Math.max(
            0,
            nx * light[0] + ny * light[1] + nz * light[2],
          );
          for (let i = 0; i < parts; i++)
            for (let j = 0; j < parts; j++) {
              const [s, t] = [i / parts, j / parts];
              const mix = (k) =>
                (at[a + k] * (1 - s) + at[b + k] * s) * (1 - t) +
                (at[c + k] * (1 - s) + at[d + k] * s) * t;
              const [x, y, z] = [mix(0), mix(1), mix(2)];
              const [px, py] = [Math.floor(x), Math.floor(y / aspect)];
              if (px < 0 || py < 0 || px >= columns || py >= rows) continue;
              const cell = py * columns + px;
              if (z < depths[cell]) continue;
              depths[cell] = z;
              const [u, v] = [
                (column + s) / (across - 1),
                (row + t) / (down - 1),
              ];
              const mark = leafLight(
                ((u - 0.5) * wide) / (tall * 0.4),
                ((v - 0.5) * tall) / (tall * 0.4),
                4,
                0.07,
              );
              const hem = v < 0.075 || v > 0.925 || u > 0.955;
              const thread =
                0.05 * noiseAt(row * 991 + column * 37 + i * 7 + j);
              const flash = band(
                u + v * 0.35 - ((time * 0.4) % 2.6) + 0.4,
                0.05,
              );
              const shade = 0.12 + 0.72 * lit + 0.6 * lit ** 14 * 0.6;
              let value = shade * 0.72 + thread;
              let tone = green;
              if (mark > 0) {
                value = shade * (0.75 + mark * 0.55) + 0.12;
                tone = cream;
              } else if (mark < 0) value = 0.05;
              else if (hem) {
                value = shade + 0.12;
                tone = gold;
              }
              grid.put(
                px,
                py,
                clamp((value + flash * 0.4 * lit) * shown, 0.04),
                0,
                tone,
              );
            }
        }
    };
    const draw = (time) => {
      const shown = smooth(0, 1.2, time);
      stars(grid, time, rows, cream, 0.988);
      // The wind can be seen, too.
      for (let i = 0; i < 9; i++) {
        const y = height * (0.08 + 0.84 * noiseAt(i * 13));
        const head =
          ((noiseAt(i) + time * (0.12 + 0.08 * noiseAt(i + 40)) * (1 + gust)) %
            1.4) *
          columns;
        for (let k = 0; k < 16 + 26 * gust; k++)
          dab(
            grid,
            head - k,
            y + Math.sin((head - k) * 0.07 + i) * 3,
            (0.26 + 0.3 * gust) * (1 - k / 42) * shown,
            green,
            k % 7 ? 45 : 126,
          );
      }
      for (let y = top - tall * 0.12; y < height; y += aspect * 0.7)
        for (let k = -3.4; k < 0; k += 0.8)
          dab(
            grid,
            left + k,
            y,
            (0.75 - (0.4 * Math.abs(k + 2.2)) / 2) * shown,
            gold,
          );
      drawCloth(time, shown);
      ball(grid, left - 1.8, top - tall * 0.15, Math.max(2.6, wide * 0.035), {
        tone: gold,
        base: 0.35,
        light: shown,
      });
      for (let column = 0; column < columns; column++) {
        const hill =
          height * (0.955 - 0.05 * Math.sin((column / columns) * 3.1 + 0.4));
        for (let y = hill; y < height + aspect; y += aspect) {
          const n = noiseAt(column * 7 + Math.floor(y));
          dab(
            grid,
            column,
            y,
            (0.24 + 0.25 * n) * shown,
            green,
            n > 0.6 ? 34 : n > 0.3 ? 44 : 0,
          );
        }
      }
      if (carried >= 0)
        eachIn(
          grid,
          at[carried * 3],
          at[carried * 3 + 1],
          2.5,
          3,
          (u, v, column, row) => grid.shine(row * columns + column, 0.35),
        );
    };
    return playable(
      grid,
      draw,
      (seconds, taps) => {
        hand.move(seconds);
        if (!pointer.held) carried = undefined;
        else if (carried === undefined) carried = nearest(pointer.x, pointer.y);
        if (taps.length) gust = 1;
        blow(seconds);
      },
      { grabs: (x, y) => nearest(x, y) >= 0 },
    );
  },
};
