# Texts, languages and search engines

## Change a text

Pages hold names such as `{{hero.title}}`, and `languages/en.js` holds the English text. Change it in the other languages too. The tests find a missing text, link or tag, but not a translation that has become outdated.

## Change the words of the title

The first one is in `hero.title` and the others are in `script.words`, as many in each language. Keep them about as long as the first, because the longest one decides where the line breaks. `site/words.js` shows the change like code completion in the IDE, and its first lines hold the times.

## Add a language

Copy `languages/en.js`, translate it and list it in `languages/index.js`. For another alphabet, check the fonts in `site/style.css`. In a language written from right to left, set `direction` to `rtl`. Use `margin-inline-start` and the like in the styles instead of left and right, so that they turn around.

## How the language is chosen

English is at the root and every other language in its folder, such as `/fr/`. An English address opens in the language chosen in the menu before, or else in the first language of the browser that the website has. An address with a language always shows that language. Links to the IDE carry it on as `?lang=fr`. The clips, the pictures of the app and the exercise are in English.

## How search engines find it

`build.js` writes `robots.txt` and `sitemap.xml`, which lists every page in every language, so a new page needs nothing else. After publishing, `announce.js` tells Bing, Yandex, Naver and others through [IndexNow](https://www.indexnow.org) which pages changed. Starting the workflow by hand sends all of them. Google doesn't take part. **Never remove or change `site/googlebc82584e4de55747.html`**, even if it looks unused: it shows Google who owns the website, and without it the access to Search Console ends. The titles and descriptions that Google shows are under `meta` in each language.

---

[All guides](../README.md#work-on-it)
