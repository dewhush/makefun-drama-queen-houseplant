// Tell My Pot I Loved It: writes the entry to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "You feed the Wi-Fi daily but let me die of thirst in the window — tell my pot I loved it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`wrote ${[...line].length} chars`);
