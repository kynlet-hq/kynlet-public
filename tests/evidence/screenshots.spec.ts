import { mkdir } from "node:fs/promises";
import { setTimeout as delay } from "node:timers/promises";
import { join } from "node:path";
import { test, expect } from "@playwright/test";

const outDir = join(process.cwd(), "docs", "evidence", "output");

test.beforeAll(async () => {
  await mkdir(outDir, { recursive: true });
});

test("capture review screenshots", async ({ browser }) => {
  const desktop = { width: 1280, height: 800 };
  const mobile = { width: 390, height: 844 };
  const narrow = { width: 320, height: 720 };

  const context = await browser.newContext({ viewport: desktop });
  const page = await context.newPage();

  await page.goto("/");
  await expect(page.getByRole("navigation", { name: "Primary" })).toBeVisible();
  await page.screenshot({ path: join(outDir, "home-desktop.png"), fullPage: true });

  await page.setViewportSize(mobile);
  await page.screenshot({ path: join(outDir, "home-mobile.png"), fullPage: true });

  await page.setViewportSize(narrow);
  await page.screenshot({ path: join(outDir, "home-mobile-320.png"), fullPage: true });

  await page.setViewportSize(desktop);
  await page.goto("/book-validation");
  await page.screenshot({
    path: join(outDir, "book-validation-desktop.png"),
    fullPage: true,
  });

  await page.goto("/privacy");
  await page.screenshot({ path: join(outDir, "privacy-desktop.png"), fullPage: true });

  await page.goto("/");
  await page.locator("#walkthrough").scrollIntoViewIfNeeded();
  await delay(600);
  await page.locator("#walkthrough").screenshot({ path: join(outDir, "hero-walkthrough.png") });
  await page.getByRole("heading", { name: "See Kynlet in action." }).scrollIntoViewIfNeeded();
  await page.locator("#product-demo").screenshot({ path: join(outDir, "product-demo.png") });

  await context.close();

  const rmContext = await browser.newContext({
    viewport: desktop,
    reducedMotion: "reduce",
  });
  const rmPage = await rmContext.newPage();
  await rmPage.goto("/");
  await rmPage.locator("#walkthrough").scrollIntoViewIfNeeded();
  await delay(400);
  await rmPage.locator("#walkthrough").screenshot({ path: join(outDir, "hero-walkthrough-reduced-motion.png") });
  await rmContext.close();

  const formContext = await browser.newContext({ viewport: desktop });
  const formPage = await formContext.newPage();
  await formPage.route("**/api/contact", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ ok: true }),
    });
  });
  await formPage.goto("/book-validation");

  await formPage.screenshot({
    path: join(outDir, "validation-form-empty.png"),
    fullPage: true,
  });

  await formPage.getByRole("button", { name: "Request a conversation" }).click();
  await formPage.screenshot({
    path: join(outDir, "validation-form-error.png"),
    fullPage: true,
  });

  await formPage.fill("#vs-name", "Evidence User");
  await formPage.fill("#vs-email", "evidence@example.com");
  await formPage.fill("#vs-company", "Example Co");
  await formPage.fill("#vs-context", "Coordination break described for screenshot run.");
  await formPage.getByRole("button", { name: "Request a conversation" }).click();
  await expect(formPage.getByText("Request received")).toBeVisible();
  await formPage.screenshot({
    path: join(outDir, "validation-form-success.png"),
    fullPage: true,
  });

  await formContext.close();

  const og = await browser.newContext({ viewport: { width: 1200, height: 630 } });
  const ogPage = await og.newPage();
  await ogPage.goto("/opengraph-image");
  await ogPage.screenshot({ path: join(outDir, "opengraph-image-preview.png") });
  await og.close();
});
