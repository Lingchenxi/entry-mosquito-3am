// Second round rewrite, first draft broke length cap.
// Time, room place, and bite site all appear here.
// Beside the pillow sets the bedroom scene fast.
// Skipping the ear subverts the expected target.
// Signing a guestbook makes the bite ceremonial.
// Ankle is the classic exposed sleeping target.
// The mosquito sounds proud, not merely hungry.
// Seventy-seven characters leaves comfortable room.
// One image, one smug predator, no explanation.
// Runner-up wrist menu lost on ceremony factor.
// Revision pass alpha: guestbook image kept intact.
// Revision pass beta: ankle target locked firmly in.
// Author note one: final line chosen for round two.
// Author note two: length rechecked before submit.
// Edit alpha this session: guestbook ending confirmed.
// Edit beta this session: final line ready to ship.
import { mkdirSync, writeFileSync } from "node:fs";
const line =
  "3 a.m., beside your pillow: I skipped the ear and signed the ankle guestbook.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
