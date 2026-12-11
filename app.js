const grid = document.getElementById("grid");
const library = document.getElementById("library");
const player = document.getElementById("player");
const frame = document.getElementById("frame");
const newTab = document.getElementById("newtab");

const NUMBER_WORDS = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];

// The cheat code (arcade.js) renames the hub to Par-Dion while it's on
const appName = () => (localStorage.getItem("pdo-phosphor") === "on" ? "Par-Dion" : "Par-Dee-On");

function el(tag, props = {}, children = []) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

function cabinet(game) {
  const external = game.embed === false ? { target: "_blank", rel: "noopener" } : {};
  const playHref = game.embed === false ? game.url : `#/play/${game.id}`;

  // the cover art shows the name, so the title is for screen readers only
  const title = el("h3", { className: "sr-only", textContent: game.title });

  const screen = el("a", { className: "screen", href: playHref, ariaLabel: `Play ${game.title}`, ...external });
  screen.append(
    game.thumb
      ? el("img", { src: game.thumb, alt: `${game.title} cover art` })
      : el("span", { className: "no-art", textContent: game.title.toUpperCase() })
  );

  const short = game.tagline || game.description || "";
  const blurb = el("p", { className: "blurb", textContent: short });

  // Tapping the cabinet opens its rules ("HOW TO PLAY")
  let rules = "";
  let toggle = "";
  if (game.rules?.length) {
    rules = el("div", { className: "rules", id: `rules-${game.id}`, hidden: true }, [
      el("h4", { textContent: "HOW TO PLAY" }),
      el("ol", {}, game.rules.map((rule) => el("li", { textContent: rule }))),
    ]);
    toggle = el("button", { className: "rules-toggle", type: "button", textContent: "HOW TO PLAY ▼" });
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-controls", rules.id);
  }

  const cab = el("article", { className: "cab" }, [
    title,
    el("div", { className: "bezel" }, [screen]),
    el("div", { className: "badges" }, [
      game.players ? el("p", { className: "badge players", textContent: `${game.players.replace("-", "–")} PLAYERS` }) : "",
      game.equipment ? el("p", { className: "badge gear", textContent: game.equipment.toUpperCase() }) : "",
    ]),
    blurb,
    toggle,
    rules,
    el("div", { className: "spacer-v" }), // pins PLAY to the bottom so cabinets line up
    el("a", { className: "play", href: playHref, textContent: "PLAY", ...external }),
  ]);

  if (rules) {
    const setOpen = (open) => {
      cab.classList.toggle("open", open);
      rules.hidden = !open;
      blurb.textContent = open ? game.description || short : short;
      toggle.textContent = open ? "CLOSE RULES ▲" : "HOW TO PLAY ▼";
      toggle.setAttribute("aria-expanded", String(open));
    };
    cab.addEventListener("click", (e) => {
      if (e.target.closest(".play, .screen")) return; // those start the game
      setOpen(!cab.classList.contains("open"));
    });
  }
  return cab;
}

// ---- Sound effects (made in the browser, no files) ----
let sfx;
const soundOn = () => localStorage.getItem("pdo-music") !== "off"; // off when they chose no sound
// the volume steps (1-10) set the sound effects too; 6 is the original loudness
const volumeLevel = () => Number(localStorage.getItem("pdo-volume")) || 6;
const sfxScale = () => volumeLevel() / 6;

function audio() {
  sfx ||= new (window.AudioContext || window.webkitAudioContext)();
  if (sfx.state === "suspended") sfx.resume();
  return sfx;
}

// one beep: a wave sliding from f0 to f1 Hz, starting `start` seconds from now
function tone(type, f0, f1, start, len, vol) {
  const ctx = audio();
  const t = ctx.currentTime + start;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(f0, t);
  if (f1 !== f0) osc.frequency.exponentialRampToValueAtTime(f1, t + len);
  gain.gain.setValueAtTime(vol * sfxScale(), t);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + len);
  osc.connect(gain).connect(ctx.destination);
  osc.start(t);
  osc.stop(t + len + 0.02);
}

