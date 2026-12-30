export default {
  locale: "es",
  name: "Español",
  direction: "ltr",

  meta: {
    home: "Clover Notebook · IDE de C/C++ gratis, en línea y de escritorio",
    homeDescription:
      "Clover Notebook es un IDE gratuito y de código abierto para C y C++. Úsalo en tu navegador sin instalar nada, o como aplicación para Windows, macOS y Linux. Admite todas las versiones, de C90 a C23 y de C++98 a C++26.",
    homeShort:
      "Un IDE gratuito y de código abierto para C y C++, en tu navegador o como aplicación.",
    desktop: "Clover Notebook para Windows, macOS y Linux",
    desktopDescription:
      "Descarga la aplicación Clover Notebook, un IDE gratuito y de código abierto para C y C++ en Windows, macOS y Linux. Incluye el compilador, un depurador y notebooks.",
    web: "Clover Notebook en línea · IDE de C/C++ en tu navegador",
    webDescription:
      "Escribe, compila y ejecuta C y C++ en tu navegador, con notebooks, un depurador y más de 20 bibliotecas. Es gratis, sin instalar nada y sin cuenta.",
    story: "Sobre el proyecto · Clover Notebook",
    storyDescription:
      "Por qué existe Clover Notebook: todo para C y C++ en un solo lugar, en cualquier ordenador, con notebooks para los ejercicios.",
    contact: "Contacto · Clover Notebook",
    contactDescription:
      "Cómo contactar con el equipo de Clover Notebook: haz una pregunta, informa de un error o escríbenos como centro educativo o patrocinador.",
    support: "Apoya Clover Notebook",
    supportDescription:
      "Lo que cuesta hacer Clover Notebook, y cómo una donación, un patrocinio o una estrella ayuda a que siga siendo gratis.",
    academy: "Clover Academy · Aprende C con Clover Notebook",
    academyDescription:
      "Próximamente, Clover Academy: un curso de C gratuito con explicaciones, ejercicios y un vídeo en cada capítulo, y certificaciones de varios niveles.",
    docs: "Documentación de las bibliotecas · Clover Notebook",
    docsDescription:
      "Cada función de las bibliotecas de C y C++ hechas para Clover Notebook, explicada con ejemplos completos que puedes ejecutar en el navegador.",
  },

  bar: {
    skip: "Ir al contenido",
    toTop: "Clover Notebook, inicio de la página",
    toHome: "Clover Notebook, página principal",
    pages: "Páginas",
    menu: "Menú",
    about: "Acerca de",
    desktop: "Escritorio",
    web: "IDE web",
    docs: "Documentación",
    project: "El proyecto",
    support: "Apoyar",
    language: "Idioma",
    start: "Programar",
  },

  foot: {
    contact: "Contacto",
    license: "Licencia MIT",
    top: "Volver arriba",
  },

  hero: {
    title: 'C/C++, <span class="word">reinventado</span>',
    text: "Clover Notebook es un IDE de C/C++ gratuito y de código abierto para tu navegador y tu ordenador. Incluye un editor, el compilador Clang, un terminal, notebooks y más de 20 bibliotecas. Úsalo en línea sin instalar nada o descarga la aplicación para Windows, macOS y Linux.",
    download: "Descargar",
    speed: "Velocidad de las animaciones",
    slowest: "Animaciones muy lentas",
    slower: "Animaciones lentas",
    normal: "Velocidad normal",
    next: "Animación siguiente",
  },

  how: {
    title: "Todo está listo",
    tools: "Las herramientas están incluidas",
    toolsText:
      "El compilador, un depurador, un terminal y los notebooks están ahí desde el principio, y más de 20 bibliotecas están a un clic.",
    yours: "Tu código es tuyo",
    yoursText:
      "Los programas se compilan y se ejecutan en tu propio ordenador, también sin conexión. Tu código solo sale de él si decides sincronizarlo o subirlo.",
    where: "En tu navegador o como aplicación",
    whereText:
      "Ambos abren los mismos notebooks y proyectos. Un repositorio privado de GitHub puede mantenerlos sincronizados.",
    image:
      "El resultado del programa junto al código: un patrón de tréboles de tres hojas con un brillante trébol de cuatro hojas.",
  },

  get: {
    title: "Obtener Clover Notebook",
    frameDesktop: "escritorio",
    frameWebsite: "sitio web",
    desktop: 'Aplicación de escritorio <span class="tag now">Disponible</span>',
    desktopText:
      "Para Windows, macOS y Linux, escrita en Rust. El compilador, el depurador y los notebooks están listos en cuanto la instalas.",
    stars: "Estrellas:",
    more: "Más información",
    website: `IDE web <span class="tag now">Disponible</span>`,
    websiteText:
      "El IDE completo en las versiones actuales de Chrome, Edge y Firefox. Siempre está al día, sin instalar nada.",
    versions: "Versiones y detalles",
  },

  editors: {
    title: "¡Encuentra los notebooks de C/C++ en tu IDE favorito!",
    text: "¿Quieres quedarte en tu IDE? Instala nuestra extensión para ejecutar tus notebooks también allí.",
    for: "Clover Notebook para {{editor.name}}",
    others: "Para otros editores",
    release: `Mira <a href="{{extensionsRelease}}">qué se ha probado</a> y <a href="https://github.com/clover-notebook/website-ide/issues">cuéntanos qué falla</a>.`,
    install: "Cómo instalarla",
    vscode:
      "Funciona como cualquier otro notebook de VS Code. Usa tu propio GCC o Clang, o el compilador incluido si no tienes ninguno.",
    vscodeImage:
      "Un notebook de C en VS Code, con dos celdas de código y el gráfico de una onda debajo.",
    clion:
      "Ejecuta tus celdas con las toolchains que configuraste en CLion, y muestra sugerencias y errores mientras escribes.",
    clionImage:
      "Un notebook de C en CLion, con dos celdas de código y el gráfico de una onda debajo.",
    codeblocks:
      "Abre los notebooks en una pestaña, con el compilador y los botones que ya conoces. Para Windows y Linux.",
    codeblocksImage:
      "Un notebook de C en Code::Blocks, con celdas de código y un gráfico de cuatro curvas debajo.",
    typing: "Ayuda mientras escribes",
    typingText: "Sugerencias, parámetros y errores, directamente en la celda.",
    files: "Los archivos de tu proyecto",
    filesText:
      "Las celdas incluyen sus cabeceras y leen sus archivos de datos.",
    charts: "Gráficos, imágenes y sonido",
    chartsText: "Todo lo que muestra tu programa aparece debajo de su celda.",
    stays: "Las variables permanecen",
    staysText: "Cada celda continúa donde terminó la anterior.",
    vscodeNeeds: "Para VS Code en tu ordenador, no en el navegador.",
    clionNeeds: "Para CLion 2026.3 y posteriores.",
    codeblocksNeeds: "Para Code::Blocks 25.03 en Windows y Linux.",
    vscodeInstall: `En VS Code, abre <b lang="en" dir="ltr">Extensions</b>, haz clic en <b lang="en" dir="ltr">…</b>, elige <b lang="en" dir="ltr">Install from VSIX…</b> y selecciona el archivo.`,
    clionInstall: `En CLion, abre <b lang="en" dir="ltr">Settings</b> y luego <b lang="en" dir="ltr">Plugins</b>. Haz clic en el engranaje, elige <b lang="en" dir="ltr">Install Plugin from Disk…</b> y selecciona el archivo ZIP, sin descomprimirlo.`,
    codeblocksInstall: `En Code::Blocks, abre <b lang="en" dir="ltr">Plugins</b> y luego <b lang="en" dir="ltr">Manage plugins…</b>. Elige <b lang="en" dir="ltr">Install new</b> y selecciona el archivo. En Linux, o sin permisos de administrador, desmarca antes <b lang="en" dir="ltr">Install system-wide</b>.`,
  },

  news: {
    title: "Novedades",
    all: "Todas las novedades",
    older: "Mostrar anteriores",
    english: "Las novedades están escritas en inglés.",
    failed: `Las novedades no se pueden cargar en este momento. También están en <a href="{{ide}}">el IDE en línea</a>, en su página de inicio.`,
  },

  features: {
    title: "Lo que Clover Notebook puede hacer",
    notebook: "Notebooks para C y C++",
    notebookText:
      "Reúne notas, código y resultados en un solo documento. Ejecuta el código celda por celda. Cambia un valor y vuelve a ejecutar la celda para actualizar el gráfico.",
    notebookCells:
      "<strong>Las celdas comparten sus variables,</strong> así que continúas desde lo que ya se ejecutó.",
    notebookCharts:
      "<strong>Gráficos, imágenes y sonido</strong> aparecen bajo el código que los creó.",
    notebookFile:
      "<strong>Un solo archivo</strong> guarda el texto, el código y los gráficos, listo para compartir.",
    notebookImage:
      "Un notebook con texto, una celda de C y un gráfico de seis tréboles. Cambia un número, la celda se ejecuta otra vez y los tréboles ganan hojas.",
    steps: "Sigue un programa paso a paso",
    stepsText:
      "Reproduce una ejecución, hacia delante o hacia atrás, con su pila de llamadas y el valor de cada variable.",
    stepsImage:
      "El visualizador reproduce un factorial recursivo. La línea actual, la pila de llamadas y las variables cambian en cada paso.",
    project: "Ejecuta un proyecto con muchos archivos",
    projectText:
      "Pulsa Ejecutar en el archivo que tiene <code>main</code>. Clover Notebook encuentra los demás archivos <code>.c</code> que el programa necesita y los enlaza. Aquí, 150 líneas de C dibujan el único trébol de la suerte de un campo.",
    projectImage:
      "Un proyecto C con varios archivos. Al pulsar Ejecutar se compila, y aparece un patrón de tréboles junto al código.",
  },

  more: {
    title: "Y aún hay más",
    list: "Funciones",
    historyName: "Historial",
    errorsName: "Errores",
    coverageName: "Cobertura",
    renameName: "Cambiar nombre",
    terminalName: "Terminal",
    librariesName: "Bibliotecas",
    filesName: "Archivos",
    themesName: "Temas",
    githubText:
      "Abre un repositorio, edítalo y haz un commit sin salir de Clover Notebook. También puedes traer cambios y resolver conflictos.",
    githubImage:
      "Se abre un repositorio de GitHub. Tras una edición, se escribe un mensaje de commit y el archivo se guarda en main.",
    history: "Historial",
    historyText:
      "Cada cambio de un archivo aparece en la lista. Un clic recupera una versión anterior, y la actual sigue en la lista.",
    historyImage:
      "Se cambia un color en el código. En el panel Historial, un clic en una línea anterior lo restaura.",
    errors: "Mensajes de error claros",
    errorsText:
      "Los mensajes de Clang aparecen en la línea a la que se refieren, a menudo con la solución.",
    errorsImage:
      "Aparece un mensaje de error junto a una línea con un nombre mal escrito. Se corrige el nombre y el programa se ejecuta.",
    coverage: "Cobertura del código",
    coverageText:
      "Mira qué líneas se ejecutaron, cuántas veces y cuáles se saltaron tus pruebas. En el mismo menú Ejecutar hay un analizador de rendimiento.",
    coverageImage:
      "Tras una ejecución con cobertura, las líneas ejecutadas están en verde y las que nunca se ejecutaron, en rojo.",
    rename: "Cambiar nombres en varios archivos",
    renameText:
      "Coloca el cursor sobre un símbolo y pulsa F2. Revisa los cambios en todos los archivos afectados antes de confirmar.",
    renameImage:
      "Se renombra una función. Una ventana muestra sus seis usos en tres archivos antes de cambiar nada.",
    terminal: "Un terminal que puedes mover",
    terminalText:
      "Responde ahí mismo a las preguntas de tu programa y envía el terminal a una segunda pantalla cuando necesites espacio.",
    terminalImage:
      "Un programa pide un nombre en el terminal. Después, el terminal pasa a la derecha y flota sobre el código.",
    libraries: "Bibliotecas con un clic",
    librariesText:
      "Busca una biblioteca y añádela con un clic. Cada una viene con un ejemplo.",
    librariesImage:
      "Una búsqueda de SQLite en el panel Bibliotecas. Un clic añade su include al archivo.",
    markdown: "Markdown como en GitHub",
    markdownText:
      "Previsualiza fórmulas, diagramas y tablas, y guarda el resultado en PDF.",
    markdownImage:
      "Un archivo Markdown con una fórmula, un diagrama y una tabla, y después su texto.",
    files: "Muchos tipos de archivos",
    filesText:
      "Un CSV se abre como tabla y un JSON como árbol. También se abren PDF e imágenes, y cualquier otro archivo muestra sus bytes.",
    filesImage:
      "Una tabla CSV, un árbol JSON, una imagen y los bytes de un archivo binario, uno tras otro.",
    themes: "Muchos temas",
    themesText:
      "Son solo puntos de partida. Puedes cambiar cada color, así que dale a Clover Notebook exactamente el aspecto que quieras.",
    themesImage: "El mismo proyecto en nueve temas, uno tras otro.",
  },

  custom: {
    title: "C y C++ a tu manera",
    text: "Como en una aplicación de escritorio, puedes ajustar casi todo.",
    standard: "Elige el estándar del lenguaje",
    standardText:
      "Elige C, de C90 a C23, o C++, de C++98 a C++26, con o sin las extensiones GNU. Cámbialo cuando quieras.",
    build: "Tu compilación",
    buildText:
      "Elige la optimización, las advertencias, los argumentos del programa y cuánto tiempo puede ejecutarse.",
    workspace: "Tu espacio de trabajo",
    workspaceText:
      "Mueve el terminal y cambia cada color y el tamaño del texto.",
  },

  private: {
    title: "Tu código se queda contigo",
    text: "Los programas se compilan y se ejecutan en tu navegador, y tus archivos se guardan ahí mientras escribes. Una vez que Clover Notebook ha compilado un programa, también funciona sin conexión.",
    github:
      "Tu código solo sale de tu ordenador si conectas tu propia cuenta de GitHub, para sincronizar espacios de trabajo en un repositorio privado o para hacer commits en tus proyectos.",
  },

  libraries: {
    title: "Más de 20 bibliotecas, ya incluidas",
    text: `SQLite, raylib<a class="star" href="#subset" aria-label="Nota sobre raylib">*</a>, SDL3<a class="star" href="#subset" aria-label="Nota sobre SDL3">*</a>, redes neuronales: escribe el <code>#include</code> y pulsa Ejecutar. No hay nada que instalar ni enlazar, y todo funciona en el navegador.`,
    examples: "Ejemplos de bibliotecas",
    part: "Una parte de sus funciones 2D",
    sqlite: "Una base de datos",
    sqliteImage:
      "El terminal muestra tres plantas, de la que tiene menos hojas a la que tiene más.",
    raylib: "Juegos y dibujo en 2D",
    raylibImage:
      "Una curva de cuatro hojas en verde y azul, dibujada con círculos.",
    sdl: "Gráficos 2D",
    sdlImage: "Veinte barras verdes cuyas alturas forman una ola.",
    kann: "Redes neuronales",
    kannImage: "Un gráfico de las respuestas de la red. Forman un corazón.",
    miniaudio: "Sonido y efectos",
    miniaudioImage: "Un reproductor con el sonido «Four notes with an echo».",
    stb: "Imágenes",
    stbImage:
      "Un patrón de tréboles. Su mitad derecha es un grabado en cuatro tonos de gris.",
    games: "Juegos e interfaces",
    gamesText:
      "microui para ventanas y botones, raymath para vectores y matrices",
    signals: "Señales y música",
    signalsText:
      "KISS FFT para frecuencias, TinySoundFont para instrumentos y MIDI",
    data: "Datos y pruebas",
    dataText:
      "cJSON, stb_ds para arreglos y tablas hash, Unity para pruebas unitarias",
    own: "Hechas para Clover Notebook",
    ownText:
      "Pequeñas cabeceras que muestran gráficos, imágenes y sonidos, o calculan estadísticas",
    note: `<span class="star">*</span> En el navegador, Clover Notebook admite parte de las funciones 2D de raylib y SDL3. <a href="docs/">Lee la documentación de cada biblioteca</a>`,
  },

  academy: {
    title: `Clover Academy <span class="tag">Próximamente</span>`,
    text: "Un espacio para aprender C con Clover Notebook, también dentro del propio IDE si quieres. C++ llegará más adelante. Todavía está en preparación y aún no hay fecha.",
    planned: "Lo que está previsto",
    course:
      "<strong>El curso principal:</strong> será gratuito, con explicaciones, ejercicios y un vídeo en cada capítulo.",
    path: "<strong>Tu propio camino:</strong> los capítulos estarán conectados como el árbol de habilidades de un videojuego. Termina uno para abrir los que se basan en él.",
    certification:
      "<strong>Certificaciones:</strong> también podrás obtener certificaciones de varios niveles. Para desbloquear cada una habrá que pagar.",
  },
  tree: {
    title: "El árbol de habilidades que preparamos",
    text: "Este es un avance de los capítulos principales. Cada uno abre los que se basan en él. Aún pueden cambiar antes de que abra la academia.",
    notice: "Próximamente: aún no disponible",
    beginner: "Principiante",
    intermediate: "Intermedio",
    expert: "Experto",
    certificate: "Certificación opcional y de pago",
    chapters: {
      firstPrograms: "Primeros programas",
      decisions: "Decisiones y bucles",
      functions: "Funciones",
      arrays: "Arrays",
      text: "Texto",
      pointers: "Punteros",
      bits: "Bits y números",
      structures: "Estructuras",
      options: "Programas con opciones",
      memory: "Memoria dinámica",
      dataStructures: "Estructuras de datos",
      files: "Archivos",
      projects: "Proyectos más grandes",
      modernC: "C moderno",
      fastC: "C rápido",
      finalProject: "Proyecto final",
    },
  },

  // The contact form for schools, on the page of the academy.
  schools: {
    link: "Para centros educativos: contacto",
    title: "Para centros educativos",
    text: "Clover Academy todavía no está abierta, pero los centros ya pueden escribir al equipo de Clover Notebook. Cuéntanos qué te gustaría para tus estudiantes y te responderemos por correo.",
    school: "Tu centro",
    name: "Nombre del centro",
    nameHint: "Elígelo si aparece. Si no, simplemente escríbelo.",
    country: "País",
    choose: "Elegir",
    town: "Ciudad",
    web: "Sitio web",
    optional: "opcional",
    you: "Tú",
    person: "Nombre",
    role: "Función",
    teacher: "Docente",
    department: "Jefatura de departamento",
    head: "Dirección del centro",
    office: "Administración o compras",
    student: "Estudiante, madre o padre",
    other: "Otra",
    email: "Correo electrónico",
    emailHint:
      "Usa una dirección del centro si la tienes. Demuestra que eres realmente tú.",
    wish: "Lo que te gustaría",
    students: "Número de estudiantes",
    when: "¿Cuándo empezar?",
    whenHint: "Por ejemplo: septiembre de 2027",
    message: "Mensaje",
    messageHint:
      "Preferiblemente en inglés, pero también sirven otros idiomas.",
    privacy:
      "Nada sale de esta página hasta que envíes el correo por tu cuenta. Lo que escribas solo se usará para responderte.",
    prepare: "Preparar el correo",
    ready: "Tu correo está listo",
    send: "Envíalo desde la dirección que has indicado para que te llegue la respuesta.",
    open: "Abrirlo en mi app de correo",
    copy: "Copiar el texto",
  },

  docs: {
    title: "Documentación de las bibliotecas",
    text: "Cada función, explicada con programas completos. Pulsa <strong>Probar</strong> para abrir uno en el IDE en línea; luego ejecútalo y cámbialo.",
    search: "Buscar una función",
    none: "Ninguna función tiene ese nombre.",
    own: "Hechas para Clover Notebook",
    ownText:
      "Pequeñas bibliotecas de C de código abierto. Vienen incluidas en el IDE y funcionan igual en cualquier otro programa de C o C++.",
    browser: "raylib y SDL3 en el navegador",
    browserText:
      "El IDE tiene sus propias versiones pequeñas de estas dos bibliotecas. Estas son las funciones disponibles hoy.",
    others: "Otras bibliotecas del IDE",
    othersText:
      "Las documentan sus autores. Cada enlace abre las páginas oficiales.",
    standard: "C estándar",
    list: "Bibliotecas",
    english: "La referencia está escrita en inglés.",
    source: "Editar esta página en GitHub",
    try: "Probar",
    tryTitle: "Abrir este programa en Clover Notebook",
    read: "Leer la documentación",
  },

  support: {
    page: "Apoya el proyecto",
    title: "Gratis para ti, pero no gratis de hacer",
    text: "Clover Notebook es gratis y de código abierto. Mantenerlo en marcha cuesta dinero, y mucho tiempo. Aquí ves en qué se va, y cómo puedes ayudar.",
    help: "Ver cómo ayudar",
    costs: "Lo que cuesta en un año",
    costsText:
      "Hacen falta unos {{price.total}} al año para que Clover Notebook siga creciendo. Toca una capa o el trébol para ver qué es.",
    total: "por un año",
    extra: "más {{price.milk}} por mi adicción a la leche",
    milk: "Leche",
    milkText:
      "Algunos desarrolladores funcionan con café. Yo soy adicto a la leche, y cuesta más que toda la IA. Es un extra mío, así que no cuenta en el total.",
    scale:
      "Cada capa está a escala. Todos los importes son por un año y aproximados. La cuota de Apple está prevista, así que no cuenta en el total.",
    domain: "Dominio y correo",
    domainText:
      "clover-notebook.net se renueva cada año. Es donde la gente encuentra el sitio web y el IDE en línea, y donde llegan tus correos.",
    apple: "El programa de desarrolladores de Apple",
    applePrice: "≈ {{price.apple}}, previsto",
    appleText:
      "Apple lo exige para que una aplicación se abra en un Mac sin advertencias. Todavía no estamos inscritos, y tu apoyo nos ayudaría a conseguirlo.",
    ai: "IA (Claude, ChatGPT, Gemini)",
    aiText:
      "Escriben y prueban el código conmigo, para que una sola persona pueda hacer un IDE entero. Las suscripciones pueden llegar a {{price.ai}} en total.",
    time: "Tiempo",
    timePrice: "no tiene precio",
    timeText:
      "No está en la maceta. Es lo que hace crecer el trébol: escribir, probar, corregir y volver a empezar.",
    ways: "Tres formas de ayudar",
    donateFrame: "donar",
    donate: "Haz una donación",
    soon: "Pronto",
    donateText:
      "Una pequeña cantidad, una vez o cada mes. Estamos preparando GitHub Sponsors para ello, y el botón estará justo aquí.",
    sponsorFrame: "patrocinar",
    sponsor: "Hazte patrocinador",
    sponsorText:
      "Para empresas, escuelas y quien quiera que lo vean. Tu nombre tendrá un lugar en esta página, dibujado en ASCII.",
    sponsorButton: "Ver tu nombre",
    freeFrame: "gratis",
    free: "Ayuda gratis",
    freeText:
      "Danos una estrella en GitHub, avisa de un error o cuéntaselo a alguien. No cuesta nada y ayuda mucho.",
    cloudflare: "Cloudflare",
    cloudflareText:
      "Mantiene el pequeño servidor del inicio de sesión, y el de las cuentas.",
    gift: "¿Qué pagaría una donación?",
    more: "Con tu apoyo, Clover Notebook puede mejorar una y otra vez, y pagar más servicios gratuitos para todos. El sueño es estar a la altura de las empresas más grandes, para que cualquiera pueda usarlo.",
    optional: "Es totalmente opcional.",
    optionalText:
      "Nadie tiene que dar nada. Hazlo si te apetece apoyar un proyecto de código abierto. Y por favor, nunca dones si no puedes permitírtelo o si eso te pondría en una situación difícil.",
  },

  sponsor: {
    frame: "patrocinador n.º 1",
    custom:
      "Tu espacio puede hacerse a medida de tu marca: arte ASCII que muestra quién eres y qué haces.",
    title: "Tu nombre podría crecer aquí",
    text: "Clover Notebook es gratis para todos. Los patrocinadores ayudan a pagar el sitio web y todo lo que lo hace crecer, y consiguen un lugar aquí mismo.",
    first: `Nadie ha patrocinado el proyecto todavía: es tu momento de <em class="shine">brillar</em>.`,
    try: "Mira cómo queda tu nombre",
    name: "Tu nombre",
    button: "Ser el primer patrocinador",
  },

  about: {
    hello: "Hola, soy Simon y enseño programación en C.",
    reason:
      "Cuando enseñas C todos los días, cuesta un poco encontrar una configuración que funcione para todos, en cualquier ordenador, potente o no. Eso es lo que me llevó a crear Clover Notebook.",
    ai: "Lo construyo con herramientas de IA, Claude y ChatGPT. Permiten que una sola persona cree todo un IDE.",
    free: "Es totalmente gratuito y de código abierto, con la licencia MIT, así que haz con él lo que quieras. Y si quieres ayudar, ¡eres más que bienvenido!",
    ide: "El IDE en línea",
    app: "La aplicación de escritorio",
    libraries: "Las bibliotecas de C y su documentación",
    page: "Esta página y sus animaciones ASCII",
    issues: "Incidencias",
    issuesText: "Informa de un error o propón una idea",
    credits: `Está hecho con Clang y LLVM, WASI libc, CodeMirror, React y Lucide, entre otros. Sus licencias están en los <a href="https://ide.clover-notebook.net/third-party/notices.txt">avisos de terceros</a>.`,
  },

  editions: {
    list: "Ediciones",
    version: "Versión",
    app: "Una aplicación propia",
    appText:
      "El compilador, el depurador y los notebooks están listos en cuanto la instalas, y las bibliotecas se añaden con un solo botón. Tus programas se ejecutan directamente en tu ordenador, con todos los núcleos del procesador. Es gratuita, de código abierto y está escrita en Rust.",
    appVersion: "0.1.0, 29 de diciembre de 2026",
    appImage:
      "La aplicación de escritorio con un proyecto de C++. El programa se ha ejecutado en el terminal, debajo del código.",
    windowsNeeds: "Windows 10 u 11, 64 bits",
    macNeeds: "macOS 12 o posterior, Apple e Intel",
    linuxNeeds:
      "64 bits: .deb para Ubuntu y Debian, .rpm para Fedora y openSUSE, .tar.xz para los demás",
    firstStart: "El primer inicio",
    startWindows:
      "<strong>Windows</strong> muestra una advertencia porque la aplicación aún no está firmada. Elige <b>Más información</b> y luego <b>Ejecutar de todas formas</b>. Si Smart App Control está activado, bloquea el instalador.",
    startMac:
      "<strong>macOS</strong> también muestra una advertencia. Elige <b>Ajustes del Sistema &gt; Privacidad y seguridad &gt; Abrir igualmente</b>.",
    startLinux:
      "<strong>Linux:</strong> los paquetes .deb y .rpm instalan también el compilador y el depurador de tu sistema.",
    problem:
      '<strong>¿Algo no funciona?</strong> <a href="https://github.com/clover-notebook/desktop-ide/issues">Cuéntanoslo en GitHub</a>.',
    inApp: "Qué incluye la aplicación",
    memory: "Los punteros, por fin visibles",
    memoryText:
      "Graba una ejecución y mira cómo se dibuja la memoria de tu programa, paso a paso. Vuelve atrás si se te escapó algo.",
    memoryImage:
      "Un programa en C se reproduce paso a paso en la aplicación de escritorio. Junto al código, una lista enlazada de barcos aparece en la memoria, unida por flechas, y luego se libera.",
    cells: "Notebooks dentro de tu proyecto",
    cellsText:
      "Las celdas pueden usar el código y las bibliotecas de tu proyecto. Cambia un valor, vuelve a ejecutar la celda y mira qué pasa.",
    cellsImage:
      "Un notebook de C++ en la aplicación de escritorio dibuja un fractal. Se cambia un número, la celda se ejecuta de nuevo y el fractal toma otra forma.",
    appCode:
      "<strong>Todas las versiones de C y C++</strong>, de C90 a C23 y de C++98 a C++26.",
    appProjects:
      "<strong>Tus proyectos:</strong> CMake, Make y Meson, o ningún archivo de compilación.",
    appDebugger:
      "<strong>Un depurador completo</strong> que también dibuja la memoria de tu programa, con pruebas, cobertura y un perfilador.",
    appLibraries:
      "<strong>Bibliotecas con un botón:</strong> raylib, SQLite, Dear ImGui y más.",
    appFiles:
      "<strong>Los mismos notebooks</strong> que en el sitio web. Un repositorio privado de GitHub puede sincronizar ambos.",
    appUpdates:
      "<strong>Actualizaciones:</strong> la aplicación te avisa de una nueva versión y tú la instalas.",
    online: "El IDE completo, en tu navegador",
    latest: "La última, en línea",
    second: "0.3.0, 29 de diciembre de 2026",
    secondText:
      "Todo lo que había hasta esa fecha, como C++, C23 y el depurador, en un ZIP de 40 MB. Nunca cambia, así que puedes volver a ella. Descomprímela y arranca un pequeño servidor web en su carpeta:",
    downloadSecond: "Descargar 0.3.0",
    first: "0.2.0, 23 de diciembre de 2026",
    onlineText:
      "Siempre la versión más reciente, sin instalación ni cuenta. Funciona en las versiones actuales de Chrome, Edge y Firefox.",
    firstText:
      "La primera versión publicada, en un ZIP de 35 MB. Nunca cambia, así que puedes volver a ella. Descomprímela y arranca un pequeño servidor web en su carpeta:",
    firstOpen:
      "Después abre <code>http://localhost:8000</code>. Iniciar sesión con GitHub solo funciona en el sitio oficial.",
    download: "Descargar 0.2.0",
    inside: "Qué incluye esta versión",
    expect: "Qué esperar",
    versions:
      "<strong>Todas las versiones de C y C++:</strong> C90, C99, C11, C17 y C23, y de C++98 a C++26. Cambia con un clic.",
    run: "<strong>Primera ejecución:</strong> el compilador se descarga una vez, unos 29 MB. Después, también se puede compilar sin conexión.",
    install:
      "<strong>Instala el sitio como aplicación:</strong> ábrelo en Chrome o Edge y usa el botón de instalación de la barra de direcciones. Tendrá su propia ventana y funcionará sin conexión tras la primera compilación.",
    copy: `<strong>Guarda tu propia copia:</strong> descarga la <a href="{{releaseZip}}">versión 0.3</a> en un ZIP de 40 MB y sírvela tú mismo. Nunca cambia, aunque el sitio sí lo haga.`,
    files:
      "<strong>Tus archivos</strong> se quedan en tu navegador. Exporta un ZIP o conecta GitHub para guardar una copia en otro lugar.",
    limits:
      "<strong>Límites del navegador:</strong> los hilos se turnan en un solo núcleo del procesador, y el acceso directo al hardware no está disponible.",
  },

  story: {
    page: "Sobre el proyecto",
    title: "Por qué existe Clover Notebook",
    text: "Empezar a programar en C y C++ debería ser fácil, en cualquier ordenador, potente o no. Por eso todo lo necesario está en un solo lugar.",
    notebook: "Por qué hay un notebook",
    notebookText:
      "Un notebook reúne la pregunta, el código por completar y las pruebas en un solo archivo. Escribe ejercicios para otros o practica por tu cuenta.",
    exercise: `Este está listo para probar: <a href="{{root}}exercise.ccnb" download>descarga el ejercicio</a> y ábrelo en Clover Notebook.`,
    exerciseImage:
      "Un notebook con un ejercicio. Se completa una función y, tras Ejecutar todo, las tres comprobaciones de abajo dicen que es correcto.",
  },

  contact: {
    title: "Saluda",
    text: "¿Tienes una pregunta o algo que contarnos? Escribe al equipo de Clover Notebook. Preferiblemente en inglés, pero también sirven otros idiomas.",
    email: "Por correo electrónico",
    program: "Ejecuta este código para obtener nuestro correo electrónico.",
    run: "Ejecutar",
    copy: "Copiar",
    bug: "Un error o una idea",
    bugText:
      "Abre una incidencia en GitHub, donde otros también podrán encontrarla.",
    online: "Para el IDE en línea",
    desktop: "Para la aplicación de escritorio",
    schoolText:
      "Cuéntanos qué te gustaría para tus estudiantes. Un breve formulario te prepara el correo.",
    schoolForm: "Abrir el formulario",
    sponsorText:
      "Mira cómo podría ser tu lugar en el sitio web y luego envíanos un correo.",
  },

  script: {
    // They take turns with the last word of `hero.title`.
    words: ["simplificado", "mejorado", "reimaginado", "sin límites"],
    useDark: "Usar el tema oscuro",
    useLight: "Usar el tema claro",
    pause: "Pausar las animaciones",
    play: "Reanudar las animaciones",
    copy: "Copiar",
    copied: "Copiado",
    seeMore: "Ver más",
    selected: "Seleccionado, ahora cópialo",
    gift: {
      ai: "Pagarías <b>la IA</b> durante <b>{days}</b>.",
      cloudflare: "Pagarías <b>Cloudflare</b> durante <b>{days}</b>.",
      domain: "Pagarías <b>el dominio y el correo</b> durante <b>{days}</b>.",
    },
    milk: {
      sip: "Tomar un trago",
      pour: "Abrir otra botella",
      full: "¡Leche fresca! A trabajar.",
      less: "Mmm. ¿Por dónde íbamos? Ah, sí, los punteros.",
      empty: "Vacía. Esto ya es una emergencia.",
    },
    schools: {
      missing: "Falta por rellenar: {field}",
      wrongEmail: "Esta dirección de correo no está completa.",
      wrongNumber: "Escribe un número entero de estudiantes, a partir de 1.",
      ifNothing:
        "Si no se ha abierto ningún correo, copia el texto y envíalo a",
      long: "Tu texto es largo: cópialo aquí y pégalo en el correo. La dirección es",
      longCopied:
        "Tu texto es largo, así que se ha copiado. Pégalo en el correo. La dirección es",
      sendTo: "Envíalo a",
      paste: "(Pega aquí el texto copiado.)",
    },
    scenes: {
      logo: "El logo",
      clover3d: "Trébol en 3D",
      butterfly: "Mariposa",
      flower: "Flor",
      dandelion: "Diente de león",
      fern: "Helecho",
      bird: "Pájaro de papel",
      globe: "Hello, world",
      chip: "Procesador",
      tunnel: "Túnel de código",
      tree: "Recursividad",
      rain: "Lluvia de código",
      title: "Clover Notebook",
      night: "Luciérnagas",
      gears: "Engranajes",
      terminal: "Terminal",
      sorting: "Quicksort",
      waves: "Olas",
      vines: "Plantas",
      falling: "Lluvia de tréboles",
      meadow: "Colinas",
      koi: "Estanque de kois",
      dragonfly: "Libélula",
      ladybug: "Mariquita",
      mushrooms: "Setas",
      bonsai: "Bonsái",
      lotus: "Loto",
      balloon: "Globo aerostático",
      coffee: "Café",
      donut: "Dónut giratorio",
      notebook: "Notebook",
      network: "Red neuronal",
      search: "Árbol de búsqueda",
      aurora: "Aurora boreal",
      cloverField: "Trébol dorado",
      livingCode: "Código vivo",
      blackHole: "Agujero negro",
      glassClover: "Trébol de cristal",
      peacock: "Pavo real",
      snowGlobe: "Bola de nieve",
      laptop: "Portátil",
      lanterns: "Farolillos voladores",
      cap: "Birrete",
      skillTree: "Árbol de habilidades",
    },
  },
};
