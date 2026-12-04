// Wordtower game state, rules and scoring.
"use strict";
const WORDTOWER_GOAL = 15;
const WORDTOWER_MAX_CRACKS = 3;
const WORDTOWER_START_WORDS = { 1: "BRIDGE" };

function wordtowerSeededStart(seed) {
  return WORDTOWER_START_WORDS[seed] || "BRIDGE";
}

function createWordtowerGame(seed) {
  const start = wordtowerSeededStart(seed || 1);
  return {
    seed: seed || 1,
    tower: [start],
    used: new Set([start]),
    score: 0,
    cracks: 0,
    over: false,
    won: false,
    toppled: false,
    feedback: "",
    feedbackKind: "info",
    lastGain: 0,
  };
}

function wordtowerRequired(game) {
  const top = game.tower[game.tower.length - 1];
  return { two: top.slice(-2), one: top.slice(-1), top };
}

function wordtowerBestWord(game) {
  let best = "";
  for (const w of game.tower) if (w.length > best.length) best = w;
  return best;
}

function wordtowerGuess(game, raw) {
  if (game.over) return game;
  const word = String(raw || "").trim().toUpperCase();
  const req = wordtowerRequired(game);
  if (word.length < 3) {
    game.feedback = "Too short — words need at least 3 letters.";
    game.feedbackKind = "bad";
    return game;
  }
  if (game.used.has(word)) {
    game.feedback = "Already used — " + word + " is already in the tower.";
    game.feedbackKind = "bad";
    return game;
  }
  if (!WORDTOWER_SET.has(word)) {
    game.feedback = "Not in the word list — try another word.";
    game.feedbackKind = "bad";
    return game;
  }
  if (!word.startsWith(req.two) && !word.startsWith(req.one)) {
    game.feedback = "Must start with " + req.two + " (perfect) or " + req.one + " (weak).";
    game.feedbackKind = "bad";
    return game;
  }
  const perfect = word.startsWith(req.two);
  const heightBonus = 5 * (game.tower.length - 1);
  const gain = word.length * 10 + (perfect ? 25 : 0) + heightBonus;
  game.score += gain;
  game.lastGain = gain;
  game.tower.push(word);
  game.used.add(word);
  if (!perfect) {
    game.cracks += 1;
    game.feedback = "Weak joint! +" + gain + " points, but the tower cracks (" + game.cracks + "/3).";
    game.feedbackKind = "warn";
  } else {
    game.feedback = "Perfect joint! +" + gain + " points. The tower stands steady.";
    game.feedbackKind = "good";
  }
  if (game.cracks >= WORDTOWER_MAX_CRACKS) {
    game.over = true;
    game.toppled = true;
    game.feedback = "Three cracks — the tower topples!";
    game.feedbackKind = "bad";
  } else if (game.tower.length >= WORDTOWER_GOAL) {
    game.over = true;
    game.won = true;
    game.feedback = "15 blocks stacked — the crane leaves. Tower complete!";
    game.feedbackKind = "good";
  }
  return game;
}
