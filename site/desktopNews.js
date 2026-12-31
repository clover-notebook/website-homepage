// The news about the desktop app, newest first. It has the same form as the
// updates of the IDE: `text` is plain, `details` and `banner` are HTML, and the
// classes for a banner are in news.css. Write only what is true today.

const banner = (tone, drawing) =>
  `<svg class="news-banner" viewBox="0 0 320 80" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style="--tone: var(--${tone})">${drawing}</svg>`;

export default [
  {
    id: "desktop-0-3",
    date: "2026-12-31",
    title: "Desktop IDE 0.3: hands on the keyboard",
    text: "Everything works without the mouse, screen readers know the whole window, and Visual Studio and WSL join in.",
    details: [
      "Build with the libraries of Visual Studio, or with the compilers in the Linux on your Windows computer.",
      "Measure whether a change really made your program faster, and bring back a file that you deleted by mistake.",
      "The function you are in stays at the top while you scroll, and eight more libraries make 112 with one button.",
    ],
    link: {
      label: "Everything in version 0.3",
      url: "https://github.com/clover-notebook/desktop-ide/releases/tag/v0.3.0",
    },
    // A keyboard with one key lit, and the ring of Tab going from part to part.
    banner: banner(
      "number",
      `<rect class="surface" x="86" y="14" width="148" height="54" rx="7" />
      <path class="stroke soft" d="M98 26H106M116 26H124M134 26H142M152 26H160M170 26H178M188 26H196M206 26H222" />
      <path class="stroke soft" d="M98 41H110M174 41H182M192 41H200M210 41H222" />
      <path class="thin" d="M98 56H112M206 56H222" />
      <path class="stroke" d="M128 56H192" />
      <rect class="surface" x="122" y="34" width="40" height="14" rx="3" />
      <path class="stroke" d="M130 41H152M147 37L152 41L147 45" />
      <path class="stroke soft" d="M44 30H68M44 41H68M44 52H60M252 30H276M252 41H276M260 52H276" />`,
    ),
  },
  {
    id: "desktop-0-2",
    date: "2026-12-30",
    title: "Desktop IDE 0.2: more libraries, calmer menus",
    text: "76 more libraries with one button, Git with one click, and menus that only show what you can use now.",
    details: [
      "Each library has a page that shows what it does, and the same search finds thousands of others from vcpkg.",
      "See where the memory of your program goes, read its machine code, put your commits in order, and pack a program for a friend.",
      "Projects of Code::Blocks and Visual Studio open as they are, and the app can take the colors of your VS Code theme.",
    ],
    link: {
      label: "Everything in version 0.2",
      url: "https://github.com/clover-notebook/desktop-ide/releases/tag/v0.2.0",
    },
    // A shelf of books, and one more that slides in.
    banner: banner(
      "string",
      `<path class="stroke" d="M70 66H250" />
      <rect class="surface" x="82" y="24" width="14" height="42" rx="2" />
      <rect class="surface" x="98" y="16" width="18" height="50" rx="2" />
      <rect class="surface" x="118" y="28" width="12" height="38" rx="2" />
      <rect class="surface" x="190" y="20" width="16" height="46" rx="2" />
      <rect class="surface" x="208" y="30" width="12" height="36" rx="2" />
      <rect class="surface" x="222" y="14" width="18" height="52" rx="2" />
      <path class="thin" d="M102 26H112M102 32H112M226 24H236M226 30H236M194 30H202M86 34H92" />
      <rect class="surface" x="150" y="6" width="20" height="46" rx="2" />
      <path class="stroke" d="M155 16H165M155 23H165" />
      <path class="stroke soft" d="M140 14V38M180 14V38" />
      <path class="stroke" d="M154 40L160 46L166 40" />`,
    ),
  },
  {
    id: "desktop-0-1",
    date: "2026-12-29",
    title: "The desktop IDE is here",
    text: "Version 0.1 is ready to download for Windows, macOS and Linux. It’s free, open source and written in Rust.",
    details: [
      "The compiler, the debugger and notebooks are ready as soon as it’s installed. raylib, SQLite and other libraries are one button away.",
      "It opens projects with CMake, Make or Meson, draws the memory of your program while you debug, and has tests, coverage and a profiler.",
      "It isn’t signed yet, so Windows and macOS warn you at the first start. If something goes wrong, please tell us on GitHub.",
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
    title: "Work on the desktop IDE begins",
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
