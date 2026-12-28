import { gold, green, plain } from "../grid.js";
import { stars, sweep } from "../effects.js";
import { drawGlow, drawLeaf } from "../forms.js";
import { band, clamp, smooth, unfold } from "../math.js";
import { createClock, spring } from "../touch.js";

// A field of clovers in the wind. One of them is golden and has four leaves.
export const cloverField = {
  seconds: 12,
  still: 6,
  create(grid, random) {
    const { columns, rows, aspect, height } = grid;
    const lines = 4;
    const biggest = Math.min(height * 0.25, columns * 0.19);
    const plants = [];
    for (let line = 0; line < lines; line++) {
      const near = line / (lines - 1);
      const radius = biggest * (0.36 + 0.64 * near ** 1.2);
      const count = Math.ceil(columns / (radius * 1.95)) + 1;
      for (let i = 0; i < count; i++)
        plants.push({
          near,
          radius: radius * (0.82 + random() * 0.3),
          x: (i + (line % 2) / 2 + (random() - 0.5) * 0.35) * radius * 1.95,
          y: height * (0.36 + 0.46 * near) + (random() - 0.5) * radius * 0.8,
          turn: random() * 6,
          phase: random() * 6,
          // How far a hand bends it.
          bend: { at: 0, speed: 0 },
        });
    }
    // The golden one stands in the second line from the front.
    const goal = columns * 0.62;
    const row = plants.filter(({ near }) => near > 0.5 && near < 0.9);
    const lucky = row.reduce((a, b) =>
      Math.abs(b.x - goal) < Math.abs(a.x - goal) ? b : a,
    );
    Object.assign(lucky, {
      lucky: true,
      radius: biggest * 1.1,
      y: height * 0.42,
      x: goal,
      turn: 0.78,
    });
    const seeds = Array.from({ length: Math.round(columns / 7) }, () => [
      random(),
      random(),
      random() * 6,
    ]);
    const { pointer } = grid;
    const clock = createClock();
    // Taps send a ring of wind over the field.
    let gusts = [];
    const blow = (time, seconds) => {
      for (const [x, y] of pointer.taps.splice(0))
        gusts.push({ x, y, start: time });
      gusts = gusts.filter(({ start }) => time - start < 1.6);
      const reach = Math.max(biggest * 1.1, 7);
      for (const { x, y, radius, bend } of plants) {
        let goal = 0;
        if (pointer.over) {
          const [dx, dy] = [x - pointer.x, y - pointer.y];
          const near = Math.exp(-((dx * dx + dy * dy) / (reach * reach)));
          // They make room for the hand, and follow when it moves.
          goal =
            (dx < 0 ? -1 : 1) * near * radius * (pointer.held ? 0.85 : 0.55);
          bend.speed +=
            clamp(pointer.vx, -150, 150) *
            near *
            seconds *
            6 *
            (radius / biggest);
        }
        for (const gust of gusts) {
          const far = Math.hypot(x - gust.x, y - gust.y);
          const ring = band(far - (time - gust.start) * columns * 0.7, biggest);
          bend.speed +=
            Math.sign(x - gust.x) *
            ring *
            radius *
            seconds *
            34 *
            (1 - (time - gust.start) / 1.6);
        }
        spring(bend, goal, seconds, 45, 0.28);
        bend.at = clamp(bend.at, -radius * 1.1, radius * 1.1);
      }
    };
    const draw = (time) => {
      const seconds = clock(time);
      if (seconds) blow(time, seconds);
      stars(grid, time, Math.floor(rows * 0.4), plain, 0.988);
      const wind = (x, y) =>
        band(
          (((((x + y * 0.5) / columns - time * 0.28) % 1.5) + 1.5) % 1.5) -
            0.75,
          0.13,
        );
      for (const { x, y, radius, turn, near, phase, lucky, bend } of plants) {
        const grown = unfold(
          (time - 0.2 - (x / columns) * 0.7 - (1 - near) * 0.3) / 0.9,
        );
        if (grown <= 0) continue;
        const bent = bend.at / radius;
        const gust = wind(x, y) + Math.min(0.7, Math.abs(bent) * 0.5);
        const sway =
          (Math.sin(time * 1.3 + phase) * 0.12 + wind(x, y) * 0.4) * radius +
          bend.at;
        const [px, py] = [
          x + sway,
          y +
            height * 0.3 * (1 - grown) +
            gust * radius * 0.08 +
            Math.abs(bend.at) * 0.18,
        ];
        for (let sy = py; sy < height; sy += aspect * 0.9) {
          const t = (sy - py) / (height - py);
          grid.put(
            Math.round(
              px +
                (x - px) * Math.min(1, t * 1.6) +
                Math.sin(t * 3 + phase) * radius * 0.12,
            ),
            Math.floor(sy / aspect),
            lucky ? 0.6 : 0.2 + 0.25 * near,
            sway > 1.5 ? 47 : 124,
            lucky ? gold : green,
          );
        }
        drawLeaf(grid, {
          x: px,
          y: py,
          radius: radius * grown,
          turn:
            turn +
            (sway - bend.at) * 0.03 +
            bent * 0.5 +
            Math.sin(time * 0.6 + phase) * 0.08,
          hearts: lucky ? 4 : 3,
          light: lucky ? 1.12 : (0.42 + 0.5 * near) * (1 + 0.75 * gust),
          flat: lucky ? 0.95 : 0.8 + 0.1 * near,
          tone: lucky ? gold : green,
          gap: 1.3,
        });
        if (lucky)
          for (let k = 0; k < 9; k++) {
            const age = (time * 0.32 + k / 9) % 1;
            const angle = k * 2.4 + Math.floor(time * 0.32 + k / 9) * 1.7;
            const far = radius * (0.75 + age * 0.75);
            drawGlow(
              grid,
              Math.round(px + Math.cos(angle) * far),
              Math.floor((py + Math.sin(angle) * far * 0.9) / aspect),
              Math.sin(age * Math.PI) * smooth(1.4, 2.4, time),
              gold,
            );
          }
      }
      for (const [a, b, phase] of seeds) {
        const x = ((a + time * 0.035) % 1) * columns;
        const y =
          height * (0.1 + 0.6 * b) +
          Math.sin(time * 0.8 + phase) * height * 0.04;
        const value = clamp(Math.sin(time * 1.6 + phase * 3) * 1.3);
        if (phase > 3)
          drawGlow(grid, Math.round(x), Math.floor(y / aspect), value * 0.8);
        else
          grid.put(
            Math.round(x),
            Math.floor(y / aspect),
            0.3 + value * 0.4,
            42,
            plain,
          );
      }
      sweep(grid, time, { amount: 0.45 });
    };
    return Object.assign(draw, { interactive: true });
  },
};
