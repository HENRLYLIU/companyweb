"use client";

import Link from "next/link";
import { Shield, ChevronRight } from "lucide-react";

export default function HeroBanner() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1A1A2E] via-[#2d1515] to-[#D42B2B]/80" />
      {/* Pattern overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 0, transparent 50%)",
          backgroundSize: "20px 20px",
        }}
      />

      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
        <div className="flex justify-center mb-6">
          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 text-sm">
            <Shield size={16} className="text-[#F5A623]" />
            <span>专注消防安全领域 20 年</span>
          </div>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
          守护每一处
          <span className="text-[#F5A623]">生命与财产</span>
          的安全
        </h1>

        <p className="text-lg sm:text-xl text-white/80 mb-8 max-w-2xl mx-auto leading-relaxed">
          华盾消防提供专业的消防工程设计施工、设备销售、维保检测与安全培训，为您的企业和家园构建坚实的安全防线。
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 bg-[#D42B2B] hover:bg-[#A81E1E] text-white px-8 py-4 rounded-xl font-bold text-lg transition-colors shadow-lg"
          >
            免费获取方案
            <ChevronRight size={20} />
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white px-8 py-4 rounded-xl font-bold text-lg transition-colors"
          >
            查看服务
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-16 pt-8 border-t border-white/20">
          {[
            { value: "20+", label: "年行业经验" },
            { value: "5000+", label: "完成项目" },
            { value: "2000+", label: "服务客户" },
            { value: "300+", label: "专业工程师" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl font-bold text-[#F5A623]">{stat.value}</div>
              <div className="text-sm text-white/70 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
