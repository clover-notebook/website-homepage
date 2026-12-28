import { gold, green, plain, rose, sky } from "../grid.js";
import { createForm, createSet, drawGlow, pose } from "../forms.js";
import { band, clamp, noiseAt, smooth, unfold } from "../math.js";
import { createClock, spring } from "../touch.js";

const name = "CLOVER NOTEBOOK";

// A house and pine trees in a globe of glass. Snow whirls up and settles.
export const snowGlobe = {
  seconds: 14,
  still: 6,
  create(grid, random) {
    const { columns, aspect, height } = grid;
    const size = Math.min(columns * 0.38, height * 0.37);
    const cx = columns / 2;
    const cy = height * 0.42;
    const set = createSet(grid);
    const spacing = 0.62 / size;
    const box = (form, [x0, x1], [y0, y1], [z0, z1], options) => {
      const mix = (a, b, t) => a + (b - a) * t;
      for (const z of [z0, z1])
        form.surface((u, v) => [mix(x0, x1, u), mix(y0, y1, v), z], {
          ...options,
          open: true,
        });
      for (const x of [x0, x1])
        form.surface((u, v) => [x, mix(y0, y1, v), mix(z0, z1, u)], {
          ...options,
          open: true,
        });
      return form;
    };
    const pine = (x, z, tall) => (form) => {
      for (let k = 0; k < 3; k++)
        form.surface(
          (u, v) => {
            const r = tall * (0.36 - k * 0.09) * u;
            return [
              x + r * Math.cos(v * 6.2832),
              0.5 - tall * (0.55 + k * 0.24 - 0.42 * u),
              z + r * Math.sin(v * 6.2832),
            ];
          },
          {
            open: true,
            tone: (u, v) =>
              u > 0.72 + 0.16 * Math.sin(v * 31 + k) || (k === 2 && u < 0.3)
                ? plain
                : green,
            shade: (u, v) => 0.85 + 0.3 * Math.sin(v * 44 + u * 9),
          },
        );
      form.tube((t) => [x, 0.55 - 0.2 * tall * t, z], 0.035, {
        shade: 0.6,
        tone: gold,
      });
    };
    const scene = createForm(spacing);
    scene.surface(
      (u, v) => {
        const r = 0.86 * u;
        return [
          r * Math.cos(v * 6.2832),
          0.5 + 0.03 * Math.sin(v * 12.6 + 2) * u - 0.06 * (1 - u),
          r * Math.sin(v * 6.2832),
        ];
      },
      {
        open: true,
        tone: plain,
        shade: (u, v) => 0.75 + 0.15 * Math.sin(u * 17 + v * 25),
      },
    );
    pine(-0.42, 0.05, 0.86)(scene);
    pine(0.16, -0.5, 0.66)(scene);
    pine(0.52, 0.16, 0.5)(scene);
    pine(-0.12, 0.55, 0.36)(scene);
    box(scene, [-0.13, 0.31], [0.14, 0.5], [-0.17, 0.17], {
      tone: green,
      shade: (u, v) => 0.95 + 0.25 * Math.sign(Math.sin(v * 24)),
    });
    for (const side of [-1, 1])
      scene.surface(
        (u, v) => [-0.18 + 0.54 * u, -0.1 + 0.29 * v, side * 0.235 * v],
        {
          open: true,
          tone: (u, v) => (v < 0.3 + 0.1 * Math.sin(u * 19) ? plain : rose),
          shade: 1.05,
        },
      );
    for (const x of [-0.13, 0.31])
      scene.surface((u, v) => [x, -0.08 + 0.23 * v, (u * 2 - 1) * 0.18 * v], {
        open: true,
        tone: green,
        shade: 0.7,
      });
    const points = scene.done();
    // Windows shine by themselves.
    const windows = createForm(spacing);
    for (const z of [-0.18, 0.18])
      for (const x of [-0.06, 0.14])
        windows.surface((u, v) => [x + 0.11 * u, 0.22 + 0.14 * v, z], {
          open: true,
          tone: gold,
        });
    for (const x of [-0.14, 0.32])
      windows.surface((u, v) => [x, 0.22 + 0.28 * v, -0.055 + 0.11 * u], {
        open: true,
        tone: gold,
      });
    const lights = windows.done();
    const base = createForm(spacing)
      .revolve(
        (u) => {
          const r =
            0.6 + 0.14 * smooth(0.1, 0.45, u) + 0.06 * smooth(0.78, 0.9, u);
          return [r, 0.86 + 0.32 * u];
        },
        {
          tone: (u) => (u < 0.14 || u > 0.88 ? gold : green),
          shade: (u) => (u > 0.4 && u < 0.82 ? 0.62 : 1.1),
        },
      )
      .done();
    const flakes = Array.from({ length: 90 }, () => [
      random() * 6.28,
      Math.sqrt(random()) * 0.86,
      random(),
      random(),
    ]);
    const { pointer } = grid;
    const clock = createClock();
    // A hand turns the globe and shakes it. The more it is shaken, the more
    // snow whirls, which settles again slowly.
    const moved = { at: 0, speed: 0 };
    let [turned, turning, storm, before] = [0, 0, 0, 0];
    const touch = (seconds) => {
      const inside = Math.hypot(pointer.x - cx, pointer.y - cy) < size * 1.25;
      const taps = pointer.taps.splice(0).length;
      if (taps) {
        storm = Math.min(1.3, storm + 0.55);
        moved.speed += size * 1.6;
      }
      let goal = 0;
      if (pointer.over && (inside || pointer.held)) {
        const pushed = clamp(pointer.vx / size, -9, 9);
        turning += pushed * seconds * (pointer.held ? 9 : 3);
        if (pointer.held) {
          goal = clamp((pointer.x - cx) * 0.3, -size * 0.3, size * 0.3);
          // Changes of direction stir the snow, not the way itself.
          storm = Math.min(1.3, storm + Math.abs(pushed - before) * 0.035);
        }
        before = pushed;
      } else before = 0;
      storm *= Math.exp(-0.42 * seconds);
      turning = clamp(turning * Math.exp(-1.4 * seconds), -7, 7);
      turned += turning * seconds;
      spring(moved, goal, seconds, 120, 0.3);
      moved.at = clamp(moved.at, -size * 0.35, size * 0.35);
    };
    const draw = (time) => {
      const seconds = clock(time);
      if (seconds) touch(seconds);
      const grown = unfold(time / 1);
      // Every seven seconds someone shakes it.
      const beat = time % 7;
      const shaken =
        smooth(0.3, 0.7, beat) * smooth(5.6, 1.2, beat) + storm * 1.4;
      const shake = Math.sin(time * 24) * band(beat - 0.55, 0.3) * size * 0.035;
      const whole = size * grown;
      const x0 = cx + shake + moved.at;
      set.look({
        x: x0,
        y: cy,
        size: whole,
        time,
        pitch: 0.12,
        yaw: time * 0.42 + 0.5 + turned,
      });
      set.draw(points, undefined, { shine: 0.3, glow: 0.04 });
      set.draw(lights, undefined, { glow: 0.42 + 0.1 * Math.sin(time * 7) });
      for (const [turn, far, high, own] of flakes) {
        const spin =
          turn + time * (0.25 + own * 0.4) + turned * 0.8 + shaken * 2.2 * own;
        const fall = (((high + time * (0.045 + 0.05 * own)) % 1) + 1) % 1;
        const y =
          -0.82 +
          1.3 *
            (shaken > 0.05
              ? (fall + shaken * Math.sin(time * 2 + turn) * 0.25 + 1) % 1
              : fall);
        const room = Math.sqrt(Math.max(0, 0.84 - y * y)) * far;
        set.dot(
          [Math.cos(spin) * room, y, Math.sin(spin) * room],
          0.65 + 0.35 * own,
          own > 0.75 ? 42 : own > 0.4 ? 43 : 46,
          own > 0.9 ? sky : plain,
        );
      }
      set.look({ x: x0, y: cy, size: whole, time, pitch: 0.06 });
      set.draw(base, pose({}), { shine: 0.6 });
      const label = Math.floor((cy + whole * 1.16) / aspect);
      const first = Math.round(x0 - name.length / 2);
      if (grown > 0.95 && whole > 13)
        for (let i = -1; i <= name.length; i++) {
          const letter = name.charCodeAt(i) || 32;
          grid.put(
            first + i,
            label,
            letter === 32
              ? 0
              : clamp(
                  0.75 +
                    0.3 *
                      band(i / name.length - ((time * 0.6) % 2) + 0.4, 0.15),
                ),
            letter === 32 ? 0 : letter,
            plain,
          );
        }
      // The glass: a bright rim, and reflections that wander over it.
      const r = whole * 1.07;
      const angle = -2.3 + Math.sin(time * 0.5) * 0.25;
      for (
        let row = Math.floor((cy - r) / aspect);
        row <= (cy + r * 0.86) / aspect;
        row++
      )
        for (let column = Math.floor(x0 - r); column <= x0 + r; column++) {
          const px = (column + 0.5 - x0) / r;
          const py = ((row + 0.5) * aspect - cy) / r;
          const far = Math.hypot(px, py);
          if (far > 1) continue;
          const own = Math.atan2(py, px);
          const turn = Math.abs(((own - angle + 9.4248) % 6.2832) - 3.1416);
          const back = Math.abs(((own - angle + 6.2832) % 6.2832) - 3.1416);
          const edge = far > 1 - 2.1 / r;
          const arc = band(far - 0.86, 0.035) * smooth(0.62, 0.3, turn);
          const low = band(far - 0.9, 0.025) * smooth(0.45, 0.2, back);
          if (edge)
            grid.put(
              column,
              row,
              clamp(
                0.36 +
                  0.75 * smooth(1.1, 0, turn) +
                  0.4 * smooth(0.8, 0, back) +
                  0.1 * noiseAt(column + row * 99),
              ),
              0,
              turn < 0.5 ? plain : green,
            );
          else if (arc > 0.35)
            grid.put(column, row, clamp(arc * 0.95), 0, plain);
          else if (low > 0.4) grid.put(column, row, low * 0.5, 0, sky);
        }
      drawGlow(
        grid,
        Math.round(x0 + Math.cos(angle) * r * 0.72),
        Math.floor((cy + Math.sin(angle) * r * 0.72) / aspect),
        smooth(1, 2, time) * (0.6 + 0.4 * Math.sin(time * 2.2)),
        plain,
      );
    };
    return Object.assign(draw, { interactive: true });
  },
};
