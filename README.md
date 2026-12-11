# Par-Dee-On

A library of my web games. Each game is deployed separately on Vercel; this site is the hub that lists them and lets you play them in one place.

## Adding a game

Add an entry to `games.js`. Put its cover art in `thumbnails/` and set `thumb` (square or 3:2 images fit the cabinet screen best); the cabinets have no title strip, so use art that shows the game's name; without art the screen shows the name in pixel text. If a game won't load inside the hub, set `embed: false` and its cabinet opens the game in a new tab. While a game is open, the hub shows only a small floating menu button in the top-left corner (EXIT, FULLSCREEN, NEW TAB), so the game gets the whole screen. A game can hide that button too while a round is being played by sending `window.parent.postMessage({ type: "par-dee-on:playing", playing: true }, "*")`, and bring it back with `playing: false`. Top of the Dome hides it from START GAME until the results screen.

## Running it locally

It's a static site with no build step. Open `index.html` in a browser, or run:

```bash
npx serve .
```

## Deploying

Import this repo in Vercel (Add New → Project). There are no settings to change.

## Music

`audio/system-initialization.mp3` plays after the visitor presses START on the boot screen (browsers block sound until a click). It pauses while a game is open, and the volume control in the sticky top bar sets it: tap or drag the 10 steps to set the level (which also sets the sound effects), or tap the speaker to mute. Both choices are remembered. The boot screen shows once per browser session. Clicking PLAY makes an arcade button click sound (generated in the browser, no file), unless the visitor turned the sound off.

## Arcade extras (`arcade.js`)

- **How many players?** Number buttons above the games. Games that don't fit the group dim and move to the end. The count comes from each game's `players` field (`"2-10"`, `"4+"` or `"3"`).
- **Random game.** Spins through the covers and lands on one that fits the chosen group size.
- **Attract mode.** After 45 seconds with no taps, keys or scrolling, the covers take turns on screen with INSERT COIN. Any tap ends it. It won't start while a game's rules are open.
- **Cheat code.** ← → ← → B A on a keyboard, or on a phone swipe left, right, left, right, then tap twice. It toggles a green PHOSPHOR MODE that also renames the hub to PAR-DION and swaps the music for `audio/par-dion-metal.mp3` (an original loop made for the hub), remembered until the code is entered again. Entering it also fires a laser show (strobe, sweeping beams and laser zaps); tap the PAR-DION title to fire another. The strobe stays under 3 flashes a second, and the strobe and beams are skipped when the device asks for reduced motion.
