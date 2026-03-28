import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Calendar, Tag } from "lucide-react";
import type { Metadata } from "next";
import SimpleMarkdown from "@/components/shared/SimpleMarkdown";

const articles: Record<string, {
  tag: string; date: string; title: string; desc: string; content: string;
}> = {
  "1": {
    tag: "公司动态", date: "2024-11-20",
    title: "华盾消防荣获2024年度北京市优秀消防服务企业称号",
    desc: "近日，北京市消防救援局公布2024年度优秀消防服务企业名单，华盾消防荣登榜单。",
    content: `近日，北京市消防救援局正式公布2024年度北京市优秀消防服务企业评定结果，华盾消防工程有限公司凭借卓越的服务品质、专业的技术实力和优异的客户口碑，成功入选年度优秀企业名单。

本次评定历时三个月，北京市消防救援局组织专家对全市消防服务企业的工程质量、客户满意度、合规经营、应急响应能力等多个维度进行了全面评估。华盾消防在工程验收一次通过率、客户满意度等关键指标上均位居前列。

华盾消防总经理表示，这份荣誉是对全体员工20年来坚守消防安全初心的肯定，也是对我们继续提升服务标准的激励。未来，华盾消防将持续加大技术研发投入，提升智慧消防服务能力，为更多客户提供高品质的消防安全保障。`,
  },
  "2": {
    tag: "政策法规", date: "2024-10-15",
    title: "《消防设施维护保养检测服务规范》新标准解读",
    desc: "GB/T 26875-2024新版标准已于2024年10月正式实施，本文对核心变化进行详细解读。",
    content: `国家标准GB/T 26875-2024《消防设施维护保养检测服务规范》已于2024年10月1日正式实施，新标准对维保频次、检测内容、报告格式等多方面进行了修订和完善。

**主要变化一：维保频次要求提高**
新标准将自动喷水灭火系统的月度检查项目由原来的12项增加至18项，新增了末端试水装置、报警阀压力等检查内容。

**主要变化二：检测报告格式统一**
新标准规定了年度检测报告的统一格式，要求包含设备清单、检测方法、检测结论及整改建议四个核心章节。

**主要变化三：电子档案管理要求**
鼓励维保单位建立电子化档案管理系统，实现检测记录、整改跟踪的数字化管理。

华盾消防已完成对应的内部流程更新，所有维保合同将按新标准执行，为客户提供更规范、更完善的维保检测服务。`,
  },
  "3": {
    tag: "行业新闻", date: "2024-09-28",
    title: "2024年全国消防工作会议重点内容摘要",
    desc: "本次会议着重强调提升消防安全治理水平，推进消防设施智能化改造。",
    content: `2024年全国消防工作会议于近日在北京召开，会议总结了2023年消防工作成效，部署了2024年重点工作任务。

**一、强化消防安全主体责任落实**
会议强调，要进一步压实企业和单位消防安全主体责任，督促落实定期检查、维保、培训等法定义务，对违规行为加大处罚力度。

**二、推进消防设施智能化升级**
会议指出，要积极推动传统消防系统向智慧消防升级，鼓励应用物联网、大数据等技术手段，实现消防设施远程监控和预警。

**三、提升消防队伍专业能力**
要求加强消防行业从业人员培训认证，提高消防工程师专业技术水平，建立健全消防服务行业诚信体系。

**四、重点整治高风险场所**
将对商业综合体、老旧建筑、人员密集场所开展专项消防安全整治行动，消除火灾隐患。`,
  },
  "4": {
    tag: "消防知识", date: "2024-09-10",
    title: "办公室火灾逃生指南：这10件事你必须知道",
    desc: "发生火灾时，正确的逃生方式能在关键时刻救你一命。",
    content: `火灾发生时，很多人因为不了解正确的逃生方法而错过最佳逃生时机。以下10个关键要点，请务必牢记：

**1. 发现火情立即报警**
第一时间拨打119，同时触发手动报警按钮。不要因为觉得火不大而延误报警。

**2. 保持镇定，不要惊慌**
恐慌会导致判断失误。深呼吸，冷静判断火势方向和逃生路线。

**3. 优先走楼梯，禁止乘电梯**
火灾时电梯可能断电或烟气进入，必须走楼梯疏散通道。

**4. 用湿毛巾捂住口鼻**
烟气是火灾最大的杀手。用湿毛巾捂口鼻，弯腰低姿前行，减少有毒气体吸入。

**5. 摸门测温再开门**
开门前先用手背感受门的温度。如果门很热，说明外面火势很大，不能开门。

**6. 关闭身后的门**
逃离时随手关门可以延缓烟火蔓延速度，为他人争取更多逃生时间。

**7. 不要返回取物**
生命比任何财物都重要，逃生后不要返回火场取东西。

**8. 到达安全地点后报数清点**
疏散至集合点后立即清点人数，发现有人未撤离立即告知消防人员。

**9. 被困时发出信号求救**
如无法逃生，关闭房门，用衣物堵住门缝，在窗口挥动鲜艳物品发出求救信号。

**10. 平时熟悉逃生路线**
最好的逃生是事前准备。平时务必了解工作场所的安全出口位置和疏散路线。`,
  },
  "5": {
    tag: "公司动态", date: "2024-08-05",
    title: "华盾消防成功完成某大型数据中心气体灭火系统项目",
    desc: "历时3个月，华盾消防团队高质量完成了面积1.5万㎡的数据中心气体灭火系统安装。",
    content: `近日，华盾消防工程团队圆满完成了某大型互联网公司数据中心气体灭火系统安装与调试项目，顺利通过业主方及消防部门的联合验收。

该数据中心建筑面积约1.5万平方米，包含核心机房、UPS电池室、配电室等多个重点保护区域。项目采用七氟丙烷气体灭火系统，共设置32套组合分配系统，保护面积超过8000平方米。

**项目难点**
数据中心对施工环境洁净度要求极高，且不允许中断服务。项目团队制定了严格的施工方案，采用分区施工、夜间作业的方式，在保证数据中心正常运营的同时完成了全部施工任务。

**项目成果**
项目历时3个月，共完成气体灭火控制器安装32台，灭火剂储瓶安装256只，管道敷设超过5000米，系统联调一次成功，验收优良。

该项目的成功实施再次证明了华盾消防在高精度工程领域的专业能力，也为我们在数据中心消防领域积累了宝贵的工程经验。`,
  },
  "6": {
    tag: "消防知识", date: "2024-07-22",
    title: "灭火器的正确使用方法与保养要点",
    desc: "灭火器是最常见的初期火灾扑救工具，本文手把手教你正确操作。",
    content: `灭火器是办公室、家庭和各类场所最常备的消防器材，但很多人并不清楚如何正确使用。掌握正确方法，关键时刻能救命。

**干粉灭火器使用步骤（记住"拉、瞄、压、扫"四字口诀）**

**拉**：拔掉安全销（保险栓）
灭火器底部有一根保险销，使用前必须拔出，否则无法启动。

**瞄**：对准火焰根部
站在距火源2-3米处，将喷嘴对准火焰的根部（不是火焰顶部），这样才能有效灭火。

**压**：压下手柄
用力压下握把上方的手柄，干粉即开始喷出。

**扫**：左右扫射
喷射时左右扫动，从近到远，覆盖整个燃烧面，确保彻底扑灭。

**注意事项**
- 站在上风口操作，避免烟气迎面
- 灭火后注意防止复燃，持续观察
- 用完的灭火器必须重新充装，不能留在原处以免误认为有效

**灭火器日常保养**
- 每月检查压力表，指针应在绿色区域
- 每年检查一次充装量和密封性
- 超过使用年限（一般5年）必须强制报废
- 使用后无论用量多少，均需重新充装`,
  },
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = articles[slug];
  if (!article) return { title: "页面不存在" };
  return {
    title: article.title,
    description: article.desc,
    openGraph: { type: "article", locale: "zh_CN", siteName: "华盾消防", title: `${article.title} | 华盾消防`, description: article.desc },
  };
}

