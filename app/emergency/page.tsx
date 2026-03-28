import type { Metadata } from "next";
import Link from "next/link";
import { Phone, Clock, Zap, CheckCircle, AlertTriangle } from "lucide-react";

export const metadata: Metadata = {
  title: "紧急消防服务",
  description: "华盾消防24小时紧急消防服务，30分钟内响应，消防设施故障抢修、紧急疏散协助、火灾现场处置支持。",
  openGraph: { type: "website", locale: "zh_CN", siteName: "华盾消防", title: "紧急消防服务 | 华盾消防", description: "华盾消防24小时紧急消防服务，30分钟内响应，消防设施故障抢修、紧急疏散协助、火灾现场处置支持。" },
};

const responseSteps = [
  { step: "拨打热线", desc: "拨打400-888-9999，接通24小时紧急值班工程师" },
  { step: "故障确认", desc: "工程师电话远程诊断，评估故障类型和紧急程度" },
  { step: "派单出发", desc: "30分钟内就近派遣持证工程师，告知预计到达时间" },
  { step: "现场处置", desc: "工程师到场，对消防故障进行快速抢修或临时保障" },
  { step: "恢复验证", desc: "处置完毕后系统测试确认，出具应急处置报告" },
];

const services = [
  { icon: Zap, title: "消防设施故障抢修", desc: "喷淋管爆裂、消火栓损坏、报警系统误触、消防泵故障等紧急抢修" },
  { icon: AlertTriangle, title: "火灾现场处置支持", desc: "为业主提供专业消防安全建议，协助评估现场安全状况" },
  { icon: CheckCircle, title: "年检前紧急整改", desc: "消防监督检查前发现隐患，提供快速整改服务确保顺利通过" },
  { icon: Clock, title: "节假日值守保障", desc: "春节、国庆等重大节假日全程值守，确保您的场所安全无忧" },
];

export default function EmergencyPage() {
  return (
    <div className="pt-20">
      <section className="bg-gradient-to-br from-[#1A1A2E] to-[#2d1515] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 bg-[#D42B2B]/20 border border-[#D42B2B]/40 text-[#F5A623] px-3 py-1 rounded-full text-sm font-semibold mb-6">
            <span className="w-2 h-2 rounded-full bg-[#F5A623] animate-pulse" />
            24小时紧急响应
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">紧急消防服务</h1>
          <p className="text-white/70 text-lg max-w-2xl mb-8">
            消防设施故障、隐患整改、现场处置——随时拨打，30分钟内响应，华盾消防守护您的安全。
          </p>
          <a
            href="tel:400-888-9999"
            className="inline-flex items-center gap-3 bg-[#D42B2B] hover:bg-[#A81E1E] text-white font-bold text-xl px-8 py-4 rounded-2xl transition-colors shadow-lg"
          >
            <Phone size={24} /> 立即拨打 400-888-9999
          </a>
        </div>
      </section>

      {/* Promise */}
      <section className="py-12 bg-[#D42B2B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-white text-center">
            {[
              { value: "30分钟", label: "接报后响应承诺" },
              { value: "24/7", label: "全年无休值守" },
              { value: "100+", label: "城市覆盖网点" },
            ].map((item) => (
              <div key={item.label}>
                <div className="text-4xl font-bold mb-1">{item.value}</div>
                <div className="text-white/80 text-sm">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-[#1A1A2E] mb-10 text-center">紧急服务范围</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((svc) => (
              <div key={svc.title} className="flex gap-4 p-6 border border-gray-100 rounded-2xl hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center shrink-0">
                  <svc.icon size={22} className="text-[#D42B2B]" />
                </div>
                <div>
                  <h3 className="font-bold text-[#1A1A2E] mb-1">{svc.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{svc.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Response process */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-[#1A1A2E] mb-10 text-center">快速响应流程</h2>
          <div className="flex flex-col sm:flex-row gap-4">
            {responseSteps.map((s, i) => (
              <div key={s.step} className="flex-1 bg-white rounded-2xl p-5 border border-gray-100 relative">
                <div className="w-8 h-8 rounded-full bg-[#D42B2B] text-white flex items-center justify-center text-sm font-bold mb-3">
                  {i + 1}
                </div>
                <div className="font-bold text-[#1A1A2E] mb-1">{s.step}</div>
                <div className="text-sm text-gray-600 leading-relaxed">{s.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-[#1A1A2E] mb-4">遇到消防紧急情况？</h2>
          <p className="text-gray-600 mb-8">不要犹豫，立即联系我们。专业工程师全天候待命，30分钟内到达现场。</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:400-888-9999"
              className="inline-flex items-center justify-center gap-2 bg-[#D42B2B] hover:bg-[#A81E1E] text-white font-bold px-8 py-4 rounded-2xl transition-colors text-lg"
            >
              <Phone size={20} /> 400-888-9999
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 border-2 border-[#D42B2B] text-[#D42B2B] font-bold px-8 py-4 rounded-2xl hover:bg-red-50 transition-colors text-lg"
            >
              在线留言
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
