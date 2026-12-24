import { motion } from "./ascii/stage.js";

const hold = 3200;

/**
 * Lets `words` take turns with the word already in `place`, which people who
 * use a screen reader always hear.
 */
export function rotateWords(place, words) {
  const first = document.createElement("span");
  first.append(...place.childNodes);
  const others = words.map((word) => {
    const element = document.createElement("span");
    element.textContent = word;
    element.className = "next";
    element.ariaHidden = "true";
    return element;
  });
  const all = [first, ...others];
  place.append(...all);

  let shown = 0;
  function turn() {
    if (motion.allowed && !document.hidden) {
      const next = (shown + 1) % all.length;
      // The word that left long ago goes below again, where it can come from.
      for (const element of all)
        if (element !== all[shown]) element.className = "next";
      // Without this, a word would come from the place it once left to.
      place.getBoundingClientRect();
      all[shown].className = "gone";
      all[next].className = "";
      shown = next;
    }
    setTimeout(turn, hold / motion.speed);
  }
  setTimeout(turn, hold / motion.speed);
}
