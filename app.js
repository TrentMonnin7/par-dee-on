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

function showLibrary() {
  frame.src = "about:blank"; // stops the game (and its audio)
  player.hidden = true;
  library.hidden = false;
  document.title = "Par-Dee-On";
}

function showGame(game) {
  playerTitle.textContent = game.title.toUpperCase();
  newTab.href = game.url;
  if (frame.src !== game.url) frame.src = game.url;
  library.hidden = true;
  player.hidden = false;
  document.title = `${game.title} · Par-Dee-On`;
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
