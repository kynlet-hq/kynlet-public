import { test, expect } from "@playwright/test";

test.describe("mobile navigation", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("menu closes after link selection and on Escape", async ({ page }) => {
    await page.goto("/");

    await page.getByRole("button", { name: "Open site menu" }).click();
    await expect(page.getByRole("button", { name: "Close site menu" })).toBeVisible();
    await expect(page.getByRole("navigation", { name: "Site pages" })).toBeVisible();

    await page.getByRole("navigation", { name: "Site pages" }).getByRole("link", { name: "How it works" }).click();
    await expect(page.getByRole("button", { name: "Open site menu" })).toBeVisible();

    await page.getByRole("button", { name: "Open site menu" }).click();
    await page.getByRole("navigation", { name: "Site pages" }).getByRole("link", { name: "Talk to us" }).click();
    await expect(page).toHaveURL(/#contact/);
    await expect(page.getByRole("button", { name: "Open site menu" })).toBeVisible();

    await page.goto("/");
    await page.getByRole("button", { name: "Open site menu" }).click();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("button", { name: "Open site menu" })).toBeVisible();
  });

  test("backdrop tap closes menu", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Open site menu" }).click();
    await page.getByTestId("mobile-nav-backdrop").dispatchEvent("click");
    await expect(page.getByRole("button", { name: "Open site menu" })).toBeVisible();
  });
});
