import "./page.js";
import { texts } from "./texts.js";

// The documentation: a button that copies each program, and the search.

for (const listing of document.querySelectorAll(".program")) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = texts.copy;
  let back;
  button.onclick = async () => {
    try {
      await navigator.clipboard.writeText(
        listing.querySelector("code").textContent + "\n",
      );
    } catch {
      // Without permission, the program is at least selected.
      getSelection().selectAllChildren(listing.querySelector("code"));
      return;
    }
    button.textContent = texts.copied;
    clearTimeout(back);
    back = setTimeout(() => (button.textContent = texts.copy), 2000);
  };
  listing.querySelector(".try").before(button);
}

const find = document.getElementById("find");
if (find) {
  const lists = [...document.querySelectorAll(".library-list")];
  const others = document.querySelectorAll(".reference");
  const search = () => {
    const wanted = find.value.toLowerCase().split(/\s+/).filter(Boolean);
    const fits = (element) => {
      const text = element.textContent.toLowerCase();
      return wanted.every((word) => text.includes(word));
    };
    let found = false;
    for (const list of lists) {
      let any = false;
      for (const library of list.querySelectorAll("[data-library]")) {
        // The name of a library shows all of its functions.
        const whole = fits(library.querySelector("h3"));
        let shown = false;
        for (const row of library.querySelectorAll("[data-function]")) {
          row.hidden = !whole && !fits(row);
          shown ||= !row.hidden;
        }
        library.hidden = !shown;
        any ||= shown;
      }
      list.hidden = !any;
      found ||= any;
    }
    document.getElementById("not-found").hidden = found;
    document
      .querySelector("main")
      .classList.toggle("searching", wanted.length > 0);
    for (const other of others) other.hidden = wanted.length > 0;
  };
  find.hidden = false;
  find.oninput = search;
  // Enter opens the first function that is left.
  find.onkeydown = (event) => {
    if (event.key !== "Enter" || !find.value.trim()) return;
    const first = [...document.querySelectorAll("[data-function]")].find(
      (row) => row.offsetParent,
    );
    first?.querySelector("a").click();
  };
  // Browsers fill it in again when someone comes back to the page.
  search();
}
