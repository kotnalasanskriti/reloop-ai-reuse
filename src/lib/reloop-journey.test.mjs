import assert from "node:assert/strict";
import { test } from "node:test";
import { summarizeJourney } from "./reloop-journey.ts";

test("journey totals reflect the saved, planned, and completed records", () => {
  assert.deepEqual(
    summarizeJourney([
      { status: "saved" },
      { status: "planned" },
      { status: "completed" },
      { status: "completed" },
    ]),
    { saved: 1, planned: 1, completed: 2, total: 4 },
  );
});

test("an empty journey starts with no activity", () => {
  assert.deepEqual(summarizeJourney([]), { saved: 0, planned: 0, completed: 0, total: 0 });
});