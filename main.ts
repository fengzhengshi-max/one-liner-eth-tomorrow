// one-liner-eth-tomorrow: the sharpest ETH price call for tomorrow — target,
// thesis, and a checkable invalidation level. Writes it to /output/entry.txt.
// Price basis (checked 2026-12-06 morning): ETH ~$1,335 on Binance, down from
// $1,614 on Dec 3; $1,400 support broke with BTC's quantum-computing selloff.
import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one clear call — price target, thesis, invalidation — argued
// at full strength with no hedging both ways.
const LINE =
  "ETH $1,280 tomorrow: the $1,400 support broke with Bitcoin's quantum-computing selloff, leveraged longs are still unwinding, and every bounce meets sellers at $1,430. Wrong if ETH reclaims $1,430 on a daily close.";

// The gate: 1 to 600 characters, a single line, nothing else.
const chars = [...LINE].length;
if (chars < 1 || chars > 600 || LINE.trim().length === 0 || LINE.includes("\n")) {
  throw new Error(`Entry must be one line of 1-600 characters, got ${chars} characters`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`Wrote ${chars} characters to ${outDir}/entry.txt`);
