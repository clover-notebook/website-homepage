# How the website is made

It is plain HTML, CSS and JavaScript. `build.js` puts the texts of each language into the pages and writes everything into `dist/`. The only package, `marked`, reads the Markdown of the documentation during the build.

```sh
npm ci
node build.js                              # with Node.js 24
python3 -m http.server --directory dist    # then open http://localhost:8000
node --test
```

## Where everything is

| Path                                  | What it holds                                          |
| ------------------------------------- | ------------------------------------------------------ |
| `pages/index.html`, `site/main.js`    | The home page, about Clover Notebook as a whole        |
| `pages/desktop.html`                  | The desktop app: downloads, news and what is in it     |
| `pages/web-ide.html`                  | The web IDE: versions, news, privacy and libraries     |
| `pages/get.html`                      | Leads old links to one of these two pages              |
| `pages/story.html`                    | About the project: why it exists, and the P.S.         |
| `pages/contact.html`                  | The contact page: email, bugs, schools and sponsors    |
| `pages/support.html`, `site/costs.js` | What the project costs, donations and sponsors         |
| `site/prices.js`                      | Those costs, for the page, its picture and calculator  |
| `site/contact.js`                     | Shows how to get in touch, but not to spam bots        |
| `pages/extension.html`                | The page of each extension for another editor          |
| `pages/github-button.html`            | The GitHub button of both editions, with its stars     |
| `pages/academy.html`                  | Only leads old links on                                |
| `site/schools.js`, `site/schools.css` | The form for schools, which writes an email            |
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
| `site/menu.js`                        | The menu of pages on small screens                     |
| `site/style.css`                      | The look of all pages                                  |
| `site/page.js`                        | What all pages share: scenes, theme, speed and buttons |
| `site/pictures.js`                    | The clips and pictures, in the theme that is shown     |
| `site/ascii/scenes/`                  | The ASCII animations, one module each                  |
| `site/ascii/forms.js`                 | Round shapes for scenes, lit and turned in space       |
| `site/ascii/strokes.js`               | Lines, balls and ropes for scenes that draw flat       |
| `site/ascii/stage.js`                 | Plays scenes in an element, only while it is on screen |
| `site/ascii/later.js`                 | Calculates large shapes in small steps, ahead of time  |
| `site/ascii/planter.js`               | The pot filled with the costs, and its clover          |
| `site/ascii/milk.js`                  | The bottle of milk beside it                           |
| `site/ascii/catFood.js`               | The box of cat food between them                       |
| `site/ascii/sponsor.js`               | The sponsor's place, which shows any name              |
| `site/ascii/led.js`                   | The wave behind the words of a button                  |
| `site/words.js`                       | The last word of the title, edited like code           |
| `site/slider.js`                      | The endless row of features, which can be dragged      |
| `site/clips.js`                       | Loads a clip and reads how long it lasts               |
| `site/camera.js`, `site/cameras.js`   | Comes closer in a clip, and where to in each one       |
| `site/news.js`, `site/news.css`       | The updates, on the home page and in both editions     |
| `site/desktopNews.js`                 | The news about the desktop app                         |
| `site/stars.js`                       | The stars of a repository, asked from GitHub           |
| `site/status/index.html`              | What works and today's use of Cloudflare, not linked   |
| `site/tabs.js`                        | Tabs, for the library examples                         |
| `site/theme.js`                       | Light and dark: the system's, or the visitor's choice  |
| `site/media/`                         | The clips as animated WebP, each with a still picture  |
| `recording/`                          | Films the clips in the real app, see updates.md        |
| `examples/clover-render/`             | The C project in the clips                             |
| `examples/libraries/`                 | The library examples on the page                       |

## Publish

Every push to `main` runs the tests, builds the website and publishes `dist/` with GitHub Pages. Browsers keep files for ten minutes, so `versions.js` adds a version to the address of every script and style in `dist/`. Otherwise a new page could run with older scripts. This needs **Settings → Pages → Source → GitHub Actions** once. The custom domain is set on the same page.

---

[All guides](../README.md#work-on-it)
