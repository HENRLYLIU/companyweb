import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import ProductInquiryForm from "@/components/shared/ProductInquiryForm";
import ImageGallery from "@/components/shared/ImageGallery";

const products: Record<string, {
  name: string; category: string; spec: string; desc: string;
  params: { label: string; value: string }[];
  features: string[];
}> = {
  "1": { name: "干粉灭火器 MFZ/ABC4", category: "灭火器", spec: "4kg", desc: "适用于扑救A、B、C类火灾及电气火灾，操作简便，性能稳定。",
    params: [{ label: "型号", value: "MFZ/ABC4" }, { label: "充装量", value: "4kg" }, { label: "灭火级别", value: "2A 34B" }, { label: "工作压力", value: "1.2MPa" }, { label: "喷射时间", value: "≥12s" }, { label: "有效喷射距离", value: "≥4m" }, { label: "使用温度", value: "-20℃~55℃" }, { label: "认证", value: "3C认证" }],
    features: ["适用A/B/C类及电气火灾", "操作简单，提压即喷", "碳钢瓶体，耐腐蚀", "符合GB4351.1标准"],
  },
  "2": { name: "悬挂式超细干粉灭火装置", category: "灭火器", spec: "1-6kg", desc: "自动感应启动，适用于配电柜、机房等无人值守场所。",
    params: [{ label: "规格", value: "1kg/2kg/4kg/6kg" }, { label: "启动方式", value: "温控自动/手动" }, { label: "动作温度", value: "68℃/93℃" }, { label: "保护面积", value: "4-15㎡" }, { label: "适用场所", value: "配电柜/机房/档案室" }, { label: "认证", value: "3C认证" }],
    features: ["无需人工操作，自动灭火", "不导电，适合电气场所", "安装简便，维护简单", "符合GB17835标准"],
  },
  "3": { name: "下垂型洒水喷头 ZSTX-15", category: "喷淋系统", spec: "DN15 68°C", desc: "标准响应喷头，适用于普通保护场所自动喷水灭火系统。",
    params: [{ label: "型号", value: "ZSTX-15" }, { label: "公称直径", value: "DN15" }, { label: "动作温度", value: "68℃（橙色）" }, { label: "响应类型", value: "标准响应" }, { label: "流量系数", value: "K=80" }, { label: "最低工作压力", value: "0.1MPa" }, { label: "认证", value: "3C认证" }],
    features: ["标准响应，可靠动作", "适用于普通危险等级场所", "符合GB5135.1标准", "多种安装方式"],
  },
  "4": { name: "智能感烟探测器", category: "报警系统", spec: "DC24V", desc: "光电感烟原理，灵敏度高，误报率低，支持总线联网。",
    params: [{ label: "工作电压", value: "DC24V" }, { label: "探测原理", value: "光电散射" }, { label: "保护面积", value: "60㎡（空旷）" }, { label: "安装高度", value: "≤12m" }, { label: "通信方式", value: "二总线" }, { label: "防护等级", value: "IP42" }, { label: "认证", value: "3C认证" }],
    features: ["光电感烟，响应速度快", "低误报率，智能补偿", "支持总线联网", "符合GB4715标准"],
  },
  "5": { name: "消防应急照明灯", category: "应急照明", spec: "3W/1.5h", desc: "LED光源，停电后自动切换应急模式，持续照明1.5小时。",
    params: [{ label: "功率", value: "3W" }, { label: "光源", value: "LED" }, { label: "应急时间", value: "≥1.5h" }, { label: "工作电压", value: "AC220V/DC3.6V" }, { label: "充电时间", value: "≤24h" }, { label: "防护等级", value: "IP42" }, { label: "认证", value: "3C认证" }],
    features: ["自动切换应急模式", "LED长寿命光源", "内置锂电池", "符合GB17945标准"],
  },
  "6": { name: "消防水带 DN65", category: "消防水带", spec: "25m 1.6MPa", desc: "有衬里消防水带，耐压性能好，重量轻，铺设方便。",
    params: [{ label: "口径", value: "DN65" }, { label: "长度", value: "25m" }, { label: "工作压力", value: "1.6MPa" }, { label: "爆破压力", value: "≥4.0MPa" }, { label: "材质", value: "有衬里合成纤维" }, { label: "认证", value: "3C认证" }],
    features: ["耐高压，不易老化", "内衬光滑，水流阻力小", "重量轻，铺设方便", "符合GB6246标准"],
  },
  "7": { name: "手动报警按钮 J-SAP-M-T", category: "报警系统", spec: "DC24V", desc: "带电话插孔，可向消防控制室发出报警信号并通话联络。",
    params: [{ label: "工作电压", value: "DC24V" }, { label: "通信方式", value: "二总线" }, { label: "电话插孔", value: "有（RJ45）" }, { label: "防护等级", value: "IP30" }, { label: "安装方式", value: "明装/暗装" }, { label: "认证", value: "3C认证" }],
    features: ["手动触发，快速报警", "内置电话插孔", "可复位，无需更换零件", "符合GB19880标准"],
  },
  "8": { name: "消火栓箱 SG24D65Z", category: "消防水带", spec: "800×650×240mm", desc: "铝合金箱体，含水带、水枪及接口，符合GB标准。",
    params: [{ label: "箱体尺寸", value: "800×650×240mm" }, { label: "材质", value: "铝合金" }, { label: "配置", value: "水带+水枪+接口" }, { label: "安装方式", value: "嵌墙/明装" }, { label: "认证", value: "3C认证" }],
    features: ["铝合金箱体，美观耐用", "配置齐全，即装即用", "钢化玻璃门，清晰可见", "符合GB4351标准"],
  },
  "9": { name: "防火卷帘控制器", category: "其他", spec: "AC220V", desc: "控制防火卷帘门的升降，与火灾报警系统联动，符合GB14102标准。",
    params: [{ label: "工作电压", value: "AC220V" }, { label: "联动方式", value: "二总线联动" }, { label: "控制功能", value: "上升/下降/停止" }, { label: "防护等级", value: "IP30" }, { label: "认证", value: "3C认证" }],
    features: ["与消防系统自动联动", "手动/自动双重控制", "过载保护功能", "符合GB14102标准"],
  },
};

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const p = products[id];
  if (!p) return { title: "页面不存在" };
  return {
    title: `${p.name} - 消防产品`,
    description: p.desc,
    openGraph: { type: "website", locale: "zh_CN", siteName: "华盾消防", title: `${p.name} - 消防产品 | 华盾消防`, description: p.desc },
  };
}

