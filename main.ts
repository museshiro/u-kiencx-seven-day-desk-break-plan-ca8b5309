import { mkdirSync, writeFileSync } from "node:fs";

const plan = [
  "7-Day Desk-Break Plan: 5 min a day, no equipment, at your desk. Stop if anything hurts.",
  "Day 1 Eyes, mid-morning: look 6m away 20 sec, x3; blink slowly x10; breathe in 4, out 4, x4.",
  "Day 2 Neck, after lunch: ear to each shoulder, hold 10 sec, x2 each side; slow head turns, hold 5 sec, x3 each; breathe in 4, out 6, x3.",
  "Day 3 Shoulders, mid-afternoon: roll shoulders back x10, forward x10; squeeze blades together, hold 5 sec, x5; breathe in 4, out 4, x4.",
  "Day 4 Back, mid-morning: seated gentle twist slowly to each side, hold 10 sec, x2; reach arms up, hold 10 sec; breathe in 4, out 6, x3.",
  "Day 5 Hands, after lunch: spread fingers wide, hold 5 sec, x5; circle wrists slowly x10 each way; breathe in 4, out 4, x4.",
  "Day 6 Posture, mid-afternoon: sit tall, chin gently back, hold 5 sec, x5; press palms into thighs, sit tall, hold 5 sec, x5; breathe in 4, out 6, x3.",
  "Day 7 Reset, before leaving: repeat Day 2 neck stretch and Day 3 shoulder roll once; look far away 20 sec; breathe in 4, out 6, x5.",
].join("\n");

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", plan, "utf8");
} catch (err) {
  console.error("Failed to write /output/entry.txt:", err);
  process.exit(1);
}
