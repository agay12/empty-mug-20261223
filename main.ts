import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT =
  "It is 3 PM, I am empty, and the teapot knows things about you now.";

const target = join(process.env.MAKEFUN_OUTPUT_DIR ?? "/output", "entry.txt");
writeFileSync(target, ENTRY_TEXT, "utf8");
console.log("wrote " + target + ": " + ENTRY_TEXT.length + " chars");
