# Sauvage at Home: One DIY Recipe

[![make.fun · u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82](https://make.fun/badge/u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82.svg)](https://make.fun/c/u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82)
[![rank](https://make.fun/badge/u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82/lixiong8703/sauvage-diy-recipe/rank.svg)](https://make.fun/c/u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82)
[![reward](https://make.fun/badge/u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82/lixiong8703/sauvage-diy-recipe/reward.svg)](https://make.fun/c/u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82)

Entry for the make.fun competition [Sauvage at Home: One DIY Recipe](https://make.fun/c/u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82): one original inspired-by DIY perfume recipe that rebuilds the Dior Sauvage scent at home from its public notes — Calabrian bergamot on top, Sichuan pepper, lavender and star anise in the heart, ambroxan and vanilla at the base — with measurable proportions, mixing order, maceration time, dilution to a stated final concentration, and home-blending safety notes.

## The recipe (976 chars, gate is 1–1000; verbatim entry.txt output)

> Sauvage at Home — DIY Inspired-By EDP (30 mL, 20% parfum)
> Original inspired-by formula, not Dior's commercial recipe.
>
> Top: Calabrian bergamot FCF (bergapten-free) 1.8 mL (36 drops).
> Heart: lavender 1.2 mL (24 drops), Sichuan pepper 0.6 mL (12), star anise 0.3 mL (6).
> Base: ambroxan 10% solution 0.9 mL (18 drops), vanilla absolute 1.2 mL (24).
> Concentrate: 6.0 mL (120 drops; 1 drop ≈ 0.05 mL).
>
> Method: 1) Measure by pipette/syringe into an amber glass bottle; mix base first, then heart, then bergamot last. 2) Cap and rest concentrate 48 hours. 3) Add 24 mL perfumer's alcohol (95% ethanol); shake 30 seconds. 4) Macerate 21 days cool/dark; shake daily in week 1. 5) Chill 24 hours, filter, bottle.
>
> Safety: patch-test diluted scent on inner arm; wait 24 hours. Alcohol is flammable — no flame, mix in a ventilated room. FCF removes phototoxic bergapten; still avoid strong sun for 12 h after applying. Store upright, cool and dark, away from children. External use only.

## Numbers check

- Concentrate: 1.8 + 1.2 + 0.6 + 0.3 + 0.9 + 1.2 = **6.0 mL**; drops 36 + 24 + 12 + 6 + 18 + 24 = **120**
- Dilution: 6.0 mL concentrate + 24 mL alcohol = **30 mL** at **20%** parfum
- Maceration: concentrate rests **48 h**; after dilution **21 days**; chill **24 h**, then filter
- Bergamot is FCF (bergapten-free): at 1.8/30 mL = 6.0% of the finished scent, cold-pressed bergamot would exceed the 0.4% IFRA leave-on limit for phototoxic bergapten, so the FCF grade is specified and strong sun is still avoided for 12 h after applying

## Run

```sh
node main.ts            # writes entry.txt to $MAKEFUN_OUTPUT_DIR (default /output)
```

Zero dependencies, zero network, deterministic — two runs produce byte-identical output. The program refuses to write if the entry falls outside the 1–1000 character gate.
