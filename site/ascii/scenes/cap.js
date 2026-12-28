import { green, plain } from "../grid.js";
import { createForm, createSet, drawGlow, pose } from "../forms.js";
import { leafLight } from "../leaf.js";
import { clamp, noiseAt, smooth, unfold } from "../math.js";
import { createSpin, playable } from "../play.js";

const half = 0.72;
const top = -0.34;
const thick = 0.07;
const deep = 0.62;
/** How long it takes from one throw to the next. */
const round = 8;

// A graduation cap with a clover on it. Now and then it is thrown in the air.
export const cap = {
  seconds: round * 2,
  still: 3,
  create(grid) {
    const { columns, aspect, height } = grid;
    const size = Math.min(columns * 0.4, height * 0.42);
    const spacing = 0.5 / size;
    const set = createSet(grid);
    const rim = (u, v) => Math.max(Math.abs(u - 0.5), Math.abs(v - 0.5)) > 0.48;
    const board = createForm(spacing).surface(
      (u, v) => [(u * 2 - 1) * half, top, (v * 2 - 1) * half],
      {
        open: true,
        tone: (u, v) => (rim(u, v) ? plain : green),
        shade: (u, v) => (rim(u, v) ? 1 : 0.8),
      },
    );
    for (const side of [1, -1]) {
      const edge = (u, v) => [(u * 2 - 1) * half, top + v * thick, side * half];
      const look = { open: true, tone: plain, shade: 1.1 };
      board.surface(edge, look);
      board.surface((u, v) => edge(u, v).reverse(), look);
    }
    const boardPoints = board.done();
    // The part for the head, with the clover on its front.
    const outline = (u) => [0.5 + 0.05 * u, top + thick + deep * u];
    const leaf = (u, v) => {
      const [r, y] = outline(u);
      const angle = v * Math.PI * 2;
      if (Math.sin(angle) < 0) return undefined;
      const across = (r * Math.cos(angle)) / 0.25;
      return leafLight(across, (y - top - thick - deep * 0.56) / 0.25, 4, 0.1);
    };
    const headPoints = createForm(spacing)
      .revolve(outline, {
        open: true,
        tone: (u, v) => (leaf(u, v) > 0 ? plain : green),
        shade: (u, v) => {
          const light = leaf(u, v);
          if (light > 0) return 1 + 0.6 * light;
          return light === undefined ? 0.5 : 0.15;
        },
      })
      .done();
    const turner = createSpin(grid, { faces: true, push: 0 });
    // A tap skips the time until the next throw.
    let skipped = 0;
    const draw = (time) => {
      const own = (time + skipped) % round;
      const flight = clamp((own - 5) / 2);
      const up = 4 * flight * (1 - flight);
      set.look({
        x: columns / 2,
        y: height * (0.52 - 0.1 * up),
        size: size * unfold(time / 0.9),
        pitch: 0.36 + 0.04 * Math.sin(time * 0.7) + 0.2 * up + turner.pitch,
        time,
      });
      const spin = Math.PI * 2 * smooth(0, 1, flight);
      const yaw = spin + 0.2 * Math.sin(time * 0.5) + turner.yaw;
      const place = pose({ yaw: yaw + Math.PI / 4 });
      set.draw(headPoints, pose({ yaw }));
      set.draw(boardPoints, place);

      // The cord lies on the board, and the tassel hangs from its corner.
      const line = (from, to, wide, value, tone) => {
        const steps = Math.ceil(
          Math.hypot(...to.map((n, i) => n - from[i])) / spacing,
        );
        for (let i = 0; i <= steps; i++) {
          const at = from.map((n, k) => n + ((to[k] - n) * i) / steps);
          for (let side = -wide; side <= wide; side += spacing)
            set.dot(
              [at[0] + side, at[1], at[2] - side],
              value(i / steps, side),
              0,
              tone,
              place,
              0.05,
            );
        }
      };
      const corner = [half + 0.02, top - 0.02, half + 0.02];
      const swing = 0.09 * Math.sin(time * 1.9) + 0.2 * Math.sin(flight * 6.28);
      const knot = [
        corner[0] + swing,
        top + 0.36 - 0.3 * up,
        corner[2] - swing,
      ];
      const end = [
        knot[0] + swing * 0.6,
        knot[1] + 0.24,
        knot[2] - swing * 0.6,
      ];
      line([0, top - 0.03, 0], corner, 0.012, () => 0.95, plain);
      line(corner, knot, 0.012, () => 0.85, plain);
      line(
        knot,
        end,
        0.045,
        (t, side) =>
          t < 0.2 ? 1 : 0.5 + 0.4 * noiseAt(Math.round(side * size) + 50),
        green,
      );

      // Sparks around it, brighter while it flies.
      for (let i = 0; i < 9; i++) {
        const angle = i * 2.4 + time * 0.08;
        const far = size * (1.05 + 0.3 * noiseAt(i));
        const blink = Math.max(0, Math.sin(time * 1.3 + i * 2.1)) ** 6;
        drawGlow(
          grid,
          Math.round(columns / 2 + far * Math.cos(angle)),
          Math.round((height * 0.5 + far * 0.75 * Math.sin(angle)) / aspect),
          blink * (0.55 + 0.45 * up) * smooth(0.5, 1.5, time),
          i % 2 ? plain : green,
        );
      }
    };
    return playable(grid, draw, (seconds, taps, time) => {
      turner.move(seconds, taps);
      const own = (time + skipped) % round;
      if (taps.length && time > 1 && (own < 5 || own > 7))
        skipped += (5 - own + round) % round;
    });
  },
};
