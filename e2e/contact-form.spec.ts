import { test, expect } from "@playwright/test";

test.describe("联系表单", () => {
  test("表单正常渲染", async ({ page }) => {
    await page.goto("/contact");
    await expect(page.getByLabel("姓名")).toBeVisible();
    await expect(page.getByLabel("手机号")).toBeVisible();
    await expect(page.getByLabel("需求描述")).toBeVisible();
    await expect(page.getByLabel(/验证码/)).toBeVisible();
    await page.screenshot({ path: "playwright-report/screenshots/contact-form.png" });
  });

  test("Zod 校验 - 空表单提交显示错误", async ({ page }) => {
    await page.goto("/contact");
    await page.getByRole("button", { name: /立即提交/ }).click();
    await expect(page.getByText("请输入姓名")).toBeVisible();
    await expect(page.getByText(/请输入正确的.*手机号/)).toBeVisible();
    await page.screenshot({ path: "playwright-report/screenshots/contact-form-errors.png" });
  });

  test("手机号格式校验", async ({ page }) => {
    await page.goto("/contact");
    await page.getByLabel("姓名").fill("测试用户");
    await page.getByLabel("手机号").fill("12345");
    await page.getByRole("button", { name: /立即提交/ }).click();
    await expect(page.getByText(/请输入正确的.*手机号/)).toBeVisible();
    await page.screenshot({ path: "playwright-report/screenshots/contact-phone-error.png" });
  });

  test("验证码加载", async ({ page }) => {
    await page.goto("/contact");
    // Wait for captcha to load (shows "X + Y = ?")
    await expect(page.locator("text=+ ")).toBeVisible({ timeout: 5000 });
    await page.screenshot({ path: "playwright-report/screenshots/contact-captcha.png" });
  });

  test("字数计数器正常工作", async ({ page }) => {
    await page.goto("/contact");
    const textarea = page.getByLabel("需求描述");
    await textarea.fill("测试内容");
    await expect(page.locator("text=/4\\/500/")).toBeVisible();
  });

  test("地图 iframe 加载", async ({ page }) => {
    await page.goto("/contact");
    const iframe = page.locator("iframe[title='华盾消防公司位置']");
    await expect(iframe).toBeVisible();
  });
});
