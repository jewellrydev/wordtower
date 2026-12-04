// Wordtower input: keyboard typing, Enter / button to stack, restart.
"use strict";
let wordtowerGame = null;

function wordtowerRestart() {
  const seed = (window.WORDTOWER_SHOT && window.WORDTOWER_SHOT.seed) || 1;
  wordtowerGame = createWordtowerGame(seed);
  const input = el("wordInput");
  input.value = "";
  renderWordtower(wordtowerGame);
  input.focus();
}

function wordtowerSubmit() {
  if (!wordtowerGame) return;
  const input = el("wordInput");
  wordtowerGuess(wordtowerGame, input.value);
  if (!wordtowerGame.over) input.value = "";
  renderWordtower(wordtowerGame);
  if (!wordtowerGame.over) input.focus();
}

function wordtowerInitInput() {
  const input = el("wordInput");
  el("stackBtn").addEventListener("click", wordtowerSubmit);
  el("restartBtn").addEventListener("click", wordtowerRestart);
  el("playAgainBtn").addEventListener("click", wordtowerRestart);
  input.addEventListener("keydown", (ev) => {
    if (ev.key === "Enter") { ev.preventDefault(); wordtowerSubmit(); }
  });
  input.addEventListener("input", () => {
    input.value = input.value.toUpperCase().replace(/[^A-Z]/g, "").slice(0, 9);
  });
  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Enter" && document.activeElement !== input && wordtowerGame && wordtowerGame.over) wordtowerRestart();
  });
}
