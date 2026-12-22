import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LIMIT = 160;
const entry =
  "Thermostat tattled: 74 degrees. I unplugged the Wi-Fi so the dishes could confess. Not a negotiation. Love, Dad";

function audit(text: string): void {
  if (!text.trim()) throw new Error("entry is empty");
  if (text.includes("\n")) throw new Error("entry must be one line");
  // Gate counts the whole file, so reserve headroom for the trailing newline.
  if (text.length + 1 > LIMIT) throw new Error(`entry too long: ${text.length + 1}/${LIMIT}`);
  for (const anchor of ["Thermostat", "Dad"]) {
    if (!text.includes(anchor)) throw new Error(`missing anchor: ${anchor}`);
  }
  // Dad texts are blunt and brief: cap word count so the punch stays one breath.
  const words = text.split(/\s+/).length;
  if (words > 30) throw new Error(`too wordy for a dad text: ${words} words`);
  if (!/[.!?]$/.test(text.trim()) && !text.endsWith("Dad")) {
    throw new Error("entry should end like a finished text");
  }
}

audit(entry);
const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry + "\n", "utf8");
chmodSync(out, 0o644);
console.log(entry);
