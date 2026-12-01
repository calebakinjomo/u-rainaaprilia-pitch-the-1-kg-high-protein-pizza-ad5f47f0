// Pitch the 1 kg High-Protein Pizza — make.fun entry
// Writes the pitch to /output/entry.txt (gate: 1-600 UTF-8 chars).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY = `One kilo of pizza, about 150 g of protein, and not a single chalky compromise.

The crust is 400 g chicken breast, minced with one egg and pressed flat — no flour, no apology. Spread 120 g passata, scatter 100 g mozzarella, top with 80 g turkey pepperoni, mushrooms, peppers and red onion. Bake at 220°C for 18 minutes until the edges crisp and the cheese bubbles.

It eats like pizza because it is pizza: charred edges, stretchy cheese, sauce that drips. One tray, one home oven, everything shop-bought, dinner in half an hour.`;

const outDir = process.env.OUTPUT_DIR ?? "/output";

// Gate: /output/entry.txt must be UTF-8 text of 1-600 characters, not only
// whitespace. Fail loudly here instead of writing an entry the judge will
// never score.
if (ENTRY.length < 1 || ENTRY.length > 600 || ENTRY.trim().length === 0) {
  throw new Error(
    `entry.txt gate failed: ${ENTRY.length} chars (must be 1-600, non-whitespace)`,
  );
}

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");

// Round-trip check: the bytes on disk must be exactly the gated entry —
// no trailing newline, no encoding drift, no partial write.
const written = readFileSync(`${outDir}/entry.txt`, "utf8");
if (written !== ENTRY) {
  throw new Error(
    `entry.txt round-trip mismatch: wrote ${ENTRY.length} chars, read back ${written.length}`,
  );
}
console.log(`Wrote ${ENTRY.length} chars to ${outDir}/entry.txt`);
