# 消防公司官网技术规格文档

## 1. 技术栈

| 层级 | 技术选型 |
|------|---------|
| 前端框架 | Next.js 14 (App Router) |
| UI 组件库 | Tailwind CSS + shadcn/ui |
| 动画 | Framer Motion |
| 图标 | Lucide React |
| 表单 | React Hook Form + Zod |
| 图片优化 | Next.js Image |
| CMS | Notion API 或 本地 Markdown（MDX） |
| 部署 | Vercel |
| 地图 | 高德地图 JS API |

## 2. 项目结构

```
companyweb/
├── app/
│   ├── layout.tsx           # 根布局（含 Header、Footer、悬浮热线）
│   ├── page.tsx             # 首页
│   ├── about/
│   │   └── page.tsx         # 关于我们
│   ├── services/
│   │   ├── page.tsx         # 服务中心列表
│   │   └── [slug]/page.tsx  # 服务详情
│   ├── products/
│   │   ├── page.tsx         # 产品中心
│   │   └── [id]/page.tsx    # 产品详情
│   ├── cases/
│   │   ├── page.tsx         # 工程案例
│   │   └── [id]/page.tsx    # 案例详情
│   ├── news/
│   │   ├── page.tsx         # 新闻资讯
│   │   └── [slug]/page.tsx  # 文章详情
│   ├── contact/
│   │   └── page.tsx         # 联系我们
│   └── api/
│       └── contact/route.ts # 留言表单接口
├── components/
│   ├── layout/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   └── EmergencyFloat.tsx   # 紧急热线悬浮按钮
│   ├── home/
│   │   ├── HeroBanner.tsx
│   │   ├── ServiceCards.tsx
│   │   ├── CertBadges.tsx
│   │   ├── ClientLogos.tsx
│   │   └── Testimonials.tsx
│   ├── shared/
│   │   ├── SectionTitle.tsx
│   │   ├── ContactForm.tsx
│   │   └── ImageGallery.tsx
├── content/
│   ├── services/            # MDX 服务内容
│   ├── products/            # 产品数据 JSON
│   ├── cases/               # 案例 MDX
│   └── news/                # 新闻 MDX
├── public/
│   ├── images/
│   └── certs/
├── lib/
│   ├── utils.ts
│   └── constants.ts
└── styles/
    └── globals.css
```

## 3. 页面规格

### 3.1 首页 (/)

**HeroBanner**
- 全屏高度（100vh）
- 背景：深色遮罩 + 消防场景图
- 标题：公司名称 + 口号
- CTA 按钮：「免费获取方案」「查看服务」
- 动画：文字从下淡入

**ServiceCards**
- 4 列网格（移动端 2 列）
- 每卡：图标 + 标题 + 简介 + 箭头链接
- Hover：红色边框 + 轻微上移

**数字统计栏**
- 背景：深红色
- 4 项：服务年限 / 完成项目 / 服务客户 / 工程师人数
- 数字滚动动画

**客户 Logo 墙**
- 无限滚动轮播
- 灰度处理，Hover 彩色

### 3.2 导航结构

```
首页 | 关于我们 | 服务中心(下拉) | 产品中心 | 工程案例 | 新闻资讯 | 联系我们
```

Header 行为：
- 顶部透明，滚动后变白色 + 阴影
- 移动端：汉堡菜单 + 抽屉式导航
- 右侧常驻：电话号码（红色高亮）

### 3.3 产品中心

**列表页**
- 左侧分类筛选（Sidebar）
- 右侧产品卡片网格（3 列，移动 1 列）
- 每卡：产品图、名称、型号、简述、「查看详情」按钮

**详情页**
- 图片画廊（主图 + 缩略图切换）
- 产品参数表格
- 特性说明
- 相关产品推荐
- 底部询价表单

### 3.4 联系表单

字段：
- 姓名（必填）
- 手机号（必填，11位验证）
- 公司名称（选填）
- 需求类型（下拉：消防工程 / 设备采购 / 维保检测 / 培训 / 其他）
- 需求描述（必填，最多 500 字）
- 验证码（防垃圾提交）

提交后：Toast 提示 + 邮件通知到公司邮箱

## 4. 设计规范

### 4.1 色彩系统

```css
--primary:     #D42B2B;   /* 消防红，主色 */
--primary-dark: #A81E1E;  /* 深红，Hover 状态 */
--secondary:   #1A1A2E;   /* 深蓝黑，背景/文字 */
--accent:      #F5A623;   /* 橙黄，警示/强调 */
--gray-100:    #F8F8F8;
--gray-600:    #666666;
--white:       #FFFFFF;
```

### 4.2 字体

```css
font-family: 'PingFang SC', 'Microsoft YaHei', sans-serif;

/* 标题 */
h1: 48px / 700
h2: 36px / 600
h3: 24px / 600

/* 正文 */
body: 16px / 400 / 1.6行高
small: 14px / 400
```

### 4.3 间距系统

基于 8px 网格：8 / 16 / 24 / 32 / 48 / 64 / 96px

### 4.4 圆角

- 卡片：8px
- 按钮：4px
- 标签：100px（胶囊形）

### 4.5 阴影

```css
--shadow-sm: 0 2px 8px rgba(0,0,0,0.08);
--shadow-md: 0 4px 16px rgba(0,0,0,0.12);
--shadow-lg: 0 8px 32px rgba(0,0,0,0.16);
```

## 5. 响应式断点

| 断点 | 宽度 | 描述 |
|------|------|------|
| xs | < 480px | 小屏手机 |
| sm | 480–767px | 手机 |
| md | 768–1023px | 平板 |
| lg | 1024–1279px | 小桌面 |
| xl | ≥ 1280px | 标准桌面 |

## 6. SEO 规格

- 每页独立 `<title>` 和 `<meta description>`
- Open Graph 标签（分享预览）
- 结构化数据：`LocalBusiness` Schema
- sitemap.xml 自动生成
- robots.txt 配置
- 图片 alt 文本规范
- 语义化 HTML（h1 唯一，正确层级）

## 7. 性能指标目标

| 指标 | 目标值 |
|------|--------|
| LCP (最大内容渲染) | < 2.5s |
| FID (首次输入延迟) | < 100ms |
| CLS (布局偏移) | < 0.1 |
| Lighthouse 分数 | > 90 |

优化措施：
- 图片使用 WebP 格式 + Next.js Image 懒加载
- 字体使用 `font-display: swap`
- 第三方脚本异步加载
- 静态页面预渲染（SSG）

## 8. 安全规格

- 全站 HTTPS（Vercel 自动配置）
- CSP（Content Security Policy）响应头
- 表单：前后端双重验证 + CSRF Token
- 图片上传：类型白名单 + 大小限制
- 速率限制：联系表单 1次/分钟/IP

## 9. 浏览器兼容性

| 浏览器 | 版本 |
|--------|------|
| Chrome | 最新 2 个版本 |
| Firefox | 最新 2 个版本 |
| Safari | 最新 2 个版本 |
| Edge | 最新 2 个版本 |
| 微信内置浏览器 | 支持 |

不支持 IE 11。

## 10. 交付物清单

- [ ] 完整源代码（Git 仓库）
- [ ] 部署上线（Vercel）
- [ ] 后台内容管理说明文档
- [ ] 设计稿（Figma）
- [ ] 测试报告
- [ ] SEO 配置说明
