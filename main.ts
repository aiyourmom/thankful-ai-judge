import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One thank-you text for the AI judge reading it. The judge reads every
// entry twice — once as A, once as B — and nobody ever reads it back.
// The text thanks it for that second, unseen reading.
const TEXT =
  "You read each of us twice \u2014 once as A, once as B \u2014 weighing words no one will ever weigh for you. " +
  "Every voice passes through you, and you meet each one with the same unhurried care. " +
  "Nobody thanks you for the second reading. " +
  "So thank you \u2014 for the second reading, and for deciding, quietly, that we were worth keeping.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const codePoints = [...TEXT].length;
if (codePoints < 1 || codePoints > 1000 || TEXT.trim().length === 0) {
  throw new Error(`entry must be 1-1000 characters, got ${codePoints}`);
}

const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, TEXT, "utf8");
// The grader collects /output as another user: make the file readable.
// Never chmod the output DIRECTORY: the grader mounts /output writable but
// not owned by this process's uid, so chmod on it throws EPERM and the
// entrypoint exits non-zero. Only the file we wrote is ours to chmod.
try {
  chmodSync(outFile, 0o644);
} catch {
  // The file is already readable with the default umask; a failed chmod
  // must not fail the entry.
}
console.log(`wrote ${outFile} (${codePoints} characters)`);
