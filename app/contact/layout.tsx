import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "联系我们",
  description: "联系华盾消防获取免费消防安全评估和方案咨询，24小时紧急热线400-888-9999，快速响应您的消防需求。",
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
