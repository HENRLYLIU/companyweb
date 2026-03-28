import Link from "next/link";
import { ArrowRight } from "lucide-react";

const cases = [
  {
    id: "1",
    tag: "商业综合体",
    title: "某大型购物中心消防系统改造工程",
    desc: "对建筑面积18万㎡的购物中心进行全面消防系统升级，包括自动喷淋、烟感报警及智能消防管理平台。",
    result: "验收一次性通过，系统稳定运行3年",
  },
  {
    id: "2",
    tag: "工业厂房",
    title: "某汽车制造工厂消防专项工程",
    desc: "为年产5万辆的汽车工厂设计并施工符合甲类厂房要求的消防系统，包括泡沫灭火系统和气体灭火系统。",
    result: "荣获省级优质消防工程奖",
  },
  {
    id: "3",
    tag: "政府机关",
    title: "某区政务服务中心消防维保项目",
    desc: "承接该中心全年消防设施维护保养及年度检测工作，建立完善的消防设施档案管理体系。",
    result: "连续5年年度检测优秀评级",
  },
];

export default function Cases() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 gap-4">
          <div>
            <div className="text-[#D42B2B] font-semibold text-sm uppercase tracking-widest mb-2">
              工程案例
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1A1A2E]">
              实力见证，案例说话
            </h2>
          </div>
          <Link
            href="/cases"
            className="flex items-center gap-2 text-[#D42B2B] font-medium hover:gap-3 transition-all"
          >
            查看全部案例 <ArrowRight size={18} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cases.map((c) => (
            <Link
              key={c.title}
              href={`/cases/${c.id}`}
              className="border border-gray-100 rounded-2xl overflow-hidden hover:shadow-lg transition-shadow block"
            >
              <div className="h-48 bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center text-gray-400 text-sm">
                工程实景图
              </div>
              <div className="p-6">
                <span className="text-xs font-medium text-[#D42B2B] bg-red-50 px-2 py-1 rounded">
                  {c.tag}
                </span>
                <h3 className="mt-3 font-bold text-[#1A1A2E] leading-snug">{c.title}</h3>
                <p className="mt-2 text-sm text-gray-600 leading-relaxed">{c.desc}</p>
                <div className="mt-4 text-sm text-green-700 bg-green-50 px-3 py-2 rounded-lg">
                  ✓ {c.result}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
