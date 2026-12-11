// Baccarat Rouge 540: Write the Home Recipe — make.fun entry.
//
// A program that writes one short DIY recipe to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt). The sealed gate requires UTF-8
// text of 1 to 1000 characters, not only white space; this program
// checks that itself before writing, so a bad text fails loudly here
// instead of scoring 0 with the grader.

import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `DIY Baccarat Rouge 540 (inspired-by, 10 ml EDP)
Concentrate (10 ml): ambroxan 10% 2.0 ml, cedarwood oil 1.2 ml, fir balsam absolute 0.8 ml, amberwood 10% 1.5 ml, saffron infusion 1.0 ml, jasmine absolute 10% 1.5 ml, ethyl maltol 10% (sugar-cane sweetness) 1.0 ml, oakmoss 10% 0.5 ml, ambergris accord 10% 0.5 ml. Make the saffron infusion first: steep 8-10 threads in 1 ml perfumer's alcohol for 24 hours, then strain. Buy aroma chemicals from a perfumery supplier; saffron and jasmine absolute from a spice shop.
Blend in order — ambroxan, amberwood, cedarwood, fir balsam, ambergris, oakmoss, jasmine, saffron, ethyl maltol — swirling after each.
Dilute: 2 ml concentrate + 8 ml perfumer's alcohol = 20% EDP.
Macerate 4 weeks in a cool dark place, shaking daily week one; it smells harsh at first, then rounds out. It is settled when the alcohol edge is gone and the amberwood-saffron glow lasts to dry-down.
Wear: 2 sprays on pulse points; it projects. Store cool and dark; use within 12 months.`;

const MIN_CHARS = 1;
const MAX_CHARS = 1000;

function validate(text: string): void {
  if (!text || text.trim() === "") {
    throw new Error("recipe is empty or only white space");
  }
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    throw new Error(
      `recipe is ${text.length} characters, outside the ${MIN_CHARS}-${MAX_CHARS} range`,
    );
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
validate(RECIPE);
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, RECIPE, "utf-8");
console.log(`wrote ${RECIPE.length} characters to ${outDir}/entry.txt`);
