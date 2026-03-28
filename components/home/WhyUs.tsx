import { Award, Clock, Users, Headphones } from "lucide-react";

const reasons = [
  {
    icon: Award,
    title: "甲级资质认证",
    desc: "持有消防设施工程专业承包一级资质，通过ISO 9001质量管理体系认证。",
  },
  {
    icon: Clock,
    title: "快速响应",
    desc: "24小时紧急服务热线，城区内2小时内到达现场，全年无休。",
  },
  {
    icon: Users,
    title: "专业团队",
    desc: "300+持证消防工程师，平均从业年限超过8年，经验丰富。",
  },
  {
    icon: Headphones,
    title: "全程服务",
    desc: "从方案设计、施工验收到后期维保，一对一专属服务管家跟进。",
  },
];

export default function WhyUs() {
  return (
    <section className="py-20 bg-[#1A1A2E] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="text-[#F5A623] font-semibold text-sm uppercase tracking-widest mb-2">
            为什么选择我们
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold">值得信赖的消防专家</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((r) => (
            <div key={r.title} className="text-center">
              <div className="w-14 h-14 rounded-full bg-[#D42B2B]/20 border border-[#D42B2B]/40 flex items-center justify-center mx-auto mb-4">
                <r.icon size={26} className="text-[#D42B2B]" />
              </div>
              <h3 className="text-lg font-bold mb-2">{r.title}</h3>
              <p className="text-white/60 text-sm leading-relaxed">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
