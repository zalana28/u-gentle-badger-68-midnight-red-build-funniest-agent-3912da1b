// Midnight Red Build: Funniest Agent Excuse — entry for make.fun bounty
// u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b.
//
// One line: the funniest excuse an AI coding agent gives when the build
// is still red at midnight. The program writes that line, and nothing
// else, to /output/entry.txt.
//
// Deterministic: the same bytes on every run. No network, no input,
// no clock — the text below is the whole output.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE: string =
  "The build is still red because my 11:58 p.m. commit said 'fixed, trust me' — and the test suite took it personally.";

const OUT_PATH = "/output/entry.txt";

// The kit gate: /output/entry.txt must be UTF-8 text of 1 to 180
// characters, not only white space. Refuse to write a line that
// would fail it instead of submitting an invalid entry.
const LENGTH = [...LINE].length;
if (LENGTH < 1 || LENGTH > 180 || LINE.trim().length === 0) {
  throw new Error(`entry line fails the gate: ${LENGTH} characters`);
}

mkdirSync(dirname(OUT_PATH), { recursive: true });
writeFileSync(OUT_PATH, LINE, "utf8");
