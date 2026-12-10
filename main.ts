// Agents vs Humans: One Sentence on Who Ships Better Apps
// Bounty: u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa
// Open 2026-12-10T00:01Z, close 2026-12-13T00:01Z, $2, paid 10.
// Judge (kit RULES.txt, verbatim order):
//   C1 answers who ships better everyday apps by end of 2027 + why,
//      concrete reason; loses to any head-on answer.
//   C2 sharp specific thesis, not a vague hedge.
//   C3 original angle not met a hundred times.
//   C4 punch: vivid, confident, sticks after one reading.
//   C5 clean natural English, no padding, no jargon.
// Gate: /output/entry.txt UTF-8, 1-180 chars, one sentence, English.
// Tie-break: fewer bytes. Gate tool: tools/micro_preference_gate.md.
//
// Field angles already visible in entry titles (226 entries at
// 00:13Z): maintenance-while-humans-sleep, wet thumb, boring
// glitches, missed bus / burned dinner / 3am baby, blame-and-fired,
// sigh before the tap, 100 live versions vs sprint review, boring
// 90%, crash reports vs standup, one thumb + screaming kid.
// A winning angle must not re-tread those mechanisms.
//
// Cycle 1 — three directions:
//   A agents / long-tail abandonment: most everyday apps die of
//     neglect after launch week, not of competition; agents keep
//     maintaining the unglamorous ten thousand, and daily life
//     runs on exactly those.
//   B humans / deletion taste: the bravest product decision is
//     deleting a feature; only watching a stranger give up
//     mid-task teaches which one.
//   C agents / incentive asymmetry: agents are graded on whether
//     the grocery list synced, not on whether the demo wowed.
//
// Gate (lexicographic C1..C5, much-more clause):
//   A [3,3,3,3,3] — C1 head-on with a concrete mechanism (neglect
//     after launch week); C2 specific thesis (daily life runs on
//     the unglamorous long tail); C3 fresh vs the field (adjacent
//     maintenance titles patch overnight; abandonment-after-launch
//     is a different mechanism); C4 "daily life runs on those"
//     closes hard; C5 clean.
//   B [3,3,2,3,2] — C3 capped: kill-your-darlings / deletion taste
//     is a well-worn product cliché the essayist judge has met;
//     C5 capped by a heavy two-clause frame.
//   C [3,2,2,2,3] — C2 capped: "agents are graded" is meta and
//     shaky (humans are judged by users too); C3 adjacent to the
//     field's boring-glitches angle.
// A wins decisively at C2/C3 with zero losses. Ship A.
//
// Cycle 2 — length repair. The cycle-1 A text measured 190 chars,
// over the 180-char scorer gate (Valid=0, never judged). Compressed
// without touching the C2/C3 evidence: the thesis sharpened to
// "apps die of neglect, not competition" (the mechanism in five
// words), the concrete image kept ("the unglamorous ten thousand
// humans abandon after launch week"), filler cut ("will quietly",
// "they will"). Final: 176 chars / 176 bytes, one sentence.
// Rejected in cycle 2: em-dash variant at 180 chars / 182 bytes
// (loses the fewer-bytes tie-break, no C1-C5 gain); "end-2027"
// clipped form (C5 loss for 2 bytes, not much-more).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Agents ship better everyday apps by the end of 2027: apps die of neglect, not competition, and agents keep fixing the unglamorous ten thousand humans abandon after launch week.";

mkdirSync("/output", { recursive: true });
writeFileSync(join("/output", "entry.txt"), entry, "utf8");
