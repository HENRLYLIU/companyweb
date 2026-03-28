import Link from "next/link";
import { Wrench, ShoppingBag, ClipboardCheck, GraduationCap, ArrowRight } from "lucide-react";

const services = [
  {
    icon: Wrench,
    title: "消防工程",
    desc: "专业消防系统设计、施工与验收，覆盖工业、商业、住宅各类场所。",
    href: "/services/engineering",
    color: "bg-red-50 text-[#D42B2B]",
  },
  {
    icon: ShoppingBag,
    title: "设备销售",
    desc: "灭火器、喷淋系统、烟感报警、应急照明等全品类消防设备直供。",
    href: "/services/equipment",
    color: "bg-orange-50 text-orange-600",
  },
  {
    icon: ClipboardCheck,
    title: "维保检测",
    desc: "定期消防设施检查、维护与年度检测，确保设备随时可用。",
    href: "/services/maintenance",
    color: "bg-blue-50 text-blue-600",
  },
  {
    icon: GraduationCap,
    title: "安全培训",
    desc: "消防安全知识培训、灭火演练、应急预案制定，提升员工安全意识。",
    href: "/services/training",
    color: "bg-green-50 text-green-600",
  },
];

export default function ServiceCards() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="text-[#D42B2B] font-semibold text-sm uppercase tracking-widest mb-2">
            我们的服务
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1A1A2E]">
            一站式消防安全解决方案
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            从工程设计到设备采购，从日常维保到人员培训，华盾消防为您提供全方位、全周期的消防安全保障。
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((svc) => (
            <Link
              key={svc.title}
              href={svc.href}
              className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg border border-transparent hover:border-[#D42B2B]/20 transition-all duration-300 hover:-translate-y-1"
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${svc.color}`}>
                <svc.icon size={24} />
              </div>
              <h3 className="text-lg font-bold text-[#1A1A2E] mb-2">{svc.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">{svc.desc}</p>
              <div className="flex items-center gap-1 text-[#D42B2B] text-sm font-medium group-hover:gap-2 transition-all">
                了解更多 <ArrowRight size={16} />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
