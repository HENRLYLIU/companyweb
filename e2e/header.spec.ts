import { test, expect } from "@playwright/test";

test.describe("Header 导航", () => {
  test("桌面端 - 服务中心下拉菜单", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name === "mobile", "桌面端专属测试");
    await page.goto("/");
    const servicesLink = page.getByRole("navigation").getByText("服务中心").first();
    await servicesLink.hover();
    // Wait for dropdown to appear
    const dropdownItem = page.getByRole("link", { name: "消防工程设计与施工" }).first();
    await expect(dropdownItem).toBeVisible({ timeout: 3000 });
    await expect(page.getByRole("link", { name: "消防设备销售" }).first()).toBeVisible();
    await page.screenshot({ path: "playwright-report/screenshots/header-dropdown.png" });
  });

  test("桌面端 - 点击下拉菜单导航到服务详情页", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name === "mobile", "桌面端专属测试");
    await page.goto("/");
    const servicesLink = page.getByRole("navigation").getByText("服务中心").first();
    await servicesLink.hover();
    const link = page.getByRole("link", { name: "消防工程设计与施工" }).first();
    await expect(link).toBeVisible({ timeout: 3000 });
    await link.click();
    await expect(page).toHaveURL(/\/services\/engineering/);
  });

  test("Logo 点击回首页", async ({ page }) => {
    await page.goto("/about");
    await page.getByRole("link", { name: /华盾消防/ }).first().click();
    await expect(page).toHaveURL("/");
  });

  test("电话链接存在", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name === "mobile", "桌面端导航栏电话按钮在移动端隐藏，移动端通过汉堡菜单访问");
    await page.goto("/");
    const phoneLink = page.locator('a[href="tel:400-888-9999"]').first();
    await expect(phoneLink).toBeVisible();
  });
});

test.describe("移动端导航", () => {
  test.use({ viewport: { width: 375, height: 812 } });

  test("汉堡菜单打开/关闭", async ({ page }) => {
    await page.goto("/");
    const menuBtn = page.locator("button").filter({ has: page.locator("svg") }).first();
    await menuBtn.click();
    // Scope to nav to avoid footer links matching
    const mobileNav = page.locator("header nav");
    await expect(mobileNav.getByRole("link", { name: "产品中心" })).toBeVisible();
    await page.screenshot({ path: "playwright-report/screenshots/mobile-menu-open.png" });
    await menuBtn.click();
    await expect(mobileNav.getByRole("link", { name: "产品中心" })).toBeHidden();
    await page.screenshot({ path: "playwright-report/screenshots/mobile-menu-closed.png" });
  });

  test("移动端菜单包含服务子页面", async ({ page }) => {
    await page.goto("/");
    const menuBtn = page.locator("button").filter({ has: page.locator("svg") }).first();
    await menuBtn.click();
    const mobileNav = page.locator("header nav");
    await expect(mobileNav.getByRole("link", { name: "消防工程设计与施工" })).toBeVisible();
    await page.screenshot({ path: "playwright-report/screenshots/mobile-menu-services.png" });
  });

  test("移动端点击菜单项导航", async ({ page }) => {
    await page.goto("/");
    const menuBtn = page.locator("button").filter({ has: page.locator("svg") }).first();
    await menuBtn.click();
    const mobileNav = page.locator("header nav");
    await mobileNav.getByRole("link", { name: "工程案例" }).click();
    await expect(page).toHaveURL("/cases");
  });
});
