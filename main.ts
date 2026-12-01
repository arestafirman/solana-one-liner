import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "On Solana, the link IS the payment: tap a post and you've tipped the artist — no app to open, no card to type, no checkout page.";

// Gate: the competition requires 1–200 characters, non-whitespace only.
// Fail loudly instead of writing an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1–200 character gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
