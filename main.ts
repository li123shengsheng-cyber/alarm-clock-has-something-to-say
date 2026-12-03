// Your Alarm Clock Has Something to Say
// make.fun bounty u-starguin-your-alarm-clock-has-something-to-say-c50d866b
// Writes one line in the voice of an alarm clock waking its owner at 5 AM
// (1-200 chars), spoken by the clock, to /output/entry.txt.
// Node 22 stdlib only, no network, no input. Deterministic output.

import { mkdirSync, writeFileSync } from "node:fs";

// Final (revised from draft v1): draft v1 was a plain, bossy wake-up
// order — on-subject, but any clock at any hour could say it, with no
// personality beyond volume and no turn. The revision gives the clock
// a quietly put-upon personality only a 5 AM clock can have: it has no
// eyes, no coffee and no snooze button of its own, yet it is the one
// awake on time. The turn lands at the end — the clock threatens to
// tell the sun the owner is making it rise first again, which earns
// the 5 AM setting (even the sun is not up yet) and stays tender-smug
// rather than merely loud, consistent to the last word.
const ENTRY =
  "It's 5 AM — I have no eyes, no coffee and no snooze button of my own, yet I'm awake on time, so get up before I tell the sun you're making it rise first again.";

const chars = [...ENTRY].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry is ${chars} chars, must be 1-200`);
}
if (!ENTRY.trim()) throw new Error("entry is only whitespace");
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry must not start or end with whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${chars} chars)`);
