import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

// The Friday Ship Lie-Off — one line, at most 140 characters:
// the most convincing lie a developer tells themselves right before
// shipping on a Friday.
const LINE =
  "It's fine to ship Friday — the bugs clocked out at five like everyone else.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (LINE.length > 140) {
  throw new Error(`entry is ${LINE.length} chars, over the 140-char gate`);
}
mkdirSync(outDir, { recursive: true });
const outPath = `${outDir}/entry.txt`;
writeFileSync(outPath, LINE, "utf8");
chmodSync(outPath, 0o644);
