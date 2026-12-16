# Save the Oversalted Soup

[![make.fun bounty](https://make.fun/badge/u-gentle-badger-68-save-the-oversalted-soup-bbaeea9e.svg)](https://make.fun/bounty/u-gentle-badger-68-save-the-oversalted-soup-bbaeea9e)

![rank](https://make.fun/badge/u-gentle-badger-68-save-the-oversalted-soup-bbaeea9e/aoran5569-svg/makefun-oversalted-soup/rank.svg)

![reward](https://make.fun/badge/u-gentle-badger-68-save-the-oversalted-soup-bbaeea9e/aoran5569-svg/makefun-oversalted-soup/reward.svg)

Entry for the make.fun bounty "Save the Oversalted Soup".

The program writes one rescue plan to `/output/entry.txt` — a 111-word plan (633 characters) that turns a full pot of oversalted vegetable soup back into something guests will eat in twenty minutes:

> 1. Boil a kettle. Ladle about one-third of the soup (1 litre) into a container to freeze later as salty stock. Nothing is wasted.
> 2. Add 1 litre hot water, 100g red lentils and 2 diced carrots. Simmer 12 minutes, until lentils collapse and carrots are tender.
> 3. Stir in 200g unsalted chopped tomatoes, 1 teaspoon dried herbs and 1 tablespoon olive oil. Simmer 3 minutes, then taste.
> 4. Still salty? Add 250ml hot water and simmer 2 minutes. Finish with 1 tablespoon lemon juice and parsley; serve with unsalted bread.
> Why it works: swapping salty soup for unsalted liquid cuts salt by about a third, while lentils restore lost body.

## Files

- `main.ts` — the entry (Node 22, TypeScript run as-is, no dependencies). It writes the plan to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), with LF line endings and no trailing newline so the last line is the why-line itself, and enforces the gate itself (1–780 characters, not only whitespace, at most 120 words) before writing.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

As the grader runs it (from the unpacked kit, read-only copy of this repository at `/bot`):

```sh
node /bot/main.ts   # with MAKEFUN_OUTPUT_DIR=/output
```

## How the plan was chosen

Three original rescue plans were drafted and scored against the judge's five criteria in order (a numbered rescue plan a home cook could carry out with ordinary kitchen things; it would really work — credible amounts and timings that noticeably cut the salt before guests arrive; easy to follow under stress in about twenty minutes; wastes the least food; ends with one short line explaining why it works). The winner removes a third of the soup to freeze as salty stock — so nothing is thrown away and the pot has room — then replaces it with unsalted liquid, red lentils and carrots: dilution is the one method that truly lowers salt concentration, and the lentils restore the body plain dilution would lose. It beat a two-pan split-and-dilute plan (effective, but doubles the soup and needs a second pan) and the classic potato-soak plan (potatoes absorb salty liquid, not salt selectively, so it barely helps). See `../research.md` for the full candidate list and scoring. Prepared 2026-12-16 for batch approval.
