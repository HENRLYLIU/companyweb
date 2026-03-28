"use client";

import { useState } from "react";
import Link from "next/link";

const categories = ["全部", "灭火器", "喷淋系统", "报警系统", "应急照明", "消防水带", "其他"];

const products = [
  { id: 1, name: "干粉灭火器 MFZ/ABC4", category: "灭火器", spec: "4kg", desc: "适用于扑救A、B、C类火灾及电气火灾，操作简便，性能稳定。" },
  { id: 2, name: "悬挂式超细干粉灭火装置", category: "灭火器", spec: "1-6kg", desc: "自动感应启动，适用于配电柜、机房等无人值守场所。" },
  { id: 3, name: "下垂型洒水喷头 ZSTX-15", category: "喷淋系统", spec: "DN15 68°C", desc: "标准响应喷头，适用于普通保护场所自动喷水灭火系统。" },
  { id: 4, name: "智能感烟探测器", category: "报警系统", spec: "DC24V", desc: "光电感烟原理，灵敏度高，误报率低，支持总线联网。" },
  { id: 5, name: "消防应急照明灯", category: "应急照明", spec: "3W/1.5h", desc: "LED光源，停电后自动切换应急模式，持续照明1.5小时。" },
  { id: 6, name: "消防水带 DN65", category: "消防水带", spec: "25m 1.6MPa", desc: "有衬里消防水带，耐压性能好，重量轻，铺设方便。" },
  { id: 7, name: "手动报警按钮 J-SAP-M-T", category: "报警系统", spec: "DC24V", desc: "带电话插孔，可向消防控制室发出报警信号并通话联络。" },
  { id: 8, name: "消火栓箱 SG24D65Z", category: "消防水带", spec: "800×650×240mm", desc: "铝合金箱体，含水带、水枪及接口，符合GB标准。" },
  { id: 9, name: "防火卷帘控制器", category: "其他", spec: "AC220V", desc: "控制防火卷帘门的升降，与火灾报警系统联动，符合GB14102标准。" },
];

export default function ProductsClient() {
  const [activeCategory, setActiveCategory] = useState("全部");
  const filtered = activeCategory === "全部" ? products : products.filter((p) => p.category === activeCategory);

  return (
    <div className="pt-20">
      <section className="bg-gradient-to-br from-[#1A1A2E] to-[#2d1515] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">产品中心</h1>
          <p className="text-white/70 text-lg max-w-2xl">
            代理国内外知名品牌，提供全品类消防设备，品质保障，一站式采购。
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeCategory === cat
                    ? "bg-[#D42B2B] text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-red-50 hover:text-[#D42B2B]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((product) => (
              <div key={product.id} className="bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-lg transition-shadow group">
                <div className="h-48 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center text-gray-400 text-sm">
                  产品图片
                </div>
                <div className="p-5">
                  <span className="text-xs text-[#D42B2B] bg-red-50 px-2 py-1 rounded font-medium">
                    {product.category}
                  </span>
                  <h3 className="mt-2 font-bold text-[#1A1A2E]">{product.name}</h3>
                  <div className="text-xs text-gray-500 mt-1">规格：{product.spec}</div>
                  <p className="text-sm text-gray-600 mt-2 leading-relaxed">{product.desc}</p>
                  <div className="mt-4 flex gap-2">
                    <Link
                      href={`/products/${product.id}`}
                      className="flex-1 text-center bg-gray-50 hover:bg-red-50 text-gray-700 hover:text-[#D42B2B] px-3 py-2 rounded-lg text-sm font-medium transition-colors"
                    >
                      查看详情
                    </Link>
                    <Link
                      href={`/products/${product.id}#inquiry`}
                      className="flex-1 text-center bg-[#D42B2B] hover:bg-[#A81E1E] text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors"
                    >
                      询价
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
