import { test, expect, type Page } from "@playwright/test";
import { assertNoOverflow, collectErrors, loginPortal, p, scrollToBottom } from "./helpers";

const ROUTES = ["/", "/portfolio", "/commercial", "/luxury", "/ai", "/portal", "/portal/login", "/portal/dashboard"];
const SITE_ROUTES = ROUTES.filter((r) => r !== "/");

async function open(page: Page, route: string) {
  if (route === "/portal/dashboard") await loginPortal(page);
  else await page.goto(p(route));
  await page.waitForLoadState("networkidle");
}

for (const route of ROUTES) {
  test.describe(route, () => {
    test("loads without console errors", async ({ page }) => {
      const errors = collectErrors(page);
      await open(page, route);
      await scrollToBottom(page);
      await page.waitForTimeout(300);
      expect(errors).toEqual([]);
    });

    test("no horizontal overflow", async ({ page }) => {
      await open(page, route);
      await assertNoOverflow(page);
    });
  });
}

for (const route of SITE_ROUTES) {
  test(`navigation works ${route}`, async ({ page }, info) => {
    await open(page, route);
    const header = page.locator("[data-testid=site-header]");
    await expect(header).toBeVisible();
    const isMobile = info.project.name === "mobile";
    const desktopNav = header.locator("[data-testid=desktop-nav]");

    if (!isMobile) {
      const links = desktopNav.locator("a");
      const n = await links.count();
      expect(n).toBeGreaterThan(0);
      for (let i = 0; i < n; i++) {
        const a = links.nth(i);
        await expect(a).toBeVisible();
        const href = (await a.getAttribute("href")) ?? "";
        if (href.startsWith("#")) {
          await expect(page.locator(href), `anchor target ${href}`).toHaveCount(1);
          await a.click();
          await expect(page.locator(href)).toBeInViewport({ timeout: 5000 });
        } else if (href.includes("#")) {
          const [path, hash] = href.split("#");
          if (path.replace(/\/$/, "") === new URL(page.url()).pathname.replace(/\/$/, "") || path === "") {
            await expect(page.locator("#" + hash), `anchor target #${hash}`).toHaveCount(1);
          }
          const res = await page.request.get(path || p(route));
          expect(res.status(), href).toBeLessThan(400);
        } else {
          const res = await page.request.get(href);
          expect(res.status(), href).toBeLessThan(400);
        }
      }
    } else {
      await expect(desktopNav).toBeHidden();
      const toggle = header.locator("[data-testid=menu-toggle]");
      const menu = page.locator("[data-testid=mobile-menu]");
      await toggle.click();
      await expect(toggle).toHaveAttribute("aria-expanded", "true");
      await expect(menu).toBeVisible();
      const last = menu.locator("a").last();
      const href = (await last.getAttribute("href")) ?? "";
      const before = page.url();
      await last.click();
      await expect(toggle).toHaveAttribute("aria-expanded", "false");
      await expect(menu).toBeHidden();
      if (href.startsWith("#")) {
        await expect(page.locator(href)).toHaveCount(1);
      } else if (!href.includes("#")) {
        await expect.poll(() => page.url()).not.toBe(before);
      }
    }
  });

  test(`has one h1 and link to showcase ${route}`, async ({ page }) => {
    await open(page, route);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator(`a[href="${p("/")}"]`).first()).toBeAttached();
  });
}

test("showcase 'Open site' links work", async ({ page }) => {
  await page.goto(p("/"));
  const links = page.getByRole("link", { name: /open site/i });
  const n = await links.count();
  expect(n).toBeGreaterThanOrEqual(5);
  for (let i = 0; i < n; i++) {
    const href = await links.nth(i).getAttribute("href");
    expect(href).toBeTruthy();
    const res = await page.request.get(href!);
    expect(res.status(), href!).toBeLessThan(400);
  }
  const href0 = (await links.first().getAttribute("href"))!;
  await links.first().click();
  await expect(page).toHaveURL(new RegExp(href0.replace(/\/$/, "").replace(/[/]/g, "\\/")));
});
