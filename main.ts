// A router confesses: this tiny program emits one jealous excuse and nothing else.
// The comedy hinge is physical — a cable gets plugged in, a human gets sent crawling.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const cableEnvyConfession =
  "I got jealous watching the ethernet cable plug straight into your laptop,";
const sofaApologyDemand =
  "so I dropped your call and made you crawl behind the sofa to apologise to me in person.";

function stitchJealousyReport(): string {
  // Two halves, one breath: motive first, petty revenge second.
  return [cableEnvyConfession, sofaApologyDemand].join(" ");
}

// Design note, expanded after the first working draft:
// - Beat one names the rival (the ethernet cable) and the intimate act it gets.
// - Beat two converts envy into sabotage, then into a humiliating errand.
// - The audit below exists so a future tweak cannot quietly break the
//   one-line contract or drift past the character ceiling unnoticed.

interface SofaApologyAudit {
  characterTally: number;
  singleLineConfirmed: boolean;
  rivalNamedInOpening: boolean;
  crawlDemandedAtClose: boolean;
}

function auditSofaApology(candidate: string): SofaApologyAudit {
  if (candidate.length < 1 || candidate.length > 200) {
    throw new Error(`excuse length ${candidate.length} falls outside 1-200 characters`);
  }
  if (candidate.includes("\n") || candidate.includes("\r")) {
    throw new Error("the router insists on exactly one line, no line breaks allowed");
  }
  return {
    characterTally: candidate.length,
    singleLineConfirmed: true,
    rivalNamedInOpening: candidate.startsWith("I got jealous watching the ethernet cable"),
    crawlDemandedAtClose: candidate.endsWith("apologise to me in person."),
  };
}

const jealousyReport = stitchJealousyReport();
const apologyAudit = auditSofaApology(jealousyReport);
if (!apologyAudit.rivalNamedInOpening || !apologyAudit.crawlDemandedAtClose) {
  throw new Error("the jealousy arc lost either its rival or its sofa crawl");
}

const routerCorner = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(routerCorner, { recursive: true });
writeFileSync(join(routerCorner, "entry.txt"), jealousyReport, "utf8");
console.log(`blinking-light confession filed (${jealousyReport.length} chars)`);
