# Clover Notebook home page

The page at [clover-notebook.net](https://clover-notebook.net/) that presents Clover Notebook, a C IDE that runs in the browser. The IDE itself is at [ide.clover-notebook.net](https://ide.clover-notebook.net/), and its code is in [website-ide](https://github.com/clover-notebook/website-ide).

## Work on it

The page is plain HTML, CSS and JavaScript in `site/`, with no build step and no packages.

```sh
cd site && python3 -m http.server   # then open http://localhost:8000
node --test                         # from the root, with Node.js 24
```

| Path                              | What it holds                                          |
| --------------------------------- | ------------------------------------------------------ |
| `site/index.html`, `site/main.js` | The home page                                          |
| `site/get.html`                   | The Desktop and Website tabs, with their versions      |
| `site/story.html`                 | Why Clover Notebook exists, with an exercise to try    |
| `site/contact.html`, `contact.js` | How to get in touch, without an address for spam bots  |
| `site/style.css`                  | The look of all pages                                  |
| `site/page.js`                    | What all pages share: scenes, theme, speed and buttons |
| `site/pictures.js`                | The clips and pictures, in the theme that is shown     |
| `site/ascii/scenes/`              | The ASCII animations, one module each                  |
| `site/ascii/stage.js`             | Plays scenes in an element, only while it is on screen |
| `site/ascii/sponsor.js`           | The sponsor's place, which shows any name              |
| `site/ascii/led.js`               | The wave behind the words of a button                  |
| `site/slider.js`                  | The endless row of features, which can be dragged      |
| `site/clips.js`                   | Loads a clip and reads how long it lasts               |
| `site/tabs.js`                    | Tabs, for the editions and the library examples        |
| `site/theme.js`                   | Light and dark: the system's, or the visitor's choice  |
| `site/media/`                     | The clips as animated WebP, each with a still picture  |
| `examples/clover-render/`         | The C project in the clips                             |
| `examples/libraries/`             | The library examples on the page                       |

**Add a version:** add an `<option>` to the version list in `site/get.html` and an element with the matching `data-version`, newest first. Then change the number beside "Ready to use" in `site/index.html`; a test compares the two. The desktop list has none yet.

**Change the header or footer:** they are written in each page. A test keeps them equal.

**Add an animation:** write a module in `site/ascii/scenes/` like the others and list it in `site/ascii/scenes.js`. The top of the page then plays it too. Scenes only say how bright each character is, so they need no canvas code.

**Set up sponsoring:** there is no sponsor yet, so the section with the id `sponsor` in `site/index.html` invites the first one. Its button leads to `site/contact.html`. Once GitHub Sponsors is ready, add a button for it beside that one. The IDE links to this section, so keep its id.

**Never write the contact address** in this repository, not in a comment or a commit message either: spam bots search all of it. `site/contact.html` shows a C program that prints the address, and `site/contact.js` puts the same pieces together once a visitor presses Run. Change both together.

**Replace a clip:** record the real app at 1120 × 700 pixels in the Dark and Light themes, and keep each below about 400 KB. A clip needs four files: `name.webp`, `name-light.webp`, and `name-still.webp` and `name-light-still.webp` for people who avoid motion. The pictures of the three steps (`step-…`) are 1120 × 840 and need no stills. The slider moves on when a clip ends, so clips in it should last about 6 to 15 seconds.

**Change a library example:** run it in Clover Notebook first, then change both `examples/libraries/` and the page. A test compares them. The picture of its result is `library-….webp`, 786 × 524 in both themes.

`grid.js`, `leaf.js`, `math.js` and the scenes `vines`, `clover3d`, `falling` and `meadow` come from the loading screen of website-ide.

## Publish

Every push to `main` runs the tests and publishes `site/` with GitHub Pages. This needs **Settings → Pages → Source → GitHub Actions** once. The custom domain is set on the same page.

## License

[MIT](LICENSE). The fonts have their own licenses in `site/fonts/`.