// PLAY button: a clicky arcade button (plastic click + low thunk)
function clickSound() {
  if (!soundOn()) return;
  const ctx = audio();
  const now = ctx.currentTime;

  // the click: a tiny burst of high-passed noise
  const buf = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * 0.025), ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  const click = ctx.createBufferSource();
  const hp = ctx.createBiquadFilter();
  const clickGain = ctx.createGain();
  click.buffer = buf;
  hp.type = "highpass";
  hp.frequency.value = 2500;
  clickGain.gain.setValueAtTime(0.5 * sfxScale(), now);
  clickGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.025);
  click.connect(hp).connect(clickGain).connect(ctx.destination);
  click.start(now);

  // the thunk: two quick pitch drops
  tone("square", 220, 70, 0, 0.09, 0.3);
  tone("triangle", 140, 60, 0.005, 0.12, 0.4);
}

// a list of [frequency, delay] notes played as short square-wave blips
function jingle(notes, len = 0.12, vol = 0.12) {
  if (!soundOn()) return;
  notes.forEach(([f, at]) => tone("square", f, f, at, len, vol));
}

grid.addEventListener("click", (e) => {
  if (e.target.closest(".play, .screen")) clickSound();
});

function renderLibrary() {
  grid.replaceChildren(...GAMES.map(cabinet));
}

// ---- Music ----
// Browsers only allow sound after the visitor clicks something, so the music
// starts from the boot screen's PRESS START button (or the volume control).
const music = document.getElementById("music");
const musicToggle = document.getElementById("music-toggle");
// Par-Dion mode (the cheat code) swaps the ambient song for a heavy metal loop
function pickTrack() {
  const metal = appName() === "Par-Dion";
  const src = metal ? "audio/par-dion-metal.mp3" : "audio/system-initialization.mp3";
  if (music.getAttribute("src") !== src) music.src = src; // also stops whatever was playing
  applyVolume();
}

// level 6 of 10 is the loudness the songs had before the volume control
function applyVolume() {
  const full = appName() === "Par-Dion" ? 0.85 : 1;
  music.volume = full * volumeLevel() / 10;
}
pickTrack();
let musicOn = localStorage.getItem("pdo-music") !== "off";

function setMusic(on, remember = true) {
  musicOn = on;
  if (remember) localStorage.setItem("pdo-music", on ? "on" : "off");
  musicToggle.setAttribute("aria-pressed", String(on));
  musicToggle.ariaLabel = on ? "Mute music" : "Turn music on";
  musicToggle.classList.toggle("muted", !on);
  drawVolume();
  syncMusic();
}

// ---- Volume steps: the staircase in the top bar ----
const volumeSteps = document.getElementById("volume-steps");
volumeSteps.append(...Array.from({ length: 10 }, () => el("span", { className: "step" })));

function drawVolume() {
  const level = volumeLevel();
  [...volumeSteps.children].forEach((step, i) => step.classList.toggle("lit", musicOn && i < level));
  volumeSteps.setAttribute("aria-valuenow", String(level));
  volumeSteps.setAttribute("aria-valuetext", musicOn ? `${level} of 10` : `muted, ${level} of 10`);
}

function setVolume(level) {
  level = Math.min(10, Math.max(1, Math.round(level)));
  localStorage.setItem("pdo-volume", String(level));
  applyVolume();
  if (!musicOn) setMusic(true); // picking a level turns the music back on
  else drawVolume();
}

