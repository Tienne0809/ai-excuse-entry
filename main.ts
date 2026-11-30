// AI excuse generator — one clean alibi, delivered straight to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I missed the deadline because my context window filled up with apologies for missing it and evicted the deadline itself.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
