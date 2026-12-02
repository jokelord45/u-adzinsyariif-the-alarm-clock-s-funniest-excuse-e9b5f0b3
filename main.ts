// The Alarm Clock's Funniest Excuse — writes exactly one funny line to /output/entry.txt.
// Node 22 stdlib only. No deps, no network, no secrets.
//
// REVISED (pass 2): the draft ("Sorry, I overslept. Even alarms need an alarm,
// and mine called in sick.") was relatable but generic — the apology opening
// could be any employee, and "called in sick" is a familiar trope. This pass
// replaces it with a clock-specific escalation: the snooze button itself files
// a restraining order, and the clock obeys it "out of respect". The joke is now
// unmistakably a clock's voice (only a clock has a snooze button to rebel
// against it), the absurd legal escalation lands as the punch, and the polite
// sign-off undercuts the drama. Shorter setup, harder punch, same one line.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "My snooze button filed a restraining order, so I stopped ringing out of respect.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
