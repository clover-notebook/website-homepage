import { cream, gold, green, rose, sky, violet } from "../grid.js";
import { mirror } from "../effects.js";
import { leafLight } from "../leaf.js";
import { band, clamp, smooth } from "../math.js";
import { createHand, createSparks, playable } from "../play.js";
import { ball, dab, eachIn, lay, steady, stroke } from "../strokes.js";

// Newton's cradle. Any ball can be pulled aside and let go.
export const cradle = {
  seconds: 12,
  still: 2.3,
  create(grid) {
    const { columns, rows, height, aspect, pointer } = grid;
    const count = 5;
    const radius = Math.min(columns * 0.06, height * 0.108);
    const long = radius * 4.1;
    const cx = columns / 2;
    const top = height * 0.13;
    const table = Math.round((top + long + radius * 1.75) / aspect);
    const pull = 7.5;
    // The angle and speed of each ball. The first one is up already.
    const balls = Array.from({ length: count }, (_, i) => ({
      home: cx + (i - 2) * radius * 2.02,
      angle: i ? 0 : 0.85,
      speed: 0,
      tone: [green, green, green, green, green][i],
      flash: 0,
    }));
    const hand = createHand(grid);
    const sparks = createSparks(grid, { fall: 30, life: 0.6 });
    let carried;
    // Positive angles lean to the left.
    const place = ({ home, angle }) => [
      home - Math.sin(angle) * long,
      top + Math.cos(angle) * long,
    ];
    const under = (x, y) =>
      balls.findIndex((one) => {
        const [bx, by] = place(one);
        return Math.hypot(x - bx, y - by) < Math.max(radius * 1.15, 4);
      });

    const swing = steady((seconds) => {
      let energy = 0;
      for (const one of balls) {
        one.speed -= Math.sin(one.angle) * pull * seconds;
        one.angle += one.speed * seconds;
        one.flash *= Math.exp(-seconds * 7);
        energy += one.speed ** 2 / 2 + pull * (1 - Math.cos(one.angle));
      }
      if (carried >= 0) {
        const { home } = balls[carried];
        const wish = clamp(
          Math.atan2(home - pointer.x, Math.max(1, pointer.y - top)),
          -1.35,
          1.35,
        );
        const one = balls[carried];
        const before = one.angle;
        one.angle += (wish - one.angle) * (1 - Math.exp(-seconds * 20));
        one.speed = clamp((one.angle - before) / seconds, -7, 7);
      }
      // Equal balls swap their speeds when they meet. Going through all of
      // them often enough passes a hit along the row within one step.
      for (let round = 0; round < count * 2; round++)
        for (let i = 0; i < count - 1; i++) {
          const [a, b] = [balls[i], balls[i + 1]];
          // The left one leans less than the right one: they overlap.
          const inside = b.angle - a.angle;
          if (inside < 0) continue;
          if (inside > 0) {
            if (i === carried) b.angle -= inside;
            else if (i + 1 === carried) a.angle += inside;
            else {
              a.angle += inside / 2;
              b.angle -= inside / 2;
            }
          }
          const hit = b.speed - a.speed;
          if (hit <= 0) continue;
          if (i === carried) b.speed = a.speed;
          else if (i + 1 === carried) a.speed = b.speed;
          else [a.speed, b.speed] = [b.speed, a.speed];
          if (hit > 0.5) {
            a.flash = b.flash = Math.min(1, hit / 2.5);
            const [x, y] = place(a);
            if (round < 2 && hit > 1.2)
              sparks.burst(x + radius, y, { many: 5, speed: radius * 3 });
          }
        }
      // Alone it keeps swinging, and what a hand added wears off.
      const goal = pull * (1 - Math.cos(0.85));
      const part = energy > goal ? 0.12 : energy > 0.05 ? -0.1 : 0;
      for (const [i, one] of balls.entries()) {
        one.speed *= 1 - part * seconds;
        // After a rest, the first ball goes up again by itself.
        if (energy <= 0.05 && carried === undefined && i === 0)
          one.speed += 3.4;
        // Balls that hardly move come to rest together.
        if (Math.abs(one.angle) < 0.02 && Math.abs(one.speed) < 0.05)
          one.speed = one.angle = 0;
      }
    });

    const draw = (time) => {
      const shown = smooth(0, 1, time);
      const wide = radius * 7.5;
      const lampX = hand.on ? cx + (hand.x - cx) * hand.on : cx;
      const floor = table * aspect;
      // Light on the wall.
      eachIn(
        grid,
        cx + (lampX - cx) * 0.4,
        height * 0.4,
        columns * 0.5,
        height * 0.42,
        (u, v, column, row) => {
          const value = 0.13 * (1 - Math.hypot(u, v)) * shown;
          if (value > 0.03 && row < table) grid.put(column, row, value, 0, sky);
        },
      );
      // The frame behind the balls.
      for (const back of [1, 0]) {
        const [dx, dy] = back ? [radius * 0.7, -radius * 0.5] : [0, 0];
        const light = (back ? 0.32 : 0.72) * shown;
        for (const y of [0, aspect])
          stroke(
            grid,
            [cx - wide + dx, top + dy + y],
            [cx + wide + dx, top + dy + y],
            (t) =>
              light *
              (0.75 -
                y * 0.12 +
                0.5 * band(t - ((time * 0.35) % 1.6) + 0.3, 0.05)),
            { code: 61 },
          );
        for (const side of [-1, 1])
          for (const x of [0, 1, 2])
            stroke(
              grid,
              [cx + side * wide + dx - side * x, top + dy],
              [cx + side * wide + dx - side * x, floor - 1 + dy * 0.6],
              light * (0.9 - x * 0.22),
              { code: 0 },
            );
      }
      for (const one of balls) {
        const [x, y] = place(one);
        for (const [dx, dy, light] of [
          [radius * 0.7, -radius * 0.5, 0.26],
          [0, 0, 0.55],
        ])
          stroke(
            grid,
            [one.home + dx, top + dy + aspect],
            [x, y - radius * 0.9],
            (light + one.flash * 0.4) * shown,
          );
      }
      for (const [i, one] of balls.entries()) {
        const [x, y] = place(one);
        // The light follows the hand.
        const [lx, ly] = hand.on ? [hand.x - x, hand.y - y] : [0, 0];
        const far = Math.hypot(lx, ly, radius * 2.2);
        const mix = (own, by) => own * (1 - hand.on) + (by / far) * hand.on;
        const lamp = [mix(-0.42, lx), mix(-0.58, ly), mix(0.7, radius * 2.2)];
        eachIn(grid, x, y, radius + 0.9, radius + 0.9, (u, v, column, row) =>
          grid.put(column, row, 0),
        );
        ball(grid, x, y, radius, {
          tone: one.tone,
          lamp,
          base: 0.14 + one.flash * 0.35,
          gloss: 0.8,
          light: shown,
        });
        eachIn(grid, x, y, radius, radius, (u, v, column, row) => {
          const z = Math.sqrt(1 - u * u - v * v);
          // Polished metal shows the table and a bright edge.
          const edge = v > 0.32 ? 0.24 * band(v - 0.55 - u * u * 0.3, 0.11) : 0;
          const rim = 0.2 * band(z - 0.25, 0.14);
          const cell = row * columns + column;
          grid.light[cell] = clamp(grid.light[cell] + (edge + rim) * shown);
          if (i !== 2) return;
          const mark = leafLight(u / 0.72, v / 0.72, 4, 0.12);
          if (mark !== undefined)
            grid.put(
              column,
              row,
              mark < 0 ? 0.08 : clamp(0.55 + mark * 0.5),
              0,
              mark < 0 ? green : cream,
            );
        });
        if (one.flash > 0.25)
          for (let k = -2; k <= 2; k++)
            lay(
              grid,
              x + radius,
              y + k * aspect,
              one.flash,
              [gold, cream][k & 1],
              k ? 58 : 42,
            );
      }
      sparks.draw();
      for (let x = -wide * 1.12; x <= wide * 1.12; x++)
        dab(
          grid,
          cx + x,
          floor - 1,
          (0.6 -
            0.25 * Math.abs(x / wide) +
            0.35 * band((cx + x - lampX) / radius, 1.6)) *
            shown,
          gold,
          61,
        );
      if (table < rows) mirror(grid, table, time * 0.15, 0.6);
    };
    return playable(
      grid,
      draw,
      (seconds, taps) => {
        hand.move(seconds);
        if (!pointer.held) carried = undefined;
        else if (carried === undefined) carried = under(pointer.x, pointer.y);
        for (const [x, y] of taps) {
          // A tap flicks the nearest ball on that side outward.
          const side = x < cx ? 0 : count - 1;
          if (y < table * aspect) balls[side].speed += side ? -3.6 : 3.6;
        }
        swing(seconds);
        sparks.move(seconds);
      },
      { grabs: (x, y) => under(x, y) >= 0 },
    );
  },
};
