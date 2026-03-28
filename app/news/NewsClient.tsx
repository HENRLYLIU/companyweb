"use client";

import { useState } from "react";
import Link from "next/link";

const tabs = ["全部", "公司动态", "行业新闻", "政策法规", "消防知识"];

const articles = [
  { id: 1, tag: "公司动态", date: "2024-11-20", title: "华盾消防荣获2024年度北京市优秀消防服务企业称号", desc: "近日，北京市消防救援局公布2024年度优秀消防服务企业名单，华盾消防荣登榜单。" },
  { id: 2, tag: "政策法规", date: "2024-10-15", title: "《消防设施维护保养检测服务规范》新标准解读", desc: "GB/T 26875-2024新版标准已于2024年10月正式实施，本文对核心变化内容进行详细解读。" },
  { id: 3, tag: "行业新闻", date: "2024-09-28", title: "2024年全国消防工作会议重点内容摘要", desc: "本次会议着重强调提升消防安全治理水平，推进消防设施智能化改造。" },
  { id: 4, tag: "消防知识", date: "2024-09-10", title: "办公室火灾逃生指南：这10件事你必须知道", desc: "发生火灾时，正确的逃生方式能在关键时刻救你一命。" },
  { id: 5, tag: "公司动态", date: "2024-08-05", title: "华盾消防成功完成某大型数据中心气体灭火系统项目", desc: "历时3个月，华盾消防团队高质量完成了面积达1.5万㎡的数据中心气体灭火系统安装与调试工作。" },
  { id: 6, tag: "消防知识", date: "2024-07-22", title: "灭火器的正确使用方法与保养要点", desc: "灭火器是最常见的初期火灾扑救工具，本文手把手教你正确操作。" },
];

export default function NewsClient() {
  const [activeTab, setActiveTab] = useState("全部");
  const filtered = activeTab === "全部" ? articles : articles.filter((a) => a.tag === activeTab);

  return (
    <div className="pt-20">
      <section className="bg-gradient-to-br from-[#1A1A2E] to-[#2d1515] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">新闻资讯</h1>
          <p className="text-white/70 text-lg">公司动态、行业资讯、消防法规与安全知识，尽在这里。</p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 mb-8">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeTab === tab ? "bg-[#D42B2B] text-white" : "bg-gray-100 text-gray-700 hover:bg-red-50 hover:text-[#D42B2B]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((a) => (
              <Link key={a.id} href={`/news/${a.id}`} className="group bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-lg transition-shadow">
                <div className="h-44 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center text-gray-400 text-sm">
                  文章配图
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs text-[#D42B2B] bg-red-50 px-2 py-1 rounded font-medium">{a.tag}</span>
                    <span className="text-xs text-gray-400">{a.date}</span>
                  </div>
                  <h3 className="font-bold text-[#1A1A2E] leading-snug group-hover:text-[#D42B2B] transition-colors mb-2">
                    {a.title}
                  </h3>
                  <p className="text-sm text-gray-600 line-clamp-2 leading-relaxed">{a.desc}</p>
                </div>
              </Link>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-16 text-gray-400">该分类暂无文章</div>
          )}
        </div>
      </section>
    </div>
  );
}
