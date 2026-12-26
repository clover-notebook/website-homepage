// The news about the desktop app, newest first. It has the same form as the
// updates of the IDE: `text` is plain, `details` and `banner` are HTML, and the
// classes for a banner are in news.css. Write only what is true today.

const banner = (tone, drawing) =>
  `<svg class="news-banner" viewBox="0 0 320 80" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style="--tone: var(--${tone})">${drawing}</svg>`;

export default [
  {
    id: "desktop-plan",
    date: "2026-12-26",
    title: "The desktop app is being planned",
    text: "It will be an app of its own for Windows, macOS and Linux, written in Rust. There’s nothing to download yet, but its place on GitHub is ready.",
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
