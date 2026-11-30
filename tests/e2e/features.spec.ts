/**
 * FEATURE SMOKE TESTS (desktop only). Written against a "reasonable implementation"
 * before the pages existed; adapt selectors after the first run.
 * The core gate is sites.spec.ts, not this file.
 */
import { test, expect } from "@playwright/test";
import { loginPortal, p } from "./helpers";

test.beforeEach(async ({}, info) => {
  test.skip(info.project.name !== "desktop", "feature smoke runs on desktop only");
});

test("portfolio: booking calendar selects day + time and confirms", async ({ page }) => {
  await page.goto(p("/portfolio"));
  const cal = page.getByTestId("booking-calendar");
  await cal.scrollIntoViewIfNeeded();
  await cal.locator("button:not([disabled])").filter({ hasText: /^\d{1,2}$/ }).first().click();
  await cal.getByRole("button", { name: /\b\d{1,2}:\d{2}\s?(am|pm)/i }).first().click();
  await cal.getByLabel(/name/i).fill("Test User");
  await cal.getByLabel(/email/i).fill("test@example.com");
  await cal.getByRole("button", { name: /confirm booking/i }).click();
  const done = page.getByTestId("booking-confirmation");
  await expect(done).toBeVisible();
  await expect(done).toContainText("Test User");
});

test("commercial: filter chip changes items; map pin shows details", async ({ page }) => {
  await page.goto(p("/commercial"));
  const filter = page.getByTestId("portfolio-filter");
  await filter.scrollIntoViewIfNeeded();
  const items = filter.getByTestId("portfolio-grid").locator("> li");
  const before = await items.count();
  expect(before).toBeGreaterThan(2);
  const chip = filter.getByRole("button", { name: /^(?!all$)/i }).first();
  await chip.click();
  await expect(chip).toHaveAttribute("aria-pressed", "true");
  const after = await items.count();
  expect(after).toBeGreaterThan(0);
  expect(after).toBeLessThan(before);
  const pins = page.getByTestId("map-pin");
  expect(await pins.count()).toBeGreaterThan(4);
  const pin = pins.nth(3);
  await pin.scrollIntoViewIfNeeded();
  await pin.click();
  await expect(pin).toHaveAttribute("aria-pressed", "true");
  const label = (await pin.getAttribute("aria-label")) ?? "";
  const detail = page.getByTestId("map-detail");
  await expect(detail).toBeVisible();
  const title = label.replace(/^Project \d+: /, "").split(",")[0];
  await expect(detail.getByRole("heading", { level: 3 })).toHaveText(title);
});

test("luxury: before/after slider and estimator", async ({ page }) => {
  await page.goto(p("/luxury"));
  const slider = page.locator('input[type="range"]').first();
  await slider.scrollIntoViewIfNeeded();
  const start = await slider.inputValue();
  await slider.fill(start === "20" ? "80" : "20");
  expect(await slider.inputValue()).not.toBe(start);
  const est = page.locator("#estimate, #estimator, section:has-text('Estimat')").first();
  await est.scrollIntoViewIfNeeded();
  const btn = est.getByRole("button", { name: /estimate|calculate|get/i }).first();
  if (await btn.count()) await btn.click();
  await expect(est.getByText(/\$\s?\d[\d,]*/).first()).toBeVisible();
});

test("ai: chat replies to a typed message", async ({ page }) => {
  await page.goto(p("/ai"));
  const input = page.getByRole("textbox", { name: /message|ask|chat|question/i }).first();
  await input.scrollIntoViewIfNeeded();
  await input.fill("How much does a kitchen remodel cost?");
  await input.press("Enter");
  await expect(page.locator("[role=log] *, [aria-live] *, [data-testid=chat-messages] *").filter({ hasText: /\w{5,}/ }).last()).toBeVisible({ timeout: 15_000 });
  await expect(page.getByText("How much does a kitchen remodel cost?").first()).toBeVisible();
});

test("portal: login then approve a change order", async ({ page }) => {
  await loginPortal(page);
  const approve = page.getByRole("button", { name: /approve/i }).first();
  await approve.scrollIntoViewIfNeeded();
  await approve.click();
  await expect(page.getByText(/approved/i).first()).toBeVisible();
});
