import { createForm, createSet } from "../forms.js";
import { gold, green, plain, rose, sky, violet } from "../grid.js";
import { leafLight } from "../leaf.js";
import { band, clamp, noiseAt, smooth, unfold } from "../math.js";
import { createSparks, createSpin, playable } from "../play.js";

// What the laptop runs. Its colors are like those of an editor.
const lines = [
  "#include <stdio.h>",
  "",
  "int main(void) {",
  "  int leaves = 4;",
  "  while (leaves--)",
  '    puts("lucky");',
  "  return 0;",
  "}",
];
const words = [
  [/#include|\b(?:int|void|while|return)\b/g, sky],
  [/"[^"]*"|<[\w.]+>/g, gold],
  [/\b\d+\b/g, rose],
  [/\b(?:main|puts)\b/g, violet],
];
const tones = lines.map((line) => {
  const colors = Array(line.length).fill(plain);
  for (const [word, tone] of words)
    for (const { 0: text, index } of line.matchAll(word))
      colors.fill(tone, index, index + text.length);
  return colors;
});
const letters = lines.join("").length;

// The laptop opens once. Then it writes and runs its program again and again.
const opens = 1.5;
const round = 13;
const typed = 3.6;
const runs = 4.2;
const ends = 12.2;

// The base, the lid and the screen in it. The middle of the hinge is at 0, 0.
const deep = 1.1;
const tall = 1.26;
const thick = 0.045;
const frame = 0.075;

// A laptop opens and runs a program, and a clover grows out of its screen.
export const laptop = {
  seconds: opens + round,
  still: opens + 8,
  create(grid) {
    const { columns, rows, aspect, height } = grid;
    const size = Math.min(columns * 0.36, height * 0.41);
    const set = createSet(grid);
    const spacing = 0.62 / size;
    const mix = (from, to, part) => from + (to - from) * part;
    // A flat box. `top` colors its upper side and `under` the lower one.
    const slab = ([y0, y1], [z0, z1], top, under) => {
      const form = createForm(spacing);
      for (const [y, options] of [
        [y0, top],
        [y1, under],
      ])
        form.surface((u, v) => [u * 2 - 1, y, mix(z0, z1, v)], {
          ...options,
          open: true,
        });
      for (const z of [z0, z1])
        form.surface((u, v) => [u * 2 - 1, mix(y0, y1, v), z], {
          open: true,
          shade: 1.5,
        });
      for (const x of [-1, 1])
        form.surface((u, v) => [x, mix(y0, y1, v), mix(z0, z1, u)], {
          open: true,
          shade: 1.3,
        });
      return form.done();
    };
    const keyboard = (u, v) => {
      if (v > 0.62)
        return Math.abs(u - 0.5) < 0.17 && v > 0.67 && v < 0.94 ? 0.62 : 0.95;
      if (v < 0.1 || u < 0.06 || u > 0.94) return 0.95;
      const row = ((v - 0.1) / 0.52) * 5;
      const line = Math.floor(row);
      const key = ((u - 0.06) / 0.88) * 13 + line * 0.35;
      // The long key in the last line is the space bar.
      const space = line === 4 && Math.abs(u - 0.5) < 0.2;
      return row % 1 > 0.7 || (key % 1 > 0.74 && !space) ? 0.3 : 1.25;
    };
    const base = slab([0, 0.09], [0, deep], { shade: keyboard }, {});
    // The lid lies on the base here, so its lower side has the screen.
    const lid = slab(
      [-thick, 0],
      [0, tall],
      {
        shade: (u, v) => {
          const [x, y] = [(u * 2 - 1) / 0.3, ((v - 0.5) * tall) / 0.3];
          return (leafLight(x + y, x - y, 4) ?? 0) > 0 ? 2.2 : 0.8;
        },
      },
      {
        shade: (u, v) =>
          Math.abs(u - 0.5) > 0.5 - frame / 2 ||
          Math.abs(v - 0.5) > 0.5 - frame / tall
            ? 1.4
            : 0.3,
      },
    );
    const screen = new Uint8Array(columns * rows);
    const turner = createSpin(grid, { faces: true });
    const sparks = createSparks(grid, { fall: -6, life: 1.8 });
    let bloom;

    /** A clover with some depth, which turns around its upright axis. */
    const drawClover = (at, radius, spin, time) => {
      if (radius < 1) return;
      const [x0, y0] = [at.column + 0.5, (at.row + 0.5) * aspect];
      const [facing, side] = [Math.cos(spin), Math.sin(spin)];
      const wide = Math.sign(facing || 1) * Math.max(0.08, Math.abs(facing));
      const turn = Math.PI / 4 + Math.sin(time * 0.6) * 0.12;
      const [c, s] = [Math.cos(turn), Math.sin(turn)];
      const layers = 5;
      for (let layer = layers; layer >= 0; layer--) {
        const shift = side * 0.2 * (layer / layers) * -Math.sign(facing || 1);
        for (
          let row = Math.floor((y0 - radius * 1.2) / aspect);
          row <= (y0 + radius * 1.2) / aspect;
          row++
        )
          for (
            let column = Math.floor(x0 - radius * 1.3);
            column <= x0 + radius * 1.3;
            column++
          ) {
            const x = ((column + 0.5 - x0) / radius - shift) / wide;
            const y = ((row + 0.5) * aspect - y0) / radius;
            const leaf = leafLight(x * c + y * s, y * c - x * s, 4, 0.05);
            if (leaf === undefined) continue;
            const flash = band(x + y - ((time * 1.3) % 5) + 2.5, 0.16);
            const value = layer
              ? 0.3
              : 0.12 + leaf * (0.75 + 0.35 * Math.abs(facing)) + 0.55 * flash;
            grid.put(column, row, leaf < 0 ? 0 : clamp(value));
          }
      }
    };

    const draw = (time) => {
      const own = Math.max(0, time - opens) % round;
      const started = time > opens;
      const lifted = unfold(time / opens);
      // From lying on the base to a little more than upright.
      const angle = mix(0.02, 1.88, lifted);
      const [c, s] = [Math.cos(angle), Math.sin(angle)];
      const lidPose = [1, 0, 0, 0, 0, c, -s, 0, 0, s, c, 0];
      /** A place on the screen, `far` in front of it. */
      const onScreen = (x, along, far = 0) => [
        x,
        c * far - s * along,
        s * far + c * along,
      ];
      set.look({
        x: columns / 2,
        y: height * 0.655,
        size: size * smooth(-0.6, 0.7, time),
        time,
        pitch: 0.24 + turner.pitch * 0.6,
        yaw: Math.sin(time * 0.45) * 0.3 - 0.12 + turner.yaw,
        // The middle of the base stays where it is.
        z: -0.3,
      });
      const running = started
        ? smooth(runs, runs + 0.5, own) * smooth(ends, ends - 0.6, own)
        : 0;
      const awake = smooth(opens * 0.55, opens, time);
      const flash = started ? band(own - runs, 0.16) : 0;
      set.draw(base, undefined, {
        dim: 0.62,
        shine: 0.25,
        glow: 0.02 * awake + 0.06 * running,
      });
      set.draw(lid, lidPose);

      // The screen shines by itself. The text on it keeps to its cells.
      screen.fill(0);
      const across = Math.ceil(2 / spacing);
      const down = Math.ceil(tall / spacing);
      const faces =
        set.spot(onScreen(0, 0.6, 0.1)).depth >
        set.spot(onScreen(0, 0.6)).depth;
      if (faces && awake)
        for (let i = 0; i <= down; i++)
          for (let j = 0; j <= across; j++) {
            const x = mix(-1 + frame, 1 - frame, j / across);
            const along = mix(frame, tall - frame, i / down);
            const point = onScreen(x, along, 0.02);
            const { column, row } = set.spot(point);
            const cell = row * columns + column;
            if (column < 0 || row < 0 || column >= columns || row >= rows)
              continue;
            const ring = Math.hypot(x, along - tall / 2) - (own - runs) * 1.5;
            const wave = started && own > runs ? band(ring, 0.12) : 0;
            set.dot(
              point,
              clamp((0.07 + 0.3 * wave + 0.75 * flash) * awake),
              wave + flash > 0.3 ? 43 : 46,
              green,
            );
            if (grid.glyph[cell] === 46 || grid.glyph[cell] === 43)
              screen[cell] = 1;
          }
      const start = set.spot(onScreen(-0.84, tall - 0.17, 0.02));
      const end = set.spot(onScreen(-0.84, 0.12, 0.02));
      const step = Math.max(
        1,
        Math.floor((end.row - start.row) / (lines.length - 1)),
      );
      if (started) {
        let left = Math.floor(clamp((own - 0.3) / typed) * letters);
        const fade = 1 - 0.4 * running;
        let cursor = [start.column, start.row];
        lines.forEach((line, i) => {
          if (left < 0 || (!left && i)) return;
          const row = start.row + i * step;
          const count = Math.min(line.length, left);
          // Lines follow the slanted edge of the screen.
          const from = Math.round(
            mix(start.column, end.column, i / (lines.length - 1)),
          );
          for (let k = 0; k < count; k++)
            if (line[k] !== " " && screen[row * columns + from + k])
              grid.put(
                from + k,
                row,
                0.85 * fade * smooth(round, round - 0.5, own),
                line.charCodeAt(k),
                tones[i][k],
              );
          if (count || !i) cursor = [from + count, row];
          left -= line.length;
        });
        if (
          own < runs &&
          (own < typed || own % 0.6 < 0.35) &&
          screen[cursor[1] * columns + cursor[0]]
        )
          grid.put(...cursor, 1, 35);
      }

      // The clover comes out of the screen and floats before it.
      const grown = unfold((own - runs) / 1.3) * smooth(ends, ends - 0.7, own);
      if (!started || own < runs || grown < 0.05) return sparks.draw();
      // Beside the program, which stays readable.
      const middle = onScreen(
        0.45 * smooth(0, 1, grown),
        tall * 0.56 + Math.sin(time * 1.3) * 0.03,
        0.1 + 0.5 * smooth(0, 1, grown),
      );
      const at = set.spot(middle);
      bloom = { x: at.column, y: at.row * aspect };
      if (!faces) return;
      // Light that rises from the top of the screen, away from the program.
      for (let i = 0; i < 34; i++) {
        const life = (time * (0.25 + 0.2 * noiseAt(i)) + noiseAt(i + 50)) % 1;
        const x = (noiseAt(i + 90) - 0.5) * 1.8;
        set.dot(
          onScreen(
            x * (1 + life * 0.3),
            tall * (0.85 + 0.15 * noiseAt(i + 130)) + life * 0.45,
            0.05 + life * 0.9,
          ),
          (1 - life) * 0.9 * grown,
          i % 3 ? 46 : 43,
          i % 5 ? green : gold,
        );
      }
      // It whirls out and then only sways, so that its face stays in view.
      const spin =
        Math.sin(time * 0.9) * 0.55 +
        6.2832 * smooth(runs + 1.6, runs, own) +
        turner.yaw;
      drawClover(at, size * 0.54 * grown, spin, time);
      sparks.draw();
    };
    return playable(grid, draw, (seconds, taps) => {
      turner.move(seconds, taps);
      sparks.move(seconds);
      if (taps.length && bloom)
        sparks.burst(bloom.x, bloom.y, { many: 22, speed: size, wide: size });
    });
  },
};
