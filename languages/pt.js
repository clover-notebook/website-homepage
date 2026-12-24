export default {
  locale: "pt-BR",
  name: "Português",
  direction: "ltr",

  meta: {
    home: "Clover Notebook",
    homeDescription:
      "Clover Notebook é uma IDE gratuita e de código aberto para C que roda no seu navegador. Escreva C, compile com o Clang e veja o programa rodar, sem instalar nada.",
    homeShort: "Uma IDE gratuita e de código aberto para C, no seu navegador.",
    get: "Obter o Clover Notebook",
    getDescription:
      "Use o Clover Notebook on-line, instale-o pelo navegador ou baixe uma versão. Um aplicativo para desktop está a caminho.",
    story: "A história do Clover Notebook",
    storyDescription:
      "Por que um professor de C cria o Clover Notebook: todas as ferramentas em um só lugar, e notebooks para exercícios.",
    contact: "Contato do Clover Notebook",
    contactDescription:
      "Patrocine o Clover Notebook, faça uma pergunta ou só diga oi.",
  },

  bar: {
    skip: "Ir para o conteúdo",
    toTop: "Clover Notebook, início da página",
    toHome: "Clover Notebook, página inicial",
    pages: "Páginas",
    introduction: "Introdução",
    features: "Recursos",
    libraries: "Bibliotecas",
    why: "Por quê?",
    language: "Idioma",
    start: "Programar",
  },

  foot: {
    license: "Licença MIT",
    top: "Voltar ao topo",
  },

  hero: {
    title: "Escreva C/C++ e execute no seu navegador",
    text: "O Clover Notebook é um ambiente de desenvolvimento C/C++ completo em uma página web: editor, compilador Clang, terminal, notebooks e mais de 20 bibliotecas. É gratuito e de código aberto, sem instalação e sem conta.",
    download: "Baixar",
    speed: "Velocidade das animações",
    slowest: "Animações muito lentas",
    slower: "Animações lentas",
    normal: "Velocidade normal",
    next: "Próxima animação",
  },

  how: {
    title: "Do código à tela, no seu próprio computador",
    write: "Você escreve C",
    writeText:
      "Abra um arquivo, um projeto inteiro ou um notebook. O Clover Notebook completa nomes, mostra assinaturas e vai até as definições.",
    writeImage:
      "Código C no editor. Uma lista sob o cursor completa o nome norm.",
    compile: "Um compilador C inteiro em 29 MB",
    compileText:
      "Clique em Executar e seu código vira um programa WebAssembly de verdade, na própria página. O compilador é baixado uma única vez e, a partir daí, está sempre pronto.",
    compileImage: "Um arquivo C enquanto o Clover Notebook o compila.",
    result: "O programa roda ao lado do seu código",
    resultText:
      "Ele pode imprimir texto, pedir dados, ler seus arquivos, mostrar gráficos, imagens e desenhos 2D, ou tocar sons.",
    resultImage:
      "O resultado do programa ao lado do código: um padrão de trevos de três folhas com um trevo de quatro folhas brilhante.",
  },

  get: {
    title: "Obter o Clover Notebook",
    frameDesktop: "desktop",
    frameWebsite: "site",
    desktop: `Aplicativo para desktop <span class="tag">Em breve</span>`,
    desktopText:
      "Um aplicativo próprio para o seu computador, escrito em Rust, para o que um navegador não consegue fazer. Ainda não há data.",
    follow: "Acompanhar no GitHub",
    more: "Saiba mais",
    website: `Site <span class="tag now">Disponível</span>`,
    websiteText:
      "A IDE completa nas versões atuais do Chrome, Edge e Firefox. Está sempre atualizada, sem nada para instalar.",
    versions: "Versões e detalhes",
    install:
      "<strong>Instale o site como aplicativo:</strong> abra-o no Chrome ou no Edge e use o botão de instalação na barra de endereço. Ele ganha uma janela própria e funciona off-line depois da primeira compilação.",
    copy: `<strong>Guarde sua própria cópia:</strong> baixe a <a href="get.html#website">versão 0.2</a> em um ZIP de 35 MB e hospede-a você mesmo. Ela nunca muda, mesmo quando o site muda.`,
  },

  features: {
    title: "O que o Clover Notebook faz",
    notebook: "Notebooks, para C",
    notebookText:
      "Reúna texto, C e resultados em um só documento, e execute-o parte por parte. Mude um número, execute a célula de novo, e o gráfico acompanha.",
    notebookCells:
      "<strong>As células compartilham suas variáveis,</strong> então você continua a partir do que já rodou.",
    notebookCharts:
      "<strong>Gráficos, imagens e sons</strong> aparecem abaixo do código que os criou.",
    notebookFile:
      "<strong>Um único arquivo</strong> guarda o texto, o código e os gráficos, pronto para compartilhar.",
    notebookImage:
      "Um notebook com texto, uma célula de C e um gráfico de seis trevos. Um número muda, a célula roda de novo e os trevos ganham mais folhas.",
    steps: "Acompanhe um programa passo a passo",
    stepsText:
      "Reveja uma execução, para a frente ou para trás, com a pilha de chamadas e o valor de cada variável.",
    stepsImage:
      "O visualizador mostra um fatorial recursivo. A linha atual, a pilha de chamadas e as variáveis mudam a cada passo.",
    project: "Execute um projeto com muitos arquivos",
    projectText:
      "Clique em Executar no arquivo que tem <code>main</code>. O Clover Notebook encontra os outros arquivos <code>.c</code> de que o programa precisa e faz a ligação. Aqui, 150 linhas de C desenham o único trevo da sorte em um campo.",
    projectImage:
      "Um projeto C com vários arquivos. Um clique em Executar o compila, e um padrão de trevos aparece ao lado do código.",
  },

  more: {
    title: "E tem mais",
    list: "Recursos",
    historyName: "Histórico",
    errorsName: "Erros",
    coverageName: "Cobertura",
    renameName: "Renomear",
    terminalName: "Terminal",
    librariesName: "Bibliotecas",
    filesName: "Arquivos",
    themesName: "Temas",
    githubText:
      "Abra um repositório, edite e faça commits sem sair da página. Você também pode receber alterações e resolver conflitos.",
    githubImage:
      "Um repositório do GitHub é aberto. Depois de uma edição, uma mensagem de commit é escrita e o arquivo vai para a main.",
    history: "Histórico",
    historyText:
      "Cada alteração de um arquivo fica na lista. Um clique traz de volta uma versão anterior, e a atual continua na lista.",
    historyImage:
      "Uma cor muda no código. No painel Histórico, um clique em uma linha anterior a restaura.",
    errors: "Erros claros",
    errorsText:
      "As mensagens do Clang aparecem na linha a que se referem, muitas vezes com a correção.",
    errorsImage:
      "Uma mensagem de erro aparece ao lado de uma linha com um nome escrito errado. O nome é corrigido e o programa roda.",
    coverage: "Cobertura de código",
    coverageText:
      "Veja quais linhas rodaram, quantas vezes, e quais seus testes deixaram de fora. Há um profiler no mesmo menu Executar.",
    coverageImage:
      "Depois de uma execução com cobertura, as linhas que rodaram ficam verdes e as que nunca rodaram, vermelhas.",
    rename: "Renomeie em todo lugar",
    renameText:
      "Pressione F2 em um nome. Você vê cada lugar que vai mudar, em todos os arquivos ligados, antes de qualquer mudança.",
    renameImage:
      "Uma função é renomeada. Uma janela lista seus seis usos em três arquivos antes de qualquer mudança.",
    terminal: "Um terminal que se move",
    terminalText:
      "Responda às perguntas do programa e depois encaixe o terminal, deixe-o flutuar ou envie-o para uma segunda tela.",
    terminalImage:
      "Um programa pede um nome no terminal. Depois, o terminal vai para a direita e flutua sobre o código.",
    libraries: "Bibliotecas com um clique",
    librariesText:
      "Procure na lista e adicione um include. Cada biblioteca tem um exemplo e sua documentação.",
    librariesImage:
      "Uma busca por SQLite no painel Bibliotecas. Um clique adiciona o include ao arquivo.",
    markdown: "Markdown como no GitHub",
    markdownText:
      "Visualize fórmulas, diagramas e tabelas, e salve o resultado em PDF.",
    markdownImage:
      "Um arquivo Markdown com uma fórmula, um diagrama e uma tabela, e depois seu texto.",
    files: "Muitos tipos de arquivo",
    filesText:
      "CSV abre como tabela e JSON como árvore. PDFs e imagens também abrem, e qualquer outro arquivo mostra seus bytes.",
    filesImage:
      "Uma tabela CSV, uma árvore JSON, uma imagem e os bytes de um arquivo binário, um após o outro.",
    themes: "Nove temas",
    themesText:
      "Eles são só pontos de partida. Você pode mudar todas as cores, então deixe o Clover Notebook exatamente como quiser.",
    themesImage: "O mesmo projeto em nove temas, um após o outro.",
  },

  custom: {
    title: "Seu C, do seu jeito",
    text: "Como em um aplicativo para desktop, você pode ajustar quase tudo.",
    standard: "Qualquer C, do C90 ao C17",
    standardText:
      "Escolha C90, C99, C11 ou C17, com ou sem as extensões GNU. Mude quando quiser.",
    build: "Sua compilação",
    buildText:
      "Escolha a otimização, os avisos, os argumentos do programa e por quanto tempo ele pode rodar.",
    workspace: "Seu espaço de trabalho",
    workspaceText:
      "Mova o terminal, mude cada cor e o tamanho do texto, ou adicione sua própria extensão em JavaScript.",
  },

  private: {
    title: "Seu código fica com você",
    text: "Os programas são compilados e executados no seu navegador, e seus arquivos são salvos ali enquanto você digita. Depois de compilar um programa, o Clover Notebook também funciona off-line.",
    github:
      "Seu código só sai do seu computador se você conectar sua própria conta do GitHub, para sincronizar espaços de trabalho em um repositório privado ou fazer commits nos seus projetos.",
  },

  libraries: {
    title: "Mais de 20 bibliotecas, já incluídas",
    text: `SQLite, raylib<a class="star" href="#subset" aria-label="Nota sobre raylib">*</a>, SDL<a class="star" href="#subset" aria-label="Nota sobre SDL3">*</a>, redes neurais: escreva o <code>#include</code> e clique em Executar. Não há nada para instalar nem ligar, e tudo roda no navegador.`,
    examples: "Exemplos de bibliotecas",
    part: "Uma parte das suas funções 2D",
    sqlite: "Um banco de dados",
    sqliteImage:
      "O terminal lista três plantas, da que tem menos folhas à que tem mais.",
    raylib: "Jogos e desenho em 2D",
    raylibImage:
      "Uma curva de quatro folhas em verde e azul, desenhada com círculos.",
    sdl: "Gráficos 2D",
    sdlImage: "Vinte barras verdes cujas alturas formam uma onda.",
    kann: "Redes neurais",
    kannImage: "Um gráfico das respostas da rede. Elas formam um coração.",
    miniaudio: "Som e efeitos",
    miniaudioImage: "Um player com o som “Four notes with an echo”.",
    stb: "Imagens",
    stbImage:
      "Um padrão de trevos. A metade direita é uma gravura em quatro tons de cinza.",
    games: "Jogos e interfaces",
    gamesText: "microui para janelas e botões, raymath para vetores e matrizes",
    signals: "Sinais e música",
    signalsText:
      "KISS FFT para frequências, TinySoundFont para instrumentos e MIDI",
    data: "Dados e testes",
    dataText:
      "cJSON, stb_ds para arrays e tabelas hash, Unity para testes unitários",
    own: "Feitas para o Clover Notebook",
    ownText:
      "Pequenos cabeçalhos que mostram gráficos, imagens e sons, ou calculam estatísticas",
    note: `<span class="star">*</span> raylib e SDL3 são subconjuntos: cobrem uma parte das suas funções 2D no navegador. <a href="https://github.com/clover-notebook/web-ide-libraries/blob/main/docs/README.md">Leia a documentação de cada biblioteca</a>`,
  },

  sponsor: {
    frame: "patrocinador nº 1",
    custom:
      "Seu espaço pode ser feito para a sua marca: arte ASCII que mostra quem você é e o que você faz.",
    title: "Seu nome poderia crescer aqui",
    text: "O Clover Notebook é gratuito para todos. Os patrocinadores ajudam a pagar o site e tudo o que o faz crescer, e ganham um lugar bem aqui.",
    first: `Ninguém patrocinou o projeto ainda: é a sua hora de <em class="shine">brilhar</em>.`,
    try: "Veja como fica o seu nome",
    name: "Seu nome",
    button: "Ser o primeiro patrocinador",
  },

  about: {
    hello: "Oi, eu sou o Simon e ensino programação em C.",
    reason:
      "Quando você ensina C todos os dias, dá um certo trabalho achar uma configuração que funcione para todo mundo, em qualquer computador, potente ou não. Foi isso que me levou a criar o Clover Notebook.",
    ai: "Já aviso: usei ferramentas de IA (Claude e ChatGPT) para construir este projeto inteiro. Um projeto desse tamanho é uma loucura para um desenvolvedor sozinho. Mas espero que isso não impeça você de usá-lo.",
    use: "Ele pode ser muito bom para aprender, para seus próprios projetos, para desafios, para tudo. Não serve só para aprender: você pode usá-lo como qualquer IDE. Eu também uso, nos meus próprios projetos em C.",
    free: "É totalmente gratuito e de código aberto, sob a licença MIT, então faça com ele o que quiser. E se quiser ajudar, será muito bem-vindo!",
    more: "Mais sobre por que eu o criei",
    ide: "A IDE on-line",
    libraries: "As bibliotecas C e sua documentação",
    page: "Esta página e suas animações ASCII",
    issues: "Issues",
    issuesText: "Relate um bug ou sugira uma ideia",
    credits: `Ele é feito com Clang e LLVM, WASI libc, CodeMirror, React e Lucide, entre outros. As licenças estão nos <a href="https://ide.clover-notebook.net/third-party/notices.txt">avisos de terceiros</a>.`,
  },

  editions: {
    list: "Edições",
    desktop: "<strong>Desktop</strong> Em breve",
    website: "<strong>Site</strong> Disponível",
    version: "Versão",
    app: "Um aplicativo próprio",
    appText:
      "O Clover Notebook para desktop será um aplicativo separado, escrito em Rust. Ele é para o que um navegador não consegue fazer, como threads e acesso direto ao seu computador.",
    none: "Nenhuma ainda",
    noDate:
      "Ainda não há data. Quando houver uma primeira versão, você vai escolhê-la aqui.",
    until: "Até lá",
    untilText:
      "Você pode instalar o site como aplicativo. No Chrome ou no Edge, abra o Clover Notebook e use o botão de instalação na barra de endereço. Ele ganha janela e ícone próprios.",
    online: "A IDE completa, no seu navegador",
    latest: "Mais recente, on-line",
    first: "0.2.0, 23 de dezembro de 2026",
    onlineText:
      "Sempre a versão mais nova, sem instalação e sem conta. Funciona nas versões atuais do Chrome, Edge e Firefox.",
    firstText:
      "O primeiro lançamento, em um ZIP de 35 MB. Ele nunca muda, então você sempre pode voltar a ele. Descompacte-o e inicie um pequeno servidor web na pasta:",
    firstOpen:
      "Depois abra <code>http://localhost:8000</code>. O login com o GitHub só funciona no site oficial.",
    download: "Baixar 0.2.0",
    inside: "O que há nesta versão",
    expect: "O que esperar",
    run: "<strong>Primeira execução:</strong> o compilador é baixado uma vez, cerca de 29 MB. Depois disso, também dá para compilar off-line.",
    install:
      "<strong>Como aplicativo:</strong> no Chrome ou no Edge, o botão de instalação na barra de endereço dá a ele uma janela própria.",
    files:
      "<strong>Seus arquivos</strong> ficam no seu navegador. Exporte um ZIP ou conecte o GitHub para guardar uma cópia em outro lugar.",
    limits:
      "<strong>Limites do navegador:</strong> threads, sinais e acesso direto ao hardware não estão disponíveis.",
  },

  story: {
    title: "Por que eu criei o Clover Notebook",
    text: "Eu ensino programação em C, e uso muitos programas para isso todos os dias. Um dia pensei: seria ótimo ter tudo em um só lugar, em qualquer computador.",
    notebook: "Por que existe um notebook",
    notebookText:
      "Um notebook pode ter a pergunta, o código para completar e a verificação, tudo em um só arquivo. Foi por isso que eu o criei: você pode escrever exercícios para outras pessoas ou aprender por conta própria.",
    exercise: `Este está pronto para experimentar: <a href="{{root}}exercise.ccnb" download>baixe o exercício</a> e abra-o no Clover Notebook.`,
    exerciseImage:
      "Um notebook com um exercício. Uma função é completada e, depois de Executar tudo, as três verificações abaixo dizem que está correta.",
    learning: "Ainda vale a pena aprender",
    learningText:
      "Hoje em dia, não precisamos mais escrever grandes projetos à mão. Eu ainda acho muito interessante aprender a programar, e um pequeno notebook é um bom lugar para começar.",
    developer: "Um desenvolvedor, com IA",
    developerText:
      "Por enquanto, sou só eu. Claude e ChatGPT são as ferramentas que permitem a uma única pessoa criar uma IDE inteira, e eu uso o resultado nos meus próprios desafios em C.",
    next: "O que vem depois",
    nextText:
      "Um aplicativo para desktop, escrito em Rust, vai se juntar ao site. Ele é para o que um navegador não consegue fazer.",
    desktop: "Sobre o aplicativo para desktop",
  },

  contact: {
    title: "Diga oi",
    text: "Quer patrocinar o Clover Notebook ou tem uma pergunta? Escreva para mim, em inglês ou em francês.",
    program: "Execute este código para ver meu endereço de e-mail.",
    issues: `Para um bug ou uma ideia, <a href="https://github.com/clover-notebook/website-ide/issues">abra uma issue no GitHub</a>, onde outras pessoas também podem encontrá-la.`,
    run: "Executar",
    copy: "Copiar",
  },

  script: {
    useDark: "Usar o tema escuro",
    useLight: "Usar o tema claro",
    pause: "Pausar as animações",
    play: "Retomar as animações",
    copied: "Copiado",
    selected: "Selecionado, agora copie",
    scenes: {
      logo: "O logo",
      clover3d: "Trevo em 3D",
      butterfly: "Borboleta",
      flower: "Flor",
      dandelion: "Dente-de-leão",
      fern: "Samambaia",
      bird: "Pássaro de papel",
      globe: "Hello, world",
      chip: "Processador",
      tunnel: "Túnel de código",
      tree: "Recursão",
      rain: "Chuva de código",
      title: "Clover Notebook",
      night: "Vaga-lumes",
      gears: "Engrenagens",
      terminal: "Terminal",
      sorting: "Quicksort",
      waves: "Ondas",
      vines: "Plantas",
      falling: "Chuva de trevos",
      meadow: "Colinas",
    },
  },
};
