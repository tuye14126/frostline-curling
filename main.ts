// Frostline Curling — entry point / sanity check.
// Run with Node 22+:  node main.ts
// The game itself is a static page: open game/index.html in a browser.
import { existsSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const gameFile = join(root, "game", "index.html");

console.log("Frostline Curling");
console.log("  An original offline curling game: you vs the AI, 4 ends, 4 stones each.");
console.log("  Play: open game/index.html in a desktop browser (no server needed).");
console.log("  Controls: mouse aims, hold/release throws, A/D curl, hold mouse/S to sweep.");

if (!existsSync(gameFile)) {
  console.error(`ERROR: game file not found at ${gameFile}`);
  process.exit(1);
}

const { size } = statSync(gameFile);
console.log(`  game/index.html present (${size} bytes). Ready to play.`);
