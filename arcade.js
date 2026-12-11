// Arcade extras for the library: the player-count filter, the random game
// spin, attract mode when nobody's touching it, and a secret cheat code.
// Uses el(), playEffect(), clickSound(), jingle(), tone() and soundOn() from app.js.

const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const wait = (ms) => new Promise((done) => setTimeout(done, ms));

// "2-10" → [2, 10], "4+" → [4, Infinity], "3" → [3, 3]
function playerRange(game) {
  const m = String(game.players || "").match(/(\d+)\s*(?:[-–]\s*(\d+)|(\+))?/);
  if (!m) return [1, Infinity];
  const min = Number(m[1]);
  return [min, m[3] ? Infinity : Number(m[2] || min)];
}
const fits = (game, count) => {
  if (!count) return true;
  const [min, max] = playerRange(game);
  return count >= min && count <= max;
};
const cabinets = () => [...grid.children]; // same order as GAMES

let toastTimer;
function toast(text) {
  const box = document.getElementById("toast");
  box.textContent = text;
  box.hidden = false;
  playEffect(box, "flicker-in");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (box.hidden = true), 3500);
}

// ---- 1. How many players? ----
// Games that don't fit the group dim and move to the end of the list.
const headcount = document.getElementById("headcount");
const fitNote = document.getElementById("fit-note");
const maxPlayers = Math.max(...GAMES.map((g) => playerRange(g)[1]).filter(Number.isFinite), 10);
let groupSize = Number(sessionStorage.getItem("pdo-players")) || 0; // 0 = any

function setGroupSize(n) {
  groupSize = n;
  sessionStorage.setItem("pdo-players", String(n));
  for (const chip of headcount.children) chip.setAttribute("aria-pressed", String(Number(chip.value) === n));
  cabinets().forEach((cab, i) => cab.classList.toggle("unfit", !fits(GAMES[i], n)));
  const count = GAMES.filter((g) => fits(g, n)).length;
  fitNote.textContent = !n ? ""
    : count === 0 ? `NO GAMES FOR ${n}. TRY SPLITTING INTO TEAMS!`
    : count === GAMES.length ? `ALL ${count} GAMES WORK FOR ${n} PLAYERS`
    : `${count} OF ${GAMES.length} GAMES ${count === 1 ? "WORKS" : "WORK"} FOR ${n} PLAYER${n === 1 ? "" : "S"}`;
}

headcount.append(
  ...["ALL", ...Array.from({ length: maxPlayers }, (_, i) => String(i + 1))].map((label, i) =>
    el("button", { type: "button", className: "chip", value: String(i), textContent: label,
      ariaLabel: i ? `${label} player${i === 1 ? "" : "s"}` : "Any number of players" })
  )
);
headcount.addEventListener("click", (e) => {
  const chip = e.target.closest(".chip");
  if (!chip) return;
  const n = Number(chip.value);
  setGroupSize(n === groupSize ? 0 : n); // tapping the chosen number again clears it
  jingle([[n ? 660 : 440, 0]], 0.05, 0.08);
});
setGroupSize(groupSize);

// ---- 2. Random game: slot-machine spin through the covers ----
const slot = document.getElementById("slot");
const slotImg = document.getElementById("slot-img");
const slotName = document.getElementById("slot-name");
const slotActions = document.getElementById("slot-actions");
const slotPlay = document.getElementById("slot-play");
let lastPick = null;
let spinId = 0;

function showOnSlot(game) {
  slotImg.src = game.thumb || "";
  slotImg.hidden = !game.thumb;
  slotName.textContent = game.title.toUpperCase();
}

