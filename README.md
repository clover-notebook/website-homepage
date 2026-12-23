# Clover Notebook home page

The page at [clover-notebook.net](https://clover-notebook.net/) that presents Clover Notebook, a C IDE that runs in the browser. The IDE itself is at [ide.clover-notebook.net](https://ide.clover-notebook.net/), and its code is in [website-ide](https://github.com/clover-notebook/website-ide).

## Work on it

The page is plain HTML, CSS and JavaScript in `site/`, with no build step and no packages.

```sh
cd site && python3 -m http.server   # then open http://localhost:8000
node --test                         # from the root, with Node.js 24
```

| Path                                | What it holds                                          |
| ----------------------------------- | ------------------------------------------------------ |
| `site/index.html`, `site/style.css` | The text and the look                                  |
| `site/main.js`                      | Which scene plays where, the pictures and the buttons  |
| `site/ascii/scenes/`                | The ASCII animations, one module each                  |
| `site/ascii/stage.js`               | Plays scenes in an element, only while it is on screen |
| `site/ascii/led.js`                 | The wave behind the words of a button                  |
| `site/slider.js`                    | The row of features                                    |
| `site/theme.js`                     | Light and dark: the system's, or the visitor's choice  |
| `site/media/`                       | The clips as animated WebP, each with a still picture  |
| `examples/clover-render/`           | The C project in the clips                             |

**Add an animation:** write a module in `site/ascii/scenes/` like the others and list it in `site/ascii/scenes.js`. The top of the page then plays it too. Scenes only say how bright each character is, so they need no canvas code.

**Replace a clip:** record the real app at 1120 × 700 pixels in the Dark and Light themes, and keep each below about 400 KB. A clip needs four files: `name.webp`, `name-light.webp`, and `name-still.webp` and `name-light-still.webp` for people who avoid motion. The pictures of the three steps (`step-…`) are 1120 × 840 and need no stills.

`grid.js`, `leaf.js`, `math.js` and the scenes `vines`, `clover3d`, `falling` and `meadow` come from the loading screen of website-ide.

## Publish

Every push to `main` runs the tests and publishes `site/` with GitHub Pages. This needs **Settings → Pages → Source → GitHub Actions** once. The custom domain is set on the same page.

## License

[MIT](LICENSE). The fonts have their own licenses in `site/fonts/`.
