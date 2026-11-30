// Usage: node scripts/screenshots.mjs  (server on BASE_URL, default http://localhost:3100)
import { chromium } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

const BASE = process.env.BASE_URL || "http://localhost:3100";
const SITES = [
  { slug: "showcase", name: "Showcase", routes: ["/"] },
  { slug: "portfolio", name: "Portfolio", routes: ["/portfolio"] },
  { slug: "commercial", name: "Commercial", routes: ["/commercial"] },
  { slug: "luxury", name: "Luxury", routes: ["/luxury"] },
  { slug: "ai", name: "AI", routes: ["/ai"] },
  { slug: "portal", name: "Portal", routes: ["/portal", "/portal/login", "/portal/dashboard"] },
];
const VIEWS = [
  { key: "desktop", opts: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 } },
  { key: "mobile", opts: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true } },
];
const routeName = (r) => (r === "/" ? "home" : r.replace(/^\//, "").replace(/\//g, "-"));

async function login(page) {
  await page.goto(BASE + "/portal/login", { waitUntil: "networkidle" });
  const email = page.locator('input[type="email"], input[name="email"]').first();
  const password = page.locator('input[type="password"]').first();
  await email.waitFor({ state: "visible", timeout: 15000 });
  await email.fill("demo@forgesteel.test", { timeout: 15000 });
  await password.fill("demo1234", { timeout: 15000 });
  await Promise.all([
    page.waitForURL("**/portal/dashboard", { timeout: 20000 }),
    page.getByRole("button", { name: /sign in|log ?in|continue|submit/i }).first().click(),
  ]);
}

async function prep(page) {
  await page.waitForLoadState("networkidle");
  await page.evaluate(async () => {
    document.documentElement.style.scrollBehavior = "auto";
    document.body.style.scrollBehavior = "auto";
    const step = Math.max(200, Math.floor(innerHeight * 0.6));
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
    scrollTo(0, document.documentElement.scrollHeight);
    await new Promise((r) => setTimeout(r, 300));
    scrollTo({ top: 0, left: 0, behavior: "instant" });
  });
  await page.waitForFunction(() => window.scrollY === 0, null, { timeout: 5000 });
  await page.waitForTimeout(800);
  await page.waitForFunction(() => window.scrollY === 0, null, { timeout: 5000 });
}

const browser = await chromium.launch();
fs.mkdirSync("public/previews", { recursive: true });
let count = 0;
for (const view of VIEWS) {
  for (const site of SITES) {
    const ctx = await browser.newContext(view.opts);
    const page = await ctx.newPage();
    await page.emulateMedia({ reducedMotion: "reduce" });
    for (const route of site.routes) {
      try {
        if (route === "/portal/dashboard") await login(page);
        else await page.goto(BASE + route);
        await prep(page);
        const dir = path.join("screenshots", site.slug);
        fs.mkdirSync(dir, { recursive: true });
        await page.screenshot({ path: path.join(dir, `${routeName(route)}-${view.key}.png`), fullPage: true });
        count++;
        if (view.key === "desktop" && site.slug !== "showcase" && route === site.routes[0]) {
          await page.screenshot({ path: `public/previews/${site.slug}.png`, fullPage: false });
        }
        console.log("ok", site.slug, route, view.key);
      } catch (e) {
        console.error("FAIL", site.slug, route, view.key, e.message.split("\n")[0]);
        process.exitCode = 1;
      }
    }
    await ctx.close();
  }
}
await browser.close();
console.log(`${count} screenshots written`);
