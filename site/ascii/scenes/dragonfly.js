import { plain } from "../grid.js";
import { createForm, createSet, drawLeaf, join, pose } from "../forms.js";
import { band, clamp, smooth, unfold } from "../math.js";
import { createHand, createVisitor, playable } from "../play.js";

/** One wing from the body outward. `long` is how far, `wide` how broad. */
function wing(spacing, long, wide) {
  return createForm(spacing)
    .surface(
      (u, v) => {
        const room =
          wide * Math.sin(Math.PI * clamp(0.06 + u * 0.93) ** 0.8) ** 0.55;
        return [
          u * long,
          (v - 0.32) * room + 0.05 * u * u,
          0.04 * Math.sin(u * 3),
        ];
      },
      {
        open: true,
        tone: plain,
        shade: (u, v) => {
          if (u > 0.8 && u < 0.88 && v < 0.22) return 1.5;
          const cell = Math.max(
            band(((u * 13) % 1) - 0.5, 0.16),
            band(((v * 4 + u * 1.5) % 1) - 0.5, 0.16),
          );
          return v < 0.12 || v > 0.93 || u > 0.97 ? 0.85 : 0.12 + 0.42 * cell;
        },
      },
    )
    .done();
}

// A dragonfly flies around, stops in the air and darts on.
export const dragonfly = {
  seconds: 11,
  still: 2,
  create(grid, random) {
    const { columns, height } = grid;
    const size = Math.min(columns * 0.27, height * 0.35);
    const spacing = 0.5 / size;
    const set = createSet(grid);
    const front = wing(spacing, 1.12, 0.3);
    const rear = wing(spacing, 1.02, 0.38);
    const body = createForm(spacing)
      .ellipsoid([0, -0.2, 0], [0.17, 0.27, 0.17], {
        shade: (u, v) => 1.1 + 0.3 * Math.sin(u * 20 + Math.sin(v * 12)),
      })
      .ellipsoid([0, -0.47, 0], [0.09, 0.07, 0.08])
      .ellipsoid([-0.085, -0.5, 0.03], [0.1, 0.105, 0.09], {
        tone: plain,
        shade: 1.4,
      })
      .ellipsoid([0.085, -0.5, 0.03], [0.1, 0.105, 0.09], {
        tone: plain,
        shade: 1.4,
      })
      .done();
    const tail = createForm(spacing)
      .tube(
        (t) => [0, t * 1.08, 0],
        (t) => 0.085 - 0.025 * Math.sin(t * 3) + (t > 0.86 ? 0.015 : 0),
        {
          tone: (t) => (t > 0.7 && t < 0.82 ? plain : 0),
          shade: (t) => ((t * 9) % 1 < 0.14 ? 0.3 : 1.4),
        },
      )
      .done();
    const leaves = Array.from({ length: 9 }, () => ({
      x: random(),
      y: random(),
      radius: size * (0.05 + random() * 0.07),
      turn: random() * 6,
      hearts: random() < 0.3 ? 4 : 3,
    }));
    const loop = 11;
    const start = random() * Math.PI * 2;
    const reach = Math.min(columns * 0.5 - size * 0.95, size * 1.25);
    const hand = createHand(grid);
    const visitor = createVisitor(hand, { part: 0.9, stiff: 22, damped: 0.75 });
    // How far its head is turned away from the way it would fly alone.
    let aside = 0;
    let home = [columns / 2, height / 2];
    let heading = 0;
    const draw = (time) => {
      for (const { x, y, radius, turn, hearts } of leaves)
        drawLeaf(grid, {
          x:
            columns / 2 +
            (x * 2 - 1) * size * 1.7 +
            Math.sin(time * 0.6 + turn) * 3,
          y: height / 2 + (((y + time * 0.05) % 1.1) * 2 - 1.1) * size,
          radius: radius * smooth(0, 1, time),
          turn: turn + time * 0.4,
          hearts,
          light: 0.42,
        });
      // One round of a figure eight, with three short stops on the way.
      const along = start + (time / loop) * Math.PI * 2;
      const at = along - 0.27 * Math.sin(along * 3);
      const x = Math.sin(at) * reach;
      const y = Math.sin(at * 2) * height * 0.2;
      // The head points where it flies, and it leans into the bends.
      heading = Math.atan2(
        Math.cos(at) * reach,
        -Math.cos(at * 2) * height * 0.4,
      );
      const bend = Math.sin(at);
      const near = 1 + 0.24 * Math.sin(at * 2 + 0.8);
      home = [
        columns / 2 + x,
        height * 0.48 + y + Math.sin(time * 2.6) * size * 0.03,
      ];
      set.look({
        x: home[0] + visitor.x,
        y: home[1] + visitor.y,
        size: size * near * unfold(time / 0.9),
        // The side it is seen from changes all the time.
        pitch: -0.15 + 0.75 * Math.sin(time * 0.85 + 0.6),
        yaw: 0.7 * Math.sin(time * 0.62),
        time,
      });
      const own = join(
        pose({ roll: heading + aside }),
        pose({ yaw: 0.55 * bend }),
      );
      set.draw(body, own);
      set.draw(
        tail,
        join(
          own,
          pose({
            roll: 0.24 * bend + 0.07 * Math.sin(time * 2.3),
            pitch: 0.2 * Math.sin(time * 1.9),
          }),
        ),
      );
      // The front and the rear wings beat in turn, as in real dragonflies.
      for (const side of [1, -1])
        for (const [points, y, sweep, phase] of [
          [front, -0.26, -0.2, 0],
          [rear, -0.1, 0.16, 2.2],
        ]) {
          const beat = 0.72 * Math.sin(time * 13 + phase);
          const twist = 0.13 * Math.cos(time * 13 + phase);
          set.draw(
            points,
            join(
              join(own, pose({ sx: side })),
              pose({
                x: 0.08,
                y,
                z: 0.05,
                yaw: -0.12 - beat,
                roll: sweep + twist,
              }),
            ),
            { shine: 0.4 },
          );
        }
    };
    return playable(grid, draw, (seconds, taps) => {
      hand.move(seconds);
      visitor.move(seconds, ...home);
      for (const [x, y] of taps) {
        const away = Math.atan2(
          home[1] + visitor.y - y,
          home[0] + visitor.x - x,
        );
        visitor.push(Math.cos(away) * size * 7, Math.sin(away) * size * 7);
      }
      // It looks where it flies to.
      const flies = Math.hypot(visitor.vx, visitor.vy) > size * 0.5;
      const wish = flies
        ? Math.atan2(visitor.vx, -visitor.vy) - heading
        : hand.on > 0.5
          ? aside
          : 0;
      const turn = Math.atan2(Math.sin(wish - aside), Math.cos(wish - aside));
      aside += turn * (1 - Math.exp(-seconds * (flies ? 9 : 2)));
    });
  },
};
