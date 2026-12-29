import { plain } from "../grid.js";
import { leafLight } from "../leaf.js";
import { band, clamp, noiseAt, smooth } from "../math.js";
import { createHand, createRings, playable, shineOn } from "../play.js";

const code = (character) => character.charCodeAt(0);

// A processor. Signals run along its wires and feed the clover inside.
export const chip = {
  seconds: 11,
  still: 4,
  create(grid, random) {
    const { columns, rows, aspect, height } = grid;
    const cx = Math.floor(columns / 2);
    const cy = Math.floor(rows / 2);
    const half = Math.round(Math.min(columns * 0.24, height * 0.31));
    const tall = Math.round(half / aspect);
    const wires = [];
    // A wire leaves a pin, bends once and runs to the edge.
    const wire = (x, y, dx, dy, bend, straight) => {
      const cells = [];
      const push = (ax, ay, character) => {
        x += ax;
        y += ay;
        cells.push([x, y, code(character)]);
      };
      const along = dx ? "-" : "|";
      for (let i = 0; i < straight; i++) push(dx, dy, along);
      const slope =
        (dx || Math.sign(bend)) * (dy || Math.sign(bend)) > 0 ? "\\" : "/";
      for (let i = 0; i < Math.abs(bend); i++)
        push(dx || Math.sign(bend), dy || Math.sign(bend), slope);
      while (
        x > 0 &&
        y > 0 &&
        x < columns - 1 &&
        y < rows - 1 &&
        cells.length < 200
      )
        push(dx, dy, along);
      wires.push({
        cells,
        speed: 14 + random() * 26,
        phase: random(),
        inward: random() < 0.6,
      });
    };
    for (let i = -tall + 1; i < tall; i += 2)
      for (const side of [-1, 1])
        wire(
          cx + side * (half + 1),
          cy + i,
          side,
          0,
          Math.round(i * 0.8),
          3 + Math.round((tall - Math.abs(i)) * 1.2),
        );
    for (let i = -half + 3; i < half - 1; i += 4)
      for (const side of [-1, 1])
        wire(
          cx + i,
          cy + side * (tall + 1),
          0,
          side,
          Math.round(i * 0.5),
          1 + Math.round((half - Math.abs(i)) * 0.18),
        );

    const hand = createHand(grid);
    const rings = createRings(grid, { speed: 0.6, wide: 0.05 });
    const reach = half * 0.42;
    const draw = (time) => {
      const powered = smooth(0.2, 1.6, time);
      for (const { cells, speed, phase, inward } of wires) {
        const length = cells.length;
        const pulse = ((time * speed) / 60 + phase) % 1.3;
        cells.forEach(([x, y, character], i) => {
          const at = inward ? 1 - i / length : i / length;
          if (i / length > powered * 1.1) return;
          const behind = pulse - at;
          const place = [x + 0.5, (y + 0.5) * aspect];
          const touched = hand.near(...place, reach) + rings.at(...place);
          const signal = behind >= 0 ? Math.exp(-behind * 14) : 0;
          const glow = Math.min(1, signal + touched);
          grid.put(
            x,
            y,
            0.16 + 0.84 * glow,
            glow > 0.75 ? code("@") : i === length - 1 ? code("o") : character,
          );
        });
      }
      const beat = 0.5 + 0.5 * Math.sin(time * 3);
      for (let y = -tall; y <= tall; y++)
        for (let x = -half; x <= half; x++) {
          const border = Math.abs(y) === tall || Math.abs(x) === half;
          const corner = Math.abs(y) === tall && Math.abs(x) === half;
          if (border) {
            const run = band(
              Math.sin(Math.atan2(y * aspect, x) - time * 1.8) - 1,
              0.12,
            );
            grid.put(
              cx + x,
              cy + y,
              0.5 + 0.5 * run,
              code(corner ? "+" : Math.abs(y) === tall ? "=" : "|"),
              plain,
            );
            continue;
          }
          const angle = Math.PI / 4;
          const size = half * 0.86 * (1 + 0.025 * beat);
          const [c, s] = [Math.cos(angle) / size, Math.sin(angle) / size];
          const leaf = leafLight(
            x * c + y * aspect * s,
            y * aspect * c - x * s,
            4,
            0.06,
          );
          const cell = (y + tall) * 400 + x + half;
          if (leaf === undefined) {
            // The bits around the clover change all the time.
            const bit = noiseAt(
              cell + Math.floor(time * 5 + noiseAt(cell) * 9) * 31,
            );
            const place = [cx + x + 0.5, (cy + y + 0.5) * aspect];
            const touched = hand.near(...place, reach) + rings.at(...place);
            grid.put(
              cx + x,
              cy + y,
              clamp(
                (bit > 0.5 ? 0.2 : 0.11) + touched * (bit > 0.5 ? 0.8 : 0.3),
              ),
              bit > 0.5 ? 49 : 48,
            );
          } else {
            const ring = band(
              Math.hypot(x, y * aspect) / half - ((time * 0.7) % 1.6),
              0.09,
            );
            grid.put(
              cx + x,
              cy + y,
              leaf < 0
                ? 0
                : clamp(leaf * (0.65 + 0.35 * beat) + 0.5 * ring) * powered,
            );
          }
        }
      shineOn(grid, hand, rings, { strong: 0.25 });
    };
    return playable(grid, draw, (seconds, taps) => {
      hand.move(seconds);
      rings.move(seconds, taps);
    });
  },
};
