// The game library. To add a game, add one entry to this list.
//   id          short name used in the page address (#/play/<id>)
//   title       name shown on the cabinet
//   url         where the game is hosted
//   description what the game is about
//   players     how many can play, e.g. "2-10"
//   equipment   what you need to play, e.g. "Phone Only!"
//   tagline     optional short version shown on the cabinet (falls back to description)
//   rules       the steps shown when the cabinet is tapped open ("HOW TO PLAY")
//   thumb       optional cover art, e.g. "thumbnails/monkey-madness.webp"
//               (without one, the cabinet screen shows the game's name)
//   embed       false if the game won't run inside the hub (opens in a new tab instead)
//   bar         false hides the hub's top bar (EXIT, FULLSCREEN, NEW TAB) while the game
//               is open, so the game fills the screen. The game must then offer its own
//               way back by sending the hub a message: { type: "par-dee-on:exit" }
const GAMES = [
  {
    id: "top-of-the-dome",
    title: "Top of the Dome",
    url: "https://top-of-the-dome.vercel.app",
    players: "2-10",
    equipment: "Phone Only!",
    description: "Identify the word on your forehead using clues from your teammates.",
    thumb: "thumbnails/top-of-the-dome.webp",
    bar: false,
    rules: [
      "Hold the phone on your forehead with the screen facing your friends.",
      "Your friends describe or act out the word without saying it.",
      "Tilt the phone down when you get it (CORRECT!). Tilt it up to skip.",
      "Get as many as you can before time runs out.",
      "No motion sensor? Tap buttons show up instead.",
    ],
  },
  {
    id: "monkey-madness",
    title: "Monkey Madness",
    url: "https://monkey-madness-gamma.vercel.app",
    players: "4-10",
    equipment: "Phone Only!",
    description:
      "A party word-guessing game for two teams. The Apex gets their team to guess the word or phrase on the card using only one-syllable words. Use a longer word and the other team's Bonker hits BONK!",
    tagline: "Two teams. One-syllable words only. Slip up and get BONKed!",
    thumb: "thumbnails/monkey-madness.webp",
    rules: [
      "Split into two teams. Each turn, one player is the Apex. Rotate the Apex every turn.",
      "Only the Apex and one player from the other team (the Bonker) look at the screen.",
      "The Apex gets their team to say the card's word using only one-syllable words. No gestures, \"sounds like\", spelling, or saying part of the word.",
      "Each card scores once: +1 for the word or +3 for the phrase.",
      "The Bonker hits BONK! the moment the Apex uses a word of two or more syllables. Skipping costs the same penalty.",
      "Highest score after the last turn wins.",
    ],
  },
  {
    id: "backwords",
    title: "Backwords",
    url: "https://backwords-nine.vercel.app",
    players: "1-8",
    equipment: "Noise Cancelling Headphones (Nice to have)",
    description:
      "Say a secret word, hear it backward, then copy the backward sound. Your team plays your copy in reverse and guesses the word.",
    thumb: "thumbnails/backwords.webp",
    rules: [
      "Pick one player to give the clue. Everyone else on the team looks away.",
      "Reveal the secret word and record yourself saying it the normal way.",
      "Listen to it played backward, then record yourself copying that backward sound as closely as you can.",
      "Hand the phone to your team. They play your copy flipped back around and shout out their guesses.",
      "Basic scoring: 3 points for a guess after one listen, 2 after replays. Timed and Advanced scoring are in the settings.",
      "Playing alone? Try Solo practice mode.",
    ],
  },
  {
    id: "outlawed",
    title: "Outlawed",
    url: "https://taboo-alpha.vercel.app",
    players: "4-10",
    equipment: "Phone Only!",
    description:
      "A fast-paced party game for two teams. Get your team to guess the wanted word without saying it or any of the five outlawed words.",
    rules: [
      "Split into two teams, set the round length and rules, and pick your decks.",
      "On your turn, pass the device to your team's Clue Giver and tap I'm Ready! to start the timer.",
      "Describe the word on the card without saying it or any of the five outlawed words below it.",
      "Tap ✓ when your team guesses it (+1), T if an outlawed word slips out (penalty), or ↷ to skip (limited free skips).",
      "When time runs out, the device passes to the other team. Highest score after the last round wins.",
    ],
    thumb: "thumbnails/outlawed.webp",
  },
  {
    id: "super-speech",
    title: "Super Speech",
    url: "https://bubble-trouble-gold.vercel.app",
    players: "4-10",
    equipment: "Phone Only!",
    description:
      "A superhero party game for one shared phone. Read scrambled phrases out loud until the real phrase pops out (KNOW EYE DEER = NO IDEA), while The Silencer tries to sabotage you.",
    tagline: "Crack the phrase. Save the day.",
    rules: [
      "Split into two Hero Leagues. Each turn, one player is the Lead Hero and holds the phone.",
      "The Lead Hero reads the scrambled phrase out loud. Again. And again.",
      "The rest of the team, the Sidekicks, shout guesses until the real phrase pops out.",
      "Tap POW! when you crack it (1 Hero Point), OOPS! for a wrong guess, or RETREAT! to skip.",
      "Classic Missions: 3 phrases in 90 seconds, with a speed bonus for cracking all 3. The rival league can steal the ones you missed. First to 30.",
      "Rapid Fire: crack as many as you can in 60 seconds. First to 50.",
      "Superpowers and Silencer strikes can pop up between phrases. Ties go to a Final Showdown.",
    ],
    thumb: "thumbnails/super-speech.webp",
  },
];