async function spin() {
  const id = ++spinId;
  const pool = GAMES.filter((g) => fits(g, groupSize));
  const choices = pool.length ? pool : GAMES;
  // don't land on the same game twice in a row when there's another option
  const fresh = choices.filter((g) => g !== lastPick);
  const pick = (fresh.length ? fresh : choices)[Math.floor(Math.random() * (fresh.length || choices.length))];
  lastPick = pick;

  slot.hidden = false;
  slot.classList.remove("landed");
  slotActions.hidden = true;
  if (!reducedMotion() && choices.length > 1) {
    // reel through the covers, slowing down, and stop on the pick
    const steps = 14 + Math.floor(Math.random() * choices.length);
    let at = (choices.indexOf(pick) - steps) % choices.length;
    if (at < 0) at += choices.length;
    for (let i = 0; i < steps; i++) {
      if (id !== spinId || slot.hidden) return; // closed or spun again
      showOnSlot(choices[at]);
      if (soundOn()) tone("square", 1200, 900, 0, 0.03, 0.06);
      at = (at + 1) % choices.length;
      await wait(55 + 380 * (i / steps) ** 3);
    }
    if (id !== spinId || slot.hidden) return;
  }
  showOnSlot(pick);
  slot.classList.add("landed");
  slotName.textContent = `▶ ${pick.title.toUpperCase()} ◀`;
  slotPlay.href = pick.embed === false ? pick.url : `#/play/${pick.id}`;
  if (pick.embed === false) Object.assign(slotPlay, { target: "_blank", rel: "noopener" });
  else slotPlay.removeAttribute("target");
  slotActions.hidden = false;
  jingle([[523, 0], [659, 0.09], [784, 0.18], [1047, 0.27]], 0.14);
  slotPlay.focus();
}

function closeSlot() {
  spinId++;
  slot.hidden = true;
  document.getElementById("random").focus({ preventScroll: true });
}

document.getElementById("random").addEventListener("click", spin);
document.getElementById("slot-again").addEventListener("click", spin);
document.getElementById("slot-close").addEventListener("click", closeSlot);
slotPlay.addEventListener("click", () => {
  clickSound();
  spinId++;
  slot.hidden = true;
});
slot.addEventListener("click", (e) => e.target === slot && closeSlot()); // tap outside the box
document.addEventListener("keydown", (e) => e.key === "Escape" && !slot.hidden && closeSlot());

// ---- 3. Attract mode ----
// After a while with no taps, keys or scrolling on the library, the covers
// take turns on screen like an arcade demo loop. Any tap or key ends it.
const IDLE_MS = 45000;
const SLIDE_MS = 3500;
const attract = document.getElementById("attract");
const attractScreen = document.getElementById("attract-screen");
const attractImg = document.getElementById("attract-img");
const attractInfo = document.getElementById("attract-info");
let idleTimer;
let slideTimer;
let slideAt = 0;

function canAttract() {
  return !library.hidden && player.hidden && slot.hidden && boot.hidden
    && document.visibilityState === "visible"
    && !document.querySelector(".cab.open"); // they might be reading the rules
}

function showSlide() {
  const game = GAMES[slideAt % GAMES.length];
  slideAt++;
  attractImg.src = game.thumb || "";
  attractImg.hidden = !game.thumb;
  attractInfo.textContent = [game.players && `${game.players.replace("-", "–")} PLAYERS`, game.tagline || game.title]
    .filter(Boolean).join(" · ").toUpperCase();
  if (!reducedMotion()) playEffect(attractScreen, "flicker-in");
}

function startAttract() {
  if (!canAttract()) return resetIdle();
  attract.hidden = false;
  if (!reducedMotion()) playEffect(attract, "flicker-in");
  showSlide();
  slideTimer = setInterval(showSlide, SLIDE_MS);
}

function stopAttract() {
  clearInterval(slideTimer);
  attract.hidden = true;
  jingle([[988, 0], [1319, 0.07]], 0.1, 0.1); // coin in
}

function resetIdle() {
  clearTimeout(idleTimer);
  idleTimer = setTimeout(startAttract, IDLE_MS);
}

// end it on click (not pointerdown) so the tap doesn't fall through to a game below
attract.addEventListener("click", stopAttract);
document.addEventListener("keydown", () => !attract.hidden && stopAttract());
["pointerdown", "keydown", "scroll", "wheel", "mousemove", "touchstart"].forEach((type) =>
  addEventListener(type, resetIdle, { passive: true })
);
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState !== "visible" && !attract.hidden) {
    clearInterval(slideTimer);
    attract.hidden = true;
  }
  resetIdle();
});
resetIdle();

// ---- 6. Cheat code ----
// ← → ← → B A on a keyboard, or on a phone: swipe left, right, left, right,
// then tap twice. Toggles PHOSPHOR MODE, a green monochrome-monitor look
// that also renames the hub to PAR-DION and plays a heavy metal loop, until
// the code is entered again.
const CODE = ["L", "R", "L", "R", "B", "A"];
const KEYS = { ArrowLeft: "L", ArrowRight: "R", b: "B", B: "B", a: "A", A: "A" };
let entered = [];