// tap a step, or drag across them
function levelAt(clientX) {
  const steps = [...volumeSteps.children];
  const hit = steps.findIndex((step) => clientX <= step.getBoundingClientRect().right);
  return hit === -1 ? 10 : hit + 1;
}
volumeSteps.addEventListener("pointerdown", (e) => {
  volumeSteps.setPointerCapture(e.pointerId);
  setVolume(levelAt(e.clientX));
});
volumeSteps.addEventListener("pointermove", (e) => {
  if (volumeSteps.hasPointerCapture(e.pointerId)) {
    const level = levelAt(e.clientX);
    if (level !== volumeLevel()) setVolume(level);
  }
});
volumeSteps.addEventListener("keydown", (e) => {
  const change = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
  if (e.key === "Home" || e.key === "End") setVolume(e.key === "Home" ? 1 : 10);
  else if (change) setVolume(volumeLevel() + change);
  else return;
  e.preventDefault();
  e.stopPropagation(); // arrow keys here don't count toward the cheat code
});
drawVolume();

function syncMusic() {
  // only while the library is on screen: not during a game, and not when the
  // phone sleeps, the tab is hidden or they switch to another app
  const shouldPlay = musicOn && player.hidden && document.visibilityState === "visible";
  if (shouldPlay && music.paused) music.play().catch(() => {});
  if (!shouldPlay && !music.paused) music.pause();
}

musicToggle.addEventListener("click", () => setMusic(!musicOn));
document.addEventListener("visibilitychange", syncMusic);
window.addEventListener("pagehide", () => music.pause());
window.addEventListener("pageshow", syncMusic);

// ---- Boot screen ----
const boot = document.getElementById("boot");
const BOOT_LINES = [
  `${appName().toUpperCase()} BIOS V1.0`,
  "CHECKING MEMORY........ OK",
  "WARMING UP CRT......... OK",
  `LOADING GAMES.......... ${GAMES.length} FOUND`,
  "",
  "SYSTEM READY",
];

function runBoot() {
  document.body.classList.add("booting"); // black screen behind the boot animation
  boot.hidden = false;
  const log = document.getElementById("boot-log");
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) {
    log.textContent = BOOT_LINES.join("\n");
  } else {
    BOOT_LINES.forEach((line, i) => setTimeout(() => (log.textContent += line + "\n"), 800 + 250 * i));
  }
  document.getElementById("boot-start").focus();
}

let booting = false;
function finishBoot(withSound) {
  if (booting) return;
  booting = true;
  sessionStorage.setItem("pdo-booted", "1");
  setMusic(withSound);
  const fast = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // glitchy flicker, then the screen switches off, then the library flickers on
  boot.classList.add("boot-glitch");
  setTimeout(() => boot.classList.add("boot-out"), fast ? 0 : 700);
  setTimeout(() => {
    boot.hidden = true;
    document.body.classList.remove("booting");
    playEffect(library, "flicker-in");
  }, fast ? 0 : 1200);
}

document.getElementById("boot-start").addEventListener("click", () => finishBoot(true));
document.getElementById("boot-silent").addEventListener("click", () => finishBoot(false));

// ---- Views ----
const loading = document.getElementById("loading");
const reduceMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
let transition = 0; // bumps on every navigation so stale timers do nothing
let libraryScroll = 0; // where they were on the library before opening a game

function later(ms, fn) {
  const id = transition;
  setTimeout(() => id === transition && fn(), reduceMotion() ? 0 : ms);
}

function playEffect(node, cls) {
  node.classList.remove(cls);
  void node.offsetWidth; // restart the animation if it was already applied
  node.classList.add(cls);
  node.addEventListener("animationend", () => node.classList.remove(cls), { once: true });
}

function showLibrary() {
  frame.src = "about:blank"; // stops the game (and its audio)
  player.classList.remove("no-bar");
  player.hidden = true;
  library.hidden = false;
  document.title = appName();
  syncMusic();
}

