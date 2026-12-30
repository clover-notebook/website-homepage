import { motion } from "./ascii/stage.js";
import { startCamera, stopCamera } from "./camera.js";
import { loadClip, startClip } from "./clips.js";
import { theme } from "./theme.js";

// Pictures of the app come in both themes. The page starts with still ones, and
// a clip loads when it is on screen.
const shots = [...document.querySelectorAll("[data-shot]")];
const clips = [...document.querySelectorAll("[data-clip]")];
const near = new Set();
const playing = new Map();
export const fileOf = (name, end = "") => {
  // The clip about themes shows all of them.
  const light = theme.name === "light" && name !== "themes" ? "-light" : "";
  return new URL(`media/${name}${light}${end}.webp`, import.meta.url).href;
};
function show(image, file) {
  if (image.src.startsWith("blob:")) URL.revokeObjectURL(image.src);
  if (image.src !== file) image.src = file;
}

// Clips in a row take turns. `front` is the only one of them that plays.
let row;
/**
 * `list` holds slides with a clip each. `onPlay` gets how long the clip in
 * front lasts, and `onStop` tells that it no longer plays.
 */
export function takeTurns({ list, front, onPlay, onStop }) {
  row = { list, front, onPlay, onStop };
}
export function setFront(front) {
  row.onStop();
  row.front = front;
  showPictures();
}
const isFront = (clip) => row?.front.contains(clip);

async function play(clip, file) {
  const image = clip.querySelector("img");
  // Whatever starts this clip again replaces this mark.
  const turn = { file };
  playing.set(clip, turn);
  const inFront = isFront(clip);
  if (inFront) row.onStop();
  let length = 8000;
  let source = file;
  try {
    ({ source, length } = startClip(await loadClip(file), motion.speed));
  } catch {
    // Without the download there is still the picture itself to try.
  }
  if (playing.get(clip) !== turn) {
    if (source !== file) URL.revokeObjectURL(source);
    return;
  }
  stopCamera(image);
  show(image, source);
  // The camera and the clip have to start together.
  await image.decode().catch(() => {});
  if (playing.get(clip) !== turn) return;
  startCamera(image, clip.dataset.clip, {
    length,
    speed: motion.speed,
    repeats: !row?.list.contains(clip),
  });
  if (inFront) row.onPlay(length);
}
export function showPictures() {
  for (const image of shots) show(image, fileOf(image.dataset.shot));
  for (const clip of clips) {
    const { clip: name } = clip.dataset;
    const waits = row?.list.contains(clip) && !isFront(clip);
    if (motion.allowed && near.has(clip) && !waits) {
      if (playing.get(clip)?.file !== fileOf(name)) play(clip, fileOf(name));
      continue;
    }
    if (playing.delete(clip) && isFront(clip)) row.onStop();
    const image = clip.querySelector("img");
    stopCamera(image);
    show(image, fileOf(name, "-still"));
  }
}
/** Clips carry their speed inside, so the ones that play start again. */
export function restartClips() {
  playing.clear();
  showPictures();
}
const watcher = new IntersectionObserver(
  (entries) => {
    for (const { target, isIntersecting } of entries)
      if (isIntersecting) near.add(target);
      else near.delete(target);
    showPictures();
  },
  // Clips in the slider take turns, so theirs starts once half of it shows.
  { threshold: [0, 0.5] },
);
clips.forEach((clip) => watcher.observe(clip));
// A browser may stop pictures while nobody looks, but not the camera.
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) restartClips();
});
