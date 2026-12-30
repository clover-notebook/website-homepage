export default {
  locale: "de",
  name: "Deutsch",
  direction: "ltr",

  meta: {
    home: "Clover Notebook · Kostenlose C/C++-IDE, online und als App",
    homeDescription:
      "Clover Notebook ist eine kostenlose Open-Source-IDE für C und C++. Nutze sie im Browser ohne Installation oder als App für Windows, macOS und Linux. Sie kann jede Version, von C90 bis C23 und von C++98 bis C++26.",
    homeShort:
      "Eine kostenlose Open-Source-IDE für C und C++, im Browser oder als App.",
    desktop: "Clover Notebook für Windows, macOS und Linux",
    desktopDescription:
      "Lade die App Clover Notebook herunter, eine kostenlose Open-Source-IDE für C und C++ unter Windows, macOS und Linux. Compiler, Debugger und Notebooks sind dabei.",
    web: "Clover Notebook online · C/C++-IDE im Browser",
    webDescription:
      "Schreib, kompiliere und starte C und C++ im Browser, mit Notebooks, einem Debugger und mehr als 20 Bibliotheken. Kostenlos, ohne Installation und ohne Konto.",
    story: "Über das Projekt · Clover Notebook",
    storyDescription:
      "Warum es Clover Notebook gibt: alles für C und C++ an einem Ort, auf jedem Computer, mit Notebooks für Übungen.",
    contact: "Kontakt · Clover Notebook",
    contactDescription:
      "So erreichst du das Team von Clover Notebook: Stell eine Frage, melde einen Fehler oder schreib uns als Schule oder Sponsor.",
    support: "Clover Notebook unterstützen",
    supportDescription:
      "Was Clover Notebook kostet, und wie eine Spende, ein Sponsoring oder ein Stern hilft, es kostenlos zu halten.",
    academy: "Clover Academy · C lernen mit Clover Notebook",
    academyDescription:
      "Die geplante Clover Academy: ein kostenloser C-Kurs mit Erklärungen, Übungen und einem Video in jedem Kapitel, und Zertifikate auf mehreren Stufen.",
    docs: "Dokumentation der Bibliotheken · Clover Notebook",
    docsDescription:
      "Jede Funktion der C- und C++-Bibliotheken für Clover Notebook, erklärt mit vollständigen Beispielen, die im Browser laufen.",
  },

  bar: {
    skip: "Zum Inhalt springen",
    toTop: "Clover Notebook, zum Seitenanfang",
    toHome: "Clover Notebook, Startseite",
    pages: "Seiten",
    menu: "Menü",
    about: "Überblick",
    desktop: "Desktop",
    web: "Web-IDE",
    docs: "Dokumentation",
    project: "Das Projekt",
    support: "Unterstützen",
    language: "Sprache",
    start: "Loslegen",
  },

  foot: {
    contact: "Kontakt",
    license: "MIT-Lizenz",
    top: "Nach oben",
  },

  hero: {
    title: 'C/C++, <span class="word">neu erfunden</span>',
    text: "Clover Notebook ist eine kostenlose, quelloffene C/C++-IDE für deinen Browser und deinen Computer. Editor, Clang-Compiler, Terminal, Notebooks und mehr als 20 Bibliotheken sind schon dabei. Nutze sie online ohne Installation oder hol dir die App für Windows, macOS und Linux.",
    download: "Herunterladen",
    speed: "Geschwindigkeit der Animationen",
    slowest: "Sehr langsame Animationen",
    slower: "Langsame Animationen",
    normal: "Normale Geschwindigkeit",
    next: "Nächste Animation",
  },

  how: {
    title: "Alles ist bereit",
    tools: "Die Werkzeuge sind dabei",
    toolsText:
      "Compiler, Debugger, Terminal und Notebooks sind von Anfang an da, und mehr als 20 Bibliotheken sind nur einen Klick entfernt.",
    yours: "Dein Code gehört dir",
    yoursText:
      "Programme werden auf deinem eigenen Computer kompiliert und ausgeführt, auch offline. Dein Code verlässt ihn nur, wenn du ihn selbst synchronisierst oder hochlädst.",
    where: "Im Browser oder als App",
    whereText:
      "Beide öffnen dieselben Notebooks und Projekte. Ein privates GitHub-Repository kann sie synchron halten.",
    image:
      "Das Ergebnis des Programms neben dem Code: ein Muster aus dreiblättrigen Kleeblättern mit einem leuchtenden vierblättrigen.",
  },

  get: {
    title: "Clover Notebook holen",
    frameDesktop: "desktop",
    frameWebsite: "website",
    desktop: 'Desktop-App <span class="tag now">Verfügbar</span>',
    desktopText:
      "Für Windows, macOS und Linux, geschrieben in Rust. Compiler, Debugger und Notebooks sind gleich nach der Installation bereit.",
    stars: "Sterne:",
    more: "Mehr dazu",
    website: `Web-IDE <span class="tag now">Verfügbar</span>`,
    websiteText:
      "Die komplette IDE in aktuellen Versionen von Chrome, Edge und Firefox. Immer auf dem neuesten Stand, ohne Installation.",
    versions: "Versionen und Details",
  },

  editors: {
    title: "Finde C/C++-Notebooks in deiner Lieblings-IDE!",
    text: "Du willst in deiner IDE bleiben? Installiere unsere Erweiterung und führe deine Notebooks auch dort aus.",
    for: "Clover Notebook für {{editor.name}}",
    others: "Für andere Editoren",
    first: `Das ist die erste Version. Sieh nach, <a href="{{extensionsRelease}}">was getestet wurde</a>, und <a href="https://github.com/clover-notebook/website-ide/issues">sag uns, was nicht klappt</a>.`,
    install: "So installierst du sie",
    vscode:
      "Funktioniert wie jedes andere Notebook in VS Code. Nimm dein eigenes GCC oder Clang, oder den eingebauten Compiler, wenn du keinen hast.",
    vscodeImage:
      "Ein C-Notebook in VS Code mit zwei Codezellen und dem Diagramm einer Welle darunter.",
    clion:
      "Führt deine Zellen mit den Toolchains aus, die du in CLion eingerichtet hast, und zeigt Vorschläge und Fehler schon beim Tippen.",
    clionImage:
      "Ein C-Notebook in CLion mit zwei Codezellen und dem Diagramm einer Welle darunter.",
    codeblocks:
      "Öffnet Notebooks in einem Tab, mit dem Compiler und den Knöpfen, die du kennst. Für Windows und Linux.",
    codeblocksImage:
      "Ein C-Notebook in Code::Blocks mit Codezellen und einem Diagramm mit vier Kurven darunter.",
    typing: "Hilfe beim Tippen",
    typingText: "Vorschläge, Parameter und Fehler, direkt in der Zelle.",
    files: "Die Dateien deines Projekts",
    filesText: "Zellen binden seine Header ein und lesen seine Datendateien.",
    charts: "Diagramme, Bilder und Ton",
    chartsText: "Alles, was dein Programm zeigt, erscheint unter seiner Zelle.",
    stays: "Variablen bleiben",
    staysText: "Jede Zelle macht dort weiter, wo die letzte aufgehört hat.",
    vscodeNeeds: "Für VS Code auf deinem Computer, nicht im Browser.",
    clionNeeds: "Für CLion 2026.3 und neuer.",
    codeblocksNeeds: "Für Code::Blocks 25.03 unter Windows und Linux.",
    vscodeInstall: `Öffne in VS Code <b lang="en" dir="ltr">Extensions</b>, klicke auf <b lang="en" dir="ltr">…</b>, wähle <b lang="en" dir="ltr">Install from VSIX…</b> und dann die Datei.`,
    clionInstall: `Öffne in CLion <b lang="en" dir="ltr">Settings</b> und dann <b lang="en" dir="ltr">Plugins</b>. Klicke auf das Zahnrad, wähle <b lang="en" dir="ltr">Install Plugin from Disk…</b> und dann die ZIP-Datei, ohne sie zu entpacken.`,
    codeblocksInstall: `Öffne in Code::Blocks <b lang="en" dir="ltr">Plugins</b> und dann <b lang="en" dir="ltr">Manage plugins…</b>. Wähle <b lang="en" dir="ltr">Install new</b> und dann die Datei. Unter Linux oder ohne Administratorrechte entferne zuerst das Häkchen bei <b lang="en" dir="ltr">Install system-wide</b>.`,
  },

  news: {
    title: "Neuigkeiten",
    all: "Alle Neuigkeiten",
    older: "Ältere anzeigen",
    english: "Die Neuigkeiten sind auf Englisch geschrieben.",
    failed: `Die Neuigkeiten können gerade nicht geladen werden. Du findest sie auch in <a href="{{ide}}">der Online-IDE</a>, auf ihrer Startseite.`,
  },

  features: {
    title: "Was Clover Notebook kann",
    notebook: "Notebooks für C und C++",
    notebookText:
      "Halte Notizen, Code und Ergebnisse in einem Dokument fest. Führe den Code Zelle für Zelle aus. Ändere eine Zahl und führe die Zelle erneut aus, um das Diagramm zu aktualisieren.",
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
      "Gehe die aufgezeichnete Ausführung vorwärts oder rückwärts durch und prüfe dabei den Aufrufstapel und die Werte der Variablen.",
    stepsImage:
      "Die Visualisierung zeigt Schritt für Schritt, wie eine Funktion die Fakultät rekursiv berechnet. Dabei ändern sich die aktuelle Zeile, der Aufrufstapel und die Variablenwerte.",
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
      "Öffne ein Repository, bearbeite Dateien und erstelle einen Commit, ohne Clover Notebook zu verlassen. Du kannst auch Änderungen abrufen und Konflikte lösen.",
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
    rename: "Dateiübergreifend umbenennen",
    renameText:
      "Setze den Cursor auf ein Symbol und drücke F2. Prüfe die Änderungen in allen betroffenen Dateien, bevor du sie bestätigst.",
    renameImage:
      "Eine Funktion wird umbenannt. Ein Fenster listet ihre sechs Verwendungen in drei Dateien auf, bevor sich etwas ändert.",
    terminal: "Ein bewegliches Terminal",
    terminalText:
      "Beantworte die Fragen deines Programms direkt dort, und schick das Terminal auf einen zweiten Bildschirm, wenn du Platz brauchst.",
    terminalImage:
      "Ein Programm fragt im Terminal nach einem Namen. Dann wandert das Terminal nach rechts und schwebt über dem Code.",
    libraries: "Bibliotheken mit einem Klick",
    librariesText:
      "Such eine Bibliothek und füg sie mit einem Klick hinzu. Zu jeder gibt es ein Beispiel.",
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
    themes: "Viele Designs",
    themesText:
      "Sie sind nur Vorlagen. Jede Farbe lässt sich ändern, also gib Clover Notebook genau das Aussehen, das du willst.",
    themesImage: "Dasselbe Projekt in neun Designs, nacheinander.",
  },

  custom: {
    title: "C und C++ nach deinen Wünschen",
    text: "Wie in einer Desktop-App kannst du fast alles einstellen.",
    standard: "Sprachstandard wählen",
    standardText:
      "Wähl C von C90 bis C23 oder C++ von C++98 bis C++26, mit oder ohne GNU-Erweiterungen. Wechsle, wann immer du willst.",
    build: "Dein Build",
    buildText:
      "Bestimm die Optimierung, die Warnungen, die Argumente des Programms und wie lange es laufen darf.",
    workspace: "Dein Arbeitsbereich",
    workspaceText:
      "Verschieb das Terminal und ändere jede Farbe und die Textgröße.",
  },

  private: {
    title: "Dein Code bleibt bei dir",
    text: "Programme werden in deinem Browser kompiliert und ausgeführt, und deine Dateien werden beim Tippen dort gespeichert. Sobald Clover Notebook ein Programm kompiliert hat, funktioniert es auch offline.",
    github:
      "Dein Code verlässt deinen Computer nur, wenn du dein eigenes GitHub-Konto verbindest, um Arbeitsbereiche über ein privates Repository zu synchronisieren oder in deine Projekte zu committen.",
  },

  libraries: {
    title: "Mehr als 20 Bibliotheken, schon dabei",
    text: `SQLite, raylib<a class="star" href="#subset" aria-label="Hinweis zu raylib">*</a>, SDL3<a class="star" href="#subset" aria-label="Hinweis zu SDL3">*</a>, neuronale Netze: Schreib das <code>#include</code> und klick auf Ausführen. Es gibt nichts zu installieren oder zu linken, und alles läuft im Browser.`,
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
    note: `<span class="star">*</span> Im Browser unterstützt Clover Notebook einen Teil der 2D-Funktionen von raylib und SDL3. <a href="docs/">Die Dokumentation aller Bibliotheken lesen</a>`,
  },

  academy: {
    title: `Clover Academy <span class="tag">Geplant</span>`,
    text: "Ein Ort, um mit Clover Notebook C zu lernen, auf Wunsch auch direkt in der IDE. C++ folgt später. Der Ort ist noch in Vorbereitung, und ein Datum gibt es noch nicht.",
    planned: "Was geplant ist",
    course:
      "<strong>Der Hauptkurs:</strong> Er wird kostenlos sein, mit Erklärungen, Übungen und einem Video in jedem Kapitel.",
    path: "<strong>Dein eigener Weg:</strong> Die Kapitel hängen zusammen wie ein Talentbaum in einem Videospiel. Schließe eines ab, um die zu öffnen, die darauf aufbauen.",
    certification:
      "<strong>Zertifikate:</strong> Du kannst dann auch Zertifikate auf mehreren Stufen erwerben. Das Freischalten ist für jedes kostenpflichtig.",
  },
  tree: {
    title: "Der Talentbaum, den wir planen",
    text: "Das ist eine Vorschau auf die Hauptkapitel. Jedes öffnet die, die darauf aufbauen. Bis zum Start der Academy können sie sich noch ändern.",
    notice: "Geplant: noch nicht verfügbar",
    beginner: "Anfänger",
    intermediate: "Fortgeschrittene",
    expert: "Experten",
    certificate: "Zertifikat, freiwillig und kostenpflichtig",
    chapters: {
      firstPrograms: "Erste Programme",
      decisions: "Bedin&shy;gungen und Schleifen",
      functions: "Funktionen",
      arrays: "Arrays",
      text: "Text",
      pointers: "Zeiger",
      bits: "Bits und Zahlen",
      structures: "Strukturen",
      options: "Programme mit Optionen",
      memory: "Dynami&shy;scher Speicher",
      dataStructures: "Daten&shy;strukturen",
      files: "Dateien",
      projects: "Größere Projekte",
      modernC: "Modernes C",
      fastC: "Schnelles C",
      finalProject: "Abschluss&shy;projekt",
    },
  },

  // The contact form for schools, on the page of the academy.
  schools: {
    link: "Für Schulen: Kontakt aufnehmen",
    title: "Für Schulen",
    text: "Clover Academy ist noch nicht geöffnet, aber Schulen können dem Team von Clover Notebook schon schreiben. Sag uns, was du dir für deine Klasse wünschst, und wir antworten per E-Mail.",
    school: "Deine Schule",
    name: "Name der Schule",
    nameHint:
      "Wähle sie aus, wenn sie erscheint. Sonst gib den Namen einfach ein.",
    country: "Land",
    choose: "Auswählen",
    town: "Ort",
    web: "Website",
    optional: "optional",
    you: "Du",
    person: "Name",
    role: "Funktion",
    teacher: "Lehrkraft",
    department: "Fachbereichsleitung",
    head: "Schulleitung",
    office: "Verwaltung oder Einkauf",
    student: "Schüler, Studierende oder Eltern",
    other: "Andere",
    email: "E-Mail",
    emailHint:
      "Nimm eine Adresse der Schule, wenn du eine hast. Sie zeigt, dass du es wirklich bist.",
    wish: "Deine Wünsche",
    students: "Anzahl der Lernenden",
    when: "Start wann?",
    whenHint: "Zum Beispiel: September 2027",
    message: "Nachricht",
    messageHint: "Am liebsten auf Englisch, aber andere Sprachen gehen auch.",
    privacy:
      "Nichts verlässt diese Seite, bis du die E-Mail selbst abschickst. Was du schreibst, dient nur der Antwort an dich.",
    prepare: "E-Mail vorbereiten",
    ready: "Deine E-Mail ist fertig",
    send: "Schick sie von der angegebenen Adresse ab, damit dich die Antwort erreicht.",
    open: "In meiner E-Mail-App öffnen",
    copy: "Text kopieren",
  },

  docs: {
    title: "Dokumentation der Bibliotheken",
    text: "Jede Funktion, erklärt mit vollständigen Programmen. Klick auf <strong>Ausprobieren</strong>, um eines in der Online-IDE zu öffnen, dann führ es aus und ändere es.",
    search: "Funktion suchen",
    none: "Keine Funktion hat diesen Namen.",
    own: "Für Clover Notebook gemacht",
    ownText:
      "Kleine Open-Source-Bibliotheken für C. Sie sind in der IDE enthalten und funktionieren in jedem anderen C- oder C++-Programm genauso.",
    browser: "raylib und SDL3 im Browser",
    browserText:
      "Die IDE hat eigene, kleine Versionen dieser beiden Bibliotheken. Diese Funktionen gibt es heute.",
    others: "Weitere Bibliotheken in der IDE",
    othersText:
      "Ihre Autoren dokumentieren sie. Jeder Link öffnet die offiziellen Seiten.",
    standard: "Standard-C",
    list: "Bibliotheken",
    english: "Die Referenz ist auf Englisch geschrieben.",
    source: "Diese Seite auf GitHub bearbeiten",
    try: "Ausprobieren",
    tryTitle: "Dieses Programm in Clover Notebook öffnen",
    read: "Dokumentation lesen",
  },

  support: {
    page: "Das Projekt unterstützen",
    title: "Für dich kostenlos, aber nicht umsonst gemacht",
    text: "Clover Notebook ist kostenlos und Open Source. Es am Laufen zu halten braucht trotzdem Geld, und viel Zeit. Hier siehst du, wohin beides geht und wie du helfen kannst.",
    help: "So kannst du helfen",
    costs: "Was es im Jahr kostet",
    costsText:
      "Etwa {{price.total}} im Jahr braucht es, damit Clover Notebook weiter wächst. Tippe auf eine Schicht oder den Klee, um zu sehen, was es ist.",
    total: "für ein Jahr",
    extra: "plus {{price.milk}} für meine Milchsucht",
    milk: "Milch",
    milkText:
      "Manche Entwickler laufen mit Kaffee. Ich bin süchtig nach Milch, und sie kostet mehr als die ganze KI. Sie ist mein eigenes Extra und deshalb nicht in der Summe.",
    scale:
      "Jede Schicht ist maßstabsgetreu. Alle Beträge gelten für ein Jahr und sind ungefähr. Apples Gebühr ist geplant und deshalb nicht in der Summe.",
    domain: "Domain und E-Mail",
    domainText:
      "clover-notebook.net muss jedes Jahr verlängert werden. Dort finden alle die Website und die Online-IDE, und dort kommen eure E-Mails an.",
    apple: "Apples Entwicklerprogramm",
    applePrice: "≈ {{price.apple}}, geplant",
    appleText:
      "Apple verlangt es, damit sich eine App auf dem Mac ohne Warnung öffnet. Wir sind noch nicht dabei, und deine Unterstützung würde uns dorthin bringen.",
    ai: "KI (Claude, ChatGPT, Gemini)",
    aiText:
      "Sie schreiben und testen den Code mit mir, sodass eine einzelne Person eine ganze IDE machen kann. Die Abos können zusammen bis zu {{price.ai}} kosten.",
    time: "Zeit",
    timePrice: "unbezahlbar",
    timeText:
      "Sie ist nicht im Topf. Sie lässt den Klee wachsen: schreiben, testen, reparieren und von vorn beginnen.",
    ways: "Drei Wege zu helfen",
    donateFrame: "spenden",
    donate: "Etwas spenden",
    soon: "Bald",
    donateText:
      "Ein kleiner Betrag, einmal oder jeden Monat. Wir bereiten dafür GitHub Sponsors vor, und der Knopf kommt genau hierhin.",
    sponsorFrame: "sponsern",
    sponsor: "Sponsor werden",
    sponsorText:
      "Für Firmen, Schulen und alle, die gesehen werden möchten. Dein Name bekommt einen Platz auf dieser Seite, gezeichnet in ASCII.",
    sponsorButton: "Deinen Namen ansehen",
    freeFrame: "kostenlos",
    free: "Kostenlos helfen",
    freeText:
      "Gib uns einen Stern auf GitHub, melde einen Fehler oder erzähl jemandem davon. Es kostet nichts und hilft sehr.",
    cloudflare: "Cloudflare",
    cloudflareText:
      "Dort läuft der kleine Server für die Anmeldung, und der für die Konten.",
    gift: "Was würde eine Spende bezahlen?",
    more: "Mit deiner Unterstützung kann Clover Notebook immer besser werden und mehr Dienste bezahlen, die für alle kostenlos sind. Der Traum: mit den größten Firmen mithalten, für alle nutzbar.",
    optional: "Das ist völlig freiwillig.",
    optionalText:
      "Niemand muss etwas geben. Tu es, wenn du Lust hast, ein Open-Source-Projekt zu unterstützen. Und bitte gib nie etwas, wenn du es dir nicht leisten kannst oder es dich in Schwierigkeiten bringen würde.",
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
    ai: "Ich baue es mit KI-Werkzeugen, Claude und ChatGPT. Mit ihnen kann eine einzelne Person eine ganze IDE entwickeln.",
    free: "Es ist komplett kostenlos und Open Source, unter der MIT-Lizenz, also mach damit, was du willst. Und wenn du helfen möchtest, bist du herzlich willkommen!",
    ide: "Die Online-IDE",
    app: "Die Desktop-App",
    libraries: "Die C-Bibliotheken und ihre Dokumentation",
    page: "Diese Seite und ihre ASCII-Animationen",
    issues: "Issues",
    issuesText: "Einen Fehler melden oder eine Idee vorschlagen",
    credits: `Gebaut unter anderem mit Clang und LLVM, WASI libc, CodeMirror, React und Lucide. Ihre Lizenzen stehen in den <a href="https://ide.clover-notebook.net/third-party/notices.txt">Hinweisen zu Drittanbietern</a>.`,
  },

  editions: {
    list: "Editionen",
    version: "Version",
    app: "Eine eigene App",
    appText:
      "Compiler, Debugger und Notebooks sind gleich nach der Installation bereit, und Bibliotheken kommen mit einem Klick dazu. Deine Programme laufen direkt auf deinem Computer, auf allen Prozessorkernen. Die App ist kostenlos, quelloffen und in Rust geschrieben.",
    appVersion: "0.1.0, 29. Dezember 2026",
    appImage:
      "Die Desktop-App mit einem C++-Projekt. Das Programm lief im Terminal unter dem Code.",
    windowsNeeds: "Windows 10 oder 11, 64 Bit",
    macNeeds: "macOS 12 oder neuer, Apple und Intel",
    linuxNeeds:
      "64 Bit: .deb für Ubuntu und Debian, .rpm für Fedora und openSUSE, .tar.xz für andere",
    firstStart: "Der erste Start",
    startWindows:
      "<strong>Windows</strong> warnt dich, weil die App noch nicht signiert ist. Wähle <b>Weitere Informationen</b> und dann <b>Trotzdem ausführen</b>. Ist Smart App Control eingeschaltet, blockiert es die Installation.",
    startMac:
      "Auch <strong>macOS</strong> warnt dich. Wähle <b>Systemeinstellungen &gt; Datenschutz &amp; Sicherheit &gt; Dennoch öffnen</b>.",
    startLinux:
      "<strong>Linux:</strong> Die Pakete .deb und .rpm installieren auch den Compiler und den Debugger deines Systems.",
    problem:
      '<strong>Etwas klappt nicht?</strong> <a href="https://github.com/clover-notebook/desktop-ide/issues">Sag es uns auf GitHub</a>.',
    inApp: "Das steckt in der App",
    memory: "Zeiger, endlich sichtbar",
    memoryText:
      "Zeichne einen Lauf auf und sieh Schritt für Schritt, wie der Speicher deines Programms gezeichnet wird. Geh zurück, wenn du etwas verpasst hast.",
    memoryImage:
      "Ein C-Programm wird in der Desktop-App Schritt für Schritt abgespielt. Neben dem Code erscheint im Speicher eine verkettete Liste von Booten, mit Pfeilen verbunden, und wird wieder freigegeben.",
    cells: "Notebooks in deinem Projekt",
    cellsText:
      "Zellen können den Code und die Bibliotheken deines Projekts nutzen. Ändere einen Wert, starte die Zelle noch einmal und sieh, was passiert.",
    cellsImage:
      "Ein C++-Notebook in der Desktop-App zeichnet ein Fraktal. Eine Zahl wird geändert, die Zelle läuft noch einmal, und das Fraktal nimmt eine andere Form an.",
    appCode:
      "<strong>Jede Version von C und C++</strong>, von C90 bis C23 und von C++98 bis C++26.",
    appProjects:
      "<strong>Deine Projekte:</strong> CMake, Make und Meson oder ganz ohne Build-Datei.",
    appDebugger:
      "<strong>Ein vollständiger Debugger</strong>, der auch den Speicher deines Programms zeichnet, mit Tests, Testabdeckung und Profiler.",
    appLibraries:
      "<strong>Bibliotheken mit einem Klick:</strong> raylib, SQLite, Dear ImGui und mehr.",
    appFiles:
      "<strong>Dieselben Notebooks</strong> wie auf der Website. Ein privates GitHub-Repository kann beide synchron halten.",
    appUpdates:
      "<strong>Updates:</strong> Die App sagt dir, wenn es eine neue Version gibt, und du installierst sie selbst.",
    online: "Die komplette IDE, in deinem Browser",
    latest: "Neueste, online",
    second: "0.3.0, 29. Dezember 2026",
    secondText:
      "Alles bis zu diesem Tag, etwa C++, C23 und der Debugger, als ZIP mit 40 MB. Diese Version ändert sich nie, du kannst also immer zu ihr zurück. Entpack sie und starte in ihrem Ordner einen kleinen Webserver:",
    downloadSecond: "0.3.0 herunterladen",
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
    versions:
      "<strong>Jede Version von C und C++:</strong> C90, C99, C11, C17 und C23 sowie C++98 bis C++26. Ein Klick genügt zum Wechseln.",
    run: "<strong>Erster Lauf:</strong> Der Compiler wird einmal heruntergeladen, etwa 29 MB. Danach klappt das Kompilieren auch offline.",
    install:
      "<strong>Website als App installieren:</strong> Öffne sie in Chrome oder Edge und nutze die Installationsschaltfläche in der Adressleiste. Sie bekommt ein eigenes Fenster und funktioniert nach dem ersten Kompilieren auch offline.",
    copy: `<strong>Eigene Kopie behalten:</strong> Lade <a href="{{releaseZip}}">Version 0.3</a> als ZIP mit 40 MB herunter und hoste sie selbst. Sie ändert sich nie, auch wenn die Website es tut.`,
    files:
      "<strong>Deine Dateien</strong> bleiben in deinem Browser. Exportier ein ZIP oder verbinde GitHub, um anderswo eine Kopie zu behalten.",
    limits:
      "<strong>Grenzen des Browsers:</strong> Threads wechseln sich auf einem Prozessorkern ab, und direkter Zugriff auf Hardware ist nicht verfügbar.",
  },

  story: {
    page: "Über das Projekt",
    title: "Warum es Clover Notebook gibt",
    text: "Mit C und C++ anzufangen sollte einfach sein, auf jedem Computer, ob schnell oder nicht. Deshalb ist alles, was man braucht, an einem Ort.",
    notebook: "Warum es ein Notebook gibt",
    notebookText:
      "Ein Notebook enthält die Frage, den Code zum Ergänzen und die Tests in einer Datei. Schreib Übungen für andere oder übe selbst.",
    exercise: `Dieses hier kannst du gleich ausprobieren: <a href="{{root}}exercise.ccnb" download>Lade die Übung herunter</a> und öffne sie in Clover Notebook.`,
    exerciseImage:
      "Ein Notebook mit einer Übung. Eine Funktion wird ergänzt, und nach Alles ausführen melden die drei Prüfungen darunter, dass sie stimmt.",
  },

  contact: {
    title: "Sag Hallo",
    text: "Hast du eine Frage, oder möchtest du uns etwas sagen? Schreib dem Team von Clover Notebook. Am liebsten auf Englisch, aber andere Sprachen gehen auch.",
    email: "Per E-Mail",
    program: "Führe diesen Code aus, um unsere E-Mail-Adresse zu bekommen.",
    run: "Ausführen",
    copy: "Kopieren",
    bug: "Ein Fehler oder eine Idee",
    bugText: "Eröffne ein Issue auf GitHub, wo auch andere es finden können.",
    online: "Für die Online-IDE",
    desktop: "Für die Desktop-App",
    schoolText:
      "Sag uns, was du dir für deine Klasse wünschst. Ein kurzes Formular bereitet die E-Mail für dich vor.",
    schoolForm: "Formular öffnen",
    sponsorText:
      "Sieh dir an, wie dein Platz auf der Website aussehen könnte, und schick uns dann eine E-Mail.",
  },

  script: {
    // They take turns with the last word of `hero.title`.
    words: ["vereinfacht", "verbessert", "neu gedacht", "entfesselt"],
    useDark: "Dunkles Design verwenden",
    useLight: "Helles Design verwenden",
    pause: "Animationen anhalten",
    play: "Animationen abspielen",
    copy: "Kopieren",
    copied: "Kopiert",
    seeMore: "Mehr ansehen",
    selected: "Ausgewählt, jetzt kopieren",
    gift: {
      ai: "Du würdest <b>die KI</b> für <b>{days}</b> bezahlen.",
      cloudflare: "Du würdest <b>Cloudflare</b> für <b>{days}</b> bezahlen.",
      domain:
        "Du würdest <b>die Domain und die E-Mail</b> für <b>{days}</b> bezahlen.",
    },
    milk: {
      sip: "Einen Schluck nehmen",
      pour: "Neue Flasche öffnen",
      full: "Frische Milch! An die Arbeit.",
      less: "Mmh. Wo waren wir? Ach ja, Zeiger.",
      empty: "Leer. Das ist jetzt ein Notfall.",
    },
    schools: {
      missing: "Bitte ausfüllen: {field}",
      wrongEmail: "Diese E-Mail-Adresse ist nicht vollständig.",
      wrongNumber: "Gib eine ganze Zahl ab 1 ein.",
      ifNothing:
        "Falls sich keine E-Mail geöffnet hat, kopiere den Text und schick ihn an",
      long: "Dein Text ist lang. Kopiere ihn hier und füge ihn in die E-Mail ein. Die Adresse ist",
      longCopied:
        "Dein Text ist lang und wurde deshalb kopiert. Füge ihn in die E-Mail ein. Die Adresse ist",
      sendTo: "Schick ihn an",
      paste: "(Hier den kopierten Text einfügen.)",
    },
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
      koi: "Koiteich",
      dragonfly: "Libelle",
      ladybug: "Marienkäfer",
      mushrooms: "Pilze",
      bonsai: "Bonsai",
      lotus: "Lotus",
      balloon: "Heißluftballon",
      coffee: "Kaffee",
      donut: "Rotierender Donut",
      notebook: "Notebook",
      network: "Neuronales Netz",
      search: "Suchbaum",
      aurora: "Polarlicht",
      cloverField: "Goldenes Kleeblatt",
      livingCode: "Lebendiger Code",
      blackHole: "Schwarzes Loch",
      glassClover: "Kleeblatt aus Glas",
      peacock: "Pfau",
      snowGlobe: "Schneekugel",
      lanterns: "Himmelslaternen",
      cap: "Doktorhut",
      skillTree: "Talentbaum",
    },
  },
};
