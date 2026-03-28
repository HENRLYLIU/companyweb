import type { Metadata } from "next";
import ProductsClient from "./ProductsClient";

export const metadata: Metadata = {
  title: "产品中心",
  description: "华盾消防提供灭火器、喷淋系统、报警设备、应急照明等全品类消防设备，原厂正品，3C认证，支持批量采购。",
  openGraph: { type: "website", locale: "zh_CN", siteName: "华盾消防", title: "产品中心 | 华盾消防", description: "华盾消防提供灭火器、喷淋系统、报警设备、应急照明等全品类消防设备，原厂正品，3C认证，支持批量采购。" },
};

export default function ProductsPage() {
  return <ProductsClient />;
}
