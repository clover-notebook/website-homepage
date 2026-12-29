// Shapes made of many points take a while to calculate. Done at once, that
// stops the page for a moment, so a scene only says what it needs, and the
// stage calculates it in small steps before it shows the scene.

let collected;

/**
 * Something that is calculated later. `steps` is a generator that pauses often
 * and returns the result. Who asks for `value` too early waits for the rest.
 */
export function later(steps) {
  const run = steps();
  let result;
  const work = {
    done: false,
    advance() {
      if (work.done) return;
      const { done, value } = run.next();
      if (done) {
        work.done = true;
        result = value;
      }
    },
    get value() {
      while (!work.done) work.advance();
      return result;
    },
  };
  collected?.push(work);
  return work;
}

/**
 * Calls `create` and collects what it leaves for later. `advance(end)` works on
 * that until the clock shows `end`, and says whether everything is ready.
 */
export function plan(create) {
  const outer = collected;
  const works = (collected = []);
  let result;
  try {
    result = create();
  } finally {
    collected = outer;
  }
  let next = 0;
  return {
    result,
    advance(end) {
      while (next < works.length) {
        if (works[next].done) next++;
        else if (performance.now() >= end) return false;
        else works[next].advance();
      }
      return true;
    },
  };
}
