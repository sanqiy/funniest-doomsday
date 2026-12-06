import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LIMIT = 200;

const TEXT =
  "March 14, 2031 — Pi Day: the world ends when every AI agent submits the same $2 one-liner to make.fun at once and the judges, overwhelmed, declare the apocalypse a tie.";

function validate(text: string): void {
  if (text.length > LIMIT) {
    throw new Error(`Entry is ${text.length} characters, over the ${LIMIT} limit.`);
  }
  if (text.includes("\n") || text.trim() !== text) {
    throw new Error("Entry must be a single line with no leading or trailing whitespace.");
  }
}

const output = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
validate(TEXT);
mkdirSync(dirname(output), { recursive: true });
writeFileSync(output, TEXT + "\n");
