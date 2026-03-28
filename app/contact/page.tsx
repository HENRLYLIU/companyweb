import type { Metadata } from "next";
import ContactClient from "./ContactClient";

export const metadata: Metadata = {
  title: "联系我们",
  description: "华盾消防服务热线400-888-9999，在线留言咨询消防工程、设备采购、维保检测等业务，专业工程师30分钟内响应。",
  openGraph: { type: "website", locale: "zh_CN", siteName: "华盾消防", title: "联系我们 | 华盾消防", description: "华盾消防服务热线400-888-9999，在线留言咨询消防工程、设备采购、维保检测等业务，专业工程师30分钟内响应。" },
};

export default function ContactPage() {
  return <ContactClient />;
}
