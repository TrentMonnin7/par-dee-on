# Par-Dee-On

A library of my web games. Each game is deployed separately on Vercel; this site is the hub that lists them and lets you play them in one place.

## Adding a game

Add an entry to `games.js`. To use a screenshot instead of the emoji card art, put an image in `thumbnails/` and set `thumb`. If a game won't load inside the hub, set `embed: false` and its card opens the game in a new tab.

## Running it locally

It's a static site with no build step. Open `index.html` in a browser, or run:

```bash
npx serve .
```

## Deploying

Import this repo in Vercel (Add New → Project). There are no settings to change.
