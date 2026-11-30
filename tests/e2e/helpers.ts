import { expect, type Page } from "@playwright/test";

export const BASE_PATH = process.env.PW_BASE_PATH ?? "";
/** Prefix a route with the deploy base path. */
export const p = (route: string) => BASE_PATH + route;

/** Collects console errors and uncaught page errors. */
export function collectErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(`console: ${m.text()} @ ${m.location().url}`);
  });
  page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
  return errors;
}

/** Slowly scroll to the bottom (triggers lazy images / reveals), then return to top. */
export async function scrollToBottom(page: Page, back = true) {
  await page.evaluate(async () => {
    const step = Math.max(200, Math.floor(window.innerHeight * 0.6));
    let y = 0;
    while (y < document.documentElement.scrollHeight) {
      y += step;
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 80));
    }
    window.scrollTo(0, document.documentElement.scrollHeight);
    await new Promise((r) => setTimeout(r, 200));
  });
  if (back) await page.evaluate(() => window.scrollTo(0, 0));
}

/** Scrolls fully, then asserts no horizontal overflow; lists offending elements on failure. */
export async function assertNoOverflow(page: Page) {
  await scrollToBottom(page, false);
  const res = await page.evaluate(() => {
    const de = document.documentElement;
    const vw = de.clientWidth;
    const offenders: string[] = [];
    for (const el of Array.from(document.body.querySelectorAll("*"))) {
      const r = el.getBoundingClientRect();
      if (r.width === 0 && r.height === 0) continue;
      if (r.right > vw + 0.5 || r.left < -0.5) {
        const cls = typeof el.className === "string" ? el.className.slice(0, 80) : "";
        offenders.push(`<${el.tagName.toLowerCase()}${el.id ? "#" + el.id : ""} class="${cls}"> left=${Math.round(r.left)} right=${Math.round(r.right)} w=${Math.round(r.width)}`);
        if (offenders.length >= 15) break;
      }
    }
    return { scrollWidth: de.scrollWidth, clientWidth: vw, offenders };
  });
  expect(
    res.scrollWidth,
    `horizontal overflow: scrollWidth ${res.scrollWidth} > clientWidth ${res.clientWidth}\nWider than viewport:\n${res.offenders.join("\n")}`,
  ).toBeLessThanOrEqual(res.clientWidth);
}

/** Log in to the (simulated) portal using the demo credentials. */
export async function loginPortal(page: Page) {
  await page.goto(p("/portal/login"));
  const email = page.locator('input[type="email"], input[name="email"]').first();
  const password = page.locator('input[type="password"]').first();
  await email.fill("demo@forgesteel.test");
  await password.fill("demo1234");
  await Promise.all([
    page.waitForURL(/\/portal\/dashboard\/?$/, { timeout: 15_000 }),
    page.getByRole("button", { name: /sign in|log ?in|continue|submit/i }).first().click(),
  ]);
}
