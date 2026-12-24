import { green, plain } from "../grid.js";
import {
  createForm,
  createSet,
  drawGlow,
  drawLeaf,
  join,
  pose,
} from "../forms.js";
import { band, clamp, smooth, unfold } from "../math.js";

// Fireflies light up a jar with a clover in it, and some find the way out.
export const jar = {
  seconds: 12,
  still: 5,
  create(grid, random) {
    const { columns, aspect, height } = grid;
    const size = Math.min(columns * 0.42, height * 0.38);
    const spacing = 0.64 / size;
    const set = createSet(grid);
    const outline = (u) => {
      if (u < 0.1) return [0.44, -0.78 + u];
      if (u < 0.3)
        return [0.44 + 0.2 * smooth(0.1, 0.3, u), -0.68 + (u - 0.1) * 1.1];
      const corner = smooth(0.9, 1, u);
      return [0.64 - 0.12 * corner ** 2, -0.46 + ((u - 0.3) / 0.7) * 1.36];
    };
    const glass = createForm(spacing)
      .revolve(outline, { tone: plain, open: true })
      .done();
    const rim = createForm(spacing)
      .surface(
        (u, v) => {
          const [a, b] = [u * 6.2832, v * 6.2832];
          const r = 0.45 + 0.035 * Math.cos(a);
          return [
            r * Math.cos(b),
            -0.78 + 0.035 * Math.sin(a),
            r * Math.sin(b),
          ];
        },
        { tone: plain },
      )
      .surface(
        (u, v) => {
          const [a, b] = [u * 6.2832, v * 6.2832];
          const r = 0.52 + 0.03 * Math.cos(a);
          return [r * Math.cos(b), 0.9 + 0.03 * Math.sin(a), r * Math.sin(b)];
        },
        { tone: plain, shade: 0.8 },
      )
      .done();
    const lid = createForm(spacing)
      .revolve(
        (u) =>
          u < 0.5 ? [u * 2 * 0.5, -0.12] : [0.5, -0.12 + (u - 0.5) * 0.36],
        {
          open: true,
          shade: (u, v) => (u > 0.5 ? 0.65 + 0.4 * Math.sin(v * 230) : 1),
        },
      )
      .done();
    const soil = createForm(spacing)
      .revolve(
        (u) => [
          0.58 * Math.sin((u * Math.PI) / 2),
          0.68 - 0.06 * Math.cos((u * Math.PI) / 2),
        ],
        { open: true, shade: (u, v) => 0.4 + 0.35 * Math.sin(u * 57 + v * 91) },
      )
      .done();
    const flies = Array.from({ length: 15 }, (_, i) => ({
      a: random() * 6.28,
      b: random() * 6.28,
      r: 0.15 + 0.32 * random(),
      y: random(),
      speed: 0.4 + random() * 0.6,
      free: i % 5 === 0,
    }));
    const sprigs = [
      [0.02, 0.86, 0.27, 4],
      [-0.27, 0.5, 0.17, 3],
      [0.28, 0.56, 0.18, 3],
    ];
    return (time) => {
      const [cx, cy] = [columns / 2, height * 0.57];
      const own = size * unfold(time / 0.9);
      let bright = 0;
      const places = flies.map(({ a, b, r, y, speed, free }) => {
        const t = time * speed;
        const glow =
          clamp(0.35 + 0.8 * Math.sin(time * 1.7 * speed + b * 3)) *
          smooth(0.8, 2.2, time);
        const out = free ? smooth(3.2, 9.5, time - a * 0.35) : 0;
        const inside = [
          Math.cos(a + t) * r * (1 - Math.min(1, out * 3) * 0.7),
          0.45 - 0.9 * y * (0.8 + 0.2 * Math.sin(t * 1.7 + b)),
          Math.sin(a + t) * r,
        ];
        inside[0] += out * out * Math.sin(a * 5) * 1.3 + 0.05 * Math.sin(t * 5);
        inside[1] -= out * (0.75 + (0.45 - inside[1]) * -0.2 + 0.7);
        bright += out < 0.4 ? glow : 0;
        return { at: inside, glow };
      });
      bright /= flies.length;
      // Light from inside falls on the ground around the jar.
      for (let x = -1.5; x < 1.5; x += 1 / size)
        for (let line = 0; line < 4; line++) {
          const value =
            (0.1 + 0.7 * bright) *
            band(x, 0.85 - line * 0.1) *
            (1 - line * 0.2);
          if (value > 0.04)
            grid.put(
              Math.round(cx + x * size),
              Math.floor((cy + size * 0.93) / aspect) + line,
              value * 0.8,
              line ? 45 : 61,
            );
        }
      set.look({
        x: cx,
        y: cy,
        size: own,
        pitch: 0.17 + 0.03 * Math.sin(time * 0.6),
        yaw: time * 0.2,
        time,
      });
      set.draw(soil, undefined, { glow: bright * 0.3 });
      sprigs.forEach(([x, tall, radius, hearts], i) => {
        const grown = unfold((time - 0.3 - i * 0.25) / 1);
        const sway = 0.02 * Math.sin(time * 1.2 + i * 2);
        const base = cy + size * 0.66;
        for (let up = 0; up < tall * grown; up += (aspect * 0.8) / size)
          grid.put(
            Math.round(cx + size * (x * 0.6 + (x * 0.4 + sway) * (up / tall))),
            Math.floor((base - up * size) / aspect),
            0.35 + bright * 0.5,
            124,
          );
        drawLeaf(grid, {
          x: cx + size * (x + sway),
          y: base - tall * size * grown,
          radius: radius * size * grown,
          turn: 0.4 + i + sway * 2,
          hearts,
          light: 0.55 + 0.7 * bright,
          flat: 0.8,
          gap: 1,
        });
      });
      for (const { at, glow } of places) {
        const { column, row } = set.spot(at);
        drawGlow(grid, column, row, glow, glow > 0.75 ? plain : green);
      }
      set.draw(glass, undefined, { glass: true });
      set.draw(rim, undefined, { dim: 0.85 });
      const lift = smooth(1.6, 3, time);
      set.draw(
        lid,
        join(
          pose({
            x: 0.4 * lift,
            y: -0.78 - 0.06 * lift - 0.16 * Math.sin(lift * Math.PI),
            roll: 0.5 * lift,
          }),
          pose({ x: -0.1 * lift }),
        ),
      );
    };
  },
};
