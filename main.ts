import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "I saw your hand, I truly did, but the driver was mid-sip of gas-station coffee and I have learned from experience what a sudden stop does to that lid.";

if (excuse.length < 1 || excuse.length > 280) throw new Error("entry length out of gate");
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n");
console.log(excuse);
