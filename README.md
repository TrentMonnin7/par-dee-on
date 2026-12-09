# Par-Dee-On

A library of my web games. Each game is deployed separately on Vercel; this site is the hub that lists them and lets you play them in one place.

## Adding a game

Add an entry to `games.js`. Put its cover art in `thumbnails/` and set `thumb` (square or 3:2 images fit the cabinet screen best); the cabinets have no title strip, so use art that shows the game's name; without art the screen shows the name in pixel text. If a game won't load inside the hub, set `embed: false` and its cabinet opens the game in a new tab.

## Running it locally

It's a static site with no build step. Open `index.html` in a browser, or run:

```bash
npx serve .
```

## Deploying

Import this repo in Vercel (Add New → Project). There are no settings to change.

## Music

`audio/system-initialization.mp3` plays after the visitor presses START on the boot screen (browsers block sound until a click). It pauses while a game is open, and the ♪ MUSIC button in the corner turns it on or off; the choice is remembered. The boot screen shows once per browser session. Clicking PLAY makes an arcade button click sound (generated in the browser, no file), unless the visitor turned the sound off.
