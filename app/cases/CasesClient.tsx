"use client";

import { useState } from "react";
import Link from "next/link";

const tags = ["全部", "工业", "商业", "政府", "住宅"];

const cases = [
  { id: 1, tag: "商业", title: "某大型购物中心消防系统改造工程", area: "18万㎡", location: "北京", result: "验收一次性通过，系统稳定运行3年" },
  { id: 2, tag: "工业", title: "某汽车制造工厂消防专项工程", area: "12万㎡", location: "天津", result: "荣获省级优质消防工程奖" },
  { id: 3, tag: "政府", title: "某区政务服务中心消防维保项目", area: "3万㎡", location: "北京", result: "连续5年年度检测优秀评级" },
  { id: 4, tag: "住宅", title: "某高端住宅小区消防系统工程", area: "8万㎡", location: "上海", result: "业主满意度99%" },
  { id: 5, tag: "商业", title: "某五星级酒店消防系统升级改造", area: "5万㎡", location: "广州", result: "按期交付，消防验收优良" },
  { id: 6, tag: "工业", title: "某化工园区气体灭火系统工程", area: "2万㎡", location: "江苏", result: "通过危化品场所专项验收" },
];

export default function CasesClient() {
  const [activeTag, setActiveTag] = useState("全部");
  const filtered = activeTag === "全部" ? cases : cases.filter((c) => c.tag === activeTag);

  return (
    <div className="pt-20">
      <section className="bg-gradient-to-br from-[#1A1A2E] to-[#2d1515] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">工程案例</h1>
          <p className="text-white/70 text-lg max-w-2xl">
            20年来累计完成5000+项目，服务遍布全国18个省市，实力说话。
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 mb-8">
            {tags.map((tag) => (
              <button
                key={tag}
                onClick={() => setActiveTag(tag)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeTag === tag ? "bg-[#D42B2B] text-white" : "bg-gray-100 text-gray-700 hover:bg-red-50 hover:text-[#D42B2B]"
                }`}
              >
                {tag}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((c) => (
              <Link key={c.id} href={`/cases/${c.id}`} className="bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-lg transition-shadow group">
                <div className="h-48 bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center text-gray-400 text-sm">
                  工程实景图
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs font-medium text-[#D42B2B] bg-red-50 px-2 py-1 rounded">{c.tag}</span>
                    <span className="text-xs text-gray-400">{c.location} · {c.area}</span>
                  </div>
                  <h3 className="font-bold text-[#1A1A2E] leading-snug mb-3 group-hover:text-[#D42B2B] transition-colors">{c.title}</h3>
                  <div className="text-sm text-green-700 bg-green-50 px-3 py-2 rounded-lg">✓ {c.result}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
