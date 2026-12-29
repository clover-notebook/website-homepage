// The news about the desktop app, newest first. It has the same form as the
// updates of the IDE: `text` is plain, `details` and `banner` are HTML, and the
// classes for a banner are in news.css. Write only what is true today.

const banner = (tone, drawing) =>
  `<svg class="news-banner" viewBox="0 0 320 80" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style="--tone: var(--${tone})">${drawing}</svg>`;

export default [
  {
    id: "desktop-0-1",
    date: "2026-12-29",
    title: "The desktop app is here",
    text: "Version 0.1, the first preview, is ready to download for Windows, macOS and Linux. It’s free, open source and written in Rust.",
    details: [
      "The compiler, the debugger and notebooks are ready as soon as it’s installed. raylib, SQLite and other libraries are one button away.",
      "It opens projects with CMake, Make or Meson, draws the memory of your program while you debug, and has tests, coverage and a profiler.",
      "It isn’t signed yet, so Windows and macOS warn you at the first start. People have only tried it on Linux so far, so please tell us what goes wrong.",
    ],
    link: {
      label: "Everything in version 0.1",
      url: "https://github.com/clover-notebook/desktop-ide/releases/tag/v0.1.0",
    },
    // A window on a screen, with an arrow that brings it there.
    banner: banner(
      "keyword",
      `<rect class="surface" x="92" y="8" width="136" height="54" rx="6" />
      <path class="thin" d="M92 20H228M118 20V62" />
      <path class="stroke soft" d="M99 30H111M99 39H108M99 48H111" />
      <path class="stroke soft" d="M128 30H146M128 41H142M128 52H150M182 30H218M190 41H214M184 52H206" />
      <path class="stroke" d="M166 26V48M157 40L166 49L175 40" />
      <path class="thin" d="M150 62V72M170 62V72M136 72H184" />`,
    ),
  },
  {
    id: "desktop-plan",
    date: "2026-12-26",
    title: "Work on the desktop app begins",
    text: "It will be an app of its own for Windows, macOS and Linux, written in Rust.",
    details: [
      "The goal is everything that the online IDE does, notebooks and libraries included, and then what a browser can’t do.",
      "Like the online IDE, it will be free and open source.",
    ],
    link: {
      label: "Its repository on GitHub",
      url: "https://github.com/clover-notebook/desktop-ide",
    },
    // Three windows on a sheet for technical drawings.
    banner: banner(
      "type",
      `<path class="lines" d="M0 16H320M0 32H320M0 48H320M0 64H320M16 0V80M48 0V80M80 0V80M112 0V80M144 0V80M176 0V80M208 0V80M240 0V80M272 0V80M304 0V80" />
      <rect class="surface soft" x="52" y="24" width="68" height="44" rx="5" />
      <rect class="surface soft" x="200" y="24" width="68" height="44" rx="5" />
      <rect class="surface" x="106" y="12" width="108" height="58" rx="6" />
      <path class="thin" d="M106 25H214M132 25V70" />
      <path class="stroke" d="M142 36H172M150 46H196M150 56H180" />
      <path class="stroke soft" d="M113 36H125M113 46H122M113 56H125" />`,
    ),
  },
];
