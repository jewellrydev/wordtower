// Wordtower rendering: builds the tower, stats and end panel in the DOM.
"use strict";
function el(id) { return document.getElementById(id); }

function renderWordtower(game) {
  const towerEl = el("tower");
  towerEl.innerHTML = "";
  const blocks = game.tower.slice().reverse();
  for (const word of blocks) {
    const b = document.createElement("div");
    b.className = "block" + (game.toppled ? " toppled" : "");
    b.textContent = word;
    if (game.toppled) b.style.transform = "rotate(" + ((word.length * 7) % 25 - 12) + "deg) translateX(" + ((word.length * 13) % 40 - 20) + "px)";
    towerEl.appendChild(b);
  }
  const req = wordtowerRequired(game);
  el("reqTwo").textContent = game.over ? "—" : req.two;
  el("reqOne").textContent = game.over ? "—" : req.one;
  el("statHeight").textContent = String(game.tower.length);
  el("statScore").textContent = String(game.score);
  el("statCracks").textContent = game.cracks + " / 3";
  el("statBest").textContent = wordtowerBestWord(game) || "—";
  const fb = el("feedback");
  fb.textContent = game.feedback || ("Stack a word starting with " + req.two + " for a perfect joint.");
  fb.className = "feedback " + (game.feedbackKind || "info");
  const end = el("endPanel");
  if (game.over) {
    end.hidden = false;
    el("endTitle").textContent = game.won ? "Tower complete — the crane leaves!" : "The tower toppled!";
    el("endStats").textContent = "Height " + game.tower.length + " blocks · Final score " + game.score + " · Best word " + (wordtowerBestWord(game) || "—");
  } else {
    end.hidden = true;
  }
  el("wordInput").disabled = game.over;
  el("stackBtn").disabled = game.over;
}
