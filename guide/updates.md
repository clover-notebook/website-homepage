# Versions, news and pictures

## Add a version

Add an `<option>` to the version list in `pages/web-ide.html` and an element with the matching `data-version`, newest first. Then change the number beside "Ready to use" in `pages/index.html`; a test compares the two. `releaseZip` in `build.js` is the download of the newest one, and `editions.copy` in each language names it.

## Add a version of the desktop app

Change `desktopVersion` in `build.js`, from which every download link comes, the number beside the desktop app in `pages/index.html`, `editions.appVersion` in each language and the sizes in `pages/desktop.html`. Then add its news, see [Announce something](#announce-something). A test compares the numbers. The warnings of Windows and macOS are `editions.startWindows` and `startMac`: remove them once they are no longer true. The picture `desktop.webp` is the released app at 1680 × 1050, in both themes.

## Announce something

The updates of the online IDE need nothing here. `site/news.js` reads them from `ide.clover-notebook.net/updates.json`, which every build of website-ide writes, so they appear as soon as the IDE is published. For the desktop app, add an entry at the top of `site/desktopNews.js`. The home page shows the newest one of the app and the two newest of the web IDE. Updates are in English in every language, as in the IDE. Their drawings use the classes and colors in `site/news.css`, a copy of `banner.css` in website-ide.

## Replace a clip

The clips are filmed from the real app, by the scripts in `recording/`. What happens in each one is in `recording/clips.js`. You need a clone of website-ide that is built (`npm ci`, `npm run build`), one of clover-libraries, whose files the GitHub clip opens, and Python with Pillow:

```sh
export CLOVER_LIBRARIES=../clover-libraries
node recording/record.js ../website-ide /tmp/pictures github   # films both themes
python3 recording/join.py /tmp/pictures github                 # writes the files
```

Leave out the names to make all clips. `CHROMIUM_PATH` can name a Chromium, and `THEMES=dark` films only one theme to try something.

- **Follow what happens.** Start with the whole window, so that people know where they are. Come close just before something happens, stay for the click and what follows, such as a download, then go back a little to show the result. `stage.go` brings the camera and the pointer to a place and clicks, `stage.focus` comes close to a place without a click, and `stage.look` names an exact view. Each click gets a ring, which `join.py` draws. The page moves it, not the file: `join.py` writes its path to `site/cameras.js`, and `site/camera.js` follows it.
- **Keep it calm.** A movement takes about one and a half to two seconds, longer for a longer way, and never comes closer than 2.8 times. The camera only moves when the action does, and leaves time to read after each step.
- **Keep it light.** Aim for less than 800 KB. Scrolling costs the most, so scroll little.

A clip needs four files, which `join.py` writes: `name.webp`, `name-light.webp`, and `name-still.webp` and `name-light-still.webp` for people who avoid motion. Look at a new clip in a browser too, because Pillow shows some mistakes in a file differently. Change its description in every language when it shows something else. The clip about the themes shows the whole window and is not made by these scripts. The picture of the whole window (`window`) is 1680 × 1050 and needs no still. The clips `desktop-memory` and `desktop-notebook` come from the README of desktop-ide, in `docs/pictures/readme/`. The slider moves on when a clip ends, so clips in it should last about 6 to 20 seconds, up to 30 for one that shows something step by step.

## Change a library example

Run it in Clover Notebook first, then change both `examples/libraries/` and the page. A test compares them. The picture of its result is `library-….webp`, 786 × 524 in both themes.

## The extensions for other editors

The home page shows an icon for each, which leads to its page, `pages/extension.html` filled with what `extensions` in `build.js` says. People download them from the releases of website-ide. For a new version, change `extensionsVersion` in `build.js`, from which every link comes, and the sizes beside the files there, but only once the release is online. The screenshots are 1200 × 750 and show the real extensions, which are in `editors/` of website-ide. Only VS Code has one for each theme.

## The icons of the extensions

Each maker has its own rules, so read them before you change one.

- **CLion:** the [brand guidelines of JetBrains](https://www.jetbrains.com/company/brand/) allow the real icon to show that something works with CLion. It must stay as it is, without effects or animation, with a link to jetbrains.com and the words in `iconCredits` in `build.js`.
- **Visual Studio Code:** [Microsoft](https://code.visualstudio.com/brand) doesn't allow its icon to promote an extension. So ours is the symbol of the Extensions view in VS Code, from [Codicons](https://github.com/microsoft/vscode-codicons) (CC BY 4.0). That package has the logo too, but its license leaves logos out.
- **Code::Blocks:** the real icon, from its source code (GPL v3). We found no rules about it.

## Set up sponsoring

Donations and sponsors are on `pages/support.html`. There is no sponsor yet, so its section with the id `sponsor` invites the first one, and its button leads to `contact.html`. Once GitHub Sponsors is ready, replace the "Soon" and the text of "Make a donation" with its button. `story.html#sponsor`, which the IDE links to, and `#sponsor` on the home page lead to this section, so keep its id.

## Change what the project costs

The amounts are in `site/prices.js`, in euros for one year. French, German, Spanish and Italian show euros, and all others show dollars, converted with the `rate` there, so update it now and then. The texts, the bars, the layers of the pot (`site/ascii/planter.js`) and the calculator for a gift all follow them. The milk is an extra beside them and never in the total. Apple's fee is only planned: once it is paid, add it to `prices` there and to `layers` in `site/costs.js`, and change `support.applePrice` and `support.scale` in each language.

---

[All guides](../README.md#work-on-it)
