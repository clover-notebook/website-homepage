import { motion } from "./ascii/stage.js";

// Milliseconds at normal speed.
const hold = 5600;
const selecting = 650;
const choosing = 750;
const accepting = 550;
const perLetter = 55;

const create = (className, ...children) => {
  const element = document.createElement("span");
  element.className = className;
  element.append(...children);
  return element;
};
const wait = (time) =>
  new Promise((resolve) => setTimeout(resolve, time / motion.speed));

/**
 * Lets `words` take turns with the word already in `place`, the way an editor
 * completes code: the word is selected, a list offers the others, and the
 * chosen one is typed. People who use a screen reader always hear the first.
 */
export function rotateWords(place, words) {
  const first = create("shown", ...place.childNodes);
  const labels = [first.textContent, ...words];
  const all = [first, ...words.map((word) => create("", word))];
  const rows = labels.map((label) => create("", label));
  const list = create("completions", ...rows);
  const caret = create("caret");
  for (const element of [...all.slice(1), list, caret])
    element.ariaHidden = "true";
  place.append(...all, caret, list);

  const mark = (row) =>
    rows.forEach((other) => other.classList.toggle("chosen", other === row));

  const toLeft = getComputedStyle(place).direction === "rtl";
  /** Where the caret is after a word, in em so that it follows the size. */
  function endOf(word) {
    const width =
      word.offsetWidth / parseFloat(getComputedStyle(place).fontSize);
    return `${toLeft ? -width : width}em 0`;
  }

  /** Shows a word from its first letter to its last, with the caret ahead. */
  function type(index) {
    const letters = [...labels[index]].length;
    const timing = {
      duration: (letters * perLetter) / motion.speed,
      easing: `steps(${letters})`,
    };
    // Cutting the picture of the word keeps Arabic letters joined.
    const hidden = toLeft ? "-1em -1em -1em 100%" : "-1em 100% -1em -1em";
    const visible = toLeft ? "-1em -1em -1em 0" : "-1em 0 -1em -1em";
    all[index].animate(
      { clipPath: [`inset(${hidden})`, `inset(${visible})`] },
      timing,
    );
    caret.style.translate = endOf(all[index]);
    caret.animate({ translate: ["0 0", caret.style.translate] }, timing);
    return wait(timing.duration);
  }

  /** The steps of one change. Any of them can be the last, after a pause. */
  async function edit(shown, next) {
    all[shown].classList.add("selected");
    await wait(selecting);
    if (!motion.allowed) return;
    mark(rows[shown]);
    list.classList.add("open");
    await wait(choosing);
    if (!motion.allowed) return;
    mark(rows[next]);
    await wait(accepting);
    if (!motion.allowed) return;
    list.classList.remove("open");
    all[shown].className = "";
    all[next].className = "shown";
    await type(next);
  }

  async function run() {
    let shown = 0;
    for (;;) {
      await wait(hold);
      if (!motion.allowed || document.hidden) continue;
      const next = (shown + 1) % all.length;
      await edit(shown, next);
      list.classList.remove("open");
      all[shown].classList.remove("selected");
      if (all[next].className) shown = next;
    }
  }
  document.fonts.ready.then(() => {
    caret.style.translate = endOf(first);
  });
  run();
}
