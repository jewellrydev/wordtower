// Wordtower shot hooks and boot: ?shot=start|play|end&seed=1 demo states.
"use strict";
function wordtowerParseShot() {
  const q = new URLSearchParams(window.location.search);
  const seed = parseInt(q.get("seed") || "1", 10) || 1;
  return { mode: q.get("shot") || "", seed };
}

function wordtowerApplyShot(shot) {
  const game = createWordtowerGame(shot.seed);
  if (shot.mode === "play") {
    for (const w of ["GENTLE", "LEMON", "ONION"]) wordtowerGuess(game, w);
    game.feedback = "Nice chain! Three perfect joints in a row — keep stacking, builder!";
    game.feedbackKind = "good";
    wordtowerGame = game;
    renderWordtower(game);
    el("wordInput").value = "ERR";
    return;
  }
  if (shot.mode === "end") {
    game.tower = ["BRIDGE", "GENTLE", "LEMON", "ONION", "ONCE", "CEDAR", "ARCH", "CHERRY", "ERROR"];
    game.used = new Set(game.tower);
    game.score = 615;
    game.cracks = 3;
    game.over = true;
    game.toppled = true;
    game.feedback = "Three cracks — the tower topples!";
    game.feedbackKind = "bad";
    wordtowerGame = game;
    renderWordtower(game);
    el("statBest").textContent = "ERROR";
    el("endStats").textContent = "Height " + game.tower.length + " blocks · Final score " + game.score + " · Best word ERROR";
    return;
  }
  wordtowerGame = game;
  renderWordtower(game);
}

window.addEventListener("DOMContentLoaded", () => {
  const shot = wordtowerParseShot();
  window.WORDTOWER_SHOT = shot;
  wordtowerInitInput();
  wordtowerApplyShot(shot);
  if (shot.mode === "play") el("wordInput").value = "ERR";
  if (!shot.mode) el("wordInput").focus();
});
