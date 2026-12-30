import { cream, gold, green, sky } from "../grid.js";
import { drawLeaf } from "../forms.js";
import { band, clamp, noiseAt, smooth } from "../math.js";
import { createHand, createSparks, playable } from "../play.js";
import { ball, eachIn, lay, steady, stroke } from "../strokes.js";

// A web full of dew. A hand pulls its threads, and the spider comes to see.
export const spiderWeb = {
  seconds: 13,
  still: 3,
  create(grid, random) {
    const { columns, height, aspect, pointer } = grid;
    const size = Math.min(columns * 0.47, height * 0.47);
    const [cx, cy] = [columns / 2, height * 0.48];
    const spokes = 14;
    const rings = Math.round(clamp(size / 4.6, 6, 11));
    // The ends of the web reach the branches around it.
    const angles = Array.from(
      { length: spokes },
      (_, i) => ((i + (random() - 0.5) * 0.45) / spokes) * 6.2832,
    );
    const reach = Array.from(
      { length: spokes },
      () => size * (0.9 + 0.12 * random()),
    );
    const knots = [];
    for (let ring = 0; ring <= rings; ring++)
      for (let i = 0; i < spokes; i++) {
        const part = (ring + 0.55) / (rings + 0.55);
        const far = reach[i] * part ** 0.92;
        knots.push({
          homeX: cx + Math.cos(angles[i]) * far,
          homeY: cy + Math.sin(angles[i]) * far,
          dx: 0,
          dy: 0,
          vx: 0,
          vy: 0,
          fixed: ring === rings,
          drop: random(),
        });
      }
    const knot = (ring, i) => knots[ring * spokes + ((i + spokes) % spokes)];
    const at = ({ homeX, homeY, dx, dy }) => [homeX + dx, homeY + dy];
    const hand = createHand(grid);
    const sparks = createSparks(grid, {
      fall: 60,
      life: 1,
      codes: [111, 39, 46],
    });
    const spider = {
      x: cx,
      y: cy,
      goalX: cx,
      goalY: cy,
      step: 0,
      turn: 1.57,
      stays: 0,
    };
    let carried;
    let now = 0;
    const nearest = (x, y, most) => {
      let best;
      let least = most;
      for (const one of knots) {
        const [px, py] = at(one);
        const far = Math.hypot(px - x, py - y);
        if (one.fixed || far >= least) continue;
        least = far;
        best = one;
      }
      return best;
    };
    const move = steady((seconds) => {
      now += seconds;
      const breeze = Math.sin(now * 1.1) * size * 0.05;
      const drag = Math.exp(-seconds * 1.9);
      for (let ring = 0; ring < rings; ring++)
        for (let i = 0; i < spokes; i++) {
          const one = knot(ring, i);
          if (one === carried) {
            const far =
              Math.hypot(pointer.x - one.homeX, pointer.y - one.homeY) || 1;
            const part = Math.min(1, (size * 0.5) / far);
            one.vx = one.vy = 0;
            one.dx += ((pointer.x - one.homeX) * part - one.dx) * 0.3;
            one.dy += ((pointer.y - one.homeY) * part - one.dy) * 0.3;
            continue;
          }
          // Threads pull a knot toward the middle of its neighbors.
          const around = [
            knot(ring + 1, i),
            knot(ring, i - 1),
            knot(ring, i + 1),
            ring ? knot(ring - 1, i) : knot(0, i + spokes / 2),
          ];
          let [mx, my] = [0, 0];
          for (const other of around) {
            mx += other.dx / 4;
            my += other.dy / 4;
          }
          let fx =
            (mx - one.dx) * 520 -
            one.dx * 14 +
            breeze * Math.sin(one.homeX * 0.09 + now * 2) * 6;
          let fy = (my - one.dy) * 520 - one.dy * 14 + breeze * 2;
          const near = hand.near(
            one.homeX + one.dx,
            one.homeY + one.dy,
            size * 0.14,
          );
          if (near && !carried) {
            fx += clamp(pointer.vx, -200, 200) * near * 7;
            fy += clamp(pointer.vy, -200, 200) * near * 7;
          }
          one.vx = (one.vx + fx * seconds) * drag;
          one.vy = (one.vy + fy * seconds) * drag;
        }
      for (const one of knots) {
        if (one.fixed || one === carried) continue;
        one.dx = clamp(one.dx + one.vx * seconds, -size, size);
        one.dy = clamp(one.dy + one.vy * seconds, -size, size);
      }
      // The spider walks where something moved, and later back.
      spider.stays -= seconds;
      if (spider.stays < 0) [spider.goalX, spider.goalY] = [cx, cy];
      const [dx, dy] = [spider.goalX - spider.x, spider.goalY - spider.y];
      const far = Math.hypot(dx, dy);
      if (far > 1) {
        const quick = Math.min(far, size * 0.6 * seconds);
        spider.x += (dx / far) * quick;
        spider.y += (dy / far) * quick;
        spider.step += quick;
        const off = Math.atan2(dy, dx) - spider.turn;
        spider.turn += Math.atan2(Math.sin(off), Math.cos(off)) * 0.12;
      }
    });

    const leaves = Array.from({ length: 16 }, (_, i) => {
      const angle = (i / 16) * 6.2832 + random() * 0.2;
      return {
        x: cx + Math.cos(angle) * Math.min(columns * 0.53, size * 1.5),
        y: cy + Math.sin(angle) * height * 0.53,
        r: size * (0.13 + 0.1 * random()),
        turn: random() * 6,
        hearts: random() < 0.2 ? 4 : 3,
      };
    });
    const draw = (time) => {
      const shown = smooth(0, 1.6, time);
      eachIn(
        grid,
        cx - size * 0.3,
        cy - size * 0.35,
        columns * 0.6,
        height * 0.6,
        (u, v, column, row) => {
          const value =
            0.13 * (1 - Math.hypot(u, v)) +
            0.03 * noiseAt(row * columns + column);
          if (value > 0.05 && noiseAt(row * columns + column + 7) < 0.6)
            grid.put(column, row, value * shown, 46, sky);
        },
      );
      const flash = ((time * 0.5) % 3.2) - 1.3;
      const light = (x, y) =>
        0.55 * band((x - cx + (y - cy) * 0.7) / size - flash, 0.16) +
        0.5 * hand.near(x, y, size * 0.22);
      for (let i = 0; i < spokes; i++) {
        let from = [cx, cy];
        const middle = knot(0, i);
        from = [cx + middle.dx, cy + middle.dy];
        for (let ring = 0; ring <= rings; ring++) {
          const to = at(knot(ring, i));
          if (ring / rings < shown) stroke(grid, from, to, 0.34 + light(...to));
          from = to;
        }
        // The last thread goes on to the leaves.
        const [x, y] = at(knot(rings, i));
        stroke(
          grid,
          [x, y],
          [cx + (x - cx) * 1.5, cy + (y - cy) * 1.5],
          0.3 * shown,
        );
      }
      for (let ring = 0; ring < rings; ring++) {
        if (ring / rings > shown) break;
        for (let i = 0; i < spokes; i++) {
          const [ax, ay] = at(knot(ring, i));
          const [bx, by] = at(knot(ring, i + 1));
          // Threads sag a little toward the middle.
          const mx = (ax + bx) / 2 + (cx - (ax + bx) / 2) * 0.07;
          const my = (ay + by) / 2 + (cy - (ay + by) / 2) * 0.07 + 0.6;
          const value = 0.42 + light(mx, my);
          stroke(grid, [ax, ay], [mx, my], value);
          stroke(grid, [mx, my], [bx, by], value);
        }
      }
      for (const one of knots) {
        const [x, y] = at(one);
        const glint = light(x, y) + 0.25 * Math.sin(time * 2 + one.drop * 30);
        if (one.fixed || one.drop < 0.3 || shown < 0.9) continue;
        lay(
          grid,
          x,
          y,
          0.75 + glint,
          one.drop > 0.9 ? gold : cream,
          one.drop > 0.72 ? 79 : 111,
        );
        if (glint > 0.4)
          for (const side of [-1, 1])
            lay(grid, x + side, y, glint * 0.8, cream, 45);
      }
      for (const { x, y, r, turn, hearts } of leaves)
        drawLeaf(grid, {
          x,
          y,
          radius: r * shown,
          turn: turn + Math.sin(time * 0.8 + turn) * 0.08,
          hearts,
          light: 0.8,
          gap: 1.2,
        });

      // Eight legs hold on to the threads.
      const closest = nearest(spider.x, spider.y, size) ?? { dx: 0, dy: 0 };
      const [sx, sy] = [spider.x + closest.dx, spider.y + closest.dy];
      const s = Math.max(2.4, size * 0.11);
      const [c, d] = [Math.cos(spider.turn), Math.sin(spider.turn)];
      const place = (a, b) => [
        sx + (c * a - d * b) * s,
        sy + (d * a + c * b) * s,
      ];
      for (const side of [-1, 1])
        for (let k = 0; k < 4; k++) {
          const swing = Math.sin(spider.step * 0.9 + k * 2.1 + side) * 0.28;
          const spread = 1.25 - k * 0.82 + swing;
          const knee = place(spread * 0.9, side * 1.35);
          const foot = place(
            spread * 1.7,
            side * (2.25 - Math.abs(spread) * 0.25),
          );
          stroke(grid, place(0.1, side * 0.3), knee, 0.95, {
            tone: gold,
            over: true,
          });
          stroke(grid, knee, foot, 0.8, { tone: gold, over: true });
        }
      const [bx, by] = place(-0.85, 0);
      eachIn(grid, bx, by, s * 1.05 + 1, s * 1.05 + 1.4, (u, v, column, row) =>
        grid.put(column, row, 0),
      );
      ball(grid, bx, by, s * 1.05, { tone: green, base: 0.25 });
      drawLeaf(grid, {
        x: bx,
        y: by,
        radius: s * 0.75,
        turn: spider.turn,
        hearts: 4,
        light: 1.5,
        tone: cream,
      });
      const [hx, hy] = place(0.45, 0);
      ball(grid, hx, hy, s * 0.62, { tone: gold, base: 0.3 });
      for (const side of [-1, 1])
        grid.put(
          Math.floor(place(0.7, side * 0.28)[0]),
          Math.floor(place(0.7, side * 0.28)[1] / aspect),
          0.03,
        );
      sparks.draw();
    };
    return playable(
      grid,
      draw,
      (seconds, taps) => {
        hand.move(seconds);
        const call = (x, y) => {
          const far = Math.hypot(x - cx, y - cy) || 1;
          const part = Math.min(1, (size * 0.8) / far);
          spider.goalX = cx + (x - cx) * part;
          spider.goalY = cy + (y - cy) * part;
          spider.stays = 3;
        };
        if (!pointer.held) carried = undefined;
        else if (carried === undefined)
          carried = nearest(pointer.x, pointer.y, size * 0.2) ?? false;
        if (carried) call(...at(carried));
        for (const [x, y] of taps) {
          call(x, y);
          // Drops fall off, and the web trembles.
          sparks.burst(x, y, { many: 9, speed: size * 0.2, wide: size * 0.2 });
          for (const one of knots) {
            const [dx, dy] = [one.homeX - x, one.homeY - y];
            const push = band(Math.hypot(dx, dy), size * 0.35) * size * 2.4;
            one.vx += (dx / (Math.hypot(dx, dy) || 1)) * push;
            one.vy += (dy / (Math.hypot(dx, dy) || 1)) * push;
          }
        }
        move(seconds);
        sparks.move(seconds);
      },
      { grabs: (x, y) => Boolean(nearest(x, y, 4)) },
    );
  },
};
