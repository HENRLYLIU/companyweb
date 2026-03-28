import { test, expect } from "@playwright/test";

test.describe("产品中心", () => {
  test("产品列表展示", async ({ page }) => {
    await page.goto("/products");
    await expect(page.getByRole("heading", { name: /产品中心/ })).toBeVisible();
    await page.screenshot({ path: "playwright-report/screenshots/products-list.png", fullPage: true });
  });

  test("产品分类筛选", async ({ page }) => {
    await page.goto("/products");
    // Click a filter tab if present
    const filterBtn = page.getByRole("button", { name: /灭火器/ });
    if (await filterBtn.isVisible()) {
      await filterBtn.click();
      await page.screenshot({ path: "playwright-report/screenshots/products-filtered.png" });
    }
  });

  test("产品详情页 - 参数表格", async ({ page }) => {
    await page.goto("/products/1");
    await expect(page.getByRole("heading", { name: /干粉灭火器/ })).toBeVisible();
    await expect(page.getByRole("table")).toBeVisible();
    await page.screenshot({ path: "playwright-report/screenshots/product-params.png", fullPage: true });
  });

  test("产品详情页 - 询价表单渲染", async ({ page }) => {
    await page.goto("/products/1");
    await expect(page.locator("#inquiry")).toBeVisible();
    await page.screenshot({ path: "playwright-report/screenshots/product-inquiry.png" });
  });

  test("产品询价表单 - Zod 校验", async ({ page }) => {
    await page.goto("/products/1");
    // Scroll to inquiry form
    await page.locator("#inquiry").scrollIntoViewIfNeeded();
    await page.getByRole("button", { name: /立即询价/ }).click();
    await expect(page.getByText("请输入姓名")).toBeVisible();
    await page.screenshot({ path: "playwright-report/screenshots/product-inquiry-errors.png" });
  });

  test("产品下载链接", async ({ page }) => {
    await page.goto("/products/1");
    await expect(page.getByText("产品规格书")).toBeVisible();
    await expect(page.getByText("安装说明书")).toBeVisible();
  });

  test("相关产品展示", async ({ page }) => {
    await page.goto("/products/3");
    await expect(page.getByRole("heading", { name: "相关产品" })).toBeVisible();
  });

  test("返回产品中心链接", async ({ page }) => {
    await page.goto("/products/1");
    await page.getByRole("link", { name: /返回产品中心/ }).click();
    await expect(page).toHaveURL("/products");
  });
});
