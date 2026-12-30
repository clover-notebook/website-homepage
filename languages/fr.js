// The spaces before : ? ! and » are ones that never break.
export default {
  locale: "fr",
  name: "Français",
  direction: "ltr",

  meta: {
    home: "Clover Notebook · IDE C/C++ gratuit, en ligne et sur ordinateur",
    homeDescription:
      "Clover Notebook est un IDE gratuit et open source pour le C et le C++. Utilisez-le dans votre navigateur sans rien installer, ou comme application pour Windows, macOS et Linux. Il prend en charge toutes les versions, du C90 au C23 et du C++98 au C++26.",
    homeShort:
      "Un IDE gratuit et open source pour le C et le C++, dans votre navigateur ou en application.",
    desktop: "Clover Notebook pour Windows, macOS et Linux",
    desktopDescription:
      "Téléchargez l’application Clover Notebook, un IDE gratuit et open source pour le C et le C++ sous Windows, macOS et Linux. Le compilateur, un débogueur et les notebooks sont inclus.",
    web: "Clover Notebook en ligne · IDE C/C++ dans le navigateur",
    webDescription:
      "Écrivez, compilez et exécutez du C et du C++ dans votre navigateur, avec des notebooks, un débogueur et plus de 20 bibliothèques. C’est gratuit, sans rien installer et sans compte.",
    story: "À propos du projet · Clover Notebook",
    storyDescription:
      "Pourquoi Clover Notebook existe : tout pour le C et le C++ au même endroit, sur n’importe quel ordinateur, avec des notebooks pour les exercices.",
    contact: "Contact · Clover Notebook",
    contactDescription:
      "Comment joindre l’équipe de Clover Notebook : poser une question, signaler un bug, ou nous écrire en tant qu’école ou sponsor.",
    support: "Soutenir Clover Notebook",
    supportDescription:
      "Ce que coûte Clover Notebook, et comment un don, un sponsor ou une étoile aide à le garder gratuit.",
    academy: "Clover Academy · Apprendre le C avec Clover Notebook",
    academyDescription:
      "Bientôt, la Clover Academy : un cours de C gratuit avec des explications, des exercices et une vidéo dans chaque chapitre, et des certifications sur plusieurs niveaux.",
    docs: "Documentation des bibliothèques · Clover Notebook",
    docsDescription:
      "Chaque fonction des bibliothèques C et C++ créées pour Clover Notebook, expliquée avec des exemples complets à exécuter dans votre navigateur.",
  },

  bar: {
    skip: "Aller au contenu",
    toTop: "Clover Notebook, haut de la page",
    toHome: "Clover Notebook, page d’accueil",
    pages: "Pages",
    menu: "Menu",
    about: "À propos",
    desktop: "Bureau",
    web: "IDE web",
    docs: "Documentation",
    project: "Le projet",
    support: "Soutenir",
    language: "Langue",
    start: "Coder",
  },

  foot: {
    contact: "Contact",
    license: "Licence MIT",
    top: "Haut de page",
  },

  hero: {
    title: 'Le C/C++, <span class="word">réinventé</span>',
    text: "Clover Notebook est un IDE C/C++ gratuit et open source, pour votre navigateur et votre ordinateur. Il réunit un éditeur, le compilateur Clang, un terminal, des notebooks et plus de 20 bibliothèques. Utilisez-le en ligne sans rien installer, ou téléchargez l’application pour Windows, macOS et Linux.",
    download: "Télécharger",
    speed: "Vitesse des animations",
    slowest: "Animations très lentes",
    slower: "Animations lentes",
    normal: "Vitesse normale",
    next: "Animation suivante",
  },

  how: {
    title: "Tout est déjà prêt",
    tools: "Les outils sont inclus",
    toolsText:
      "Le compilateur, un débogueur, un terminal et les notebooks sont là dès le départ, et plus de 20 bibliothèques sont à un clic.",
    yours: "Votre code reste à vous",
    yoursText:
      "Les programmes sont compilés et exécutés sur votre propre ordinateur, même hors ligne. Votre code ne le quitte que si vous choisissez de le synchroniser ou de l’envoyer.",
    where: "Dans le navigateur ou en application",
    whereText:
      "Les deux ouvrent les mêmes notebooks et les mêmes projets. Un dépôt GitHub privé peut les synchroniser.",
    image:
      "Le résultat du programme à côté du code : un motif de trèfles à trois feuilles, avec un trèfle à quatre feuilles lumineux.",
  },

  get: {
    title: "Obtenir Clover Notebook",
    frameDesktop: "bureau",
    frameWebsite: "site web",
    desktop: 'Application de bureau <span class="tag now">Disponible</span>',
    desktopText:
      "Pour Windows, macOS et Linux, écrite en Rust. Le compilateur, le débogueur et les notebooks sont prêts dès l’installation.",
    stars: "Étoiles :",
    more: "En savoir plus",
    website: `IDE web <span class="tag now">Disponible</span>`,
    websiteText:
      "L’IDE complet, dans les versions récentes de Chrome, Edge et Firefox. Toujours à jour, sans rien installer.",
    versions: "Versions et détails",
  },

  editors: {
    title: "Retrouvez les notebooks C/C++ dans votre IDE préféré !",
    text: "Envie de rester dans votre IDE ? Installez notre extension pour y exécuter aussi vos notebooks.",
    for: "Clover Notebook pour {{editor.name}}",
    others: "Pour les autres éditeurs",
    release: `Voyez <a href="{{extensionsRelease}}">ce qui a été testé</a>, et <a href="https://github.com/clover-notebook/website-ide/issues">dites-nous ce qui ne va pas</a>.`,
    install: "Comment l’installer",
    vscode:
      "Fonctionne comme n’importe quel notebook de VS Code. Utilisez votre GCC ou votre Clang, ou le compilateur intégré si vous n’en avez pas.",
    vscodeImage:
      "Un notebook C dans VS Code, avec deux cellules de code et le graphique d’une onde en dessous.",
    clion:
      "Exécute vos cellules avec les chaînes d’outils configurées dans CLion, et affiche les suggestions et les erreurs pendant que vous tapez.",
    clionImage:
      "Un notebook C dans CLion, avec deux cellules de code et le graphique d’une onde en dessous.",
    codeblocks:
      "Ouvre les notebooks dans un onglet, avec le compilateur et les boutons que vous connaissez. Pour Windows et Linux.",
    codeblocksImage:
      "Un notebook C dans Code::Blocks, avec des cellules de code et un graphique de quatre courbes en dessous.",
    typing: "De l’aide pendant la saisie",
    typingText:
      "Suggestions, paramètres et erreurs, directement dans la cellule.",
    files: "Les fichiers de votre projet",
    filesText:
      "Les cellules incluent ses en-têtes et lisent ses fichiers de données.",
    charts: "Graphiques, images et son",
    chartsText: "Tout ce que montre votre programme apparaît sous sa cellule.",
    stays: "Les variables restent",
    staysText: "Chaque cellule reprend là où la précédente s’est arrêtée.",
    vscodeNeeds: "Pour VS Code sur votre ordinateur, pas dans le navigateur.",
    clionNeeds: "Pour CLion 2026.3 et versions ultérieures.",
    codeblocksNeeds: "Pour Code::Blocks 25.03 sous Windows et Linux.",
    vscodeInstall: `Dans VS Code, ouvrez <b lang="en" dir="ltr">Extensions</b>, cliquez sur <b lang="en" dir="ltr">…</b>, choisissez <b lang="en" dir="ltr">Install from VSIX…</b> puis sélectionnez le fichier.`,
    clionInstall: `Dans CLion, ouvrez <b lang="en" dir="ltr">Settings</b>, puis <b lang="en" dir="ltr">Plugins</b>. Cliquez sur la roue dentée, choisissez <b lang="en" dir="ltr">Install Plugin from Disk…</b> et sélectionnez le fichier ZIP, sans le décompresser.`,
    codeblocksInstall: `Dans Code::Blocks, ouvrez <b lang="en" dir="ltr">Plugins</b>, puis <b lang="en" dir="ltr">Manage plugins…</b>. Choisissez <b lang="en" dir="ltr">Install new</b> et sélectionnez le fichier. Sous Linux, ou sans droits d’administrateur, décochez d’abord <b lang="en" dir="ltr">Install system-wide</b>.`,
  },

  news: {
    title: "Nouveautés",
    all: "Toutes les nouveautés",
    older: "Afficher les précédentes",
    english: "Les nouveautés sont rédigées en anglais.",
    failed: `Impossible de charger les nouveautés pour le moment. Vous les trouverez aussi dans <a href="{{ide}}">l’IDE en ligne</a>, sur sa page d’accueil.`,
  },

  features: {
    title: "Ce que Clover Notebook sait faire",
    notebook: "Des notebooks pour le C et le C++",
    notebookText:
      "Regroupez vos notes, votre code et les résultats dans un seul document. Exécutez le code cellule par cellule. Modifiez une valeur et relancez la cellule pour mettre le graphique à jour.",
    notebookCells:
      "<strong>Les cellules partagent leurs variables :</strong> chacune reprend là où les précédentes se sont arrêtées.",
    notebookCharts:
      "<strong>Les graphiques, les images et les sons</strong> apparaissent sous le code qui les a créés.",
    notebookFile:
      "<strong>Un seul fichier</strong> contient le texte, le code et les graphiques, prêt à être partagé.",
    notebookImage:
      "Un notebook avec du texte, une cellule de C et un graphique de six trèfles. Un nombre change, la cellule s’exécute à nouveau et les trèfles gagnent des feuilles.",
    steps: "Suivre un programme pas à pas",
    stepsText:
      "Parcourez l’exécution du programme dans les deux sens pour examiner la pile d’appels et la valeur de chaque variable.",
    stepsImage:
      "Le visualiseur rejoue une factorielle récursive. La ligne en cours, la pile d’appels et les variables changent à chaque étape.",
    project: "Exécuter un projet de plusieurs fichiers",
    projectText:
      "Ouvrez le fichier qui contient <code>main</code> et cliquez sur Exécuter. Clover Notebook trouve les autres fichiers <code>.c</code> nécessaires et assure l’édition de liens. Ici, 150 lignes de C dessinent un champ de trèfles où un seul a quatre feuilles.",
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
      "Ouvrez un dépôt, modifiez-le et faites un commit sans quitter Clover Notebook. Vous pouvez aussi récupérer les modifications et résoudre les conflits.",
    githubImage:
      "Un dépôt GitHub s’ouvre. Après une modification, un message de commit est écrit et le fichier est envoyé sur main.",
    history: "Historique",
    historyText:
      "Chaque modification d’un fichier est gardée dans une liste. Un clic suffit pour revenir à une version précédente, sans perdre la version actuelle.",
    historyImage:
      "Une couleur change dans le code. Dans le panneau Historique, un clic sur une ligne plus ancienne la rétablit.",
    errors: "Des messages d’erreur clairs",
    errorsText:
      "Clang affiche ses messages à côté de la ligne concernée, souvent avec une suggestion de correction.",
    errorsImage:
      "Un message d’erreur apparaît à côté d’une ligne où un nom est mal écrit. Le nom est corrigé et le programme s’exécute.",
    coverage: "Couverture du code",
    coverageText:
      "Voyez quelles lignes ont été exécutées, combien de fois, et lesquelles vos tests ont oubliées. Le menu Exécuter propose aussi un profileur.",
    coverageImage:
      "Après une exécution avec couverture, les lignes exécutées sont vertes et les autres sont rouges.",
    rename: "Renommer dans plusieurs fichiers",
    renameText:
      "Placez le curseur sur un symbole et appuyez sur F2. Vérifiez les modifications dans tous les fichiers concernés avant de confirmer.",
    renameImage:
      "Une fonction est renommée. Une fenêtre liste ses six utilisations dans trois fichiers avant tout changement.",
    terminal: "Un terminal où vous voulez",
    terminalText:
      "Répondez sur place aux questions de votre programme, et envoyez le terminal sur un deuxième écran quand il vous faut de la place.",
    terminalImage:
      "Un programme demande un nom dans le terminal. Ensuite, le terminal passe à droite, puis flotte au-dessus du code.",
    libraries: "Des bibliothèques en un clic",
    librariesText:
      "Trouvez une bibliothèque et ajoutez-la d’un clic. Chacune est fournie avec un exemple.",
    librariesImage:
      "Une recherche de SQLite dans le panneau Bibliothèques. Un clic ajoute son include au fichier.",
    markdown: "Markdown comme sur GitHub",
    markdownText:
      "Affichez un aperçu avec les formules, les diagrammes et les tableaux, et enregistrez-le en PDF.",
    markdownImage:
      "Un fichier Markdown avec une formule, un diagramme et un tableau, puis son texte.",
    files: "Toutes sortes de fichiers",
    filesText:
      "Un CSV s’affiche en tableau et un JSON en arbre. Les PDF et les images s’ouvrent aussi, et pour tout autre fichier, vous voyez ses octets.",
    filesImage:
      "Un tableau CSV, un arbre JSON, une image et les octets d’un fichier binaire, l’un après l’autre.",
    themes: "De nombreux thèmes",
    themesText:
      "Ce ne sont que des points de départ : vous pouvez changer chaque couleur et donner à Clover Notebook exactement l’apparence que vous voulez.",
    themesImage: "Le même projet dans neuf thèmes, l’un après l’autre.",
  },

  custom: {
    title: "Le C et le C++ à votre façon",
    text: "Comme dans une application de bureau, presque tout est personnalisable.",
    standard: "Choisissez la norme du langage",
    standardText:
      "Choisissez du C90 au C23, ou du C++98 au C++26, avec ou sans les extensions GNU. Changez quand vous voulez.",
    build: "Votre compilation",
    buildText:
      "Choisissez l’optimisation, les avertissements, les arguments du programme et sa durée d’exécution maximale.",
    workspace: "Votre espace de travail",
    workspaceText:
      "Déplacez le terminal, changez chaque couleur et la taille du texte.",
  },

  private: {
    title: "Votre code reste chez vous",
    text: "Vos programmes sont compilés et exécutés dans votre navigateur, et vos fichiers y sont enregistrés au fur et à mesure. Après une première compilation, Clover Notebook fonctionne aussi hors ligne.",
    github:
      "Votre code ne quitte votre ordinateur que si vous connectez votre propre compte GitHub, pour synchroniser vos espaces de travail dans un dépôt privé ou pour faire des commits dans vos projets.",
  },

  libraries: {
    title: "Plus de 20 bibliothèques incluses",
    text: `SQLite, raylib<a class="star" href="#subset" aria-label="Note sur raylib">*</a>, SDL3<a class="star" href="#subset" aria-label="Note sur SDL3">*</a>, réseaux de neurones : écrivez le <code>#include</code> et cliquez sur Exécuter. Rien à installer, rien à lier : tout tourne dans le navigateur.`,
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
    note: `<span class="star">*</span> Dans le navigateur, Clover Notebook prend en charge une partie des fonctions 2D de raylib et de SDL3. <a href="docs/">Lire la documentation de chaque bibliothèque</a>`,
  },

  academy: {
    title: `Clover Academy <span class="tag">À venir</span>`,
    text: "Un espace pour apprendre le C avec Clover Notebook, y compris directement dans l’IDE si vous le souhaitez. Le C++ viendra plus tard. Il est encore en préparation, et il n’y a pas encore de date.",
    planned: "Ce qui est prévu",
    course:
      "<strong>Le cours principal :</strong> il sera gratuit, avec des explications, des exercices et une vidéo dans chaque chapitre.",
    path: "<strong>Votre propre parcours :</strong> les chapitres seront reliés comme l’arbre de compétences d’un jeu vidéo. Terminez-en un pour ouvrir ceux qui s’appuient sur lui.",
    certification:
      "<strong>Certifications :</strong> vous pourrez aussi obtenir des certifications, sur plusieurs niveaux. Il faudra payer pour débloquer chacune d’elles.",
  },
  tree: {
    title: "L’arbre de compétences que nous préparons",
    text: "Voici un aperçu des chapitres principaux. Chacun ouvre ceux qui s’appuient sur lui. Ils peuvent encore changer avant l’ouverture de l’académie.",
    notice: "À venir : pas encore disponible",
    beginner: "Débutant",
    intermediate: "Intermédiaire",
    expert: "Expert",
    certificate: "Certification facultative et payante",
    chapters: {
      firstPrograms: "Premiers programmes",
      decisions: "Conditions et boucles",
      functions: "Fonctions",
      arrays: "Tableaux",
      text: "Texte",
      pointers: "Pointeurs",
      bits: "Bits et nombres",
      structures: "Structures",
      options: "Programmes avec options",
      memory: "Mémoire dynamique",
      dataStructures: "Structures de données",
      files: "Fichiers",
      projects: "Grands projets",
      modernC: "C moderne",
      fastC: "C rapide",
      finalProject: "Projet final",
    },
  },

  // The contact form for schools, on the page of the academy.
  schools: {
    link: "Pour les écoles : nous contacter",
    title: "Pour les écoles",
    text: "Clover Academy n’est pas encore ouverte, mais les écoles peuvent déjà écrire à l’équipe de Clover Notebook. Dites-nous ce que vous aimeriez pour vos élèves, et nous vous répondrons par e-mail.",
    school: "Votre école",
    name: "Nom de l’école",
    nameHint:
      "Choisissez-la si elle apparaît. Sinon, écrivez simplement son nom.",
    country: "Pays",
    choose: "Choisir",
    town: "Ville",
    web: "Site web",
    optional: "facultatif",
    you: "Vous",
    person: "Nom",
    role: "Fonction",
    teacher: "Enseignement",
    department: "Responsable de département",
    head: "Direction de l’école",
    office: "Administration ou achats",
    student: "Élève, étudiant ou parent",
    other: "Autre",
    email: "E-mail",
    emailHint:
      "Utilisez une adresse de l’école si vous en avez une. Elle montre que c’est bien vous.",
    wish: "Votre demande",
    students: "Nombre d’élèves",
    when: "Commencer quand ?",
    whenHint: "Par exemple : septembre 2027",
    message: "Message",
    messageHint:
      "De préférence en anglais, mais les autres langues conviennent aussi.",
    privacy:
      "Rien ne quitte cette page tant que vous n’envoyez pas l’e-mail vous-même. Ce que vous écrivez sert uniquement à vous répondre.",
    prepare: "Préparer l’e-mail",
    ready: "Votre e-mail est prêt",
    send: "Envoyez-le depuis l’adresse que vous avez indiquée, pour que la réponse vous parvienne.",
    open: "L’ouvrir dans ma messagerie",
    copy: "Copier le texte",
  },

  docs: {
    title: "Documentation des bibliothèques",
    text: "Chaque fonction, expliquée avec des programmes complets. Cliquez sur <strong>Essayer</strong> pour en ouvrir un dans l’IDE en ligne, puis exécutez-le et modifiez-le.",
    search: "Chercher une fonction",
    none: "Aucune fonction ne porte ce nom.",
    own: "Créées pour Clover Notebook",
    ownText:
      "De petites bibliothèques C open source. Elles sont incluses dans l’IDE et fonctionnent de la même façon dans tout autre programme C ou C++.",
    browser: "raylib et SDL3 dans le navigateur",
    browserText:
      "L’IDE a ses propres petites versions de ces deux bibliothèques. Voici les fonctions disponibles aujourd’hui.",
    others: "Les autres bibliothèques de l’IDE",
    othersText:
      "Elles sont documentées par leurs auteurs. Chaque lien ouvre les pages officielles.",
    standard: "C standard",
    list: "Bibliothèques",
    english: "La référence est rédigée en anglais.",
    source: "Modifier cette page sur GitHub",
    try: "Essayer",
    tryTitle: "Ouvrir ce programme dans Clover Notebook",
    read: "Lire la documentation",
  },

  support: {
    page: "Soutenir le projet",
    title: "Gratuit pour vous, mais pas à créer",
    text: "Clover Notebook est gratuit et open source. Le faire vivre demande quand même de l’argent, et beaucoup de temps. Voici où tout cela passe, et comment vous pouvez aider.",
    help: "Voir comment aider",
    costs: "Ce que ça coûte par an",
    costsText:
      "Il faut environ {{price.total}} par an pour que Clover Notebook continue de pousser. Touchez une couche ou le trèfle pour voir ce que c’est.",
    total: "pour un an",
    extra: "plus {{price.milk}} pour mon addiction au lait",
    milk: "Le lait",
    milkText:
      "Certains développeurs carburent au café. Moi, je suis accro au lait, et il coûte plus que toute l’IA. C’est mon petit extra, donc il n’est pas dans le total.",
    scale:
      "Chaque couche est à l’échelle. Tous les montants sont pour un an, et approximatifs. Les frais d’Apple sont prévus, donc pas dans le total.",
    domain: "Domaine et e-mail",
    domainText:
      "clover-notebook.net doit être renouvelé chaque année. C’est là qu’on trouve le site et l’IDE en ligne, et là qu’arrivent vos e-mails.",
    apple: "Le programme développeur d’Apple",
    applePrice: "≈ {{price.apple}}, prévu",
    appleText:
      "Apple l’exige pour qu’une application s’ouvre sur un Mac sans avertissement. Nous n’y sommes pas encore inscrits, et votre soutien nous aiderait à y arriver.",
    ai: "L’IA (Claude, ChatGPT, Gemini)",
    aiText:
      "Ils écrivent et testent le code avec moi, pour qu’une seule personne puisse créer un IDE entier. Ensemble, les abonnements peuvent aller jusqu’à {{price.ai}}.",
    time: "Le temps",
    timePrice: "inestimable",
    timeText:
      "Il n’est pas dans le pot. C’est lui qui fait pousser le trèfle : écrire, tester, corriger, puis recommencer.",
    ways: "Trois façons d’aider",
    donateFrame: "don",
    donate: "Faire un don",
    soon: "Bientôt",
    donateText:
      "Une petite somme, une fois ou chaque mois. Nous préparons GitHub Sponsors pour cela, et le bouton sera juste ici.",
    sponsorFrame: "sponsor",
    sponsor: "Devenir sponsor",
    sponsorText:
      "Pour les entreprises, les écoles et tous ceux qui veulent être vus. Votre nom obtient une place sur cette page, dessiné en ASCII.",
    sponsorButton: "Voir votre nom",
    freeFrame: "gratuit",
    free: "Aider gratuitement",
    freeText:
      "Donnez-nous une étoile sur GitHub, signalez un bug ou parlez-en autour de vous. Ça ne coûte rien et ça aide beaucoup.",
    cloudflare: "Cloudflare",
    cloudflareText:
      "Il fait tourner le petit serveur de la connexion, et celui des comptes.",
    gift: "Que paierait un don ?",
    more: "Avec votre soutien, Clover Notebook peut s’améliorer, encore et encore, et payer plus de services gratuits pour tout le monde. Le rêve : être au niveau des plus grandes entreprises, pour que chacun puisse en profiter.",
    optional: "C’est totalement facultatif.",
    optionalText:
      "Personne n’est obligé de donner. Faites-le si vous avez envie de soutenir un projet open source. Et surtout, ne donnez jamais si vous n’en avez pas les moyens, ou si cela vous mettait en difficulté.",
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
    ai: "Je le construis avec des outils d’IA, Claude et ChatGPT. Ils permettent à une seule personne de créer tout un IDE.",
    free: "Il est entièrement gratuit et open source, sous licence MIT, alors faites-en ce que vous voulez. Et si vous voulez aider, vous êtes les bienvenus !",
    ide: "L’IDE en ligne",
    app: "L’application de bureau",
    libraries: "Les bibliothèques C et leur documentation",
    page: "Cette page et ses animations ASCII",
    issues: "Tickets",
    issuesText: "Signaler un bug ou proposer une idée",
    credits: `Il est construit avec Clang et LLVM, WASI libc, CodeMirror, React et Lucide, entre autres. Leurs licences se trouvent dans les <a href="https://ide.clover-notebook.net/third-party/notices.txt">mentions des logiciels tiers</a>.`,
  },

  editions: {
    list: "Éditions",
    version: "Version",
    app: "Une vraie application",
    appText:
      "Le compilateur, le débogueur et les notebooks sont prêts dès l’installation, et les bibliothèques s’ajoutent d’un seul bouton. Vos programmes s’exécutent directement sur votre ordinateur, avec tous les cœurs du processeur. Elle est gratuite, open source et écrite en Rust.",
    appVersion: "0.1.0, 29 décembre 2026",
    appImage:
      "L’application de bureau avec un projet C++. Le programme s’est exécuté dans le terminal, sous le code.",
    windowsNeeds: "Windows 10 ou 11, 64 bits",
    macNeeds: "macOS 12 ou plus récent, Apple et Intel",
    linuxNeeds:
      "64 bits : .deb pour Ubuntu et Debian, .rpm pour Fedora et openSUSE, .tar.xz pour les autres",
    firstStart: "Le premier lancement",
    startWindows:
      "<strong>Windows</strong> affiche un avertissement, car l’application n’est pas encore signée. Choisissez <b>Informations complémentaires</b>, puis <b>Exécuter quand même</b>. Si Smart App Control est activé, il bloque l’installation.",
    startMac:
      "<strong>macOS</strong> affiche aussi un avertissement. Choisissez <b>Réglages Système &gt; Confidentialité et sécurité &gt; Ouvrir quand même</b>.",
    startLinux:
      "<strong>Linux :</strong> les paquets .deb et .rpm installent aussi le compilateur et le débogueur de votre système.",
    problem:
      '<strong>Quelque chose ne marche pas ?</strong> <a href="https://github.com/clover-notebook/desktop-ide/issues">Dites-le-nous sur GitHub</a>.',
    inApp: "Dans l’application",
    memory: "Les pointeurs, enfin visibles",
    memoryText:
      "Enregistrez une exécution et regardez la mémoire de votre programme se dessiner, étape par étape. Revenez en arrière si quelque chose vous a échappé.",
    memoryImage:
      "Un programme C est rejoué étape par étape dans l’application de bureau. À côté du code, une liste chaînée de bateaux apparaît en mémoire, reliée par des flèches, puis est libérée.",
    cells: "Des notebooks dans votre projet",
    cellsText:
      "Les cellules peuvent utiliser le code et les bibliothèques de votre projet. Changez une valeur, relancez la cellule et voyez ce qui se passe.",
    cellsImage:
      "Un notebook C++ dans l’application de bureau dessine une fractale. Un nombre est modifié, la cellule est relancée et la fractale prend une autre forme.",
    appCode:
      "<strong>Toutes les versions du C et du C++</strong>, du C90 au C23 et du C++98 au C++26.",
    appProjects:
      "<strong>Vos projets :</strong> CMake, Make et Meson, ou aucun fichier de compilation.",
    appDebugger:
      "<strong>Un débogueur complet</strong> qui dessine aussi la mémoire de votre programme, avec tests, couverture et profileur.",
    appLibraries:
      "<strong>Des bibliothèques en un bouton :</strong> raylib, SQLite, Dear ImGui et d’autres.",
    appFiles:
      "<strong>Les mêmes notebooks</strong> que sur le site. Un dépôt GitHub privé peut synchroniser les deux.",
    appUpdates:
      "<strong>Mises à jour :</strong> l’application vous signale une nouvelle version, et vous l’installez vous-même.",
    online: "L’IDE complet, dans votre navigateur",
    latest: "La plus récente, en ligne",
    second: "0.3.0, 29 décembre 2026",
    secondText:
      "Tout ce qui existait à cette date, comme le C++, le C23 et le débogueur, dans un ZIP de 40 Mo. Elle ne change jamais, vous pouvez donc y revenir. Décompressez-la, puis lancez un petit serveur web dans son dossier :",
    downloadSecond: "Télécharger 0.3.0",
    first: "0.2.0, 23 décembre 2026",
    onlineText:
      "Toujours la version la plus récente, sans installation ni compte. Elle fonctionne dans les versions récentes de Chrome, Edge et Firefox.",
    firstText:
      "La première version publiée, un ZIP de 35 Mo. Elle ne change jamais, vous pouvez donc y revenir. Décompressez-la, puis lancez un petit serveur web dans son dossier :",
    firstOpen:
      "Ouvrez ensuite <code>http://localhost:8000</code>. La connexion avec GitHub ne fonctionne que sur le site officiel.",
    download: "Télécharger 0.2.0",
    inside: "Contenu de cette version",
    expect: "À quoi s’attendre",
    versions:
      "<strong>Toutes les versions du C et du C++ :</strong> C90, C99, C11, C17 et C23, et du C++98 au C++26. Changez en un clic.",
    run: "<strong>Première exécution :</strong> le compilateur se télécharge une fois, environ 29 Mo. Ensuite, la compilation marche aussi hors ligne.",
    install:
      "<strong>Installer le site comme application :</strong> ouvrez-le dans Chrome ou Edge et utilisez le bouton d’installation de la barre d’adresse. Il a alors sa propre fenêtre et fonctionne hors ligne après la première compilation.",
    copy: `<strong>Garder votre propre copie :</strong> téléchargez la <a href="{{releaseZip}}">version 0.3</a>, un ZIP de 40 Mo, et hébergez-la vous-même. Elle ne change jamais, même quand le site évolue.`,
    files:
      "<strong>Vos fichiers</strong> restent dans votre navigateur. Exportez un ZIP ou connectez GitHub pour en garder une copie ailleurs.",
    limits:
      "<strong>Limites du navigateur :</strong> les threads s’exécutent à tour de rôle sur un seul cœur du processeur, et l’accès direct au matériel n’est pas disponible.",
  },

  story: {
    page: "À propos du projet",
    title: "Pourquoi Clover Notebook existe",
    text: "Programmer en C et en C++ devrait être simple dès le début, sur n’importe quel ordinateur, puissant ou non. Tout ce qu’il faut est donc réuni au même endroit.",
    notebook: "Pourquoi il y a un notebook",
    notebookText:
      "Un notebook réunit la question, le code à compléter et les tests dans un seul fichier. Écrivez des exercices pour les autres, ou entraînez-vous.",
    exercise: `Celui-ci est prêt à essayer : <a href="{{root}}exercise.ccnb" download>téléchargez l’exercice</a> et ouvrez-le dans Clover Notebook.`,
    exerciseImage:
      "Dans un notebook, on complète une fonction puis on clique sur Tout exécuter. Les trois tests réussissent.",
  },

  contact: {
    title: "Dites bonjour",
    text: "Vous avez une question, ou quelque chose à nous dire ? Écrivez à l’équipe de Clover Notebook. De préférence en anglais, mais les autres langues conviennent aussi.",
    email: "Par e-mail",
    program: "Exécutez ce code pour obtenir notre adresse e-mail.",
    run: "Exécuter",
    copy: "Copier",
    bug: "Un bug ou une idée",
    bugText:
      "Ouvrez une issue sur GitHub, où d’autres pourront aussi la trouver.",
    online: "Pour l’IDE en ligne",
    desktop: "Pour l’application de bureau",
    schoolText:
      "Dites-nous ce que vous aimeriez pour vos élèves. Un court formulaire prépare l’e-mail pour vous.",
    schoolForm: "Ouvrir le formulaire",
    sponsorText:
      "Voyez à quoi pourrait ressembler votre place sur le site, puis envoyez-nous un e-mail.",
  },

  script: {
    // They take turns with the last word of `hero.title`.
    words: ["simplifié", "amélioré", "réimaginé", "libéré"],
    useDark: "Utiliser le thème sombre",
    useLight: "Utiliser le thème clair",
    pause: "Arrêter les animations",
    play: "Lancer les animations",
    copy: "Copier",
    copied: "Copié",
    seeMore: "En savoir plus",
    selected: "Sélectionné, il reste à copier",
    gift: {
      ai: "Vous financeriez <b>l’IA</b> pendant <b>{days}</b>.",
      cloudflare: "Vous financeriez <b>Cloudflare</b> pendant <b>{days}</b>.",
      domain:
        "Vous financeriez <b>le domaine et l’e-mail</b> pendant <b>{days}</b>.",
    },
    milk: {
      sip: "Boire une gorgée",
      pour: "Ouvrir une nouvelle bouteille",
      full: "Du lait frais ! Au travail.",
      less: "Mmh. Où en étions-nous ? Ah oui, les pointeurs.",
      empty: "Vide. C’est maintenant une urgence.",
    },
    schools: {
      missing: "À compléter : {field}",
      wrongEmail: "Cette adresse e-mail n’est pas complète.",
      wrongNumber: "Écrivez un nombre entier d’élèves, à partir de 1.",
      ifNothing:
        "Si aucun e-mail ne s’est ouvert, copiez le texte et envoyez-le à",
      long: "Votre texte est long : copiez-le ici et collez-le dans l’e-mail. L’adresse est",
      longCopied:
        "Votre texte est long, il a donc été copié. Collez-le dans l’e-mail. L’adresse est",
      sendTo: "Envoyez-le à",
      paste: "(Collez ici le texte copié.)",
    },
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
      koi: "Carpes koï",
      dragonfly: "Libellule",
      ladybug: "Coccinelle",
      mushrooms: "Champignons",
      bonsai: "Bonsaï",
      lotus: "Lotus",
      balloon: "Montgolfière",
      coffee: "Café",
      donut: "Donut qui tourne",
      notebook: "Notebook",
      network: "Réseau de neurones",
      search: "Arbre de recherche",
      aurora: "Aurore boréale",
      cloverField: "Trèfle d’or",
      livingCode: "Code vivant",
      blackHole: "Trou noir",
      glassClover: "Trèfle de verre",
      peacock: "Paon",
      snowGlobe: "Boule à neige",
      laptop: "Ordinateur portable",
      lanterns: "Lanternes volantes",
      cap: "Chapeau de diplômé",
      skillTree: "Arbre de compétences",
    },
  },
};
