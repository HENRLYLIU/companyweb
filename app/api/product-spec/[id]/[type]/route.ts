import { NextResponse } from "next/server";

export const dynamic = "force-static";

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

export function generateStaticParams() {
  const ids = Array.from({ length: 9 }, (_, i) => String(i + 1));
  const types = ["spec", "manual"];
  return ids.flatMap((id) => types.map((type) => ({ id, type })));
}

export async function GET(_req: Request, { params }: { params: Promise<{ id: string; type: string }> }) {
  const { id, type } = await params;
  const product = products[id];
  if (!product) {
    return new NextResponse("产品不存在", { status: 404 });
  }

  const isManual = type === "manual";
  let lines: string[];
  let filename: string;

  if (isManual) {
    lines = [
      `华盾消防 - 安装说明书`,
      `${"=".repeat(40)}`,
      `产品名称：${product.name}`,
      `产品类别：${product.category}`,
      `规格型号：${product.spec}`,
      ``,
      `一、安装前准备`,
      `${"-".repeat(40)}`,
      `1. 检查产品包装是否完好，配件是否齐全。`,
      `2. 确认安装位置符合消防规范要求。`,
      `3. 准备好所需工具及辅助材料。`,
      ``,
      `二、安装步骤`,
      `${"-".repeat(40)}`,
      ...product.features.map((f, i) => `${i + 1}. ${f}`),
      ``,
      `三、技术参数参考`,
      `${"-".repeat(40)}`,
      ...product.params.map((p) => `${p.label.padEnd(12)}：${p.value}`),
      ``,
      `四、注意事项`,
      `${"-".repeat(40)}`,
      `• 安装须由持证专业人员操作。`,
      `• 安装完成后须进行功能测试，确认正常。`,
      `• 定期按规范进行维护保养。`,
      `• 如有疑问请联系华盾消防技术支持。`,
      ``,
      `版权所有 © 华盾消防工程有限公司`,
      `服务热线：400-888-9999`,
      `网址：www.huadunfire.com`,
    ];
    filename = encodeURIComponent(`${product.name}-安装说明书.txt`);
  } else {
    lines = [
      `华盾消防 - 产品规格书`,
      `${"=".repeat(40)}`,
      `产品名称：${product.name}`,
      `产品类别：${product.category}`,
      `规格型号：${product.spec}`,
      `产品描述：${product.desc}`,
      ``,
      `技术参数`,
      `${"-".repeat(40)}`,
      ...product.params.map((p) => `${p.label.padEnd(12)}：${p.value}`),
      ``,
      `产品特点`,
      `${"-".repeat(40)}`,
      ...product.features.map((f) => `• ${f}`),
      ``,
      `版权所有 © 华盾消防工程有限公司`,
      `服务热线：400-888-9999`,
      `网址：www.huadunfire.com`,
    ];
    filename = encodeURIComponent(`${product.name}-规格书.txt`);
  }

  const text = lines.join("\n");

  return new NextResponse(text, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Content-Disposition": `attachment; filename*=UTF-8''${filename}`,
    },
  });
}
