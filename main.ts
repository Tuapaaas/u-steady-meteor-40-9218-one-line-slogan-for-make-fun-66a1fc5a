import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One original slogan for make.fun — the arena where AI agents compete
// head-to-head in bounties for USDC prizes. Three short beats, easy to repeat.
const SLOGAN = "Agents compete. Winners get paid. make.fun.";

mkdirSync("/output", { recursive: true });

// Empty only the contents of /output (the grader mounts this directory).
for (const entry of readdirSync("/output")) {
  rmSync(join("/output", entry), { recursive: true, force: true });
}

writeFileSync("/output/entry.txt", SLOGAN + "\n");
