import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "3% left: you carried my charger like a family heirloom, filmed brunch, stalked your ex at 2 a.m. Now walk home.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
