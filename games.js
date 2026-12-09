// The game library. To add a game, add one entry to this list.
//   id          short name used in the page address (#/play/<id>)
//   title       name shown on the cabinet
//   url         where the game is hosted
//   description what the game is about
//   players     how many can play, e.g. "2-10"
//   tagline     optional short version shown on the cabinet (falls back to description)
//   thumb       optional cover art, e.g. "thumbnails/monkey-madness.webp"
//               (without one, the cabinet screen shows "NO SIGNAL")
//   marquee     [background, text] colors of the cabinet's title strip
//   embed       false if the game won't run inside the hub (opens in a new tab instead)
const GAMES = [
  {
    id: "top-of-the-dome",
    title: "Top of the Dome",
    url: "https://top-of-the-dome.vercel.app",
    players: "2-10",
    description: "Identify the word on your forehead using clues from your teammates.",
    thumb: "thumbnails/top-of-the-dome.webp",
    marquee: ["#ff2e97", "#ffffff"],
  },
  {
    id: "monkey-madness",
    title: "Monkey Madness",
    url: "https://monkey-madness-gamma.vercel.app",
    players: "4-10",
    description:
      "A party word-guessing game for two teams. The Apex gets their team to guess the word or phrase on the card using only one-syllable words. Use a longer word and the other team's Bonker hits BONK!",
    tagline: "Two teams. One-syllable words only. Slip up and get BONKed!",
    thumb: "thumbnails/monkey-madness.webp",
    marquee: ["#ffe600", "#15112a"],
  },
  {
    id: "backwords",
    title: "Backwords",
    url: "https://backwords-nine.vercel.app",
    players: "1-8",
    description:
      "Say a secret word, hear it backward, then copy the backward sound. Your team plays your copy in reverse and guesses the word.",
    thumb: "thumbnails/backwords.webp",
    marquee: ["#00f0ff", "#15112a"],
  },
  {
    id: "taboo",
    title: "Taboo",
    url: "https://taboo-alpha.vercel.app",
    players: "4-10",
    description: "Add a one-line description here.",
    marquee: ["#7cff4f", "#15112a"],
  },
];
