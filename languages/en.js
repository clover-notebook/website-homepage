// Every text of the website. The other languages have the same names, and
// the tests say when one is missing. Texts may contain HTML.
export default {
  // For the lang attribute, and for the language menu.
  locale: "en",
  name: "English",
  direction: "ltr",

  meta: {
    home: "Clover Notebook · Free C/C++ IDE, online and desktop",
    homeDescription:
      "Clover Notebook is a free, open-source IDE for C and C++. Use it in your browser with nothing to install, or as an app for Windows, macOS and Linux. It supports standards from C90 to C23 and C++98 to C++26.",
    homeShort:
      "A free, open-source IDE for C and C++, in your browser or as an app.",
    desktop: "Clover Notebook for Windows, macOS and Linux",
    desktopDescription:
      "Download the Clover Notebook app, a free, open-source IDE for C and C++ on Windows, macOS and Linux. The compiler, a debugger and notebooks are included.",
    web: "Clover Notebook online · C/C++ IDE in your browser",
    webDescription:
      "Write, compile and run C and C++ in your browser, with notebooks, a debugger and more than 20 libraries. It’s free, with nothing to install and no account.",
    story: "About the project · Clover Notebook",
    storyDescription:
      "Why Clover Notebook was made: everything for C and C++ in one place, on any computer, with notebooks for exercises and practice.",
    contact: "Contact · Clover Notebook",
    contactDescription:
      "How to reach the Clover Notebook team: ask a question, report a bug, or write to us as a school or a sponsor.",
    support: "Support Clover Notebook",
    supportDescription:
      "What Clover Notebook costs to make, and how a donation, a sponsorship or a star helps to keep it free.",
    academy: "Clover Academy · Learn C with Clover Notebook",
    academyDescription:
      "The upcoming Clover Academy: a free C course with explanations, exercises and a video in every chapter, and certifications at several levels.",
    docs: "Library documentation · Clover Notebook",
    docsDescription:
      "Every function of the C and C++ libraries made for Clover Notebook, explained with complete examples that you can run in your browser.",
  },

  bar: {
    skip: "Skip to the content",
    toTop: "Clover Notebook, to the top",
    toHome: "Clover Notebook, home page",
    pages: "Pages",
    menu: "Menu",
    about: "About",
    desktop: "Desktop",
    web: "Web IDE",
    docs: "Docs",
    project: "The project",
    support: "Support",
    language: "Language",
    start: "Start coding",
  },

  foot: {
    contact: "Contact",
    license: "MIT license",
    top: "Back to top",
  },

  hero: {
    title: 'C/C++, <span class="word">reinvented</span>',
    text: "Clover Notebook is a free, open-source C/C++ IDE for your browser and your computer. It includes an editor, the Clang compiler, a terminal, notebooks and more than 20 libraries. Use it online with nothing to install, or get the app for Windows, macOS and Linux.",
    download: "Download",
    speed: "Animation speed",
    slowest: "Slowest animations",
    slower: "Slower animations",
    normal: "Normal speed",
    next: "Next animation",
  },

  how: {
    title: "Everything is ready",
    tools: "The tools are included",
    toolsText:
      "The compiler, a debugger, a terminal and notebooks are there from the start, and more than 20 libraries are one click away.",
    yours: "Your code stays yours",
    yoursText:
      "Programs are compiled and run on your own computer, and that also works offline. Your code only leaves it if you choose to sync or push it.",
    where: "In your browser or as an app",
    whereText:
      "Both open the same notebooks and projects. A private GitHub repository can keep them in sync.",
    image:
      "The program’s result beside the code: a pattern of three-leaf clovers with one bright four-leaf clover.",
  },

  get: {
    title: "Get Clover Notebook",
    frameDesktop: "desktop",
    frameWebsite: "website",
    desktop: 'Desktop app <span class="tag now">Ready to use</span>',
    desktopText:
      "For Windows, macOS and Linux, written in Rust. The compiler, the debugger and notebooks are ready as soon as it’s installed.",
    stars: "Stars:",
    more: "More about it",
    website: `Web IDE <span class="tag now">Ready to use</span>`,
    websiteText:
      "The complete IDE in current versions of Chrome, Edge and Firefox. It’s always up to date, with nothing to install.",
    versions: "Versions and details",
  },

  editors: {
    title: "Find C/C++ notebooks in your favorite IDE!",
    text: "Want to stay in your IDE? Install our extension to run your notebooks there too.",
    for: "Clover Notebook for {{editor.name}}",
    others: "For other editors",
    first: `This is the first version. See <a href="{{extensionsRelease}}">what was tested</a>, and please <a href="https://github.com/clover-notebook/website-ide/issues">tell us what goes wrong</a>.`,
    install: "How to install it",
    vscode:
      "Works like any other notebook in VS Code. Use your own GCC or Clang, or the built-in compiler if you have none.",
    vscodeImage:
      "A C notebook in VS Code, with two cells of code and a chart of a wave below them.",
    clion:
      "Runs your cells with the toolchains you set up in CLion, and shows suggestions and mistakes as you type.",
    clionImage:
      "A C notebook in CLion, with two cells of code and a chart of a wave below them.",
    codeblocks:
      "Opens notebooks in a tab, with the compiler and buttons you know. For Windows and Linux.",
    codeblocksImage:
      "A C notebook in Code::Blocks, with cells of code and a chart of four curves below them.",
    typing: "Help as you type",
    typingText: "Suggestions, parameters and mistakes, right in the cell.",
    files: "Your project’s files",
    filesText: "Cells include its headers and read its data files.",
    charts: "Charts, pictures and sound",
    chartsText: "Everything your program shows appears below its cell.",
    stays: "Variables stay",
    staysText: "Each cell goes on where the last one ended.",
    vscodeNeeds: "For VS Code on your computer, not in the browser.",
    clionNeeds: "For CLion 2026.3 and later.",
    codeblocksNeeds: "For Code::Blocks 25.03 on Windows and Linux.",
    vscodeInstall: `In VS Code, open <b lang="en" dir="ltr">Extensions</b>, click <b lang="en" dir="ltr">…</b>, choose <b lang="en" dir="ltr">Install from VSIX…</b> and pick the file.`,
    clionInstall: `In CLion, open <b lang="en" dir="ltr">Settings</b>, then <b lang="en" dir="ltr">Plugins</b>. Click the gear, choose <b lang="en" dir="ltr">Install Plugin from Disk…</b> and pick the ZIP file, without unpacking it.`,
    codeblocksInstall: `In Code::Blocks, open <b lang="en" dir="ltr">Plugins</b>, then <b lang="en" dir="ltr">Manage plugins…</b>. Choose <b lang="en" dir="ltr">Install new</b> and pick the file. On Linux, or without administrator rights, untick <b lang="en" dir="ltr">Install system-wide</b> first.`,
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
    notebook: "Notebooks for C and C++",
    notebookText:
      "Keep notes, code and results in one document. Run the code one cell at a time. Change a number and rerun the cell to update the chart.",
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
      "Step forward or backward through a recorded run to inspect the call stack and variable values.",
    stepsImage:
      "The visualizer steps through a recursive factorial calculation. The current line, call stack and variable values change at each step.",
    project: "Run a project with many files",
    projectText:
      "Open the file that contains <code>main</code> and press Run. Clover Notebook finds and links the other <code>.c</code> files your program needs. Here, 150 lines of C draw a field of clovers with a single four-leaf clover.",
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
      "Open a repository, edit files and commit changes without leaving Clover Notebook. You can also pull changes and resolve conflicts.",
    githubImage:
      "A GitHub repository opens. After an edit, a commit message is written and the file is committed to main.",
    history: "History",
    historyText:
      "Review the changes to each file. Restore an earlier version with one click and keep the current version in your history.",
    historyImage:
      "A color in the code is changed. In the History panel, a click on an earlier line restores it.",
    errors: "Clear error messages",
    errorsText:
      "Clang shows each message next to the relevant line of code, often with a suggested fix.",
    errorsImage:
      "An error message appears beside a line with a misspelled name. The name is corrected and the program runs.",
    coverage: "Code coverage",
    coverageText:
      "See which lines ran, how often, and which ones your tests missed. A profiler is in the same Run menu.",
    coverageImage:
      "After a run with coverage, lines that ran are green and lines that never ran are red.",
    rename: "Rename across files",
    renameText:
      "Place the cursor on a symbol and press F2. Preview every change across the affected files before you confirm.",
    renameImage:
      "A function is renamed. A window lists its six uses in three files before anything changes.",
    terminal: "A movable terminal",
    terminalText:
      "Answer your program’s questions right there, and send the terminal to a second screen when you need the room.",
    terminalImage:
      "A program asks for a name in the terminal. Then the terminal moves to the right and floats over the code.",
    libraries: "Libraries in one click",
    librariesText:
      "Find a library and add it with one click. Each one comes with an example.",
    librariesImage:
      "A search for SQLite in the Libraries panel. A click adds its include to the file.",
    markdown: "Markdown as on GitHub",
    markdownText:
      "Preview formulas, diagrams and tables, then save the result as a PDF.",
    markdownImage:
      "A Markdown file with a formula, a diagram and a table, then its text.",
    files: "Many kinds of files",
    filesText:
      "CSV opens as a table and JSON as a tree. PDF and images open too, and any other file shows its bytes.",
    filesImage:
      "A CSV table, a JSON tree, a picture and the bytes of a binary file, one after the other.",
    themes: "Many themes",
    themesText:
      "They’re just presets. Every color is yours to change, so make Clover Notebook look exactly the way you want.",
    themesImage: "The same project in nine themes, one after the other.",
  },

  custom: {
    title: "C and C++ your way",
    text: "Just like in a desktop app, almost everything is yours to set.",
    standard: "Choose a language standard",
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
    text: `SQLite, raylib<a class="star" href="#subset" aria-label="Note about raylib">*</a>, SDL3<a class="star" href="#subset" aria-label="Note about SDL3">*</a>, neural networks: write the <code>#include</code> and press Run. There’s nothing to install or link, and it all runs in the browser.`,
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
    note: `<span class="star">*</span> In the browser, Clover Notebook supports a subset of the 2D functions in raylib and SDL3. <a href="docs/">Read the documentation of every library</a>`,
  },

  academy: {
    title: `Clover Academy <span class="tag">Upcoming</span>`,
    text: "A place to learn C with Clover Notebook, also right inside the IDE if you like. C++ will come later. It’s still being prepared, and there’s no date yet.",
    planned: "What’s planned",
    course:
      "<strong>The main course:</strong> it will be free, with explanations, exercises and a video in every chapter.",
    path: "<strong>Your own path:</strong> the chapters will be linked like a skill tree in a video game. Finish one to open those that build on it.",
    certification:
      "<strong>Certifications:</strong> you’ll be able to get certified too, at several levels. There will be a fee to unlock each one.",
  },
  tree: {
    title: "The skill tree we’re planning",
    text: "This is a preview of the main chapters. Each one opens those that build on it. They may still change before the academy opens.",
    notice: "Upcoming: not available yet",
    beginner: "Beginner",
    intermediate: "Intermediate",
    expert: "Expert",
    certificate: "Certification, optional and for a fee",
    chapters: {
      firstPrograms: "First programs",
      decisions: "Decisions and loops",
      functions: "Functions",
      arrays: "Arrays",
      text: "Text",
      pointers: "Pointers",
      bits: "Bits and numbers",
      structures: "Structures",
      options: "Programs with options",
      memory: "Dynamic memory",
      dataStructures: "Data structures",
      files: "Files",
      projects: "Larger projects",
      modernC: "Modern C",
      fastC: "Fast C",
      finalProject: "Final project",
    },
  },

  // The contact form for schools, on the page of the academy.
  schools: {
    link: "For schools: get in touch",
    title: "For schools",
    text: "Clover Academy isn’t open yet, but schools can already write to the Clover Notebook team. Tell us what you’d like for your students, and we’ll answer by email.",
    school: "Your school",
    name: "Name of the school",
    nameHint: "Pick it if it shows up. If not, just type it.",
    country: "Country",
    choose: "Choose",
    town: "Town",
    web: "Website",
    optional: "optional",
    you: "You",
    person: "Name",
    role: "Role",
    teacher: "Teacher",
    department: "Head of a department",
    head: "Head of the school",
    office: "Administration or purchasing",
    student: "Student or parent",
    other: "Other",
    email: "Email",
    emailHint:
      "Use an address of the school if you have one. It shows that it’s really you.",
    wish: "What you’d like",
    students: "Number of students",
    when: "Starting when?",
    whenHint: "For example: September 2027",
    message: "Message",
    messageHint: "Preferably in English, but other languages are fine.",
    privacy:
      "Nothing leaves this page until you send the email yourself. What you write is only used to answer you.",
    prepare: "Prepare the email",
    ready: "Your email is ready",
    send: "Send it from the address that you gave, so that the answer reaches you.",
    open: "Open it in my email app",
    copy: "Copy the text",
  },

  docs: {
    title: "Library documentation",
    text: "Every function, explained with complete programs. Press <strong>Try it</strong> to open one in the online IDE, then run it and change it.",
    search: "Find a function",
    none: "No function has this name.",
    own: "Made for Clover Notebook",
    ownText:
      "Small, open-source C libraries built into the IDE. You can also use them in your own C and C++ programs.",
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

  support: {
    page: "Support the project",
    title: "Free for you, not free to make",
    text: "Clover Notebook is free and open source. Keeping it going still takes money, and a lot of time. Here’s where it goes, and how you can help.",
    help: "See how to help",
    costs: "What it costs in a year",
    costsText:
      "It takes about {{price.total}} a year to keep Clover Notebook growing. Tap a layer or the clover to see what it is.",
    total: "for one year",
    extra: "plus {{price.milk}} for my milk addiction",
    milk: "Milk",
    milkText:
      "Some developers run on coffee. I’m addicted to milk, and it costs more than all the AI. It’s my own extra, so it isn’t in the total.",
    scale:
      "Every layer is to scale. All amounts are for one year, and approximate. Apple’s fee is planned, so it isn’t in the total. The amounts are converted from euros.",
    domain: "Domain and email",
    domainText:
      "clover-notebook.net has to be renewed every year. It’s where people find the website and the online IDE, and where your emails arrive.",
    apple: "Apple’s developer program",
    applePrice: "{{price.apple}}, planned",
    appleText:
      "Apple asks for it before an app can open on a Mac without a warning. We haven’t joined yet, and your support would help us get there.",
    ai: "AI (Claude, ChatGPT, Gemini)",
    aiText:
      "They write and test the code with me, so that one person can make a whole IDE. The subscriptions can go up to {{price.ai}} together.",
    time: "Time",
    timePrice: "priceless",
    timeText:
      "It isn’t in the pot. It’s what makes the clover grow: writing, testing, fixing, then starting again.",
    ways: "Three ways to help",
    donateFrame: "donate",
    donate: "Make a donation",
    soon: "Soon",
    donateText:
      "A small amount, once or every month. We’re getting GitHub Sponsors ready for it, and its button will be right here.",
    sponsorFrame: "sponsor",
    sponsor: "Become a sponsor",
    sponsorText:
      "For companies, schools and anyone who’d like to be seen. Your name gets a place on this page, drawn in ASCII.",
    sponsorButton: "See your name in it",
    freeFrame: "free",
    free: "Help for free",
    freeText:
      "Give us a star on GitHub, report a bug, or tell a friend. It costs nothing and helps a lot.",
    cloudflare: "Cloudflare",
    cloudflareText:
      "It runs the small server behind signing in, and the one for accounts.",
    gift: "What would a gift pay for?",
    more: "With your support, Clover Notebook can get better, again and again, and pay for more services that are free for everyone. The dream is to be on a par with the biggest companies, for anyone to use.",
    optional: "It’s completely optional.",
    optionalText:
      "Nobody has to give anything. Do it if you feel like supporting an open source project. And please, never give if you can’t afford to, or if it would put you in a difficult situation.",
  },

  sponsor: {
    frame: "sponsor #1",
    custom:
      "Your place can be made for your brand: ASCII art that shows who you are and what you do.",
    title: "Your name could grow here",
    text: "Clover Notebook is free for everyone. Sponsors help pay for the website and everything that keeps it growing, and get a place right here.",
    first: `No one has sponsored the project yet, it’s your time to <em class="shine">shine</em>.`,
    try: "See your name in it",
    name: "Your name",
    button: "Become the first sponsor",
  },

  about: {
    hello: "Hey, I’m Simon, and I teach C programming.",
    reason:
      "When you teach C every day, it’s a bit of a struggle to find one setup that works for everyone, on every computer, powerful or not. That’s what made me create Clover Notebook.",
    ai: "I build it with AI tools, Claude and ChatGPT. They let one person make a whole IDE.",
    free: "It’s entirely free and open source, under the MIT license, so do what you like with it. And if you want to help, you’re very welcome!",
    ide: "The online IDE",
    app: "The desktop app",
    libraries: "The C libraries and their documentation",
    page: "This page and its ASCII animations",
    issues: "Issues",
    issuesText: "Report a bug or suggest an idea",
    credits: `It’s built with Clang and LLVM, WASI libc, CodeMirror, React and Lucide, among others. Their licenses are in the <a href="https://ide.clover-notebook.net/third-party/notices.txt">third-party notices</a>.`,
  },

  editions: {
    list: "Editions",
    version: "Version",
    app: "An app of its own",
    appText:
      "The compiler, the debugger and notebooks are ready as soon as it’s installed, and libraries are one button away. Your programs run directly on your computer, on all its processor cores. It’s free, open source and written in Rust.",
    appVersion: "0.1.0, December 29, 2026",
    appImage:
      "The desktop app with a C++ project. The program has run in the terminal below the code.",
    windowsNeeds: "Windows 10 or 11, 64-bit",
    macNeeds: "macOS 12 or later, Apple and Intel",
    linuxNeeds:
      "64-bit: .deb for Ubuntu and Debian, .rpm for Fedora and openSUSE, .tar.xz for others",
    firstStart: "The first start",
    startWindows:
      "<strong>Windows</strong> warns you because the app isn’t signed yet. Choose <b>More info</b>, then <b>Run anyway</b>. If Smart App Control is on, it blocks the installer.",
    startMac:
      "<strong>macOS</strong> warns you too. Choose <b>System Settings &gt; Privacy &amp; Security &gt; Open Anyway</b>.",
    startLinux:
      "<strong>Linux:</strong> the .deb and .rpm packages also install the compiler and the debugger of your system.",
    problem:
      '<strong>Something doesn’t work?</strong> <a href="https://github.com/clover-notebook/desktop-ide/issues">Tell us on GitHub</a>.',
    inApp: "What’s in the app",
    memory: "Pointers, finally visible",
    memoryText:
      "Record a run and watch the memory of your program being drawn, step by step. Go back when you missed something.",
    memoryImage:
      "A C program is played step by step in the desktop app. Beside the code, a linked list of boats appears in memory, joined by arrows, and is freed again.",
    cells: "Notebooks inside your project",
    cellsText:
      "Cells can use the code and the libraries of your project. Change a value, run the cell again and see what happens.",
    cellsImage:
      "A C++ notebook in the desktop app draws a fractal. One number is changed, the cell runs again, and the fractal takes another shape.",
    appCode:
      "<strong>Every version of C and C++</strong>, from C90 to C23 and from C++98 to C++26.",
    appProjects:
      "<strong>Your projects:</strong> CMake, Make and Meson, or no build file at all.",
    appDebugger:
      "<strong>A full debugger</strong> that also draws the memory of your program, with tests, coverage and a profiler.",
    appLibraries:
      "<strong>Libraries with one button:</strong> raylib, SQLite, Dear ImGui and more.",
    appFiles:
      "<strong>The same notebooks</strong> as on the website. A private GitHub repository can keep both in sync.",
    appUpdates:
      "<strong>Updates:</strong> the app tells you about a new version, and you install it yourself.",
    online: "The complete IDE, in your browser",
    latest: "Latest, online",
    second: "0.3.0, December 29, 2026",
    secondText:
      "Everything up to this date, such as C++, C23 and the debugger, in a 40 MB ZIP archive. You can always return to this version. Extract the archive, then start a local web server in the extracted folder.",
    downloadSecond: "Download 0.3.0",
    first: "0.2.0, December 23, 2026",
    onlineText:
      "Always the newest version, with nothing to install and no account. It works in current versions of Chrome, Edge and Firefox.",
    firstText:
      "The first release is a 35 MB ZIP archive. You can always return to this version. Extract the archive, then start a local web server in the extracted folder.",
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
    copy: `<strong>Keep your own copy:</strong> download <a href="{{releaseZip}}">version 0.3</a> as a ZIP of 40 MB and serve it yourself. It never changes, even when the website does.`,
    files:
      "<strong>Your files</strong> stay in your browser. Export a ZIP or connect GitHub to keep a copy elsewhere.",
    limits:
      "<strong>Browser limits:</strong> threads take turns on one processor core, and direct access to hardware isn’t available.",
  },

  story: {
    page: "About the project",
    title: "Why Clover Notebook was made",
    text: "Coding in C and C++ should be easy to start, on any computer, powerful or not. So everything it takes is in one place.",
    notebook: "Why there’s a notebook",
    notebookText:
      "A notebook holds a question, starter code and tests in one file. Write exercises for others, or practice on your own.",
    exercise: `This one is ready to try: <a href="{{root}}exercise.ccnb" download>download the exercise</a> and open it in Clover Notebook.`,
    exerciseImage:
      "A notebook exercise. After the function is completed and Run All is pressed, all three tests pass.",
  },

  contact: {
    title: "Say hello",
    text: "Do you have a question, or something to tell us? Write to the Clover Notebook team. Preferably in English, but other languages are fine.",
    email: "By email",
    program: "Run this code to get our email address.",
    run: "Run",
    copy: "Copy",
    bug: "A bug or an idea",
    bugText: "Open an issue on GitHub, where others can find it too.",
    online: "For the online IDE",
    desktop: "For the desktop app",
    schoolText:
      "Tell us what you’d like for your students. A short form prepares the email for you.",
    schoolForm: "Open the form",
    sponsorText:
      "See what your place on the website could look like, then send us an email.",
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
    selected: "Selected, now copy it",
    gift: {
      ai: "You’d fund <b>the AI costs</b> for <b>{days}</b>.",
      cloudflare: "You’d fund <b>Cloudflare</b> for <b>{days}</b>.",
      domain: "You’d fund <b>the domain and email</b> for <b>{days}</b>.",
    },
    milk: {
      sip: "Take a sip",
      pour: "Open a new bottle",
      full: "Fresh milk! Back to work.",
      less: "Mmh. Where were we? Ah yes, pointers.",
      empty: "Empty. This is now an emergency.",
    },
    schools: {
      missing: "Please fill in: {field}",
      wrongEmail: "This email address isn’t complete.",
      wrongNumber: "Write a whole number of students, from 1.",
      ifNothing: "If no email opened, copy the text and send it to",
      long: "Your text is long, so copy it here and paste it into the email. The address is",
      longCopied:
        "Your text is long, so it was copied. Paste it into the email. The address is",
      sendTo: "Send it to",
      paste: "(Paste the copied text here.)",
    },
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
      aurora: "Northern lights",
      cloverField: "Golden clover",
      livingCode: "Living code",
      blackHole: "Black hole",
      glassClover: "Glass clover",
      peacock: "Peacock",
      snowGlobe: "Snow globe",
      lanterns: "Sky lanterns",
      cap: "Graduation cap",
      skillTree: "Skill tree",
    },
  },
};
