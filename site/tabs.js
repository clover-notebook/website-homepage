import { arrows } from "./direction.js";

/** Shows one panel at a time. Arrow keys move between the tabs. */
export function createTabs(list) {
  const tabs = [...list.querySelectorAll('[role="tab"]')];
  const panel = (tab) =>
    document.getElementById(tab.getAttribute("aria-controls"));
  function select(chosen) {
    for (const tab of tabs) {
      const on = tab === chosen;
      tab.ariaSelected = String(on);
      tab.tabIndex = on ? 0 : -1;
      panel(tab).hidden = !on;
    }
  }
  tabs.forEach((tab, i) => {
    tab.onclick = () => select(tab);
    tab.onkeydown = (event) => {
      const { ArrowLeft, ArrowRight } = arrows;
      const by = { ArrowUp: -1, ArrowDown: 1, ArrowLeft, ArrowRight }[
        event.key
      ];
      if (!by) return;
      event.preventDefault();
      const next = tabs[(i + by + tabs.length) % tabs.length];
      select(next);
      next.focus();
    };
  });
  // A link such as get.html#desktop opens that tab. So does one to a part of it.
  const follow = () => {
    const target = document.getElementById(location.hash.slice(1));
    const linked = target && tabs.find((tab) => panel(tab).contains(target));
    if (!linked || !panel(linked).hidden) return;
    select(linked);
    // The browser could not go to a part that was hidden.
    if (target !== panel(linked)) target.scrollIntoView();
  };
  addEventListener("hashchange", follow);
  // The address stays the same when it already named that tab.
  addEventListener("click", (event) => {
    const link = event.target.closest?.("a[href]");
    if (link?.href === location.href) follow();
  });
  follow();
}
