// Every text of the website. The other languages have the same names, and
// the tests say when one is missing. Texts may contain HTML.
export default {
  // For the lang attribute, and for the language menu.
  locale: "en",
  name: "English",
  direction: "ltr",

  meta: {
    home: "Clover Notebook · Free online C/C++ IDE",
    homeDescription:
      "Clover Notebook is a free, open source IDE for C and C++ that runs in your browser. It runs every version, from C90 to C23 and from C++98 to C++26, with nothing to install.",
    homeShort:
      "A free, open source IDE for C and C++ that runs in your browser.",
    get: "Get Clover Notebook",
    getDescription:
      "Use Clover Notebook online, install it from your browser or download a version. A desktop app is upcoming.",
    story: "The story of Clover Notebook",
    storyDescription:
      "Why a C teacher makes Clover Notebook: every tool in one place, and notebooks for exercises.",
    docs: "Library documentation · Clover Notebook",
    docsDescription:
      "Every function of the C and C++ libraries made for Clover Notebook, explained with complete examples that you can run in your browser.",
  },

  bar: {
    skip: "Skip to the content",
    toTop: "Clover Notebook, to the top",
    toHome: "Clover Notebook, home page",
    pages: "Pages",
    introduction: "Introduction",
    features: "Features",
    libraries: "Libraries",
    docs: "Docs",
    why: "Why?",
    language: "Language",
    start: "Start coding",
  },

  foot: {
    license: "MIT license",
    top: "Back to top",
  },

  hero: {
    title: 'C/C++, <span class="word">reinvented</span>',
    text: "Clover Notebook is a complete C/C++ development environment on a web page: editor, Clang compiler, terminal, notebooks and more than 20 libraries. It’s free and open source, with nothing to install and no account.",
    download: "Download",
    speed: "Speed of the animations",
    slowest: "Slowest animations",
    slower: "Slower animations",
    normal: "Normal speed",
    next: "Next animation",
  },

  how: {
    title: "Everything is ready",
    install: "Nothing to install",
    installText:
      "A whole C compiler in 29 MB and more than 20 libraries, already set up.",
    offline: "Online and offline",
    offlineText: "After your first build, it keeps working without internet.",
    where: "Website today, desktop next",
    whereText: "Use it in your browser now. A desktop app is on its way.",
    image:
      "The program’s result beside the code: a pattern of three-leaf clovers with one bright four-leaf clover.",
  },

  get: {
    title: "Get Clover Notebook",
    frameDesktop: "desktop",
    frameWebsite: "website",
    desktop: `Desktop app <span class="tag">Upcoming</span>`,
    desktopText:
      "An app of its own for your computer, written in Rust, for what a browser can’t do. There’s no date yet.",
    follow: "Follow it on GitHub",
    more: "More about it",
    website: `Website <span class="tag now">Ready to use</span>`,
    websiteText:
      "The complete IDE in current versions of Chrome, Edge and Firefox. It’s always up to date, with nothing to install.",
    versions: "Versions and details",
  },

  news: {
    title: "What’s new",
    all: "All updates",
    older: "Show older updates",
    english: "The updates are written in English.",
    failed: `The updates can’t be loaded right now. You’ll also find them in <a href="{{ide}}">the online IDE</a>, on its start page.`,
  },

  features: {
    title: "What Clover Notebook can do",
    notebook: "Notebooks, for C",
    notebookText:
      "Write text, C and results in one document, and run it piece by piece. Change a number, run that cell again, and the chart follows.",
    notebookCells:
      "<strong>Cells share their variables,</strong> so you build on what already ran.",
    notebookCharts:
      "<strong>Charts, pictures and sound</strong> appear under the code that made them.",
    notebookFile:
      "<strong>One file</strong> keeps the text, code and charts, ready to share.",
    notebookImage:
      "A notebook with text, a cell of C and a chart of six clovers. A number is changed, the cell runs again and the clovers get more leaves.",
    steps: "Follow a program step by step",
    stepsText:
      "Play back a run, forwards or backwards, with its call stack and the value of each variable.",
    stepsImage:
      "The visualizer plays a recursive factorial. The current line, the call stack and the variables change at each step.",
    project: "Run a project with many files",
    projectText:
      "Press Run on the file with <code>main</code>. Clover Notebook finds the other <code>.c</code> files that the program needs and links them. Here, 150 lines of C draw the one lucky clover in a field.",
    projectImage:
      "A C project with several files. Pressing Run compiles it, and a pattern of clovers appears beside the code.",
  },

  more: {
    title: "And there’s more",
    list: "Features",
    historyName: "History",
    errorsName: "Errors",
    coverageName: "Coverage",
    renameName: "Rename",
    terminalName: "Terminal",
    librariesName: "Libraries",
    filesName: "Files",
    themesName: "Themes",
    githubText:
      "Open a repository, edit it and commit without leaving the page. You can also get changes and solve conflicts.",
    githubImage:
      "A GitHub repository opens. After an edit, a commit message is written and the file is committed to main.",
    history: "History",
    historyText:
      "Every change of a file is listed. One click brings an earlier version back, and the present one stays in the list.",
    historyImage:
      "A color in the code is changed. In the History panel, a click on an earlier line restores it.",
    errors: "Clear errors",
    errorsText:
      "Clang’s messages appear on the line they’re about, often with the fix.",
    errorsImage:
      "An error message appears beside a line with a misspelled name. The name is corrected and the program runs.",
    coverage: "Code coverage",
    coverageText:
      "See which lines ran, how often, and which ones your tests missed. A profiler is in the same Run menu.",
    coverageImage:
      "After a run with coverage, lines that ran are green and lines that never ran are red.",
    rename: "Rename everywhere",
    renameText:
      "Press F2 on a name. You see every place it will change, in all connected files, before anything does.",
    renameImage:
      "A function is renamed. A window lists its six uses in three files before anything changes.",
    terminal: "A terminal that moves",
    terminalText:
      "Answer your program’s questions, then dock the terminal, let it float, or send it to a second screen.",
    terminalImage:
      "A program asks for a name in the terminal. Then the terminal moves to the right and floats over the code.",
    libraries: "Libraries in one click",
    librariesText:
      "Search the list and add an include. Each library has an example and its documentation.",
    librariesImage:
      "A search for SQLite in the Libraries panel. A click adds its include to the file.",
    markdown: "Markdown as on GitHub",
    markdownText:
      "Preview formulas, diagrams and tables, and save the result as PDF.",
    markdownImage:
      "A Markdown file with a formula, a diagram and a table, then its text.",
    files: "Many kinds of files",
    filesText:
      "CSV opens as a table and JSON as a tree. PDF and images open too, and any other file shows its bytes.",
    filesImage:
      "A CSV table, a JSON tree, a picture and the bytes of a binary file, one after the other.",
    themes: "Nine themes",
    themesText:
      "They’re just presets. Every color is yours to change, so make Clover Notebook look exactly the way you want.",
    themesImage: "The same project in nine themes, one after the other.",
  },

  custom: {
    title: "Your C, your way",
    text: "Just like in a desktop app, almost everything is yours to set.",
    standard: "Any C and any C++",
    standardText:
      "Pick C from C90 to C23 or C++ from C++98 to C++26, with or without the GNU extensions. Change it whenever you like.",
    build: "Your build",
    buildText:
      "Choose the optimization, the warnings, the program’s arguments and how long it may run.",
    workspace: "Your workspace",
    workspaceText:
      "Move the terminal, and change every color and the size of the text.",
  },

  private: {
    title: "Your code stays with you",
    text: "Programs are compiled and run in your browser, and your files are saved there as you type. Once Clover Notebook has built a program, it also works offline.",
    github:
      "Your code only leaves your computer if you connect your own GitHub account, to sync workspaces through a private repository or to commit to your projects.",
  },

  libraries: {
    title: "More than 20 libraries, already there",
    text: `SQLite, raylib<a class="star" href="#subset" aria-label="Note about raylib">*</a>, SDL<a class="star" href="#subset" aria-label="Note about SDL3">*</a>, neural networks: write the <code>#include</code> and press Run. There’s nothing to install or link, and it all runs in the browser.`,
    examples: "Examples of libraries",
    part: "A part of its 2D functions",
    sqlite: "A database",
    sqliteImage:
      "The terminal lists three plants, from the fewest leaves to the most.",
    raylib: "2D games and drawing",
    raylibImage: "A four-leaf curve in green and blue, drawn with circles.",
    sdl: "2D graphics",
    sdlImage: "Twenty green bars whose heights form a wave.",
    kann: "Neural networks",
    kannImage: "A chart of the network’s answers. They form a heart.",
    miniaudio: "Sound and effects",
    miniaudioImage: "A player with the sound “Four notes with an echo”.",
    stb: "Pictures",
    stbImage:
      "A pattern of clovers. Its right half is a print in four shades of gray.",
    games: "Games and interfaces",
    gamesText:
      "microui for windows and buttons, raymath for vectors and matrices",
    signals: "Signals and music",
    signalsText:
      "KISS FFT for frequencies, TinySoundFont for instruments and MIDI",
    data: "Data and tests",
    dataText: "cJSON, stb_ds for arrays and hash tables, Unity for unit tests",
    own: "Made for Clover Notebook",
    ownText:
      "Small headers that show charts, pictures and sounds, or compute statistics",
    note: `<span class="star">*</span> raylib and SDL3 are subsets: they cover a part of their 2D functions in the browser. <a href="docs/">Read the documentation of every library</a>`,
  },

  academy: {
    title: `Clover Notebook Academy <span class="tag">Upcoming</span>`,
    text: "A place to learn C programming with Clover Notebook. It’s still being prepared, and there’s no date yet.",
  },

  docs: {
    title: "Library documentation",
    text: "Every function, explained with complete programs. Press <strong>Try it</strong> to open one in the online IDE, then run it and change it.",
    search: "Find a function",
    none: "No function has this name.",
    own: "Made for Clover Notebook",
    ownText:
      "Small, open source C libraries. They’re built into the IDE and work the same in any other C or C++ program.",
    browser: "raylib and SDL3 in the browser",
    browserText:
      "The IDE has its own small versions of these two libraries. These functions work today.",
    others: "Other libraries in the IDE",
    othersText:
      "Their authors document them. Each link opens the official pages.",
    standard: "Standard C",
    list: "Libraries",
    english: "The reference is written in English.",
    source: "Edit this page on GitHub",
    try: "Try it",
    tryTitle: "Open this program in Clover Notebook",
    read: "Read the documentation",
  },

  about: {
    hello: "Hey, I’m Simon, and I teach C programming.",
    reason:
      "When you teach C every day, it’s a bit of a struggle to find one setup that works for everyone, on every computer, powerful or not. That’s what made me create Clover Notebook.",
    ai: "Fair warning: I used AI tools (namely Claude and ChatGPT) to build this whole project. Large-scale projects like this are really insane for a solo dev. But I hope this won’t refrain you from using it.",
    use: "It can be really good for learning, for your own projects, for challenges, for everything. It’s not only for learning: you can use it just like any IDE. I do too, for my own C projects.",
    free: "It’s entirely free and open source, under the MIT license, so do what you like with it. And if you want to help, you’re very welcome!",
    more: "More about why I made it",
    ide: "The online IDE",
    libraries: "The C libraries and their documentation",
    page: "This page and its ASCII animations",
    issues: "Issues",
    issuesText: "Report a bug or suggest an idea",
    credits: `It’s built with Clang and LLVM, WASI libc, CodeMirror, React and Lucide, among others. Their licenses are in the <a href="https://ide.clover-notebook.net/third-party/notices.txt">third-party notices</a>.`,
  },

  editions: {
    list: "Editions",
    desktop: "<strong>Desktop</strong> Upcoming",
    website: "<strong>Website</strong> Ready to use",
    version: "Version",
    app: "An app of its own",
    appText:
      "Clover Notebook for the desktop will be a separate app, written in Rust. It’s for what a browser can’t do, such as using every core of your processor and direct access to your computer.",
    none: "None yet",
    noDate:
      "There’s no date yet. Once there is a first version, you’ll choose it here.",
    until: "Until then",
    untilText:
      "You can install the website as an app. In Chrome or Edge, open Clover Notebook and use the install button in the address bar. It gets its own window and icon.",
    online: "The complete IDE, in your browser",
    latest: "Latest, online",
    first: "0.2.0, December 23, 2026",
    onlineText:
      "Always the newest version, with nothing to install and no account. It works in current versions of Chrome, Edge and Firefox.",
    firstText:
      "The first release, as a ZIP of 35 MB. It never changes, so you can come back to it. Unpack it, then start a small web server in its folder:",
    firstOpen:
      "Then open <code>http://localhost:8000</code>. Signing in with GitHub only works on the official website.",
    download: "Download 0.2.0",
    inside: "What’s in this version",
    expect: "What to expect",
    versions:
      "<strong>Every version of C and C++:</strong> C90, C99, C11, C17 and C23, and C++98 to C++26. Switch with one click.",
    run: "<strong>First run:</strong> the compiler downloads once, about 29 MB. After that, building also works offline.",
    install:
      "<strong>Install the website as an app:</strong> open it in Chrome or Edge and use the install button in the address bar. It gets its own window and works offline after the first build.",
    copy: `<strong>Keep your own copy:</strong> download <a href="{{releaseZip}}">version 0.2</a> as a ZIP of 35 MB and serve it yourself. It never changes, even when the website does.`,
    files:
      "<strong>Your files</strong> stay in your browser. Export a ZIP or connect GitHub to keep a copy elsewhere.",
    limits:
      "<strong>Browser limits:</strong> threads take turns on one processor core, and direct access to hardware isn’t available.",
  },

  story: {
    title: "Why I made Clover Notebook",
    text: "I teach C programming, and I use a lot of software for it every day. One day I thought: it would be great to have everything in one place, on any computer.",
    notebook: "Why there’s a notebook",
    notebookText:
      "A notebook can hold the question, the code to complete and the check, all in one file. That’s why I made it: you can write exercises for others, or learn by yourself.",
    exercise: `This one is ready to try: <a href="{{root}}exercise.ccnb" download>download the exercise</a> and open it in Clover Notebook.`,
    exerciseImage:
      "A notebook with an exercise. A function is completed, and after Run All the three checks below say correct.",
    learning: "Still worth learning",
    learningText:
      "We don’t really need to write big projects by hand nowadays. I still find it really interesting to learn programming, and a small notebook is a good place to begin.",
    developer: "One developer, with AI",
    developerText:
      "It’s just me so far. Claude and ChatGPT are the tools that let one person make a whole IDE, and I use the result for my own C challenges.",
    next: "What comes next",
    nextText:
      "A desktop app, written in Rust, will join the website. It’s for what a browser can’t do.",
    desktop: "About the desktop app",
  },

  // What the scripts show.
  script: {
    // They take turns with the last word of `hero.title`.
    words: ["simplified", "improved", "reimagined", "unlocked"],
    useDark: "Use the dark theme",
    useLight: "Use the light theme",
    pause: "Pause motion",
    play: "Play motion",
    copy: "Copy",
    copied: "Copied",
    seeMore: "See more",
    // The names of the ASCII animations, by the names of their files.
    scenes: {
      logo: "The logo",
      clover3d: "3D clover",
      butterfly: "Butterfly",
      flower: "Flower",
      dandelion: "Dandelion",
      fern: "Fern",
      bird: "Paper bird",
      globe: "Hello, world",
      chip: "Processor",
      tunnel: "Source tunnel",
      tree: "Recursion",
      rain: "Code rain",
      title: "Clover Notebook",
      night: "Fireflies",
      gears: "Gears",
      terminal: "Terminal",
      sorting: "Quicksort",
      waves: "Waves",
      vines: "Plants",
      falling: "Falling clovers",
      meadow: "Hills",
      koi: "Koi pond",
      dragonfly: "Dragonfly",
      ladybug: "Ladybug",
      mushrooms: "Mushrooms",
      bonsai: "Bonsai",
      lotus: "Lotus",
      balloon: "Hot-air balloon",
      coffee: "Coffee",
      donut: "Spinning donut",
      notebook: "Notebook",
      network: "Neural network",
      search: "Search tree",
      cap: "Graduation cap",
    },
  },
};
