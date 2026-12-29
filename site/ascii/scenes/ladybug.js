import { green, plain } from "../grid.js";
import { createForm, createSet, drawLeaf, join, pose } from "../forms.js";
import { clamp, smooth, unfold } from "../math.js";
import { createHand, createPulse, createVisitor, playable } from "../play.js";

const dots = [
  [0.27, 0.13],
  [0.36, 0.45],
  [0.2, 0.76],
];

// A ladybug walks across a clover, opens its shell and flies off.
export const ladybug = {
  seconds: 11,
  still: 3,
  create(grid, random) {
    const { columns, height } = grid;
    const size = Math.min(columns * 0.44, height * 0.47);
    const spacing = 0.5 / (size * 0.62);
    const set = createSet(grid);
    // Half of the shell. The middle line is at x = 0, and its front at y = 0.
    const half = createForm(spacing)
      .surface(
        (u, v) => {
          const [down, turn] = [u * Math.PI, (v * Math.PI) / 2];
          return [
            0.62 * Math.sin(down) * Math.sin(turn) + 0.008,
            0.62 - 0.72 * Math.cos(down),
            0.34 * Math.sin(down) * Math.cos(turn),
          ];
        },
        {
          open: true,
          shade: (u, v) => {
            const x =
              0.62 * Math.sin(u * Math.PI) * Math.sin((v * Math.PI) / 2);
            const y = 0.62 - 0.72 * Math.cos(u * Math.PI);
            if (v < 0.035) return 0.15;
            return dots.some(
              ([dx, dy]) => Math.hypot(x - dx, y - dy * 1.45) < 0.14,
            )
              ? 0.02
              : 1.1;
          },
        },
      )
      .done();
    const body = createForm(spacing)
      .ellipsoid([0, 0.62, -0.02], [0.5, 0.6, 0.26], {
        shade: (u) => 0.35 + 0.25 * Math.sin(u * 40),
      })
      .ellipsoid([0, -0.08, 0.05], [0.4, 0.22, 0.26], {
        shade: 0.45,
        tone: green,
      })
      .ellipsoid([0, -0.27, 0.04], [0.22, 0.17, 0.17], { shade: 0.5 })
      .ellipsoid([0.27, -0.1, 0.17], [0.09, 0.11, 0.1], {
        tone: plain,
        shade: 1.2,
      })
      .ellipsoid([-0.27, -0.1, 0.17], [0.09, 0.11, 0.1], {
        tone: plain,
        shade: 1.2,
      })
      .ellipsoid([0.13, -0.33, 0.13], [0.055, 0.055, 0.055], {
        tone: plain,
        shade: 1.3,
      })
      .ellipsoid([-0.13, -0.33, 0.13], [0.055, 0.055, 0.055], {
        tone: plain,
        shade: 1.3,
      })
      .done();
    const leg = createForm(spacing)
      .tube(
        (t) => [t * 0.42, 0.12 * t * t, 0.1 * Math.sin(t * 3) - 0.1 * t],
        (t) => 0.045 - 0.02 * t,
        { shade: 0.95 },
      )
      .done();
    const wing = createForm(spacing)
      .surface(
        (u, v) => [
          Math.sin(v * Math.PI) * 0.3 * Math.sin(u * Math.PI) ** 0.7 + 0.1 * u,
          u * 1.35,
          0,
        ],
        {
          open: true,
          tone: plain,
          shade: (u, v) => 0.4 + 0.5 * Math.abs(Math.sin(v * 9 + u * 3)),
        },
      )
      .done();
    const turn = random() * 6;
    const hand = createHand(grid);
    const visitor = createVisitor(hand, { part: 0.75, stiff: 7, damped: 0.9 });
    // A tap makes it fly for a while, and its walk waits until it is back.
    const hop = createPulse(1.6, 2.4, 1.6);
    let waited = 0;
    const home = [columns / 2, height / 2];
    const draw = (time) => {
      const own = time - waited;
      const flies = Math.max(smooth(6.9, 9.6, own), smooth(0.3, 1, hop.at));
      const opens = Math.max(smooth(6, 6.9, own), smooth(0, 0.3, hop.at));
      drawLeaf(grid, {
        x: columns / 2,
        y: height * 0.5,
        radius: size * 1.02 * unfold(time / 1),
        turn: turn + time * 0.045,
        hearts: 4,
        light: 0.42,
      });
      const walked = Math.min(own, 6);
      const heading = -0.9 + walked * 0.34 + Math.sin(walked * 0.9) * 0.2;
      const stride = Math.min(1, 6.2 - Math.min(6.2, own)) * (1 - opens);
      const angle = -2.4 + walked * 0.42;
      home[0] =
        columns / 2 +
        Math.cos(angle) * size * 0.34 +
        flies * size * 0.3 * Math.sin(time * 1.4);
      home[1] =
        height * 0.52 + Math.sin(angle) * size * 0.3 - flies * height * 0.28;
      const x = home[0] + visitor.x;
      const y = home[1] + visitor.y;
      set.look({
        x,
        y,
        size: size * (0.7 + 0.1 * flies) * smooth(0.3, 1, time),
        pitch: -0.35,
        roll: heading + Math.PI / 5 - flies * 0.5,
        time,
      });
      for (const side of [1, -1]) {
        const mirror = pose({ sx: side, x: 0, y: -0.42 });
        [0.02, 0.36, 0.74].forEach((at, i) => {
          const step =
            Math.sin(time * 9 + i * Math.PI + (side > 0 ? 0 : Math.PI)) *
            0.3 *
            stride;
          set.draw(
            leg,
            join(
              mirror,
              pose({
                x: 0.36,
                y: at,
                roll: -0.6 + i * 0.55 + step,
                scale: 1 - flies * 0.4,
              }),
            ),
          );
        });
        for (let t = 0; t < 1; t += 0.04)
          set.dot(
            [
              side * (0.07 + 0.16 * t),
              -0.84 - 0.2 * t + 0.03 * Math.sin(time * 5),
              0.1,
            ],
            0.75,
            t > 0.9 ? 111 : 0,
            plain,
          );
        const flutter = opens * (0.5 + 0.35 * Math.sin(time * 32));
        if (opens > 0.1)
          set.draw(
            wing,
            join(
              mirror,
              pose({
                y: 0.05,
                z: 0.2,
                roll: -1.05 * opens,
                yaw: -flutter,
                scale: opens,
              }),
            ),
          );
        set.draw(
          half,
          join(
            mirror,
            pose({
              y: 0,
              z: 0.05 + 0.1 * opens,
              roll: -0.95 * opens,
              yaw: -0.45 * opens,
            }),
          ),
          { shine: 0.4 },
        );
      }
      set.draw(body, pose({ y: -0.42 }));
      if (clamp(flies) > 0.05)
        for (let i = 0; i < 9; i++) {
          const back = i * 0.16;
          grid.put(
            Math.round(x + Math.sin(time * 6 - i) * 2),
            Math.floor((y + size * (0.62 + back) * 0.8) / grid.aspect),
            0.5 * flies * (1 - i / 9),
            46,
          );
        }
    };
    return playable(grid, draw, (seconds, taps, time) => {
      hand.move(seconds);
      visitor.move(seconds, ...home);
      hop.move(seconds);
      if (taps.length && time - waited < 6) hop.start();
      if (hop.at) waited += seconds;
    });
  },
};
