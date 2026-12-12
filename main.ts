// wifi-excuse-line
//
// Design: the router confesses why it dropped the connection. It got
// jealous watching the ethernet cable plug straight into the laptop,
// so it dropped the call and made the owner crawl behind the sofa to
// apologise in person. The concrete victim is the owner on hands and
// knees behind the furniture; the ending is a new event (the crawl
// and the apology), not a summary or a sentiment. Deliberately avoids
// the crowded microwave, blinking-light and device-count jokes.
//
// MAKEFUN_OUTPUT_DIR, when set, overrides the default /output directory.
// The program is deterministic: it always writes the same single line.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

interface Beats {
  jealousy: string;
  retaliation: string;
  humiliation: string;
}

const BEATS: Beats = {
  jealousy:
    "I got jealous watching the ethernet cable plug straight into your laptop,",
  retaliation: "so I dropped your call",
  humiliation:
    "and made you crawl behind the sofa to apologise to me in person.",
};

const LINE = `${BEATS.jealousy} ${BEATS.retaliation} ${BEATS.humiliation}`;

interface LineReport {
  ok: boolean;
  length: number;
  problems: string[];
}

function checkLine(line: string): LineReport {
  const problems: string[] = [];
  if (line.length < 1 || line.length > 200) {
    problems.push(`entry length ${line.length} outside 1-200 chars`);
  }
  if (line !== line.trim()) {
    problems.push("entry has leading or trailing whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    problems.push("entry contains a newline");
  }
  return { ok: problems.length === 0, length: line.length, problems };
}

const report = checkLine(LINE);
if (!report.ok) {
  throw new Error(report.problems.join("; "));
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
