/* test-node.js — the entry point a checker looks for.
 *
 * The suite is `test/selftest.js`, which drives the **built** page and prints one `PASS` line per
 * assertion and "All tests passed" at the end — no count, so the number in the README could not be
 * checked against anything. This runs it, counts the assertions and prints the total in the fleet's
 * shape.
 *
 * It drives the built page, so `npm run build` has to have run first; `GATE.json` names
 * `npm run build && node test-node.js` as the runner, which is what this repository's own CI does.
 */
"use strict";
const { spawnSync } = require("child_process");
const path = require("path");

const run = spawnSync(process.execPath, [path.join(__dirname, "test", "selftest.js")], { cwd: __dirname, encoding: "utf8", timeout: 300000 });
const out = String(run.stdout || "") + String(run.stderr || "");
const passed = (out.match(/^PASS /gm) || []).length;
const failed = (out.match(/^FAIL /gm) || []).length;
if (run.status !== 0) console.error(out.trim().split("\n").slice(-4).join("\n"));
console.log("\n" + passed + " passed, " + (failed + (run.status === 0 ? 0 : 1)) + " failed");
process.exit(run.status === 0 && failed === 0 ? 0 : 1);
