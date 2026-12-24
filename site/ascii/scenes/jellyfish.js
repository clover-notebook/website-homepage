import { green, plain } from "../grid.js";
import { createForm, createSet, drawGlow, pose } from "../forms.js";
import { leafLight } from "../leaf.js";
import { band, clamp, noiseAt, smooth, unfold } from "../math.js";

// A jellyfish with a clover in its bell swims upward.
export const jellyfish = {
  seconds: 12,
  still: 3.2,
  create(grid) {
    const { columns, rows, height } = grid;
    const size = Math.min(columns * 0.42, height * 0.38);
    const set = createSet(grid);
    const shape = (u) => {
      const angle = u * Math.PI * 0.54;
      return [0.72 * Math.sin(angle) ** 0.85, -0.56 * Math.cos(angle)];
    };
    const onBell = (u, v) => {
      const [r, y] = shape(u);
      const side = v < 0.5 ? r * Math.cos(v * Math.PI * 2) : 9;
      return leafLight(side / 0.34, (y + 0.24) / 0.34, 4) ?? 0;
    };
    const bell = createForm(0.5 / size)
      .surface(
        (u, v) => {
          const [r, y] = shape(u);
          const edge = smooth(0.8, 1, u) * 0.05 * Math.cos(v * Math.PI * 32);
          return [
            r * Math.cos(v * Math.PI * 2),
            y + edge,
            r * Math.sin(v * Math.PI * 2),
          ];
        },
        {
          open: true,
          tone: (u, v) => (onBell(u, v) > 0 || u > 0.95 ? plain : green),
          shade: (u, v) =>
            onBell(u, v) > 0
              ? 1.1
              : 0.4 +
                0.3 * Math.abs(Math.cos(v * Math.PI * 16)) +
                (u > 0.95 ? 0.5 : 0),
        },
      )
      .done();
    return (time) => {
      for (let i = 0; i < 34; i++) {
        const speed = 0.03 + 0.05 * noiseAt(i * 3);
        const y = 1 - ((noiseAt(i * 3 + 1) + time * speed) % 1);
        const x = noiseAt(i * 3 + 2) + 0.01 * Math.sin(time + i);
        grid.put(
          Math.floor(x * columns),
          Math.floor(y * rows),
          0.16 + 0.22 * noiseAt(i),
          i % 4 ? 46 : 111,
        );
      }
      // It pulls together quickly and opens slowly.
      const beat = (at) => Math.max(0, Math.sin(at * 2.2)) ** 2;
      const pull = beat(time);
      const wide = 1 - 0.2 * pull;
      const grown = unfold(time / 1.2);
      set.look({
        x: columns / 2 + Math.sin(time * 0.45) * size * 0.14,
        y: height * 0.38 - Math.sin(time * 2.2 - 0.9) * size * 0.06,
        size: size * grown,
        pitch: 0.16 + 0.08 * Math.sin(time * 0.6),
        roll: 0.13 * Math.sin(time * 0.5),
        yaw: 0.45 * Math.sin(time * 0.4),
        time,
      });
      set.draw(bell, pose({ sx: wide, sz: wide, sy: 1 + 0.16 * pull }), {
        shine: 0.25,
        glow: 0.04 + 0.08 * pull,
      });
      const [rim, low] = shape(1);
      for (let i = 0; i < 16; i++) {
        const angle = (i / 16) * Math.PI * 2;
        const long = 1.15 + 0.5 * noiseAt(i * 11);
        for (let t = 0; t < 1; t += 0.5 / size) {
          const late = 0.2 * beat(time - t * 1.3);
          const r = rim * (1 - late) * (1 - 0.35 * t);
          const wave = 0.13 * t * Math.sin(t * 6 - time * 2.4 + i * 1.7);
          const pulse = band(
            ((t - time * 0.55 + i * 0.13) % 1) +
              (t - time * 0.55 + i * 0.13 < 0 ? 1 : 0) -
              0.5,
            0.05,
          );
          set.dot(
            [Math.cos(angle) * r + wave, low + t * long, Math.sin(angle) * r],
            clamp(0.75 - 0.45 * t + 0.5 * pulse),
            pulse > 0.4 ? 42 : t < 0.6 ? 58 : 46,
            green,
          );
        }
      }
      // Four broad frilled arms in the middle.
      for (let i = 0; i < 4; i++)
        for (let t = 0; t < 1; t += 0.6 / size)
          for (let v = -1; v <= 1; v += 0.7 / (size * 0.09)) {
            const angle = (i / 4) * Math.PI * 2 + t * 1.4;
            const frill = 0.075 * (1 - t * 0.6) * v * 1.5;
            const sway = 0.1 * t * Math.sin(t * 5 - time * 2 + i);
            const curl = Math.sin(t * 34 - time * 3 + i) * Math.abs(v);
            set.dot(
              [
                Math.cos(angle) * 0.17 * (1 - t * 0.4) + frill + sway,
                low - 0.05 + t * 0.86,
                Math.sin(angle) * 0.17 + curl * 0.03,
              ],
              clamp((0.95 - 0.5 * t) * (0.62 + 0.38 * curl), 0.08),
              0,
              plain,
            );
          }
      const { column, row } = set.spot([0, -0.15, 0]);
      if (grown > 0.9 && pull > 0.85) drawGlow(grid, column, row, 0.95, plain);
    };
  },
};
