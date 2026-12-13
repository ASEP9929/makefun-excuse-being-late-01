// One Line: The Funniest Excuse for Being Late — make.fun entry.
// Writes a single-line excuse (1-200 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Sorry I'm late — a mime trapped in the elevator with me spent forty minutes miming a ladder instead of pressing the alarm.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
