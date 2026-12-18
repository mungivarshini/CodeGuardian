import test from "node:test";
import assert from "node:assert/strict";
import { analyzeCode } from "./analyzer.js";

test("returns metrics for valid JavaScript", async () => {
  const result = await analyzeCode("const greet = (name) => `Hi ${name}`;\n");
  assert.equal(result.metrics.lines, 2);
  assert.equal(result.metrics.functions, 1);
  assert.ok(result.score >= 0 && result.score <= 100);
});

test("detects loose equality and debugger", async () => {
  const result = await analyzeCode("var value = 1;\nif (value == 1) debugger;");
  assert.ok(result.issues.some((issue) => issue.ruleId === "eqeqeq"));
  assert.ok(result.issues.some((issue) => issue.ruleId === "no-debugger"));
});

test("rejects empty code", async () => {
  await assert.rejects(() => analyzeCode("  "), /Please provide JavaScript code/);
});
