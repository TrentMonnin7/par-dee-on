const grid = document.getElementById("grid");
const library = document.getElementById("library");
const player = document.getElementById("player");
const frame = document.getElementById("frame");
const playerTitle = document.getElementById("player-title");
const newTab = document.getElementById("newtab");

function el(tag, props = {}, children = []) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

function renderLibrary() {
  grid.replaceChildren(
    ...GAMES.map((game) => {
      const [c1, c2] = game.colors || ["#444", "#222"];
      const art = el("div", { className: "art" });
      if (game.thumb) {
        const img = el("img", { src: game.thumb, alt: "" });
        if (game.thumbFit === "contain") {
          // Show the whole image; the space around it is filled with `colors`.
          img.className = "contain";
          art.style.background = `linear-gradient(180deg, ${c1}, ${c2})`;
        }
        art.append(img);
      } else {
        art.style.background = `linear-gradient(135deg, ${c1}, ${c2})`;
        art.append(el("span", { className: "emoji", textContent: game.emoji || "🎮" }));
      }

      const playHref = game.embed === false ? game.url : `#/play/${game.id}`;
      const external = game.embed === false ? { target: "_blank", rel: "noopener" } : {};
      const play = el("a", { className: "btn primary", href: playHref, textContent: "▶ Play", ...external });

      return el("article", { className: "card" }, [
        el("a", { href: playHref, className: "art-link", ariaLabel: `Play ${game.title}`, ...external }, [art]),
        el("div", { className: "card-body" }, [
          el("h2", { textContent: game.title }),
          el("p", { textContent: game.description || "" }),
          el("div", { className: "actions" }, [
            play,
            el("a", { className: "btn", href: game.url, target: "_blank", rel: "noopener", textContent: "New tab ↗" }),
          ]),
        ]),
      ]);
    })
  );
}

function showLibrary() {
  frame.src = "about:blank"; // stops the game (and its audio)
  player.hidden = true;
  library.hidden = false;
  document.title = "Par-Dee-On";
}

function showGame(game) {
  playerTitle.textContent = game.title;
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
