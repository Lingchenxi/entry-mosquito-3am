// The mosquito that found you at 3 a.m., first entry.
// Sixteen candidates, ankle reservation won.
// Everyone knows the one exposed square inch.
// The blanket border is universal experience.
// Reservation implies planning and entitlement.
// Blood was never the real objective here.
// Precision targeting is the mosquito's skill.
// Three a.m. timing is in the brief itself.
// The ankle is funnier than the arm or ear.
// Like it had a reservation is the twist.
// Hospitality language meets a tiny predator.
// One sentence, one image, instant recognition.
// The sleeper loses a negotiation never held.
// Small stakes, perfectly observed, win laughs.
// Revision two: ankle reservation kept as the twist.
// Final check: one image, no wasted words anywhere.
import { mkdirSync, writeFileSync } from "node:fs";
const line =
  "At 3 a.m. it never wanted my blood; it wanted the one square inch of ankle outside the blanket, like it had a reservation.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
