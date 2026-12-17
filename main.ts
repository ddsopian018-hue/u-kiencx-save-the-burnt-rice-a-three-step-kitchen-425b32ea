import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text =
  "1. Off the heat now—never stir or scrape. Spoon only the pale top layer to a clean bowl, leaving dark grains. " +
  "2. Lay white bread on top, cover 10 minutes to soak up smoky smell. " +
  "3. Remove bread, fluff gently with a fork—never mash—and serve fluffy and clean-tasting.";

const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), text);