function showGame(game) {
  newTab.href = game.url;
  player.classList.remove("no-bar");
  setControlsOpen(false);
  library.hidden = true;
  player.hidden = false;
  document.title = `${game.title} · ${appName()}`;
  syncMusic(); // pause the music while a game is on

  // Loading screen until the game has loaded (and at least long enough to read it)
  document.getElementById("loading-title").textContent = `LOADING ${game.title.toUpperCase()}`;
  loading.hidden = false;
  let loaded = false;
  let minTimePassed = false;
  const done = () => loaded && minTimePassed && (loading.hidden = true);
  frame.addEventListener("load", () => { loaded = true; done(); }, { once: true });
  later(1600, () => { minTimePassed = true; done(); });
  later(8000, () => (loading.hidden = true)); // never get stuck on it
  frame.src = game.url;

  playEffect(player, "tv-on");
  frame.focus();
}

let firstRoute = true;
function route() {
  transition++;
  const match = location.hash.match(/^#\/play\/(.+)$/);
  const game = match && GAMES.find((g) => g.id === match[1]);
  const fromLibrary = !library.hidden && !firstRoute; // no effect when opening a game link directly
  firstRoute = false;

  if (game && fromLibrary) {
    libraryScroll = scrollY;
    // glitch the library, switch it off, then power on the game
    library.style.transformOrigin = `50% ${scrollY + innerHeight / 2}px`;
    library.classList.add("tv-glitch");
    later(600, () => library.classList.replace("tv-glitch", "tv-off"));
    later(1050, () => {
      library.classList.remove("tv-glitch", "tv-off");
      showGame(game);
    });
  } else if (game) {
    showGame(game);
  } else if (!player.hidden) {
    // leaving a game: switch the game off, then flicker the library on
    player.classList.add("tv-off");
    later(450, () => {
      player.classList.remove("tv-off");
      showLibrary();
      scrollTo({ top: libraryScroll, behavior: "instant" });
      playEffect(library, "flicker-in");
    });
  } else {
    library.classList.remove("tv-glitch", "tv-off");
    showLibrary();
  }
}

// ---- Floating game menu (EXIT, FULLSCREEN, NEW TAB) ----
// It sits over the corner of the game instead of taking a strip of the screen.
// It dims after a few seconds, and the menu closes itself if left open.
const controls = document.querySelector(".player-controls");
const controlsToggle = document.getElementById("controls-toggle");
const controlsMenu = document.getElementById("controls-menu");
let controlsTimer;

function setControlsOpen(open) {
  controlsMenu.hidden = !open;
  controlsToggle.setAttribute("aria-expanded", String(open));
  controls.classList.remove("dim");
  clearTimeout(controlsTimer);
  controlsTimer = setTimeout(() => {
    controlsMenu.hidden = true;
    controlsToggle.setAttribute("aria-expanded", "false");
    controls.classList.add("dim");
  }, open ? 5000 : 2500);
}
controlsToggle.addEventListener("click", () => setControlsOpen(controlsMenu.hidden));
controlsMenu.addEventListener("click", () => setControlsOpen(false));

// While a round is being played, a game can hide the menu button entirely:
// it sends postMessage({ type: "par-dee-on:playing", playing: true }), then
// playing: false when the round is over to bring the bar back. Only the game in the
// player frame is listened to.
window.addEventListener("message", (e) => {
  if (player.hidden || e.source !== frame.contentWindow) return;
  if (e.data?.type === "par-dee-on:playing") player.classList.toggle("no-bar", e.data.playing === true);
});

document.getElementById("fullscreen").addEventListener("click", () => {
  frame.requestFullscreen?.();
});

renderLibrary();
window.addEventListener("hashchange", route);
route();

// Boot once per browser session, and not when opening a game link directly.
if (sessionStorage.getItem("pdo-booted") || location.hash.startsWith("#/play/")) {
  const wanted = musicOn;
  setMusic(false, false); // can't autoplay without a click
  if (wanted) {
    // They had music on: resume it on their first click anywhere (except the toggle).
    const resume = (e) => {
      if (e.target.closest(".volume")) return; // the volume control handles its own taps
      document.removeEventListener("pointerdown", resume);
      setMusic(true);
    };
    document.addEventListener("pointerdown", resume);
  }
} else {
  runBoot();
}
