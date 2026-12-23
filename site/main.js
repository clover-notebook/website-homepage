import { scenes } from "./ascii/scenes.js";
import { createStage, motion } from "./ascii/stage.js";

const shuffle = (list) => {
  const order = [...list];
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
};

/** All scenes in a random order. It never starts like the last visit. */
function heroOrder() {
  const order = shuffle(Object.keys(scenes));
  const key = "clover-homepage-scene";
  // Browsers that block storage throw here. Then a repetition is possible.
  try {
    if (order[0] === localStorage.getItem(key)) order.push(order.shift());
    localStorage.setItem(key, order[0]);
  } catch {}
  return order;
}

const name = document.getElementById("scene-name");
const wide = matchMedia("(min-width: 900px)");
const between = (low, value, high) => Math.max(low, Math.min(high, value));
const large = (width) => between(5.5, width / 125, 10);
const small = (width) => between(4.5, width / 72, 7);
const stages = {
  hero: {
    order: heroOrder(),
    cell: large,
    fade: wide.matches ? "left bottom" : "bottom",
    onScene: (scene) => (name.textContent = scene.name),
  },
  terminal: { order: ["terminal"], cell: small },
  chip: { order: ["chip"], cell: small },
  clover3d: { order: ["clover3d"], cell: small },
  nature: {
    order: shuffle(["night", "butterfly", "tree", "falling"]),
    cell: large,
    fade: wide.matches ? "left top bottom" : "top bottom",
  },
  gears: {
    order: ["gears"],
    cell: large,
    fade: wide.matches ? "right" : "",
  },
  footer: {
    order: shuffle(["vines", "waves", "meadow"]),
    cell: large,
    fade: "top",
  },
};
let hero;
for (const element of document.querySelectorAll("[data-stage]")) {
  const stage = createStage(element, stages[element.dataset.stage]);
  if (element.dataset.stage === "hero") hero = stage;
}
document.getElementById("next-scene").onclick = () => hero.next();

// Frames of characters around the clips and boxes.
for (const element of document.querySelectorAll("[data-frame]")) {
  const line = (title) => {
    const row = document.createElement("div");
    row.className = "frame-line";
    row.ariaHidden = "true";
    const fill = document.createElement("span");
    fill.textContent = "-".repeat(300);
    row.append(title ? `+-- ${title} ` : "+", fill, "+");
    return row;
  };
  element.prepend(line(element.dataset.frame));
  element.append(line());
}

// The page starts with still pictures. A clip loads when it comes near.
const clips = [...document.querySelectorAll("[data-clip]")];
const near = new Set();
function playClips() {
  for (const clip of clips) {
    const moving = motion.allowed && near.has(clip);
    const file = `media/${clip.dataset.clip}${moving ? "" : "-still"}.webp`;
    const image = clip.querySelector("img");
    if (image.getAttribute("src") !== file) image.src = file;
  }
}
const watcher = new IntersectionObserver(
  (entries) => {
    for (const { target, isIntersecting } of entries)
      if (isIntersecting) near.add(target);
      else near.delete(target);
    playClips();
  },
  { rootMargin: "200px" },
);
clips.forEach((clip) => watcher.observe(clip));

const buttons = document.querySelectorAll(".motion");
function setMotion(allowed) {
  motion.set(allowed);
  playClips();
  for (const button of buttons)
    button.textContent = allowed ? "Pause motion" : "Play motion";
}
buttons.forEach(
  (button) => (button.onclick = () => setMotion(!motion.allowed)),
);
setMotion(motion.allowed);