export default async function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = products[id];
  if (!product) notFound();

  return (
    <div className="pt-20">
      <section className="bg-gradient-to-br from-[#1A1A2E] to-[#2d1515] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/products" className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm mb-6 transition-colors">
            <ArrowLeft size={16} /> 返回产品中心
          </Link>
          <span className="text-xs bg-[#D42B2B] text-white px-2 py-1 rounded mb-3 inline-block">{product.category}</span>
          <h1 className="text-3xl sm:text-4xl font-bold mt-2 mb-2">{product.name}</h1>
          <p className="text-white/70">规格：{product.spec}</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-10">
            {/* Product image gallery */}
            <ImageGallery name={product.name} spec={product.spec} />

            {/* Description */}
            <div>
              <h2 className="text-xl font-bold text-[#1A1A2E] mb-3">产品描述</h2>
              <p className="text-gray-600 leading-relaxed">{product.desc}</p>
            </div>

            {/* Features */}
            <div>
              <h2 className="text-xl font-bold text-[#1A1A2E] mb-3">产品特点</h2>
              <ul className="space-y-2">
                {product.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-gray-700 text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D42B2B] shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            {/* Params table */}
            <div>
              <h2 className="text-xl font-bold text-[#1A1A2E] mb-3">技术参数</h2>
              <table className="w-full border-collapse text-sm">
                <tbody>
                  {product.params.map((p, i) => (
                    <tr key={p.label} className={i % 2 === 0 ? "bg-gray-50" : "bg-white"}>
                      <td className="border border-gray-200 px-4 py-2.5 font-medium text-gray-700 w-1/3">{p.label}</td>
                      <td className="border border-gray-200 px-4 py-2.5 text-gray-600">{p.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Downloads */}
            <div>
              <h2 className="text-xl font-bold text-[#1A1A2E] mb-3">资料下载</h2>
              <div className="space-y-2">
                {[
                  { name: `${product.name} 产品规格书`, type: "TXT", href: `/api/product-spec/${id}/spec` },
                  { name: `${product.name} 安装说明书`, type: "TXT", href: `/api/product-spec/${id}/manual` },
                  { name: `${product.name} 3C认证证书`, type: "申请", href: "#inquiry" },
                ].map((doc) => (
                  <a
                    key={doc.name}
                    href={doc.href}
                    download={doc.type !== "申请" ? true : undefined}
                    className="flex items-center justify-between border border-gray-100 rounded-xl px-4 py-3 bg-gray-50 hover:bg-red-50 hover:border-red-100 transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xs bg-[#D42B2B] text-white px-2 py-0.5 rounded font-bold">{doc.type}</span>
                      <span className="text-sm text-gray-700 group-hover:text-[#D42B2B] transition-colors">{doc.name}</span>
                    </div>
                    <span className="text-xs text-[#D42B2B] font-medium">{doc.type === "申请" ? "申请获取" : "下载"}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Application cases */}
            <div>
              <h2 className="text-xl font-bold text-[#1A1A2E] mb-3">应用案例</h2>
              <div className="space-y-3">
                {[
                  { scene: "大型商业综合体", desc: `${product.name}广泛应用于商场、写字楼等人员密集场所，满足消防规范要求，保障公众安全。` },
                  { scene: "工业厂房", desc: `工业园区及生产厂房采用${product.name}，有效保护设备与人员，降低火灾风险。` },
                  { scene: "政府及公共机构", desc: `政府办公楼、学校、医院等公共场所配备${product.name}，符合国家强制认证要求。` },
                ].map((c) => (
                  <div key={c.scene} className="flex gap-3 p-4 bg-gray-50 rounded-xl border border-gray-100">
                    <span className="shrink-0 mt-0.5 w-2 h-2 rounded-full bg-[#D42B2B]" />
                    <div>
                      <div className="font-semibold text-[#1A1A2E] text-sm mb-1">{c.scene}</div>
                      <div className="text-sm text-gray-600 leading-relaxed">{c.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Related products */}
            <div>
              <h2 className="text-xl font-bold text-[#1A1A2E] mb-3">相关产品</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {Object.entries(products)
                  .filter(([pid, p]) => pid !== id && p.category === product.category)
                  .slice(0, 3)
                  .map(([pid, p]) => (
                    <Link key={pid} href={`/products/${pid}`} className="border border-gray-100 rounded-xl p-4 hover:shadow-md transition-shadow group">
                      <div className="h-24 bg-gray-100 rounded-lg mb-3 flex items-center justify-center text-gray-400 text-xs">产品图片</div>
                      <div className="text-sm font-medium text-[#1A1A2E] group-hover:text-[#D42B2B] transition-colors leading-snug">{p.name}</div>
                      <div className="text-xs text-gray-400 mt-1">{p.spec}</div>
                    </Link>
                  ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div>
            <ProductInquiryForm productName={product.name} />
          </div>
        </div>
      </section>
    </div>
  );
}

export function generateStaticParams() {
  return Object.keys(products).map((id) => ({ id }));
}
