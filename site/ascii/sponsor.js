import { green, plain } from "./grid.js";
import { leafLight } from "./leaf.js";
import { band, clamp, noiseAt, smooth, unfold } from "./math.js";
import {
  createHand,
  createRings,
  createSparks,
  playable,
  shineOn,
} from "./play.js";
import { rasterize } from "./solid.js";
import { motion } from "./stage.js";

// The name of a sponsor, growing over a row of clovers. Unlike the scenes in
// scenes/, it is not one of the animations at the top of the page, because its
// text can change while it plays.

const font = '700 100px "JetBrains Mono", Consolas, monospace';
// How long a cell takes to appear or to leave, at most.
const growing = 0.9;

/** Every way to write the words on up to three lines. */
function arrangements(words, lines = 3) {
  const all = [[words.join(" ")]];
  if (lines > 1)
    for (let i = 1; i < words.length; i++)
      for (const rest of arrangements(words.slice(i), lines - 1))
        all.push([words.slice(0, i).join(" "), ...rest]);
  return all;
}

/** Which cells the text fills, as large as it fits in the given cells. */
function letters(text, columns, rows, aspect) {
  const lineHeight = 98;
  return rasterize(columns, rows, (context) => {
    context.font = font;
    let best = { size: 0, lines: [] };
    for (const lines of arrangements(
      text.toUpperCase().split(/\s+/).slice(0, 6),
    )) {
      const widest = Math.max(
        ...lines.map((line) => context.measureText(line)?.width || 1),
      );
      const size = Math.min(
        columns / widest,
        (rows * aspect) / (lines.length * lineHeight),
      );
      if (size > best.size) best = { size, lines };
    }
    const { size, lines } = best;
    context.translate(columns / 2, rows / 2);
    context.scale(size, size / aspect);
    context.textAlign = "center";
    context.textBaseline = "middle";
    lines.forEach((line, i) =>
      context.fillText(line, 0, (i - (lines.length - 1) / 2) * lineHeight),
    );
  });
}

export function createSponsor(firstText) {
  let text = firstText;
  let version = 0;
  return {
    setText(next) {
      if (next === text) return;
      text = next;
      version++;
    },
    /** Draws the letters again, for example once their font has loaded. */
    redraw: () => version++,
    scene: {
      name: "Sponsor",
      seconds: 10,
      still: 4,
      create(grid, random) {
        const { columns, rows, aspect, height, light } = grid;
        const ground = Math.round(rows * 0.69);
        const inset = Math.round(columns * 0.05);
        const wide = columns - 2 * inset;
        const top = Math.round(rows * 0.08);
        const tall = Math.max(3, ground - top);
        const filled = new Uint8Array(light.length);
        // When a cell last began to grow or to leave.
        const changed = new Float32Array(light.length).fill(-99);
        let drawn = -1;
        function write(time) {
          const isLetter = letters(text, wide, tall, aspect);
          for (let row = 0; row < tall; row++)
            for (let column = 0; column < wide; column++) {
              const i = (row + top) * columns + column + inset;
              const now = isLetter(column, row) ? 1 : 0;
              if (now === filled[i]) continue;
              filled[i] = now;
              changed[i] = motion.allowed ? time : -99;
            }
          drawn = version;
        }
        const size = clamp(height * 0.11, 3, 14);
        const clovers = [];
        for (let x = size; x < columns; x += size * (1.5 + random()))
          clovers.push({
            x,
            size: size * (0.7 + 0.5 * random()),
            y: height * (0.84 + 0.07 * random()),
            hearts: random() < 0.22 ? 4 : 3,
            turn: random() * 6,
            start: random() * 1.6,
          });
        const hand = createHand(grid);
        const rings = createRings(grid);
        const sparks = createSparks(grid);
        const draw = (time) => {
          if (drawn !== version) write(time);
          for (let i = 0; i < light.length; i++) {
            const age = (time - changed[i]) / growing - noiseAt(i) * 0.6;
            const shown = clamp(age / 0.4);
            const amount = filled[i] ? shown : 1 - shown;
            if (changed[i] === -99 && !filled[i]) continue;
            if (amount <= 0) continue;
            const column = i % columns;
            const row = Math.floor(i / columns);
            const place = column / columns;
            const shine = band(
              place * 1.3 + row / rows / 3 - ((time * 0.45) % 2.6) + 0.3,
              0.08,
            );
            const wave = 0.08 * Math.cos(place * 8 - time * 1.4);
            // A cell flares up while it changes.
            const flare = amount < 1 ? 0.35 : 0;
            grid.put(
              column,
              row,
              clamp((0.78 + wave + 0.5 * shine + flare) * amount),
              0,
              plain,
            );
          }
          for (const clover of clovers) {
            const grown = unfold((time - clover.start) / 1.2);
            if (time <= clover.start) continue;
            const sway = Math.sin(time * 0.9 + clover.x * 0.12);
            // Clovers lean away from the hand.
            const near = hand.near(clover.x, clover.y, size * 2.5);
            const away = Math.sign(clover.x - hand.x) * near * size * 0.8;
            const x = clover.x + sway * size * 0.18 + away;
            const y = clover.y;
            for (let at = y; at < height; at += aspect)
              grid.put(
                Math.round(x + ((clover.x - x) * (at - y)) / (height - y)),
                Math.floor(at / aspect),
                0.28 * smooth(0, 0.6, time - clover.start),
                124,
              );
            const radius = clover.size * Math.max(0.05, grown);
            const angle = clover.turn + sway * 0.12;
            const [cos, sin] = [Math.cos(angle), Math.sin(angle)];
            const reach = Math.ceil(radius * 1.1);
            for (let row = 0; row < rows; row++) {
              const dy = ((row + 0.5) * aspect - y) / radius;
              if (Math.abs(dy) > 1.1) continue;
              for (
                let column = Math.floor(x - reach);
                column <= x + reach;
                column++
              ) {
                const dx = (column + 0.5 - x) / radius;
                const leaf = leafLight(
                  dx * cos + dy * sin,
                  dy * cos - dx * sin,
                  clover.hearts,
                  0.12,
                );
                if (leaf === undefined) continue;
                const lucky = clover.hearts === 4 ? 1.25 : 0.8;
                const shine = band(
                  column / columns - ((time * 0.35) % 1.8) + 0.3,
                  0.06,
                );
                grid.put(
                  column,
                  row,
                  leaf < 0 ? 0 : clamp(leaf * lucky + 0.35 * shine),
                  0,
                  green,
                );
              }
            }
          }
          shineOn(grid, hand, rings);
          sparks.draw();
        };
        return playable(grid, draw, (seconds, taps) => {
          for (const [x, y] of taps) sparks.burst(x, y);
          hand.move(seconds);
          rings.move(seconds, taps);
          sparks.move(seconds);
        });
      },
    },
  };
}
