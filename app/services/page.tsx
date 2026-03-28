import type { Metadata } from "next";
import Link from "next/link";
import { Wrench, ShoppingBag, ClipboardCheck, GraduationCap, Search, ArrowRight, CheckCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "服务中心",
  description: "华盾消防提供消防工程设计施工、设备销售、维保检测、安全培训等一站式消防安全服务。",
  openGraph: { type: "website", locale: "zh_CN", siteName: "华盾消防", title: "服务中心 | 华盾消防", description: "华盾消防提供消防工程设计施工、设备销售、维保检测、安全培训等一站式消防安全服务。" },
};

const services = [
  {
    icon: Wrench,
    title: "消防工程设计与施工",
    desc: "提供专业的消防系统设计、施工与竣工验收服务，覆盖工业厂房、商业综合体、办公楼宇、住宅小区等各类场所。",
    features: ["消防系统设计方案", "自动喷淋系统施工", "消火栓系统安装", "火灾自动报警系统", "气体灭火系统", "竣工验收配合"],
    href: "/services/engineering",
  },
  {
    icon: ShoppingBag,
    title: "消防设备销售",
    desc: "代理国内外知名品牌消防产品，提供灭火器、喷淋设备、报警系统、应急照明等全品类消防设备，质量保障，价格透明。",
    features: ["各类灭火器", "自动喷淋头", "烟感/温感探测器", "应急照明灯具", "消防水带水枪", "灭火毯与消防沙"],
    href: "/services/equipment",
  },
  {
    icon: ClipboardCheck,
    title: "消防设施维保与检测",
    desc: "提供定期消防设施维护保养、年度检测报告出具，帮助企业满足消防监管要求，确保消防设备随时处于有效状态。",
    features: ["月度维保巡检", "季度系统测试", "年度综合检测", "检测报告出具", "整改方案建议", "档案资料管理"],
    href: "/services/maintenance",
  },
  {
    icon: GraduationCap,
    title: "消防安全培训",
    desc: "提供专业的消防安全知识培训、应急预案编制、灭火与疏散演练，全面提升员工消防安全意识和技能。",
    features: ["消防安全知识培训", "应急预案编制", "灭火实操演练", "疏散逃生演练", "消防安全管理培训", "消防设施操作培训"],
    href: "/services/training",
  },
  {
    icon: Search,
    title: "消防评估与咨询",
    desc: "提供消防安全现状评估、火灾风险评估、隐患排查整改建议及消防合规咨询，助力企业满足监管要求。",
    features: ["消防安全现状评估", "火灾风险评估报告", "消防隐患排查整改", "消防安全管理体系", "行政许可协助", "消防专项检查陪同"],
    href: "/services/consulting",
  },
];

export default function ServicesPage() {
  return (
    <div className="pt-20">
      <section className="bg-gradient-to-br from-[#1A1A2E] to-[#2d1515] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">服务中心</h1>
          <p className="text-white/70 text-lg max-w-2xl">
            华盾消防提供全方位消防安全服务，从工程建设到日常维保，为您的安全保驾护航。
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {services.map((svc, i) => (
            <div key={svc.title} className={`flex flex-col lg:flex-row gap-8 bg-white border border-gray-100 rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow ${i % 2 === 1 ? "lg:flex-row-reverse" : ""}`}>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center">
                    <svc.icon size={24} className="text-[#D42B2B]" />
                  </div>
                  <h2 className="text-2xl font-bold text-[#1A1A2E]">{svc.title}</h2>
                </div>
                <p className="text-gray-600 leading-relaxed mb-6">{svc.desc}</p>
                <div className="grid grid-cols-2 gap-2 mb-6">
                  {svc.features.map((f) => (
                    <div key={f} className="flex items-center gap-2 text-sm text-gray-700">
                      <CheckCircle size={16} className="text-[#D42B2B] shrink-0" />
                      {f}
                    </div>
                  ))}
                </div>
                <Link
                  href={svc.href}
                  className="inline-flex items-center gap-2 bg-[#D42B2B] text-white px-6 py-3 rounded-xl font-medium hover:bg-[#A81E1E] transition-colors"
                >
                  了解详情 <ArrowRight size={16} />
                </Link>
              </div>
              <div className="lg:w-80 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center text-gray-400 min-h-48">
                服务图片
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
