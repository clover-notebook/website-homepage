export default {
  locale: "de",
  name: "Deutsch",
  direction: "ltr",

  meta: {
    home: "Clover Notebook",
    homeDescription:
      "Clover Notebook ist eine kostenlose Open-Source-IDE für C, die im Browser läuft. Schreib C, kompiliere es mit Clang und sieh zu, wie es läuft, ganz ohne Installation.",
    homeShort: "Eine kostenlose Open-Source-IDE für C, direkt im Browser.",
    get: "Clover Notebook holen",
    getDescription:
      "Nutze Clover Notebook online, installiere es aus dem Browser oder lade eine Version herunter. Eine Desktop-App ist geplant.",
    story: "Die Geschichte von Clover Notebook",
    storyDescription:
      "Warum ein C-Lehrer Clover Notebook entwickelt: alle Werkzeuge an einem Ort, und Notebooks für Übungen.",
    contact: "Kontakt zu Clover Notebook",
    contactDescription:
      "Clover Notebook sponsern, eine Frage stellen oder einfach Hallo sagen.",
  },

  bar: {
    skip: "Zum Inhalt springen",
    toTop: "Clover Notebook, zum Seitenanfang",
    toHome: "Clover Notebook, Startseite",
    pages: "Seiten",
    introduction: "Einführung",
    features: "Funktionen",
    libraries: "Bibliotheken",
    why: "Warum?",
    language: "Sprache",
    start: "Loslegen",
  },

  foot: {
    license: "MIT-Lizenz",
    top: "Nach oben",
  },

  hero: {
    title: "Schreib C/C++ und führ es im Browser aus",
    text: "Clover Notebook ist eine vollständige C/C++-Entwicklungsumgebung auf einer Webseite: Editor, Clang-Compiler, Terminal, Notebooks und mehr als 20 Bibliotheken. Kostenlos und Open Source, ohne Installation und ohne Konto.",
    download: "Herunterladen",
    speed: "Geschwindigkeit der Animationen",
    slowest: "Sehr langsame Animationen",
    slower: "Langsame Animationen",
    normal: "Normale Geschwindigkeit",
    next: "Nächste Animation",
  },

  how: {
    title: "Vom Quelltext auf den Bildschirm, auf deinem Computer",
    write: "Du schreibst C",
    writeText:
      "Öffne eine Datei, ein ganzes Projekt oder ein Notebook. Clover Notebook vervollständigt Namen, zeigt Signaturen und springt zu Definitionen.",
    writeImage:
      "C-Code im Editor. Eine Liste unter dem Cursor vervollständigt den Namen norm.",
    compile: "Ein ganzer C-Compiler in 29 MB",
    compileText:
      "Klick auf Ausführen, und dein Code wird zu einem echten WebAssembly-Programm, direkt auf der Seite. Der Compiler wird einmal heruntergeladen und ist ab dann bereit.",
    compileImage: "Eine C-Datei, während Clover Notebook sie kompiliert.",
    result: "Das Programm läuft neben deinem Code",
    resultText:
      "Es kann Text ausgeben, nach Eingaben fragen, deine Dateien lesen, Diagramme, Bilder und 2D-Grafik zeigen oder Ton abspielen.",
    resultImage:
      "Das Ergebnis des Programms neben dem Code: ein Muster aus dreiblättrigen Kleeblättern mit einem leuchtenden vierblättrigen.",
  },

  get: {
    title: "Clover Notebook holen",
    frameDesktop: "desktop",
    frameWebsite: "website",
    desktop: `Desktop-App <span class="tag">Geplant</span>`,
    desktopText:
      "Eine eigene App für deinen Computer, geschrieben in Rust, für alles, was ein Browser nicht kann. Ein Datum gibt es noch nicht.",
    follow: "Auf GitHub verfolgen",
    more: "Mehr dazu",
    website: `Website <span class="tag now">Verfügbar</span>`,
    websiteText:
      "Die komplette IDE in aktuellen Versionen von Chrome, Edge und Firefox. Immer auf dem neuesten Stand, ohne Installation.",
    versions: "Versionen und Details",
    install:
      "<strong>Website als App installieren:</strong> Öffne sie in Chrome oder Edge und nutze die Installationsschaltfläche in der Adressleiste. Sie bekommt ein eigenes Fenster und funktioniert nach dem ersten Kompilieren auch offline.",
    copy: `<strong>Eigene Kopie behalten:</strong> Lade <a href="get.html#website">Version 0.2</a> als ZIP mit 35 MB herunter und hoste sie selbst. Sie ändert sich nie, auch wenn die Website es tut.`,
  },

  features: {
    title: "Was Clover Notebook kann",
    notebook: "Notebooks, für C",
    notebookText:
      "Text, C und Ergebnisse stehen in einem Dokument, das du Stück für Stück ausführst. Ändere eine Zahl, führ die Zelle noch einmal aus, und das Diagramm zieht mit.",
    notebookCells:
      "<strong>Zellen teilen ihre Variablen,</strong> du baust also auf dem auf, was schon gelaufen ist.",
    notebookCharts:
      "<strong>Diagramme, Bilder und Ton</strong> erscheinen unter dem Code, der sie erzeugt hat.",
    notebookFile:
      "<strong>Eine Datei</strong> enthält Text, Code und Diagramme, bereit zum Teilen.",
    notebookImage:
      "Ein Notebook mit Text, einer C-Zelle und einem Diagramm aus sechs Kleeblättern. Eine Zahl wird geändert, die Zelle läuft noch einmal und die Kleeblätter bekommen mehr Blätter.",
    steps: "Einem Programm Schritt für Schritt folgen",
    stepsText:
      "Spiel einen Lauf vorwärts oder rückwärts ab, mit seinem Aufrufstapel und dem Wert jeder Variablen.",
    stepsImage:
      "Der Visualizer spielt eine rekursive Fakultät ab. Aktuelle Zeile, Aufrufstapel und Variablen ändern sich bei jedem Schritt.",
    project: "Ein Projekt mit vielen Dateien ausführen",
    projectText:
      "Klick in der Datei mit <code>main</code> auf Ausführen. Clover Notebook findet die anderen <code>.c</code>-Dateien, die das Programm braucht, und linkt sie. Hier zeichnen 150 Zeilen C das eine Glückskleeblatt in einem Feld.",
    projectImage:
      "Ein C-Projekt mit mehreren Dateien. Ein Klick auf Ausführen kompiliert es, und neben dem Code erscheint ein Muster aus Kleeblättern.",
  },

  more: {
    title: "Und es gibt noch mehr",
    list: "Funktionen",
    historyName: "Verlauf",
    errorsName: "Fehler",
    coverageName: "Abdeckung",
    renameName: "Umbenennen",
    terminalName: "Terminal",
    librariesName: "Bibliotheken",
    filesName: "Dateien",
    themesName: "Designs",
    githubText:
      "Öffne ein Repository, bearbeite es und committe, ohne die Seite zu verlassen. Du kannst auch Änderungen holen und Konflikte lösen.",
    githubImage:
      "Ein GitHub-Repository öffnet sich. Nach einer Änderung wird eine Commit-Nachricht geschrieben und die Datei auf main committet.",
    history: "Verlauf",
    historyText:
      "Jede Änderung einer Datei steht in der Liste. Ein Klick holt eine frühere Version zurück, und die jetzige bleibt in der Liste.",
    historyImage:
      "Eine Farbe im Code wird geändert. Im Bereich Verlauf stellt ein Klick auf eine frühere Zeile sie wieder her.",
    errors: "Klare Fehlermeldungen",
    errorsText:
      "Die Meldungen von Clang erscheinen in der Zeile, um die es geht, oft gleich mit der Lösung.",
    errorsImage:
      "Eine Fehlermeldung erscheint neben einer Zeile mit einem falsch geschriebenen Namen. Der Name wird korrigiert und das Programm läuft.",
    coverage: "Codeabdeckung",
    coverageText:
      "Sieh, welche Zeilen liefen, wie oft, und welche deine Tests ausgelassen haben. Ein Profiler steckt im selben Menü Ausführen.",
    coverageImage:
      "Nach einem Lauf mit Abdeckung sind ausgeführte Zeilen grün und nie ausgeführte rot.",
    rename: "Überall umbenennen",
    renameText:
      "Drück F2 auf einem Namen. Du siehst jede Stelle, die sich ändern wird, in allen verbundenen Dateien, bevor etwas passiert.",
    renameImage:
      "Eine Funktion wird umbenannt. Ein Fenster listet ihre sechs Verwendungen in drei Dateien auf, bevor sich etwas ändert.",
    terminal: "Ein bewegliches Terminal",
    terminalText:
      "Beantworte die Fragen deines Programms, docke das Terminal dann an, lass es schweben oder schick es auf einen zweiten Bildschirm.",
    terminalImage:
      "Ein Programm fragt im Terminal nach einem Namen. Dann wandert das Terminal nach rechts und schwebt über dem Code.",
    libraries: "Bibliotheken mit einem Klick",
    librariesText:
      "Durchsuch die Liste und füg ein Include hinzu. Jede Bibliothek hat ein Beispiel und ihre Dokumentation.",
    librariesImage:
      "Eine Suche nach SQLite im Bereich Bibliotheken. Ein Klick fügt das Include in die Datei ein.",
    markdown: "Markdown wie auf GitHub",
    markdownText:
      "Sieh dir Formeln, Diagramme und Tabellen in der Vorschau an und speichere das Ergebnis als PDF.",
    markdownImage:
      "Eine Markdown-Datei mit einer Formel, einem Diagramm und einer Tabelle, danach ihr Text.",
    files: "Viele Arten von Dateien",
    filesText:
      "CSV öffnet sich als Tabelle und JSON als Baum. PDFs und Bilder öffnen sich auch, und jede andere Datei zeigt ihre Bytes.",
    filesImage:
      "Eine CSV-Tabelle, ein JSON-Baum, ein Bild und die Bytes einer Binärdatei, nacheinander.",
    themes: "Neun Designs",
    themesText:
      "Sie sind nur Vorlagen. Jede Farbe lässt sich ändern, also gib Clover Notebook genau das Aussehen, das du willst.",
    themesImage: "Dasselbe Projekt in neun Designs, nacheinander.",
  },

  custom: {
    title: "Dein C, wie du es willst",
    text: "Wie in einer Desktop-App kannst du fast alles einstellen.",
    standard: "Jedes C von C90 bis C17",
    standardText:
      "Wähl C90, C99, C11 oder C17, mit oder ohne GNU-Erweiterungen. Wechsle, wann immer du willst.",
    build: "Dein Build",
    buildText:
      "Bestimm die Optimierung, die Warnungen, die Argumente des Programms und wie lange es laufen darf.",
    workspace: "Dein Arbeitsbereich",
    workspaceText:
      "Verschieb das Terminal, ändere jede Farbe und die Textgröße, oder füg eine eigene Erweiterung in JavaScript hinzu.",
  },

  private: {
    title: "Dein Code bleibt bei dir",
    text: "Programme werden in deinem Browser kompiliert und ausgeführt, und deine Dateien werden beim Tippen dort gespeichert. Sobald Clover Notebook ein Programm kompiliert hat, funktioniert es auch offline.",
    github:
      "Dein Code verlässt deinen Computer nur, wenn du dein eigenes GitHub-Konto verbindest, um Arbeitsbereiche über ein privates Repository zu synchronisieren oder in deine Projekte zu committen.",
  },

  libraries: {
    title: "Mehr als 20 Bibliotheken, schon dabei",
    text: `SQLite, raylib<a class="star" href="#subset" aria-label="Hinweis zu raylib">*</a>, SDL<a class="star" href="#subset" aria-label="Hinweis zu SDL3">*</a>, neuronale Netze: Schreib das <code>#include</code> und klick auf Ausführen. Es gibt nichts zu installieren oder zu linken, und alles läuft im Browser.`,
    examples: "Beispiele für Bibliotheken",
    part: "Ein Teil ihrer 2D-Funktionen",
    sqlite: "Eine Datenbank",
    sqliteImage:
      "Das Terminal listet drei Pflanzen auf, von den wenigsten Blättern bis zu den meisten.",
    raylib: "2D-Spiele und Zeichnen",
    raylibImage:
      "Eine vierblättrige Kurve in Grün und Blau, aus Kreisen gezeichnet.",
    sdl: "2D-Grafik",
    sdlImage: "Zwanzig grüne Balken, deren Höhen eine Welle bilden.",
    kann: "Neuronale Netze",
    kannImage: "Ein Diagramm der Antworten des Netzes. Sie bilden ein Herz.",
    miniaudio: "Ton und Effekte",
    miniaudioImage: "Ein Player mit dem Klang „Four notes with an echo“.",
    stb: "Bilder",
    stbImage:
      "Ein Muster aus Kleeblättern. Die rechte Hälfte ist ein Druck in vier Graustufen.",
    games: "Spiele und Oberflächen",
    gamesText:
      "microui für Fenster und Schaltflächen, raymath für Vektoren und Matrizen",
    signals: "Signale und Musik",
    signalsText:
      "KISS FFT für Frequenzen, TinySoundFont für Instrumente und MIDI",
    data: "Daten und Tests",
    dataText: "cJSON, stb_ds für Arrays und Hashtabellen, Unity für Unit-Tests",
    own: "Für Clover Notebook gemacht",
    ownText:
      "Kleine Header, die Diagramme, Bilder und Töne zeigen oder Statistiken berechnen",
    note: `<span class="star">*</span> raylib und SDL3 sind Teilmengen: Sie decken einen Teil ihrer 2D-Funktionen im Browser ab. <a href="https://github.com/clover-notebook/web-ide-libraries/blob/main/docs/README.md">Die Dokumentation aller Bibliotheken lesen</a>`,
  },

  sponsor: {
    frame: "Sponsor Nr. 1",
    custom:
      "Dein Platz kann für deine Marke gestaltet werden: ASCII-Art, die zeigt, wer du bist und was du machst.",
    title: "Hier könnte dein Name wachsen",
    text: "Clover Notebook ist für alle kostenlos. Sponsoren helfen, die Website und alles, was sie wachsen lässt, zu bezahlen, und bekommen genau hier einen Platz.",
    first: `Noch hat niemand das Projekt gesponsert. Jetzt ist deine Zeit zu <em class="shine">glänzen</em>.`,
    try: "So sieht dein Name darin aus",
    name: "Dein Name",
    button: "Erster Sponsor werden",
  },

  about: {
    hello: "Hey, ich bin Simon und unterrichte Programmieren in C.",
    reason:
      "Wenn man jeden Tag C unterrichtet, ist es ganz schön mühsam, eine Umgebung zu finden, die für alle funktioniert, auf jedem Computer, ob leistungsstark oder nicht. Deshalb habe ich Clover Notebook entwickelt.",
    ai: "Kleine Vorwarnung: Ich habe KI-Werkzeuge (nämlich Claude und ChatGPT) benutzt, um dieses ganze Projekt zu bauen. So große Projekte sind für einen einzelnen Entwickler echt verrückt. Aber ich hoffe, das hält dich nicht davon ab, es zu benutzen.",
    use: "Es kann richtig gut sein zum Lernen, für deine eigenen Projekte, für Challenges, für alles. Es ist nicht nur zum Lernen da: Du kannst es wie jede andere IDE benutzen. Das mache ich auch, für meine eigenen C-Projekte.",
    free: "Es ist komplett kostenlos und Open Source, unter der MIT-Lizenz, also mach damit, was du willst. Und wenn du helfen möchtest, bist du herzlich willkommen!",
    more: "Mehr darüber, warum ich es entwickelt habe",
    ide: "Die Online-IDE",
    libraries: "Die C-Bibliotheken und ihre Dokumentation",
    page: "Diese Seite und ihre ASCII-Animationen",
    issues: "Issues",
    issuesText: "Einen Fehler melden oder eine Idee vorschlagen",
    credits: `Gebaut unter anderem mit Clang und LLVM, WASI libc, CodeMirror, React und Lucide. Ihre Lizenzen stehen in den <a href="https://ide.clover-notebook.net/third-party/notices.txt">Hinweisen zu Drittanbietern</a>.`,
  },

  editions: {
    list: "Editionen",
    desktop: "<strong>Desktop</strong> Geplant",
    website: "<strong>Website</strong> Verfügbar",
    version: "Version",
    app: "Eine eigene App",
    appText:
      "Clover Notebook für den Desktop wird eine eigenständige App, geschrieben in Rust. Sie ist für alles, was ein Browser nicht kann, etwa Threads und direkten Zugriff auf deinen Computer.",
    none: "Noch keine",
    noDate:
      "Ein Datum gibt es noch nicht. Sobald eine erste Version da ist, wählst du sie hier aus.",
    until: "Bis dahin",
    untilText:
      "Du kannst die Website als App installieren. Öffne Clover Notebook in Chrome oder Edge und nutze die Installationsschaltfläche in der Adressleiste. Es bekommt ein eigenes Fenster und Symbol.",
    online: "Die komplette IDE, in deinem Browser",
    latest: "Neueste, online",
    first: "0.2.0, 23. Dezember 2026",
    onlineText:
      "Immer die neueste Version, ohne Installation und ohne Konto. Sie funktioniert in aktuellen Versionen von Chrome, Edge und Firefox.",
    firstText:
      "Die erste Veröffentlichung, als ZIP mit 35 MB. Sie ändert sich nie, du kannst also immer zu ihr zurück. Entpack sie und starte in ihrem Ordner einen kleinen Webserver:",
    firstOpen:
      "Öffne dann <code>http://localhost:8000</code>. Die Anmeldung mit GitHub funktioniert nur auf der offiziellen Website.",
    download: "0.2.0 herunterladen",
    inside: "Was in dieser Version steckt",
    expect: "Was dich erwartet",
    run: "<strong>Erster Lauf:</strong> Der Compiler wird einmal heruntergeladen, etwa 29 MB. Danach klappt das Kompilieren auch offline.",
    install:
      "<strong>Als App:</strong> In Chrome oder Edge gibt ihm die Installationsschaltfläche in der Adressleiste ein eigenes Fenster.",
    files:
      "<strong>Deine Dateien</strong> bleiben in deinem Browser. Exportier ein ZIP oder verbinde GitHub, um anderswo eine Kopie zu behalten.",
    limits:
      "<strong>Grenzen des Browsers:</strong> Threads, Signale und direkter Zugriff auf Hardware sind nicht verfügbar.",
  },

  story: {
    title: "Warum ich Clover Notebook entwickelt habe",
    text: "Ich unterrichte Programmieren in C und benutze dafür jeden Tag viel Software. Eines Tages dachte ich: Es wäre toll, alles an einem Ort zu haben, auf jedem Computer.",
    notebook: "Warum es ein Notebook gibt",
    notebookText:
      "Ein Notebook kann die Frage, den Code zum Ergänzen und die Prüfung enthalten, alles in einer Datei. Deshalb habe ich es gemacht: Du kannst Übungen für andere schreiben oder selbst lernen.",
    exercise: `Dieses hier kannst du gleich ausprobieren: <a href="{{root}}exercise.ccnb" download>Lade die Übung herunter</a> und öffne sie in Clover Notebook.`,
    exerciseImage:
      "Ein Notebook mit einer Übung. Eine Funktion wird ergänzt, und nach Alles ausführen melden die drei Prüfungen darunter, dass sie stimmt.",
    learning: "Lernen lohnt sich noch immer",
    learningText:
      "Heute muss man große Projekte eigentlich nicht mehr von Hand schreiben. Ich finde es trotzdem richtig interessant, Programmieren zu lernen, und ein kleines Notebook ist ein guter Anfang.",
    developer: "Ein Entwickler, mit KI",
    developerText:
      "Bisher bin ich allein. Claude und ChatGPT sind die Werkzeuge, mit denen eine einzelne Person eine ganze IDE bauen kann, und das Ergebnis nutze ich für meine eigenen C-Challenges.",
    next: "Wie es weitergeht",
    nextText:
      "Eine Desktop-App, geschrieben in Rust, wird die Website ergänzen. Sie ist für alles, was ein Browser nicht kann.",
    desktop: "Über die Desktop-App",
  },

  contact: {
    title: "Sag Hallo",
    text: "Möchtest du Clover Notebook sponsern, oder hast du eine Frage? Schreib mir, auf Englisch oder Französisch.",
    program: "Führe diesen Code aus, um meine E-Mail-Adresse zu bekommen.",
    issues: `Bei einem Fehler oder einer Idee <a href="https://github.com/clover-notebook/website-ide/issues">eröffne ein Issue auf GitHub</a>, wo auch andere es finden können.`,
    run: "Ausführen",
    copy: "Kopieren",
  },

  script: {
    useDark: "Dunkles Design verwenden",
    useLight: "Helles Design verwenden",
    pause: "Animationen anhalten",
    play: "Animationen abspielen",
    copied: "Kopiert",
    selected: "Ausgewählt, jetzt kopieren",
    scenes: {
      logo: "Das Logo",
      clover3d: "Kleeblatt in 3D",
      butterfly: "Schmetterling",
      flower: "Blume",
      dandelion: "Pusteblume",
      fern: "Farn",
      bird: "Papiervogel",
      globe: "Hello, world",
      chip: "Prozessor",
      tunnel: "Code-Tunnel",
      tree: "Rekursion",
      rain: "Code-Regen",
      title: "Clover Notebook",
      night: "Glühwürmchen",
      gears: "Zahnräder",
      terminal: "Terminal",
      sorting: "Quicksort",
      waves: "Wellen",
      vines: "Pflanzen",
      falling: "Fallende Kleeblätter",
      meadow: "Hügel",
    },
  },
};
