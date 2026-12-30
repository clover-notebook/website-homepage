import { cream, gold, green, rose, sky, violet } from "../grid.js";
import { mirror, stars } from "../effects.js";
import { band, clamp, noiseAt, smooth } from "../math.js";
import { createHand, createSparks, playable } from "../play.js";
import { dab, lay, slope } from "../strokes.js";

const tones = [green, gold, rose, sky, violet, cream];

// Fireworks over a town by the water. Every tap sends one up.
export const fireworks = {
  seconds: 15,
  still: 4.35,
  create(grid, random) {
    const { columns, rows, height, aspect, pointer } = grid;
    const size = Math.min(columns, height);
    const shore = Math.round(rows * 0.8);
    const ground = shore * aspect;
    const hand = createHand(grid);
    const sparks = createSparks(grid, { fall: 26, life: 1.2 });
    const climb = 0.95;
    const life = 2.7;
    let seed = Math.floor(random() * 900);
    const make = (at, x, y, from, kind = seed % 4) => ({
      at,
      x,
      y,
      from,
      kind,
      seed: seed++,
      tone: tones[Math.floor(noiseAt(seed * 3) * 6)],
      other: tones[Math.floor(noiseAt(seed * 3 + 1) * 6)],
      reach: size * (0.24 + 0.12 * noiseAt(seed * 7)),
    });
    let shells = [];
    let next = 0.2;
    let now = 0;
    // Those that come by themselves.
    const plan = (time) => {
      while (next < time + 0.1) {
        shells.push(
          make(
            next,
            columns * (0.16 + 0.68 * random()),
            ground * (0.2 + 0.32 * random()),
            columns * (0.3 + 0.4 * random()),
          ),
        );
        next += 0.75 + random() * 0.8;
      }
    };
    const drawShell = (shell, time) => {
      const age = time - shell.at;
      const { x, y, from, kind, tone, other, reach, seed: own } = shell;
      if (age < 0) return;
      if (age < climb) {
        for (let k = 0; k < 9; k++) {
          const t = clamp((age - k * 0.022) / climb);
          const up = 1 - (1 - t) ** 2;
          const px = from + (x - from) * up + Math.sin(t * 22 + own) * 0.5;
          lay(
            grid,
            px,
            ground + (y - ground) * up,
            0.95 - k * 0.1,
            k < 2 ? cream : gold,
            k ? 58 : 124,
          );
        }
        return;
      }
      const since = age - climb;
      const left = 1 - since / life;
      if (left <= 0) return;
      // The flash of the first moment lights the sky.
      const flash = Math.exp(-since * 9);
      if (flash > 0.05)
        for (let a = 0; a < 6.28; a += 0.2)
          for (let r = 0; r < reach * 0.4; r += 2)
            lay(
              grid,
              x + Math.cos(a) * r,
              y + Math.sin(a) * r,
              flash * (1 - r / reach / 0.5),
              cream,
            );
      const many = kind === 2 ? 190 : 84;
      for (let i = 0; i < many; i++) {
        const n = noiseAt(own * 997 + i);
        let angle = (i / many) * 6.2832;
        let far = 1;
        let tint = tone;
        if (kind === 0) {
          // A ball: more of them seem to be near its middle.
          angle += n;
          far = Math.sqrt(1 - noiseAt(own * 31 + i) ** 2) * (0.92 + 0.08 * n);
          tint = i % 3 ? tone : other;
        } else if (kind === 1) {
          far = i % 2 ? 1 : 0.55;
          tint = i % 2 ? tone : other;
        } else if (kind === 2) {
          // A clover with four leaves.
          angle += 0.785;
          far =
            0.32 +
            0.72 *
              Math.abs(Math.sin(2 * (angle - 0.785))) ** 0.6 *
              (1 -
                0.18 * band(Math.abs(Math.sin(2 * (angle - 0.785))) - 1, 0.06));
          if (i % 3 === 0) far *= 0.62;
          tint = i % 3 ? green : cream;
        } else {
          // A willow: slow, golden and long.
          angle += n * 0.2;
          far = 0.65 + 0.4 * n;
          tint = i % 4 ? gold : cream;
        }
        const slow = kind === 3 ? 1.5 : 2.3;
        const tail = kind === 3 ? 9 : 5;
        let before;
        for (let k = 0; k < tail; k++) {
          const t = since - k * 0.055;
          if (t < 0) break;
          const spread = (1 - Math.exp(-t * slow)) * reach * far;
          const fall = (kind === 3 ? 0.055 : 0.032) * size * t * t;
          const px = x + Math.cos(angle) * spread;
          const py = y + Math.sin(angle) * spread + fall;
          const twinkle =
            left < 0.55
              ? 0.45 + 0.55 * noiseAt(i * 7 + Math.floor(time * 14))
              : 1;
          const value = (1.15 - k / tail) * Math.min(1, left * 1.7) * twinkle;
          if (py < ground && value > 0.07)
            lay(
              grid,
              px,
              py,
              value,
              k === 0 && since < 0.35 ? cream : tint,
              before ? slope(px - before[0], py - before[1]) : 42,
            );
          before = [px, py];
        }
      }
    };

    const homes = [];
    for (let x = -2; x < columns;) {
      const wide = Math.round(5 + 8 * random());
      homes.push({
        x,
        wide,
        tall: ground * (0.05 + 0.17 * random() ** 1.6),
        roof: random() < 0.4,
      });
      x += wide;
    }
    const draw = (time) => {
      if (!now) plan(Math.max(0, time));
      stars(grid, time, shore, cream, 0.988);
      let glare = 0;
      let color = green;
      for (const shell of shells) {
        drawShell(shell, time);
        const lit =
          Math.exp(-Math.max(0, time - shell.at - climb) * 2.2) *
          (time > shell.at + climb ? 1 : 0);
        if (lit > glare) [glare, color] = [lit, shell.tone];
      }
      for (const [k, { x, wide, tall, roof }] of homes.entries())
        for (let column = 0; column < wide; column++) {
          const peak = roof
            ? (1 - Math.abs((column + 0.5) / wide - 0.5) * 2) * wide * 0.5
            : 0;
          for (let y = ground - tall - peak; y < ground; y += aspect) {
            const row = Math.floor(y / aspect);
            const inside =
              y > ground - tall + aspect && column > 0 && column < wide - 1;
            const window =
              inside &&
              column % 2 === 1 &&
              row % 2 === 0 &&
              noiseAt(row * 77 + column + k * 13) > 0.45;
            const edge = !inside && y < ground - tall - peak + aspect;
            const value = window
              ? 0.62
              : 0.09 + 0.3 * glare * (edge ? 1 : 0.35) + (edge ? 0.12 : 0);
            dab(
              grid,
              x + column,
              y,
              value,
              window ? gold : glare > 0.3 ? color : green,
              window ? 35 : 0,
            );
          }
        }
      sparks.draw();
      if (hand.on > 0.1 && pointer.held)
        dab(grid, hand.x, hand.y, 1, cream, 42);
      mirror(grid, shore, time, 0.95);
    };
    return playable(grid, draw, (seconds, taps, time) => {
      now = time;
      hand.move(seconds);
      plan(time);
      for (const [x, y] of taps)
        shells.push(
          make(
            time,
            x,
            Math.min(y, ground * 0.85),
            clamp(x + (random() - 0.5) * size * 0.4, 4, columns - 4),
          ),
        );
      shells = shells.filter(({ at }) => time - at < climb + life).slice(-9);
      // A hand that moves holds a sparkler.
      if (
        (pointer.over || pointer.held) &&
        Math.hypot(pointer.vx, pointer.vy) > 6
      )
        sparks.burst(pointer.x, pointer.y, {
          many: 8,
          speed: size * 0.3,
          wide: 1,
        });
      sparks.move(seconds);
    });
  },
};
