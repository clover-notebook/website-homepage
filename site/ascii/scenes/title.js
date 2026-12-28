import { green, plain } from "../grid.js";
import { band, clamp, noiseAt, smooth } from "../math.js";
import { clover, notebook } from "../shapes.js";
import { rasterize } from "../solid.js";
import { createAir, createHand, createRings, playable } from "../play.js";

const positions = [0, 102, 220, 322, 412, 510, 628, 746];

// The name in large letters. It condenses out of falling characters, and then
// ripples like cloth while light runs over it.
export const title = {
  seconds: 10,
  still: 4,
  create(grid) {
    const { columns, rows, aspect, height, light } = grid;
    const wide = Math.round(columns * 0.86);
    const line = (letters, width, across) => {
      const tall = Math.max(3, Math.round((across * 104) / width / aspect));
      const filled = rasterize(across, tall, (context) => {
        context.scale(across / width, tall / 104);
        context.translate(0, 2);
        for (const [x, path] of letters) {
          context.save();
          context.translate(x, 0);
          context.fill(new Path2D(path), "evenodd");
          context.restore();
        }
      });
      return { filled, tall, across };
    };
    const first = line(clover, 584, wide);
    const second = line(
      notebook.map((path, i) => [positions[i], path]),
      835,
      wide,
    );
    const gap = Math.max(1, Math.round(rows * 0.05));
    const top = Math.round((rows - first.tall - second.tall - gap) / 2);
    const left = Math.round((columns - wide) / 2);
    const hand = createHand(grid);
    const air = createAir(grid, { stiff: 46, damped: 0.3, most: 7 });
    const rings = createRings(grid);
    const reach = Math.min(columns, height) * 0.13;
    const draw = (time) => {
      for (let i = 0; i < light.length; i++) {
        const column = i % columns;
        const row = Math.floor(i / columns);
        const speed = 5 + noiseAt(column) * 14;
        const fall =
          (row + noiseAt(column + 99) * 200 - time * speed) % (rows * 1.6);
        const trail = 1 - ((fall + rows * 1.6) % (rows * 1.6)) / rows;
        if (trail > 0.55)
          grid.put(
            column,
            row,
            (trail - 0.5) * 0.35,
            33 + ((noiseAt(i + ((time * 6) | 0)) * 90) | 0),
          );
      }
      const draw = ({ filled, tall, across }, start, tone, delay) => {
        for (let y = 0; y < tall; y++)
          for (let x = 0; x < across; x++) {
            if (!filled(x, y)) continue;
            const place = x / across;
            const ahead =
              smooth(0, 1, time - delay - place * 0.9) -
              noiseAt(y * across + x);
            if (ahead < 0) continue;
            const wave = Math.sin(place * 7 - time * 1.7);
            // The letters are cloth, and the hand moves it.
            const from = [left + x + 0.5, (start + y + 0.5) * aspect];
            const [dx, dy] = air.at(...from);
            const row = Math.round(
              start + y + wave * rows * 0.018 + dy / aspect,
            );
            const touched = hand.near(...from, reach) * 0.4 + rings.at(...from);
            const shine = band(
              place * 1.4 + y / tall / 4 - ((time * 0.5) % 2.4) + 0.3,
              0.07,
            );
            grid.put(
              Math.round(left + x + dx),
              row,
              clamp(
                0.46 +
                  0.2 * Math.cos(place * 7 - time * 1.7) +
                  0.6 * shine +
                  touched +
                  (ahead < 0.15 ? 0.3 : 0),
              ),
              0,
              tone,
            );
          }
      };
      draw(first, top, plain, 0.2);
      draw(second, top + first.tall + gap, green, 0.7);
    };
    return playable(grid, draw, (seconds, taps) => {
      hand.move(seconds);
      air.move(seconds, taps);
      rings.move(seconds, taps);
    });
  },
};
