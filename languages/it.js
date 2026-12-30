export default {
  locale: "it",
  name: "Italiano",
  direction: "ltr",

  meta: {
    home: "Clover Notebook · IDE C/C++ gratuito, online e desktop",
    homeDescription:
      "Clover Notebook è un IDE gratuito e open source per C e C++. Usalo nel browser senza installare nulla, oppure come app per Windows, macOS e Linux. Supporta tutte le versioni, da C90 a C23 e da C++98 a C++26.",
    homeShort:
      "Un IDE gratuito e open source per C e C++, nel browser o come app.",
    desktop: "Clover Notebook per Windows, macOS e Linux",
    desktopDescription:
      "Scarica l’app Clover Notebook, un IDE gratuito e open source per C e C++ su Windows, macOS e Linux. Il compilatore, un debugger e i notebook sono inclusi.",
    web: "Clover Notebook online · IDE C/C++ nel browser",
    webDescription:
      "Scrivi, compila ed esegui C e C++ nel browser, con notebook, un debugger e più di 20 librerie. È gratuito, senza installare nulla e senza account.",
    story: "Informazioni sul progetto · Clover Notebook",
    storyDescription:
      "Perché esiste Clover Notebook: tutto per C e C++ in un solo posto, su qualsiasi computer, con notebook per gli esercizi.",
    contact: "Contatti · Clover Notebook",
    contactDescription:
      "Come contattare il team di Clover Notebook: fai una domanda, segnala un bug o scrivici come scuola o sponsor.",
    support: "Sostieni Clover Notebook",
    supportDescription:
      "Quanto costa creare Clover Notebook, e come una donazione, una sponsorizzazione o una stella aiuta a mantenerlo gratuito.",
    academy: "Clover Academy · Impara il C con Clover Notebook",
    academyDescription:
      "In arrivo Clover Academy: un corso di C gratuito con spiegazioni, esercizi e un video in ogni capitolo, e certificazioni di vari livelli.",
    docs: "Documentazione delle librerie · Clover Notebook",
    docsDescription:
      "Ogni funzione delle librerie C e C++ create per Clover Notebook, spiegata con esempi completi da eseguire nel browser.",
  },

  bar: {
    skip: "Vai al contenuto",
    toTop: "Clover Notebook, inizio della pagina",
    toHome: "Clover Notebook, pagina iniziale",
    pages: "Pagine",
    menu: "Menu",
    about: "Informazioni",
    desktop: "Desktop",
    web: "IDE web",
    docs: "Documentazione",
    project: "Il progetto",
    support: "Sostieni",
    language: "Lingua",
    start: "Programma",
  },

  foot: {
    contact: "Contatti",
    license: "Licenza MIT",
    top: "Torna su",
  },

  hero: {
    title: 'C/C++, <span class="word">reinventato</span>',
    text: "Clover Notebook è un IDE C/C++ gratuito e open source per il browser e per il computer. Include un editor, il compilatore Clang, un terminale, notebook e più di 20 librerie. Usalo online senza installare nulla, oppure scarica l’app per Windows, macOS e Linux.",
    download: "Scarica",
    speed: "Velocità delle animazioni",
    slowest: "Animazioni molto lente",
    slower: "Animazioni lente",
    normal: "Velocità normale",
    next: "Animazione successiva",
  },

  how: {
    title: "È già tutto pronto",
    tools: "Gli strumenti sono inclusi",
    toolsText:
      "Il compilatore, un debugger, un terminale e i notebook ci sono fin dall’inizio, e più di 20 librerie sono a un clic.",
    yours: "Il tuo codice resta tuo",
    yoursText:
      "I programmi vengono compilati ed eseguiti sul tuo computer, anche offline. Il codice lo lascia solo se scegli di sincronizzarlo o di inviarlo.",
    where: "Nel browser o come app",
    whereText:
      "Entrambi aprono gli stessi notebook e gli stessi progetti. Un repository GitHub privato può tenerli sincronizzati.",
    image:
      "Il risultato del programma accanto al codice: un motivo di trifogli con un luminoso quadrifoglio.",
  },

  get: {
    title: "Ottieni Clover Notebook",
    frameDesktop: "desktop",
    frameWebsite: "sito web",
    desktop: 'App desktop <span class="tag now">Disponibile</span>',
    desktopText:
      "Per Windows, macOS e Linux, scritta in Rust. Il compilatore, il debugger e i notebook sono pronti appena la installi.",
    stars: "Stelle:",
    more: "Scopri di più",
    website: `IDE web <span class="tag now">Disponibile</span>`,
    websiteText:
      "L’IDE completo nelle versioni attuali di Chrome, Edge e Firefox. È sempre aggiornato, senza nulla da installare.",
    versions: "Versioni e dettagli",
  },

  editors: {
    title: "Trova i notebook C/C++ nel tuo IDE preferito!",
    text: "Vuoi restare nel tuo IDE? Installa la nostra estensione per eseguire i tuoi notebook anche lì.",
    for: "Clover Notebook per {{editor.name}}",
    others: "Per altri editor",
    release: `Guarda <a href="{{extensionsRelease}}">che cosa è stato provato</a> e <a href="https://github.com/clover-notebook/website-ide/issues">dicci che cosa non funziona</a>.`,
    install: "Come installarla",
    vscode:
      "Funziona come qualsiasi altro notebook di VS Code. Usa il tuo GCC o Clang, oppure il compilatore integrato se non ne hai uno.",
    vscodeImage:
      "Un notebook C in VS Code, con due celle di codice e sotto il grafico di un’onda.",
    clion:
      "Esegue le celle con le toolchain che hai configurato in CLion, e mostra suggerimenti ed errori mentre scrivi.",
    clionImage:
      "Un notebook C in CLion, con due celle di codice e sotto il grafico di un’onda.",
    codeblocks:
      "Apre i notebook in una scheda, con il compilatore e i pulsanti che conosci. Per Windows e Linux.",
    codeblocksImage:
      "Un notebook C in Code::Blocks, con celle di codice e sotto un grafico con quattro curve.",
    typing: "Aiuto mentre scrivi",
    typingText: "Suggerimenti, parametri ed errori, direttamente nella cella.",
    files: "I file del tuo progetto",
    filesText:
      "Le celle includono i suoi header e leggono i suoi file di dati.",
    charts: "Grafici, immagini e suoni",
    chartsText: "Tutto ciò che il programma mostra appare sotto la sua cella.",
    stays: "Le variabili restano",
    staysText: "Ogni cella riprende da dove è finita la precedente.",
    vscodeNeeds: "Per VS Code sul tuo computer, non nel browser.",
    clionNeeds: "Per CLion 2026.3 e versioni successive.",
    codeblocksNeeds: "Per Code::Blocks 25.03 su Windows e Linux.",
    vscodeInstall: `In VS Code, apri <b lang="en" dir="ltr">Extensions</b>, fai clic su <b lang="en" dir="ltr">…</b>, scegli <b lang="en" dir="ltr">Install from VSIX…</b> e seleziona il file.`,
    clionInstall: `In CLion, apri <b lang="en" dir="ltr">Settings</b> e poi <b lang="en" dir="ltr">Plugins</b>. Fai clic sull’ingranaggio, scegli <b lang="en" dir="ltr">Install Plugin from Disk…</b> e seleziona il file ZIP, senza estrarlo.`,
    codeblocksInstall: `In Code::Blocks, apri <b lang="en" dir="ltr">Plugins</b> e poi <b lang="en" dir="ltr">Manage plugins…</b>. Scegli <b lang="en" dir="ltr">Install new</b> e seleziona il file. Su Linux, o senza diritti di amministratore, togli prima la spunta da <b lang="en" dir="ltr">Install system-wide</b>.`,
  },

  news: {
    title: "Novità",
    all: "Tutte le novità",
    older: "Mostra le precedenti",
    english: "Le novità sono scritte in inglese.",
    failed: `Al momento non è possibile caricare le novità. Le trovi anche nell’<a href="{{ide}}">IDE online</a>, nella pagina iniziale.`,
  },

  features: {
    title: "Che cosa sa fare Clover Notebook",
    notebook: "Notebook per C e C++",
    notebookText:
      "Raccogli appunti, codice e risultati in un unico documento. Esegui il codice una cella alla volta. Modifica un valore ed esegui di nuovo la cella per aggiornare il grafico.",
    notebookCells:
      "<strong>Le celle condividono le variabili,</strong> così prosegui da ciò che è già stato eseguito.",
    notebookCharts:
      "<strong>Grafici, immagini e suoni</strong> compaiono sotto il codice che li ha creati.",
    notebookFile:
      "<strong>Un solo file</strong> conserva testo, codice e grafici, pronto da condividere.",
    notebookImage:
      "Un notebook con del testo, una cella di C e un grafico di sei trifogli. Un numero cambia, la cella viene rieseguita e i trifogli hanno più foglie.",
    steps: "Segui un programma passo passo",
    stepsText:
      "Rivedi un’esecuzione, avanti o indietro, con lo stack delle chiamate e il valore di ogni variabile.",
    stepsImage:
      "Il visualizzatore mostra un fattoriale ricorsivo. La riga corrente, lo stack delle chiamate e le variabili cambiano a ogni passo.",
    project: "Esegui un progetto con molti file",
    projectText:
      "Premi Esegui sul file che contiene <code>main</code>. Clover Notebook trova gli altri file <code>.c</code> che servono al programma e li collega. Qui, 150 righe di C disegnano l’unico quadrifoglio di un campo.",
    projectImage:
      "Un progetto C con diversi file. Con Esegui viene compilato, e accanto al codice appare un motivo di trifogli.",
  },

  more: {
    title: "E non è tutto",
    list: "Funzioni",
    historyName: "Cronologia",
    errorsName: "Errori",
    coverageName: "Copertura",
    renameName: "Rinomina",
    terminalName: "Terminale",
    librariesName: "Librerie",
    filesName: "File",
    themesName: "Temi",
    githubText:
      "Apri un repository, modificalo e fai un commit senza lasciare Clover Notebook. Puoi anche ricevere le modifiche e risolvere i conflitti.",
    githubImage:
      "Si apre un repository GitHub. Dopo una modifica, si scrive un messaggio di commit e il file viene salvato su main.",
    history: "Cronologia",
    historyText:
      "Ogni modifica di un file è elencata. Un clic riporta una versione precedente, e quella attuale resta nell’elenco.",
    historyImage:
      "Un colore cambia nel codice. Nel pannello Cronologia, un clic su una riga precedente lo ripristina.",
    errors: "Messaggi di errore chiari",
    errorsText:
      "I messaggi di Clang compaiono sulla riga a cui si riferiscono, spesso con la correzione.",
    errorsImage:
      "Un messaggio di errore compare accanto a una riga con un nome scritto male. Il nome viene corretto e il programma parte.",
    coverage: "Copertura del codice",
    coverageText:
      "Guarda quali righe sono state eseguite, quante volte, e quali sono sfuggite ai tuoi test. Nello stesso menu Esegui c’è anche un profiler.",
    coverageImage:
      "Dopo un’esecuzione con copertura, le righe eseguite sono verdi e quelle mai eseguite sono rosse.",
    rename: "Rinomina in più file",
    renameText:
      "Posiziona il cursore su un simbolo e premi F2. Controlla le modifiche in tutti i file interessati prima di confermare.",
    renameImage:
      "Una funzione viene rinominata. Una finestra elenca i suoi sei usi in tre file prima di ogni modifica.",
    terminal: "Un terminale che puoi spostare",
    terminalText:
      "Rispondi lì alle domande del programma, e manda il terminale su un secondo schermo quando ti serve spazio.",
    terminalImage:
      "Un programma chiede un nome nel terminale. Poi il terminale si sposta a destra e fluttua sopra il codice.",
    libraries: "Librerie con un clic",
    librariesText:
      "Trova una libreria e aggiungila con un clic. Ognuna ha un esempio.",
    librariesImage:
      "Una ricerca di SQLite nel pannello Librerie. Un clic aggiunge il suo include al file.",
    markdown: "Markdown come su GitHub",
    markdownText:
      "Guarda in anteprima formule, diagrammi e tabelle, e salva il risultato in PDF.",
    markdownImage:
      "Un file Markdown con una formula, un diagramma e una tabella, poi il suo testo.",
    files: "Tanti tipi di file",
    filesText:
      "Un CSV si apre come tabella e un JSON come albero. Si aprono anche PDF e immagini, e ogni altro file mostra i suoi byte.",
    filesImage:
      "Una tabella CSV, un albero JSON, un’immagine e i byte di un file binario, uno dopo l’altro.",
    themes: "Tanti temi",
    themesText:
      "Sono solo punti di partenza. Puoi cambiare ogni colore, quindi dai a Clover Notebook esattamente l’aspetto che vuoi.",
    themesImage: "Lo stesso progetto in nove temi, uno dopo l’altro.",
  },

  custom: {
    title: "C e C++ a modo tuo",
    text: "Proprio come in un’app desktop, puoi regolare quasi tutto.",
    standard: "Scegli lo standard del linguaggio",
    standardText:
      "Scegli C, da C90 a C23, o C++, da C++98 a C++26, con o senza le estensioni GNU. Cambialo quando vuoi.",
    build: "La tua compilazione",
    buildText:
      "Scegli l’ottimizzazione, gli avvisi, gli argomenti del programma e per quanto tempo può girare.",
    workspace: "Il tuo spazio di lavoro",
    workspaceText:
      "Sposta il terminale e cambia ogni colore e la dimensione del testo.",
  },

  private: {
    title: "Il tuo codice resta con te",
    text: "I programmi vengono compilati ed eseguiti nel tuo browser, e i tuoi file sono salvati lì mentre scrivi. Dopo aver compilato un programma, Clover Notebook funziona anche offline.",
    github:
      "Il tuo codice lascia il computer solo se colleghi il tuo account GitHub, per sincronizzare gli spazi di lavoro in un repository privato o per fare commit nei tuoi progetti.",
  },

  libraries: {
    title: "Più di 20 librerie, già incluse",
    text: `SQLite, raylib<a class="star" href="#subset" aria-label="Nota su raylib">*</a>, SDL3<a class="star" href="#subset" aria-label="Nota su SDL3">*</a>, reti neurali: scrivi l’<code>#include</code> e premi Esegui. Non c’è nulla da installare o collegare, e tutto gira nel browser.`,
    examples: "Esempi di librerie",
    part: "Una parte delle sue funzioni 2D",
    sqlite: "Un database",
    sqliteImage:
      "Il terminale elenca tre piante, da quella con meno foglie a quella con più foglie.",
    raylib: "Giochi e disegno 2D",
    raylibImage:
      "Una curva a quattro foglie in verde e blu, disegnata con dei cerchi.",
    sdl: "Grafica 2D",
    sdlImage: "Venti barre verdi le cui altezze formano un’onda.",
    kann: "Reti neurali",
    kannImage: "Un grafico delle risposte della rete. Formano un cuore.",
    miniaudio: "Suoni ed effetti",
    miniaudioImage: "Un lettore con il suono «Four notes with an echo».",
    stb: "Immagini",
    stbImage:
      "Un motivo di trifogli. La metà destra è una stampa in quattro toni di grigio.",
    games: "Giochi e interfacce",
    gamesText: "microui per finestre e pulsanti, raymath per vettori e matrici",
    signals: "Segnali e musica",
    signalsText:
      "KISS FFT per le frequenze, TinySoundFont per strumenti e MIDI",
    data: "Dati e test",
    dataText:
      "cJSON, stb_ds per array e tabelle hash, Unity per i test unitari",
    own: "Create per Clover Notebook",
    ownText:
      "Piccoli header che mostrano grafici, immagini e suoni, o calcolano statistiche",
    note: `<span class="star">*</span> Nel browser, Clover Notebook supporta solo alcune delle funzioni 2D di raylib e SDL3. <a href="docs/">Leggi la documentazione di ogni libreria</a>`,
  },

  academy: {
    title: `Clover Academy <span class="tag">In arrivo</span>`,
    text: "Uno spazio per imparare il C con Clover Notebook, anche direttamente nell’IDE, se vuoi. Il C++ arriverà più avanti. È ancora in preparazione e non c’è ancora una data.",
    planned: "Cosa è previsto",
    course:
      "<strong>Il corso principale:</strong> sarà gratuito, con spiegazioni, esercizi e un video in ogni capitolo.",
    path: "<strong>Il tuo percorso:</strong> i capitoli saranno collegati come l’albero delle abilità di un videogioco. Completane uno per aprire quelli che si basano su di esso.",
    certification:
      "<strong>Certificazioni:</strong> potrai anche ottenere certificazioni di vari livelli. Per sbloccare ciascuna bisognerà pagare.",
  },
  tree: {
    title: "L’albero delle abilità che stiamo preparando",
    text: "Ecco un’anteprima dei capitoli principali. Ognuno apre quelli che si basano su di esso. Possono ancora cambiare prima dell’apertura dell’academy.",
    notice: "In arrivo: non ancora disponibile",
    beginner: "Principiante",
    intermediate: "Intermedio",
    expert: "Esperto",
    certificate: "Certificazione facoltativa e a pagamento",
    chapters: {
      firstPrograms: "Primi programmi",
      decisions: "Decisioni e cicli",
      functions: "Funzioni",
      arrays: "Array",
      text: "Testo",
      pointers: "Puntatori",
      bits: "Bit e numeri",
      structures: "Strutture",
      options: "Programmi con opzioni",
      memory: "Memoria dinamica",
      dataStructures: "Strutture dati",
      files: "File",
      projects: "Progetti più grandi",
      modernC: "C moderno",
      fastC: "C veloce",
      finalProject: "Progetto finale",
    },
  },

  // The contact form for schools, on the page of the academy.
  schools: {
    link: "Per le scuole: contattaci",
    title: "Per le scuole",
    text: "Clover Academy non è ancora aperta, ma le scuole possono già scrivere al team di Clover Notebook. Dicci cosa vorresti per i tuoi studenti e ti risponderemo via email.",
    school: "La tua scuola",
    name: "Nome della scuola",
    nameHint:
      "Selezionala se compare. Altrimenti scrivi semplicemente il nome.",
    country: "Paese",
    choose: "Scegli",
    town: "Città",
    web: "Sito web",
    optional: "facoltativo",
    you: "Tu",
    person: "Nome",
    role: "Ruolo",
    teacher: "Docente",
    department: "Responsabile di dipartimento",
    head: "Direzione della scuola",
    office: "Amministrazione o acquisti",
    student: "Studente o genitore",
    other: "Altro",
    email: "Email",
    emailHint:
      "Usa un indirizzo della scuola, se ne hai uno. Dimostra che sei davvero tu.",
    wish: "La tua richiesta",
    students: "Numero di studenti",
    when: "Quando iniziare?",
    whenHint: "Per esempio: settembre 2027",
    message: "Messaggio",
    messageHint:
      "Preferibilmente in inglese, ma vanno bene anche altre lingue.",
    privacy:
      "Nulla lascia questa pagina finché non sei tu a inviare l’email. Ciò che scrivi serve solo per risponderti.",
    prepare: "Prepara l’email",
    ready: "La tua email è pronta",
    send: "Inviala dall’indirizzo che hai indicato, così la risposta ti arriverà.",
    open: "Aprila nella mia app di posta",
    copy: "Copia il testo",
  },

  docs: {
    title: "Documentazione delle librerie",
    text: "Ogni funzione, spiegata con programmi completi. Premi <strong>Prova</strong> per aprirne uno nell’IDE online, poi eseguilo e modificalo.",
    search: "Cerca una funzione",
    none: "Nessuna funzione ha questo nome.",
    own: "Create per Clover Notebook",
    ownText:
      "Piccole librerie C open source. Sono incluse nell’IDE e funzionano allo stesso modo in qualsiasi altro programma C o C++.",
    browser: "raylib e SDL3 nel browser",
    browserText:
      "L’IDE ha le proprie versioni ridotte di queste due librerie. Queste sono le funzioni disponibili oggi.",
    others: "Altre librerie nell’IDE",
    othersText:
      "Le documentano i loro autori. Ogni link apre le pagine ufficiali.",
    standard: "C standard",
    list: "Librerie",
    english: "Il riferimento è scritto in inglese.",
    source: "Modifica questa pagina su GitHub",
    try: "Prova",
    tryTitle: "Apri questo programma in Clover Notebook",
    read: "Leggi la documentazione",
  },

  support: {
    page: "Sostieni il progetto",
    title: "Gratis per te, non gratis da creare",
    text: "Clover Notebook è gratuito e open source. Portarlo avanti richiede comunque denaro, e molto tempo. Ecco dove vanno, e come puoi aiutare.",
    help: "Scopri come aiutare",
    costs: "Quanto costa in un anno",
    costsText:
      "Servono circa {{price.total}} all’anno perché Clover Notebook continui a crescere. Tocca uno strato o il trifoglio per vedere che cos’è.",
    total: "per un anno",
    extra: "più {{price.milk}} per la mia dipendenza dal latte",
    milk: "Latte",
    milkText:
      "Alcuni sviluppatori vanno a caffè. Io ho una dipendenza dal latte, che costa più di tutta l’IA. È un extra mio, quindi non è nel totale.",
    scale:
      "Ogni strato è in scala. Tutti gli importi sono per un anno e approssimativi. La quota di Apple è prevista, quindi non è nel totale.",
    domain: "Dominio ed email",
    domainText:
      "clover-notebook.net va rinnovato ogni anno. È lì che si trovano il sito e l’IDE online, e lì arrivano le tue email.",
    apple: "Il programma per sviluppatori di Apple",
    applePrice: "≈ {{price.apple}}, previsto",
    appleText:
      "Apple lo richiede perché un’app si apra su un Mac senza avvisi. Non siamo ancora iscritti, e il tuo sostegno ci aiuterebbe ad arrivarci.",
    ai: "IA (Claude, ChatGPT, Gemini)",
    aiText:
      "Scrivono e provano il codice con me, così una sola persona può creare un intero IDE. Gli abbonamenti possono arrivare a {{price.ai}} in tutto.",
    time: "Tempo",
    timePrice: "inestimabile",
    timeText:
      "Non è nel vaso. È ciò che fa crescere il trifoglio: scrivere, provare, correggere e ricominciare.",
    ways: "Tre modi per aiutare",
    donateFrame: "dona",
    donate: "Fai una donazione",
    soon: "Presto",
    donateText:
      "Una piccola somma, una volta o ogni mese. Stiamo preparando GitHub Sponsors, e il pulsante sarà proprio qui.",
    sponsorFrame: "sponsor",
    sponsor: "Diventa sponsor",
    sponsorText:
      "Per aziende, scuole e chiunque voglia farsi vedere. Il tuo nome avrà un posto in questa pagina, disegnato in ASCII.",
    sponsorButton: "Guarda il tuo nome",
    freeFrame: "gratis",
    free: "Aiuta gratis",
    freeText:
      "Regalaci una stella su GitHub, segnala un bug o parlane con qualcuno. Non costa nulla e aiuta molto.",
    cloudflare: "Cloudflare",
    cloudflareText:
      "Fa funzionare il piccolo server per l’accesso, e quello per gli account.",
    gift: "Che cosa pagherebbe una donazione?",
    more: "Con il tuo sostegno, Clover Notebook può migliorare ancora e ancora, e pagare più servizi gratuiti per tutti. Il sogno è essere al livello delle aziende più grandi, a disposizione di chiunque.",
    optional: "È del tutto facoltativo.",
    optionalText:
      "Nessuno è obbligato a donare. Fallo se ti va di sostenere un progetto open source. E per favore, non donare mai se non puoi permettertelo o se ti metterebbe in difficoltà.",
  },

  sponsor: {
    frame: "sponsor n. 1",
    custom:
      "Il tuo spazio può essere creato su misura per il tuo marchio: arte ASCII che mostra chi sei e che cosa fai.",
    title: "Il tuo nome potrebbe crescere qui",
    text: "Clover Notebook è gratuito per tutti. Gli sponsor aiutano a pagare il sito e tutto ciò che lo fa crescere, e ottengono un posto proprio qui.",
    first: `Nessuno ha ancora sponsorizzato il progetto: è il tuo momento di <em class="shine">brillare</em>.`,
    try: "Guarda come sta il tuo nome",
    name: "Il tuo nome",
    button: "Diventa il primo sponsor",
  },

  about: {
    hello: "Ciao, sono Simon e insegno programmazione in C.",
    reason:
      "Quando insegni il C ogni giorno, è un po’ una fatica trovare una configurazione che vada bene per tutti, su ogni computer, potente o no. È questo che mi ha spinto a creare Clover Notebook.",
    ai: "Lo costruisco con strumenti di IA, Claude e ChatGPT. Permettono a una sola persona di creare un intero IDE.",
    free: "È completamente gratuito e open source, con licenza MIT, quindi fanne quello che vuoi. E se vuoi dare una mano, sei più che benvenuto!",
    ide: "L’IDE online",
    app: "L’app desktop",
    libraries: "Le librerie C e la loro documentazione",
    page: "Questa pagina e le sue animazioni ASCII",
    issues: "Segnalazioni",
    issuesText: "Segnala un bug o proponi un’idea",
    credits: `È costruito con Clang e LLVM, WASI libc, CodeMirror, React e Lucide, tra gli altri. Le loro licenze sono nelle <a href="https://ide.clover-notebook.net/third-party/notices.txt">note sui software di terze parti</a>.`,
  },

  editions: {
    list: "Edizioni",
    version: "Versione",
    app: "Un’app vera e propria",
    appText:
      "Il compilatore, il debugger e i notebook sono pronti appena la installi, e le librerie si aggiungono con un solo pulsante. I tuoi programmi girano direttamente sul computer, su tutti i core del processore. È gratuita, open source e scritta in Rust.",
    appVersion: "0.1.0, 29 dicembre 2026",
    appImage:
      "L’app desktop con un progetto C++. Il programma è stato eseguito nel terminale sotto il codice.",
    windowsNeeds: "Windows 10 o 11, 64 bit",
    macNeeds: "macOS 12 o successivo, Apple e Intel",
    linuxNeeds:
      "64 bit: .deb per Ubuntu e Debian, .rpm per Fedora e openSUSE, .tar.xz per gli altri",
    firstStart: "Il primo avvio",
    startWindows:
      "<strong>Windows</strong> mostra un avviso perché l’app non è ancora firmata. Scegli <b>Ulteriori informazioni</b>, poi <b>Esegui comunque</b>. Se Smart App Control è attivo, blocca il programma di installazione.",
    startMac:
      "Anche <strong>macOS</strong> mostra un avviso. Scegli <b>Impostazioni di Sistema &gt; Privacy e sicurezza &gt; Apri comunque</b>.",
    startLinux:
      "<strong>Linux:</strong> i pacchetti .deb e .rpm installano anche il compilatore e il debugger del sistema.",
    problem:
      '<strong>Qualcosa non funziona?</strong> <a href="https://github.com/clover-notebook/desktop-ide/issues">Diccelo su GitHub</a>.',
    inApp: "Che cosa c’è nell’app",
    memory: "I puntatori, finalmente visibili",
    memoryText:
      "Registra un’esecuzione e guarda la memoria del programma mentre viene disegnata, passo dopo passo. Torna indietro se ti è sfuggito qualcosa.",
    memoryImage:
      "Un programma C viene riprodotto passo dopo passo nell’app desktop. Accanto al codice, una lista concatenata di barche appare in memoria, unita da frecce, e poi viene liberata.",
    cells: "Notebook dentro il tuo progetto",
    cellsText:
      "Le celle possono usare il codice e le librerie del tuo progetto. Cambia un valore, esegui di nuovo la cella e guarda che cosa succede.",
    cellsImage:
      "Un notebook C++ nell’app desktop disegna un frattale. Un numero viene cambiato, la cella viene eseguita di nuovo e il frattale prende un’altra forma.",
    appCode:
      "<strong>Tutte le versioni di C e C++</strong>, da C90 a C23 e da C++98 a C++26.",
    appProjects:
      "<strong>I tuoi progetti:</strong> CMake, Make e Meson, o nessun file di build.",
    appDebugger:
      "<strong>Un debugger completo</strong> che disegna anche la memoria del programma, con test, copertura e un profiler.",
    appLibraries:
      "<strong>Librerie con un pulsante:</strong> raylib, SQLite, Dear ImGui e altre.",
    appFiles:
      "<strong>Gli stessi notebook</strong> del sito. Un repository GitHub privato può tenere sincronizzati entrambi.",
    appUpdates:
      "<strong>Aggiornamenti:</strong> l’app ti avvisa di una nuova versione e la installi tu.",
    online: "L’IDE completo, nel tuo browser",
    latest: "Più recente, online",
    second: "0.3.0, 29 dicembre 2026",
    secondText:
      "Tutto ciò che c’era fino a questa data, come C++, C23 e il debugger, in uno ZIP da 40 MB. Non cambia mai, quindi puoi sempre tornarci. Estraila, poi avvia un piccolo server web nella sua cartella:",
    downloadSecond: "Scarica 0.3.0",
    first: "0.2.0, 23 dicembre 2026",
    onlineText:
      "Sempre la versione più nuova, senza installazione e senza account. Funziona nelle versioni attuali di Chrome, Edge e Firefox.",
    firstText:
      "La prima versione pubblicata, in uno ZIP da 35 MB. Non cambia mai, quindi puoi sempre tornarci. Estraila, poi avvia un piccolo server web nella sua cartella:",
    firstOpen:
      "Poi apri <code>http://localhost:8000</code>. L’accesso con GitHub funziona solo sul sito ufficiale.",
    download: "Scarica 0.2.0",
    inside: "Che cosa c’è in questa versione",
    expect: "Che cosa aspettarsi",
    versions:
      "<strong>Tutte le versioni di C e C++:</strong> C90, C99, C11, C17 e C23, e da C++98 a C++26. Si cambia con un clic.",
    run: "<strong>Prima esecuzione:</strong> il compilatore si scarica una volta, circa 29 MB. Dopo, si può compilare anche offline.",
    install:
      "<strong>Installa il sito come app:</strong> aprilo in Chrome o Edge e usa il pulsante di installazione nella barra degli indirizzi. Avrà una finestra tutta sua e funzionerà offline dopo la prima compilazione.",
    copy: `<strong>Tieni la tua copia:</strong> scarica la <a href="{{releaseZip}}">versione 0.3</a> in uno ZIP da 40 MB e ospitala tu. Non cambia mai, nemmeno quando cambia il sito.`,
    files:
      "<strong>I tuoi file</strong> restano nel browser. Esporta uno ZIP o collega GitHub per tenerne una copia altrove.",
    limits:
      "<strong>Limiti del browser:</strong> i thread si alternano su un solo core del processore e l’accesso diretto all’hardware non è disponibile.",
  },

  story: {
    page: "Informazioni sul progetto",
    title: "Perché esiste Clover Notebook",
    text: "Iniziare a programmare in C e C++ dovrebbe essere facile, su qualsiasi computer, potente o no. Per questo tutto ciò che serve è in un solo posto.",
    notebook: "Perché c’è un notebook",
    notebookText:
      "Un notebook riunisce la domanda, il codice da completare e i test in un solo file. Scrivi esercizi per altri, o esercitati da solo.",
    exercise: `Questo è pronto da provare: <a href="{{root}}exercise.ccnb" download>scarica l’esercizio</a> e aprilo in Clover Notebook.`,
    exerciseImage:
      "Un notebook con un esercizio. Una funzione viene completata e, dopo Esegui tutto, le tre verifiche qui sotto dicono che è corretta.",
  },

  contact: {
    title: "Fatti sentire",
    text: "Hai una domanda o qualcosa da dirci? Scrivi al team di Clover Notebook. Preferibilmente in inglese, ma vanno bene anche altre lingue.",
    email: "Via e-mail",
    program: "Esegui questo codice per ottenere il nostro indirizzo e-mail.",
    run: "Esegui",
    copy: "Copia",
    bug: "Un bug o un’idea",
    bugText:
      "Apri una segnalazione su GitHub, dove potranno trovarla anche altri.",
    online: "Per l’IDE online",
    desktop: "Per l’app desktop",
    schoolText:
      "Dicci cosa vorresti per i tuoi studenti. Un breve modulo prepara l’e-mail per te.",
    schoolForm: "Apri il modulo",
    sponsorText:
      "Guarda come potrebbe essere il tuo spazio sul sito, poi inviaci un’e-mail.",
  },

  script: {
    // They take turns with the last word of `hero.title`.
    words: ["semplificato", "migliorato", "ripensato", "senza limiti"],
    useDark: "Usa il tema scuro",
    useLight: "Usa il tema chiaro",
    pause: "Metti in pausa le animazioni",
    play: "Avvia le animazioni",
    copy: "Copia",
    copied: "Copiato",
    seeMore: "Scopri di più",
    selected: "Selezionato, ora copialo",
    gift: {
      ai: "Pagheresti <b>l’IA</b> per <b>{days}</b>.",
      cloudflare: "Pagheresti <b>Cloudflare</b> per <b>{days}</b>.",
      domain: "Pagheresti <b>il dominio e l’email</b> per <b>{days}</b>.",
    },
    milk: {
      sip: "Bevi un sorso",
      pour: "Apri una nuova bottiglia",
      full: "Latte fresco! Al lavoro.",
      less: "Mmh. Dove eravamo? Ah sì, i puntatori.",
      empty: "Vuota. Ora è un’emergenza.",
    },
    schools: {
      missing: "Da compilare: {field}",
      wrongEmail: "Questo indirizzo email non è completo.",
      wrongNumber: "Scrivi un numero intero di studenti, a partire da 1.",
      ifNothing: "Se non si è aperta nessuna email, copia il testo e invialo a",
      long: "Il tuo testo è lungo: copialo qui e incollalo nell’email. L’indirizzo è",
      longCopied:
        "Il tuo testo è lungo, quindi è stato copiato. Incollalo nell’email. L’indirizzo è",
      sendTo: "Invialo a",
      paste: "(Incolla qui il testo copiato.)",
    },
    scenes: {
      logo: "Il logo",
      clover3d: "Quadrifoglio 3D",
      butterfly: "Farfalla",
      flower: "Fiore",
      dandelion: "Soffione",
      fern: "Felce",
      bird: "Uccello di carta",
      globe: "Hello, world",
      chip: "Processore",
      tunnel: "Tunnel di codice",
      tree: "Ricorsione",
      rain: "Pioggia di codice",
      title: "Clover Notebook",
      night: "Lucciole",
      gears: "Ingranaggi",
      terminal: "Terminale",
      sorting: "Quicksort",
      waves: "Onde",
      vines: "Piante",
      falling: "Pioggia di trifogli",
      meadow: "Colline",
      koi: "Carpe koi",
      dragonfly: "Libellula",
      ladybug: "Coccinella",
      mushrooms: "Funghi",
      bonsai: "Bonsai",
      lotus: "Loto",
      balloon: "Mongolfiera",
      coffee: "Caffè",
      donut: "Ciambella rotante",
      notebook: "Notebook",
      network: "Rete neurale",
      search: "Albero di ricerca",
      aurora: "Aurora boreale",
      cloverField: "Quadrifoglio d’oro",
      livingCode: "Codice vivo",
      blackHole: "Buco nero",
      glassClover: "Quadrifoglio di vetro",
      peacock: "Pavone",
      snowGlobe: "Palla di neve",
      laptop: "Portatile",
      lanterns: "Lanterne volanti",
      cap: "Tocco di laurea",
      skillTree: "Albero delle abilità",
    },
  },
};
