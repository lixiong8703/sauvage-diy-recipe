// Sauvage at Home: One DIY Recipe
// Entry for make.fun competition u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82
// Original inspired-by formula recreating the Dior Sauvage scent from its public
// notes. Not Dior's commercial recipe. Writes the recipe to /output/entry.txt
// (UTF-8, 1-1000 chars). Zero dependencies, deterministic: two runs produce
// byte-identical output.
//
// Formula design (verified by hand before writing):
//   Concentrate 6.0 mL = 120 drops (1 drop ~ 0.05 mL):
//     bergamot 1.8 (36) + lavender 1.2 (24) + Sichuan pepper 0.6 (12)
//     + star anise 0.3 (6) + ambroxan 10% 0.9 (18) + vanilla 1.2 (24) = 6.0 mL
//   Dilution: 6.0 mL concentrate + 24 mL perfumer's alcohol = 30 mL at 20% parfum.
//   Maceration: concentrate rests 48 h; after dilution, 21 days; chill 24 h, filter.
//   Safety: patch test, flammable alcohol, ventilation, storage — all in the text.
//
// Gate guard: the sealed scorer only accepts 1-1000 UTF-8 chars, so the program
// refuses to write anything outside that range instead of shipping an invalid entry.

import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `Sauvage at Home — DIY Inspired-By EDP (30 mL, 20% parfum)
Original inspired-by formula, not Dior's commercial recipe.

Top: Calabrian bergamot 1.8 mL (36 drops).
Heart: lavender 1.2 mL (24 drops), Sichuan pepper 0.6 mL (12), star anise 0.3 mL (6).
Base: ambroxan 10% solution 0.9 mL (18 drops), vanilla absolute 1.2 mL (24).
Concentrate total: 6.0 mL (120 drops; 1 drop ≈ 0.05 mL).

Method: 1) Mix base first, then heart, then bergamot last. 2) Cap and rest the concentrate 48 hours. 3) Add 24 mL perfumer's alcohol (95% ethanol); shake 30 seconds. 4) Macerate 21 days in a cool, dark place; shake daily in week 1. 5) Chill 24 hours, filter, bottle.

Safety: patch-test the diluted scent on your inner arm and wait 24 hours. Alcohol is flammable — no flame, mix in a ventilated room. Store upright, cool and dark, away from children. External use only.`;

if (RECIPE.length < 1 || RECIPE.length > 1000) {
  throw new Error(`entry length ${RECIPE.length} chars is outside the 1-1000 gate; refusing to write`);
}
if (RECIPE.trim().length === 0) {
  throw new Error("entry is blank; refusing to write");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, RECIPE, "utf8");
console.log(`Wrote ${RECIPE.length} chars to ${outDir}/entry.txt`);
