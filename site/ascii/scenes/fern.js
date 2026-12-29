import { band, clamp, smooth } from "../math.js";
import { createHand, createPulse, playable } from "../play.js";
import { spring } from "../touch.js";

const steps = 260;
const pairs = 12;

// A young fern unrolls, and its leaves open from the bottom up.
export const fern = {
  seconds: 12,
  still: 8,
  create(grid, random) {
    const { columns, aspect, height } = grid;
    const long = Math.min(height * 0.9, columns * 0.95);
    const way = random() < 0.5 ? 1 : -1;
    const dot = (x, y, value) =>
      grid.put(Math.round(x), Math.floor(y / aspect), value);
    const leaflet = (x, y, angle, length, light) => {
      const [c, s] = [Math.cos(angle), Math.sin(angle)];
      const wide = Math.min(length * 0.13, long * 0.017);
      for (let along = 0; along < length; along += 0.6) {
        const t = along / length;
        // Small teeth along both edges.
        const tooth = 0.72 + 0.28 * Math.abs(Math.sin(t * 16));
        const room = wide * Math.sin(Math.PI * (0.12 + 0.88 * t)) ** 0.6;
        for (let across = -room * tooth; across <= room * tooth; across += 0.6)
          dot(
            x + c * along - s * across,
            y + s * along + c * across + t * t * length * 0.12,
            clamp(
              light * (0.62 + 0.38 * t) - (Math.abs(across) < 0.5 ? 0.16 : 0),
              0.06,
            ),
          );
      }
    };
    const hand = createHand(grid);
    const lean = { at: 0, speed: 0 };
    // A tap rolls it up again.
    const rolls = createPulse(0.7, 0.2, 2.2);
    const draw = (time) => {
      const opened = smooth(0, 6.5, time) * 1.35 * (1 - 0.8 * rolls.at) - 0.12;
      const wind = Math.sin(time * 1.1) * 0.1 + lean.at;
      const spine = [];
      let x = columns / 2 - way * long * 0.16;
      let y = height;
      let angle = -Math.PI / 2 - way * 0.12;
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        spine.push({ x, y, angle });
        // The part that has not opened yet is still a tight spiral.
        const rolled = smooth(opened, opened + 0.22, t);
        const bend = 0.95 * t + wind * t + rolled * (9 + 26 * t);
        angle += (way * bend) / steps;
        x += (Math.cos(angle) * long) / steps;
        y += (Math.sin(angle) * long) / steps;
      }
      const flash = ((time * 0.32) % 1.6) - 0.2;
      for (let pair = pairs; pair > 0; pair--) {
        const t = 0.17 + (0.82 * pair) / pairs;
        const at = spine[Math.round(t * steps)];
        const open = smooth(0, 0.24, opened - t + 0.12);
        const length =
          long * 0.4 * (1 - t) ** 0.7 * smooth(0.05, 0.32, t) * open;
        if (length < 1.5) continue;
        const light = 0.62 + 0.38 * band(t - flash, 0.1);
        for (const side of [1, -1])
          leaflet(
            at.x,
            at.y,
            at.angle + side * (0.4 + 0.42 * open) + wind * 0.4,
            length,
            side * way > 0 ? light * 0.82 : light,
          );
      }
      for (let i = 0; i < steps; i++) {
        const t = i / steps;
        const thick = (1 - t) * long * 0.008 + 0.4;
        const { angle, x, y } = spine[i];
        for (let side = -thick; side <= thick; side += 0.6)
          dot(
            x - Math.sin(angle) * side,
            y + Math.cos(angle) * side,
            clamp(0.62 - (side / thick) * 0.2 + 0.4 * band(t - flash, 0.06)),
          );
      }
    };
    return playable(grid, draw, (seconds, taps, time) => {
      hand.move(seconds);
      rolls.move(seconds);
      if (taps.length && time > 3) rolls.start();
      const { pointer } = grid;
      const brushed = pointer.over ? pointer.vx / long : 0;
      lean.speed += way * clamp(brushed, -4, 4) * seconds * 9;
      const wish = (way * (hand.x - columns / 2) * hand.on) / columns;
      spring(lean, wish * 2.6, seconds, 26, 0.35);
      lean.at = clamp(lean.at, -1.3, 1.3);
    });
  },
};
