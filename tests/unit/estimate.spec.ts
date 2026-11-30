import { test, expect } from "@playwright/test";
import { estimate, type Tier } from "../../src/components/luxury/estimate";

test("ranges grow with size", () => {
  const small = estimate("kitchen", 100, "classic", []);
  const large = estimate("kitchen", 200, "classic", []);
  expect(large.mid).toBeGreaterThan(small.mid);
  expect(large.low).toBeGreaterThan(small.low);
  expect(large.high).toBeGreaterThan(small.high);
});

test("ranges grow with tier", () => {
  const tiers: Tier[] = ["classic", "bespoke", "signature"];
  const mids = tiers.map((tier) => estimate("bath", 80, tier, []).mid);
  expect(mids[1]).toBeGreaterThan(mids[0]);
  expect(mids[2]).toBeGreaterThan(mids[1]);
});

test("low is below mid and high is above mid", () => {
  const e = estimate("living", 250, "bespoke", ["lighting"]);
  expect(e.low).toBeLessThanOrEqual(e.mid);
  expect(e.high).toBeGreaterThanOrEqual(e.mid);
});
