export default {
  locale: "zh-CN",
  name: "简体中文",
  direction: "ltr",

  meta: {
    home: "Clover Notebook · 免费 C/C++ IDE，在线版与桌面版",
    homeDescription:
      "Clover Notebook 是一款免费、开源的 C 和 C++ IDE。可以在浏览器中直接使用，无需安装，也可以作为应用在 Windows、macOS 和 Linux 上使用。支持从 C90 到 C23、从 C++98 到 C++26 的所有版本。",
    homeShort: "一款免费开源的 C 和 C++ IDE，可在浏览器中使用，也有桌面应用。",
    desktop: "适用于 Windows、macOS 和 Linux 的 Clover Notebook",
    desktopDescription:
      "下载 Clover Notebook 应用：适用于 Windows、macOS 和 Linux 的免费开源 C 和 C++ IDE，内含编译器、调试器和笔记本。",
    web: "Clover Notebook 在线版 · 浏览器中的 C/C++ IDE",
    webDescription:
      "在浏览器中编写、编译和运行 C 和 C++，带有笔记本、调试器和 20 多个库。免费，无需安装，也无需账号。",
    story: "关于项目 · Clover Notebook",
    storyDescription:
      "为什么会有 Clover Notebook：C 和 C++ 所需的一切集中在一处，任何电脑都能用，还有适合做练习的笔记本。",
    contact: "联系我们 · Clover Notebook",
    contactDescription:
      "如何联系 Clover Notebook 团队：提问、报告错误，或以学校或赞助者的身份写信给我们。",
    support: "支持 Clover Notebook",
    supportDescription:
      "制作 Clover Notebook 需要哪些花费，以及一笔捐款、一份赞助或一颗星如何帮助它保持免费。",
    academy: "Clover Academy · 用 Clover Notebook 学习 C 语言",
    academyDescription:
      "即将推出的 Clover Academy：免费的 C 语言课程，每一章都有讲解、练习和视频，还有多个级别的认证。",
    docs: "库文档 · Clover Notebook",
    docsDescription:
      "为 Clover Notebook 编写的 C 和 C++ 库的每个函数，配有可在浏览器中运行的完整示例。",
  },

  bar: {
    skip: "跳到正文",
    toTop: "Clover Notebook，回到页面顶部",
    toHome: "Clover Notebook，首页",
    pages: "页面",
    menu: "菜单",
    about: "关于",
    desktop: "桌面版",
    web: "网页版",
    docs: "文档",
    project: "项目",
    support: "支持",
    language: "语言",
    start: "开始编程",
  },

  foot: {
    contact: "联系我们",
    license: "MIT 许可证",
    top: "回到顶部",
  },

  hero: {
    title: '<span class="word">重新定义</span> C/C++',
    text: "Clover Notebook 是一款免费开源的 C/C++ IDE，可在浏览器中使用，也可安装到电脑上。它内置代码编辑器、Clang 编译器、终端、笔记本和 20 多个库。在线使用无需安装，也可以下载适用于 Windows、macOS 和 Linux 的应用。",
    download: "下载",
    speed: "动画速度",
    slowest: "最慢的动画",
    slower: "较慢的动画",
    normal: "正常速度",
    next: "下一个动画",
  },

  how: {
    title: "一切准备就绪",
    tools: "工具一应俱全",
    toolsText:
      "编译器、调试器、终端和笔记本从一开始就有，还有 20 多个库，点击一下即可添加。",
    yours: "你的代码属于你",
    yoursText:
      "程序在你自己的电脑上编译和运行，离线也可以。只有当你选择同步或推送时，代码才会离开你的电脑。",
    where: "用浏览器，或用应用",
    whereText:
      "两者都能打开相同的笔记本和项目。可以通过私有 GitHub 仓库让它们保持同步。",
    image: "代码旁边的程序结果：一片三叶草图案，其中有一株明亮的四叶草。",
  },

  get: {
    title: "获取 Clover Notebook",
    frameDesktop: "桌面",
    frameWebsite: "网站",
    desktop: '桌面应用 <span class="tag now">现已可用</span>',
    desktopText:
      "适用于 Windows、macOS 和 Linux，用 Rust 编写。安装后，编译器、调试器和笔记本即可使用。",
    stars: "星标：",
    more: "了解更多",
    website: `网页版 <span class="tag now">现已可用</span>`,
    websiteText:
      "完整的 IDE，支持当前版本的 Chrome、Edge 和 Firefox。始终保持最新，无需安装。",
    versions: "版本与详情",
  },

  editors: {
    title: "在你最喜欢的 IDE 中使用 C/C++ 笔记本！",
    text: "想继续使用自己的 IDE？安装我们的扩展，在那里也能运行你的笔记本。",
    for: "适用于 {{editor.name}} 的 Clover Notebook",
    others: "用于其他编辑器",
    release: `请查看<a href="{{extensionsRelease}}">测试过的内容</a>，<a href="https://github.com/clover-notebook/website-ide/issues">如果遇到问题，请告诉我们</a>。`,
    install: "如何安装",
    vscode:
      "用起来和 VS Code 中的其他笔记本一样。可以使用你自己的 GCC 或 Clang，没有编译器时也可以使用内置的编译器。",
    vscodeImage: "VS Code 中的 C 笔记本，有两个代码单元格，下方是一条波形图。",
    clion:
      "使用你在 CLion 中配置的工具链运行单元格，并在你输入时显示建议和错误。",
    clionImage: "CLion 中的 C 笔记本，有两个代码单元格，下方是一条波形图。",
    codeblocks:
      "在标签页中打开笔记本，使用你熟悉的编译器和按钮。支持 Windows 和 Linux。",
    codeblocksImage:
      "Code::Blocks 中的 C 笔记本，有多个代码单元格，下方是一张有四条曲线的图表。",
    typing: "输入时的帮助",
    typingText: "建议、参数和错误直接显示在单元格中。",
    files: "你的项目文件",
    filesText: "单元格可以包含项目的头文件，也可以读取其中的数据文件。",
    charts: "图表、图片和声音",
    chartsText: "程序显示的一切都会出现在单元格下方。",
    stays: "变量会保留",
    staysText: "每个单元格都从上一个结束的地方继续。",
    vscodeNeeds: "适用于电脑上的 VS Code，不支持浏览器版本。",
    clionNeeds: "适用于 CLion 2026.3 及更高版本。",
    codeblocksNeeds: "适用于 Windows 和 Linux 上的 Code::Blocks 25.03。",
    vscodeInstall: `在 VS Code 中打开<b lang="en" dir="ltr">Extensions</b>，点击<b lang="en" dir="ltr">…</b>，选择<b lang="en" dir="ltr">Install from VSIX…</b>，然后选择下载的文件。`,
    clionInstall: `在 CLion 中依次打开<b lang="en" dir="ltr">Settings</b>和<b lang="en" dir="ltr">Plugins</b>，点击齿轮图标，选择<b lang="en" dir="ltr">Install Plugin from Disk…</b>，然后选择 ZIP 文件，无需解压。`,
    codeblocksInstall: `在 Code::Blocks 中依次打开<b lang="en" dir="ltr">Plugins</b>和<b lang="en" dir="ltr">Manage plugins…</b>，选择<b lang="en" dir="ltr">Install new</b>，然后选择下载的文件。在 Linux 上或没有管理员权限时，请先取消勾选<b lang="en" dir="ltr">Install system-wide</b>。`,
  },

  news: {
    title: "新功能",
    all: "所有新功能",
    older: "显示更早的更新",
    english: "更新内容以英文撰写。",
    failed: `目前无法加载更新内容。你也可以在<a href="{{ide}}">在线 IDE</a> 的起始页查看。`,
  },

  features: {
    title: "Clover Notebook 能做什么",
    notebook: "C 和 C++ 笔记本",
    notebookText:
      "在同一份文档中记录笔记、代码和运行结果。代码可以逐个单元格运行。修改数值后，重新运行该单元格即可更新图表。",
    notebookCells:
      "<strong>单元格共享变量，</strong>因此你可以在已运行的内容上继续。",
    notebookCharts:
      "<strong>图表、图片和声音</strong>会出现在生成它们的代码下方。",
    notebookFile:
      "<strong>一个文件</strong>保存文字、代码和图表，随时可以分享。",
    notebookImage:
      "一个笔记本，包含文字、一个 C 单元格和一张画着六株三叶草的图表。修改一个数字后，单元格再次运行，叶子变多了。",
    steps: "一步一步跟踪程序",
    stepsText: "向前或向后回放一次运行，查看调用栈和每个变量的值。",
    stepsImage:
      "可视化工具正在回放一个递归阶乘。当前行、调用栈和变量随每一步变化。",
    project: "运行包含许多文件的项目",
    projectText:
      "在包含 <code>main</code> 的文件上点击“运行”。Clover Notebook 会找到程序需要的其他 <code>.c</code> 文件并完成链接。这里，150 行 C 代码画出了草地里唯一的幸运四叶草。",
    projectImage:
      "一个包含多个文件的 C 项目。点击“运行”后完成编译，代码旁边出现三叶草图案。",
  },

  more: {
    title: "还有更多",
    list: "功能",
    historyName: "历史记录",
    errorsName: "错误",
    coverageName: "覆盖率",
    renameName: "重命名",
    terminalName: "终端",
    librariesName: "库",
    filesName: "文件",
    themesName: "主题",
    githubText:
      "打开仓库、编辑并提交，全程不用离开 Clover Notebook。你还可以获取更改并解决冲突。",
    githubImage:
      "打开一个 GitHub 仓库。编辑之后写下提交信息，文件被提交到 main。",
    history: "历史记录",
    historyText:
      "文件的每次更改都会列出。点击一下即可恢复早先的版本，而当前版本仍留在列表中。",
    historyImage:
      "代码中的一个颜色被修改。在“历史记录”面板中点击较早的一行，颜色就恢复了。",
    errors: "清晰的错误信息",
    errorsText: "Clang 的提示会显示在对应的代码行上，往往还附带修复方法。",
    errorsImage:
      "一行代码中的名称拼写错误，旁边出现了错误信息。改正名称后，程序开始运行。",
    coverage: "代码覆盖率",
    coverageText:
      "看看哪些行运行过、运行了多少次，以及测试漏掉了哪些行。同一个“运行”菜单里还有性能分析器。",
    coverageImage: "以覆盖率模式运行后，运行过的行为绿色，从未运行的行为红色。",
    rename: "跨文件重命名",
    renameText:
      "将光标放在符号名上，按 F2 即可在确认前预览所有相关文件中的改动。",
    renameImage:
      "正在重命名一个函数。更改之前，一个窗口列出了它在三个文件中的六处使用。",
    terminal: "可移动的终端",
    terminalText:
      "直接在终端中回答程序的问题。需要更多空间时，把终端移到第二块屏幕上。",
    terminalImage: "程序在终端中询问名字。随后终端移到右侧，并浮在代码上方。",
    libraries: "一键添加库",
    librariesText: "找到一个库，点击一下即可添加。每个库都附有示例。",
    librariesImage:
      "在“库”面板中搜索 SQLite。点击一下，就把它的 include 加入文件。",
    markdown: "与 GitHub 一样的 Markdown",
    markdownText: "预览公式、图表和表格，并把结果保存为 PDF。",
    markdownImage:
      "一个包含公式、图表和表格的 Markdown 文件，随后是它的源文本。",
    files: "多种文件类型",
    filesText:
      "CSV 以表格打开，JSON 以树形打开。PDF 和图片也能打开，其他任何文件都会显示其字节内容。",
    filesImage: "依次显示 CSV 表格、JSON 树、图片和二进制文件的字节。",
    themes: "多种主题",
    themesText:
      "它们只是预设。每种颜色都可以更改，让 Clover Notebook 完全变成你想要的样子。",
    themesImage: "同一个项目依次以九种主题显示。",
  },

  custom: {
    title: "按需配置 C 和 C++",
    text: "就像桌面应用一样，几乎一切都可以由你设置。",
    standard: "选择语言标准",
    standardText:
      "可选 C90 到 C23 的 C，或 C++98 到 C++26 的 C++，可带或不带 GNU 扩展，随时都能切换。",
    build: "你的构建",
    buildText: "选择优化级别、警告、程序参数，以及程序最长可以运行多久。",
    workspace: "你的工作区",
    workspaceText: "移动终端，更改每种颜色和文字大小。",
  },

  private: {
    title: "你的代码留在你手中",
    text: "程序在你的浏览器中编译和运行，文件也会在你输入时保存在那里。Clover Notebook 构建过一次程序后，就能离线使用。",
    github:
      "只有当你连接自己的 GitHub 账号，通过私有仓库同步工作区或向自己的项目提交代码时，代码才会离开你的电脑。",
  },

  libraries: {
    title: "20 多个库，已经就绪",
    text: `SQLite、raylib<a class="star" href="#subset" aria-label="关于 raylib 的说明">*</a>、SDL3<a class="star" href="#subset" aria-label="关于 SDL3 的说明">*</a>、神经网络：写下 <code>#include</code>，点击“运行”即可。无需安装或链接，一切都在浏览器中运行。`,
    examples: "库的示例",
    part: "其 2D 函数的一部分",
    sqlite: "数据库",
    sqliteImage: "终端列出三种植物，按叶子数量从少到多排列。",
    raylib: "2D 游戏与绘图",
    raylibImage: "一条由圆点绘成的蓝绿色四叶曲线。",
    sdl: "2D 图形",
    sdlImage: "二十根绿色的柱子，高度构成一道波浪。",
    kann: "神经网络",
    kannImage: "神经网络答案的图表，构成一颗心。",
    miniaudio: "声音与音效",
    miniaudioImage: "一个播放器，声音名为“Four notes with an echo”。",
    stb: "图片",
    stbImage: "三叶草图案，右半部分是只有四种灰度的版画效果。",
    games: "游戏与界面",
    gamesText: "microui 用于窗口和按钮，raymath 用于向量和矩阵",
    signals: "信号与音乐",
    signalsText: "KISS FFT 用于频率分析，TinySoundFont 用于乐器和 MIDI",
    data: "数据与测试",
    dataText: "cJSON，stb_ds 用于数组和哈希表，Unity 用于单元测试",
    own: "专为 Clover Notebook 编写",
    ownText: "小巧的头文件，用来显示图表、图片和声音，或计算统计数据",
    note: `<span class="star">*</span> 在浏览器中，Clover Notebook 支持 raylib 和 SDL3 的部分 2D 函数。<a href="docs/">阅读每个库的文档</a>`,
  },

  academy: {
    title: `Clover Academy <span class="tag">即将推出</span>`,
    text: "用 Clover Notebook 学习 C 语言的地方，你也可以直接在 IDE 中学习。之后会加入 C++。目前仍在筹备中，还没有上线日期。",
    planned: "计划内容",
    course: "<strong>主课程：</strong>免费，每一章都有讲解、练习和视频。",
    path: "<strong>自己的路线：</strong>各章会像电子游戏里的技能树一样相连。学完一章，就会解锁以它为基础的章节。",
    certification:
      "<strong>认证：</strong>你还可以获得多个级别的认证。每个级别都需付费解锁。",
  },
  tree: {
    title: "我们计划中的技能树",
    text: "这是主要章节的预览。学完一章，就会解锁以它为基础的章节。在学院开放之前，内容仍可能调整。",
    notice: "即将推出：目前尚未开放",
    beginner: "初级",
    intermediate: "中级",
    expert: "专家",
    certificate: "认证：可选，需付费",
    chapters: {
      firstPrograms: "第一批程序",
      decisions: "判断与循环",
      functions: "函数",
      arrays: "数组",
      text: "文本",
      pointers: "指针",
      bits: "位与数字",
      structures: "结构体",
      options: "带选项的程序",
      memory: "动态内存",
      dataStructures: "数据结构",
      files: "文件",
      projects: "更大的项目",
      modernC: "现代 C",
      fastC: "高速 C",
      finalProject: "最终项目",
    },
  },

  // The contact form for schools, on the page of the academy.
  schools: {
    link: "学校请看：联系我们",
    title: "致学校",
    text: "Clover Academy 尚未开放，但学校现在就可以写信给 Clover Notebook 团队。告诉我们你希望为学生准备什么，我们会通过电子邮件回复。",
    school: "你的学校",
    name: "学校名称",
    nameHint: "如果列表中出现，请直接选择；否则输入名称即可。",
    country: "国家或地区",
    choose: "请选择",
    town: "城市",
    web: "网站",
    optional: "选填",
    you: "你",
    person: "姓名",
    role: "职务",
    teacher: "教师",
    department: "系主任或部门负责人",
    head: "校领导",
    office: "行政或采购",
    student: "学生或家长",
    other: "其他",
    email: "电子邮箱",
    emailHint: "如果有学校邮箱，请使用学校邮箱，这能证明确实是你本人。",
    wish: "你的需求",
    students: "学生人数",
    when: "何时开始？",
    whenHint: "例如：2027年9月",
    message: "留言",
    messageHint: "最好用英语，其他语言也可以。",
    privacy:
      "在你自己发送邮件之前，任何内容都不会离开此页面。你填写的内容只用于回复你。",
    prepare: "生成邮件",
    ready: "邮件已准备好",
    send: "请用你填写的邮箱发送，这样才能收到回复。",
    open: "在我的邮件应用中打开",
    copy: "复制文本",
  },

  docs: {
    title: "库文档",
    text: "每个函数都用完整的程序来讲解。点击<strong>试一试</strong>，即可在在线 IDE 中打开程序，然后运行并修改它。",
    search: "查找函数",
    none: "没有这个名称的函数。",
    own: "专为 Clover Notebook 编写",
    ownText:
      "小巧的开源 C 库。它们已内置在 IDE 中，在其他任何 C 或 C++ 程序里也同样可用。",
    browser: "浏览器中的 raylib 和 SDL3",
    browserText: "IDE 自带这两个库的精简版本。以下是目前可用的函数。",
    others: "IDE 中的其他库",
    othersText: "它们由各自的作者提供文档。每个链接都会打开官方页面。",
    standard: "标准 C",
    list: "库",
    english: "参考内容以英文撰写。",
    source: "在 GitHub 上编辑此页",
    try: "试一试",
    tryTitle: "在 Clover Notebook 中打开此程序",
    read: "阅读文档",
  },

  support: {
    page: "支持这个项目",
    title: "对你免费，制作却并不免费",
    text: "Clover Notebook 免费且开源。但维持它仍然需要钱，还有大量时间。来看看这些都花在哪里，以及你可以怎样帮忙。",
    help: "看看如何帮忙",
    costs: "一年要花多少钱",
    costsText:
      "让 Clover Notebook 继续成长，每年大约需要 {{price.total}}。点一下某一层或三叶草，看看它是什么。",
    total: "一年的费用",
    extra: "另加 {{price.milk}}，因为我对牛奶上瘾",
    milk: "牛奶",
    milkText:
      "有些开发者靠咖啡运行，而我对牛奶上瘾，它的花费比所有 AI 还多。这是我自己的额外开销，所以没有算进总数。",
    scale:
      "每一层都按比例绘制。所有金额都是一年的大致数字。Apple 的费用还在计划中，所以没有算进总数。金额由欧元换算而来。",
    domain: "域名和邮箱",
    domainText:
      "clover-notebook.net 每年都要续费。大家在那里找到网站和在线 IDE，你的邮件也会送到那里。",
    apple: "Apple 开发者计划",
    applePrice: "{{price.apple}}，计划中",
    appleText:
      "应用要在 Mac 上打开而不出现警告，Apple 就要求加入这个计划。我们还没有加入，你的支持能帮我们实现。",
    ai: "AI（Claude、ChatGPT、Gemini）",
    aiText:
      "它们和我一起编写并测试代码，让一个人也能做出完整的 IDE。订阅费用合计最高可达 {{price.ai}}。",
    time: "时间",
    timePrice: "无价",
    timeText:
      "它不在花盆里，而是它让三叶草生长：编写、测试、修复，然后从头再来。",
    ways: "三种帮忙的方式",
    donateFrame: "捐款",
    donate: "捐一笔款",
    soon: "即将推出",
    donateText:
      "一点小钱，一次或每月都可以。我们正在为此准备 GitHub Sponsors，按钮就会出现在这里。",
    sponsorFrame: "赞助",
    sponsor: "成为赞助者",
    sponsorText:
      "适合公司、学校和任何想被看到的人。你的名字会以 ASCII 艺术的形式出现在这个页面上。",
    sponsorButton: "看看你的名字",
    freeFrame: "免费",
    free: "免费帮忙",
    freeText:
      "在 GitHub 上给我们一颗星、报告一个错误，或者告诉朋友。不花一分钱，却很有帮助。",
    cloudflare: "Cloudflare",
    cloudflareText: "它运行着用于登录的小服务器，以及用于账户的服务器。",
    gift: "一笔捐款能支付什么？",
    more: "有了你的支持，Clover Notebook 可以一次又一次地变得更好，并为所有人支付更多免费服务。我们的梦想是与最大的公司并驾齐驱，而且人人都能使用。",
    optional: "这完全是自愿的。",
    optionalText:
      "没有人必须捐款。如果你想支持一个开源项目，那就捐。但如果你负担不起，或者这会让你陷入困境，请千万不要捐。",
  },

  sponsor: {
    frame: "赞助者 #1",
    custom: "你的展示位可以为你的品牌定制：用 ASCII 艺术展现你是谁、在做什么。",
    title: "你的名字可以在这里生长",
    text: "Clover Notebook 对所有人免费。赞助者帮助支付网站以及让它不断成长的各项费用，并在这里获得一席之地。",
    first: `还没有人赞助过这个项目，现在是你<em class="shine">闪耀</em>的时刻。`,
    try: "看看你的名字的效果",
    name: "你的名字",
    button: "成为第一位赞助者",
  },

  about: {
    hello: "嘿，我是 Simon，教 C 语言编程。",
    reason:
      "每天教 C 语言，要找到一套适合所有人、在任何电脑上都能用的环境，不管电脑性能强不强，还真有点头疼。这就是我做 Clover Notebook 的原因。",
    ai: "我借助 AI 工具 Claude 和 ChatGPT 来开发它。有了它们，一个人也能做出完整的 IDE。",
    free: "它完全免费、开源，采用 MIT 许可证，所以你想怎么用都可以。如果你想帮忙，非常欢迎！",
    ide: "在线 IDE",
    app: "桌面应用",
    libraries: "C 语言库及其文档",
    page: "本页面及其 ASCII 动画",
    issues: "Issues",
    issuesText: "报告错误或提出想法",
    credits: `它使用了 Clang 和 LLVM、WASI libc、CodeMirror、React、Lucide 等项目。它们的许可证见<a href="https://ide.clover-notebook.net/third-party/notices.txt">第三方声明</a>。`,
  },

  editions: {
    list: "版本类型",
    version: "版本",
    app: "独立的应用",
    appText:
      "安装后，编译器、调试器和笔记本即可使用，添加库只需点一下按钮。程序直接在你的电脑上运行，可以使用处理器的所有核心。它免费、开源，用 Rust 编写。",
    appVersion: "0.1.0，2026 年 12 月 29 日",
    appImage: "打开了一个 C++ 项目的桌面应用。程序已在代码下方的终端中运行。",
    windowsNeeds: "Windows 10 或 11，64 位",
    macNeeds: "macOS 12 或更高版本，Apple 芯片和 Intel",
    linuxNeeds:
      "64 位：.deb 用于 Ubuntu 和 Debian，.rpm 用于 Fedora 和 openSUSE，.tar.xz 用于其他系统",
    firstStart: "首次启动",
    startWindows:
      "<strong>Windows</strong> 会显示警告，因为应用尚未签名。请选择<b>更多信息</b>，再选择<b>仍要运行</b>。如果开启了智能应用控制（Smart App Control），它会阻止安装。",
    startMac:
      "<strong>macOS</strong> 也会显示警告。请选择<b>系统设置 &gt; 隐私与安全性 &gt; 仍要打开</b>。",
    startLinux:
      "<strong>Linux：</strong>.deb 和 .rpm 软件包还会安装系统的编译器和调试器。",
    problem:
      '<strong>遇到问题？</strong><a href="https://github.com/clover-notebook/desktop-ide/issues">在 GitHub 上告诉我们</a>。',
    inApp: "应用的内容",
    memory: "指针，终于看得见",
    memoryText:
      "录制一次运行，一步一步地看程序的内存被画出来。错过了什么，就退回去再看。",
    memoryImage:
      "桌面应用中逐步播放一个 C 程序。代码旁边，内存中出现由箭头连接的小船链表，随后又被释放。",
    cells: "项目中的笔记本",
    cellsText:
      "单元格可以使用项目中的代码和库。改一个值，重新运行单元格，看看会发生什么。",
    cellsImage:
      "桌面应用中的 C++ 笔记本画出一个分形。改动一个数字并重新运行单元格后，分形变成了另一种形状。",
    appCode:
      "<strong>支持 C 和 C++ 的所有版本</strong>，从 C90 到 C23，从 C++98 到 C++26。",
    appProjects:
      "<strong>你的项目：</strong>支持 CMake、Make 和 Meson，没有构建文件也可以。",
    appDebugger:
      "<strong>完整的调试器</strong>，还能画出程序的内存，并提供测试、覆盖率和性能分析。",
    appLibraries:
      "<strong>一键添加库：</strong>raylib、SQLite、Dear ImGui 等。",
    appFiles:
      "<strong>与网站相同的笔记本</strong>。可以通过私有 GitHub 仓库让两边保持同步。",
    appUpdates: "<strong>更新：</strong>有新版本时应用会提醒你，由你自己安装。",
    online: "完整的 IDE，就在你的浏览器中",
    latest: "最新版，在线",
    second: "0.3.0，2026 年 12 月 29 日",
    secondText:
      "截至当天的全部功能，包括 C++、C23 和调试器，40 MB 的 ZIP 文件。它永远不变，所以你随时可以回来使用。解压后，在它的文件夹中启动一个小型 Web 服务器：",
    downloadSecond: "下载 0.3.0",
    first: "0.2.0，2026 年 12 月 23 日",
    onlineText:
      "始终是最新版本，无需安装，也无需账号。支持当前版本的 Chrome、Edge 和 Firefox。",
    firstText:
      "第一个发布版本，35 MB 的 ZIP 文件。它永远不变，所以你随时可以回来使用。解压后，在它的文件夹中启动一个小型 Web 服务器：",
    firstOpen:
      "然后打开 <code>http://localhost:8000</code>。使用 GitHub 登录仅在官方网站上可用。",
    download: "下载 0.2.0",
    inside: "这个版本的内容",
    expect: "使用须知",
    versions:
      "<strong>支持 C 和 C++ 的所有版本：</strong>C90、C99、C11、C17 和 C23，以及 C++98 到 C++26，一键即可切换。",
    run: "<strong>首次运行：</strong>编译器只下载一次，约 29 MB。之后离线也能构建。",
    install:
      "<strong>把网站安装为应用：</strong>在 Chrome 或 Edge 中打开它，点击地址栏中的安装按钮。它会有自己的窗口，首次构建之后还可以离线使用。",
    copy: `<strong>保留自己的副本：</strong>下载 <a href="{{releaseZip}}">0.3 版</a>（40 MB 的 ZIP 文件）并自行托管。即使网站更新，它也永远不变。`,
    files:
      "<strong>你的文件</strong>保存在你的浏览器中。导出 ZIP 或连接 GitHub，即可在别处保留一份副本。",
    limits:
      "<strong>浏览器的限制：</strong>线程在一个处理器核心上轮流运行，不支持直接访问硬件。",
  },

  story: {
    page: "关于项目",
    title: "为什么会有 Clover Notebook",
    text: "在任何电脑上，无论性能高低，开始用 C 和 C++ 编程都应该很简单。所以，需要的一切都集中在一处。",
    notebook: "为什么有笔记本",
    notebookText:
      "一个笔记本把题目、待补全的代码和测试放在同一个文件里。可以为别人编写练习，也可以自己练习。",
    exercise: `这一个可以直接试用：<a href="{{root}}exercise.ccnb" download>下载练习</a>，然后在 Clover Notebook 中打开。`,
    exerciseImage:
      "一个带练习的笔记本。补全一个函数，点击“全部运行”后，下面的三项检查都显示正确。",
  },

  contact: {
    title: "打个招呼",
    text: "有问题，或者有话想对我们说？欢迎写信给 Clover Notebook 团队。最好用英语，其他语言也可以。",
    email: "通过电子邮件",
    program: "运行这段代码，即可获得我们的电子邮箱地址。",
    run: "运行",
    copy: "复制",
    bug: "错误或想法",
    bugText: "请在 GitHub 上提交 issue，这样其他人也能看到。",
    online: "在线 IDE",
    desktop: "桌面应用",
    schoolText:
      "告诉我们你希望为学生准备什么。填写一份简短的表单，即可生成邮件。",
    schoolForm: "打开表单",
    sponsorText: "先看看你在网站上的位置会是什么样子，再给我们发邮件。",
  },

  script: {
    // They take turns with the last word of `hero.title`.
    words: ["化繁为简", "全面升级", "重新构想", "自由畅写"],
    useDark: "使用深色主题",
    useLight: "使用浅色主题",
    pause: "暂停动画",
    play: "播放动画",
    copy: "复制",
    copied: "已复制",
    seeMore: "查看详情",
    selected: "已选中，请复制",
    gift: {
      ai: "你将支付 <b>{days}</b>的 <b>AI 费用</b>。",
      cloudflare: "你将支付 <b>{days}</b>的 <b>Cloudflare 费用</b>。",
      domain: "你将支付 <b>{days}</b>的<b>域名和邮箱费用</b>。",
    },
    milk: {
      sip: "喝一口",
      pour: "开一瓶新的",
      full: "新鲜牛奶！继续干活。",
      less: "嗯。刚才说到哪儿了？哦对，指针。",
      empty: "空了。现在是紧急情况。",
    },
    schools: {
      missing: "请填写：{field}",
      wrongEmail: "电子邮箱地址不完整。",
      wrongNumber: "请输入不小于 1 的整数。",
      ifNothing: "如果没有打开邮件，请复制文本并发送至",
      long: "文本较长，请在这里复制，然后粘贴到邮件中。地址是",
      longCopied: "文本较长，已为你复制。请粘贴到邮件中。地址是",
      sendTo: "发送至",
      paste: "（请在此粘贴复制的文本。）",
    },
    scenes: {
      logo: "标志",
      clover3d: "3D 四叶草",
      butterfly: "蝴蝶",
      flower: "花",
      dandelion: "蒲公英",
      fern: "蕨类",
      bird: "纸鸟",
      globe: "Hello, world",
      chip: "处理器",
      tunnel: "代码隧道",
      tree: "递归",
      rain: "代码雨",
      title: "Clover Notebook",
      night: "萤火虫",
      gears: "齿轮",
      terminal: "终端",
      sorting: "快速排序",
      waves: "波浪",
      vines: "植物",
      falling: "飘落的三叶草",
      meadow: "山丘",
      koi: "锦鲤池",
      dragonfly: "蜻蜓",
      ladybug: "瓢虫",
      mushrooms: "蘑菇",
      bonsai: "盆景",
      lotus: "莲花",
      balloon: "热气球",
      coffee: "咖啡",
      donut: "旋转甜甜圈",
      notebook: "笔记本",
      network: "神经网络",
      search: "搜索树",
      aurora: "北极光",
      cloverField: "金色四叶草",
      livingCode: "流动的代码",
      blackHole: "黑洞",
      glassClover: "玻璃四叶草",
      peacock: "孔雀",
      snowGlobe: "雪花球",
      laptop: "笔记本电脑",
      lanterns: "孔明灯",
      cap: "学士帽",
      skillTree: "技能树",
    },
  },
};
