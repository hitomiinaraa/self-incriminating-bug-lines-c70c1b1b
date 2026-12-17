// A complaint works best when the complainer supplies the evidence.
// Here the opening sounds like a routine support ticket.
// Then a small act of tidiness quietly becomes the whole problem.
// Nothing breaks through malice, bad luck, or faulty machinery.
// The failure follows from one tidy decision taken too literally.
// Readers need no technical background to spot the circular trap.
// Each clause stays plain so the final two words can spring it.
// The delay matters: cause arrives late, after sympathy forms.
// By the end, help would require undoing the reporter's own filing.
// That reversal is the laugh, delivered without a second sentence.
// Brevity also keeps the confession sounding blissfully unaware.
import { mkdirSync, writeFileSync } from "node:fs";
const entry = "BUG: Password manager locked me out after I changed its password and saved the new one inside it";
// Patience is often just knowing which second not to spend.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
