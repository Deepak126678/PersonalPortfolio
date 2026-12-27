import assert from "node:assert/strict";
import { test } from "node:test";
import { emailScenarios, runEmailSimulation } from "../src/data/simulation.ts";

test("complete shift request is validated", () => {
  const result = runEmailSimulation(emailScenarios[0].fields);
  assert.equal(result.status, "validated");
  assert.deepEqual(result.issues, []);
});
test("missing date is held for review", () => {
  const result = runEmailSimulation(emailScenarios[1].fields);
  assert.equal(result.status, "review_required");
  assert.ok(result.issues.some(issue => issue.includes("date")));
});
test("unknown shift type is held for review", () => {
  const result = runEmailSimulation(emailScenarios[2].fields);
  assert.equal(result.status, "review_required");
  assert.ok(result.issues.some(issue => issue.includes("shift")));
});
test("invalid specialty is held for review", () => {
  assert.equal(runEmailSimulation({ date: "2027-01-12", shift: "Night", specialty: " " }).status, "review_required");
});

test("impossible calendar dates are held for review", () => {
  for (const date of ["2027-02-29", "2027-13-01", "2027-04-31", "2027-01-00"]) {
    const result = runEmailSimulation({ date, shift: "Morning", specialty: "General medicine" });
    assert.equal(result.status, "review_required", date);
    assert.ok(result.issues.some(issue => issue.includes("date")));
  }
});
test("valid leap-day requests pass validation", () => {
  assert.equal(runEmailSimulation({ date: "2028-02-29", shift: "Morning", specialty: "General medicine" }).status, "validated");
});
