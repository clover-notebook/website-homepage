import { green, plain } from "../grid.js";
import { createForm, createSet, pose } from "../forms.js";
import { band, clamp, noiseAt, smooth, unfold } from "../math.js";

const neck = 0.035;
/** How wide the glass is inside, from the neck at 0 to the ends at ±0.8. */
const room = (y) => neck + 0.47 * smooth(0, 0.62, Math.abs(y)) ** 0.8;
const runs = 7.6;

// Sand made of zeros and ones runs through an hourglass, which then turns.
export const hourglass = {
  seconds: 11,
  still: 4,
  create(grid) {
    const { columns, rows, aspect, height } = grid;
    const size = Math.min(columns * 0.5, height * 0.42);
    const spacing = 0.64 / size;
    const set = createSet(grid);
    const glass = createForm(spacing)
      .revolve((u) => [room(u * 1.6 - 0.8) + 0.03, u * 1.6 - 0.8], {
        tone: plain,
        open: true,
      })
      .done();
    const frame = createForm(spacing);
    for (const end of [-1, 1]) {
      frame.revolve(
        (u) =>
          u < 0.5
            ? [u * 1.24, end * 0.92]
            : [0.62, end * (0.92 - (u - 0.5) * 0.24)],
        { open: true },
      );
      frame.revolve((u) => [u * 0.62, end * 0.8], { open: true, shade: 0.6 });
      frame.surface(
        (u, v) => {
          const [a, b] = [u * 6.2832, v * 6.2832];
          const r = 0.62 + 0.035 * Math.cos(a);
          return [
            r * Math.cos(b),
            end * 0.86 + 0.035 * Math.sin(a),
            r * Math.sin(b),
          ];
        },
        { tone: plain },
      );
    }
    for (let i = 0; i < 2; i++) {
      const angle = i * Math.PI;
      frame.revolve((u) => [
        0.026 +
          0.022 * band(Math.abs(u - 0.5) - 0.25, 0.05) +
          0.018 * band(u - 0.5, 0.06),
        -0.8 + 1.6 * u,
      ]);
      // Move the post that was just made to its place.
      frame.move(Math.cos(angle) * 0.55, Math.sin(angle) * 0.55);
    }
    const wood = frame.done();
    return (time) => {
      const begin = 0.9;
      const share = clamp((time - begin) / runs);
      const turning = smooth(begin + runs + 0.3, begin + runs + 1.5, time);
      const roll = turning * Math.PI + 0.02 * Math.sin(time * 1.1);
      const [cx, cy] = [columns / 2, height / 2];
      const grown = size * unfold(time / 0.9);
      const [c, s] = [Math.cos(roll), Math.sin(roll)];
      const upper = -0.62 + 0.6 * share ** 1.6;
      const lower = 0.8 - 0.62 * share ** 0.65;
      for (let row = 0; row < rows; row++)
        for (let column = 0; column < columns; column++) {
          const px = (column + 0.5 - cx) / grown;
          const py = ((row + 0.5) * aspect - cy) / grown;
          const x = px * c + py * s;
          const y = py * c - px * s;
          if (Math.abs(y) > 0.8) continue;
          const wide = room(y) - 0.01;
          if (Math.abs(x) > wide) continue;
          const across = x / wide;
          // The sand sinks in the middle above and piles up below.
          const top =
            y < 0 &&
            share < 1 &&
            y >
              upper +
                0.16 * Math.exp(-((x / 0.16) ** 2)) * smooth(0, 0.1, share);
          const pile =
            y > 0 &&
            share > 0 &&
            y > lower + Math.abs(x) * 0.42 - 0.1 * smooth(0, 0.15, share);
          const stream =
            share > 0 &&
            share < 1 &&
            Math.abs(x) * grown < 0.9 &&
            y > -0.05 &&
            !pile;
          const flow =
            Math.floor((top ? y - time * 0.12 : y) * grown * 0.5) * 91 +
            Math.floor(x * grown * 0.8);
          const grain = noiseAt(flow);
          if (top || pile) {
            const surface = pile
              ? band(y - lower - Math.abs(x) * 0.42 + 0.1, 0.05)
              : band(y - upper, 0.05);
            const lit =
              0.3 +
              0.3 * Math.sqrt(1 - across * across) -
              0.14 * across +
              0.24 * grain +
              0.3 * surface;
            grid.put(
              column,
              row,
              clamp(lit),
              grain > 0.5 ? 48 : 49,
              grain > 0.86 ? plain : green,
            );
          } else if (stream)
            grid.put(
              column,
              row,
              0.65 + 0.35 * noiseAt(row * 7 + Math.floor(time * 20)),
              noiseAt(row + Math.floor(time * 14)) > 0.5 ? 48 : 49,
              plain,
            );
        }
      if (share > 0.02 && share < 1)
        for (let i = 0; i < 9; i++) {
          const age = (time * 2.1 + i / 9) % 1;
          const side =
            (noiseAt(i * 3 + Math.floor(time * 2.1 + i / 9)) - 0.5) * 0.34;
          grid.put(
            Math.round(cx + side * age * grown),
            Math.floor(
              (cy +
                grown *
                  (lower - 0.1 - 0.12 * Math.sin(age * Math.PI) + 0.06 * age)) /
                aspect,
            ),
            0.8 * (1 - age),
            46,
            plain,
          );
        }
      set.look({ x: cx, y: cy, size: grown, pitch: 0.1, yaw: 0, time });
      const own = pose({ roll });
      set.draw(glass, own, { glass: true });
      set.draw(wood, own, { shine: 0.6 });
    };
  },
};
