import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Funniest Excuse You Overslept With — one line, max 120 chars, no trailing newline.
const ENTRY =
  "My dream made me wake up, commute, and work a full shift; my alarm was just asking for unpaid overtime.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
