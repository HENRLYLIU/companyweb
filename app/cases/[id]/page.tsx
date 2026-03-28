import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, MapPin, Maximize2, CheckCircle } from "lucide-react";
import type { Metadata } from "next";

const cases: Record<string, {
  tag: string; title: string; location: string; area: string;
  background: string; solution: string; outcome: string; result: string;
  highlights: string[];
}> = {
  "1": {
    tag: "商业", title: "某大型购物中心消防系统改造工程",
    location: "北京", area: "18万㎡",
    background: "该购物中心建于2005年，原有消防系统已运行近20年，设备老化严重，报警误触率高，喷淋管网锈蚀渗漏，不符合现行消防规范要求，存在重大消防安全隐患，需进行全面改造升级。",
    solution: "华盾消防制定了分区不停业改造方案，分三期完成全馆消防系统升级：第一期改造地下车库及商业配套区；第二期改造商业主体楼层；第三期完成消防控制中心及智能联网平台建设。采用智能感烟探测器替换原有设备，新增楼层疏散广播，部署消防物联网云平台，实现远程实时监控。",
    outcome: "项目历时8个月，累计更换探测器2800个，改造喷淋管网1.2万米，新增消火栓箱180套，安装智能疏散指示灯600套。竣工验收一次通过，系统稳定运行至今超过3年，零误报记录。",
    result: "验收一次性通过，系统稳定运行3年",
    highlights: ["不停业分期改造", "智能消防云平台", "零误报运行记录", "验收一次通过"],
  },
  "2": {
    tag: "工业", title: "某汽车制造工厂消防专项工程",
    location: "天津", area: "12万㎡",
    background: "该汽车制造厂涂装车间属于甲类火灾危险性厂房，存储大量可燃溶剂，消防风险极高。原有消防系统无法满足甲类厂房的特殊灭火需求，亟需建设符合规范的专项消防系统。",
    solution: "根据甲类厂房消防规范，华盾消防为涂装车间设计并施工了泡沫-水喷淋联用灭火系统，为电气控制室设计了七氟丙烷气体灭火系统。同时在厂区周边设置泡沫消火栓，配套建设消防泵房及储水设施。",
    outcome: "项目按期完工，历时6个月。安装泡沫喷头1200套，气体灭火模块48套，泡沫消火栓36套，消防泵房2座。通过危化品场所消防专项验收，荣获省级优质消防工程奖。",
    result: "荣获省级优质消防工程奖",
    highlights: ["甲类厂房专项设计", "泡沫-水联用系统", "气体灭火系统", "省级优质工程"],
  },
  "3": {
    tag: "政府", title: "某区政务服务中心消防维保项目",
    location: "北京", area: "3万㎡",
    background: "该政务服务中心是区级重要公共场所，日均接待市民超过2000人次，消防安全要求极高。原维保单位服务质量参差不齐，年度检测报告不规范，亟需专业团队接管维保工作。",
    solution: "华盾消防接管后，首先对全楼消防设施进行全面普查，建立完整电子化档案。制定月度巡检、季度功能测试、年度综合检测三级维保计划，配备专属服务管家，确保每次维保记录可追溯。",
    outcome: "已连续承接该中心消防维保工作5年，累计完成月度巡检60次、年度综合检测5次，整改消防隐患共87处。连续5年年度检测获评优秀等级，受到区消防救援大队的表扬。",
    result: "连续5年年度检测优秀评级",
    highlights: ["电子化档案管理", "三级维保体系", "专属服务管家", "连续5年优秀"],
  },
  "4": {
    tag: "住宅", title: "某高端住宅小区消防系统工程",
    location: "上海", area: "8万㎡",
    background: "该住宅项目为高层精装住宅，共18栋楼，最高32层，消防系统设计要求高。开发商要求在确保合规的前提下，消防系统不影响精装效果，需要隐蔽化安装设计。",
    solution: "华盾消防配合精装设计团队，对探测器、喷头、疏散指示灯等末端设备进行隐蔽化处理，采用侧喷式喷头替代传统下垂喷头，将消防管道融入精装吊顶。同时为小区配套建设独立消防泵房和高位水箱。",
    outcome: "项目如期完工，顺利通过消防验收，业主满意度调查评分99%，成为同类高端住宅消防工程的标杆项目。",
    result: "业主满意度99%",
    highlights: ["精装隐蔽化设计", "侧喷头应用", "全系统合规验收", "业主满意度99%"],
  },
  "5": {
    tag: "商业", title: "某五星级酒店消防系统升级改造",
    location: "广州", area: "5万㎡",
    background: "该五星级酒店运营15年，消防系统需按新版规范进行全面升级，同时要求改造期间酒店不停业，施工不影响住客体验，工期要求紧。",
    solution: "制定夜间施工方案，每晚22:00后施工，早晨6:00前完工，确保不打扰住客。采用无线消防探测器技术，减少穿墙开孔，降低对精装修的破坏。全程专职项目经理驻场协调。",
    outcome: "历时4个月，按期完成全部改造工作，消防验收一次通过，获评优良等级。酒店方对施工质量和服务态度给予高度评价。",
    result: "按期交付，消防验收优良",
    highlights: ["不停业夜间施工", "无线探测技术", "驻场项目管理", "验收优良"],
  },
  "6": {
    tag: "工业", title: "某化工园区气体灭火系统工程",
    location: "江苏", area: "2万㎡",
    background: "该化工园区中央控制室、配电室等重要场所存放精密仪器和控制系统，水系统灭火会造成二次损失，需采用气体灭火系统进行保护。",
    solution: "采用七氟丙烷气体灭火系统，为6个保护区域分别设计独立灭火分区，配置智能灭火控制器，实现与园区消防总控联动。灭火剂充装量按1.3倍设计安全系数计算，确保灭火可靠性。",
    outcome: "项目完工通过危化品场所消防专项验收，系统运行稳定。配套提供年度检测和灭火剂充装服务，确保系统长期有效。",
    result: "通过危化品场所专项验收",
    highlights: ["七氟丙烷气体系统", "6个独立保护区", "危化品专项验收", "长期维保服务"],
  },
};

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const c = cases[id];
  if (!c) return { title: "页面不存在" };
  const desc = c.background.slice(0, 100);
  return {
    title: `${c.title} - 工程案例`,
    description: desc,
    openGraph: { type: "website", locale: "zh_CN", siteName: "华盾消防", title: `${c.title} | 华盾消防`, description: desc },
  };
}

