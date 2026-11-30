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

test("commercial: services section and subcontractor registration ID", async ({ page }) => {
  await page.goto(p("/commercial"));
  const services = page.locator("#services");
  await services.scrollIntoViewIfNeeded();
  await expect(services).toBeVisible();
  await expect(services.getByRole("heading", { name: /pre-construction/i })).toBeVisible();
  await expect(services.locator("li")).toHaveCount(6);
  await page.locator("#contact").scrollIntoViewIfNeeded();
  await page.getByRole("tab", { name: /subcontractor registration/i }).click();
  const form = page.getByTestId("sub-form");
  await form.getByLabel(/company name/i).fill("Harbor Trade Partners");
  await form.getByLabel(/primary trade/i).selectOption({ index: 1 });
  await form.getByLabel(/license/i).fill("NY-GC-44021");
  await form.getByLabel(/insurance/i).selectOption({ index: 1 });
  await form.getByLabel(/current emr/i).fill("0.72");
  await form.getByLabel(/union \/ open shop/i).selectOption({ index: 1 });
  await form.getByLabel(/mbe\/wbe status/i).selectOption({ index: 1 });
  await form.getByLabel(/bonding capacity/i).fill("5000000");
  await form.getByLabel(/contact name/i).fill("Jordan Hale");
  await form.getByLabel(/email/i).fill("jordan@harbor-trade.test");
  await form.getByLabel(/^phone/i).fill("2125550199");
  await form.getByRole("button", { name: /submit registration/i }).click();
  await expect(page.getByTestId("sub-success")).toBeVisible();
  await expect(page.getByTestId("registration-id")).toHaveText(/IL-SUB-\d{4}-\d{4}/);
});

test("luxury: kitchen lightbox opens and closes with Escape", async ({ page }) => {
  await page.goto(p("/luxury"));
  const gallery = page.getByTestId("kitchen-gallery");
  await gallery.scrollIntoViewIfNeeded();
  await gallery.getByRole("button").first().click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(dialog).toHaveAttribute("aria-modal", "true");
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
});

test("ai: Spanish language switch replies to presupuesto", async ({ page }) => {
  await page.goto(p("/ai"));
  await page.getByTestId("lang-toggle").getByRole("button", { name: /ES/ }).click();
  const input = page.getByTestId("chat-input").first();
  await input.scrollIntoViewIfNeeded();
  await input.fill("presupuesto");
  await input.press("Enter");
  const log = page.getByTestId("chat-log").first();
  await expect(log.getByText(/presupuesto/i).last()).toBeVisible({ timeout: 15_000 });
  await expect(log.locator("[data-role=bot]").last()).toContainText(/presupuesto|formulario|calific/i);
});

test("portal: notifications panel, mark all read, approve adds a notice", async ({ page }) => {
  await loginPortal(page);
  const bell = page.getByTestId("notifications-bell");
  await expect(bell).toHaveAttribute("aria-label", /notifications, [1-9]\d* unread/i);
  await bell.click();
  const panel = page.getByTestId("notifications-panel");
  await expect(panel).toBeVisible();
  await page.getByTestId("mark-all-read").click();
  await expect(bell).toHaveAttribute("aria-label", /notifications, 0 unread/i);
  const approve = page.getByRole("button", { name: /approve/i }).first();
  await approve.scrollIntoViewIfNeeded();
  await approve.click();
  await expect(bell).toHaveAttribute("aria-label", /notifications, [1-9]\d* unread/i);
  await bell.click();
  await expect(page.getByTestId("notifications-panel").getByText(/change order .* approved/i).first()).toBeVisible();
});

test("portal: sharing a document adds a row", async ({ page }) => {
  await loginPortal(page);
  await page.locator("#documents").scrollIntoViewIfNeeded();
  const before = await page.getByTestId("documents-list").locator("li").count();
  await page.getByTestId("share-document").setInputFiles({
    name: "site-note.pdf",
    mimeType: "application/pdf",
    buffer: Buffer.from("%PDF-1.4 demo"),
  });
  await expect(page.getByTestId("documents-list").getByText("site-note.pdf")).toBeVisible();
  await expect(page.getByText(/shared by you/i).first()).toBeVisible();
  expect(await page.getByTestId("documents-list").locator("li").count()).toBe(before + 1);
});

