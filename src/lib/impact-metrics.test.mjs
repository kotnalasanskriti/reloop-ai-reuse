import assert from "node:assert/strict";
import { test } from "node:test";
import { summarizeVerifiedImpact } from "./impact-metrics.ts";

test("unverified user-created records do not increase impact totals or score", () => {
  const result = summarizeVerifiedImpact(
    [
      { co2_saved: 48, impact_verified: false },
      { co2_saved: 0, impact_verified: true },
    ],
    [
      { co2_saved: 12, impact_verified: false },
      { co2_saved: 1.5, impact_verified: true },
    ],
  );

  assert.deepEqual(result, {
    verifiedProjectCount: 1,
    verifiedScanCount: 1,
    itemsReused: 1,
    co2Saved: 1.5,
    ecoScore: 30,
    wasteKg: null,
  });
});

test("unverified projects and scans produce no earned environmental metrics", () => {
  const result = summarizeVerifiedImpact(
    [{ co2_saved: 8, impact_verified: false }],
    [{ co2_saved: 4, impact_verified: false }],
  );

  assert.equal(result.itemsReused, 0);
  assert.equal(result.co2Saved, 0);
  assert.equal(result.ecoScore, 0);
  assert.equal(result.wasteKg, null);
});