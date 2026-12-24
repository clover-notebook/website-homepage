// The spaces before : ? ! and » are ones that never break.
export default {
  locale: "fr",
  name: "Français",
  direction: "ltr",

  meta: {
    home: "Clover Notebook",
    homeDescription:
      "Clover Notebook est un IDE gratuit et open source pour le C, qui fonctionne dans votre navigateur. Écrivez du C, compilez-le avec Clang et voyez-le s’exécuter, sans rien installer.",
    homeShort:
      "Un IDE gratuit et open source pour le C, dans votre navigateur.",
    get: "Obtenir Clover Notebook",
    getDescription:
      "Utilisez Clover Notebook en ligne, installez-le depuis votre navigateur ou téléchargez une version. Une application de bureau est à venir.",
    story: "L’histoire de Clover Notebook",
    storyDescription:
      "Pourquoi un professeur de C crée Clover Notebook : tous les outils au même endroit, et des notebooks pour les exercices.",
    contact: "Contacter Clover Notebook",
    contactDescription:
      "Sponsorisez Clover Notebook, posez une question ou dites simplement bonjour.",
  },

  bar: {
    skip: "Aller au contenu",
    toTop: "Clover Notebook, haut de la page",
    toHome: "Clover Notebook, page d’accueil",
    pages: "Pages",
    introduction: "Introduction",
    features: "Fonctionnalités",
    libraries: "Bibliothèques",
    why: "Pourquoi ?",
    language: "Langue",
    start: "Coder",
  },

  foot: {
    license: "Licence MIT",
    top: "Haut de page",
  },

  hero: {
    title: "Écrivez et lancez du C/C++ dans votre navigateur",
    text: "Clover Notebook est un environnement de développement C/C++ complet dans une page web : éditeur, compilateur Clang, terminal, notebooks et plus de 20 bibliothèques. Il est gratuit et open source, sans installation ni compte.",
    download: "Télécharger",
    speed: "Vitesse des animations",
    slowest: "Animations très lentes",
    slower: "Animations lentes",
    normal: "Vitesse normale",
    next: "Animation suivante",
  },

  how: {
    title: "Du code à l’écran, sur votre propre ordinateur",
    write: "Vous écrivez du C",
    writeText:
      "Ouvrez un fichier, un projet entier ou un notebook. Clover Notebook complète les noms, affiche les signatures et vous mène aux définitions.",
    writeImage:
      "Du code C dans l’éditeur. Une liste sous le curseur complète le nom norm.",
    compile: "Tout un compilateur C en 29 Mo",
    compileText:
      "Appuyez sur Exécuter, et votre code devient un vrai programme WebAssembly, directement dans la page. Le compilateur se télécharge une seule fois, puis il est toujours prêt.",
    compileImage: "Un fichier C pendant que Clover Notebook le compile.",
    result: "Le programme tourne à côté de votre code",
    resultText:
      "Il peut afficher du texte, demander une saisie, lire vos fichiers, montrer des graphiques, des images et des dessins 2D, ou jouer du son.",
    resultImage:
      "Le résultat du programme à côté du code : un motif de trèfles à trois feuilles, avec un trèfle à quatre feuilles lumineux.",
  },

  get: {
    title: "Obtenir Clover Notebook",
    frameDesktop: "bureau",
    frameWebsite: "site web",
    desktop: `Application de bureau <span class="tag">À venir</span>`,
    desktopText:
      "Une vraie application pour votre ordinateur, écrite en Rust, pour ce qu’un navigateur ne sait pas faire. Il n’y a pas encore de date.",
    follow: "La suivre sur GitHub",
    more: "En savoir plus",
    website: `Site web <span class="tag now">Disponible</span>`,
    websiteText:
      "L’IDE complet dans les versions actuelles de Chrome, Edge et Firefox. Il est toujours à jour, sans rien installer.",
    versions: "Versions et détails",
    install:
      "<strong>Installer le site comme application :</strong> ouvrez-le dans Chrome ou Edge et utilisez le bouton d’installation de la barre d’adresse. Il a alors sa propre fenêtre et fonctionne hors ligne après la première compilation.",
    copy: `<strong>Garder votre propre copie :</strong> téléchargez la <a href="get.html#website">version 0.2</a>, un ZIP de 35 Mo, et hébergez-la vous-même. Elle ne change jamais, même quand le site évolue.`,
  },

  features: {
    title: "Ce que Clover Notebook sait faire",
    notebook: "Des notebooks, pour le C",
    notebookText:
      "Réunissez du texte, du C et des résultats dans un seul document, et exécutez-le morceau par morceau. Changez un nombre, relancez la cellule, et le graphique suit.",
    notebookCells:
      "<strong>Les cellules partagent leurs variables :</strong> vous continuez à partir de ce qui a déjà tourné.",
    notebookCharts:
      "<strong>Graphiques, images et sons</strong> apparaissent sous le code qui les a créés.",
    notebookFile:
      "<strong>Un seul fichier</strong> garde le texte, le code et les graphiques, prêt à partager.",
    notebookImage:
      "Un notebook avec du texte, une cellule de C et un graphique de six trèfles. Un nombre change, la cellule s’exécute à nouveau et les trèfles gagnent des feuilles.",
    steps: "Suivre un programme pas à pas",
    stepsText:
      "Rejouez une exécution, en avant ou en arrière, avec sa pile d’appels et la valeur de chaque variable.",
    stepsImage:
      "Le visualiseur rejoue une factorielle récursive. La ligne en cours, la pile d’appels et les variables changent à chaque étape.",
    project: "Lancer un projet de plusieurs fichiers",
    projectText:
      "Appuyez sur Exécuter dans le fichier qui contient <code>main</code>. Clover Notebook trouve les autres fichiers <code>.c</code> dont le programme a besoin et les lie. Ici, 150 lignes de C dessinent le seul trèfle porte-bonheur d’un champ.",
    projectImage:
      "Un projet C de plusieurs fichiers. Un clic sur Exécuter le compile, et un motif de trèfles apparaît à côté du code.",
  },

  more: {
    title: "Et ce n’est pas tout",
    list: "Fonctionnalités",
    historyName: "Historique",
    errorsName: "Erreurs",
    coverageName: "Couverture",
    renameName: "Renommer",
    terminalName: "Terminal",
    librariesName: "Bibliothèques",
    filesName: "Fichiers",
    themesName: "Thèmes",
    githubText:
      "Ouvrez un dépôt, modifiez-le et faites un commit sans quitter la page. Vous pouvez aussi récupérer les changements et résoudre les conflits.",
    githubImage:
      "Un dépôt GitHub s’ouvre. Après une modification, un message de commit est écrit et le fichier est envoyé sur main.",
    history: "Historique",
    historyText:
      "Chaque changement d’un fichier est listé. Un clic ramène une version précédente, et la version actuelle reste dans la liste.",
    historyImage:
      "Une couleur change dans le code. Dans le panneau Historique, un clic sur une ligne plus ancienne la rétablit.",
    errors: "Des erreurs claires",
    errorsText:
      "Les messages de Clang apparaissent sur la ligne concernée, souvent avec la correction.",
    errorsImage:
      "Un message d’erreur apparaît à côté d’une ligne où un nom est mal écrit. Le nom est corrigé et le programme s’exécute.",
    coverage: "Couverture du code",
    coverageText:
      "Voyez quelles lignes ont été exécutées, combien de fois, et lesquelles vos tests ont oubliées. Un profileur se trouve dans le même menu Exécuter.",
    coverageImage:
      "Après une exécution avec couverture, les lignes exécutées sont vertes et les autres sont rouges.",
    rename: "Renommer partout",
    renameText:
      "Appuyez sur F2 sur un nom. Vous voyez tous les endroits qui vont changer, dans tous les fichiers liés, avant le moindre changement.",
    renameImage:
      "Une fonction est renommée. Une fenêtre liste ses six utilisations dans trois fichiers avant tout changement.",
    terminal: "Un terminal qui se déplace",
    terminalText:
      "Répondez aux questions de votre programme, puis ancrez le terminal, laissez-le flotter ou envoyez-le sur un deuxième écran.",
    terminalImage:
      "Un programme demande un nom dans le terminal. Ensuite, le terminal passe à droite, puis flotte au-dessus du code.",
    libraries: "Des bibliothèques en un clic",
    librariesText:
      "Cherchez dans la liste et ajoutez un include. Chaque bibliothèque a un exemple et sa documentation.",
    librariesImage:
      "Une recherche de SQLite dans le panneau Bibliothèques. Un clic ajoute son include au fichier.",
    markdown: "Markdown comme sur GitHub",
    markdownText:
      "Prévisualisez formules, diagrammes et tableaux, et enregistrez le résultat en PDF.",
    markdownImage:
      "Un fichier Markdown avec une formule, un diagramme et un tableau, puis son texte.",
    files: "Toutes sortes de fichiers",
    filesText:
      "Un CSV s’ouvre en tableau et un JSON en arbre. Les PDF et les images s’ouvrent aussi, et tout autre fichier montre ses octets.",
    filesImage:
      "Un tableau CSV, un arbre JSON, une image et les octets d’un fichier binaire, l’un après l’autre.",
    themes: "Neuf thèmes",
    themesText:
      "Ce ne sont que des points de départ. Chaque couleur se change : donnez à Clover Notebook exactement l’apparence que vous voulez.",
    themesImage: "Le même projet dans neuf thèmes, l’un après l’autre.",
  },

  custom: {
    title: "Votre C, à votre façon",
    text: "Comme dans une application de bureau, presque tout se règle.",
    standard: "Tout le C, de C90 à C17",
    standardText:
      "Choisissez C90, C99, C11 ou C17, avec ou sans les extensions GNU. Changez quand vous voulez.",
    build: "Votre compilation",
    buildText:
      "Choisissez l’optimisation, les avertissements, les arguments du programme et sa durée maximale.",
    workspace: "Votre espace de travail",
    workspaceText:
      "Déplacez le terminal, changez chaque couleur et la taille du texte, ou ajoutez votre propre extension en JavaScript.",
  },

  private: {
    title: "Votre code reste chez vous",
    text: "Les programmes sont compilés et exécutés dans votre navigateur, et vos fichiers y sont enregistrés pendant que vous tapez. Dès que Clover Notebook a compilé un programme, il fonctionne aussi hors ligne.",
    github:
      "Votre code ne quitte votre ordinateur que si vous connectez votre propre compte GitHub, pour synchroniser vos espaces de travail dans un dépôt privé ou pour faire des commits dans vos projets.",
  },

  libraries: {
    title: "Plus de 20 bibliothèques, déjà là",
    text: `SQLite, raylib<a class="star" href="#subset" aria-label="Note sur raylib">*</a>, SDL<a class="star" href="#subset" aria-label="Note sur SDL3">*</a>, réseaux de neurones : écrivez le <code>#include</code> et appuyez sur Exécuter. Il n’y a rien à installer ni à lier, et tout tourne dans le navigateur.`,
    examples: "Exemples de bibliothèques",
    part: "Une partie de ses fonctions 2D",
    sqlite: "Une base de données",
    sqliteImage:
      "Le terminal liste trois plantes, de celle qui a le moins de feuilles à celle qui en a le plus.",
    raylib: "Jeux et dessin en 2D",
    raylibImage:
      "Une courbe à quatre feuilles en vert et bleu, dessinée avec des cercles.",
    sdl: "Graphismes 2D",
    sdlImage: "Vingt barres vertes dont les hauteurs forment une vague.",
    kann: "Réseaux de neurones",
    kannImage: "Un graphique des réponses du réseau. Elles forment un cœur.",
    miniaudio: "Sons et effets",
    miniaudioImage: "Un lecteur avec le son « Four notes with an echo ».",
    stb: "Images",
    stbImage:
      "Un motif de trèfles. Sa moitié droite est une estampe en quatre nuances de gris.",
    games: "Jeux et interfaces",
    gamesText:
      "microui pour les fenêtres et les boutons, raymath pour les vecteurs et les matrices",
    signals: "Signaux et musique",
    signalsText:
      "KISS FFT pour les fréquences, TinySoundFont pour les instruments et le MIDI",
    data: "Données et tests",
    dataText:
      "cJSON, stb_ds pour les tableaux et les tables de hachage, Unity pour les tests unitaires",
    own: "Créées pour Clover Notebook",
    ownText:
      "De petits en-têtes qui montrent des graphiques, des images et des sons, ou calculent des statistiques",
    note: `<span class="star">*</span> raylib et SDL3 sont des sous-ensembles : une partie de leurs fonctions 2D est disponible dans le navigateur. <a href="https://github.com/clover-notebook/web-ide-libraries/blob/main/docs/README.md">Lire la documentation de chaque bibliothèque</a>`,
  },

  sponsor: {
    frame: "sponsor n° 1",
    custom:
      "Votre espace peut être créé pour votre marque : de l’art ASCII qui montre qui vous êtes et ce que vous faites.",
    title: "Votre nom pourrait pousser ici",
    text: "Clover Notebook est gratuit pour tout le monde. Les sponsors aident à payer le site et tout ce qui le fait grandir, et obtiennent une place ici même.",
    first: `Personne n’a encore sponsorisé le projet, c’est à vous de <em class="shine">briller</em>.`,
    try: "Voyez ce que donne votre nom",
    name: "Votre nom",
    button: "Devenir le premier sponsor",
  },

  about: {
    hello: "Salut, moi c’est Simon, et j’enseigne la programmation en C.",
    reason:
      "Quand on enseigne le C tous les jours, c’est un peu la galère de trouver une configuration qui marche pour tout le monde, sur tous les ordinateurs, puissants ou non. C’est ce qui m’a poussé à créer Clover Notebook.",
    ai: "Je préfère prévenir : j’ai utilisé des outils d’IA (Claude et ChatGPT) pour construire tout ce projet. Un projet de cette taille, c’est vraiment de la folie pour un développeur seul. Mais j’espère que ça ne vous empêchera pas de l’utiliser.",
    use: "Il peut être vraiment utile pour apprendre, pour vos propres projets, pour des défis, pour tout. Il ne sert pas qu’à apprendre : vous pouvez l’utiliser comme n’importe quel IDE. C’est ce que je fais aussi, pour mes propres projets en C.",
    free: "Il est entièrement gratuit et open source, sous licence MIT, alors faites-en ce que vous voulez. Et si vous voulez aider, vous êtes les bienvenus !",
    more: "Pourquoi je l’ai créé, plus en détail",
    ide: "L’IDE en ligne",
    libraries: "Les bibliothèques C et leur documentation",
    page: "Cette page et ses animations ASCII",
    issues: "Tickets",
    issuesText: "Signaler un bug ou proposer une idée",
    credits: `Il est construit avec Clang et LLVM, WASI libc, CodeMirror, React et Lucide, entre autres. Leurs licences se trouvent dans les <a href="https://ide.clover-notebook.net/third-party/notices.txt">mentions des logiciels tiers</a>.`,
  },

  editions: {
    list: "Éditions",
    desktop: "<strong>Bureau</strong> À venir",
    website: "<strong>Site web</strong> Disponible",
    version: "Version",
    app: "Une vraie application",
    appText:
      "Clover Notebook pour le bureau sera une application à part, écrite en Rust. Elle servira à ce qu’un navigateur ne sait pas faire, comme les threads et l’accès direct à votre ordinateur.",
    none: "Aucune pour l’instant",
    noDate:
      "Il n’y a pas encore de date. Dès qu’une première version existera, vous la choisirez ici.",
    until: "En attendant",
    untilText:
      "Vous pouvez installer le site comme application. Dans Chrome ou Edge, ouvrez Clover Notebook et utilisez le bouton d’installation de la barre d’adresse. Il a alors sa propre fenêtre et son icône.",
    online: "L’IDE complet, dans votre navigateur",
    latest: "Dernière, en ligne",
    first: "0.2.0, 23 décembre 2026",
    onlineText:
      "Toujours la version la plus récente, sans installation ni compte. Elle fonctionne dans les versions actuelles de Chrome, Edge et Firefox.",
    firstText:
      "La première version publiée, un ZIP de 35 Mo. Elle ne change jamais, vous pouvez donc y revenir. Décompressez-la, puis lancez un petit serveur web dans son dossier :",
    firstOpen:
      "Ouvrez ensuite <code>http://localhost:8000</code>. La connexion avec GitHub ne fonctionne que sur le site officiel.",
    download: "Télécharger 0.2.0",
    inside: "Contenu de cette version",
    expect: "À quoi s’attendre",
    run: "<strong>Première exécution :</strong> le compilateur se télécharge une fois, environ 29 Mo. Ensuite, la compilation marche aussi hors ligne.",
    install:
      "<strong>En application :</strong> dans Chrome ou Edge, le bouton d’installation de la barre d’adresse lui donne sa propre fenêtre.",
    files:
      "<strong>Vos fichiers</strong> restent dans votre navigateur. Exportez un ZIP ou connectez GitHub pour en garder une copie ailleurs.",
    limits:
      "<strong>Limites du navigateur :</strong> les threads, les signaux et l’accès direct au matériel ne sont pas disponibles.",
  },

  story: {
    title: "Pourquoi j’ai créé Clover Notebook",
    text: "J’enseigne la programmation en C, et j’utilise beaucoup de logiciels pour ça tous les jours. Un jour, je me suis dit : ce serait génial de tout avoir au même endroit, sur n’importe quel ordinateur.",
    notebook: "Pourquoi il y a un notebook",
    notebookText:
      "Un notebook peut contenir la question, le code à compléter et la vérification, le tout dans un seul fichier. C’est pour ça que je l’ai créé : vous pouvez écrire des exercices pour les autres, ou apprendre par vous-même.",
    exercise: `Celui-ci est prêt à essayer : <a href="{{root}}exercise.ccnb" download>téléchargez l’exercice</a> et ouvrez-le dans Clover Notebook.`,
    exerciseImage:
      "Un notebook avec un exercice. Une fonction est complétée, et après Tout exécuter, les trois vérifications en dessous indiquent que c’est correct.",
    learning: "Apprendre en vaut toujours la peine",
    learningText:
      "De nos jours, on n’a plus vraiment besoin d’écrire de gros projets à la main. Je trouve toujours très intéressant d’apprendre à programmer, et un petit notebook est un bon endroit pour commencer.",
    developer: "Un seul développeur, avec l’IA",
    developerText:
      "Pour l’instant, il n’y a que moi. Claude et ChatGPT sont les outils qui permettent à une seule personne de créer tout un IDE, et j’utilise le résultat pour mes propres défis en C.",
    next: "La suite",
    nextText:
      "Une application de bureau, écrite en Rust, rejoindra le site web. Elle servira à ce qu’un navigateur ne sait pas faire.",
    desktop: "À propos de l’application de bureau",
  },

  contact: {
    title: "Dites bonjour",
    text: "Vous aimeriez sponsoriser Clover Notebook, ou vous avez une question ? Écrivez-moi, en français ou en anglais.",
    program: "Exécutez ce code pour obtenir mon adresse e-mail.",
    issues: `Pour un bug ou une idée, <a href="https://github.com/clover-notebook/website-ide/issues">ouvrez une issue sur GitHub</a>, où d’autres pourront aussi la trouver.`,
    run: "Exécuter",
    copy: "Copier",
  },

  script: {
    useDark: "Utiliser le thème sombre",
    useLight: "Utiliser le thème clair",
    pause: "Arrêter les animations",
    play: "Lancer les animations",
    copied: "Copié",
    selected: "Sélectionné, il reste à copier",
    scenes: {
      logo: "Le logo",
      clover3d: "Trèfle en 3D",
      butterfly: "Papillon",
      flower: "Fleur",
      dandelion: "Pissenlit",
      fern: "Fougère",
      bird: "Oiseau en papier",
      globe: "Hello, world",
      chip: "Processeur",
      tunnel: "Tunnel de code",
      tree: "Récursivité",
      rain: "Pluie de code",
      title: "Clover Notebook",
      night: "Lucioles",
      gears: "Engrenages",
      terminal: "Terminal",
      sorting: "Tri rapide",
      waves: "Vagues",
      vines: "Plantes",
      falling: "Pluie de trèfles",
      meadow: "Collines",
    },
  },
};
