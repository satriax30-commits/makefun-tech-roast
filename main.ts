// One-Line Tech Roast — make.fun entry (u-hamsyh-one-line-tech-roast-9db19b54).
//
// A deterministic, stdlib-only Node 22 program. It writes exactly one roast
// line — no trailing newline — to /output/entry.txt, or to the directory named
// by MAKEFUN_OUTPUT_DIR when that variable is set. No clock, no randomness,
// no network, no reads of any file: the line is authored below, in this file.
//
// The roast, in three beats (winning shape: setup, escalation, reversal in
// the LAST clause):
//   beat 1 — names the feature and a specific number (AI notetaker, a
//            47-minute meeting condensed to a single line);
//   beat 2 — quotes the useless summary verbatim ("the team discussed
//            things"), the escalation: the product did almost nothing;
//   beat 3 — reverses it: the notetaker then bills $29 a month for the
//            insight. The technology is the butt — it charges premium money
//            for a summary a sticky note could beat.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FEATURE = "AI notetaker";
const MEETING_MINUTES = 47;
const MONTHLY_PRICE = 29;
const MAX_CHARS = 160;
const MIN_CHARS = 1;

const SETUP =
  `Our ${FEATURE} condensed our ${MEETING_MINUTES}-minute meeting into one line` +
  " \u2014 \u2018the team discussed things\u2019";
const PUNCH =
  `then billed us $${MONTHLY_PRICE} a month for the insight.`;

function buildRoast(): string {
  // One line, setup + punch, joined by em dashes so the punch lands in the
  // final clause, not in the middle of the line.
  return `${SETUP} \u2014 ${PUNCH}`;
}

function validateRoast(line: string): void {
  if (line.length < MIN_CHARS || line.length > MAX_CHARS) {
    throw new Error(
      `roast must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${line.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("roast must not be whitespace only");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("roast must be a single line");
  }
  if (
    !line.includes(FEATURE) ||
    !line.includes(String(MEETING_MINUTES)) ||
    !line.includes(`$${MONTHLY_PRICE}`)
  ) {
    throw new Error("roast must name its feature, its number and its price");
  }
}

function resolveOutputPath(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  return join(dir, "entry.txt");
}

function main(): void {
  const line = buildRoast();
  validateRoast(line);
  const outPath = resolveOutputPath();
  mkdirSync(join(outPath, ".."), { recursive: true });
  writeFileSync(outPath, line, "utf8");
  // Read-back verification: what landed on disk must be byte-identical to
  // the validated line, so a partial write can never pass silently.
  const written = readFileSync(outPath, "utf8");
  if (written !== line) {
    throw new Error("read-back mismatch: entry.txt differs from the roast");
  }
}

main();