function press(input) {
  entered = [...entered, input].slice(-CODE.length);
  // a tap counts as either B or A
  const match = entered.length === CODE.length
    && entered.every((got, i) => got === CODE[i] || (got === "T" && (CODE[i] === "B" || CODE[i] === "A")));
  if (match) {
    entered = [];
    setPhosphor(!document.body.classList.contains("phosphor"), true);
  }
}

function setPhosphor(on, announce) {
  document.body.classList.toggle("phosphor", on);
  localStorage.setItem("pdo-phosphor", on ? "on" : "off");
  document.querySelectorAll("[data-app-name]").forEach((node) => (node.textContent = appName().toUpperCase()));
  if (player.hidden) document.title = appName();
  pickTrack();
  if (!announce) return;
  if (on) {
    setMusic(true); // the metal kicks in even if the music was off
    laserShow();
  }
  else syncMusic(); // back to the ambient song if music is on
  toast(on ? "CHEAT ACCEPTED! WELCOME TO PAR-DION" : "PHOSPHOR MODE OFF");
  jingle(on
    ? [[392, 0], [523, 0.08], [659, 0.16], [784, 0.24], [1047, 0.32], [1319, 0.4]]
    : [[784, 0], [523, 0.1], [392, 0.2]], 0.1);
  if (!reducedMotion()) playEffect(library, "flicker-in");
}

// ---- Laser show (Par-Dion mode): strobe, sweeping beams and laser zaps ----
// The strobe stays under 3 flashes a second (the photosensitivity safety
// limit) and is skipped, with the beams, when reduce-motion is on.
const lasers = document.getElementById("lasers");
const BEAM_COLORS = ["#39ff14", "#ff2e97", "#00f0ff", "#39ff14", "#ffe600", "#ff2e97"];
let laserTimer;

function zap(at = 0) {
  if (!soundOn()) return;
  const f = 1400 + Math.random() * 900;
  tone("sawtooth", f, 160, at, 0.22, 0.07);
  tone("square", f * 1.5, 240, at, 0.16, 0.035);
}

function laserShow() {
  const SHOW_MS = 3200;
  for (let i = 0; i < 9; i++) zap(i * 0.33 + Math.random() * 0.05);
  if (reducedMotion()) return;
  clearTimeout(laserTimer);
  lasers.replaceChildren(
    el("div", { className: "strobe" }),
    ...BEAM_COLORS.map((color, i) => {
      const beam = el("div", { className: "beam" });
      const fromLeft = i % 2 === 0;
      beam.style.cssText = `--c:${color}; ${fromLeft ? "left" : "right"}:0; bottom:${4 + i * 6}%;
        --from:${fromLeft ? -70 + i * 4 : 70 - i * 4}deg; --to:${fromLeft ? -8 - i * 3 : 8 + i * 3}deg;
        animation-delay:${i * 0.12}s; transform-origin:${fromLeft ? "left" : "right"} center;`;
      if (!fromLeft) beam.classList.add("from-right");
      return beam;
    })
  );
  lasers.hidden = false;
  laserTimer = setTimeout(() => {
    lasers.hidden = true;
    lasers.replaceChildren();
  }, SHOW_MS);
}

// tap the PAR-DION title for another round
document.querySelector(".hero h1").addEventListener("click", () => {
  if (document.body.classList.contains("phosphor")) laserShow();
});

document.addEventListener("keydown", (e) => KEYS[e.key] && press(KEYS[e.key]));

let touchStart = null;
document.addEventListener("touchstart", (e) => {
  const t = e.touches[0];
  if (e.target.closest?.(".volume")) return (touchStart = null); // dragging the volume isn't a swipe
  touchStart = e.touches.length === 1 ? { x: t.clientX, y: t.clientY } : null;
}, { passive: true });
document.addEventListener("touchend", (e) => {
  if (!touchStart) return;
  const t = e.changedTouches[0];
  const dx = t.clientX - touchStart.x;
  const dy = t.clientY - touchStart.y;
  touchStart = null;
  if (Math.hypot(dx, dy) < 12) return press("T");
  if (Math.max(Math.abs(dx), Math.abs(dy)) < 40) return; // too short to be a swipe
  press(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "R" : "L") : (dy > 0 ? "D" : "U"));
}, { passive: true });

if (localStorage.getItem("pdo-phosphor") === "on") setPhosphor(true, false);
