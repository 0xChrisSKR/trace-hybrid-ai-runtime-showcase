import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const required = [
  "README.md",
  "LICENSE",
  ".gitignore",
  ".github/workflows/ci.yml",
  "assets/diagrams/hybrid-architecture.mmd",
  "docs/EVIDENCE_MATRIX.md",
  "docs/CURRENT_STATUS.md",
  "docs/PUBLIC_STATUS_DESIGN.md",
  "docs/CLAIM_BOUNDARY.md",
  "docs/SECURITY.md",
  "docs/WITS_104_INTERVIEW_COPY_ZH.md",
];

let failed = false;

for (const relative of required) {
  if (!fs.existsSync(path.join(root, relative))) {
    console.error(`Missing required file: ${relative}`);
    failed = true;
  }
}

const forbiddenNames = new Set([".env", "id_rsa", "id_ed25519"]);
const forbiddenPatterns = [
  /BEGIN (?:RSA|OPENSSH|EC|DSA|PRIVATE) KEY/i,
  /(?:api[_-]?key|secret|password|private[_-]?key)\s*[:=]\s*["'][^"']{8,}["']/i,
  /\b(?:10|127)\.(?:\d{1,3}\.){2}\d{1,3}\b/,
  /\b192\.168\.(?:\d{1,3}\.)\d{1,3}\b/,
  /\b172\.(?:1[6-9]|2\d|3[01])\.(?:\d{1,3}\.)\d{1,3}\b/,
  /[A-Za-z]:[\\/](?:Users|trace|Windows)[\\/]/i,
  /\/(?:home|opt|etc)\/[A-Za-z0-9_.-]+/i,
  /\b0x[a-fA-F0-9]{40}\b/,
];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    const relative = path.relative(root, full).replaceAll("\\", "/");
    if (relative === ".git" || relative.startsWith(".git/")) continue;

    if (entry.isDirectory()) {
      walk(full);
      continue;
    }

    if (forbiddenNames.has(entry.name)) {
      console.error(`Forbidden file: ${relative}`);
      failed = true;
    }

    if (!/\.(?:md|mmd|json|ya?ml|js|mjs|txt|example|gitignore)$/i.test(entry.name)) {
      continue;
    }

    const content = fs.readFileSync(full, "utf8");
    for (const pattern of forbiddenPatterns) {
      if (pattern.test(content)) {
        console.error(`Forbidden pattern ${pattern} in ${relative}`);
        failed = true;
      }
    }
  }
}

walk(root);

if (failed) process.exit(1);
console.log("Public showcase validation passed.");
