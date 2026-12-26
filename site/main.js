import { topScenes } from "./ascii/scenes.js";
import { loadClip } from "./clips.js";
import "./news.js";
import { createHero, shuffle } from "./page.js";
import { fileOf, setFront, takeTurns } from "./pictures.js";
import { createSlider } from "./slider.js";
import { texts } from "./texts.js";
import { rotateWords } from "./words.js";

// The home page: its first animation, its title and the row of features.

/** Its scenes in a random order. It never starts like the last visit. */
function heroOrder() {
  const order = shuffle(topScenes);
  const key = "clover-homepage-scene";
  // Browsers that block storage throw here. Then a repetition is possible.
  try {
    if (order[0] === localStorage.getItem(key)) order.push(order.shift());
    localStorage.setItem(key, order[0]);
  } catch {}
  return order;
}

const name = document.getElementById("scene-name");
const hero = createHero(document.getElementById("hero-stage"), {
  order: heroOrder(),
  onScene: (id) => (name.textContent = texts.scenes[id]),
});
document.getElementById("next-scene").onclick = () => hero.next();

rotateWords(document.querySelector("h1 .word"), texts.words);

// In the slider only the clip in front plays. When it ends, the next one comes.
const list = document.querySelector(".slides");
const slides = [...list.children];
const names = [...document.querySelectorAll("[data-slide]")];
let slide = slides[0];
let ending;
function follow(length) {
  const index = slides.indexOf(slide);
  names[index].style.setProperty("--length", `${length}ms`);
  names[index].classList.add("playing");
  const next = slides[(index + 1) % slides.length].querySelector("[data-clip]");
  loadClip(fileOf(next.dataset.clip)).catch(() => {});
  // While someone drags, it waits and asks again.
  const end = () => {
    if (!slider.advance()) ending = setTimeout(end, 500);
  };
  ending = setTimeout(end, length);
}
function unfollow() {
  clearTimeout(ending);
  for (const name of names) name.classList.remove("playing");
}

takeTurns({ list, front: slide, onPlay: follow, onStop: unfollow });
const slider = createSlider({
  list,
  names,
  onChange(front) {
    slide = front;
    setFront(front);
  },
});
