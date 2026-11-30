import { test, expect } from "@playwright/test";
import { scoreLead } from "../../src/components/ai/leadScore";

test("hot tier for a large, urgent, well-funded project", () => {
  const r = scoreLead({
    projectType: "Kitchen remodel",
    scope: "large",
    budget: "75plus",
    timeline: "asap",
    photos: 3,
    details: "Open the kitchen to the dining room and replace all appliances.",
  });
  expect(r.score).toBeGreaterThanOrEqual(70);
  expect(r.tier).toBe("Hot");
  expect(r.reasons.length).toBeGreaterThan(0);
  expect(r.reasons.some((x) => /75k|premium/i.test(x))).toBeTruthy();
});

test("warm tier for a mid-range planned project", () => {
  const r = scoreLead({
    projectType: "Bathroom remodel",
    scope: "medium",
    budget: "10to30",
    timeline: "1to3",
    photos: 0,
  });
  expect(r.tier).toBe("Warm");
  expect(r.score).toBeGreaterThanOrEqual(45);
  expect(r.score).toBeLessThan(70);
  expect(r.reasons.some((x) => /no photos/i.test(x))).toBeTruthy();
});

test("cold tier for a small research enquiry", () => {
  const r = scoreLead({
    projectType: "Roofing & exterior",
    scope: "small",
    budget: "under10",
    timeline: "research",
    photos: 0,
  });
  expect(r.tier).toBe("Cold");
  expect(r.score).toBeLessThan(45);
  expect(r.reasons.some((x) => /research/i.test(x))).toBeTruthy();
});