export default async function CaseDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const c = cases[id];
  if (!c) notFound();

  return (
    <div className="pt-20">
      <section className="bg-gradient-to-br from-[#1A1A2E] to-[#2d1515] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/cases" className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm mb-6 transition-colors">
            <ArrowLeft size={16} /> 返回案例列表
          </Link>
          <div className="flex items-center gap-3 mb-4">
            <span className="text-xs text-[#D42B2B] bg-white/10 px-2 py-1 rounded font-medium">{c.tag}</span>
            <span className="flex items-center gap-1 text-xs text-white/60"><MapPin size={12} />{c.location}</span>
            <span className="flex items-center gap-1 text-xs text-white/60"><Maximize2 size={12} />{c.area}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold leading-tight">{c.title}</h1>
          <div className="mt-4 flex flex-wrap gap-2">
            {c.highlights.map((h) => (
              <span key={h} className="text-xs bg-[#D42B2B]/30 border border-[#D42B2B]/50 text-white px-2 py-1 rounded">{h}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Image */}
          <div className="h-64 bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl flex items-center justify-center text-gray-400">
            工程实景图
          </div>

          {/* Result badge */}
          <div className="flex items-center gap-2 bg-green-50 border border-green-200 rounded-xl px-5 py-3">
            <CheckCircle size={20} className="text-green-600 shrink-0" />
            <span className="text-green-800 font-semibold">{c.result}</span>
          </div>

          {/* Sections */}
          {[
            { title: "项目背景", content: c.background },
            { title: "解决方案", content: c.solution },
            { title: "项目成果", content: c.outcome },
          ].map((s) => (
            <div key={s.title}>
              <h2 className="text-xl font-bold text-[#1A1A2E] mb-3 pb-2 border-b border-gray-100">{s.title}</h2>
              <p className="text-gray-600 leading-relaxed">{s.content}</p>
            </div>
          ))}

          <div className="flex justify-between items-center pt-4 border-t border-gray-100">
            <Link href="/cases" className="inline-flex items-center gap-2 text-[#D42B2B] hover:underline text-sm font-medium">
              <ArrowLeft size={16} /> 返回案例列表
            </Link>
            <Link href="/contact" className="bg-[#D42B2B] text-white px-6 py-2.5 rounded-xl text-sm font-bold hover:bg-[#A81E1E] transition-colors">
              咨询类似项目
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export function generateStaticParams() {
  return Object.keys(cases).map((id) => ({ id }));
}
