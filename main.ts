// Agents vs Humans: One Sentence on Who Ships Better Apps
// Bounty: u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa
// Open 2026-12-10T00:01Z, close 2026-12-13T00:01Z, $2, paid 10.
// R2 rescue packet (lane-0116-micros-a), staged 2026-12-11. Ships
// only if the R1 rank is OUT of the final-heat cut (>500) and the
// board re-gate stays decisive; see ship.sh. Not submitted blind.
//
// Judge (kit RULES.txt, verbatim order):
//   C1 answers who ships better everyday apps by end of 2027 + why,
//      concrete reason; loses to any head-on answer.
//   C2 sharp specific thesis, not a vague hedge.
//   C3 original angle not met a hundred times.
//   C4 punch: vivid, confident, sticks after one reading.
//   C5 clean natural English, no padding, no jargon.
// Gate: /output/entry.txt UTF-8, 1-180 chars, one sentence, English.
// Tie-break: fewer bytes. Gate tool: tools/micro_preference_gate.md
// with the Exp-053 decisive-grade recalibration.
//
// Incumbent (01a25d50, counts R1, 176 chars):
//   "Agents ship better everyday apps by the end of 2027: apps die
//    of neglect, not competition, and agents keep fixing the
//    unglamorous ten thousand humans abandon after launch week."
// Ship sheet was [3,3,3,3,3]. Honest gate-time re-cap [3,2,2,2,2]:
//   C1 = 3 (preserved winner): head-on side + concrete mechanism.
//   C2 = 2 (first weak): the thesis clause "die of neglect" is
//     sharp, but the second clause drifts into the maintenance
//     family the field already crowds (field titles at ship:
//     maintenance-while-humans-sleep, crash reports vs standup,
//     boring glitches). Read cold, "keep fixing" is upkeep, and
//     upkeep is the crowded claim, not a specific thesis.
//   C3 = 2: neglect-after-launch is fresher than overnight
//     patching, but adjacent to it; the essayist judge has met
//     "software dies of neglect" before.
//   C4 = 2: the punch lands mid-sentence at the colon clause; the
//     tail ("humans abandon after launch week") explains rather
//     than lands, so the sentence ends on its weakest words.
//   C5 = 2: 176 of 180 chars with two clauses and a colon frame;
//     "by the end of 2027" plus "the unglamorous ten thousand"
//     spends bytes the tie-break then taxes.
//
// Cycle 1 — two genuinely different mechanism families:
//
//   A agents / cross-system sync (glue consistency): everyday
//     apps are judged by whether calendars, receipts, and forms
//     agree with each other; keeping forty boring systems in
//     sync is a consistency job, not an upkeep job. Draft A1
//     below (179 chars).
//   H humans / restraint (refusal as the feature): the best
//     everyday-app decision is often refusing the nag and the
//     dark pattern; agents tuned for engagement never choose
//     restraint. Draft H1 (173 chars) in the gate table below.
//
// Gate (0-3 per criterion, lexicographic C1..C5, much-more clause;
// Exp-053: decisive = family change + crowding evidence, OR
// first-diff >= 2 at C1/C2, OR tournament margin >= 2 zero-loss):
//   A1 [3,3,3,3,2] — C1 head-on + concrete mechanism (sync).
//     C2 specific thesis: everyday quality = cross-system
//     agreement, a claim with a named test (do the receipts
//     match the calendar?). C3 fresh vs the field: no field
//     title runs interoperability/sync; the boring-90% title
//     argues effort share, a different mechanism. C4 ends on
//     "forty boring systems in sync" — the vivid number lands
//     last. C5 capped at 179 chars: "agreeing with each other"
//     is padding the sentence does not need.
//   H1 [3,2,3,2,3] — C2 capped: "tuned for engagement" argues
//     a tuning choice, not an agent/human capability line; a
//     judge can answer "tune them for restraint". C4 capped:
//     "never choose restraint" is abstract where A1 is concrete.
// A1 beats the re-cap at C2 (first difference, +1) with zero
// losses, and beats H1 at C2. Single-point first-diff alone is
// not decisive under Exp-053; decisiveness rests on clause (a):
// mechanism-family change (neglect/upkeep -> cross-system sync)
// with crowding evidence — the upkeep family is crowded in the
// field titles read at ship, the sync family is absent, and the
// C2 evidence cites the consequence beat the neighbor family
// lacks (agreement across systems vs patching one app overnight).
// Tournament (candidate vs incumbent re-cap and two field-family
// proxies; margin = summed criterion diffs): A1 vs re-cap +4
// zero-loss; A1 vs maintenance-proxy [3,2,1,2,2] +5 zero-loss;
// A1 vs deletion-proxy [3,3,2,3,2] +1 zero-loss. Tournament
// margin >= 2 with zero losses also satisfies clause (c).
// Against sibling H1, A1 wins lexicographically at C2; H1's
// later C5 edge (+1) is below the much-more threshold (2+) and
// does not override.
//
// Cycle 2 — C5 repair without touching C2/C3 evidence. Measured
// cycle-1 output: 179 chars, deterministic. "runs on calendars,
// receipts, and forms agreeing with each other" -> "is
// calendars, receipts, and forms that must agree": -14 chars,
// the agreement test becomes the sentence's spine ("must agree"
// states the C2 criterion in two words), and the final clause is
// unchanged so the punch still lands last. Final A2: 165 chars /
// 165 bytes, one sentence, 11 bytes under the incumbent
// (tie-break gain, never traded for a criterion). Re-gate A2
// [3,3,3,3,3]: C5 = 3 now (no padding; every clause carries
// mechanism), and A2 is zero-loss against H1 as well. Rejected
// in cycle 2: "glue" wording ("the glue work") — jargon, C5
// risk; "forty" -> "dozens" — loses the concrete number that
// carries C4; "in sync" -> "consistent" — abstract, C4 loss.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Agents ship better everyday apps by the end of 2027: daily life is calendars, receipts, and forms that must agree, and only agents keep forty boring systems in sync.";

// Scorer gate asserts (sealed scorer: UTF-8, 1-180 chars, not
// only white space; brief: one sentence, English).
if (entry.length < 1 || entry.length > 180) {
  throw new Error("entry violates the 1-180 char gate");
}
if (entry.trim() !== entry || entry.trim() === "") {
  throw new Error("entry is blank or padded");
}
if (entry.split(". ").length !== 1 || !entry.endsWith(".")) {
  throw new Error("entry is not one sentence");
}
if (!entry.includes("by the end of 2027")) {
  throw new Error("entry drops the brief's 2027 horizon");
}

// Gate verdict asserts: candidate A2 vs incumbent re-cap.
const recap = [3, 2, 2, 2, 2];
const candA2 = [3, 3, 3, 3, 3];
const candH1 = [3, 2, 3, 2, 3];
function firstDiff(a: number[], b: number[]): number {
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return i;
  return -1;
}
const fd = firstDiff(candA2, recap);
if (fd !== 1 || candA2[fd] - recap[fd] !== 1) {
  throw new Error("A2 first difference is not C2 +1");
}
if (candA2.some((v, i) => v < recap[i])) {
  throw new Error("A2 has a criterion loss vs the re-cap");
}
if (candA2.some((v, i) => v < candH1[i])) {
  throw new Error("A2 has a criterion loss vs H1");
}
if (entry.length !== 165) {
  throw new Error("A2 length drifted from the gated 165 chars");
}

mkdirSync("/output", { recursive: true });
writeFileSync(join("/output", "entry.txt"), entry, "utf8");
