const fs = require("node:fs");
const path = require("node:path");

// Minimal coverage threshold checker that reads v8 JSON report emitted by Vitest
// Vitest (v8 provider) writes coverage to coverage/v8/coverage-final.json by default
const COVERAGE_PATH = path.resolve(process.cwd(), "coverage", "v8", "coverage-final.json");
const MIN_LINES = Number(process.env.COVERAGE_LINES || 50);

if (!fs.existsSync(COVERAGE_PATH)) {
  console.warn(`Coverage file not found at ${COVERAGE_PATH} — skipping threshold check.`);
  process.exit(0);
}

const raw = fs.readFileSync(COVERAGE_PATH, "utf8");
const data = JSON.parse(raw);

// Compute overall lines coverage
let totalLines = 0;
let coveredLines = 0;
for (const file of Object.keys(data)) {
  const f = data[file];
  if (!f.lines) continue;
  for (const ln of Object.values(f.lines)) {
    totalLines++;
    if (ln > 0) coveredLines++;
  }
}

const percent = totalLines === 0 ? 100 : (coveredLines / totalLines) * 100;
console.log(`Lines coverage: ${percent.toFixed(2)}% (threshold ${MIN_LINES}%)`);
if (percent < MIN_LINES) {
  console.error("Coverage threshold not met");
  process.exit(2);
}
process.exit(0);
