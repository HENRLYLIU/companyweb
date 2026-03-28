"use client";

import { useState, useEffect } from "react";

const certs = [
  "消防设施工程专业承包一级",
  "ISO 9001质量管理认证",
  "安全生产许可证",
  "消防产品销售许可证",
  "职业健康安全体系认证",
  "建筑业企业资质证书",
];

const clients = ["某央企集团", "北京某区政府", "华润置地", "万科集团", "某知名连锁超市", "某大型制造企业", "某知名酒店集团", "某互联网公司"];

const testimonials = [
  { name: "张总监", company: "某大型购物中心", text: "华盾消防专业可靠，工程验收一次通过，后续服务响应也很及时，是值得长期合作的消防服务商。" },
  { name: "李经理", company: "某汽车制造企业", text: "我们工厂的甲类厂房消防工程难度很高，华盾团队经验丰富，方案专业，施工规范，非常满意。" },
  { name: "王主任", company: "某区政务中心", text: "合作5年，每次维保都很认真负责，年度检测报告规范详细，是政府单位放心的消防伙伴。" },
];

// Duplicated for seamless infinite loop
const scrollingClients = [...clients, ...clients];

export default function TrustSection() {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((i) => (i + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      {/* Cert badges */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="text-[#D42B2B] font-semibold text-sm uppercase tracking-widest mb-2">资质认证</div>
            <h2 className="text-3xl font-bold text-[#1A1A2E]">专业资质，实力保障</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {certs.map((cert) => (
              <div key={cert} className="bg-white border border-gray-200 rounded-xl p-4 text-center hover:border-[#D42B2B]/40 hover:shadow-sm transition-all">
                <div className="w-10 h-10 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-[#D42B2B] text-lg font-bold">证</span>
                </div>
                <p className="text-xs text-gray-700 font-medium leading-tight">{cert}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client logos — infinite scroll marquee */}
      <section className="py-12 bg-white border-y border-gray-100 overflow-hidden">
        <p className="text-center text-sm text-gray-400 mb-6">合作客户 · 信赖之选</p>
        <div
          className="flex gap-6 w-max"
          style={{
            animation: "marquee 20s linear infinite",
          }}
        >
          {scrollingClients.map((client, i) => (
            <div
              key={`${client}-${i}`}
              className="shrink-0 bg-gray-100 grayscale hover:grayscale-0 hover:bg-red-50 border border-gray-200 rounded-lg px-6 py-3 text-sm text-gray-600 font-medium transition-all cursor-default"
            >
              {client}
            </div>
          ))}
        </div>

        <style jsx>{`
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
        `}</style>
      </section>

      {/* Testimonials carousel */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="text-[#D42B2B] font-semibold text-sm uppercase tracking-widest mb-2">客户评价</div>
            <h2 className="text-3xl font-bold text-[#1A1A2E]">他们选择了华盾</h2>
          </div>

          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 min-h-[160px] flex flex-col justify-between transition-all">
              <p className="text-gray-600 leading-relaxed mb-6">&ldquo;{testimonials[activeIdx].text}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#D42B2B]/10 flex items-center justify-center text-[#D42B2B] font-bold">
                  {testimonials[activeIdx].name[0]}
                </div>
                <div>
                  <div className="font-semibold text-[#1A1A2E] text-sm">{testimonials[activeIdx].name}</div>
                  <div className="text-xs text-gray-500">{testimonials[activeIdx].company}</div>
                </div>
              </div>
            </div>

            {/* Dots */}
            <div className="flex justify-center gap-2 mt-4">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIdx(i)}
                  className={`w-2 h-2 rounded-full transition-colors ${i === activeIdx ? "bg-[#D42B2B]" : "bg-gray-300"}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
