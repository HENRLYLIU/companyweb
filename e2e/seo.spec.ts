import { test, expect } from "@playwright/test";

const pages = [
  { url: "/", titlePattern: /华盾消防/ },
  { url: "/about", titlePattern: /关于我们/ },
  { url: "/services", titlePattern: /服务中心/ },
  { url: "/services/engineering", titlePattern: /消防工程/ },
  { url: "/services/equipment", titlePattern: /消防设备/ },
  { url: "/services/maintenance", titlePattern: /维保/ },
  { url: "/services/training", titlePattern: /培训/ },
  { url: "/services/consulting", titlePattern: /评估/ },
  { url: "/products", titlePattern: /产品中心/ },
  { url: "/products/1", titlePattern: /灭火器/ },
  { url: "/cases", titlePattern: /工程案例/ },
  { url: "/cases/1", titlePattern: /购物中心/ },
  { url: "/news", titlePattern: /新闻/ },
  { url: "/news/1", titlePattern: /华盾消防/ },
  { url: "/contact", titlePattern: /联系我们/ },
  { url: "/emergency", titlePattern: /紧急/ },
];

test.describe("SEO - 页面标题", () => {
  for (const { url, titlePattern } of pages) {
    test(`${url} 有正确标题`, async ({ page }) => {
      await page.goto(url);
      await expect(page).toHaveTitle(titlePattern);
    });
  }
});

test.describe("SEO - Meta description", () => {
  for (const { url } of pages) {
    test(`${url} 有 meta description`, async ({ page }) => {
      await page.goto(url);
      const metaDesc = page.locator('meta[name="description"]');
      const content = await metaDesc.getAttribute("content");
      expect(content).toBeTruthy();
      expect(content!.length).toBeGreaterThan(10);
    });
  }
});

test.describe("SEO - OpenGraph", () => {
  for (const { url } of pages) {
    test(`${url} 有 og:title`, async ({ page }) => {
      await page.goto(url);
      const ogTitle = page.locator('meta[property="og:title"]');
      const content = await ogTitle.getAttribute("content");
      expect(content).toBeTruthy();
    });
  }
});

test.describe("SEO - Sitemap & Robots", () => {
  test("sitemap.xml 可访问", async ({ page }) => {
    const response = await page.goto("/sitemap.xml");
    expect(response?.status()).toBe(200);
  });

  test("robots.txt 可访问", async ({ page }) => {
    const response = await page.goto("/robots.txt");
    expect(response?.status()).toBe(200);
    const body = await response!.text();
    expect(body).toMatch(/user-agent/i);
  });
});
