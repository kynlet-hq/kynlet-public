import { expect, test } from "@playwright/test";

test.describe("KFV Stream A smoke", () => {
  test("home page loads without auth", async ({ page }) => {
    const response = await page.goto("/");
    expect(response?.ok()).toBeTruthy();
    await expect(page).toHaveTitle(/Kynlet|Aegis/i);
    await expect(page.locator("body")).toBeVisible();
  });
});
