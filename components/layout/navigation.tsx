"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  BarChart3,
  TrendingUp,
  Building2,
  Globe,
  Newspaper,
  FileText,
  Download,
  Phone,
  Menu,
  X,
  ChevronDown,
  Search,
  Settings,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "Home", exact: true },
  { href: "/market-insight", label: "Market Insight" },
  {
    label: "Markets",
    children: [
      { href: "/financial-markets", label: "Financial Markets" },
      { href: "/fx", label: "Foreign Exchange" },
      { href: "/bonds", label: "Bonds" },
    ],
  },
  { href: "/economic-data", label: "Economic Data" },
  {
    label: "Treasury",
    children: [
      { href: "/treasury", label: "Dashboard" },
      { href: "/liquidity", label: "Liquidity" },
    ],
  },
  { href: "/research", label: "Research" },
  { href: "/news", label: "News" },
  { href: "/download", label: "Download" },
  { href: "/contact", label: "Contact" },
];

export function Navigation() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (href: string, exact?: boolean) =>
    exact ? pathname === href : pathname.startsWith(href);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-navy-950/95 backdrop-blur-xl border-b border-white/5 shadow-navy"
          : "bg-transparent"
      )}
    >
      <div className="max-w-[1440px] mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10 rounded-lg bg-gradient-gold flex items-center justify-center shadow-gold group-hover:shadow-gold-lg transition-shadow duration-300">
              <Building2 className="w-5 h-5 text-navy-950" />
            </div>
            <div className="hidden sm:block">
              <div className="text-sm font-bold tracking-tight text-white leading-tight">
                BANK SUMUT
              </div>
              <div className="text-[10px] font-medium text-gold-500 uppercase tracking-[0.2em] leading-tight">
                Treasury
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) =>
              "children" in item ? (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setActiveDropdown(item.label)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <button
                    className={cn(
                      "nav-link flex items-center gap-1 px-3 py-2 rounded-lg",
                      item.children?.some((c) => isActive(c.href)) && "text-white"
                    )}
                  >
                    {item.label}
                    <ChevronDown className="w-3 h-3 opacity-50" />
                  </button>
                  <AnimatePresence>
                    {activeDropdown === item.label && (
                      <motion.div
                        initial={{ opacity: 0, y: -8, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -8, scale: 0.96 }}
                        transition={{ duration: 0.15 }}
                        className="absolute top-full left-0 mt-2 w-56 glass-heavy rounded-xl p-2 shadow-glass-lg"
                      >
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className={cn(
                              "flex items-center px-4 py-2.5 rounded-lg text-sm transition-colors",
                              isActive(child.href)
                                ? "bg-gold-500/10 text-gold-500"
                                : "text-white/60 hover:text-white hover:bg-white/5"
                            )}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "nav-link px-3 py-2 rounded-lg",
                    isActive(item.href, item.exact) && "nav-link-active"
                  )}
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <button className="hidden lg:flex items-center gap-2 px-3 py-2 rounded-lg text-white/40 hover:text-white/70 transition-colors">
              <Search className="w-4 h-4" />
            </button>
            <Link
              href="/admin"
              className="hidden lg:flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-white/50 hover:text-white/70 transition-colors"
            >
              <Settings className="w-4 h-4" />
            </Link>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-lg text-white/60 hover:text-white hover:bg-white/5 transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-white/5 bg-navy-950/98 backdrop-blur-xl overflow-hidden"
          >
            <div className="px-6 py-4 space-y-1">
              {navItems.map((item) =>
                "children" in item ? (
                  <div key={item.label} className="py-1">
                    <div className="text-xs font-semibold text-white/30 uppercase tracking-wider px-2 mb-1">
                      {item.label}
                    </div>
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          "block px-4 py-2.5 rounded-lg text-sm transition-colors",
                          isActive(child.href)
                            ? "bg-gold-500/10 text-gold-500"
                            : "text-white/60 hover:text-white hover:bg-white/5"
                        )}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                ) : (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "block px-4 py-2.5 rounded-lg text-sm transition-colors",
                      isActive(item.href, item.exact)
                        ? "bg-gold-500/10 text-gold-500"
                        : "text-white/60 hover:text-white hover:bg-white/5"
                    )}
                  >
                    {item.label}
                  </Link>
                )
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
