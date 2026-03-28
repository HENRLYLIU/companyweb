import type { Metadata } from "next";
import { Award, Users, Building, CheckCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "关于我们",
  description: "华盾消防成立于2004年，持有消防设施工程专业承包一级资质，拥有300+专业工程师，20年专注消防安全领域。",
  openGraph: { type: "website", locale: "zh_CN", siteName: "华盾消防", title: "关于我们 | 华盾消防", description: "华盾消防成立于2004年，持有消防设施工程专业承包一级资质，拥有300+专业工程师，20年专注消防安全领域。" },
};

const milestones = [
  { year: "2004", event: "华盾消防正式成立，专注北京地区消防工程" },
  { year: "2008", event: "获得消防设施工程专业承包一级资质" },
  { year: "2012", event: "业务扩展至华北地区，团队突破100人" },
  { year: "2016", event: "通过ISO 9001质量管理体系认证" },
  { year: "2019", event: "完成项目突破3000个，客户覆盖18个省市" },
  { year: "2024", event: "成立20周年，团队规模超过300人" },
];

const teamMembers = [
  { name: "张建国", title: "总经理", desc: "20年消防行业经验，国家注册消防工程师，主导公司战略发展与重大项目决策。" },
  { name: "李晓梅", title: "技术总监", desc: "高级工程师，专注消防系统设计15年，主持完成多项国家及省级重点工程。" },
  { name: "王志强", title: "工程部总监", desc: "注册消防工程师，带领300人工程团队，年均完成项目超300个，验收通过率100%。" },
  { name: "陈雪峰", title: "维保部总监", desc: "15年消防维保经验，建立完善的维保管理体系，服务客户超过500家。" },
  { name: "刘敏华", title: "安全总监", desc: "安全工程师，负责公司安全生产管理，连续8年零事故记录。" },
  { name: "赵雷", title: "市场总监", desc: "深耕消防行业10年，擅长大型项目拓展与政府采购领域，累计签约额超3亿元。" },
];

const certs = [
  "消防设施工程专业承包一级资质",
  "ISO 9001质量管理体系认证",
  "安全生产许可证",
  "消防产品销售许可证",
  "建筑业企业资质证书",
  "职业健康安全管理体系认证",
];

export default function AboutPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#1A1A2E] to-[#2d1515] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">关于华盾消防</h1>
          <p className="text-white/70 text-lg max-w-2xl">
            20年专注消防安全领域，以专业、诚信、高效为核心价值，为数千家企业和机构提供值得信赖的消防安全保障。
          </p>
        </div>
      </section>

      {/* Company intro */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="text-[#D42B2B] font-semibold text-sm uppercase tracking-widest mb-2">公司简介</div>
              <h2 className="text-3xl font-bold text-[#1A1A2E] mb-4">守护安全，二十年如一日</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                华盾消防工程有限公司成立于2004年，是一家专业从事消防工程设计、施工、设备销售及维保检测的综合性消防服务企业。公司总部位于北京，业务辐射全国18个省市自治区。
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                公司拥有消防设施工程专业承包一级资质，通过ISO 9001质量管理体系认证，现有员工300余人，其中持证消防工程师超过200名。20年来，累计承接各类消防工程项目超过5000个，服务客户超过2000家。
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Building, label: "5000+", desc: "完成项目" },
                  { icon: Users, label: "300+", desc: "专业工程师" },
                  { icon: Award, label: "甲级", desc: "工程资质" },
                  { icon: CheckCircle, label: "20年", desc: "行业经验" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                    <div className="w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center">
                      <item.icon size={20} className="text-[#D42B2B]" />
                    </div>
                    <div>
                      <div className="font-bold text-[#1A1A2E]">{item.label}</div>
                      <div className="text-xs text-gray-500">{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl h-80 flex items-center justify-center text-gray-400">
              公司图片
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="text-[#D42B2B] font-semibold text-sm uppercase tracking-widest mb-2">发展历程</div>
            <h2 className="text-3xl font-bold text-[#1A1A2E]">二十年成长轨迹</h2>
          </div>
          <div className="space-y-6">
            {milestones.map((m, i) => (
              <div key={m.year} className="flex gap-6 items-start">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-[#D42B2B] text-white flex items-center justify-center text-sm font-bold shrink-0">
                    {m.year.slice(2)}
                  </div>
                  {i < milestones.length - 1 && <div className="w-0.5 h-8 bg-red-200 mt-1" />}
                </div>
                <div className="pt-2.5">
                  <span className="text-[#D42B2B] font-bold mr-2">{m.year}</span>
                  <span className="text-gray-700">{m.event}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="text-[#D42B2B] font-semibold text-sm uppercase tracking-widest mb-2">核心团队</div>
            <h2 className="text-3xl font-bold text-[#1A1A2E]">专业管理与技术人员</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {teamMembers.map((member) => (
              <div key={member.name} className="border border-gray-100 rounded-2xl p-6 hover:shadow-md transition-shadow">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#D42B2B] to-[#A81E1E] flex items-center justify-center text-white font-bold text-lg mb-4">
                  {member.name[0]}
                </div>
                <div className="font-bold text-[#1A1A2E] text-lg">{member.name}</div>
                <div className="text-[#D42B2B] text-sm font-medium mb-3">{member.title}</div>
                <p className="text-gray-600 text-sm leading-relaxed">{member.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certs */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="text-[#D42B2B] font-semibold text-sm uppercase tracking-widest mb-2">荣誉资质</div>
            <h2 className="text-3xl font-bold text-[#1A1A2E]">专业认证，实力保障</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {certs.map((cert) => (
              <div key={cert} className="border border-gray-200 rounded-xl p-4 flex items-center gap-3 hover:border-[#D42B2B]/40 hover:bg-red-50 transition-colors">
                <Award size={20} className="text-[#D42B2B] shrink-0" />
                <span className="text-sm text-gray-700 font-medium">{cert}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
