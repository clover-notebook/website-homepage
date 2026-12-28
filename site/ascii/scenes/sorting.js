import { plain } from "../grid.js";
import { band, clamp, smooth } from "../math.js";
import { createHand, playable } from "../play.js";
import { spring } from "../touch.js";

/** Every step of a quicksort: the values, and what it looks at. */
function quicksort(values) {
  const steps = [];
  const note = (a, b, pivot) =>
    steps.push({ values: [...values], a, b, pivot });
  const sort = (from, to) => {
    if (from >= to) return;
    const middle = values[(from + to) >> 1];
    let [i, j] = [from, to];
    while (i <= j) {
      while (values[i] < middle) note(i++, j, middle);
      while (values[j] > middle) note(i, j--, middle);
      if (i <= j) {
        [values[i], values[j]] = [values[j], values[i]];
        note(i++, j--, middle);
      }
    }
    sort(from, j);
    sort(i, to);
  };
  sort(0, values.length - 1);
  return steps;
}

// Columns of light find their order.
export const sorting = {
  seconds: 11,
  still: 4,
  create(grid, random) {
    const { columns, rows } = grid;
    const wide = columns < 90 ? 2 : 3;
    const count = Math.floor((columns * 0.92) / wide);
    const values = Array.from({ length: count }, (_, i) => (i + 1) / count);
    for (let i = count - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [values[i], values[j]] = [values[j], values[i]];
    }
    const heights = [...values];
    const steps = quicksort(values);
    const left = Math.round((columns - count * wide) / 2);
    const hand = createHand(grid);
    // The hand pulls the columns up, and they swing back.
    const lifts = heights.map(() => ({ at: 0, speed: 0 }));
    const draw = (time) => {
      const progress = clamp((time - 0.6) / 7.2);
      const step =
        steps[Math.min(steps.length - 1, Math.floor(progress * steps.length))];
      const done = progress === 1;
      for (let i = 0; i < count; i++) {
        heights[i] += (step.values[i] - heights[i]) * 0.45;
        const grown = smooth(0, 1, time * 1.6 - (i / count) * 0.6);
        const lift = lifts[i].at * grown;
        const tall = (heights[i] * 0.82 + lift) * rows * grown;
        const looked = !done && (i === step.a || i === step.b);
        const sweep = done ? band(i / count - (time - 7.8) * 0.8, 0.07) : 0;
        for (let up = 0; up < tall; up++) {
          const height = up / rows;
          const cap = up + 1 >= tall;
          const value =
            0.16 +
            height * 0.62 +
            (cap ? 0.35 : 0) +
            sweep * 0.6 +
            clamp(Math.abs(lift) * 1.6, 0, 0.45);
          for (let x = 0; x < wide - (wide > 2 ? 1 : 0); x++)
            grid.put(
              left + i * wide + x,
              rows - 1 - up,
              looked ? 0.95 : clamp(value),
              0,
              looked ? plain : 0,
            );
        }
      }
      if (done) return;
      // The value that decides who goes left and who goes right.
      const row = Math.round(rows - 1 - step.pivot * rows * 0.82);
      for (let column = 0; column < columns; column += 2)
        if (!grid.light[row * columns + column])
          grid.put(column, row, 0.4, 45, plain);
    };
    return playable(grid, draw, (seconds, taps) => {
      hand.move(seconds);
      lifts.forEach((lift, i) => {
        const x = left + (i + 0.5) * wide;
        for (const [tap] of taps) {
          const far = (x - tap) / columns;
          lift.speed += 3 * Math.cos(far * 30) * band(far, 0.16);
        }
        const near = hand.on * band(x - hand.x, columns * 0.07);
        spring(lift, near * 0.24, seconds, 70, 0.22);
      });
    });
  },
};
