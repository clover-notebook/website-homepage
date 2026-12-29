import { green, plain } from "../grid.js";
import { createForm, createSet, pose } from "../forms.js";
import { leafLight } from "../leaf.js";
import { band, clamp, smooth, unfold } from "../math.js";
import { createHand, createRings, playable, shineOn } from "../play.js";
import { spring } from "../touch.js";

// What is written on the left pages. Each has its drawing on the right.
const pages = [
  [
    "#include <math.h>",
    "",
    "double wave(double x)",
    "{",
    "    return sin(x)",
    "         * exp(-x/9);",
    "}",
  ],
  [
    "// Four leaves.",
    "for (int i = 0;",
    "     i < 4; i++) {",
    "    turn(PI / 2);",
    "    heart(1.0);",
    "}",
  ],
  [
    "int fib(int n)",
    "{",
    "    if (n < 2)",
    "        return n;",
    "    return fib(n - 1)",
    "         + fib(n - 2);",
    "}",
  ],
];
/** Words of C are green. */
const tones = pages.map((lines) =>
  lines.map((line) => {
    const colors = Array(line.length).fill(plain);
    for (const word of line.matchAll(
      /#include|\/\/.*|\b(?:int|double|return|for|if|[\d.]+)\b/g,
    ))
      colors.fill(green, word.index, word.index + word[0].length);
    return colors;
  }),
);
const spread = 5;

