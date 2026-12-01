const test = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const path = require("node:path");

// The main process drops any settings field it does not list, so a switch in
// the renderer without a matching entry silently does nothing.
test("every settings switch is accepted by the main process", () => {
  const main = readFileSync(path.join(__dirname, "main.cjs"), "utf8");
  const renderer = readFileSync(path.join(__dirname, "../web/desktop.js"), "utf8");
  const allowed = new Set(
    [...main.match(/\n\s*settings: \[([^\]]*)\]/)[1].matchAll(/"(\w+)"/g)].map((m) => m[1]),
  );
  const text = String.raw`t\("(?:[^"\\]|\\.)*"\)`;
  const call = new RegExp(String.raw`\btoggle\(${text},\s*${text},\s*"(\w+)"\)`, "g");
  const switches = [...renderer.matchAll(call)].map((m) => m[1]);
  assert.ok(switches.length >= 6);
  assert.ok(switches.includes("automaticOwn"));
  assert.deepEqual(switches.filter((key) => !allowed.has(key)), []);
});
