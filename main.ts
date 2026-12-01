// One-Star Reviews of Planet Earth — entry for make.fun
// Writes a single-line, 1-star review of Planet Earth to /output/entry.txt.
// Deterministic: the same review every run, no network, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "★☆☆☆☆ Stunning planet, awful landlord: 70% water and none of it drinkable, the heating is broken half the year, and moving out requires a rocket.";

mkdirSync("/output", { recursive: true });
// No trailing newline: the file holds exactly the review text.
writeFileSync("/output/entry.txt", REVIEW, "utf8");
console.log(REVIEW);
console.log(`chars: ${[...REVIEW].length}`);
