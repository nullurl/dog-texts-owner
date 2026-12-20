// The Funniest Text Your Dog Would Send You
// One line, at most 160 characters, written to /output/entry.txt.
// Voice notes: lowercase, urgent about food, zero grasp of how
// long four minutes actually is, and a confession tacked on last
// because the sock thing was going to come out anyway.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const MAX_CHARS = 160;
const TARGET = "/output/entry.txt";

const text =
  "human. bowl empty 4 minutes now. i have contacted the cat. " +
  "we are unionizing. also i ate your sock. sorry. it smelled like you";

function assertSendable(line: string): void {
  const problems: string[] = [];
  if (line.length === 0) problems.push("empty text");
  if (line.length > MAX_CHARS) {
    problems.push(`${line.length} chars exceeds the ${MAX_CHARS} gate`);
  }
  if (/[\r\n]/.test(line)) problems.push("a text is one line, not two");
  if (line !== line.trim()) problems.push("stray padding at an edge");
  if (problems.length > 0) throw new Error(problems.join("; "));
}

assertSendable(text);
mkdirSync("/output", { recursive: true });
writeFileSync(TARGET, text + "\n", "utf8");

const onDisk = readFileSync(TARGET, "utf8").trimEnd();
if (onDisk !== text) throw new Error("file on disk differs from the text");
assertSendable(onDisk);
console.log(`sent ${onDisk.length}/${MAX_CHARS} chars to ${TARGET}`);
