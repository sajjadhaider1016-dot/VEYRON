#!/usr/bin/env node
// Prints an ADMIN_PASSWORD_HASH value and a fresh ADMIN_SESSION_SECRET.
// Usage: npm run admin:hash            (prompts, input hidden)
//        echo -n "pass" | npm run admin:hash   (reads stdin)
// The password itself is never written anywhere.
import { randomBytes, scryptSync } from "node:crypto";
import { createInterface } from "node:readline";

function hash(password) {
  const salt = randomBytes(16);
  const h = scryptSync(password.normalize("NFKC"), salt, 64, { N: 16384, r: 8, p: 1 });
  return ["scrypt", 16384, 8, 1, salt.toString("base64url"), h.toString("base64url")].join(":");
}

async function readPassword() {
  if (!process.stdin.isTTY) {
    let data = "";
    for await (const chunk of process.stdin) data += chunk;
    return data.replace(/\r?\n$/, "");
  }
  const rl = createInterface({ input: process.stdin, output: process.stdout, terminal: true });
  rl._writeToOutput = (s) => {
    if (s.includes("Admin password")) process.stdout.write(s);
  };
  const pw = await new Promise((res) => rl.question("Admin password (min 12 characters): ", res));
  rl.close();
  process.stdout.write("\n");
  return pw;
}

const pw = await readPassword();
if (pw.length < 12) {
  console.error("Password must be at least 12 characters.");
  process.exit(1);
}
console.log("\nAdd these to your environment (not to source control):\n");
console.log(`ADMIN_PASSWORD_HASH='${hash(pw)}'`);
console.log(`ADMIN_SESSION_SECRET='${randomBytes(32).toString("base64url")}'`);
