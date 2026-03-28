import { test, expect } from "@playwright/test";

test.describe("首页功能", () => {
  test("Hero Banner 展示正确", async ({ page }) => {
    await page.goto("/");
    // Hero section should have a prominent heading and CTA
    const hero = page.locator("section").first();
    await expect(hero).toBeVisible();
    await page.screenshot({ path: "playwright-report/screenshots/hero-banner.png" });
  });

  test("服务卡片链接正常", async ({ page }) => {
    await page.goto("/");
    // Click on the engineering service card
    const engineeringCard = page.getByRole("link", { name: /消防工程/ }).first();
    await expect(engineeringCard).toBeVisible();
    await engineeringCard.click();
    await expect(page).toHaveURL(/\/services\/(engineering|\/)/);
  });

  test("案例卡片链接到详情页", async ({ page }) => {
    await page.goto("/");
    // Scroll to cases section
    await page.evaluate(() => window.scrollBy(0, 1500));
    await page.waitForTimeout(500);
    // Find the first case card link
    const caseLink = page.locator('a[href^="/cases/"]').first();
    await expect(caseLink).toBeVisible();
    await caseLink.click();
    await expect(page).toHaveURL(/\/cases\/\d+/);
  });

  test("查看全部案例按钮", async ({ page }) => {
    await page.goto("/");
    await page.evaluate(() => window.scrollBy(0, 1500));
    await page.waitForTimeout(500);
    const allCasesLink = page.getByRole("link", { name: /查看全部案例/ });
    await expect(allCasesLink).toBeVisible();
    await allCasesLink.click();
    await expect(page).toHaveURL("/cases");
  });

  test("紧急浮动按钮存在", async ({ page }) => {
    await page.goto("/");
    const floatBtn = page.locator('[aria-label="紧急联系"]');
    await expect(floatBtn).toBeVisible();
  });

  test("Footer 链接正常", async ({ page }) => {
    await page.goto("/");
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(800);
    // Exclude Next.js dev overlay footer element
    const footer = page.locator("footer:not([data-nextjs-error-overlay-footer])");
    await footer.scrollIntoViewIfNeeded();
    await expect(footer).toBeVisible();
    await page.screenshot({ path: "playwright-report/screenshots/footer.png" });
  });
});
