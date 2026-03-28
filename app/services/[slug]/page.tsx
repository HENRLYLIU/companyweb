import { notFound } from "next/navigation";
import Link from "next/link";
import { CheckCircle, ArrowLeft, Phone } from "lucide-react";
import type { Metadata } from "next";

const services: Record<string, {
  title: string;
  desc: string;
  longDesc: string;
  scenarios: string[];
  features: string[];
  process: { step: string; desc: string }[];
  faq: { q: string; a: string }[];
}> = {
  engineering: {
    title: "消防工程设计与施工",
    desc: "专业消防系统设计、施工与验收，20年工程经验",
    longDesc: "华盾消防具备消防设施工程专业承包一级资质，为工业厂房、商业综合体、办公楼宇、住宅小区等各类场所提供从方案设计到竣工验收的全流程消防工程服务。",
    scenarios: ["工业厂房及仓储物流", "商业综合体及购物中心", "办公楼宇及写字楼", "住宅小区及公寓", "医院及学校", "政府机关及公共建筑"],
    features: ["消防系统设计方案", "自动喷淋系统施工", "消火栓系统安装", "火灾自动报警系统", "气体灭火系统", "防排烟系统", "应急疏散照明", "竣工验收配合"],
    process: [
      { step: "现场勘察", desc: "专业工程师免费上门勘察，了解场所结构和消防需求" },
      { step: "方案设计", desc: "依据国家规范出具消防系统设计方案及预算报价" },
      { step: "审图报批", desc: "配合业主完成消防设计图纸审核及施工许可申请" },
      { step: "施工安装", desc: "持证工程师现场施工，严格按设计图纸和规范执行" },
      { step: "调试验收", desc: "系统联调测试，配合消防部门验收，确保一次通过" },
    ],
    faq: [
      { q: "消防工程施工需要多长时间？", a: "根据工程规模不同，一般小型项目1-2周，大型综合项目1-3个月，具体工期以合同约定为准。" },
      { q: "消防验收不通过怎么办？", a: "我司承诺整改免费，直至验收通过。20年来验收一次通过率超过98%。" },
      { q: "施工期间对正常经营有影响吗？", a: "我们会根据业主实际情况制定施工计划，尽量安排在非营业时间施工，将影响降至最低。" },
    ],
  },
  equipment: {
    title: "消防设备销售",
    desc: "全品类消防设备，原厂正品，价格透明",
    longDesc: "华盾消防代理国内外知名品牌消防产品，提供灭火器、喷淋设备、火灾报警、应急照明等全品类消防设备。所有产品均有3C认证，质量保障，支持企业批量采购。",
    scenarios: ["企业单位消防设备更新", "新建项目消防配套采购", "物业公司批量补充采购", "个人住宅消防配置", "施工单位甲供材采购", "政府及机关单位采购"],
    features: ["各类灭火器及灭火装置", "自动喷淋系统配件", "烟感/温感/手报探测器", "消防应急照明及疏散指示", "消防水带水枪及接口", "灭火毯与消防沙桶", "消防箱柜及标识", "智能消防物联设备"],
    process: [
      { step: "需求确认", desc: "了解采购场所类型、数量及规格要求" },
      { step: "选型推荐", desc: "专业顾问根据需求推荐合适产品型号" },
      { step: "报价确认", desc: "出具正式报价单，明确品牌、规格、数量、价格" },
      { step: "签约发货", desc: "签订采购合同后，按时发货或安排配送上门" },
      { step: "售后服务", desc: "提供安装指导、质保服务及年检服务" },
    ],
    faq: [
      { q: "消防设备有质保吗？", a: "所有产品均提供厂家质保，灭火器质保1年，电气设备质保2年，部分产品质保更长。" },
      { q: "可以批量采购吗？", a: "支持批量采购，数量越多价格越优惠，欢迎致电洽谈团购价格。" },
    ],
  },
  maintenance: {
    title: "消防设施维保与检测",
    desc: "定期维保、年度检测、合规报告，全方位保障",
    longDesc: "根据《消防法》及相关法规，消防设施须定期维护保养和检测。华盾消防提供月度巡检、季度测试、年度综合检测全套服务，帮助企业满足监管要求，确保消防设备始终处于有效状态。",
    scenarios: ["商业综合体及大型商场", "办公楼宇及写字楼", "工业厂房及生产场所", "医疗机构及养老设施", "学校及公共教育场所", "政府及企事业单位"],
    features: ["月度消防设施巡检", "季度系统功能测试", "年度综合检测报告", "消防档案建立与管理", "整改方案与实施", "消防主机维修", "应急响应服务", "电子档案管理"],
    process: [
      { step: "签订合同", desc: "明确维保周期、内容及收费标准" },
      { step: "建立档案", desc: "对现有消防设施进行全面普查，建立设备档案" },
      { step: "定期巡检", desc: "按约定周期派专业人员上门检查维护" },
      { step: "出具报告", desc: "每次维保后出具书面维保记录，年度出具检测报告" },
      { step: "整改跟进", desc: "发现问题及时整改，并跟踪验证整改效果" },
    ],
    faq: [
      { q: "多久需要做一次维保？", a: "消防设施每月需巡检一次，每季度需功能测试，每年需出具年度检测报告。" },
      { q: "年度检测报告有什么用？", a: "年度检测报告是消防监督检查的必查资料，也是消防安全评估的重要依据。" },
    ],
  },
  training: {
    title: "消防安全培训",
    desc: "专业培训、实操演练、应急预案，全员安全意识提升",
    longDesc: "华盾消防提供系统化的消防安全培训服务，包括消防安全知识讲座、灭火器实操训练、疏散逃生演练，以及消防安全管理人员专项培训，帮助企业全面提升员工消防安全意识和自救能力。",
    scenarios: ["企业员工消防安全教育", "消防安全管理人员培训", "大型商场及公众聚集场所", "学校及教育机构", "机关单位消防演练", "新员工入职消防培训"],
    features: ["消防安全知识培训", "灭火器使用实操", "疏散逃生演练组织", "应急预案编制", "消防安全管理培训", "消防设施操作培训", "特殊场所专项培训", "培训证书颁发"],
    process: [
      { step: "需求分析", desc: "了解企业规模、场所类型及培训目标" },
      { step: "方案制定", desc: "定制培训内容和演练方案" },
      { step: "理论培训", desc: "专业讲师讲解消防法规、逃生知识和设备使用" },
      { step: "实操演练", desc: "实地操作灭火器、组织疏散逃生演练" },
      { step: "考核颁证", desc: "培训考核，颁发培训证书，出具演练记录" },
    ],
    faq: [
      { q: "培训需要多长时间？", a: "基础培训半天，含理论+实操。消防安全管理人员专项培训需1-2天。" },
      { q: "培训有证书吗？", a: "培训结束后颁发华盾消防培训证书，消防安全管理人员可参加政府组织的持证考试。" },
    ],
  },
  consulting: {
    title: "消防评估与咨询",
    desc: "专业消防安全评估、隐患排查、合规咨询，助力企业消防合规",
    longDesc: "华盾消防提供专业的消防安全评估与咨询服务，包括消防安全现状评估、火灾隐患排查整改、消防安全管理体系建立、消防行政许可协助等，帮助企业全面提升消防安全管理水平，满足监管合规要求。",
    scenarios: ["新建项目消防合规审查", "企业消防监督检查前准备", "存在整改问题的场所", "高风险场所安全评估", "保险合规消防评估", "跨国企业本地合规要求"],
    features: ["消防安全现状评估", "火灾风险评估报告", "消防隐患排查整改", "消防安全管理体系", "消防行政许可协助", "消防安全标准解读", "新建项目消防咨询", "消防专项检查陪同"],
    process: [
      { step: "现场勘察", desc: "专家团队深入现场，全面了解场所消防安全现状" },
      { step: "风险评估", desc: "依据国家规范对消防安全风险进行系统性评估" },
      { step: "出具报告", desc: "出具专业消防安全评估报告，明确隐患等级和整改建议" },
      { step: "整改指导", desc: "协助制定整改方案，提供整改过程技术指导" },
      { step: "复评验证", desc: "整改完成后进行复评，确认隐患有效消除" },
    ],
    faq: [
      { q: "哪些情况需要做消防安全评估？", a: "新建、改建、扩建项目开业前；消防监督检查前；企业自查发现隐患；保险公司要求等情况，均建议进行专业消防安全评估。" },
      { q: "评估报告有法律效力吗？", a: "华盾消防出具的评估报告由持证注册消防工程师签字盖章，具有法律效力，可作为整改依据和监督检查参考材料。" },
    ],
  },
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const svc = services[slug];
  if (!svc) return { title: "页面不存在" };
  return {
    title: svc.title,
    description: svc.desc,
    openGraph: { type: "website", locale: "zh_CN", siteName: "华盾消防", title: `${svc.title} | 华盾消防`, description: svc.desc },
  };
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const svc = services[slug];
  if (!svc) notFound();

  return (
    <div className="pt-20">
      <section className="bg-gradient-to-br from-[#1A1A2E] to-[#2d1515] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/services" className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm mb-6 transition-colors">
            <ArrowLeft size={16} /> 返回服务中心
          </Link>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">{svc.title}</h1>
          <p className="text-white/70 text-lg max-w-2xl">{svc.longDesc}</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-12">
            {/* Applicable scenarios */}
            <div>
              <h2 className="text-2xl font-bold text-[#1A1A2E] mb-6">适用场景</h2>
              <div className="flex flex-wrap gap-2">
                {svc.scenarios.map((s) => (
                  <span key={s} className="bg-red-50 text-[#D42B2B] border border-red-100 rounded-full px-4 py-1.5 text-sm font-medium">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            {/* Features */}
            <div>
              <h2 className="text-2xl font-bold text-[#1A1A2E] mb-6">服务内容</h2>
              <div className="grid grid-cols-2 gap-3">
                {svc.features.map((f) => (
                  <div key={f} className="flex items-center gap-2 text-gray-700">
                    <CheckCircle size={18} className="text-[#D42B2B] shrink-0" />
                    <span className="text-sm">{f}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Process */}
            <div>
              <h2 className="text-2xl font-bold text-[#1A1A2E] mb-6">服务流程</h2>
              <div className="space-y-4">
                {svc.process.map((p, i) => (
                  <div key={p.step} className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-[#D42B2B] text-white flex items-center justify-center text-sm font-bold shrink-0">
                      {i + 1}
                    </div>
                    <div className="pt-1">
                      <div className="font-semibold text-[#1A1A2E]">{p.step}</div>
                      <div className="text-sm text-gray-600 mt-1">{p.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* FAQ */}
            <div>
              <h2 className="text-2xl font-bold text-[#1A1A2E] mb-6">常见问题</h2>
              <div className="space-y-4">
                {svc.faq.map((f) => (
                  <div key={f.q} className="border border-gray-100 rounded-xl p-5">
                    <div className="font-semibold text-[#1A1A2E] mb-2">Q: {f.q}</div>
                    <div className="text-sm text-gray-600 leading-relaxed">A: {f.a}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar CTA */}
          <div className="space-y-4">
            <div className="bg-[#D42B2B] text-white rounded-2xl p-6">
              <h3 className="text-lg font-bold mb-2">免费咨询</h3>
              <p className="text-white/80 text-sm mb-4">专业工程师为您解答，提供免费评估方案</p>
              <a href="tel:400-888-9999" className="flex items-center gap-2 bg-white text-[#D42B2B] font-bold px-4 py-3 rounded-xl hover:bg-gray-100 transition-colors">
                <Phone size={18} /> 400-888-9999
              </a>
            </div>
            <Link href="/contact" className="block text-center border-2 border-[#D42B2B] text-[#D42B2B] font-bold px-4 py-3 rounded-xl hover:bg-red-50 transition-colors">
              在线留言
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export function generateStaticParams() {
  return ["engineering", "equipment", "maintenance", "training", "consulting"].map((slug) => ({ slug }));
}
