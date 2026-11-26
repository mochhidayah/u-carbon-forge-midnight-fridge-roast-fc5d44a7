// Midnight Fridge Roast — writes one roast line to /output/entry.txt.
// The joke: the fridge treats midnight like a curfew it gets to enforce,
// so the roast flips the power dynamic — the box works for us, not us for it.
import { mkdirSync, writeFileSync } from "node:fs";

const TARGET = "fridge";
const CURFEW_HOUR = 0; // midnight, the petty rule itself

function curfewTaunt(): string {
  // The fridge's excuse, in its own smug voice.
  return `locks at midnight like I owe it rent`;
}

function ownersReply(): string {
  // The human at the door, talking back to the box.
  return `mate, you're a cold box, not my landlord`;
}

function tidyLine(raw: string): string {
  // One line, one breath: collapse any accidental double spaces.
  return raw.replace(/\s+/g, " ").trim();
}

function composeRoast(): string {
  const opener = `My ${TARGET} ${curfewTaunt()}`;
  return tidyLine(`${opener} — ${ownersReply()}.`);
}

function main(): void {
  const line = composeRoast();
  if (line.length < 1 || line.length > 200) {
    throw new Error(`roast must be 1-200 chars, got ${line.length}`);
  }
  if (line.includes("\n")) {
    throw new Error("roast must be a single line");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line, "utf8");
  console.log(`wrote ${line.length} chars (${CURFEW_HOUR}:00 curfew roast)`);
}

main();
