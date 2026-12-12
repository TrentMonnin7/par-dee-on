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
const GAMES = [
  {
    id: "top-of-the-dome",
    title: "Top of the Dome",
    url: "https://top-of-the-dome.vercel.app",
    players: "2-10",
    equipment: "Phone Only!",
    description: "Identify the word on your forehead using clues from your teammates.",
    thumb: "thumbnails/top-of-the-dome.webp",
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
    id: "masked-meanings",
    title: "Masked Meanings",
    url: "https://bubble-trouble-gold.vercel.app",
    players: "2-10",
    equipment: "Phone Only!",
    description:
      "A superhero party game for one shared phone. Read scrambled phrases out loud until the real phrase pops out (KNOW EYE DEER = NO IDEA), while The Silencer tries to sabotage you.",
    tagline: "Crack the phrase. Save the day.",
    rules: [
      "Split into two Hero Leagues. Each turn, one player is the Lead Hero and holds the phone.",
      "The Lead Hero reads the scrambled phrase out loud. Again. And again.",
      "The rest of the team, the Sidekicks, shout guesses until the real phrase pops out.",
      "Tap POW! when you crack it (1 Hero Point), OOPS! for a wrong guess, or RETREAT! to skip.",
      "Classic Missions: 5 phrases in 60 seconds, with a speed bonus for cracking all 5. The rival league can steal the ones you missed. First to 30.",
      "Rapid Fire: crack as many as you can in 60 seconds. First to 50.",
      "Superpowers and Silencer strikes can pop up between phrases. Ties go to a Final Showdown.",
    ],
    thumb: "thumbnails/masked-meanings.webp",
  },
  {
    id: "behind-curtain-one",
    title: "Behind Curtain One",
    url: "https://behind-curtain-one.vercel.app",
    players: "4+",
    equipment: "Phone Only!",
    description:
      "A 1970s TV game show for two teams on one shared phone. Both Clue Givers see the same secret word, then take turns giving one-word clues until a Guesser cracks it.",
    tagline: "One word. One guess. Big points.",
    rules: [
      "Split into two teams. Each team has a Clue Giver and a Guesser; bigger teams take turns in those seats.",
      "Both Clue Givers see the same secret word while the Guessers look away.",
      "The starting team's Clue Giver says exactly one word, and their Guesser gets one spoken guess.",
      "Wrong? The other team gives a different one-word clue and gets one guess. Teams keep alternating, and Guessers can use clues from both teams.",
      "No parts of the answer, spelling, initials, gestures or sounds. The host taps Correct or Incorrect.",
      "Each round starts at 10 points. Every miss knocks off a point, and a correct guess wins what's left. Ten misses and nobody scores.",
      "First team to the winning score (15, 25 or 50) wins. Roles swap and the other team starts each new round.",
    ],
    thumb: "thumbnails/behind-curtain-one.webp",
  },
];
