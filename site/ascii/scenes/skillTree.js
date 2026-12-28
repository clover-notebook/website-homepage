import { green, plain } from "../grid.js";
import { drawGlow, drawLeaf } from "../forms.js";
import { band, clamp, noiseAt, smooth, unfold } from "../math.js";
import {
  createAir,
  createHand,
  createRings,
  createSparks,
  playable,
  shineOn,
} from "../play.js";

/** How long it takes to fill the tree and start again. */
const round = 13;
/** How long the light travels from a skill to the next one. */
const travel = 0.7;

// Each skill has its place, from the left and from the bottom, the skills it
// builds on, and the second in which it is learned.
const skills = [
  { x: 0, y: 0, after: [], at: 1.4 },
  { x: -0.48, y: 0.24, after: [0], at: 2.6 },
  { x: 0.48, y: 0.24, after: [0], at: 3.5 },
  { x: -0.88, y: 0.5, after: [1], at: 5.2 },
  { x: 0, y: 0.5, after: [1, 2], at: 4.5 },
  { x: 0.88, y: 0.5, after: [2], at: 6.9 },
  { x: -0.46, y: 0.74, after: [3, 4], at: 6.2 },
  { x: 0.46, y: 0.74, after: [4, 5], at: 7.9 },
  { x: 0, y: 1, after: [6, 7], at: 9.1 },
];
const last = skills.length - 1;

// A skill tree, as in a game: learning a skill opens those that build on it.
// The last one is a clover.
export const skillTree = {
  seconds: round,
  still: 10.5,
  create(grid) {
    const { columns, rows, aspect, height } = grid;
    const wide = Math.min(columns * 0.4, height * 0.62);
    const tall = height * 0.64;
    const radius = Math.max(1.9, Math.min(wide * 0.13, height * 0.062));
    const homes = skills.map(({ x, y }) => [
      columns / 2 + x * wide,
      height * 0.88 - y * tall,
    ]);
    const places = [...homes];
    const opens = skills.map(({ after }) =>
      Math.max(0, ...after.map((id) => skills[id].at + travel)),
    );

    const hand = createHand(grid);
    const air = createAir(grid, { stiff: 40, damped: 0.25, most: 8 });
    const rings = createRings(grid);
    const sparks = createSparks(grid, { fall: 14 });
    // The skills that someone touched, or tapped, glow for a moment.
    const touched = skills.map(() => 0);

    function drawLink(from, to, time, shown) {
      const [ax, ay] = places[from];
      const [bx, by] = places[to];
      const length = Math.hypot(bx - ax, by - ay);
      const start = radius + 1.2;
      const end = length - (to === last ? radius * 2.9 : radius + 1.2);
      const head = ((time - skills[from].at) / travel) * length;
      for (let far = start; far <= end; far += 0.5) {
        const t = far / length;
        const pulse = head < length * 1.4 ? band(far - head, 2.2) : 0;
        const value = 0.2 + (far < head ? 0.3 : 0) + 0.6 * pulse;
        grid.put(
          Math.round(ax + (bx - ax) * t),
          Math.round((ay + (by - ay) * t) / aspect),
          clamp(value) * shown,
          pulse > 0.4 ? 42 : far < head ? 43 : 46,
          pulse > 0.4 ? plain : green,
        );
      }
    }

    function drawSkill(id, time, shown) {
      const [x, y] = places[id];
      const learned = smooth(0, 0.35, time - skills[id].at);
      const flash = Math.max(
        band(time - skills[id].at - 0.2, 0.3),
        touched[id],
      );
      const open = smooth(0, 0.3, time - opens[id]);
      // An open skill waits for its turn and breathes.
      const waiting = open * (1 - learned) * (0.25 + 0.2 * Math.sin(time * 6));
      const size = radius * (1 + 0.25 * flash);
      const reach = size + 1;
      for (
        let row = Math.floor((y - reach) / aspect);
        row <= Math.ceil((y + reach) / aspect);
        row++
      )
        for (
          let column = Math.floor(x - reach);
          column <= Math.ceil(x + reach);
          column++
        ) {
          const away = Math.hypot(column - x, row * aspect - y);
          if (away > size + 0.4) continue;
          const rim = away > size - 0.9;
          const value = rim
            ? 0.34 + waiting + 0.6 * learned
            : learned * (0.45 + 0.25 * (1 - away / size)) + 0.5 * flash;
          grid.put(
            column,
            row,
            clamp(value) * shown,
            0,
            rim && learned > 0.5 ? plain : green,
          );
        }
    }

    const draw = (now) => {
      const time = now % round;
      const shown = smooth(0, 0.8, time) * smooth(round, round - 0.9, time);
      if (!shown) return;
      skills.forEach(({ after }, id) => {
        for (const from of after) drawLink(from, id, time, shown);
      });
      for (let id = 0; id < last; id++) drawSkill(id, time, shown);

      const [x, y] = places[last];
      const learned = time - skills[last].at;
      const grown = unfold(learned / 0.7);
      drawLeaf(grid, {
        x,
        y,
        radius:
          radius *
          (2.2 + (learned > 0 ? 0.7 * grown : 0) + 0.5 * touched[last]),
        turn: 0.25 * Math.sin(time * 0.8) + touched[last] * 0.8,
        hearts: 4,
        light:
          (learned > 0 ? 1 : 0.35 + 0.15 * smooth(0, 0.3, time - opens[last])) *
          shown,
      });
      for (let i = 0; i < 8; i++) {
        const angle = i * 2.4 + time * 0.2;
        const far = radius * (3.6 + 1.6 * noiseAt(i));
        const blink = Math.max(0, Math.sin(time * 2 + i * 2.1)) ** 4;
        const row = Math.round((y + far * 0.7 * Math.sin(angle)) / aspect);
        if (row < 1 || row >= rows - 1) continue;
        drawGlow(
          grid,
          Math.round(x + far * Math.cos(angle)),
          row,
          blink * smooth(0.2, 0.9, learned) * shown,
          i % 2 ? plain : green,
        );
      }
      sparks.draw();
      shineOn(grid, hand, rings, { strong: 0.3 });
    };
    return playable(grid, draw, (seconds, taps) => {
      hand.move(seconds);
      air.move(seconds, taps);
      rings.move(seconds, taps);
      sparks.move(seconds);
      homes.forEach((home, id) => {
        const moved = air.at(...home);
        places[id] = home.map((n, axis) => n + moved[axis]);
        const [x, y] = places[id];
        let glow = hand.near(x, y, radius * 2) * 0.7;
        for (const tap of taps)
          if (Math.hypot(x - tap[0], y - tap[1]) < radius * 3) {
            glow = 1;
            sparks.burst(x, y, { many: 22, speed: radius * 14, wide: radius });
          }
        touched[id] = Math.max(glow, touched[id] * Math.exp(-seconds * 2.5));
      });
    });
  },
};
