// Wordtower: hand-in program for the word-stacking game.
// Copies game/ and screenshots/ into the output directory and writes
// dossier.json with the vendored buildDossier, then exits quickly.
import { cpSync, mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { buildDossier, DossierError } from "./vendor/makefun-game.ts";

const root = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  mkdirSync(out, { recursive: true });
  cpSync(root + "game", out + "/game", { recursive: true });
  cpSync(root + "screenshots", out + "/screenshots", { recursive: true });
  const dossier = buildDossier(out, caps);
  writeFileSync(out + "/dossier.json", dossier);
  console.log("wordtower handed in: game/ + screenshots/ + dossier.json -> " + out);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(err.message);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
