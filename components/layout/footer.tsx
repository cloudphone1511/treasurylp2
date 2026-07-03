import Link from "next/link";
import { Building2, Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";

const footerLinks = {
  Markets: [
    { href: "/market-insight", label: "Market Insight" },
    { href: "/financial-markets", label: "Financial Markets" },
    { href: "/fx", label: "Foreign Exchange" },
    { href: "/bonds", label: "Bonds" },
    { href: "/economic-data", label: "Economic Data" },
  ],
  Treasury: [
    { href: "/treasury", label: "Treasury Dashboard" },
    { href: "/liquidity", label: "Liquidity Management" },
    { href: "/research", label: "Research Center" },
    { href: "/news", label: "Market News" },
  ],
  Resources: [
    { href: "/download", label: "Download Center" },
    { href: "/contact", label: "Contact Us" },
    { href: "/admin", label: "Admin Portal" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Disclaimer", href: "#" },
    { label: "Cookie Policy", href: "#" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-navy-950 border-t border-white/5">
      {/* Main Footer */}
      <div className="max-w-[1440px] mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-lg bg-gradient-gold flex items-center justify-center">
                <Building2 className="w-5 h-5 text-navy-950" />
              </div>
              <div>
                <div className="text-sm font-bold tracking-tight text-white">BANK SUMUT</div>
                <div className="text-[10px] font-medium text-gold-500 uppercase tracking-[0.2em]">
                  Treasury
                </div>
              </div>
            </Link>
            <p className="text-sm text-white/40 leading-relaxed mb-6">
              Driving Liquidity. Managing Risk. Creating Value.
            </p>
            <div className="space-y-2.5">
              <a href="mailto:treasury@banksumut.co.id" className="flex items-center gap-2 text-sm text-white/40 hover:text-gold-500 transition-colors">
                <Mail className="w-3.5 h-3.5" />
                treasury@banksumut.co.id
              </a>
              <a href="tel:+62614526700" className="flex items-center gap-2 text-sm text-white/40 hover:text-gold-500 transition-colors">
                <Phone className="w-3.5 h-3.5" />
                +62 61 452 6700
              </a>
              <div className="flex items-center gap-2 text-sm text-white/40">
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                Jl. Imam Bonjol No.18, Medan
              </div>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-xs font-semibold text-white/30 uppercase tracking-wider mb-4">
                {title}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/40 hover:text-white transition-colors inline-flex items-center gap-1 group"
                    >
                      {link.label}
                      <ArrowUpRight className="w-3 h-3 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all duration-200" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5">
        <div className="max-w-[1440px] mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/25">
            &copy; {new Date().getFullYear()} PT Bank Pembangunan Daerah Sumatera Utara. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <span className="text-xs text-white/25">
              Data delayed at least 15 minutes
            </span>
            <span className="text-white/10">|</span>
            <span className="text-xs text-white/25">
              Powered by Bank Sumut Treasury
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
