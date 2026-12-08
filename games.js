// The game library. To add a game, add one entry to this list.
//   id          short name used in the page address (#/play/<id>)
//   title       name shown on the card
//   url         where the game is hosted
//   description one line shown on the card
//   thumb       optional path to a screenshot, e.g. "thumbnails/monkey-madness.png"
//   thumbFit    "contain" shows the whole thumbnail (good for very wide images);
//               the space around it is filled with `colors`. Default crops to fill.
//   colors      two colors for the card art when there is no thumbnail
//   emoji       shown on the card art when there is no thumbnail
//   embed       false if the game won't run inside the hub (opens in a new tab instead)
const GAMES = [
  {
    id: "top-of-the-dome",
    title: "Top of the Dome",
    url: "https://top-of-the-dome.vercel.app",
    description: "Get your head in the game.",
    thumb: "thumbnails/top-of-the-dome.webp",
    colors: ["#ff6b6b", "#7b2ff7"],
    emoji: "🏟️",
  },
  {
    id: "monkey-madness",
    title: "Monkey Madness",
    url: "https://monkey-madness-gamma.vercel.app",
    description:
      "A party word-guessing game for two teams. The Apex gets their team to guess the word or phrase on the card using only one-syllable words. Use a longer word and the other team's Bonker hits BONK!",
    thumb: "thumbnails/monkey-madness.webp",
    colors: ["#f9d423", "#2ecc71"],
    emoji: "🐒",
  },
  {
    id: "backwords",
    title: "Backwords",
    url: "https://backwords-nine.vercel.app",
    description: "Add a one-line description here.",
    thumb: "thumbnails/backwords.png",
    thumbFit: "contain",
    colors: ["#250c32", "#191734"],
    emoji: "🔤",
  },
  {
    id: "taboo",
    title: "Taboo",
    url: "https://taboo-alpha.vercel.app",
    description: "Add a one-line description here.",
    colors: ["#ff9a3c", "#d7263d"],
    emoji: "🤐",
  },
];
