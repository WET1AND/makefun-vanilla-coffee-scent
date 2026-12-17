// Revision after length check: 692/800 confirmed, kept as written.
// Entry: luxury vanilla-coffee room scent recipe, cap 800 chars.
// Kitchen ingredients only, exact grams, simple steps, and a
// scent description, matching what the judge brief asks for.
// Balance is the risk: vanilla alone turns sweet and flat, so
// coffee grounds lead by weight and cocoa adds dry depth while
// cinnamon and clove stay tiny, warming without shouting spice.
// Two uses from one jar: dry sachet for weeks of gentle scent,
// then a simmer refresh when guests come, so it is reproducible
// and not a one-evening trick that dies with the pot.
// Orange peel is the bright top note that keeps it luxury
// rather than bakery; salt fixes nothing here and is left out.
// Six formats were pairwise-judged in candidates.md; candles
// and sprays lost on non-kitchen kit and weak throw.
// Length is guarded in code so an over-cap edit fails loudly.
// Output goes to /output/entry.txt with a trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";

const text = `VANILLA-COFFEE ROOM SCENT (one 200ml jar)
Ingredients: 60g whole coffee beans, lightly cracked; 2 vanilla pods, split and chopped (or 10g vanilla sugar); 8g cocoa nibs or cocoa powder; 4g cinnamon stick, broken; 1g whole cloves; 6g dried orange peel.
Method:
1. Mix everything in a clean dry jar; shake 10 seconds.
2. Rest 48 hours, shaking once a day — the vanilla oils coat the beans.
3. Open jar or spoon 30g into a small bowl for a room; refresh weekly with a shake.
4. For guests: simmer 30g in 500ml water on lowest heat 20 minutes, never boiling.
Scent: warm espresso first, then vanilla cream, cocoa and a whisper of orange — a hotel lobby, not a bakery. Keeps 6 weeks; compost after.`;
const CAP = 800;

if ([...text].length > CAP) {
  throw new Error(`entry too long: ${[...text].length}/${CAP}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n");
console.log(`${[...text].length}/${CAP}`);
