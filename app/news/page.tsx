import type { Metadata } from "next";
import NewsClient from "./NewsClient";

export const metadata: Metadata = {
  title: "新闻资讯",
  description: "华盾消防最新动态、行业新闻、消防法规政策解读及消防安全知识科普。",
  openGraph: { type: "website", locale: "zh_CN", siteName: "华盾消防", title: "新闻资讯 | 华盾消防", description: "华盾消防最新动态、行业新闻、消防法规政策解读及消防安全知识科普。" },
};

export default function NewsPage() {
  return <NewsClient />;
}