export default async function NewsDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = articles[slug];
  if (!article) notFound();

  return (
    <div className="pt-20">
      <section className="bg-gradient-to-br from-[#1A1A2E] to-[#2d1515] text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/news" className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm mb-6 transition-colors">
            <ArrowLeft size={16} /> 返回新闻列表
          </Link>
          <div className="flex items-center gap-3 mb-4">
            <span className="flex items-center gap-1 text-xs text-[#F5A623] bg-white/10 px-2 py-1 rounded">
              <Tag size={12} /> {article.tag}
            </span>
            <span className="flex items-center gap-1 text-xs text-white/60">
              <Calendar size={12} /> {article.date}
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold leading-tight">{article.title}</h1>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-56 bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl flex items-center justify-center text-gray-400 mb-10">
            文章配图
          </div>
          <div className="prose prose-gray max-w-none">
            <SimpleMarkdown content={article.content} />
          </div>

          <div className="mt-12 pt-8 border-t border-gray-100 flex justify-between items-center">
            <Link href="/news" className="inline-flex items-center gap-2 text-[#D42B2B] hover:underline text-sm font-medium">
              <ArrowLeft size={16} /> 返回新闻列表
            </Link>
            <Link href="/contact" className="bg-[#D42B2B] text-white px-6 py-2.5 rounded-xl text-sm font-bold hover:bg-[#A81E1E] transition-colors">
              联系我们
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export function generateStaticParams() {
  return Object.keys(articles).map((slug) => ({ slug }));
}
