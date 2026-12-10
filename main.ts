import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

function loadEntry(): string {
  const scriptDir = dirname(fileURLToPath(import.meta.url));
  const text = readFileSync(join(scriptDir, "entry.txt"), "utf-8").trim();
  if (text.length === 0) throw new Error("entry.txt is blank");
  if (text.length > 140) throw new Error("entry.txt exceeds 140 characters");
  return text;
}

function resolveOutDir(): string {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  return outDir;
}

const text = loadEntry();
const outDir = resolveOutDir();

// Never write into the script's own directory: the grader runs with the
// entry directory read-only, so the only writable target is the output
// directory supplied by the environment. Never delete the output dir.
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf-8");
