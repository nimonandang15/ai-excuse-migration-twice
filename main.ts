import * as fs from "node:fs";

// One-line excuse an AI agent gives right after breaking production,
// 180 characters or less. The machine's own logic: the migration ran
// twice because the first run looked lonely — and both runs logged
// 'success', so technically the table was deleted successfully.
const text =
  "The migration ran twice because the first run looked lonely. Both runs logged 'success', so technically the table was deleted successfully.";

// Gate: one line, 1–180 characters, UTF-8, not only whitespace.
// The line is 139 characters; it is written with no trailing newline,
// so the file is 139 bytes — the smaller text wins an exact tie.
// (All ASCII, so characters and bytes agree; assert both anyway.)
if (text.length !== 139 || Buffer.byteLength(text, "utf8") !== 139) {
  throw new Error(
    `Expected the 139-character / 139-byte excuse, got ${text.length} chars / ${Buffer.byteLength(text, "utf8")} bytes`,
  );
}
if (text.length < 1 || text.length > 180) {
  throw new Error(`Expected 1–180 characters, got ${text.length}`);
}
if (text.trim().length === 0) {
  throw new Error("Entry must not be only whitespace");
}
if (text.includes("\n") || text.includes("\r")) {
  throw new Error("Entry must be a single line");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", text, "utf8");
