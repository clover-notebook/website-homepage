import { gold, green, plain, rose, sky } from "../grid.js";
import { leafLight } from "../leaf.js";
import { band, clamp, noiseAt, smooth, unfold } from "../math.js";
import { flat } from "../snippet.js";
import { createClock } from "../touch.js";

const codes = Uint8Array.from(flat, (letter) => letter.charCodeAt(0));
/** The colors of an editor: words of the language, texts, numbers, functions. */
const tones = new Uint8Array(flat.length).fill(plain);
for (const [tone, words] of [
  [sky, /\b\w+(?=\()/g],
  [rose, /\b\d[\w.]*/g],
  [green, /#include|\b(?:static|float|int|void|if|return|for)\b/g],
  [gold, /"[^"]*"|<[\w.]+>/g],
])
  for (const word of flat.matchAll(words))
    tones.fill(tone, word.index, word.index + word[0].length);

// Real C code flows by, and a clover rises out of its letters.
export const livingCode = {
  seconds: 12,
  still: 5,
  create(grid, random) {
    const { columns, rows, aspect, height } = grid;
    const radius = Math.min(columns * 0.42, height * 0.47);
    const starts = Array.from({ length: rows }, () =>
      Math.floor(random() * flat.length),
    );
    const speeds = Array.from(
      { length: rows },
      (_, row) => (row % 2 ? 1 : -1) * (0.7 + random() * 1.8),
    );
    const { pointer } = grid;
    const clock = createClock();
    // A hand turns the clover, which spins on for a while, and taps send
    // waves of light through the code.
    let [spin, spun, tip] = [0, 0, 0];
    let waves = [];
    const touch = (time, seconds) => {
      for (const [x, y] of pointer.taps.splice(0))
        waves.push({ x: x - columns / 2, y: y - height / 2, start: time });
      waves = waves.filter(({ start }) => time - start < 2.2);
      const inside =
        pointer.over &&
        Math.hypot(pointer.x - columns / 2, pointer.y - height / 2) <
          radius * 1.1;
      if (inside) {
        const [x, y] = [
          (pointer.x - columns / 2) / radius,
          (pointer.y - height / 2) / radius,
        ];
        const turned = (x * pointer.vy - y * pointer.vx) / radius;
        spun += clamp(turned, -14, 14) * seconds * (pointer.held ? 9 : 2.5);
      }
      spun = clamp(spun * Math.exp(-0.9 * seconds), -9, 9);
      spin += spun * seconds;
      const goal = pointer.over ? clamp((pointer.x / columns) * 2 - 1, -1) : 0;
      tip += (goal - tip) * Math.min(1, seconds * 4);
    };
    const draw = (time) => {
      const seconds = clock(time);
      if (seconds) touch(time, seconds);
      const grown = unfold((time - 0.7) / 1.3);
      const yaw = clamp(
        Math.sin(time * 0.55) * 0.85 * (1 - 0.7 * Math.abs(tip)) + tip * 0.7,
        -0.95,
        0.95,
      );
      const turn = Math.PI / 4 + time * 0.16 + spin;
      const size = Math.max(0.01, radius * grown);
      const [c, s] = [Math.cos(turn), Math.sin(turn)];
      const narrow = Math.cos(yaw);
      const flash = ((time * 0.75) % 3.4) - 1.7;
      const ring = ((time * 0.4) % 1.6) * 1.6;
      for (let row = 0; row < rows; row++) {
        const moved = Math.floor(time * speeds[row]) + starts[row];
        for (let column = 0; column < columns; column++) {
          const at =
            (((moved + column) % flat.length) + flat.length) % flat.length;
          if (codes[at] === 32 && grown < 0) continue;
          const x = column + 0.5 - columns / 2;
          const y = (row + 0.5) * aspect - height / 2;
          // The clover turns around its vertical axis, with some perspective.
          const px = x / narrow / size;
          const near = 1 + px * Math.sin(yaw) * 0.28;
          const [u, v] = [px * near, (y / size) * near];
          const leaf =
            grown > 0
              ? leafLight(u * c + v * s, v * c - u * s, 4, 0.05)
              : undefined;
          const far = Math.hypot(x, y) / radius;
          let ripple = band(far - ring, 0.09) * smooth(2.6, 1, ring);
          for (const wave of waves) {
            const age = time - wave.start;
            const from = Math.hypot(x - wave.x, y - wave.y) / radius;
            ripple += 1.7 * band(from - age * 1.5, 0.12) * (1 - age / 2.2);
          }
          if (pointer.over)
            ripple +=
              1.1 *
              Math.exp(
                -(
                  ((column - pointer.x) ** 2 +
                    ((row + 0.5) * aspect - pointer.y) ** 2) /
                  (radius * 0.24) ** 2
                ),
              );
          const i = row * columns + column;
          const flicker =
            noiseAt(i + Math.floor(time * 2 + noiseAt(i) * 9) * 613) > 0.988
              ? 0.35
              : 0;
          if (leaf !== undefined && leaf > 0) {
            const shine = band(u + v * 0.8 - flash, 0.16);
            const value = clamp(leaf * 1.02 + 0.65 * shine + 0.3 * ripple);
            // A space would be a hole in the leaf.
            const tone = tones[at] === plain ? green : tones[at];
            grid.put(
              column,
              row,
              value,
              codes[at] === 32 ? 0 : codes[at],
              codes[at] === 32 ? green : tone,
            );
          } else if (leaf === undefined && codes[at] !== 32)
            grid.put(
              column,
              row,
              clamp(0.17 + 0.42 * ripple + flicker) *
                smooth(0, 0.8, time - noiseAt(row) * 0.4),
              codes[at],
              tones[at],
            );
        }
      }
    };
    return Object.assign(draw, { interactive: true });
  },
};
