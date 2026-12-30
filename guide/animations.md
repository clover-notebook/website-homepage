# ASCII animations

## Add an animation

Write a module in `site/ascii/scenes/` like the others, list it in `site/ascii/scenes.js` and name it under `scenes` in each language. The top of the home page then plays it. To have it play on the page of the web IDE instead, add it to `lowerScenes` in the same file. No animation plays in both. Scenes only say how bright each character is and which color it has, so they need no canvas code. Most of a scene is green. `grid.js` has touches of gold, rose, sky and violet for the rest, and `effects.js` has water, stars and the light that runs over a picture. `strokes.js` has lines that follow their direction, shiny balls, ropes and a steady pace for anything with springs.

## Let people play with an animation

Every animation reacts to the mouse or a finger. End `create` with `return playable(grid, draw, (seconds, taps) => { … })` and pick what suits the scene from `play.js`: something that turns (`createSpin`), comes to the hand (`createVisitor`), bends in the wind (`createAir`), or shows rings (`createRings`). All of them stay at zero while nobody plays, so the animation looks the same then. A scene with its own rules reads `grid.pointer`, as `lanterns` does. `touch.js` fills it from the mouse or a finger. Swiping up and down over a picture must keep scrolling the page, so only claim a finger with `grabs(x, y)` on something small that can be carried. An animation doesn't change while someone plays with it. `tests/play.test.js` plays with each of them.

`grid.js`, `leaf.js`, `math.js` and the scenes `vines`, `clover3d`, `falling` and `meadow` come from the loading screen of website-ide.

---

[All guides](../README.md#work-on-it)
