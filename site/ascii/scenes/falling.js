import { leafLight } from "../leaf.js";
import { band, clamp, smooth } from "../math.js";
import { createHand, playable } from "../play.js";

// Clovers drift down and tumble at different distances. Each one flashes when
// its face catches the light.
export const falling = {
  seconds: 10,
  still: 3,
  create(grid, random) {
    const { columns, rows, aspect, height } = grid;
    const count = clamp(Math.round((columns * height) / 1150), 12, 40);
    const largest = Math.min(29, columns * 0.15);
    const clovers = Array.from({ length: count }, (_, i) => {
      // Sorted from far to near, so near ones cover far ones.
      const near = (i + 1) / count;
      return {
        near,
        x: ((i * 0.618 + random() * 0.15) % 1) * columns,
        y: random(),
        radius: largest * (0.22 + 0.78 * near ** 1.8),
        hearts: random() < 0.6 ? 4 : 3,
        fall: 0.045 + 0.075 * near,
        spin: (random() - 0.5) * 1.1,
        flip: 0.7 + random() * 0.9,
        phase: random() * 6.28,
        at: [0, 0],
      };
    });
    const hand = createHand(grid);
    for (const clover of clovers)
      Object.assign(clover, { px: 0, py: 0, vx: 0, vy: 0, turned: 0, rush: 0 });
    const draw = (time) => {
      const arrived = smooth(0, 1.4, time);
      for (const c of clovers) {
        const { near, phase } = c;
        const radius = c.radius;
        const span = height + radius * 2;
        const y = ((c.y + time * c.fall) % 1) * span - radius + c.py;
        const x = c.x + Math.sin(time * 0.7 + phase) * (3 + near * 6) + c.px;
        c.at = [x, y];
        // A flat leaf, turned in space. Undo the turn for every cell.
        const a = Math.sin(time * c.flip + phase) * 1.15;
        const b = Math.cos(time * c.flip * 0.8 + phase * 2) * 0.95;
        const turn = phase + time * c.spin + c.turned;
        const [ca, sa] = [Math.cos(a), Math.sin(a)];
        const [cb, sb] = [Math.cos(b), Math.sin(b)];
        const [ct, st] = [Math.cos(turn) / radius, Math.sin(turn) / radius];
        const facing = ca * cb;
        const flash = band(Math.hypot(sa * cb + 0.25, sb - 0.2), 0.24);
        const top = Math.max(0, Math.floor((y - radius) / aspect));
        const bottom = Math.min(rows - 1, Math.floor((y + radius) / aspect));
        const left = Math.max(0, Math.floor(x - radius));
        const right = Math.min(columns - 1, Math.ceil(x + radius));
        for (let row = top; row <= bottom; row++) {
          const dy = ((row + 0.5) * aspect - y) / cb;
          for (let column = left; column <= right; column++) {
            const dx = (column + 0.5 - x - dy * sa * sb) / ca;
            const light = leafLight(
              dx * ct + dy * st,
              dy * ct - dx * st,
              c.hearts,
              1.6 / radius,
            );
            if (light === undefined) continue;
            const shade = (0.4 + 0.75 * near) * (0.55 + 0.45 * facing);
            grid.put(
              column,
              row,
              light < 0
                ? 0
                : clamp(light * shade + flash * near * 0.55) * arrived,
            );
          }
        }
      }
    };
    return playable(grid, draw, (seconds, taps) => {
      hand.move(seconds);
      const { pointer } = grid;
      for (const clover of clovers) {
        const [dx, dy] = [clover.at[0] - hand.x, clover.at[1] - hand.y];
        const far = Math.hypot(dx, dy) || 1;
        const near = hand.near(...clover.at, clover.radius + 10);
        // The hand pushes them aside and takes them along.
        const aside = near * seconds * 150;
        const along = near * seconds * 2.5;
        clover.vx += (dx / far) * aside + pointer.vx * along;
        clover.vy += (dy / far) * aside + pointer.vy * along;
        clover.rush += near * seconds * (pointer.vx + pointer.vy) * 0.25;
        for (const [x, y] of taps) {
          const [ax, ay] = [clover.at[0] - x, clover.at[1] - y];
          const away = Math.hypot(ax, ay) || 1;
          const force = 85 * Math.exp(-((away / (columns * 0.3)) ** 2));
          clover.vx += (ax / away) * force;
          clover.vy += (ay / away) * force;
          clover.rush += (force / 12) * Math.sign(clover.spin);
        }
        clover.vx = clamp(clover.vx, -160, 160);
        clover.vy = clamp(clover.vy, -160, 160);
        clover.rush = clamp(clover.rush, -9, 9) * Math.exp(-seconds * 1.2);
        // Then they drift back to where they would be.
        const slower = Math.exp(-seconds * 1.8);
        clover.vx = (clover.vx - clover.px * 2.5 * seconds) * slower;
        clover.vy = (clover.vy - clover.py * 2.5 * seconds) * slower;
        clover.px += clover.vx * seconds;
        clover.py += clover.vy * seconds;
        clover.turned += clover.rush * seconds;
      }
    });
  },
};
