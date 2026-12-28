import { gold, green, plain, sky, violet } from "../grid.js";
import { sweep } from "../effects.js";
import { createForm, createSet } from "../forms.js";
import { band, clamp, smooth, unfold } from "../math.js";
import { createClock, spring } from "../touch.js";

// A peacock opens its feathers, and waves of light run through them.
export const peacock = {
  seconds: 12,
  still: 6,
  create(grid, random) {
    const { columns, rows, aspect, height } = grid;
    const size = Math.min(columns * 0.47, height * 0.8);
    const cx = columns / 2;
    const cy = height * 0.88;
    const feathers = [];
    [
      [1, 15, 0.098],
      [0.76, 12, 0.088],
      [0.54, 8, 0.076],
    ].forEach(([long, count, eye], ring) => {
      for (let i = 0; i < count; i++)
        feathers.push({
          long: long - eye,
          eye,
          ring,
          side: (i / (count - 1)) * 2 - 1,
          // How far a hand pushed it aside.
          push: { at: 0, speed: 0 },
          lit: 0,
        });
    });
    const phase = random();
    const set = createSet(grid);
    const body = createForm(0.8 / size)
      .tube(
        (t) => [
          0.035 * Math.sin(t * 5),
          0.02 - 0.5 * t,
          0.12 + 0.05 * Math.sin(t * 3),
        ],
        (t) =>
          0.026 + 0.15 * (1 - t) ** 1.2 * smooth(-0.12, 0.25, t) + 0.03 * t,
        {
          tone: (u) => (u < 0.12 ? green : sky),
          shade: (u, v) =>
            1.05 +
            0.4 * Math.sign(Math.sin(u * 46) * Math.sin(v * 38)) * (1 - u),
        },
      )
      .ellipsoid([-0.035, -0.515, 0.16], [0.078, 0.062, 0.07], {
        tone: sky,
        shade: 1.35,
      })
      .tube(
        (t) => [-0.085 - 0.07 * t, -0.51 + 0.018 * t, 0.17],
        (t) => 0.026 * (1 - t) + 0.004,
        { tone: gold, shade: 1.3 },
      )
      .done();
    const { pointer } = grid;
    const clock = createClock();
    // It looks at the hand, its feathers give way, and a tap makes it rattle
    // them as real peacocks do.
    const look = { at: 0, speed: 0 };
    let rattle = 0;
    const touch = (width, seconds) => {
      if (pointer.taps.splice(0).length) rattle = 1;
      rattle *= Math.exp(-1.5 * seconds);
      const [x, y] = [pointer.x - cx, pointer.y - cy];
      const far = Math.hypot(x, y) / size;
      const at = Math.atan2(x, -y);
      for (const { side, long, push } of feathers) {
        const apart = side * width + push.at - at;
        const near = pointer.over
          ? band(apart, 0.3) *
            smooth(0.1, 0.3, far) *
            smooth(long + 0.45, long, far)
          : 0;
        push.speed +=
          clamp(
            (pointer.vx * -y + pointer.vy * x) / (far * size) ** 2 || 0,
            -9,
            9,
          ) *
          near *
          seconds *
          5;
        spring(
          push,
          (apart < 0 ? -1 : 1) * near * (pointer.held ? 0.26 : 0.13),
          seconds,
          60,
          0.25,
        );
        push.at = clamp(push.at, -0.6, 0.6);
      }
      for (const one of feathers) {
        const near = pointer.over
          ? band(one.side * width + one.push.at - at, 0.34) *
            smooth(0.1, 0.3, far)
          : 0;
        one.lit = Math.max(near, one.lit * Math.exp(-1.6 * seconds), rattle);
      }
      spring(look, pointer.over ? clamp(x / size, -1) * 1.1 : 0, seconds, 26);
    };
    const draw = (time) => {
      const seconds = clock(time);
      const opened = unfold((time - 0.3) / 2);
      const width =
        (0.16 + 1.52 * clamp(opened, 0, 1.1)) *
        (1 + 0.012 * Math.sin(time * 1.4));
      if (seconds) touch(width, seconds);
      const grown = 0.6 + 0.4 * smooth(0, 1.6, time);
      for (const { long, eye, ring, side, push, lit } of feathers) {
        const angle =
          side * width +
          Math.sin(time * 1.7 + side * 6 + ring) * 0.012 +
          push.at +
          rattle * 0.035 * Math.sin(time * 46 + side * 40 + ring * 2);
        const [dx, dy] = [Math.sin(angle), -Math.cos(angle)];
        const reach = long * size * grown;
        const wave =
          0.42 * lit +
          band(
            ((((side * 0.5 + ring * 0.1 - time * 0.3 + phase) % 1.3) + 1.3) %
              1.3) -
              0.65,
            0.12,
          );
        // The quill, with short hairs on both sides.
        const quill =
          Math.abs(dx) < 0.35
            ? 124
            : Math.abs(dx) > 0.9
              ? 45
              : dx > 0
                ? 47
                : 92;
        for (let far = size * 0.12; far < reach - eye * size; far += 0.8) {
          const [x, y] = [cx + dx * far, cy + dy * far];
          const light = 0.16 + (0.22 * far) / reach + 0.4 * wave;
          for (const hair of [-2.2, -1.1, 1.1, 2.2]) {
            const [column, row] = [
              Math.round(x - dy * hair),
              Math.floor((y + dx * hair) / aspect),
            ];
            if (
              row >= 0 &&
              row < rows &&
              column >= 0 &&
              column < columns &&
              !grid.light[row * columns + column]
            )
              grid.put(column, row, light * 0.6, hair > 0 ? 39 : 46);
          }
          grid.put(Math.round(x), Math.floor(y / aspect), light, quill);
        }
        // The eye at its end.
        const [ex, ey] = [cx + dx * reach, cy + dy * reach];
        const r = eye * size * (0.5 + 0.5 * clamp(opened));
        for (
          let row = Math.floor((ey - r * 1.5) / aspect);
          row <= (ey + r * 1.5) / aspect;
          row++
        )
          for (
            let column = Math.floor(ex - r * 1.5);
            column <= ex + r * 1.5;
            column++
          ) {
            const [px, py] = [
              (column + 0.5 - ex) / r,
              ((row + 0.5) * aspect - ey) / r,
            ];
            const along = px * dx + py * dy;
            const across = px * dy - py * dx;
            const d = Math.hypot(along * 0.8, across * (1.08 + along * 0.12));
            if (d > 1.16) continue;
            const core = Math.hypot((along - 0.12) * 0.9, across);
            const light = 0.52 - 0.2 * py + 0.42 * wave;
            if (d > 1) grid.put(column, row, 0);
            else if (core < 0.27)
              grid.put(column, row, clamp(light * 0.8), 0, violet);
            else if (core < 0.5)
              grid.put(column, row, clamp(light * 1.05), 0, sky);
            else if (core < 0.68)
              grid.put(column, row, clamp(light * 1.05), 0, gold);
            else
              grid.put(column, row, clamp(light * (0.5 + 0.45 * d)), 0, green);
          }
      }
      set.look({
        x: cx,
        y: cy,
        size,
        time,
        yaw:
          0.35 * Math.sin(time * 0.7) * (1 - Math.min(1, Math.abs(look.at))) -
          look.at,
        roll: 0.02 * Math.sin(time * 1.3),
      });
      // An outline keeps the body apart from the feathers.
      const before = grid.light.slice();
      set.draw(body, undefined, { shine: 0.55, glow: 0.14 });
      const changed = grid.light.map((value, i) =>
        value !== before[i] ? 1 : 0,
      );
      for (let i = 1; i < changed.length - 1; i++)
        if (!changed[i] && (changed[i - 1] || changed[i + 1]))
          grid.light[i] = 0;
      for (let k = -2; k <= 2; k++) {
        for (let t = 0.2; t < 1; t += 0.2)
          set.dot(
            [-0.03 + k * 0.022 * t * 1.6, -0.56 - 0.085 * t, 0.16],
            0.6,
            124,
            sky,
          );
        set.dot(
          [-0.03 + k * 0.036, -0.655 + Math.abs(k) * 0.008, 0.16],
          0.95,
          42,
          k % 2 ? green : gold,
        );
      }
      set.dot([-0.055, -0.525, 0.24], 1, 64, plain);
      sweep(grid, time, { amount: 0.4 });
    };
    return Object.assign(draw, { interactive: true });
  },
};
