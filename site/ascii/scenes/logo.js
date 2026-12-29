import { green, plain } from "../grid.js";
import { clamp, smooth, unfold } from "../math.js";
import { letterC, smallHeart } from "../shapes.js";
import { drawSolid, extrude, rasterize } from "../solid.js";
import { createSpin, playable } from "../play.js";

// The logo of Clover as a solid object. Its hearts arrive after the C.
export const logo = {
  seconds: 11,
  still: 3.4,
  create(grid, random) {
    const { columns, rows, height } = grid;
    const size = Math.min(columns * 0.46, height * 0.47);
    const tall = Math.round((size * 2 * 0.78) / 0.6);
    const wide = Math.round(tall * 0.8);
    const fill = (path, prepare) =>
      rasterize(wide, tall, (context) => {
        context.scale(tall / 1000, tall / 1000);
        prepare?.(context);
        context.fill(new Path2D(path));
      });
    const c = extrude([[fill(letterC), plain]], wide, tall, 0.15);
    const hearts = [0, 1, 2, 3].map((quarter) =>
      extrude(
        [
          [
            fill(smallHeart, (context) => {
              context.translate(520, 500);
              context.rotate((quarter * Math.PI) / 2);
            }),
            green,
          ],
        ],
        wide,
        tall,
        0.17,
      ),
    );
    const depths = new Float32Array(columns * rows);
    const direction = random() < 0.5 ? 1 : -1;
    const turner = createSpin(grid, { faces: true, push: 11 });
    const draw = (time) => {
      depths.fill(-Infinity);
      const view = {
        x: columns / 2,
        y: height * 0.48,
        spin:
          direction *
            (Math.sin(time * 0.75) * 0.5 + 5 * (1 - smooth(0, 1.6, time))) +
          turner.yaw,
        tilt: Math.sin(time * 0.6) * 0.2 - turner.pitch,
        time,
      };
      drawSolid(grid, depths, c.value, {
        ...view,
        size: size * unfold(time / 1.2),
      });
      hearts.forEach((points, i) => {
        const grown = clamp((time - 1.1 - i * 0.18) / 0.7);
        if (grown)
          drawSolid(grid, depths, points.value, {
            ...view,
            size: size * unfold(grown),
          });
      });
    };
    return playable(grid, draw, (seconds, taps) => {
      turner.move(seconds, taps);
    });
  },
};
