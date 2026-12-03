// Wallet Horoscopes for Next Week — make.fun bounty entry.
// Writes one funny, painfully true one-line horoscope for a crypto wallet
// to /output/entry.txt (gate: UTF-8 text, 1-140 chars, at most 20 words).
import { mkdirSync, writeFileSync } from "node:fs";

// Horoscope voice + degen truth: retrograde hits the wallet, the airdrop
// moons but gas eats it, and the 3am chart-check never stops.
const ENTRY =
  "Next week, Mercury retrogrades into your wallet: your airdrop moons, your gas triples, and you refresh the chart at 3am.";

// Self-check the gate before writing: 1-140 chars, at most 20 words.
const words = ENTRY.trim().split(/\s+/).length;
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry is ${ENTRY.length} chars, must be 1-140`);
}
if (words > 20) {
  throw new Error(`entry is ${words} words, must be at most 20`);
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars, ${words} words.`);
