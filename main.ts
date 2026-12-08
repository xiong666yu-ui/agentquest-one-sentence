import { mkdirSync, writeFileSync } from "node:fs";

const sentence =
  "Put a '3 friends to unlock' bar on every badge: after minting, your daily check-in streak pays nothing until three friends mint the same badge, so every minter must bring in three more minters and then check in daily to keep the streak.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", sentence, "utf8");
