import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Your kale achieved sentience and is demanding better shelf placement — I'm siding with the kale on this one.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
