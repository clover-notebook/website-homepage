import { green, plain } from "../grid.js";
import { leafLight } from "../leaf.js";
import { band, clamp, unfold } from "../math.js";
import {
  createHand,
  createRings,
  createSpin,
  playable,
  shineOn,
} from "../play.js";

const code = (character) => character.charCodeAt(0);
// The program that is typed first. It really prints what the terminal shows.
const program = `#include <stdio.h>

int main(void) {
    int leaves = 4;
    for (int i = 1; i <= leaves; i++)
        printf("Leaf %d, ", i);
    puts("lucky!");
    return 0;
}`;
const lines = program.split("\n");
const typing = 4.4;
// The commands follow. When each line starts, how long it takes, its color.
const built = 5.2;
const script = [
  [5.4, 0.9, "$ clang leaf.c -o leaf", plain],
  [6.8, 0.5, "$ ./leaf", plain],
  [7.5, 0.4, "Leaf 1, Leaf 2, Leaf 3, Leaf 4, lucky!", 0],
];
const grows = 7.9;
/** Words of the language and texts are green, like in an editor. */
const tones = lines.map((line) => {
  const colors = Array(line.length).fill(plain);
  for (const word of line.matchAll(
    /"[^"]*"|#include|<\w+\.h>|\b(?:int|void|for|return|\d+)\b/g,
  ))
    colors.fill(green, word.index, word.index + word[0].length);
  return colors;
});

// A terminal in which a program is written, built and run.
export const terminal = {
  seconds: 15,
  still: 11,
  create(grid) {
    const { aspect, whole } = grid;
    const wide = Math.min(
      whole.columns - 2,
      Math.round(whole.rows * aspect * 1.4),
      74,
    );
    const tall = Math.min(whole.rows - 2, Math.round((wide * 0.72) / aspect));
    const left = whole.left + Math.floor((whole.columns - wide) / 2);
    const top = whole.top + Math.floor((whole.rows - tall) / 2);
    const hand = createHand(grid);
    const rings = createRings(grid, { wide: 0.07 });
    const turner = createSpin(grid);
    const draw = (time) => {
      const opened = unfold(time / 0.5);
      const middle = top + tall / 2;
      for (let y = 0; y < tall; y++)
        for (let x = 0; x < wide; x++) {
          const row = Math.round(middle + (top + y - middle) * opened);
          const border =
            !y || y === tall - 1 || !x || x === wide - 1 || y === 2;
          const corner =
            (!y || y === tall - 1 || y === 2) && (!x || x === wide - 1);
          const run = band(
            ((x + y * aspect) / (wide + tall * aspect)) * 1.2 -
              ((time * 0.45) % 1.8),
            0.05,
          );
          if (border)
            grid.put(
              left + x,
              row,
              0.42 + 0.58 * run,
              code(corner ? "+" : !x || x === wide - 1 ? "|" : "-"),
              0,
            );
          else
            grid.put(
              left + x,
              row,
              y === 1 ? 0.03 + run * 0.4 : 0.03 + run * 0.12,
              46,
            );
        }
      const write = (text, x, y, value, tone) => {
        if (y >= tall - 1) return;
        for (let i = 0; i < text.length && x + i < wide - 1; i++)
          grid.put(
            left + x + i,
            top + y,
            text[i] === " " ? 0 : value,
            code(text[i]),
            tone[i] ?? tone,
          );
      };
      if (time < 0.5) return;
      write("(x) (-) (+)   leaf.c", 2, 1, 0.6, plain);
      let last = [2, 4];
      if (time < built) {
        // An editor with line numbers. Nothing behind the code distracts.
        let left = Math.floor(clamp((time - 0.6) / typing) * program.length);
        for (const [i, line] of lines.entries()) {
          if (left < 0) break;
          const shown = line.slice(0, left);
          write(" ".repeat(wide - 3), 2, 4 + i, 0, plain);
          write(String(i + 1), 2, 4 + i, 0.35, plain);
          write(shown, 5, 4 + i, 0.9, tones[i]);
          last = [5 + shown.length, 4 + i];
          left -= line.length + 1;
        }
      } else
        script.forEach(([start, takes, text, tone], line) => {
          const typed = Math.floor(clamp((time - start) / takes) * text.length);
          if (!typed) return;
          write(" ".repeat(wide - 3), 2, 4 + line, 0, plain);
          write(text.slice(0, typed), 2, 4 + line, 0.9, tone);
          last = [2 + typed, 4 + line];
        });
      // The program draws a clover in the rest of the window.
      const from = 8;
      const room = tall - from - 1;
      const radius =
        Math.min((room * aspect) / 2, wide * 0.42) * unfold((time - grows) / 1);
      if (time > grows && radius > 1) {
        const cx = wide / 2;
        const cy = (from + room / 2) * aspect;
        const turn = Math.PI / 4 + (time - grows) * 0.5 + turner.yaw;
        const [c, s] = [Math.cos(turn) / radius, Math.sin(turn) / radius];
        for (let y = from; y < tall - 1; y++)
          for (let x = 1; x < wide - 1; x++) {
            const dx = x + 0.5 - cx;
            const dy = (y + 0.5) * aspect - cy;
            const leaf = leafLight(dx * c + dy * s, dy * c - dx * s, 4);
            const flash = band(
              (dx + dy) / radius - ((time * 1.2) % 4) + 2,
              0.18,
            );
            if (leaf !== undefined && leaf > 0)
              grid.put(left + x, top + y, clamp(leaf + 0.6 * flash));
          }
      }
      if (time % 1 < 0.55)
        grid.put(left + last[0], top + last[1], 0.9, 64, plain);
      shineOn(grid, hand, rings, { reach: 0.16 });
    };
    return playable(grid, draw, (seconds, taps) => {
      hand.move(seconds);
      rings.move(seconds, taps);
      turner.move(seconds, taps);
    });
  },
};
