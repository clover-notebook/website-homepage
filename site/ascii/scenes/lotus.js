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
import {
  createAir,
  createHand,
  createPulse,
  createRings,
  createSpin,
  playable,
} from "../play.js";

const rings = [
  { petals: 8, long: 1.0, open: 1.32, start: 0.4 },
  { petals: 7, long: 0.92, open: 0.98, start: 1.1 },
  { petals: 6, long: 0.78, open: 0.62, start: 1.9 },
  { petals: 5, long: 0.6, open: 0.32, start: 2.7 },
];

// A lotus opens on still water, one ring of petals after another.
export const lotus = {
  seconds: 12,
  still: 7,
  create(grid, random) {
    const { columns, rows, aspect, height } = grid;
    const size = Math.min(columns * 0.44, height * 0.56);
    const set = createSet(grid);
    // A petal stands on 0, 0. Its hollow side faces the middle of the flower.
    const petal = createForm(0.72 / size)
      .surface(
        (u, v) => {
          const wide =
            0.36 * Math.sin(Math.PI * clamp(0.06 + 0.94 * u) ** 1.15) ** 0.75;
          const across = v * 2 - 1;
          return [
            across * wide,
            -u,
            0.12 * Math.sin(u * Math.PI) -
              0.13 * across * across * Math.sin(u * 2.6) -
              0.14 * u ** 3,
          ];
        },
        {
          open: true,
          tone: (u, v) =>
            u > 0.3 + 0.25 * Math.abs(v * 2 - 1) ? plain : green,
          shade: (u, v) => {
            const across = Math.abs(v * 2 - 1);
            return (
              (0.55 + 0.75 * u) *
              (across > 0.8 || u > 0.94 ? 1.25 : across < 0.09 ? 0.75 : 0.5)
            );
          },
        },
      )
      .done();
    const heart = createForm(0.72 / size)
      .revolve(
        (u) => [0.13 * Math.min(1, u * 6) * (1 - 0.35 * u), -0.3 + 0.3 * u],
        { shade: (u, v) => (u < 0.2 && Math.sin(v * 44) > 0.3 ? 0.4 : 1.2) },
      )
      .done();
    const pads = Array.from({ length: 6 }, (_, i) => {
      const angle = (i / 6) * 6.2832 + 0.4 + random() * 0.3;
      return {
        x: Math.cos(angle) * (0.95 + random() * 0.2),
        y: Math.sin(angle) * 0.33,
        radius: 0.2 + random() * 0.09,
        turn: random() * 6,
        hearts: random() < 0.3 ? 4 : 3,
      };
    });
    const hand = createHand(grid);
    const air = createAir(grid, { stiff: 8, damped: 0.7, most: 8 });
    const ripples = createRings(grid, { speed: 0.4, wide: 0.03 });
    const turner = createSpin(grid, { push: 0 });
    // A tap closes the flower, and it opens again.
    const closing = createPulse(0.8, 0.3, 2.2);
    const draw = (time) => {
      const cx = columns / 2;
      const bob = Math.sin(time * 1.1) * size * 0.012;
      const water = height * 0.72;
      const shown = smooth(0, 1, time);
      for (
        let row = Math.floor((water - size * 0.42) / aspect);
        row < rows;
        row++
      )
        for (let column = 0; column < columns; column++) {
          const x = (column + 0.5 - cx) / size;
          const y = ((row + 0.5) * aspect - water) / size / 0.36;
          const r = Math.hypot(x, y);
          if (r > 1.42) continue;
          const wave =
            band(((((r - time * 0.16) % 0.28) + 0.28) % 0.28) - 0.14, 0.03) *
            band(r - 0.75, 0.45);
          const ring = ripples.at(column + 0.5, (row + 0.5) * aspect);
          const value =
            clamp(0.05 + 0.34 * wave + 0.5 * ring) *
            smooth(1.42, 1.05, r) *
            shown;
          if (value > 0.03)
            grid.put(column, row, value, wave + ring > 0.4 ? 126 : 45);
        }
      for (const { x, y, radius, turn, hearts } of [...pads].sort(
        (a, b) => a.y - b.y,
      )) {
        const [dx, dy] = air.at(cx + x * size, water + y * size);
        drawLeaf(grid, {
          x: cx + x * size + dx,
          y: water + y * size + bob + dy * 0.4,
          radius: radius * size * shown,
          turn: turn + time * 0.03,
          hearts,
          light: 0.75,
          flat: 0.42,
          gap: 1,
        });
      }
      set.look({
        x: cx,
        y: water + bob,
        size: size * 0.82,
        pitch: 0.5 + 0.06 * Math.sin(time * 0.5),
        yaw: time * 0.12 + turner.yaw,
        time,
      });
      set.draw(heart, pose({ scale: unfold((time - 0.4) / 1) }));
      rings.forEach(({ petals, long, open, start }, ring) => {
        const opened = smooth(start, start + 3, time) * (1 - 0.8 * closing.at);
        const breath = 0.035 * Math.sin(time * 1.2 - ring * 0.7);
        for (let i = 0; i < petals; i++) {
          const yaw = ((i + ring * 0.5) / petals) * Math.PI * 2;
          const own = pose({
            y: 0.02,
            z: 0.09,
            pitch: 0.06 + (open - 0.06) * opened + breath,
            scale: long * smooth(0, 1.2, time),
          });
          set.draw(petal, join(pose({ yaw }), own), {
            shine: 0.35,
            dim: 0.8 + 0.12 * ring,
          });
        }
      });
      for (let i = 0; i < 16; i++) {
        const age = (time * (0.08 + 0.06 * noiseAt(i)) + noiseAt(i * 3)) % 1;
        const x =
          cx +
          (noiseAt(i * 5) - 0.5) * size * 0.7 +
          Math.sin(age * 8 + i) * size * 0.07;
        const glow = smooth(4, 5.5, time) * Math.sin(age * Math.PI);
        const [column, row] = [
          Math.round(x),
          Math.floor((water - size * (0.35 + age * 0.9)) / aspect),
        ];
        if (i % 3) grid.put(column, row, glow * 0.6, 46, plain);
        else drawGlow(grid, column, row, glow);
      }
    };
    return playable(grid, draw, (seconds, taps) => {
      hand.move(seconds);
      air.move(seconds, taps);
      ripples.move(seconds, taps);
      turner.move(seconds, taps);
      closing.move(seconds);
      if (taps.length) closing.start();
    });
  },
};
