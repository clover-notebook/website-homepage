# The documentation of the libraries

## Update the documentation

It is written in the repositories of the libraries, [clover-libraries](https://github.com/clover-notebook/clover-libraries) and [web-ide-libraries](https://github.com/clover-notebook/web-ide-libraries). Change it there, then run `node docs/update.js`, which copies the newest version, records its commit and adds the new programs to `docs/examples.json`. The IDE reads that list at `clover-notebook.net/examples.json` and runs only these programs without asking first, so never add one by hand. To try a branch first, run `node docs/update.js clover-libraries=name-of-the-branch`. A new library also needs a line in `docs/pages.js`. The reference is in English in every language.

## What the documentation looks like in Markdown

A title such as `# plot.h: Charts`, then a paragraph that says what the library does. Tables whose first column links to a function (``[`plot`](#plot)``) or shows its declaration fill the list of functions. Every C program with a `main` gets a **Try it** button, so an example must be complete. The button opens `https://ide.clover-notebook.net/#name=…&code=…`, with the program in base64url. A picture for each theme goes in `<picture>`, as on GitHub, and must be WebP.

---

[All guides](../README.md#work-on-it)
