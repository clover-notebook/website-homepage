<h1 align="center">The website of Clover Notebook</h1>

<a href="https://clover-notebook.net/">
  <picture>
    <source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="guide/pictures/website-dark-still.webp">
    <source media="(prefers-reduced-motion: reduce)" srcset="guide/pictures/website-light-still.webp">
    <source media="(prefers-color-scheme: dark)" srcset="guide/pictures/website-dark.webp">
    <img src="guide/pictures/website-light.webp" alt="The front door to Clover Notebook: clover-notebook.net, and all of its ASCII animations." width="100%">
  </picture>
</a>

<div align="center">

**Plain HTML, CSS and JavaScript. No framework.**<br>
Just a lot of tiny characters that move, and a door to a free C and C++ IDE.

<a href="https://clover-notebook.net/"><picture><source media="(prefers-color-scheme: dark)" srcset="guide/pictures/visit-dark.svg"><img src="guide/pictures/visit-light.svg" alt="Visit the website" height="48"></picture></a>

[Start coding](https://ide.clover-notebook.net/) · [Online IDE](https://github.com/clover-notebook/website-ide) · [Desktop app](https://github.com/clover-notebook/desktop-ide)

</div>

## What’s behind the door

- ✨ **ASCII art that plays along.** Lanterns, koi, black holes, all drawn with letters. Move the mouse over one.
- 🎬 **The real app, in motion.** Every clip is a recording of Clover Notebook, in light and dark.
- 📖 **[The documentation](https://clover-notebook.net/docs/)** of our libraries, with examples that open in the IDE with one click.
- 🌍 **11 languages,** with Arabic from right to left.

<picture>
  <source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="site/media/themes-still.webp">
  <source media="(prefers-reduced-motion: reduce)" srcset="site/media/themes-still.webp">
  <source media="(prefers-color-scheme: dark)" srcset="site/media/themes.webp">
  <img src="site/media/themes.webp" alt="The IDE changes from one theme to the next." width="100%">
</picture>

## Work on it

```sh
npm ci
node build.js                              # with Node.js 24
python3 -m http.server --directory dist    # then open http://localhost:8000
node --test
```

| I want to…                               | Read                                                             |
| ---------------------------------------- | ---------------------------------------------------------------- |
| Find a file, or publish                  | [How the website is made](guide/code.md)                         |
| Add a version, news, a clip or a sponsor | [Versions, news and pictures](guide/updates.md)                  |
| Change a text or add a language          | [Texts, languages and search engines](guide/texts.md)            |
| Draw an animation                        | [ASCII animations](guide/animations.md)                          |
| Update the documentation                 | [The documentation of the libraries](guide/documentation.md)     |
| Change the academy or the contact        | [The academy, schools and contact](guide/academy-and-contact.md) |

---

Under the [MIT License](LICENSE). The fonts have their own licenses in `site/fonts/`, and so do the [icons of the extensions](guide/updates.md#the-icons-of-the-extensions).
