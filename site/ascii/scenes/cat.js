import { green, plain } from "../grid.js";
import {
  createForm,
  createSet,
  drawGlow,
  drawLeaf,
  join,
  pose,
} from "../forms.js";
import { band, clamp, noiseAt, smooth, unfold } from "../math.js";

// A cat sits in the clover and follows a firefly with its eyes.
export const cat = {
  seconds: 12,
  still: 4,
  create(grid) {
    const { columns, aspect, height } = grid;
    const size = Math.min(columns * 0.48, height * 0.43);
    const spacing = 0.64 / size;
    const set = createSet(grid);
    const fur = (u, v) => 0.92 + 0.14 * Math.sin(u * 60 + Math.sin(v * 50) * 2);
    const stripes = (u, v) =>
      fur(u, v) *
      (Math.sin(u * 30 + Math.abs(Math.cos(v * 6.28)) * 3) > 0.72 &&
      Math.sin(v * 6.28) < 0.55
        ? 0.4
        : 1);
    const body = createForm(spacing)
      .ellipsoid([0, 0.42, -0.06], [0.43, 0.56, 0.4], { shade: stripes })
      .ellipsoid([0.29, 0.72, 0.05], [0.24, 0.26, 0.32], { shade: stripes })
      .ellipsoid([-0.29, 0.72, 0.05], [0.24, 0.26, 0.32], { shade: stripes })
      .ellipsoid([0, 0.2, 0.17], [0.21, 0.3, 0.2], {
        tone: plain,
        shade: (u, v) => 0.75 + 0.2 * Math.sin(u * 30 + v * 40),
      })
      .tube((t) => [0.12, 0.3 + 0.58 * t, 0.26 + 0.1 * t], 0.095, {
        shade: fur,
      })
      .tube((t) => [-0.12, 0.3 + 0.58 * t, 0.26 + 0.1 * t], 0.095, {
        shade: fur,
      })
      .ellipsoid([0.13, 0.9, 0.42], [0.12, 0.075, 0.14], { tone: plain })
      .ellipsoid([-0.13, 0.9, 0.42], [0.12, 0.075, 0.14], { tone: plain })
      .done();
    const head = createForm(spacing)
      .ellipsoid([0, 0, 0], [0.49, 0.35, 0.34], {
        shade: (u, v) => {
          const x = Math.sin(u * Math.PI) * Math.cos(v * 6.2832);
          return (
            fur(u, v) *
            (u < 0.36 && Math.abs(Math.sin(x * 14 + 1.57)) < 0.28 ? 0.35 : 1)
          );
        },
      })
      .ellipsoid([0.075, 0.12, 0.27], [0.1, 0.075, 0.08], { tone: plain })
      .ellipsoid([-0.075, 0.12, 0.27], [0.1, 0.075, 0.08], { tone: plain })
      .ellipsoid([0, 0.06, 0.345], [0.04, 0.026, 0.03], { shade: 0.35 });
    for (const side of [1, -1])
      for (const [inset, tone, front] of [
        [1, green, 0],
        [0.6, plain, 0.05],
      ])
        head.surface(
          (u, v) => {
            const wide = 0.19 * (1 - u) ** 0.9 * inset;
            return [
              side * (0.24 + 0.05 * u) + (v * 2 - 1) * wide,
              -0.17 - (0.32 * u + 0.02) * (inset * 0.8 + 0.2),
              front + 0.06 * Math.sin(v * Math.PI),
            ];
          },
          { open: true, tone, shade: inset < 1 ? 0.55 : 1 },
        );
    const face = head.done();
    const eye = createForm(spacing)
      .ellipsoid([0, 0, 0], [0.11, 0.085, 0.05], { tone: plain, shade: 1.7 })
      .done();
    return (time) => {
      const grown = unfold(time / 1);
      const floor = height * 0.93;
      const middle = columns / 2;
      const y = floor - size * 0.95;
      const fly = [
        Math.sin(time * 0.8) * 1.0 + 0.1 * Math.sin(time * 3.1),
        -0.62 + 0.26 * Math.sin(time * 1.25) + 0.05 * Math.sin(time * 4),
      ];
      // Clovers around it, lower toward the middle.
      for (let i = 0; i < 26; i++) {
        const x = ((i + 0.5) / 26) * columns;
        const away = Math.abs(x - middle) / size;
        if (away < 0.5 || away > 1.75) continue;
        const tall =
          size * (0.1 + 0.32 * noiseAt(i * 5)) * smooth(0, 1.2, time);
        const sway = Math.sin(time * 1.2 + i) * 1.2;
        const near = band(x - middle - fly[0] * size, size * 0.4);
        for (let up = 0; up < tall; up += aspect * 0.8)
          grid.put(
            Math.round(x + (sway * up) / tall),
            Math.floor((floor - up) / aspect),
            0.25,
            124,
          );
        drawLeaf(grid, {
          x: x + sway,
          y: floor - tall,
          radius: size * (0.07 + 0.06 * noiseAt(i * 5 + 1)),
          turn: i + sway * 0.05,
          hearts: i % 7 ? 3 : 4,
          light: 0.45 + 0.4 * near,
          gap: 1,
        });
      }
      set.look({
        x: middle,
        y,
        size: size * grown,
        pitch: 0.08,
        yaw: 0.1 * Math.sin(time * 0.4),
        time,
      });
      const breath = Math.sin(time * 1.9);
      const swing = Math.sin(time * 1.5);
      const tail = createForm(spacing * 1.7)
        .tube(
          (t) => {
            const bend = -0.3 + t * (2.3 + 0.9 * swing);
            return [
              0.36 + 0.5 * Math.sin(Math.min(bend, 1.5)) * t ** 0.6 + 0.16 * t,
              0.86 - 0.72 * t ** 1.6 - 0.12 * Math.sin(t * 5 + swing),
              -0.1 - 0.05 * t,
            ];
          },
          (t) => 0.075 - 0.02 * t,
          {
            tone: (t) => (t > 0.82 ? plain : green),
            shade: (t) => (Math.sin(t * 38) > 0.55 ? 0.45 : 1),
          },
        )
        .done();
      set.draw(tail);
      set.draw(body, pose({ sx: 1 + 0.012 * breath, sy: 1 + 0.008 * breath }));
      const look = pose({
        y: -0.24 - 0.01 * breath,
        z: 0.16,
        yaw: clamp(fly[0] * 0.55, -0.55, 0.55),
        pitch: clamp((fly[1] + 0.4) * 0.55, -0.3, 0.3),
        roll: 0.08 * Math.sin(time * 0.6),
      });
      set.draw(face, look);
      const blink = clamp(
        Math.min(1, Math.abs(((time + 1.6) % 3.7) - 0.12) * 9),
        0.1,
      );
      for (const side of [1, -1]) {
        const at = join(
          look,
          pose({
            x: side * 0.19,
            y: -0.035,
            z: 0.27,
            sy: blink,
            yaw: side * 0.3,
          }),
        );
        set.draw(eye, at, { glow: 0.25, shine: 0 });
        // The pupils go where the firefly is.
        if (blink > 0.6)
          for (let j = -0.075; j <= 0.075; j += spacing)
            for (let i = -0.022; i <= 0.022; i += spacing)
              set.dot(
                [i + fly[0] * 0.035, j + (fly[1] + 0.6) * 0.03, 0.06],
                0.05,
                32 + 14,
                green,
                at,
                0.05,
              );
        for (let line = -1; line <= 1; line += 2)
          for (let t = 0; t < 1; t += 0.6 / (size * 0.32))
            set.dot(
              [
                side * (0.2 + 0.3 * t),
                0.1 + line * 0.085 * (0.4 + t) + 0.03 * t * t,
                0.27 - 0.12 * t,
              ],
              0.45 - 0.3 * t,
              45,
              plain,
              look,
              0.1,
            );
      }
      const { column, row } = {
        column: Math.round(middle + fly[0] * size),
        row: Math.floor((y + fly[1] * size) / aspect),
      };
      drawGlow(
        grid,
        column,
        row,
        (0.7 + 0.3 * Math.sin(time * 5)) * smooth(0.4, 1.2, time),
        plain,
      );
    };
  },
};
