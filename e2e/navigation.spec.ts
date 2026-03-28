import { test, expect } from "@playwright/test";

test.describe("页面导航", () => {
  test("首页正常加载", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/华盾消防/);
    await expect(page.locator("h1, h2").first()).toBeVisible();
    await page.screenshot({ path: "playwright-report/screenshots/home.png", fullPage: true });
  });

  test("关于我们页面", async ({ page }) => {
    await page.goto("/about");
    await expect(page).toHaveTitle(/关于我们/);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await page.screenshot({ path: "playwright-report/screenshots/about.png", fullPage: true });
  });

  test("服务中心页面", async ({ page }) => {
    await page.goto("/services");
    await expect(page).toHaveTitle(/服务中心/);
    await page.screenshot({ path: "playwright-report/screenshots/services.png", fullPage: true });
  });

  test("服务详情页 - 消防工程", async ({ page }) => {
    await page.goto("/services/engineering");
    await expect(page).toHaveTitle(/消防工程设计与施工/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("消防工程");
    await page.screenshot({ path: "playwright-report/screenshots/service-engineering.png", fullPage: true });
  });

  test("服务详情页 - 维保检测", async ({ page }) => {
    await page.goto("/services/maintenance");
    await expect(page).toHaveTitle(/维保/);
    await page.screenshot({ path: "playwright-report/screenshots/service-maintenance.png" });
  });

  test("产品中心页面", async ({ page }) => {
    await page.goto("/products");
    await expect(page).toHaveTitle(/产品中心/);
    await page.screenshot({ path: "playwright-report/screenshots/products.png", fullPage: true });
  });

  test("产品详情页", async ({ page }) => {
    await page.goto("/products/1");
    await expect(page).toHaveTitle(/干粉灭火器/);
    await page.screenshot({ path: "playwright-report/screenshots/product-detail.png", fullPage: true });
  });

  test("工程案例页面", async ({ page }) => {
    await page.goto("/cases");
    await expect(page).toHaveTitle(/工程案例/);
    await page.screenshot({ path: "playwright-report/screenshots/cases.png", fullPage: true });
  });

  test("案例详情页", async ({ page }) => {
    await page.goto("/cases/1");
    await expect(page).toHaveTitle(/购物中心/);
    await page.screenshot({ path: "playwright-report/screenshots/case-detail.png", fullPage: true });
  });

  test("新闻资讯页面", async ({ page }) => {
    await page.goto("/news");
    await expect(page).toHaveTitle(/新闻资讯/);
    await page.screenshot({ path: "playwright-report/screenshots/news.png", fullPage: true });
  });

  test("新闻详情页", async ({ page }) => {
    await page.goto("/news/1");
    await expect(page).toHaveTitle(/华盾消防荣获/);
    await page.screenshot({ path: "playwright-report/screenshots/news-detail.png", fullPage: true });
  });

  test("联系我们页面", async ({ page }) => {
    await page.goto("/contact");
    await expect(page).toHaveTitle(/联系我们/);
    await page.screenshot({ path: "playwright-report/screenshots/contact.png", fullPage: true });
  });

  test("紧急服务页面", async ({ page }) => {
    await page.goto("/emergency");
    await expect(page).toHaveTitle(/紧急消防服务/);
    await page.screenshot({ path: "playwright-report/screenshots/emergency.png", fullPage: true });
  });

  test("404 页面", async ({ page }) => {
    await page.goto("/nonexistent-page");
    // Next.js default 404
    await expect(page.locator("body")).toBeVisible();
    await page.screenshot({ path: "playwright-report/screenshots/404.png" });
  });
});
