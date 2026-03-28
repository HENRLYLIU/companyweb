import type { Metadata } from "next";
import HeroBanner from "@/components/home/HeroBanner";
import ServiceCards from "@/components/home/ServiceCards";
import WhyUs from "@/components/home/WhyUs";
import Cases from "@/components/home/Cases";
import TrustSection from "@/components/home/TrustSection";
import ContactCTA from "@/components/home/ContactCTA";

export const metadata: Metadata = {
  title: "华盾消防 - 专业消防工程与设备服务",
  description: "华盾消防工程有限公司，专注消防工程设计与施工、设备销售、维保检测、安全培训，20年行业经验，全国服务网络，24小时紧急响应。",
  openGraph: {
    type: "website",
    locale: "zh_CN",
    siteName: "华盾消防",
    title: "华盾消防 - 专业消防工程与设备服务",
    description: "华盾消防工程有限公司，专注消防工程设计与施工、设备销售、维保检测、安全培训，20年行业经验，全国服务网络，24小时紧急响应。",
  },
};

export default function Home() {
  return (
    <>
      <HeroBanner />
      <ServiceCards />
      <WhyUs />
      <Cases />
      <TrustSection />
      <ContactCTA />
    </>
  );
}
