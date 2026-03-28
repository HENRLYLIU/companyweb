import type { Metadata } from "next";
import CasesClient from "./CasesClient";

export const metadata: Metadata = {
  title: "工程案例",
  description: "华盾消防20年累计完成5000+消防工程项目，服务工业、商业、政府、住宅各类场所，案例遍布全国18个省市。",
  openGraph: { type: "website", locale: "zh_CN", siteName: "华盾消防", title: "工程案例 | 华盾消防", description: "华盾消防20年累计完成5000+消防工程项目，服务工业、商业、政府、住宅各类场所，案例遍布全国18个省市。" },
};

export default function CasesPage() {
  return <CasesClient />;
}
