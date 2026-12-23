import { plain } from "../grid.js";
import { leafLight } from "../leaf.js";
import { band, clamp, unfold } from "../math.js";

const code = (character) => character.charCodeAt(0);
// When each line starts, how long it takes to type, and its color.
const script = [
  [0.4, 1.2, "$ clang leaf.c -o leaf", plain],
  [1.9, 1.3, "[====================] 100%", 0],
  [3.4, 0.6, "$ ./leaf", plain],
  [4.2, 0.2, "Growing 4 leaves...", 0],
];

// A terminal in which a program is written, built and run.
export const terminal = {
  name: "Terminal",
  seconds: 11,
  still: 7,
  create(grid) {
    const { columns, rows, aspect } = grid;
    const wide = Math.min(columns - 4, Math.round(rows * aspect * 1.45));
    const tall = Math.min(rows - 2, Math.round((wide * 0.72) / aspect));
    const left = Math.floor((columns - wide) / 2);
    const top = Math.floor((rows - tall) / 2);
    return (time) => {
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
        for (let i = 0; i < text.length && x + i < wide - 1; i++)
          grid.put(
            left + x + i,
            top + y,
            text[i] === " " ? 0 : value,
            code(text[i]),
            tone,
          );
      };
      if (time < 0.5) return;
      write("(x) (-) (+)   leaf.c", 2, 1, 0.6, plain);
      let last = [2, 4];
      script.forEach(([start, takes, text, tone], line) => {
        const typed = Math.floor(clamp((time - start) / takes) * text.length);
        if (!typed) return;
        write(text.slice(0, typed), 2, 4 + line, 0.8, tone);
        last = [2 + typed, 4 + line];
      });
      // The program draws a clover in the rest of the window.
      const from = 9;
      const room = tall - from - 1;
      const radius =
        Math.min((room * aspect) / 2, wide * 0.42) * unfold((time - 4.6) / 1);
      if (time > 4.6 && radius > 1) {
        const cx = wide / 2;
        const cy = (from + room / 2) * aspect;
        const turn = Math.PI / 4 + (time - 4.6) * 0.5;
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
    };
  },
};