// Code is written in a notebook, its result appears, and the page turns.
export const notebook = {
  seconds: spread * 3,
  still: 3.9,
  create(grid) {
    const { height, aspect, whole } = grid;
    // Its text stays in the part whose edges don't dissolve.
    const middle = whole.left + whole.columns / 2;
    const size = Math.min(whole.columns * 0.4, height * 0.54);
    const spacing = 0.5 / size;
    const set = createSet(grid);
    const [wide, deep] = [1, 0.72];
    // The height of a page above the table, from the middle outward.
    const lift = (u) => -0.1 * Math.sin(Math.PI * u ** 0.6) - 0.02;
    const book = createForm(spacing);
    for (const side of [1, -1]) {
      book.surface((u, v) => [side * u * wide, lift(u), (v * 2 - 1) * deep], {
        open: true,
        tone: plain,
        shade: (u, v) =>
          u > 0.975 || Math.abs(v - 0.5) > 0.485
            ? 0.75
            : 0.075 + 0.1 * smooth(0.1, 0, u),
      });
      book.surface(
        (u, v) => [side * u * (wide + 0.06), 0.05, (v * 2 - 1) * (deep + 0.05)],
        { open: true, shade: 0.75 },
      );
      book.surface(
        (u, v) => [side * u * wide, lift(u) + (0.05 - lift(u)) * v, deep],
        {
          open: true,
          tone: plain,
          shade: (u, v) => (Math.floor(v * 6) % 2 ? 0.7 : 0.3),
        },
      );
    }
    for (let i = 0; i < 9; i++) {
      const z = (i / 8 - 0.5) * 2 * (deep - 0.08);
      book.surface(
        (u, v) => [
          0.055 * Math.cos(u * 3.1416),
          -0.05 - 0.07 * Math.sin(u * 3.1416),
          z + (v - 0.5) * 0.035,
        ],
        { open: true, shade: 1.3 },
      );
    }
    const points = book.done();
    const hand = createHand(grid);
    const rings = createRings(grid, { trail: false });
    const lean = { at: 0, speed: 0 };
    const tip = { at: 0, speed: 0 };
    // A tap turns the page at once.
    let skipped = 0;
    const draw = (time) => {
      const read = time + skipped;
      const turn = Math.floor(read / spread);
      const own = read - turn * spread;
      const page = pages[turn % 3];
      const pitch = 0.95 + 0.04 * Math.sin(time * 0.5) + tip.at;
      set.look({
        x: middle,
        y: height * 0.52,
        size: size * unfold(time / 0.9),
        pitch,
        roll: 0.012 * Math.sin(time * 0.6) + lean.at,
        time,
      });
      set.draw(points, undefined, { shine: 0.25 });
      if (time < 0.8) return;
      const turned = smooth(spread - 0.95, spread, own);
      const start = turn ? 0.1 : 0.8;
      const total = page.join("").length;
      let left = Math.floor(clamp((own - start) / 2) * total);
      const rowDeep = Math.max(
        (aspect * 1.18) / (size * Math.sin(pitch)),
        0.17,
      );
      const spine = set.spot([-0.07, -0.05, 0]).column;
      const first = set.spot([-wide + 0.1, -0.1, -deep + 0.13]).column;
      let pen;
      page.forEach((line, i) => {
        const z = -deep + 0.13 + i * rowDeep;
        if (z > deep - 0.05 || left <= 0) return;
        const shown = line.slice(0, left);
        left -= line.length;
        const start = [-wide + 0.1, lift(0.5) - 0.02, z];
        set.write(start, shown, 0.95, tones[turn % 3][i], {
          first,
          last: spine,
        });
        pen = [
          start[0] +
            (shown.length * 1.12 + first - set.spot(start).column) / size,
          start[1],
          z,
        ];
      });
      // A pencil follows the writing.
      if (pen && own < start + 2.05)
        for (let t = 0; t < 0.5; t += spacing)
          for (const thick of [0, 1.2 / size])
            set.dot(
              [pen[0] + thick + t * 0.6, pen[1] - t * 0.7, pen[2] + t * 0.1],
              t < 0.05 ? 1 : 0.8 - 0.4 * t,
              t < 0.05 ? 47 : 0,
              t < 0.05 || t > 0.42 ? plain : green,
              undefined,
              1,
            );
      const drawn = smooth(start + 1.5, start + 2.9, own);
      const flash = ((own * 0.9) % 3) - 1.5;
      const put = (x, z, value, tone = green, code = 0) =>
        set.dot(
          [x, lift(x) - 0.02, z],
          clamp(value),
          code,
          tone,
          undefined,
          0.2,
        );
      const kind = turn % 3;
      if (drawn > 0 && kind === 0) {
        for (let x = 0.16; x < 0.92; x += spacing) put(x, 0, 0.3, plain, 45);
        for (let z = -0.55; z < 0.55; z += 0.04) put(0.16, z, 0.3, plain, 124);
        for (let x = 0.16; x < 0.16 + 0.76 * drawn; x += spacing) {
          const t = (x - 0.16) / 0.76;
          const z = -0.5 * Math.sin(t * 16 - time * 1.5) * Math.exp(-t * 1.4);
          for (let fill = 0; fill < Math.abs(z); fill += 0.045)
            put(x, fill * Math.sign(z), 0.3, green, 58);
          for (const thick of [0, 0.025])
            put(x, z + thick, 0.75 + 0.3 * band(t * 2 - 1 - flash, 0.2));
        }
      } else if (drawn > 0 && kind === 1) {
        const r = 0.46 * unfold(drawn);
        const [c, s] = [Math.cos(time * 0.4) / r, Math.sin(time * 0.4) / r];
        for (let x = -0.46; x < 0.46; x += spacing)
          for (let z = -0.6; z < 0.6; z += spacing) {
            const leaf = leafLight(x * c + z * s, z * c - x * s, 4);
            if (leaf > 0 && Math.abs(x) < 0.4)
              put(0.53 + x, z, leaf + 0.4 * band(x + z - flash, 0.12));
          }
      } else if (drawn > 0) {
        [1, 1, 2, 3, 5, 8, 13].forEach((n, i) => {
          const tall = (n / 13) * 1.05 * smooth(i / 9, i / 9 + 0.35, drawn);
          for (let x = 0; x < 0.075; x += spacing)
            for (let z = 0; z < tall; z += spacing * 1.4)
              put(
                0.16 + i * 0.112 + x,
                0.55 - z,
                0.45 + 0.45 * (z / 1.05) + 0.3 * band(i / 3 - 1 - flash, 0.2),
              );
        });
      }
      // The right page rises, bends and lands on the left.
      if (turned > 0 && turned < 1) {
        const sheet = createForm(spacing * 1.3)
          .surface(
            (u, v) => {
              const angle =
                turned * Math.PI +
                0.55 * Math.sin(turned * Math.PI) * (u - 0.6);
              return [
                Math.cos(angle) * u * wide,
                -0.03 -
                  Math.sin(clamp(angle, 0, Math.PI)) * u * 0.9 +
                  lift(u) * Math.abs(Math.cos(angle)),
                (v * 2 - 1) * deep,
              ];
            },
            {
              open: true,
              tone: plain,
              shade: (u, v) =>
                u > 0.96 || Math.abs(v - 0.5) > 0.48 ? 1.1 : 0.3,
            },
          )
          .done();
        set.draw(sheet, pose({}), { shine: 0.2 });
      }
      shineOn(grid, hand, rings, { strong: 0.3 });
    };
    return playable(grid, draw, (seconds, taps, time) => {
      hand.move(seconds);
      rings.move(seconds, taps);
      const aside = (hand.on * (hand.x - middle)) / whole.columns;
      spring(lean, aside * 0.16, seconds, 30, 0.5);
      spring(tip, hand.on * (hand.y / height - 0.5) * 0.3, seconds, 30, 0.5);
      const own = (time + skipped) % spread;
      if (taps.length && time > 0.8 && own < spread - 0.95)
        skipped += spread - 0.95 - own;
    });
  },
};
