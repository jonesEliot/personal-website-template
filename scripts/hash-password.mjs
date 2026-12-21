// Remplace le mot de passe en clair du .env par son hash, et génère SECRET.
// Pour changer de mot de passe : remplir LOGIN_PASSWORD, puis relancer la commande.
import { randomBytes } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { parseEnv } from "node:util";
import { hash, truncates } from "bcryptjs";

let content = readFileSync(".env", "utf8");
const { LOGIN_PASSWORD, SECRET } = parseEnv(content);

function setVariable(name, value) {
  // Next.js interprète les "$" d'un .env : il faut les échapper
  // Docker Compose lit aussi ce fichier : avec des guillemets doubles, il lit "\$" comme Next.js
  const line = `${name}="${value.replaceAll("$", "\\$")}"`;
  const existing = new RegExp(`^${name}=.*$`, "m");
  content = existing.test(content)
    ? content.replace(existing, () => line)
    : `${content.trimEnd()}\n${line}\n`;
}

if (LOGIN_PASSWORD && truncates(LOGIN_PASSWORD)) {
  console.error("Password too long: bcrypt only uses the first 72 bytes.");
  process.exit(1);
}

if (LOGIN_PASSWORD) {
  setVariable("LOGIN_PASSWORD_HASH", await hash(LOGIN_PASSWORD, 10));
  setVariable("LOGIN_PASSWORD", "");
}

// Un nouveau mot de passe change aussi SECRET, ce qui ferme les anciennes sessions
if (LOGIN_PASSWORD || !SECRET) {
  setVariable("SECRET", randomBytes(24).toString("base64url"));
}

writeFileSync(".env", content);
console.log(LOGIN_PASSWORD ? "Password hashed in .env" : "No new password in .env");
