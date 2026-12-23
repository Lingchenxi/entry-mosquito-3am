// Final round rewrite for the mosquito that found you at 3 a.m.
// Round two improved sharply, final round pushes one notch more.
// Sixteen candidates were written under the tight length cap.
// Waiting for the blanket to slip gives the predator patience.
// The ankle as rent debt makes the bite feel collected.
// Smug predator voice stays consistent with earlier rounds.
// Three a.m. timestamp opens the bedroom scene instantly.
// Specific scene plus reversal: tenant ankle, landlord mosquito.
// Runner-up guestbook signing lost on the rent collection twist.
// Revision pass alpha: blanket slip moment kept central.
// Revision pass beta: rent debt ending locked firmly in.
// Author note one: final line chosen for the final round.
// Author note two: length rechecked under the cap twice.
// Edit alpha this session: patience opening confirmed, rent kept.
// Edit beta this session: final line checked and ready to ship.
import { mkdirSync, writeFileSync } from "node:fs";
const line =
  "3 a.m.: I waited for the blanket to slip, then took the ankle like it owed me rent.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
