import { green, plain } from "../grid.js";
import { createForm, createSet } from "../forms.js";
import { leafLight } from "../leaf.js";
import { band, clamp, noiseAt, smooth, unfold } from "../math.js";
import { createAir, createSpin, playable } from "../play.js";

// A cup of coffee with a clover drawn in its foam. The steam is code.
export const coffee = {
  seconds: 11,
  still: 3,
  create(grid) {
    const { columns, aspect, height } = grid;
    const size = Math.min(columns * 0.4, height * 0.43);
    const spacing = 0.5 / size;
    const set = createSet(grid);
    const bowl = (u) => [0.3 + 0.32 * (1 - u ** 4), -0.42 + 0.8 * u];
    const cup = createForm(spacing)
      .revolve(bowl, { shade: (u) => (u > 0.1 && u < 0.15 ? 0.5 : 1.3) })
      .surface(
        (u, v) => {
          const [a, b] = [u * 6.2832, v * 6.2832];
          const r = 0.605 + 0.03 * Math.cos(a);
          return [r * Math.cos(b), -0.42 + 0.03 * Math.sin(a), r * Math.sin(b)];
        },
        { tone: plain },
      )
      .surface(
        (u, v) => {
          const r = 0.59 - 0.05 * u;
          return [
            r * Math.cos(v * 6.2832),
            -0.42 + 0.16 * u,
            r * Math.sin(v * 6.2832),
          ];
        },
        { open: true, shade: 0.7 },
      )
      .tube(
        (t) => {
          const a = -1.35 + t * 2.75;
          return [0.5 + 0.35 * Math.cos(a), -0.08 + 0.24 * Math.sin(a), 0];
        },
        0.06,
        { shade: 1.05 },
      )
      .done();
    const saucer = createForm(spacing)
      .revolve((u) => [0.12 + 0.8 * u, 0.42 - 0.1 * u ** 3], {
        open: true,
        tone: (u) => (u > 0.93 ? plain : green),
        shade: (u) => (u > 0.4 && u < 0.46 ? 0.3 : u < 0.4 ? 0.4 : 0.8),
      })
      .done();
    const turner = createSpin(grid);
    const air = createAir(grid, { stiff: 14, damped: 0.4, most: 14 });
    const draw = (time) => {
      const [cx, cy] = [columns / 2, height * 0.6];
      const shown = smooth(0.5, 2, time);
      set.look({
        x: cx,
        y: cy,
        size: size * unfold(time / 0.9),
        pitch: 0.5 + 0.06 * Math.sin(time * 0.6) + turner.pitch * 0.5,
        yaw: -0.5 + 0.4 * Math.sin(time * 0.4) + turner.yaw,
        time,
      });
      set.draw(saucer);
      set.draw(cup);
      // The foam is poured first, and the clover appears in it.
      const poured = smooth(0.8, 3, time);
      for (let x = -0.56; x < 0.56; x += spacing)
        for (let z = -0.56; z < 0.56; z += spacing) {
          const r = Math.hypot(x, z);
          if (r > 0.555) continue;
          const swirl = (1 - poured) * 3 * (0.6 - r) + time * 0.12;
          const [c, s] = [Math.cos(swirl) / 0.47, Math.sin(swirl) / 0.47];
          const leaf = leafLight(x * c + z * s, z * c - x * s, 4) ?? 0;
          const milk = leaf > 0 && r / 0.47 < poured * 1.1;
          const ring = band(r - 0.52, 0.025);
          const flash = 0.35 * band(x + z - (((time * 0.5) % 2.4) - 1.2), 0.08);
          set.dot(
            [x, -0.3 + 0.004 * Math.sin(r * 30 - time * 3), z],
            milk
              ? clamp(0.55 + leaf * 0.5 + flash)
              : 0.2 + 0.35 * ring + flash * 0.5,
            0,
            milk || ring > 0.5 ? plain : green,
            undefined,
            0,
          );
        }
      const steam = "int main(void){return 0;}*&;";
      for (let strand = 0; strand < 5; strand++)
        for (let t = 0; t < 1; t += (aspect * 0.55) / (size * 1.25)) {
          const y = cy - size * (0.42 + t * 1.12);
          const wide = 0.05 + 0.2 * t;
          const calm =
            cx +
            size *
              ((strand - 2) * 0.17 * (1 - 0.3 * t) +
                wide * Math.sin(t * 5.5 - time * 1.3 + strand * 1.9));
          // The hand stirs the steam.
          const x = calm + air.at(calm, y)[0];
          const puff = 0.5 + 0.5 * Math.sin(t * 11 - time * 2.2 + strand * 2.3);
          const value =
            shown * Math.sin(Math.PI * clamp(t * 1.02)) ** 0.8 * puff * 0.75;
          if (value < 0.07) continue;
          const row = Math.floor(y / aspect);
          const step = Math.floor(row + time * 7);
          grid.put(
            Math.round(x),
            row,
            value,
            steam.charCodeAt((step + strand * 7) % steam.length),
            plain,
          );
          for (const side of [-1, 1])
            if (noiseAt(row * 13 + strand + side) > 0.45)
              grid.put(
                Math.round(x) + side,
                row,
                value * 0.45,
                value > 0.4 ? 126 : 46,
              );
        }
      const { column, row } = set.spot([0.42, -0.45, 0.42]);
      const glint = band((time % 3.3) - 1.6, 0.16);
      if (glint > 0.2) {
        grid.put(column, row, glint, 42, plain);
        for (const [dx, dy, c] of [
          [-1, 0, 45],
          [1, 0, 45],
          [0, -1, 124],
          [0, 1, 124],
        ])
          grid.put(column + dx, row + dy, glint * 0.6, c, plain);
      }
    };
    return playable(grid, draw, (seconds, taps) => {
      turner.move(seconds, taps);
      air.move(seconds, taps);
    });
  },
};
