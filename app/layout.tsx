import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import EmergencyFloat from "@/components/layout/EmergencyFloat";

const siteUrl = "https://www.huadunfire.com";

export const metadata: Metadata = {
  title: {
    default: "华盾消防 - 专业消防工程与设备服务",
    template: "%s | 华盾消防",
  },
  description: "华盾消防提供专业消防工程设计施工、消防设备销售、维保检测、安全培训等一站式消防服务，保障您的生命财产安全。",
  openGraph: {
    type: "website",
    locale: "zh_CN",
    url: siteUrl,
    siteName: "华盾消防",
    title: "华盾消防 - 专业消防工程与设备服务",
    description: "华盾消防提供专业消防工程设计施工、消防设备销售、维保检测、安全培训等一站式消防服务。",
  },
  metadataBase: new URL(siteUrl),
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "华盾消防工程有限公司",
  description: "专业消防工程设计施工、消防设备销售、维保检测、安全培训一站式服务",
  url: siteUrl,
  telephone: "400-888-9999",
  email: "service@huadunfire.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "建国路88号消防大厦",
    addressLocality: "朝阳区",
    addressRegion: "北京市",
    addressCountry: "CN",
  },
  openingHours: "Mo-Fr 09:00-18:00",
  foundingDate: "2004",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="h-full">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <EmergencyFloat />
      </body>
    </html>
  );
}
