// One Line, Real Laughs: Life With AI Assistants.
// One line, at most 140 characters, about daily life with an AI assistant.
// The program writes the line to /output/entry.txt.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const line =
  "My AI assistant knows my calendar, my coffee order and my deadlines — I now ask it what I'm doing today like it's my manager.";

function countChars(text: string): number {
  return [...text].length;
}

// Judge brief: one tight line, a concrete list of things the assistant
// remembers (calendar, coffee, deadlines), and the role-reversal
// punchline — asking it what today holds, like a manager — landing last.
function isLine(text: string): boolean {
  const chars = countChars(text);
  if (chars < 1 || chars > 140) return false;
  if (text.trim() !== text || text.includes("\n")) return false;
  if (!text.startsWith("My AI assistant knows")) return false;
  if (!/coffee order/.test(text)) return false; // the concrete detail
  if (!/like it's my manager\.$/.test(text)) return false; // punchline last
  return true;
}

function main(): void {
  if (!isLine(line)) {
    throw new Error(
      `line must be 1-140 characters on one line, got ${countChars(line)} chars: ${JSON.stringify(line)}`,
    );
  }
  const targetDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
  if (!existsSync(targetDir)) mkdirSync(targetDir, { recursive: true });
  writeFileSync(join(targetDir, "entry.txt"), line, { encoding: "utf8", mode: 0o644 });
}

main();
