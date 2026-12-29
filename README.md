# Clover Notebook home page

The page at [clover-notebook.net](https://clover-notebook.net/) that presents Clover Notebook, a C and C++ IDE for the browser and the desktop. The online IDE is at [ide.clover-notebook.net](https://ide.clover-notebook.net/), and its code is in [website-ide](https://github.com/clover-notebook/website-ide). The desktop app is in [desktop-ide](https://github.com/clover-notebook/desktop-ide).

## Work on it

It is plain HTML, CSS and JavaScript. `build.js` puts the texts of each language into the pages and writes everything into `dist/`. The only package, `marked`, reads the Markdown of the documentation during the build.

```sh
npm ci
node build.js                              # with Node.js 24
python3 -m http.server --directory dist    # then open http://localhost:8000
node --test
```

| Path                                  | What it holds                                          |
| ------------------------------------- | ------------------------------------------------------ |
| `pages/index.html`, `site/main.js`    | The home page                                          |
| `pages/get.html`                      | The Desktop and Website tabs, with their versions      |
| `pages/story.html`                    | About the project: why it exists, sponsors, contact    |
| `site/contact.js`                     | Shows how to get in touch, but not to spam bots        |
| `pages/extension.html`                | The page of each extension for another editor          |
| `pages/moved.html`                    | Leads from `contact.html`, an old address, to there    |
| `pages/academy.html`                  | The upcoming Clover Academy, at `/academy/`            |
| `site/schools.js`, `site/schools.css` | The form for schools there, which writes an email      |
| `site/schoolList.js`                  | Finds a school, and says whose email address it is     |
| `site/schools.txt`                    | Schools and their addresses, from `update-schools.js`  |
| `site/address.js`                     | The contact address for that form, put together late   |
| `pages/docs.html`                     | The list of all libraries and functions                |
| `pages/docs-library.html`             | The documentation of one library                       |
| `docs/`                               | Makes those pages from the Markdown of the libraries   |
| `docs/copy/`                          | That Markdown, copied. Never edit it here.             |
| `site/docs.js`                        | The search and the copy buttons of the documentation   |
| `pages/layout.html`                   | The header, footer and head of all pages               |
| `pages/redirect.js`                   | Opens the visitor’s language on the first visit        |
| `languages/`                          | Every text of the website, one file for each language  |
| `site/language.js`                    | The language menu                                      |
| `site/style.css`                      | The look of all pages                                  |
| `site/page.js`                        | What all pages share: scenes, theme, speed and buttons |
| `site/pictures.js`                    | The clips and pictures, in the theme that is shown     |
| `site/ascii/scenes/`                  | The ASCII animations, one module each                  |
| `site/ascii/forms.js`                 | Round shapes for scenes, lit and turned in space       |
| `site/ascii/stage.js`                 | Plays scenes in an element, only while it is on screen |
| `site/ascii/later.js`                 | Calculates large shapes in small steps, ahead of time  |
| `site/ascii/sponsor.js`               | The sponsor's place, which shows any name              |
| `site/ascii/led.js`                   | The wave behind the words of a button                  |
| `site/words.js`                       | The last word of the title, edited like code           |
| `site/slider.js`                      | The endless row of features, which can be dragged      |
| `site/clips.js`                       | Loads a clip and reads how long it lasts               |
| `site/news.js`, `site/news.css`       | The updates, on the home page and in both editions     |
| `site/desktopNews.js`                 | The news about the desktop app                         |
| `site/tabs.js`                        | Tabs, for the editions and the library examples        |
| `site/theme.js`                       | Light and dark: the system's, or the visitor's choice  |
| `site/media/`                         | The clips as animated WebP, each with a still picture  |
| `examples/clover-render/`             | The C project in the clips                             |
| `examples/libraries/`                 | The library examples on the page                       |

**Add a version:** add an `<option>` to the version list in `pages/get.html` and an element with the matching `data-version`, newest first. Then change the number beside "Ready to use" in `pages/index.html`; a test compares the two. `releaseZip` in `build.js` is the download of the newest one, and `editions.copy` in each language names it.

**Add a version of the desktop app:** change `desktopVersion` in `build.js`, from which every download link comes, the number beside the desktop app in `pages/index.html`, `editions.appVersion` in each language and the sizes in `pages/get.html`. Then add its news, see below. A test compares the numbers. The texts about the preview and the warnings of Windows and macOS are `editions.preview`, `startWindows` and `startMac`: remove them once they are no longer true. The picture `desktop.webp` is the released app at 1680 × 1050, in both themes.

**Announce something:** the updates of the online IDE need nothing here. `site/news.js` reads them from `ide.clover-notebook.net/updates.json`, which every build of website-ide writes, so they appear as soon as the IDE is published. For the desktop app, add an entry at the top of `site/desktopNews.js`. Updates are in English in every language, as in the IDE. Their drawings use the classes and colors in `site/news.css`, a copy of `banner.css` in website-ide.

**Change a text:** pages hold names such as `{{hero.title}}`, and `languages/en.js` holds the English text. Change it in the other languages too. The tests find a missing text, link or tag, but not a translation that has become outdated.

**Change the words of the title:** the first one is in `hero.title` and the others are in `script.words`, as many in each language. Keep them about as long as the first, because the longest one decides where the line breaks. `site/words.js` shows the change like code completion in the IDE, and its first lines hold the times.

**Move the academy to its own address:** `academy.clover-notebook.net` is planned. Every link to the academy is `academyLink` in `build.js`, so change it there. Keep a page at `/academy/` that leads to the new address.

**The form for schools:** nothing is sent by the website. The form writes an email, and the visitor sends it from their own app. `site/schools.txt` is JetBrains' open list of schools (MIT), with towns and websites from [ROR](https://ror.org) (CC0) for about half of them. It only helps to fill in the form and to see whether an email address belongs to the school. Many schools aren't in it, so never refuse one. `node update-schools.js` makes the file again: change the commits in it for newer lists. `school-places.js` decides which place belongs to a school, and leaves it out in doubt.

**Add a language:** copy `languages/en.js`, translate it and list it in `languages/index.js`. For another alphabet, check the fonts in `site/style.css`. In a language written from right to left, set `direction` to `rtl`. Use `margin-inline-start` and the like in the styles instead of left and right, so that they turn around.

**How the language is chosen:** English is at the root and every other language in its folder, such as `/fr/`. An English address opens in the language chosen in the menu before, or else in the first language of the browser that the website has. An address with a language always shows that language. Links to the IDE carry it on as `?lang=fr`. The clips, the pictures of the app and the exercise are in English.

**How search engines find it:** `build.js` writes `robots.txt` and `sitemap.xml`, which lists every page in every language, so a new page needs nothing else. After publishing, `announce.js` tells Bing, Yandex, Naver and others through [IndexNow](https://www.indexnow.org) which pages changed. Starting the workflow by hand sends all of them. Google doesn't take part. **Never remove or change `site/googlebc82584e4de55747.html`**, even if it looks unused: it shows Google who owns the website, and without it the access to Search Console ends. The titles and descriptions that Google shows are under `meta` in each language.

**Update the documentation:** it is written in the repositories of the libraries, [clover-libraries](https://github.com/clover-notebook/clover-libraries) and [web-ide-libraries](https://github.com/clover-notebook/web-ide-libraries). Change it there, then run `node docs/update.js`, which copies the newest version, records its commit and adds the new programs to `docs/examples.json`. The IDE reads that list at `clover-notebook.net/examples.json` and runs only these programs without asking first, so never add one by hand. To try a branch first, run `node docs/update.js clover-libraries=name-of-the-branch`. A new library also needs a line in `docs/pages.js`. The reference is in English in every language.

**What the documentation looks like in Markdown:** a title such as `# plot.h: Charts`, then a paragraph that says what the library does. Tables whose first column links to a function (``[`plot`](#plot)``) or shows its declaration fill the list of functions. Every C program with a `main` gets a **Try it** button, so an example must be complete. The button opens `https://ide.clover-notebook.net/#name=…&code=…`, with the program in base64url. A picture for each theme goes in `<picture>`, as on GitHub, and must be WebP.

**Add an animation:** write a module in `site/ascii/scenes/` like the others, list it in `site/ascii/scenes.js` and name it under `scenes` in each language. The top of the home page then plays it. To have it play in the space further down instead, add it to `lowerScenes` in the same file. No animation plays in both. `cap` and `skillTree` only play for the academy. Scenes only say how bright each character is and which color it has, so they need no canvas code. Most of a scene is green. `grid.js` has touches of gold, rose, sky and violet for the rest, and `effects.js` has water, stars and the light that runs over a picture.

**Let people play with an animation:** every animation reacts to the mouse or a finger. End `create` with `return playable(grid, draw, (seconds, taps) => { … })` and pick what suits the scene from `play.js`: something that turns (`createSpin`), comes to the hand (`createVisitor`), bends in the wind (`createAir`), or shows rings (`createRings`). All of them stay at zero while nobody plays, so the animation looks the same then. A scene with its own rules reads `grid.pointer`, as `lanterns` does. `touch.js` fills it from the mouse or a finger. Swiping up and down over a picture must keep scrolling the page, so only claim a finger with `grabs(x, y)` on something small that can be carried. An animation doesn't change while someone plays with it. `tests/play.test.js` plays with each of them.

**Set up sponsoring:** there is no sponsor yet, so the section with the id `sponsor` in `pages/story.html` invites the first one. Its button leads to the contact below it. Once GitHub Sponsors is ready, add a button for it beside that one. The IDE links to this section, so keep its id. The home page sends old links to `#sponsor` there.

**Never write the contact address** in this repository, not in a comment or a commit message either: spam bots search all of it. `pages/story.html` shows a C program that prints it, and `site/contact.js` reads the program once a visitor presses Run. To change the address, change the program and `site/address.js`, from which the form for schools gets it in the same way.

**Replace a clip:** record the real app at 1120 × 700 pixels in the Dark and Light themes, and keep each below about 400 KB. A clip needs four files: `name.webp`, `name-light.webp`, and `name-still.webp` and `name-light-still.webp` for people who avoid motion. The picture of the whole window (`window`) is 1680 × 1050 and needs no still. The slider moves on when a clip ends, so clips in it should last about 6 to 15 seconds.

**The extensions for other editors:** the home page shows an icon for each, which leads to its page, `pages/extension.html` filled with what `extensions` in `build.js` says. They are upcoming and have no links yet. Once people can install one, add its link there and change `soon`, `noDate` and `others` under `editors` in every language. The screenshots are 1200 × 750 and show the real extensions, which are in `editors/` of website-ide. Only VS Code has one for each theme.

**The icons of the extensions:** each maker has its own rules, so read them before you change one.

- **CLion:** the [brand guidelines of JetBrains](https://www.jetbrains.com/company/brand/) allow the real icon to show that something works with CLion. It must stay as it is, without effects or animation, with a link to jetbrains.com and the words in `iconCredits` in `build.js`.
- **Visual Studio Code:** [Microsoft](https://code.visualstudio.com/brand) doesn't allow its icon to promote an extension. So ours is the symbol of the Extensions view in VS Code, from [Codicons](https://github.com/microsoft/vscode-codicons) (CC BY 4.0). That package has the logo too, but its license leaves logos out.
- **Code::Blocks:** the real icon, from its source code (GPL v3). We found no rules about it.

**Change a library example:** run it in Clover Notebook first, then change both `examples/libraries/` and the page. A test compares them. The picture of its result is `library-….webp`, 786 × 524 in both themes.

`grid.js`, `leaf.js`, `math.js` and the scenes `vines`, `clover3d`, `falling` and `meadow` come from the loading screen of website-ide.

## Publish

Every push to `main` runs the tests, builds the website and publishes `dist/` with GitHub Pages. This needs **Settings → Pages → Source → GitHub Actions** once. The custom domain is set on the same page.

## License

[MIT](LICENSE). The fonts have their own licenses in `site/fonts/`, and so do the icons of the extensions, see above.
