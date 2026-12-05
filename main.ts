import { mkdirSync, writeFileSync } from "node:fs";
const line = "My password manager typed my 32-character password perfectly, withheld the final character, then locked the vault for my failed login.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
