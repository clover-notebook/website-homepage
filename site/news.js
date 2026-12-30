import "./page.js";
import { texts } from "./texts.js";

// Fills every [data-news] with updates. Those of the online IDE come from the
// published IDE, so that they appear here together with it.

const sources = {
  website: async () => {
    const file = "https://ide.clover-notebook.net/updates.json";
    const response = await fetch(file);
    if (!response.ok) throw new Error(`${file}: ${response.status}`);
    const { updates } = await response.json();
    return updates.map((update) => ({
      ...update,
      pictures: update.pictures.map(({ src, alt }) => ({
        src: new URL(src, file).href,
        alt,
      })),
    }));
  },
  desktop: async () => (await import("./desktopNews.js")).default,
};

const pages = { desktop: "desktop.html", website: "web-ide.html" };

/**
 * For the home page: the newest update of the desktop app and the two newest of
 * the web IDE, which has far more of them. One still shows without the other.
 */
sources.all = async () => {
  const newest = async (edition, count) =>
    (await sources[edition]())
      .slice(0, count)
      .map((update) => ({ ...update, edition }));
  const lists = await Promise.allSettled([
    newest("desktop", 1),
    newest("website", 2),
  ]);
  for (const { reason } of lists) if (reason) console.warn(reason);
  return lists
    .flatMap(({ value = [] }) => value)
    .sort((a, b) => b.date.localeCompare(a.date));
};

const dates = new Intl.DateTimeFormat(document.documentElement.lang, {
  dateStyle: "long",
  timeZone: "UTC",
});

function element(tag, properties = {}, ...children) {
  const made = Object.assign(document.createElement(tag), properties);
  made.append(...children);
  return made;
}

function details({ details, link, pictures = [] }, label) {
  const list = element("ul");
  for (const html of details) list.append(element("li", { innerHTML: html }));
  const more = element("details", {}, element("summary", {}, label), list);
  if (link)
    more.append(element("p", {}, element("a", { href: link.url }, link.label)));
  for (const { src, alt } of pictures)
    more.append(
      element("img", {
        loading: "lazy",
        width: 1200,
        height: 750,
        alt,
        src,
        onerror: ({ target }) => target.remove(),
      }),
    );
  return more;
}

/** An update with an `edition` links to its page. Others hold all their details. */
function article(update) {
  const { edition } = update;
  const more = texts.seeMore;
  const date = element(
    "time",
    { dateTime: update.date },
    dates.format(new Date(update.date)),
  );
  if (edition) date.append(` · ${texts.editions[edition]}`);
  const text = element(
    "div",
    { className: "news-text" },
    date,
    element("h3", { lang: "en", dir: "ltr" }, update.title),
    element("p", { lang: "en", dir: "ltr" }, update.text),
  );
  if (edition) {
    const link = element(
      "a",
      { href: `${pages[edition]}#news-${update.id}` },
      more,
    );
    link.ariaLabel = `${more}: ${update.title}`;
    text.append(element("p", {}, link));
  } else {
    const rest = details(update, more);
    for (const part of [...rest.children].slice(1))
      Object.assign(part, { lang: "en", dir: "ltr" });
    text.append(rest);
  }
  const made = element("article", { innerHTML: update.banner }, text);
  if (!edition) made.id = `news-${update.id}`;
  return made;
}

async function fill(place) {
  const list = place.querySelector(".news-list");
  const older = place.querySelector(".news-older");
  let updates;
  try {
    updates = await sources[place.dataset.news]();
  } catch (error) {
    console.warn(error);
    list.remove();
    place.querySelector(".news-failed").hidden = false;
    return;
  }
  const show = (count) => {
    const from = list.childElementCount;
    list.append(
      ...updates.slice(from, from + count).map((one) => article(one)),
    );
    if (older) older.hidden = list.childElementCount >= updates.length;
    return list.children[from];
  };
  show(3);
  list.classList.add("ready");
  if (!older) return;
  older.onclick = () => {
    const first = show(9).querySelector("summary");
    // The button may be gone now, and the keyboard goes on from the new ones.
    first.focus({ preventScroll: true });
  };
  // A link such as web-ide.html#news-tour leads to one update.
  const follow = () => {
    const id = location.hash.replace(/^#news-/, "");
    const index = updates.findIndex((update) => update.id === id);
    if (index < 0) return;
    show(Math.max(0, index + 1 - list.childElementCount));
    const linked = document.getElementById(`news-${id}`);
    linked.querySelector("details").open = true;
    linked.scrollIntoView();
  };
  addEventListener("hashchange", follow);
  follow();
}

// The list is only downloaded once someone comes near it.
const watcher = new IntersectionObserver(
  (entries) => {
    for (const { target, isIntersecting } of entries)
      if (isIntersecting) {
        watcher.unobserve(target);
        fill(target);
      }
  },
  { rootMargin: "800px" },
);
for (const place of document.querySelectorAll("[data-news]"))
  // An update in the address has to be there before the page can go to it.
  if (location.hash.startsWith("#news-") && place.dataset.news !== "all")
    fill(place);
  else watcher.observe(place);
