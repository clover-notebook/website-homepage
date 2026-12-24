import { green, plain } from "../grid.js";
import { createForm, createSet, pose } from "../forms.js";
import { band, clamp, smooth, unfold } from "../math.js";

const rowsOfKeys = ["1234567890", "QWERTYUIOP", "ASDFGHJKL;", "ZXCVBNM,.="];
const text = "int leaves = 4; return leaves; ";
const pause = 0.23;
const pitch = 0.2;

// Keys go down one after another, and what they type floats away.
export const keyboard = {
  seconds: 11,
  still: 3.6,
  create(grid) {
    const { columns, height, aspect } = grid;
    const size = Math.min(columns * 0.4, height * 0.56);
    const spacing = 0.5 / size;
    const set = createSet(grid);
    const cap = (wide) => {
      const form = createForm(spacing);
      const [w, d] = [wide, 0.078];
      form.surface(
        (u, v) => [
          (u * 2 - 1) * w * 0.84,
          -0.075 + 0.012 * Math.sin(u * Math.PI),
          (v * 2 - 1) * d * 0.8,
        ],
        { open: true, shade: 0.55 },
      );
      for (const side of [1, -1]) {
        form.surface(
          (u, v) => [
            (u * 2 - 1) * w * (0.84 + 0.16 * v),
            -0.075 + 0.1 * v,
            side * d * (0.84 + 0.16 * v),
          ],
          { open: true, shade: 0.3 },
        );
        form.surface(
          (u, v) => [
            side * w * (0.84 + 0.16 * v),
            -0.075 + 0.1 * v,
            (u * 2 - 1) * d * (0.84 + 0.16 * v),
          ],
          { open: true, shade: 0.3 },
        );
      }
      return form.done();
    };
    const [key, bar] = [cap(0.08), cap(0.52)];
    const board = createForm(spacing)
      .box([0, 0.09, 0.05], [1.12, 0.05, 0.6], { shade: 0.16 })
      .done();
    const keys = new Map();
    rowsOfKeys.forEach((line, row) =>
      [...line].forEach((letter, i) =>
        keys.set(letter, {
          x: (i - 4.5) * pitch + row * 0.035 - 0.05,
          z: (row - 1.75) * pitch,
          letter,
        }),
      ),
    );
    keys.set(" ", { x: 0, z: 2.25 * pitch, letter: " " });
    const strokes = [...text].map((letter, i) => ({
      letter,
      key: keys.get(letter.toUpperCase()),
      at: 1 + i * pause,
    }));
    const duration = strokes.length * pause;
    return (time) => {
      const age = (at) => {
        const since = time - at;
        return since < 0 ? since : since % (duration + 1.2);
      };
      const cy = height * 0.62;
      set.look({
        x: columns / 2,
        y: cy,
        size: size * unfold(time / 1),
        pitch: 0.86 + 0.05 * Math.sin(time * 0.5),
        yaw: 0.09 * Math.sin(time * 0.4),
        roll: 0,
        time,
      });
      set.draw(board, undefined, { shine: 0.2 });
      for (const { x, z, letter } of keys.values()) {
        let down = 0;
        let glow = 0.04 * (1 + Math.sin(x * 3 + z * 4 - time * 1.6));
        for (const stroke of strokes) {
          const since = age(stroke.at);
          if (since < 0 || since > 1.1) continue;
          const far = Math.hypot(x - stroke.key.x, z - stroke.key.z);
          // Light spreads over the other keys like a wave.
          glow += 0.34 * band(far - since * 1.5, 0.1) * (1 - since / 1.1);
          if (stroke.key.letter === letter) {
            down = Math.max(
              down,
              smooth(0, 0.04, since) * smooth(0.22, 0.09, since),
            );
            glow += 0.5 * smooth(0.5, 0, since);
          }
        }
        const rise = smooth(0.2, 1, time - (x + 1) * 0.35);
        const at = pose({ x, y: 0.055 * down - 0.5 * (1 - rise) + 0.01, z });
        if (rise > 0.02)
          set.draw(letter === " " ? bar : key, at, { glow, shine: 0.3 });
        if (rise > 0.9 && letter !== " ")
          set.dot(
            [0, -0.09, 0],
            clamp(0.75 + glow),
            letter.charCodeAt(0),
            plain,
            at,
            0.15,
          );
      }
      for (const { letter, key, at } of strokes) {
        const since = age(at) - 0.05;
        if (since < 0 || since > 2.6 || letter === " ") continue;
        const t = since / 2.6;
        const { column, row } = set.spot([
          key.x + 0.06 * Math.sin(since * 3 + key.x * 9),
          -0.12 - 1.15 * t ** 0.8,
          key.z * (1 - t),
        ]);
        const value = (1 - t) ** 0.7;
        grid.put(
          column,
          row,
          value,
          letter.charCodeAt(0),
          t < 0.35 ? plain : green,
        );
        for (const [dx, dy] of [
          [1, 0],
          [-1, 0],
          [2, 0],
          [-2, 0],
          [0, 1],
          [0, -1],
        ])
          grid.shine((row + dy) * columns + column + dx, 0.12 * value);
        if (t < 0.25)
          for (const side of [-1, 1])
            grid.put(
              column + side * Math.round(2 + t * 22),
              row + (t > 0.12 ? 1 : 0),
              0.7 * (1 - t * 4),
              side > 0 ? 41 : 40,
            );
      }
      // What was typed, on a line above.
      const written = strokes.filter(
        ({ at }) => age(at) >= 0 && time >= at,
      ).length;
      const line = text
        .slice(
          0,
          clamp(
            Math.ceil((((time - 1) % (duration + 1.2)) + 0.001) / pause),
            0,
            written,
          ),
        )
        .trimStart();
      const left = Math.floor(columns / 2 - text.length / 2);
      const top = Math.max(1, Math.floor((cy - size * 1.02) / aspect));
      if (time > 1) {
        for (let i = 0; i < line.length; i++)
          grid.put(
            left + i,
            top,
            line[i] === " " ? 0 : 0.95,
            line.charCodeAt(i),
            /\d/.test(line[i]) || i < 3 || (i > 15 && i < 22) ? green : plain,
          );
        if (time % 0.8 < 0.5) grid.put(left + line.length, top, 0.9, 95, plain);
      }
    };
  },
};
