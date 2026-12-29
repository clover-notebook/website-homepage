import assert from "node:assert/strict";
import { test } from "node:test";
import { later, plan } from "../site/ascii/later.js";

const count = (to) =>
  later(function* () {
    let sum = 0;
    for (let i = 1; i <= to; i++) {
      sum += i;
      yield;
    }
    return sum;
  });

test("Work is done in steps, and only while there is time", () => {
  let work;
  const { result, advance } = plan(() => {
    work = count(3);
    return "scene";
  });
  assert.equal(result, "scene");
  assert.equal(advance(0), false);
  assert.equal(work.done, false);
  assert.equal(advance(Infinity), true);
  assert.equal(work.done, true);
  assert.equal(work.value, 6);
});

test("Who asks too early gets the result all the same", () => {
  const work = count(4);
  assert.equal(work.value, 10);
  assert.equal(plan(() => work).advance(0), true);
});
