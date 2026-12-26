// One Percent, One Last Line — writes the entry line to entry.txt
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Tell my charger I loved it, my photos I backed up nothing, and whoever's holding me: this is your fault for opening maps at 4%.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
