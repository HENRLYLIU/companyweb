"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, ChevronDown } from "lucide-react";

const navItems = [
  { label: "首页", href: "/" },
  {
    label: "服务中心",
    href: "/services",
    children: [
      { label: "消防工程设计与施工", href: "/services/engineering" },
      { label: "消防设备销售", href: "/services/equipment" },
      { label: "维保与检测", href: "/services/maintenance" },
      { label: "消防安全培训", href: "/services/training" },
      { label: "消防评估与咨询", href: "/services/consulting" },
    ],
  },
  { label: "产品中心", href: "/products" },
  { label: "工程案例", href: "/cases" },
  { label: "关于我们", href: "/about" },
  { label: "新闻资讯", href: "/news" },
  { label: "联系我们", href: "/contact" },
  { label: "紧急服务", href: "/emergency" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // On non-home pages, always show solid header; on home, transparent until scrolled
  const solid = !isHome || scrolled;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        solid ? "bg-white shadow-md" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-[#D42B2B]">
              <span className="text-white font-bold text-lg">华</span>
            </div>
            <div>
              <div className={`font-bold text-lg leading-tight ${solid ? "text-[#1A1A2E]" : "text-white"}`}>
                华盾消防
              </div>
              <div className={`text-xs leading-tight ${solid ? "text-gray-500" : "text-white/80"}`}>
                HUADUN FIRE PROTECTION
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) =>
              item.children ? (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                  onFocus={() => setDropdownOpen(true)}
                  onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setDropdownOpen(false); }}
                >
                  <Link
                    href={item.href}
                    className={`flex items-center gap-1 px-3 py-2 rounded text-sm font-medium transition-colors ${
                      solid
                        ? "text-gray-700 hover:text-[#D42B2B]"
                        : "text-white/90 hover:text-white"
                    }`}
                  >
                    {item.label}
                    <ChevronDown size={14} />
                  </Link>
                  {dropdownOpen && (
                    <div className="absolute top-full left-0 mt-1 w-52 bg-white rounded-lg shadow-lg py-1 border border-gray-100">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-red-50 hover:text-[#D42B2B] transition-colors"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`px-3 py-2 rounded text-sm font-medium transition-colors ${
                    solid
                      ? "text-gray-700 hover:text-[#D42B2B]"
                      : "text-white/90 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>

          {/* Phone */}
          <a
            href="tel:400-888-9999"
            className="hidden lg:flex items-center gap-2 bg-[#D42B2B] text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-[#A81E1E] transition-colors"
          >
            <Phone size={16} />
            400-888-9999
          </a>

          {/* Mobile menu button */}
          <button
            className={`lg:hidden p-2 rounded ${solid ? "text-gray-700" : "text-white"}`}
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 shadow-lg">
          <nav className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
            {navItems.map((item) =>
              item.children ? (
                <div key={item.label}>
                  <Link
                    href={item.href}
                    className="px-4 py-3 text-gray-700 hover:text-[#D42B2B] hover:bg-red-50 rounded-lg text-sm font-medium transition-colors block"
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.label}
                  </Link>
                  <div className="pl-4 flex flex-col gap-0.5">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="px-4 py-2 text-gray-500 hover:text-[#D42B2B] hover:bg-red-50 rounded-lg text-sm transition-colors block"
                        onClick={() => setMobileOpen(false)}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  className="px-4 py-3 text-gray-700 hover:text-[#D42B2B] hover:bg-red-50 rounded-lg text-sm font-medium transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
              )
            )}
            <a
              href="tel:400-888-9999"
              className="mt-2 flex items-center justify-center gap-2 bg-[#D42B2B] text-white px-4 py-3 rounded-lg text-sm font-bold"
            >
              <Phone size={16} />
              400-888-9999
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
