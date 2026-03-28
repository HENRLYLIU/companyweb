import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#1A1A2E] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-[#D42B2B]">
                <span className="text-white font-bold text-lg">华</span>
              </div>
              <div>
                <div className="font-bold text-lg leading-tight">华盾消防</div>
                <div className="text-xs text-white/60">HUADUN FIRE PROTECTION</div>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              专注消防安全领域20年，为企业和机构提供专业的消防工程、设备与服务，守护生命财产安全。
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold mb-4 text-white">服务项目</h3>
            <ul className="space-y-2 text-sm text-white/60">
              {["消防工程设计与施工", "消防设备销售", "维保与检测", "消防安全培训", "消防评估咨询"].map((s) => (
                <li key={s}>
                  <Link href="/services" className="hover:text-[#D42B2B] transition-colors">
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-semibold mb-4 text-white">快速导航</h3>
            <ul className="space-y-2 text-sm text-white/60">
              {[
                { label: "关于我们", href: "/about" },
                { label: "产品中心", href: "/products" },
                { label: "工程案例", href: "/cases" },
                { label: "新闻资讯", href: "/news" },
                { label: "联系我们", href: "/contact" },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-[#D42B2B] transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4 text-white">联系方式</h3>
            <ul className="space-y-3 text-sm text-white/60">
              <li className="flex items-start gap-2">
                <Phone size={16} className="mt-0.5 text-[#D42B2B] shrink-0" />
                <div>
                  <div className="text-white font-medium">400-888-9999</div>
                  <div>24小时紧急热线</div>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <Mail size={16} className="mt-0.5 text-[#D42B2B] shrink-0" />
                <span>service@huadunfire.com</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-0.5 text-[#D42B2B] shrink-0" />
                <span>北京市朝阳区建国路88号消防大厦</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-white/40">
          <p>© 2024 华盾消防工程有限公司 版权所有</p>
          <p>京ICP备12345678号 | 消防设计资质：甲级</p>
        </div>
      </div>
    </footer>
  );
}
