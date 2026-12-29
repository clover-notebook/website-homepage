import { plain } from "../grid.js";
import { leafLight } from "../leaf.js";
import { band, clamp, smooth } from "../math.js";
import { playable } from "../play.js";

// Gears of rusty iron turn each other. The largest carries a clover.
export const gears = {
  seconds: 11,
  still: 3,
  create(grid) {
    const { columns, rows, aspect, height } = grid;
    const size = Math.min(columns * 0.26, height * 0.36);
    // Teeth decide the size, or they would not mesh.
    const teeth = [14, 9, 7];
    const radius = teeth.map((n) => (n / 14) * size);
    const middle = { x: columns * 0.44, y: height * 0.55 };
    const beside = (from, i, other, angle) => ({
      x: from.x + Math.cos(angle) * (radius[i] + radius[other]),
      y: from.y + Math.sin(angle) * (radius[i] + radius[other]),
    });
    const angles = [-0.62, 2.75];
    const places = [
      middle,
      beside(middle, 0, 1, angles[0]),
      beside(middle, 0, 2, angles[1]),
    ];
    // How far the hand has turned the largest gear, and how fast it turns it.
    const crank = { at: 0, speed: 0 };
    const turns = [0, 1, 2].map((i) => (time) => {
      const own = time * 0.5 + crank.at;
      if (!i) return own;
      const at = angles[i - 1];
      const n = teeth[i];
      // A tooth of one meets a gap of the other.
      return at + Math.PI + Math.PI / n - ((own - at) * teeth[0]) / n;
    });
    const draw = (time) => {
      const shown = smooth(0, 1, time);
      for (let row = 0; row < rows; row++)
        for (let column = 0; column < columns; column++) {
          for (let i = 0; i < 3; i++) {
            const x = column + 0.5 - places[i].x;
            const y = (row + 0.5) * aspect - places[i].y;
            const r = Math.hypot(x, y);
            const R = radius[i];
            const tooth = Math.max(1.6, R * (1.7 / teeth[i]));
            if (r > R + tooth) continue;
            const angle = Math.atan2(y, x) - turns[i](time);
            const profile = clamp(Math.cos(angle * teeth[i]) * 2.2, -1, 1);
            const edge = R + profile * tooth * 0.85;
            if (r > edge) continue;
            // Brushed metal: two bright cones that stay while the gear turns.
            const facing = Math.atan2(y, x);
            const metal =
              0.5 +
              0.5 * Math.cos(2 * (facing + 0.9 + 0.25 * Math.sin(time * 0.7)));
            const rim = r > edge - 1.6;
            const ring = R * 0.74;
            let value = 0.14 + 0.36 * metal ** 2;
            if (rim) value += 0.42;
            if (r < ring) {
              const inner = R * (i ? 0.3 : 0.66);
              const spoke = Math.abs(Math.sin((angle * 5) / 2)) * r < R * 0.13;
              if (i && r > inner && !spoke) continue;
              value *= i ? 0.85 : 0.35;
              if (Math.abs(r - ring) < 1.2) value += 0.2;
              if (!i) {
                const [c, s] = [Math.cos(-angle), Math.sin(-angle)];
                const leaf = leafLight(
                  (r / inner) * c,
                  (r / inner) * s,
                  4,
                  0.05,
                );
                if (leaf !== undefined) {
                  const flash = band(
                    ((x + y) / R + 1.4) / 2.8 - ((time * 0.4) % 1.5),
                    0.06,
                  );
                  grid.put(
                    column,
                    row,
                    leaf < 0 ? 0 : clamp(leaf * 1.05 + flash * 0.6) * shown,
                  );
                  continue;
                }
              } else if (r < R * 0.12) continue;
            }
            grid.put(column, row, clamp(value) * shown, 0, plain);
          }
        }
      // Sparks where the teeth meet.
      const wild = clamp(Math.abs(crank.speed) / 6);
      for (let i = 0; i < 26 + wild * 60; i++) {
        const life = (time * 1.1 + i * 0.137) % 1;
        const at = angles[i % 2];
        const from = {
          x: middle.x + Math.cos(at) * radius[0],
          y: middle.y + Math.sin(at) * radius[0],
        };
        const way = i * 2.4;
        const reach = size * (0.45 + 0.5 * wild);
        grid.put(
          Math.round(from.x + Math.cos(way) * life * reach),
          Math.floor(
            (from.y +
              Math.sin(way) * life * reach * 0.67 +
              life * life * size * 0.4) /
              aspect,
          ),
          (1 - life) * shown,
          i % 3 ? 46 : 42,
        );
      }
    };
    return playable(grid, draw, (seconds, taps) => {
      const { pointer } = grid;
      const push = (x, y, vx, vy, strength) => {
        const i = places.findIndex(
          (place, i) => Math.hypot(x - place.x, y - place.y) < radius[i] * 1.12,
        );
        if (i < 0) return;
        const [dx, dy] = [x - places[i].x, y - places[i].y];
        const far = Math.max(radius[i] * 0.4, Math.hypot(dx, dy));
        const own = (dx * vy - dy * vx) / far ** 2;
        const wanted = i ? (-own * teeth[i]) / teeth[0] : own;
        crank.speed += (clamp(wanted, -9, 9) - crank.speed) * strength;
      };
      if (
        pointer.held ||
        (pointer.over && Math.hypot(pointer.vx, pointer.vy) > 15)
      )
        push(
          pointer.x,
          pointer.y,
          pointer.vx,
          pointer.vy,
          1 - Math.exp(-seconds * (pointer.held ? 18 : 3)),
        );
      else crank.speed *= Math.exp(-seconds * 0.9);
      for (const [x] of taps) crank.speed += x < middle.x ? -6 : 6;
      crank.speed = clamp(crank.speed, -12, 12);
      crank.at += crank.speed * seconds;
    });
  },
};
