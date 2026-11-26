// The Battery's Last Text to Its Charger
// One line of plain text, at most 200 characters: the phone battery's
// final message to the charger it waited for all day.
//
// The joke: the battery is not just dying, it is jealous. It waited all
// day at 1% while the charger was off charging somebody else's phone,
// so its last act is petty revenge - dying, and taking the Wi-Fi
// password with it. The punchline lands in the final words.
// Why this line, not a sadder one: a dying-battery complaint is the
// obvious angle every entrant reaches for, so the entry earns its keep
// by making the battery a jealous ex instead. The charger did not
// forget the battery; it chose another phone. That betrayal is the
// setup, the 1% wait is the receipt, and the stolen Wi-Fi password
// is the revenge - petty, specific, and funnier on a second read,
// because a dead battery can no longer be argued with.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I waited all day at 1% while you were off charging her phone. Fine. I'm dying now \u2014 and I'm taking the Wi-Fi password with me.";

// Gate: the competition accepts 1-200 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} is outside 1-200 characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${ENTRY.length} chars)`);
