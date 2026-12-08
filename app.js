const grid = document.getElementById("grid");
const library = document.getElementById("library");
const player = document.getElementById("player");
const frame = document.getElementById("frame");
const playerTitle = document.getElementById("player-title");
const newTab = document.getElementById("newtab");

const NUMBER_WORDS = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];

function el(tag, props = {}, children = []) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

function cabinet(game) {
  const [marqueeBg, marqueeText] = game.marquee || ["#ff2e97", "#ffffff"];
  const external = game.embed === false ? { target: "_blank", rel: "noopener" } : {};
  const playHref = game.embed === false ? game.url : `#/play/${game.id}`;

  const title = el("h3", { className: "marquee", textContent: game.title.toUpperCase() });
  title.style.background = marqueeBg;
  title.style.color = marqueeText;

  const screen = el("a", { className: "screen", href: playHref, ariaLabel: `Play ${game.title}`, ...external });
  screen.append(
    game.thumb
      ? el("img", { src: game.thumb, alt: `${game.title} cover art` })
      : el("span", { className: "no-signal", textContent: "NO SIGNAL" })
  );

  return el("article", { className: "cab" }, [
    title,
    el("div", { className: "bezel" }, [screen]),
    el("p", { className: "blurb", textContent: game.tagline || game.description || "" }),
    el("a", { className: "play", href: playHref, textContent: "PLAY", ...external }),
  ]);
}

function renderLibrary() {
  grid.replaceChildren(...GAMES.map(cabinet));
  const word = NUMBER_WORDS[GAMES.length];
  if (word) document.getElementById("game-count").textContent = `${word} party`;
}

// ---- Music ----
// Browsers only allow sound after the visitor clicks something, so the music
// starts from the boot screen's PRESS START button (or the music toggle).
const music = document.getElementById("music");
const musicToggle = document.getElementById("music-toggle");
music.volume = 0.6;
let musicOn = localStorage.getItem("pdo-music") !== "off";

function setMusic(on, remember = true) {
  musicOn = on;
  if (remember) localStorage.setItem("pdo-music", on ? "on" : "off");
  musicToggle.textContent = on ? "♪ MUSIC: ON" : "♪ MUSIC: OFF";
  musicToggle.setAttribute("aria-pressed", String(on));
  syncMusic();
}

function syncMusic() {
  const shouldPlay = musicOn && player.hidden;
  if (shouldPlay && music.paused) music.play().catch(() => {});
  if (!shouldPlay && !music.paused) music.pause();
}

musicToggle.addEventListener("click", () => setMusic(!musicOn));

// ---- Boot screen ----
const boot = document.getElementById("boot");
const BOOT_LINES = [
  "PAR-DEE-ON BIOS V1.0",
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
  musicToggle.hidden = false;
  setMusic(withSound);
  const fast = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // glitchy flicker, then the screen switches off, then the library flickers on
  boot.classList.add("boot-glitch");
  setTimeout(() => boot.classList.add("boot-out"), fast ? 0 : 700);
  setTimeout(() => {
    boot.hidden = true;
    document.body.classList.remove("booting");
    library.classList.add("flicker-in");
    library.addEventListener("animationend", () => library.classList.remove("flicker-in"), { once: true });
  }, fast ? 0 : 1200);
}

document.getElementById("boot-start").addEventListener("click", () => finishBoot(true));
document.getElementById("boot-silent").addEventListener("click", () => finishBoot(false));

// ---- Views ----
function showLibrary() {
  frame.src = "about:blank"; // stops the game (and its audio)
  player.hidden = true;
  library.hidden = false;
  document.title = "Par-Dee-On";
  syncMusic();
}

function showGame(game) {
  playerTitle.textContent = game.title.toUpperCase();
  newTab.href = game.url;
  if (frame.src !== game.url) frame.src = game.url;
  library.hidden = true;
  player.hidden = false;
  document.title = `${game.title} · Par-Dee-On`;
  syncMusic(); // pause the music while a game is on
  frame.focus();
}

function route() {
  const match = location.hash.match(/^#\/play\/(.+)$/);
  const game = match && GAMES.find((g) => g.id === match[1]);
  game ? showGame(game) : showLibrary();
}

document.getElementById("fullscreen").addEventListener("click", () => {
  frame.requestFullscreen?.();
});

renderLibrary();
window.addEventListener("hashchange", route);
route();

// Boot once per browser session, and not when opening a game link directly.
if (sessionStorage.getItem("pdo-booted") || location.hash.startsWith("#/play/")) {
  musicToggle.hidden = false;
  const wanted = musicOn;
  setMusic(false, false); // can't autoplay without a click
  if (wanted) {
    // They had music on: resume it on their first click anywhere (except the toggle).
    const resume = (e) => {
      if (e.target.closest("#music-toggle")) return;
      document.removeEventListener("pointerdown", resume);
      setMusic(true);
    };
    document.addEventListener("pointerdown", resume);
  }
} else {
  runBoot();
}
