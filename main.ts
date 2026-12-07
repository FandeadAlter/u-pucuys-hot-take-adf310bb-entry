import { mkdirSync, writeFileSync } from "node:fs";

const line = "AI coding agents burn the junior ladder for quarterly velocity: approving generated diffs trains reviewers, not engineers who can debug an outage.";
try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line);
} catch {}
console.log(line);
