import { test, expect } from "@playwright/test";

test.describe("Landing page", () => {
  test("shows brand, hero, and primary CTAs", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("link", { name: /CareerFlow AI/i }).first()).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /Discover your next opportunity/i })
    ).toBeVisible();
    await expect(page.getByRole("link", { name: /Browse Jobs/i }).first()).toBeVisible();
  });

  test("search submits to jobs page", async ({ page }) => {
    await page.goto("/");
    await page.getByLabel(/Search jobs/i).fill("React");
    await page.getByRole("button", { name: /^Search$/i }).click();
    await expect(page).toHaveURL(/\/jobs/);
  });
});

test.describe("Jobs & AI", () => {
  test("jobs page loads filter UI", async ({ page }) => {
    await page.goto("/jobs");
    await expect(page.getByRole("heading", { name: /Find your next role/i })).toBeVisible();
  });

  test("AI match page supports demo resume", async ({ page }) => {
    await page.goto("/ai-match");
    await page.getByRole("button", { name: /Use demo resume/i }).click();
    await expect(page.getByText(/Match breakdown/i)).toBeVisible({ timeout: 8000 });
  });
});

test.describe("Accessibility smoke", () => {
  test("skip link exists in DOM", async ({ page }) => {
    await page.goto("/");
    const skip = page.getByRole("link", { name: /Skip to main content/i });
    await expect(skip).toHaveCount(1);
  });
});
